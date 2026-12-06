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

/** Returns whether an API result rejects the request because no account session backs it. */
export function isLoginRequired(result: { Status?: number; Message?: string } | null | undefined): boolean {
  return result?.Status === 403 && isCredentialFailure(result.Message)
}

/** Returns the stored credentials, or null when none are usable. */
export function getSession(): Session | null {
  const stored = storageManager.getObj('userAuthInfo').value
  const token = stored?.token?.trim()
  if (!token || !stored.authCode) return null
  return { token, authCode: stored.authCode, userId: stored.userId }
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

/** Stores credentials together with the account they authenticate. */
export function saveSession(token: string, authCode: string, user: UserInfo): void {
  storageManager.setObj('userAuthInfo', { token, authCode, userId: user.ID }, SESSION_TTL_MS)
  storageManager.setObj('userInfo', user)
}

/**
 * Stores credentials renewed by the server in response headers. The renewal is
 * skipped when the request's session has since been replaced or cleared.
 */
export function renewSession(used: Session, token: string | null, authCode: string | null): void {
  const current = getSession()
  if (!current || current.token !== used.token) return
  const nextToken = token?.trim() || current.token
  const nextAuthCode = authCode?.trim() || current.authCode
  if (nextToken === current.token && nextAuthCode === current.authCode) return
  storageManager.setObj(
    'userAuthInfo',
    { ...current, token: nextToken, authCode: nextAuthCode },
    SESSION_TTL_MS,
  )
}

/** Drops the stored credentials together with the profile cached for them. */
export function clearSession(): boolean {
  const hadSession =
    storageManager.getObj('userAuthInfo').value != null || storageManager.getObj('userInfo').value != null
  storageManager.remove('userAuthInfo')
  storageManager.remove('userInfo')
  if (!hadSession) return false
  clearNotificationUnread()
  Emitter.emit('userLogout')
  return true
}
