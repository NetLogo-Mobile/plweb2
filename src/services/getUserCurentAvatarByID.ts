import { getData } from './api/getData'
import { isRequestInterruptedError } from './api/requestInterruption'
import { getUserUrl } from './utils'
import { getPath } from './utils'
import storageManager from './storage'
import type { AvatarCache } from './storage'
import type { ResultOf, Users } from '../pl-serve-type-main/type/main'

/** Avatar index cache lifetime in milliseconds (72 hours). */
const AVATAR_CACHE_TTL_MS = 72 * 60 * 60 * 1000

// Expired indices stay in the map; reads and map persistence do not refresh their timestamps.
let cache: AvatarCache = (() => {
  const result = storageManager.getObj('userIDAndAvatarIDMap')
  return result.status === 'success' && result.value ? result.value : {}
})()

/**
 * Resolves a user's avatar URL, reusing cached indices for up to 72 hours.
 * A lookup without a reusable index races GetUser against a 30-second timeout.
 * GetUser may use its separate response cache. Lookup errors and missing or zero
 * avatar indices return the default avatar URL.
 * @param useCache - Reuses unexpired indices by default; false bypasses only this index cache.
 */

export async function getAvatarUrl(ID: string, useCache = true) {
  let avatarIndex = 0
  // Reuse an unexpired cached index when caching is enabled, including a stored zero.
  if (
    useCache &&
    cache[ID] &&
    Math.abs(Date.now() - cache[ID][1]) < AVATAR_CACHE_TTL_MS &&
    cache[ID][0] !== undefined &&
    cache[ID][0] !== null
  ) {
    avatarIndex = cache[ID][0]
  } else {
    try {
      // The 30-second race does not abort GetUser or clear the timer when GetUser wins.
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Request timed out')), 30000)
      })
      const response = (await Promise.race([
        getData('/Users/GetUser', { ID }),
        timeoutPromise,
      ])) as ResultOf<Users['GetUser']>
      avatarIndex = response.Data?.User?.Avatar ?? 0
      if (!avatarIndex) {
        return getPath('/@base/assets/user/default-avatar.png')
      }
      cache[ID] = [avatarIndex, Date.now()]
      storageManager.setObj('userIDAndAvatarIDMap', cache, AVATAR_CACHE_TTL_MS)
    } catch (error) {
      // Likely interruptions include WebKit "Load failed" and abort errors.
      // Suppress error logging for likely interruptions; log other failures.
      // All lookup failures fall back to the default avatar.
      if (!isRequestInterruptedError(error)) {
        console.error('Getting avatar error', error)
      }
      return getPath('/@base/assets/user/default-avatar.png')
    }
  }
  const user = { ID, Avatar: avatarIndex }
  return getUserUrl(user)
}

/** Persists the map for 72 hours without refreshing individual index timestamps. */
export function saveCache() {
  storageManager.setObj('userIDAndAvatarIDMap', cache, AVATAR_CACHE_TTL_MS)
}

/**
 * Stores an avatar index with a fresh timestamp and persists the cache for 72 hours.
 */
export function setAvatarCache(ID: string, avatarIndex: number) {
  cache[ID] = [avatarIndex, Date.now()]
  storageManager.setObj('userIDAndAvatarIDMap', cache, AVATAR_CACHE_TTL_MS)
}
