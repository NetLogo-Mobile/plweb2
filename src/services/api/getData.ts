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
import Emitter from '@services/eventEmitter.ts'

import type { ApiPath, APIParam, APIResult } from './types.ts'
import type { Device, Result, ResultOf, Users } from '../../pl-serve-type-main/type/main'



function handle403(npath: string, source: 'http' | 'body' = 'http') {
  sm.remove('userAuthInfo')
  window.$ErrorLogger.addBreadcrumb(
    'auth',
    `token cleared due to 403${source === 'body' ? ' body' : ''} on ${npath}`,
  )
  if (sm.getObj('userInfo').value?.Nickname == null) {
    Emitter.emit('loginRequired')
  }
}

const OFFLINE_CACHE_PATHS = new Set([
  '/Contents/GetProfile',
  '/Contents/GetSummary',
  '/Messages/GetComments',
  '/Messages/GetMessages',
  '/Contents/GetLibrary',
])

const USER_CACHE_PATH = '/Users/GetUser'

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

async function getDataImpl(
  path: string,
  body?: unknown,
  options?: { skipUserCache?: boolean },
): Promise<any> {
  const npath = normalizePath(String(path))
  const beforeRes = beforeRequest(npath)
  if (beforeRes.continue === false) {
    return (beforeRes.data ?? {}) as Result
  }

  // For GetUser, try the short-lived user cache first (unless explicitly skipped).
  if (npath === USER_CACHE_PATH && !options?.skipUserCache) {
    const cached = await readUserCache<Result>(npath, body)
    if (cached) return applyAfterRequest(cached)
  }

  const userInfo = sm.getObj('userAuthInfo')
  const token = userInfo.value?.token?.trim()
  const authCode = userInfo.value?.authCode
  const isAuthcatePath = npath === '/Users/Authenticate'
  const apiToken = token
  const apiAuthCode = !isAuthcatePath && !authCode ? 'IKuoMliVTbXte15U7H8ROjaA2CQk96fh' : authCode

  try {
    const response = await fetch(getPath(`/@api${npath}`), {
      method: 'POST',
      body: JSON.stringify(body),
      headers: {
        'Content-Type': 'application/json',
        'x-API-Token': apiToken,
        'x-API-AuthCode': apiAuthCode,
        'x-API-Version': '2502',
      },
      signal: getPageLifecycleSignal(),
    })

    if (!response.ok) {
      if (npath !== USER_CACHE_PATH) {
        window.$ErrorLogger.addBreadcrumb('api', `${npath} failed with status ${response.status}`, {
          statusCode: response.status,
          path: npath,
        })
      }
      window.$ErrorLogger.captureApiError('POST', npath, response.status, undefined, body)
      try {
        await response.json()
      } catch {
        // Ignore malformed error payloads.
      }
      if (response.status === 403) {
        handle403(npath, 'http')
      }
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

    if (data.Status === 200) {
      if (npath === USER_CACHE_PATH) {
        await writeUserCache(npath, body, data)
      }
      if (canOfflineCache(npath)) {
        await writeOfflineCache(npath, body, data)
      }
    } else {
      window.$ErrorLogger.captureApiError('POST', path, data.Status, data, body)
      if (data.Status === 403) {
        handle403(npath, 'body')
      }
    }

    return applyAfterRequest(data)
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
 * Cached responses and parsed HTTP-success results run the after interceptor.
 * HTTP errors return their status directly, without cache fallback or the after
 * interceptor. Fetch/JSON rejections try eligible cached responses and propagate
 * if no cached response is found.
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
 * Authenticates with credentials or an existing token pair. If both arguments
 * and the response token are nonempty, stores the returned credentials for 30 days.
 * HTTP failures retain their status; fetch/JSON failures return Status 0.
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
    const response = await fetch(getPath('/@api/Users/Authenticate'), {
      method: 'POST',
      body: JSON.stringify(requestBody),
      headers: header,
    })
    window.$ErrorLogger.writeLog(Device)

    if (!response.ok) {
      try {
        await response.json()
      } catch {
        // Ignore malformed error payloads.
      }
      return {
        Status: response.status,
        Message: '',
        Data: null,
      } as unknown as ResultOf<Users['Authenticate']>
    }

    const data = (await response.json()) as ResultOf<Users['Authenticate']>
    const isRealLogin = Boolean((is_token && arg1 && arg2) || (!is_token && arg1 && arg2))
    if (data.Status === 200) {
      if (isRealLogin) {
        updateNotificationUnread(data.Data?.Statistic)
      }
    }

    if (isRealLogin && data.Token) {
      sm.setObj(
        'userAuthInfo',
        {
          token: data.Token,
          authCode: data.AuthCode,
        },
        30 * 24 * 60 * 60 * 1000,
      )
    }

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
