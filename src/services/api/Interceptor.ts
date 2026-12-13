import type { MessageReactive } from 'naive-ui'

import storageManager from '@storage/index.ts'
import { showMessage } from '@popup/naiveui.ts'
import i18n from '@i18n/index.ts'
import type { Result } from 'src/pl-serve-type-main/type/main'

let messageRef: MessageReactive | undefined
let loadingRequests = 0
let loadingTimer: ReturnType<typeof setTimeout> | undefined

interface IIntercetporResponse {
  continue: boolean
  data: Result | null
}

const RATE_LIMIT_STATUS = 429
const RATE_LIMIT_MESSAGE = 'Server.Offline'

// Suppress loading messages for user lookups and comment posts.
const noMessagesPath = ['/Users/GetUser', '/Messages/PostComment']

type RequestHistoryPayload = {
  userId: string
  records: Record<string, number[]>
}

function getUserId(): string {
  const userInfo = storageManager.getObj('userInfo').value
  const userAuthInfo = storageManager.getObj('userAuthInfo').value
  return (
    userInfo?.ID || userAuthInfo?.userId || userAuthInfo?.userID || userAuthInfo?.ID || 'anonymous'
  )
}

function normalizeHistoryPayload(raw: unknown): RequestHistoryPayload {
  if (
    raw &&
    typeof raw === 'object' &&
    'records' in raw &&
    (raw as RequestHistoryPayload).records
  ) {
    const payload = raw as RequestHistoryPayload
    return {
      userId: payload.userId || 'anonymous',
      records: payload.records,
    }
  }

  return {
    userId: 'anonymous',
    records: (raw as Record<string, number[]>) || {},
  }
}

const initialHistoryResult = storageManager.getObj('requestHistoryMap')
const initialPayload =
  initialHistoryResult.status === 'success' && initialHistoryResult.value
    ? normalizeHistoryPayload(initialHistoryResult.value)
    : { userId: getUserId(), records: {} }
let activeUserId = initialPayload.userId
const requestHistoryMap = new Map<string, number[]>(Object.entries(initialPayload.records))

function persistHistory() {
  storageManager.setObj(
    'requestHistoryMap',
    {
      userId: activeUserId,
      records: Object.fromEntries(requestHistoryMap),
    },
    2 * 24 * 60 * 60 * 1000,
  )
}

function syncUserHistory(userId: string) {
  if (activeUserId === userId) return
  activeUserId = userId
  requestHistoryMap.clear()
  persistHistory()
}

// Each write persists history for two days; switching users clears the in-memory records.
function rateLimit(path: string, userId: string): boolean {
  if (path !== '/Messages/PostComment') return false

  syncUserHistory(userId)
  const historyKey = `${userId}:${path}`
  const history = requestHistoryMap.get(historyKey) || []
  if (history.length === 0) {
    requestHistoryMap.set(historyKey, [Date.now()])
    persistHistory()
    return false
  }

  if (history.length > 10) {
    requestHistoryMap.set(historyKey, history.slice(1))
  }

  const list = history
  let n = 0
  for (let i = list.length - 1; i >= 0; i--) {
    n++
    const ts = list[i]
    if (ts !== undefined && Math.sqrt(Date.now() / 1000 - ts / 1000) < n) {
      return true
    }
  }

  requestHistoryMap.set(historyKey, [...history, Date.now()])
  persistHistory()
  return false
}

function rateLimitResponse(): Result {
  return {
    Status: RATE_LIMIT_STATUS,
    Message: RATE_LIMIT_MESSAGE,
    Data: {
      i18nKey: 'ui.messages.rateLimitExceeded',
    },
  }
}

/** Returns whether a response matches this client's synthetic rate-limit result. */
export function isRateLimitResponse(response: unknown): boolean {
  const data = (response as Result)?.Data as { i18nKey?: string } | null
  return (
    !!response &&
    typeof response === 'object' &&
    (response as Result).Status === RATE_LIMIT_STATUS &&
    (response as Result).Message === RATE_LIMIT_MESSAGE &&
    data?.i18nKey === 'ui.messages.rateLimitExceeded'
  )
}

/**
 * Supplies a synthetic result for throttled comment posts; otherwise starts a
 * loading message unless the path is exempt.
 */
export function beforeRequest(path: string): IIntercetporResponse {
  const userId = getUserId()
  if (rateLimit(path, userId)) {
    return {
      continue: false,
      data: rateLimitResponse(),
    }
  }

  if (!noMessagesPath.some((p) => path === p)) {
    loadingRequests += 1
    if (loadingRequests === 1) {
      // Cached and fast requests should not flash a loader; background reads stay interactive.
      loadingTimer = setTimeout(() => {
        loadingTimer = undefined
        messageRef = showMessage('loading', i18n.global.t('ui.messages.loading'), {
          duration: 6000,
        })
      }, 200)
    }
  }
  return { continue: true, data: null }
}

/** Releases the shared non-blocking loading message after eligible requests finish. */
export function afterRequest(path: string): void {
  if (!noMessagesPath.some((p) => path === p) && loadingRequests > 0) {
    loadingRequests -= 1
    if (loadingRequests === 0) {
      clearTimeout(loadingTimer)
      loadingTimer = undefined
      messageRef?.destroy()
      messageRef = undefined
    }
  }
}
