import {
  isSameDay,
  isThisYear,
  differenceInCalendarDays,
  differenceInMinutes,
  differenceInHours,
} from 'date-fns'
import i18n from '@i18n/index'
import storageManager from './storage'
import { isLoggedIn } from '@services/session.ts'
import { showDialog } from '@popup/naiveui'
import router from '../router/index'
import type { ExperimentQuery } from '../pl-serve-type-main/type/main'

type PUser = {
  ID: string
  Avatar: number
  Verification?: string
  // Some avatar lookups provide only ID and Avatar, so verification status is optional.
}

type PProjects = {
  ID: string
  Image?: number
}

interface NetworkInformation extends EventTarget {
  downlink?: number
  effectiveType?: 'slow-2g' | '2g' | '3g' | '4g'
  rtt?: number
  saveData?: boolean
}

interface NavigatorWithConnection extends Navigator {
  connection?: NetworkInformation
  mozConnection?: NetworkInformation
  webkitConnection?: NetworkInformation
}

const defaultApiUrl = import.meta.env.VITE_API_URL
const defaultStaticUrl = import.meta.env.VITE_STATIC_URL
const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, '')
const rootUrl = `${baseUrl}/#`
let coverImgSuffix = getCoverImgSuffix()
let avatarImgSuffix = getAvatarImgSuffix()

function getCoverImgSuffix() {
  const connection =
    (navigator as any).connection ||
    (navigator as any).mozConnection ||
    (navigator as any).webkitConnection
  if (connection) {
    if (connection.saveData) {
      return '!block'
    }
    if (['2g', '3g'].includes(connection.effectiveType)) {
      return '!block'
    }
  }
  return ''
}

function getAvatarImgSuffix() {
  const connection =
    (navigator as NavigatorWithConnection).connection ||
    (navigator as NavigatorWithConnection).mozConnection ||
    (navigator as NavigatorWithConnection).webkitConnection
  if (connection) {
    if (connection.saveData) {
      return '!tiny.round'
    }
    if (connection.effectiveType === '2g') {
      return '!tiny.round'
    }
    if (connection.effectiveType === '3g') {
      return '!small.round'
    }
  }
  return ''
}

export function registerNetworkListener() {
  const connection =
    (navigator as NavigatorWithConnection).connection ||
    (navigator as NavigatorWithConnection).mozConnection ||
    (navigator as NavigatorWithConnection).webkitConnection
  if (!connection) return

  // Recompute image variants when connection quality or Data Saver changes.
  connection.addEventListener('change', () => {
    coverImgSuffix = getCoverImgSuffix()
    avatarImgSuffix = getAvatarImgSuffix()
  })

  let offlineShown = false
  window.addEventListener('offline', () => {
    if (offlineShown) return
    offlineShown = true
    showDialog('warning', {
      title: i18n.global.t('networkStatus.offline.title'),
      content: i18n.global.t('networkStatus.offline.message'),
    })
  })
  window.addEventListener('online', () => {
    offlineShown = false
  })
}

/**
 * Replaces supported path markers with configured API/static URLs or app base/root URLs.
 * @param path - Path containing any of the `/@api`, `/@static`, `/@base`, or `/@root` markers.
 * @returns The path with all supported markers replaced.
 */

export function getPath(path: string): string {
  const userConfig = storageManager.getObj('userConfig')?.value || {}
  const apiUrl = (userConfig.apiBaseUrl as string) || defaultApiUrl
  const staticUrl = (userConfig.staticBaseUrl as string) || defaultStaticUrl

  return path
    .replace(/\/@api/g, apiUrl)
    .replace(/\/@static/g, staticUrl)
    .replace(/\/@base/g, baseUrl)
    .replace(/\/@root/g, rootUrl)
}

export function getUserUrl(user: PUser): string {
  const url =
    user.Avatar === 0 || user.Verification === 'Banned'
      ? '/@base/assets/user/default-avatar.png'
      : `/@static/users/avatars/${user.ID.slice(0, 4)}/${user.ID.slice(4, 6)}/${user.ID.slice(
          6,
          8,
        )}/${user.ID.slice(8, 24)}/${user.Avatar}.jpg${avatarImgSuffix}`

  return getPath(url)
}

/**
 * Creates a deterministic SVG data URL for a four-digit numeric nickname.
 * Invalid nicknames resolve to the default avatar asset URL.
 * @param nickname - Four-digit numeric nickname.
 */
