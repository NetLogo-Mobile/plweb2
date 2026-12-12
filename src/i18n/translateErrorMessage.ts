import { describeApiError } from './apiErrorText'

/**
 * Returns a localized explanation for a backend message key or a `Code|detail`
 * variant. Prefer `describeApiError` when the envelope is available so it can use
 * the real status and structured data for interpolation.
 */
export default function translateErrorMessage(error: string): string {
  return describeApiError({ Status: 500, Message: error }).message
}
