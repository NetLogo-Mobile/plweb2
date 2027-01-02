/// <reference lib="webworker" />

import { matchPrecache, precacheAndRoute } from 'workbox-precaching'
import { clientsClaim, setCacheNameDetails } from 'workbox-core'
import { registerRoute } from 'workbox-routing'
import { CacheFirst, StaleWhileRevalidate } from 'workbox-strategies'
import { ExpirationPlugin } from 'workbox-expiration'

declare let self: ServiceWorkerGlobalScope

const DEFAULT_AVATAR_URL = `${import.meta.env.BASE_URL}assets/user/default-avatar.png`
const DEFAULT_COVER_URL = `${import.meta.env.BASE_URL}assets/messages/Experiment-Default.png`
const STATIC_IMAGE_CACHE = 'static-images-v1'

const scope = self.registration.scope
const manifest = self.__WB_MANIFEST
const shell = manifest.find(
  (entry) => typeof entry !== 'string' && entry.url.startsWith('pwa-shell-'),
)
if (!shell || typeof shell === 'string' || !shell.integrity)
  throw new Error('Missing verified shell')
const { url: shellUrl, integrity } = shell

// An older install could have cached yesterday's HTML under today's revision.
// Only retire our exact legacy precache after the replacement has installed.
setCacheNameDetails({ precache: 'precache-plweb-v3' })
precacheAndRoute(manifest)
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.delete(`workbox-precache-v2-${scope}`))
})
self.skipWaiting()
clientsClaim()

self.addEventListener('message', (event) => {
  if (event.data?.type === 'PLWEB_BUILD') event.ports[0]?.postMessage(__BUILD_HASH__)
})

// Only handle the hash router's own entry points, not the embedded editor or other pages.
registerRoute(
  ({ request, url }) => {
    const path = url.origin + url.pathname
    return request.mode === 'navigate' && (path === scope || path === `${scope}index.html`)
  },
  async ({ url }) => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 3000)
    try {
      const response = await fetch(url, {
        cache: 'no-store',
        integrity,
        redirect: 'error',
        signal: controller.signal,
      })
      if (response.ok) return response
    } catch {
      // Offline, a slow connection or a proxy serving a different build.
    } finally {
      clearTimeout(timer)
    }
    return (await matchPrecache(shellUrl)) || fetch(shellUrl, { integrity })
  },
)

// Cache optional modules on first use, independently of the install transaction.
registerRoute(
  ({ url }) => url.href.startsWith(`${scope}assets/`) && /-[\w-]{8}\.js$/.test(url.pathname),
  new CacheFirst({
    cacheName: `plweb-modules-${scope}`,
    plugins: [new ExpirationPlugin({ maxEntries: 300 })],
  }),
)

registerRoute(
  ({ request, url }) => request.destination === 'image' && url.href.startsWith(`${scope}assets/`),
  new StaleWhileRevalidate({
    cacheName: `plweb-images-${scope}`,
    plugins: [new ExpirationPlugin({ maxEntries: 150 })],
  }),
)

function isAvatarRequest(url: URL): boolean {
  return (
    url.pathname.includes('/@static/users/avatars/') || url.pathname.includes('/users/avatars/')
  )
}

function isCoverRequest(url: URL): boolean {
  return (
    url.pathname.includes('/@static/experiments/images/') ||
    url.pathname.includes('/experiments/images/')
  )
}

function isManagedImageRequest(request: Request, url: URL): boolean {
  return request.destination === 'image' && (isAvatarRequest(url) || isCoverRequest(url))
}

async function getFallbackResponse(url: URL): Promise<Response> {
  const fallbackUrl = isAvatarRequest(url) ? DEFAULT_AVATAR_URL : DEFAULT_COVER_URL
  return (await matchPrecache(fallbackUrl)) || fetch(fallbackUrl)
}

function requestUrl(request: RequestInfo | URL): string {
  return typeof request === 'string'
    ? request
    : request instanceof URL
      ? request.toString()
      : request.url
}

async function putInCache(request: RequestInfo | URL, response: Response) {
  try {
    const cache = await caches.open(STATIC_IMAGE_CACHE)
    await cache.put(request, response.clone())
  } catch {
    console.warn(`Failed to cache ${requestUrl(request)}`)
  }
}

async function tryCorsFetch(url: URL): Promise<Response> {
  return fetch(
    new Request(url.toString(), {
      mode: 'cors',
      credentials: 'omit',
    }),
  )
}

registerRoute(
  ({ request, url }) => isManagedImageRequest(request, url),
  async ({ request, url }) => {
    const cached = await caches.match(request, {
      ignoreSearch: false,
    })
    if (cached) {
      return cached
    }

    try {
      const corsResponse = await tryCorsFetch(url)
      if (corsResponse.ok) {
        await putInCache(request, corsResponse)
        return corsResponse
      }
      if (corsResponse.status === 404) {
        return await getFallbackResponse(url)
      }
    } catch {
      console.warn(`Failed to fetch ${request.url} in CORS mode.`)
    }

    try {
      const response = await fetch(request)
      if (response.ok) {
        await putInCache(request, response)
        return response
      }
      // Opaque cross-origin responses hide HTTP errors, including 404s.
      if (response.type === 'opaque') {
        return response
      }
      if (response.status === 404) {
        return await getFallbackResponse(url)
      }
    } catch {
      console.warn(`Failed to fetch ${request.url} in both CORS and default modes.`)
    }

    return getFallbackResponse(url)
  },
)

// Keep this catch-all route after the avatar and cover route so their fallbacks take precedence.
registerRoute(
  ({ request }) => request.destination === 'image',
  new CacheFirst({
    cacheName: STATIC_IMAGE_CACHE,
    plugins: [
      new ExpirationPlugin({
        maxEntries: 10000,
        maxAgeSeconds: 300 * 24 * 60 * 60,
      }),
    ],
  }),
)