export function getAnonymousAvatarByNickname(nickname: string): string {
  if (!/^\d{4}$/.test(nickname)) {
    return getPath('/@base/assets/user/default-avatar.png')
  }

  const a = nickname[0]
  const b = nickname[1]
  const c = nickname[2]
  const d = nickname[3]
  const seed = (Number.parseInt(nickname, 10) % 1000) + Number.parseInt(a, 10)
  const hue = seed % 360
  const bg = `hsl(${hue} 70% 55%)`
  const fg = `hsl(${(hue + 210) % 360} 85% 98%)`

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="anonymous-avatar-${nickname}"><defs><clipPath id="clip"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#clip)"><rect width="100" height="100" fill="${bg}"/><circle cx="28" cy="32" r="${10 + Number(a)}" fill="${fg}" opacity="0.35"/><rect x="${8 + Number(b) * 2}" y="${56 - Number(c)}" width="${52 + Number(d) * 3}" height="${22 + Number(a)}" rx="12" fill="${fg}" opacity="0.4"/><path d="M18 ${76 - Number(c)} Q50 ${32 + Number(d)} 82 ${76 - Number(b)}" stroke="${fg}" stroke-width="${5 + (seed % 4)}" fill="none" opacity="0.85"/></g></svg>`

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export function getCoverUrl(data: PProjects): string {
  const url = `/@static/experiments/images/${data.ID.slice(0, 4)}/${data.ID.slice(
    4,
    6,
  )}/${data.ID.slice(6, 8)}/${data.ID.slice(8, 24)}/${data.Image || 0}.jpg${coverImgSuffix}`
  return getPath(url)
}

/** Copies text with the Clipboard API, falling back to `execCommand` when needed. */
export async function copyText(text: string): Promise<boolean> {
  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall back to the legacy copy command.
    }
  }

  try {
    const textArea = document.createElement('textarea')
    textArea.value = text
    textArea.setAttribute('readonly', '')
    textArea.style.position = 'fixed'
    textArea.style.top = '-1000px'
    textArea.style.opacity = '0'
    document.body.appendChild(textArea)
    textArea.focus()
    textArea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textArea)
    return ok
  } catch {
    return false
  }
}

/**
 * Encodes an API targetLink as a base64 JSON query payload for the list route.
 * `Tags` and `ExcludeTags` become arrays; the output replaces `/` with `DEVIDER`.
 * @param input - API targetLink, for example `discussion://Tags/Tag1/Tags/Tag2/ExcludeTags/Tag3`.
 * @returns Base64-encoded JSON query payload.
 * @example
 * router.push(`/list/${EncodeAPITargetLink(input)}`)
 */
