import { afterRequest, beforeRequest } from './Interceptor.ts'
import { isRequestInterruptedError } from './requestInterruption.ts'
import sm from '@storage/index.ts'
import i18n, { detectBrowserLanguage, toApiLanguage } from '@i18n/index.ts'
import { getDeviceInfo, getVisitorId } from './getDevice.ts'
import { showMessage } from '@popup/naiveui.ts'
import { getPath } from '../utils.ts'
import { normalizePath } from './types.ts'
import { readOfflineCache, writeOfflineCache, readUserCache, writeUserCache } from './cache.ts'
import { updateNotificationUnread } from '@services/notificationUnread.ts'
import { acquireRequestSlot } from './requestScheduler.ts'
import {
  GUEST_AUTH_CODE,
  clearSession,
  getSession,
  isCredentialFailure,
  isLoginRequired,
  saveSession,
} from '@services/session.ts'

import type { Session } from '@services/session.ts'
import type { ApiPath, APIParam, APIResult } from './types.ts'
import type { Device, Result, ResultOf, Users } from '../../pl-serve-type-main/type/main'

const USER_CACHE_PATH = '/Users/GetUser'
const API_REQUEST_TIMEOUT_MS = 15_000

function getApiRequestTimeoutMs(): number {
  const testTimeout = (window as Window & { __API_REQUEST_TIMEOUT_MS__?: number })
    .__API_REQUEST_TIMEOUT_MS__
  return testTimeout ?? API_REQUEST_TIMEOUT_MS
}

async function fetchWithTimeout(input: RequestInfo | URL, init: RequestInit): Promise<Response> {
  const controller = new AbortController()
  const lifecycleSignal = init.signal
  const abortForLifecycle = () => controller.abort(lifecycleSignal?.reason)
  if (lifecycleSignal?.aborted) abortForLifecycle()
  else lifecycleSignal?.addEventListener('abort', abortForLifecycle, { once: true })

  const timeout = window.setTimeout(
    () => controller.abort(new DOMException('API request timed out', 'TimeoutError')),
    getApiRequestTimeoutMs(),
  )

  try {
    return await fetch(input, { ...init, signal: controller.signal })
  } catch (error) {
    if (
      controller.signal.reason instanceof DOMException &&
      controller.signal.reason.name === 'TimeoutError'
    ) {
      throw controller.signal.reason
    }
    throw error
  } finally {
    window.clearTimeout(timeout)
    lifecycleSignal?.removeEventListener('abort', abortForLifecycle)
  }
}

/** Endpoints that act as the signed-in user; the server rejects them without an account. */
const LOGIN_REQUIRED_PATHS = new Set([
  '/Users/ModifyInformation',
  '/Users/Rename',
  '/Users/Follow',
  '/Users/Appoint',
  '/Users/Ban',
  '/Users/Block',
  '/Users/Unban',
  '/Users/Logout',
  '/Users/ReceiveBonus',
  '/Users/SetCover',
  '/Users/RequestAvatar',
  '/Users/ConfirmAvatar',
  '/Contents/SubmitExperiment',
  '/Contents/ConfirmExperiment',
  '/Contents/MoveCategory',
  '/Contents/StarContent',
  '/Messages/RemoveComment',
  '/Messages/PostComment',
  '/Messages/GetMessage',
  '/Messages/GetMessages',
])

/**
 * Returns whether an endpoint needs an account. The user message board is private,
 * while discussion and experiment comments are public reads.
 */
function requiresLogin(path: string, body: unknown): boolean {
  if (path === '/Messages/GetComments') {
    return (body as { TargetType?: unknown } | null)?.TargetType === 'User'
  }
  return LOGIN_REQUIRED_PATHS.has(path)
}

/** Result shaped like the server's answer to an endpoint called without an account. */
function loginRequiredResult(): Result {
  return { Status: 403, Message: 'Login.Required', Data: null } as unknown as Result
}

const OFFLINE_CACHE_PATHS = new Set([
  '/Contents/GetProfile',
  '/Contents/GetSummary',
  '/Messages/GetComments',
  '/Messages/GetMessages',
  '/Contents/GetLibrary',
])

