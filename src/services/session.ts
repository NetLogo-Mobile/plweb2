import storageManager from '@storage/index.ts'
import Emitter from '@services/eventEmitter.ts'
import { clearNotificationUnread } from '@services/notificationUnread.ts'
import type { UserInfo } from '../pl-serve-type-main/type/main'

/**
 * AuthCode issued by an anonymous `Users/Authenticate`. The server requires a valid
 * AuthCode on every request, public reads included, so guests send this code.
 */
export const GUEST_AUTH_CODE = 'IKuoMliVTbXte15U7H8ROjaA2CQk96fh'

/** Stored credentials live this long; the cached profile is only trusted while they do. */
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000

export interface Session {
  token: string
  authCode: string
  /** Account the credentials belong to; absent on sessions saved by older clients. */
  userId?: string
}

/**
 * Returns whether a failure message means the credentials are unusable. Other 403
 * messages (permission refusals, rate limits, content filters) keep the session.
 */
export function isCredentialFailure(message: unknown): boolean {
  return message === 'Login.Expired' || message === 'Login.Required'
}

/**
 * Returns whether an API result rejects the request because no account session backs it.
 * Credential failures arrive as business 403 or, via a gateway, as HTTP 401/403.
 */
export function isLoginRequired(
  result: { Status?: number; Message?: string } | null | undefined,
): boolean {
  return (
    (result?.Status === 403 || result?.Status === 401) && isCredentialFailure(result.Message)
  )
}

/**
 * Drops a profile that no usable credentials can back, so a logged-out visitor never
 * looks signed in. Keeps the cleanup idempotent since getSession runs on every check.
 */
function dropOrphanProfile(): void {
  if (storageManager.getObj('userInfo').value != null) {
    storageManager.remove('userInfo')
    clearNotificationUnread()
  }
}

/** Returns the stored credentials, or null when none are usable. */
export function getSession(): Session | null {
  const stored = storageManager.getObj('userAuthInfo')
  if (stored.status === 'expired') {
    // Credentials expire before the profile is read again; drop both so they cannot disagree.
    storageManager.remove('userAuthInfo')
    dropOrphanProfile()
    return null
  }
  const value = stored.value
  const token = value?.token?.trim()
  if (!value || !token) {
    // Legacy clients removed only userAuthInfo on 403, leaving the profile behind.
    dropOrphanProfile()
    return null
  }
  return {
    token,
    // Sessions saved without a code, as older clients did, use the guest code.
    authCode: value.authCode?.trim() || GUEST_AUTH_CODE,
    userId: value.userId ?? value.userID ?? value.ID,
  }
}

/**
 * Returns whether a visitor is signed in: credentials and a profile are stored and
 * belong to the same account. The profile alone never counts as a login.
 */
export function isLoggedIn(): boolean {
  const session = getSession()
  const user = storageManager.getObj('userInfo').value
  if (!session || !user?.ID || user.Nickname == null) return false
  return !session.userId || session.userId === user.ID
}

/**
 * Removes account-specific caches without discarding user preferences. Language, editor
 * options, and other settings intentionally survive logout and can be reused next time.
 */
export function logoutForReload(): void {
  // The page reload resets listeners. Emitting userLogout here would immediately
  // open the login dialog on protected pages before navigation finishes.
  removeSessionData()
  storageManager.remove('userIDAndAvatarIDMap')
  storageManager.remove('requestHistoryMap')
  storageManager.remove('apiResponseCache')
}

/** Stores credentials together with the account they authenticate. */
export function saveSession(token: string, authCode: string, user: UserInfo): void {
  storageManager.setObj('userAuthInfo', { token, authCode, userId: user.ID }, SESSION_TTL_MS)
  storageManager.setObj('userInfo', user)
}

/**
 * Drops the stored credentials together with the profile cached for them and
 * returns whether anything was dropped. When the session a request used is passed,
 * only that session is dropped, so a login stored in the meantime is kept.
 */
export function clearSession(rejected?: Session | null): boolean {
  const current = getSession()
  if (rejected && current && current.token !== rejected.token) return false
  const hadSession = current != null || storageManager.getObj('userInfo').value != null
  removeSessionData()
  if (!hadSession) return false
  Emitter.emit('userLogout')
  return true
}

function removeSessionData() {
  storageManager.remove('userAuthInfo')
  storageManager.remove('userInfo')
  clearNotificationUnread()
}
