# API Service (`src/services/api/`)

This module handles **all communication with the backend server**. Never make raw `fetch()` calls outside of this module.

## Quick Start

```ts
import { getData } from '@api/getData'

const result = await getData('/Users/GetUser', { ID: '123' })
if (result.Status === 200) {
  console.log(result.Data)
}
```

## Console overrides

To override the API or image host for the current page, set either value in the developer console:

```js
window.$BaseUrls.api = 'https://api.example.com'
window.$BaseUrls.static = 'https://images.example.com'
```

These apply to newly resolved URLs. Delete a property (e.g. `delete window.$BaseUrls.api`) to restore its build default, or reload to reset both. Saved user preferences are ignored for these URLs.

## Files & What They Do

### `getData.ts` — The one function you'll use most

**Exports:**

- `getData<Path>(path, body)` — sends a typed POST request to any API endpoint
- `login(arg1, arg2, is_token?)` — authenticates the user (password or token)

**What happens when you call `getData`:**

1. Endpoints that need an account return `Login.Required` without a request when no session is stored
2. Interceptor checks rate limits (you can't spam comments too fast)
3. For `/Users/GetUser`, tries the short-lived user cache first (unless `skipUserCache` is set)
4. Auto-injects `x-API-Token` (only for a stored session), the `x-API-AuthCode` of that session or the guest code, and `x-API-Version`
5. Awaits the shared outbound limiter (`requestScheduler.ts`) so the client never exceeds the backend's per-IP rate limit, then sends POST to the server (auto-resolves `@api` → real URL)
6. On success (Status 200) writes the response to the offline/user cache
7. If the server answers `Login.Expired` or `Login.Required` to a request that used a stored session, clears that session and retries a public request once as a guest; other 403 messages keep the session
8. If the request fails (network error), serves from the offline cache when available; otherwise re-throws the error so callers can decide how to surface it
9. Non-200 / HTTP error responses are logged to `$ErrorLogger` (`captureApiError`)

**Typed paths:** Every API path has TypeScript types. Use `ApiPath` to get full parameter/result types:

```ts
import type { ApiPath, APIParam, APIResult } from '@api/types'

// TypeScript will check your parameters and return type
const result: APIResult<'/Users/GetUser'> = await getData('/Users/GetUser', {
  ID: '123',
})
```

### `types.ts` — API type map

**Exports:**

- `PathMap` — a TypeScript interface mapping endpoint paths to their backend function types
- `ApiPath` — all valid endpoint paths as a union type
- `APIParam<Path>` — extracts the parameter type for a given path
- `APIResult<Path>` — extracts the return type for a given path
- `normalizePath(path)` — converts shorthand like `?user/GetUser` to `/Users/GetUser`

### Sessions — `src/services/session.ts`

The server requires a valid `x-API-AuthCode` on every request, public reads included. Guests send the guest code; a signed-in user sends the token and auth code stored in `userAuthInfo` together with the profile in `userInfo`.

- `isLoggedIn()` — the only way to ask whether the visitor is signed in; a cached profile without credentials never counts
- `isLoginRequired(result)` — whether a result is the server's `Login.Expired` / `Login.Required` answer; callers then prompt for a login instead of showing an API error
- `saveSession`, `clearSession` — store credentials with the profile, or drop both together (`clearSession` emits `userLogout`)

### `Interceptor.ts` — Before & after each request

**Exports:**

- `beforeRequest(path)` — checks rate limits, shows a loading message
- `afterRequest(response, path)` — hides the loading message for non-silent paths
- `isRateLimitResponse(response)` — check if a response means "too many requests"

### `cache.ts` — API response cache (IndexedDB)

**Exports:**

- `buildApiCacheKey(path, body?)` — builds a unique cache key per user + path + body
- `readOfflineCache<T>(path, body?)` — reads a long-lived offline cache entry
- `writeOfflineCache(path, body, value)` — writes to the long-lived offline cache
- `readUserCache<T>(path, body?)` — reads a short-lived user cache entry
- `writeUserCache(path, body, value)` — writes to the short-lived user cache

Stored in **IndexedDB** (database `plweb-api-cache`) with two object stores:

- `offlineCache` — fallback on network errors. Capped at 200 entries / 4 MB, entries expire after 15 days.
- `userCache` — short-lived cache for `/Users/GetUser`, expires after 5 minutes.

The legacy `localStorage` `apiResponseCache` key is removed on startup (one-time cleanup).

### `getDevice.ts` — Browser & device info

**Exports:**

- `getVisitorId()` — uses FingerprintJS to generate a stable device ID
- `getDeviceInfo()` — returns `Device` object (platform, screen size, CPU, GPU, timezone, etc.)

### `logWriter.ts` — Telemetry logger

**Exports:**

- `LogSession` — type for session start log
- `LogPage` — type for page view log
- `LogEvent` — type for user action log
- `LogItem` — union of all log types
- `LogManager` — singleton Logger instance (also available as `window.$Logger`)

**Usage:**

```ts
window.$Logger.logSession({ region: 'CN', userID: '123', ... });
window.$Logger.logPageView({ pageLink: '/home' });
window.$Logger.logEvent({ category: 'Community', action: 'Comment', label: 'experiment' });
```

## How to add a new API endpoint

1. Find the backend function type in `src/pl-serve-type-main/type/main.ts`
2. Add it to `PathMap` in `types.ts`
3. Call it with `getData('/Your/NewEndpoint', { ... })` — types will work automatically
4. For offline caching, add the path to `OFFLINE_CACHE_PATHS` in `getData.ts`

## Surfacing errors to the user

The backend returns a message _key_ (e.g. `User.Not.Allowed`, `Stopword.Blocked.Details|12`), not a
sentence, and the envelope `Status` is separate from the HTTP status. Never show `Message` directly.
Two layers translate that into a human experience:

- `@api/errors.ts` — `classifyApiError(result)` turns any envelope or transport failure into an
  `ApiErrorInfo` with an `ErrorStrategy` (`silent` / `auto` / `manual` / `auth` / `prompt` / `inform`)
  and `retryable` flags. Per-code decisions live in the `KNOWN` table; unknown codes fall back to a
  strategy derived from `Status`, so new backend codes still behave sensibly.
- `@i18n/apiErrorText.ts` — `describeApiError(result, sourceText?)` resolves the localized
  `title` / `message` / `action` for the active language and fills `{field}` / `{max}` / `{min}` /
  `{options}` from the envelope `Data` or a `|detail` suffix. Unknown codes fall back to a generic,
  still-actionable message.

Use `showApiError(result, retry?)` from `@popup/index` to present a failure. It:

- opens the login flow for `auth` errors instead of an error dialog,
- shows a **retry** button bound to `retry` for `manual` (retryable) errors,
- shows a single-button notice otherwise,
- returns the chosen strategy so the caller can skip its own messaging.

Each catalog code must have `title` + `message` in every locale (`errors.api.<Code>`), plus the shared
`errors.retry` / `errors.dismiss` / `errors.goLogin` labels. When the backend adds a new error code,
add it to `KNOWN` (if it needs a non-default strategy) and add its `errors.api.<Code>` text to all
locales; `scripts/check-i18n.mjs` enforces key parity.

## Outbound pacing (IP ban avoidance)

The backend bans a source IP for a while when it sees more than ~5 requests per second, and
every call from that IP then times out. A page can fire several requests at once on startup,
so `requestScheduler.ts` gates every `getData`/`login` fetch through one shared sliding-window
limiter (4 requests / ~1.1 s), queuing the excess instead of dropping it. Keep new outbound
calls going through `getData` so they share this pacing. Network-mocked tests set
`window.__DISABLE_REQUEST_THROTTLE__` (via `addInitScript`) to skip pacing since they never
reach the API.

## API request timeouts

Requests have a 15-second deadline that covers both response headers and the response body. The
larger `SubmitExperiment` and `ConfirmExperiment` payloads use a 60-second deadline. Timed-out
`getData` calls use eligible offline cache entries first. These upload timeouts then ask users to check
whether the upload completed before retrying; other timeouts return the localized `Request.Timeout`
error; login timeouts return the same error directly. Callers can set `getData`’s `timeoutMs` option
for a different deadline; pacing queue time is excluded. Tests may override the default deadline with
`window.__API_REQUEST_TIMEOUT_MS__`.

## Important Notes

- All requests are **POST** only
- Don't use `fetch()` directly — you'll lose auth headers, error logging, and offline cache
- The Interceptor auto-shows a loading message and hides it when done
- Rate limiting currently only applies to `/Messages/PostComment`
