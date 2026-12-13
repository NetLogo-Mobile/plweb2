/**
 * Global outbound request pacing.
 *
 * The community backend bans a source IP for a while when it sees more than five
 * requests per second; during a ban every call times out. A page can fire many requests at
 * once on startup, and parallel E2E/automation can burst far faster, so we gate every
 * outbound call through one shared sliding-window limiter and queue the excess instead of
 * dropping it.
 */

/** Requests allowed per window. Kept below the server's 5/s so retries and other sources
 * (images, navigation) have headroom and we do not ride the ban threshold. */
const MAX_REQUESTS_PER_WINDOW = 4
/** Sliding window length. A little over one second to leave scheduling slack. */
const WINDOW_MS = 1100

// Timestamps (ms) of recently granted requests still inside the window.
const grantedAt: number[] = []
// Pending acquisitions wait here in FIFO order until a slot frees up.
let queue: Array<() => void> = []
let timer: ReturnType<typeof setTimeout> | null = null

function prune(now: number) {
  while (grantedAt.length > 0 && now - (grantedAt[0] as number) >= WINDOW_MS) {
    grantedAt.shift()
  }
}

function drain() {
  timer = null
  const now = Date.now()
  prune(now)
  while (queue.length > 0 && grantedAt.length < MAX_REQUESTS_PER_WINDOW) {
    grantedAt.push(now)
    const next = queue.shift()
    next?.()
  }
  if (queue.length > 0) {
    // Wake up when the oldest grant leaves the window.
    const oldest = grantedAt[0]
    const wait = oldest === undefined ? 0 : Math.max(0, WINDOW_MS - (now - oldest))
    timer = setTimeout(drain, wait)
  }
}

/**
 * Resolves when a request may be sent. Callers `await` this immediately before `fetch`.
 * The promise resolves on a microtask/short timer, never synchronously, so concurrent
 * callers are all queued and released in order.
 */
export function acquireRequestSlot(): Promise<void> {
  // Tests that mock the network (never reaching the backend) opt out via a global flag so
  // pacing does not slow or time out request-heavy suites; real calls stay throttled.
  if (
    typeof window !== 'undefined' &&
    (window as { __DISABLE_REQUEST_THROTTLE__?: boolean }).__DISABLE_REQUEST_THROTTLE__
  ) {
    return Promise.resolve()
  }
  return new Promise<void>((resolve) => {
    queue.push(resolve)
    if (timer === null) drain()
  })
}

/** Test-only: clears all pacing state so suites do not leak slots between cases. */
export function resetRequestScheduler(): void {
  grantedAt.length = 0
  queue = []
  if (timer !== null) {
    clearTimeout(timer)
    timer = null
  }
}