function canOfflineCache(path: string): boolean {
  return OFFLINE_CACHE_PATHS.has(path)
}

// Share an abort signal across getData requests so pagehide/beforeunload can
// cancel in-flight fetches. Rejections still propagate when no cache is available.
let pageLifecycleController: AbortController | null = null
function getPageLifecycleSignal(): AbortSignal {
  // Create a fresh controller if none exists or the previous one was already
  // aborted (e.g. after a BFCache restore following `pagehide`).
  if (!pageLifecycleController || pageLifecycleController.signal.aborted) {
    pageLifecycleController = new AbortController()
    const abort = () => pageLifecycleController?.abort()
    window.addEventListener('pagehide', abort, { once: true })
    window.addEventListener('beforeunload', abort, { once: true })
  }
  return pageLifecycleController.signal
}

function applyAfterRequest<T extends Result>(data: T): T {
  const afterRes = afterRequest(data)
  if (afterRes.continue === false) {
    return (afterRes.data as T) || data
  }
  return data
}

/**
 * Sends one request. Guests send the guest AuthCode and no token; a stored session
 * adds its token. Business errors are logged and returned as is; HTTP errors keep
 * their status unless the body carries a business envelope.
 */
async function sendRequest(npath: string, body: unknown, session: Session | null): Promise<Result> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'x-API-Version': '2502',
    // Public reads also require a valid AuthCode, so guests send the guest code.
    'x-API-AuthCode': session?.authCode || GUEST_AUTH_CODE,
  }
  if (session) headers['x-API-Token'] = session.token

  // Pace every outbound call through the shared limiter so we never trip the IP ban.
  await acquireRequestSlot()
  let response: Response
  try {
    response = await fetchWithTimeout(getPath(`/@api${npath}`), {
      method: 'POST',
      body: JSON.stringify(body),
      headers,
      signal: getPageLifecycleSignal(),
    })
  } catch (error) {
    if (!(error instanceof DOMException) || error.name !== 'TimeoutError') throw error
    window.$ErrorLogger.addBreadcrumb('api', `${npath} timed out`, {
      path: npath,
      timeoutMs: getApiRequestTimeoutMs(),
    })
    return { Status: 0, Message: 'Network Error', Data: null } as unknown as Result
  }

  if (!response.ok) {
    const envelope = await readErrorEnvelope(response)
    // A gateway may forward a credential rejection with a non-2xx status; classify it
    // first so an expected login transition is not logged as an API error.
    const loginRequired = isLoginRequired(envelope)
    if (npath !== USER_CACHE_PATH) {
      window.$ErrorLogger.addBreadcrumb('api', `${npath} failed with status ${response.status}`, {
        statusCode: response.status,
        path: npath,
      })
    }
    if (loginRequired) {
      window.$ErrorLogger.addBreadcrumb('auth', `${npath} needs login (${envelope.Message})`)
    } else {
      window.$ErrorLogger.captureApiError('POST', npath, response.status, undefined, body)
    }
    if (envelope) return envelope
    return {
      Status: response.status,
      Message: 'Network Error',
      Data: null,
    } as unknown as Result
  }

  const data = (await response.json()) as Result
  if (npath !== USER_CACHE_PATH) {
    window.$ErrorLogger.addBreadcrumb('api', `${npath} success`, {
      statusCode: 200,
      path: npath,
      dataStatus: data.Status,
    })
  }

  if (data.Status !== 200) {
    // A rejected credential is an expected transition handled by recovery, not an API error.
    if (isLoginRequired(data)) {
      window.$ErrorLogger.addBreadcrumb('auth', `${npath} needs login (${data.Message})`)
    } else {
      window.$ErrorLogger.captureApiError('POST', npath, data.Status, data, body)
    }
    return data
  }
  if (npath === USER_CACHE_PATH) {
    await writeUserCache(npath, body, data)
  }
  if (canOfflineCache(npath)) {
    await writeOfflineCache(npath, body, data)
  }
  return data
}

/**
 * Returns the business envelope of a failed HTTP response, or null when the body
 * is not one. A gateway may forward `Login.Expired` with its own HTTP status.
 */
