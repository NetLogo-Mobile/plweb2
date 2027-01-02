import { getData } from './api/getData'
import storageManager from './storage'
import { setAvatarCache } from './getUserCurentAvatarByID'
import { removeToken } from './utils'
import { isLoggedIn, isLoginRequired } from './session.ts'
import Emitter from './eventEmitter.ts'
import type { UploadRequest, UploadToken, UserInfo } from '../pl-serve-type-main/type/main'

/** Upyun upload endpoint; avatars and covers share the `qphysics` bucket. */
const UPYUN_ENDPOINT = 'https://v0.api.upyun.com'

/** The backend rejects avatar files larger than 1 MiB. */
const MAX_AVATAR_FILE_SIZE = 1024 * 1024

/** MIME types accepted by the client; empty and unsupported types are rejected. */
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

/** Error codes for local validation failures; the view selects the message to display. */
export const AVATAR_FILE_TYPE_INVALID = 'Avatar.File.Type.Invalid'
export const AVATAR_FILE_SIZE_EXCEEDED = 'Avatar.File.Size.Exceeded'

/**
 * Uploads through Aliyun OSS when RequestHost is set, using RequestURI as the
 * object key; otherwise uploads through Upyun, using RequestURI as the bucket
 * path. The field's provider-dependent meaning is part of the UploadToken contract.
 */
async function uploadAvatarFile(file: File, token: UploadToken): Promise<void> {
  const form = new FormData()
  let endpoint = UPYUN_ENDPOINT

  if (token.RequestHost) {
    endpoint = token.RequestHost.replace(/^http:/, 'https:')
    form.append('key', token.RequestURI)
    form.append('OSSAccessKeyId', token.AccessKey || '')
    form.append('policy', token.Policy || '')
    form.append('Signature', token.Authorization || '')
  } else {
    form.append('authorization', token.Authorization || '')
    form.append('policy', token.Policy || '')
    endpoint += token.RequestURI || '/qphysics'
  }

  // Use the required avatar.jpg filename; the server validates its extension and re-encodes the bytes.
  form.append('file', file, 'avatar.jpg')
  const response = await fetch(endpoint, { method: 'POST', body: form })
  if (!response.ok) throw new Error(`Avatar upload returned ${response.status}`)
}

/**
 * Logs API failures to the console without duplicating getData's error report.
 * The logged request and response are redacted before this function is called.
 */
function logApiError(path: string, status: number, res: unknown, req: unknown) {
  console.error(`${path} returned ${status}`, { response: res, request: req })
}

/**
 * Bypasses the initial GetUser cache lookup so avatar updates normally fetch the
 * current server record. The API helper may still use cached data after a rejection.
 */
async function fetchFreshUser(ID: string): Promise<UserInfo> {
  const res = await getData('/Users/GetUser', { ID }, { skipUserCache: true })
  const user = res.Data?.User
  if (res.Status !== 200 || !user) {
    if (isLoginRequired(res)) Emitter.emit('loginRequired')
    logApiError('/Users/GetUser', res.Status, removeToken(res), removeToken({ ID }))
    throw new Error(`/Users/GetUser returned ${res.Status}`)
  }
  return user
}

/** Requests an upload token for an avatar file. */
async function requestUploadToken(request: UploadRequest): Promise<UploadToken> {
  const res = await getData('/Users/RequestAvatar', { Request: request }, { skipAuthRetry: true })
  if (res.Status !== 200 || !res.Data) {
    if (isLoginRequired(res)) Emitter.emit('loginRequired')
    logApiError('/Users/RequestAvatar', res.Status, removeToken(res), removeToken(request))
    throw new Error(`/Users/RequestAvatar returned ${res.Status}`)
  }
  return res.Data
}

/**
 * Confirms the avatar update. If the response omits User, combines the preceding
 * GetUser result with the confirmed index. That lookup may have used cache fallback.
 */
async function confirmAvatarUpdate(newAvatar: number, serverUser: UserInfo): Promise<UserInfo> {
  const request = { Avatar: newAvatar }
  const res = await getData('/Users/ConfirmAvatar', request, { skipAuthRetry: true })
  if (res.Status !== 200) {
    if (isLoginRequired(res)) Emitter.emit('loginRequired')
    logApiError('/Users/ConfirmAvatar', res.Status, removeToken(res), removeToken(request))
    throw new Error(`/Users/ConfirmAvatar returned ${res.Status}`)
  }
  return res.Data?.User || { ...serverUser, Avatar: newAvatar }
}

/**
 * Changes the current user's avatar by looking up its index, requesting an
 * upload token, uploading the file, and confirming the new index.
 * The index lookup bypasses the initial GetUser cache but still allows fallback.
 * @throws If the user is not logged in, file validation fails, or an API/upload/storage step fails.
 */
export async function changeAvatar(file: File): Promise<UserInfo> {
  // Reject invalid MIME types and oversized files before requesting an upload token.
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) throw new Error(AVATAR_FILE_TYPE_INVALID)
  if (file.size > MAX_AVATAR_FILE_SIZE) throw new Error(AVATAR_FILE_SIZE_EXCEEDED)

  const currentUser = storageManager.getObj('userInfo').value
  if (!isLoggedIn() || !currentUser) throw new Error('User.Not.Logged.In')

  function requireSameAccount() {
    const user = storageManager.getObj('userInfo').value
    if (!isLoggedIn() || !user || user.ID !== currentUser?.ID) throw new Error('User.Not.Logged.In')
    return user
  }

  // Recheck the server index because local userInfo may be stale.
  // ConfirmAvatar sets the index to the supplied value, so a stale index could roll it back.
  const serverUser = await fetchFreshUser(currentUser.ID)
  requireSameAccount()
  if (serverUser.ID !== currentUser.ID) throw new Error('Avatar.UserMismatch')
  const newAvatar = (serverUser.Avatar || 0) + 1

  // Request an upload token using the backend's non-positive FileSize convention.
  const token = await requestUploadToken({ FileSize: 0 - Math.abs(file.size), Extension: '.jpg' })

  // Upload directly to object storage.
  requireSameAccount()
  await uploadAvatarFile(file, token)

  // Confirm the avatar update and obtain the resulting user information.
  requireSameAccount()
  const updatedUser = await confirmAvatarUpdate(newAvatar, serverUser)

  if (updatedUser.ID !== currentUser.ID) throw new Error('Avatar.UserMismatch')
  storageManager.setObj('userInfo', { ...requireSameAccount(), ...updatedUser })
  setAvatarCache(updatedUser.ID, updatedUser.Avatar || newAvatar)
  return updatedUser
}
