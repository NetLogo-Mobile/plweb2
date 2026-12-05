let wasmInstance: any = null
let wasmInstancePromise: Promise<any> | null = null

/**
 * Lazily initializes and caches the WebAssembly instance.
 * Concurrent callers share initialization; a failed initialization can be retried.
 */
export async function getWasmInstance() {
  if (wasmInstance) return wasmInstance
  if (wasmInstancePromise) return wasmInstancePromise
  wasmInstancePromise = (async () => {
    const pltxt2htm = (await import('./vendor/pltxt2htm.js')).default
    wasmInstance = await pltxt2htm()
    wasmInstancePromise = null
    return wasmInstance
  })().catch((error) => {
    wasmInstancePromise = null
    throw error
  })
  return wasmInstancePromise
}