async function readErrorEnvelope(response: Response): Promise<Result | null> {
  try {
    const body = (await response.json()) as Partial<Result> | null
    if (typeof body?.Status === 'number' && typeof body.Message === 'string') {
      return {
        Status: body.Status,
        Message: body.Message,
        Data: body.Data ?? null,
      } as unknown as Result
    }
  } catch {
    // Ignore non-JSON error bodies.
  }
  return null
}

/**
 * Sends a request with the stored session, if any. Credentials the server rejects
 * are cleared together with the cached profile and the request is repeated once
 * with the session stored by then: a newer login, or none for a public endpoint.
 * Endpoints that need an account return the rejection when no session is left, so
 * the caller can ask for a login rather than report a server failure.
 */
async function requestWithRecovery(npath: string, body: unknown, gated: boolean): Promise<Result> {
  let session = getSession()
  let data = await sendRequest(npath, body, session)
  // A session rejected once is dropped, then retried with whatever session is stored
  // by then: a newer login, or none for a public endpoint. The retry may in turn carry
  // another concurrently stored session that is also rejected, so clear at most twice.
  for (let attempt = 0; session && isLoginRequired(data) && attempt < 2; attempt++) {
    window.$ErrorLogger.addBreadcrumb('auth', `session rejected with ${data.Message} on ${npath}`)
    clearSession(session)
    session = getSession()
    if (gated && !session) return data
    data = await sendRequest(npath, body, session)
  }
  return data
}

async function getDataImpl(
  path: string,
  body?: unknown,
  options?: { skipUserCache?: boolean },
): Promise<any> {
  const npath = normalizePath(String(path))
  const gated = requiresLogin(npath, body)
  // Account-only endpoints are declined locally so that guests never send them.
  if (gated && !getSession()) {
    return loginRequiredResult()
  }

  const beforeRes = beforeRequest(npath)
  if (beforeRes.continue === false) {
    return (beforeRes.data ?? {}) as Result
  }

  // For GetUser, try the short-lived user cache first (unless explicitly skipped).
  if (npath === USER_CACHE_PATH && !options?.skipUserCache) {
    const cached = await readUserCache<Result>(npath, body)
    if (cached) return applyAfterRequest(cached)
  }

  try {
    return applyAfterRequest(await requestWithRecovery(npath, body, gated))
  } catch (error) {
    const cached =
      npath === USER_CACHE_PATH
        ? await readUserCache<Result>(npath, body)
        : canOfflineCache(npath)
          ? await readOfflineCache<Result>(npath, body)
          : null
    if (cached) {
      window.$ErrorLogger.addBreadcrumb('api-cache', `${npath} served from offline cache`, {
        path: npath,
      })
      return applyAfterRequest(cached)
    }
    // Preserve rejections rather than turn interruptions into API failure results
    // that trigger dialogs. The global logger suppresses matching unhandled
    // rejections, including WebKit's generic "Load failed" errors.
    if (isRequestInterruptedError(error)) {
      window.$ErrorLogger.addBreadcrumb('api-interrupted', `${npath} interrupted`, {
        message: error instanceof Error ? error.message : String(error),
        path: npath,
      })
    }
    throw error
  }
}

/**
 * Posts to an API path with user-scoped caches, running the before interceptor first.
 * Requests that need an account return Login.Required without being sent when no
 * session is stored. Credentials the server rejects are cleared, and public reads
 * are retried once as a guest. Cached responses and parsed HTTP-success results run
 * the after interceptor. HTTP errors return their status directly, without cache
 * fallback or the after interceptor. Fetch/JSON rejections try eligible cached
 * responses and propagate if no cached response is found.
 *
 * @param options - skipUserCache bypasses the initial five-minute GetUser lookup,
 * but still permits cache writes and fallback reads after a rejection.
 */
export function getData<Path extends ApiPath>(
  path: Path,
  body: APIParam<Path>,
  options?: { skipUserCache?: boolean },
): Promise<APIResult<Path>>
export function getData(
  path: string,
  body?: unknown,
  options?: { skipUserCache?: boolean },
): Promise<any> {
  return getDataImpl(path, body, options)
}

