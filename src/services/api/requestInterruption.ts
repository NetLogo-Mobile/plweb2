/**
 * Best-effort detection for errors that commonly indicate an interrupted request.
 * Message matching is heuristic and may also match unrelated errors with the same text.
 *
 * Shared by the API layer and global logger so both use the same interruption markers.
 */

const INTERRUPTED_ERROR_PATTERNS = [
  'load failed',
  'fetch is aborted',
  'the operation couldn',
  'networkerror when',
  'network request failed',
  'failed to fetch',
  'aborted',
  'cancelled',
  'canceled',
]

/** Returns whether a message contains one of the known interruption markers. */
export function isRequestInterruptedMessage(message: unknown): boolean {
  const low = String(message ?? '').toLowerCase()
  return INTERRUPTED_ERROR_PATTERNS.some((pattern) => low.includes(pattern))
}

/** Classifies AbortError exceptions and rejections with a known interruption marker. */
export function isRequestInterruptedError(error: unknown): boolean {
  if (error instanceof DOMException && error.name === 'AbortError') return true
  if (error instanceof Error) return isRequestInterruptedMessage(error.message)
  return isRequestInterruptedMessage(error)
}
