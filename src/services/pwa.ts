const PWA_UPDATE_CHECK_INTERVAL = 60 * 60 * 1000

function watchController(workers: ServiceWorkerContainer, scope: string) {
  let controller = workers.controller
  let reloading = false

  function reload() {
    if (reloading) return
    reloading = true
    window.location.reload()
  }

  // The worker may have taken over between loading the document and running this script.
  function checkBuild(worker: ServiceWorker) {
    const { port1, port2 } = new MessageChannel()
    // Legacy workers don't reply. Never delay registration or future controller changes.
    const timeout = window.setTimeout(() => port1.close(), 5000)
    port1.onmessage = ({ data }: MessageEvent<unknown>) => {
      window.clearTimeout(timeout)
      port1.close()
      if (worker !== workers.controller || typeof data !== 'string' || !data) return

      // Don't loop if a reload still returns an outdated document for this worker.
      const key = `plweb:pwa-reload:${scope}`
      try {
        if (data === __BUILD_HASH__) {
          sessionStorage.removeItem(key)
          return
        }
        if (sessionStorage.getItem(key) === data) return
        sessionStorage.setItem(key, data)
      } catch {
        // Without per-tab storage, only reload on an observed controller replacement.
        return
      }
      reload()
    }
    try {
      worker.postMessage({ type: 'PLWEB_BUILD' }, [port2])
    } catch {
      window.clearTimeout(timeout)
      port1.close()
    }
  }

  workers.addEventListener('controllerchange', () => {
    const previous = controller
    controller = workers.controller
    if (!controller || controller === previous) return
    if (previous) reload()
    else checkBuild(controller)
  })
  if (controller) checkBuild(controller)
}

function scheduleUpdateChecks(registration: ServiceWorkerRegistration) {
  const checkForUpdate = () => {
    if (!navigator.onLine) return
    registration.update().catch((error) => {
      window.$ErrorLogger?.captureError({
        type: 'custom',
        message: 'Failed to check for PWA update',
        context: { error },
      })
    })
  }

  checkForUpdate()
  window.setInterval(checkForUpdate, PWA_UPDATE_CHECK_INTERVAL)
  window.addEventListener('online', checkForUpdate)
  window.addEventListener('focus', checkForUpdate)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkForUpdate()
  })
}

export function registerPWA(workers: ServiceWorkerContainer) {
  const script = new URL(`${import.meta.env.BASE_URL}sw.js`, document.baseURI)
  const scope = new URL('./', script).href
  watchController(workers, scope)
  workers
    .register(script.href, { scope, updateViaCache: 'none' })
    .then(scheduleUpdateChecks)
    .catch((error) => {
      window.$ErrorLogger?.captureError({
        type: 'custom',
        message: 'Failed to register PWA service worker',
        context: { error },
      })
    })
}