/**
 * Stores an account session returned by a real login. A token login that yields
 * no account means the server rejected or downgraded the saved session, which is
 * then dropped with its cached profile. Other failures, such as an unreachable
 * server, keep the saved session for the next start.
 */
function storeLoginResult(data: ResultOf<Users['Authenticate']>, isTokenLogin: boolean): void {
  const user = data.Data?.User
  // A nickname marks an account session; token login can answer with an anonymous user.
  if (data.Status === 200 && user && user.Nickname != null) {
    // Token login may confirm the stored pair without issuing a new one.
    const stored = isTokenLogin ? getSession() : null
    const token = data.Token || stored?.token
    if (token) {
      updateNotificationUnread(data.Data?.Statistic)
      saveSession(token, data.AuthCode || stored?.authCode || '', user)
      return
    }
  }
  if (!isTokenLogin || (data.Status !== 200 && !isCredentialFailure(data.Message))) return
  if (!clearSession()) return
  window.$ErrorLogger.addBreadcrumb(
    'auth',
    `saved session dropped after ${data.Message || data.Status}`,
  )
  showMessage('warning', i18n.global.t('login.autoLoginFailed'), { duration: 3000 })
}

/**
 * Authenticates with credentials or an existing token pair. An account session
 * stores its credentials and profile for 30 days. A token login that the server
 * rejects or answers with an anonymous user clears the stored session and its
 * cached profile. HTTP failures retain their status; fetch/JSON failures return
 * Status 0.
 *
 * @param arg1 - Login name, or API token when is_token is true; null for a guest.
 * @param arg2 - Password, or API auth code when is_token is true; null for a guest.
 * @param is_token - Uses token headers instead of login/password fields; defaults to false.
 */
export async function login(
  arg1: string | null,
  arg2: string | null,
  is_token = false,
): Promise<ResultOf<Users['Authenticate']>> {
  const messageRef = showMessage('loading', i18n.global.t('ui.messages.loading'), {
    duration: 6000,
  })
  const username = is_token ? null : arg1
  const password = is_token ? null : arg2
  const header: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  let Device: Device = {
    Identifier: await getVisitorId(),
    Language: toApiLanguage(i18n.global.locale.value),
  }
  if (is_token && arg1 && arg2) {
    header['x-API-Token'] = arg1
    header['x-API-AuthCode'] = arg2
    Device = { ...Device, ...getDeviceInfo() }
  }

  const requestBody = {
    Login: username,
    Password: password,
    Version: 2411,
    Device,
  }

  try {
    await acquireRequestSlot()
    const response = await fetchWithTimeout(getPath('/@api/Users/Authenticate'), {
      method: 'POST',
      body: JSON.stringify(requestBody),
      headers: header,
    })
    window.$ErrorLogger.writeLog(Device)

    if (!response.ok) {
      // A gateway may answer with a non-2xx status but forward a `Login.*` envelope;
      // treat it like a body-level failure so a rejected token login clears the session.
      const envelope = await readErrorEnvelope(response)
      const failure =
        envelope ??
        ({
          Status: response.status,
          Message: '',
          Data: null,
        } as unknown as Result)
      storeLoginResult(failure as ResultOf<Users['Authenticate']>, is_token)
      return failure as ResultOf<Users['Authenticate']>
    }

    const data = (await response.json()) as ResultOf<Users['Authenticate']>
    storeLoginResult(data, is_token)

    const userConfig = sm.getObj('userConfig').value || {}
    const languageManuallySelected = Boolean(userConfig.languageManuallySelected)
    if (!languageManuallySelected) {
      const detectedLanguage = detectBrowserLanguage()
      i18n.global.locale.value = detectedLanguage
      sm.setObj('userConfig', {
        ...userConfig,
        language: detectedLanguage,
        languageManuallySelected: false,
      })
    }
    messageRef.destroy()
    return data
  } catch (error) {
    messageRef.destroy()
    window.$ErrorLogger.addBreadcrumb('api', '/Users/Authenticate failed with unexpected error', {
      error: error instanceof Error ? error.message : String(error),
    })
    return {
      Status: 0,
      Message: 'Network Error',
      Data: null,
    } as unknown as ResultOf<Users['Authenticate']>
  }
}
