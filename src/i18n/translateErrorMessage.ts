import i18n from './index'
import { baseCode } from '@api/errors.ts'

/**
 * Returns a human, localized explanation for a backend message key (or a `Code|detail`
 * variant). Unknown keys fall back to a generic message so raw English codes are never
 * shown to the user. Prefer `describeApiError` when the envelope is available, since it
 * also carries the field/bounds detail needed for interpolation.
 */
export default function translateErrorMessage(error: string): string {
  const code = baseCode(error)
  const key = `errors.api.${code}.message`
  if (i18n.global.te(key)) return i18n.global.t(key) as string
  return i18n.global.t('errors.api.fallback.message', { status: '' }) as string
}
