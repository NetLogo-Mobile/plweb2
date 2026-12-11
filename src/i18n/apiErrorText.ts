import i18n from './index'
import { classifyApiError, codeDetail, type ApiErrorInfo, type ErrorStrategy } from '@api/errors.ts'

export interface ApiErrorText {
  info: ApiErrorInfo
  title: string
  message: string
  /** Suggested primary action label, or empty when the message is purely informational. */
  action: string
  strategy: ErrorStrategy
}

function asRecord(data: unknown): Record<string, unknown> | null {
  return data && typeof data === 'object' && !Array.isArray(data)
    ? (data as Record<string, unknown>)
    : null
}

/**
 * Builds the interpolation parameters documented per code. The backend sometimes puts
 * the field name in `Data` (a string), sometimes an object with bounds, and sometimes a
 * `|detail` suffix; unknown params fall back to an empty string so the text stays readable.
 */
function paramsFor(
  info: ApiErrorInfo,
  rawMessage: string,
  sourceText?: string,
): Record<string, string> {
  const record = asRecord(info.data)
  const detail = codeDetail(rawMessage)
  const numericDetail = detail != null && /^\d+$/.test(detail) ? Number(detail) : null
  let field =
    (typeof info.data === 'string' && info.data) ||
    (record && typeof record.Field === 'string' && record.Field) ||
    ''
  // `Stopword.Blocked.Details|<index>` points into the submitted text; quote the offending
  // word so the user sees exactly what was rejected.
  if (!field && numericDetail != null && sourceText) {
    field = sourceText.slice(numericDetail, numericDetail + 10).trim()
  }
  const max = record && record.Maximum != null ? String(record.Maximum) : ''
  const min = record && record.Minimum != null ? String(record.Minimum) : ''
  const nonNumericDetail = detail && numericDetail == null ? detail : ''
  return {
    field,
    max,
    min,
    // Moderation/limit details arrive as the `|detail` suffix when the value is plain text.
    options: nonNumericDetail || '',
    word: nonNumericDetail || '',
    minutes: numericDetail != null ? String(numericDetail) : '',
    status: String(info.status),
  }
}

/** Maps the backend's `Input.<Field|Text>.Outof.Bound` variants to one catalog key. */
function catalogKey(info: ApiErrorInfo): string {
  return /^Input\.[A-Za-z]+\.Outof\.Bound$/.test(info.code) ? 'Input.Outof.Bound' : info.code
}

function lookup(code: string): { title: string; message: string } | null {
  const key = `errors.api.${code}`
  if (!i18n.global.te(key)) return null
  return {
    title: i18n.global.t(`${key}.title`) as string,
    message: i18n.global.t(`${key}.message`) as string,
  }
}

/**
 * Resolves a backend envelope or transport failure into display text in the active
 * language, applying the client-side behavior classification. Unknown codes fall back to
 * a generic, still-actionable message so the user is never shown a raw English key.
 */
export function describeApiError(
  result: { Status?: number; Message?: string; Data?: unknown } | null | undefined,
  sourceText?: string,
): ApiErrorText {
  const info = classifyApiError(result)
  const rawMessage = typeof result?.Message === 'string' ? result.Message : ''
  const params = paramsFor(info, rawMessage, sourceText)
  const code = lookup(catalogKey(info)) ? catalogKey(info) : 'fallback'
  const title = i18n.global.t(`errors.api.${code}.title`, params) as string
  const message = i18n.global.t(`errors.api.${code}.message`, params) as string
  const action =
    info.strategy === 'auth'
      ? (i18n.global.t('errors.goLogin') as string)
      : info.retryable
        ? (i18n.global.t('errors.retry') as string)
        : info.informational
          ? (i18n.global.t('errors.dismiss') as string)
          : (i18n.global.t('errors.dismiss') as string)
  return { info, title, message, action, strategy: info.strategy }
}