export function EncodeAPITargetLink(input: string) {
  const result: Partial<ExperimentQuery> & {
    Category: 'Discussion' | 'Experiment' | null
    Tags: string[] | null
    ExcludeTags: string[] | null
    [key: string]: unknown
  } = {
    Category: null,
    Tags: null,
    ExcludeTags: null,
  }
  // The prefix selects the category: inputs beginning with `d` are discussions.
  result.Category = input.startsWith('d') ? 'Discussion' : 'Experiment'
  const segments = input.split('://').slice(1).join('://')
  const parts = segments.split('/')

  for (let i = 0; i < parts.length; i += 2) {
    const key = parts[i] as string
    const value = parts[i + 1]

    if (key === 'ExcludeTags' || key === 'Tags') {
      if (!result[key]) {
        result[key] = []
      }
      if (value) {
        result[key].push(value)
      }
    } else {
      result[key] = value
    }
  }
  // Use null for tag filters with no values.
  if (!Array.isArray(result.Tags) || result.Tags.length === 0) {
    result.Tags = null
  }
  if (!Array.isArray(result.ExcludeTags) || result.ExcludeTags.length === 0) {
    result.ExcludeTags = null
  }

  const jsonString = JSON.stringify(result)
  const utf8Bytes = new TextEncoder().encode(jsonString)
  const base64String = btoa(String.fromCharCode(...utf8Bytes))

  return base64String.replace(/\//g, 'DEVIDER')
}

/**
 * Decodes the router's base64 query payload into an object.
 * Invalid input or malformed JSON returns an empty object.
 * @param base64Input - Encoded route parameter.
 * @returns Decoded query object, or an empty object on failure.
 * @see EncodeAPITargetLink
 */
export function decodeHrefToQueryObj(base64Input: string) {
  if (!base64Input || typeof base64Input !== 'string') {
    return {}
  }
  try {
    const latin1String = atob(base64Input.replace(/DEVIDER/g, '/'))
    const utf8Bytes = new Uint8Array([...latin1String].map((char) => char.charCodeAt(0)))
    const jsonString = new TextDecoder().decode(utf8Bytes)
    const result = JSON.parse(jsonString)
    if (!result || typeof result !== 'object' || Array.isArray(result)) return {}

    for (const k in result) {
      if (Object.prototype.hasOwnProperty.call(result, k)) {
        const v = result[k]
        if (Array.isArray(v) && v.join('').includes(',')) {
          result[k] = v[0].split(',')
        }
      }
    }
    return result
  } catch (e) {
    console.warn('decodeHrefToQueryObj: failed to decode input', e)
    return {}
  }
}

/**
 * Formats the timestamp encoded in the first eight hexadecimal characters of an ID.
 * Relative labels are used for today, yesterday, and the day before yesterday when enabled.
 * @param id - Entity ID whose first eight characters encode Unix time in seconds.
 * @param showRelative - Whether to use relative labels for recent dates.
 * @param type - Optional locale date format used for fallback formatting.
 * @returns A localized date or relative-time string.
 * @see i18n.ts
 */

/**
 * Parses a timestamp that the API may deliver as anything, returning null when the
 * value cannot represent a real instant. `toISOString` and `Intl` formatting throw
 * on an invalid date, and `new Date(null)` silently means 1970, so both are rejected.
 */
export function parseTimestamp(value: unknown): Date | null {
  if (value === null || value === undefined || value === '') return null
  if (typeof value !== 'number' && typeof value !== 'string') return null
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

export function formatDate(id: string, showRelative?: boolean, type?: string): string {
  // Parse the first eight hexadecimal characters as Unix seconds.
  const hexTimestamp = id.substring(0, 8)
  const timestampSeconds = parseInt(hexTimestamp, 16)
  const date = new Date(timestampSeconds * 1000)
  const now = new Date()

  // Use relative labels for today and the previous two calendar days.
  if (showRelative) {
    const diffDays = differenceInCalendarDays(now, date)

    // Show minute- or hour-based text for the current day.
    if (isSameDay(date, now)) {
      const diffMinutes = differenceInMinutes(now, date)

      if (diffMinutes < 1) {
        return i18n.global.t('date.justNow') as string
      } else if (diffMinutes < 60) {
        return i18n.global.t('date.minutesAgo', {
          minutes: diffMinutes,
        }) as string
      } else {
        const diffHours = differenceInHours(now, date)
        return i18n.global.t('date.hoursAgo', { hours: diffHours }) as string
      }
    }
    // Use a localized label and time for yesterday.
    else if (diffDays === 1) {
      return `${i18n.global.t('date.yesterday') as string} ${i18n.global.d(date, 'time')}`
    }
    // Use a localized label and time for the day before yesterday.
    else if (diffDays === 2) {
      return `${i18n.global.t('date.dayBeforeYesterday') as string} ${i18n.global.d(date, 'time')}`
    }
  }

  // Use the requested format when supplied; otherwise choose by calendar year.
  if (type) {
    return i18n.global.d(date, type)
  } else {
    if (isSameDay(date, now)) {
      return i18n.global.d(date, 'time')
    } else if (isThisYear(date)) {
      return i18n.global.d(date, 'monthDay')
    } else {
      return i18n.global.d(date, 'yearMonthDay')
    }
  }
}

// Credential keys matched by removeToken; matching is case-sensitive.
const SENSITIVE_KEYS = new Set([
  'token',
  'authCode',
  'Token',
  'AuthCode',
  'AccessKey',
  'Authorization',
  'Policy',
  'Signature',
])

/**
 * Masks recognized credential strings in place, retaining their first six characters.
 * Does not update storage; cyclic inputs are not supported.
 * @param obj - Value whose own and nested object fields should be checked.
 * @returns The same value, with matching string fields masked.
 */
export function removeToken<T>(obj: T): T {
  if (!obj || typeof obj !== 'object') return obj
  const record = obj as Record<string, unknown>
  for (const key of Object.keys(record)) {
    const value = record[key]
    if (typeof value === 'string' && SENSITIVE_KEYS.has(key)) {
      record[key] = `${value.slice(0, 6)}******`
    } else if (value && typeof value === 'object') {
      removeToken(value)
    }
  }
  return obj
}

/**
 * Checks whether an account session is stored and optionally prompts for login.
 * @param showLoginLeader - Whether to show a login-required warning when no session is stored.
 * @returns Whether a signed-in user is stored.
 */
export function checkLogin(showLoginLeader = true): boolean {
  if (isLoggedIn()) return true
  if (showLoginLeader)
    showDialog('warning', {
      title: i18n.global.t('login.loginRequired'),
      content: i18n.global.t('login.loginContent'),
      positiveText: i18n.global.t('login.confirm'),
      onPositiveClick: async () => {
        router.push({ name: 'Home' })
      },
    })
  return false
}
