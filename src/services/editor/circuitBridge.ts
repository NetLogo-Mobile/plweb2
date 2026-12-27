import type { ApiPath, APIParam, APIResult } from '@api/types'

const CHANNEL = 'plweb2:phy-engine-web:v1'
const EDITOR_PATH = 'circuit-editor/embed.html?portal=1'
export const CIRCUIT_EDITOR_INITIALIZATION_TIMEOUT_MS = 60_000
export const CIRCUIT_EDITOR_REQUEST_TIMEOUT_MS = 30_000
// Importing a document waits for every component model download, which can take minutes on a
// slow connection. Keep a finite bound so a stuck iframe still fails with a retryable error.
export const CIRCUIT_EDITOR_IMPORT_TIMEOUT_MS = 600_000
const API_PATHS = new Set<ApiPath>([
  '/Contents/GetExperiment',
  '/Contents/QueryExperiments',
  '/Contents/GetSummary',
])

export type CircuitStartupStage = 'bootstrap' | 'catalog' | 'scene' | 'engine-js' | 'wasm' | 'editor-ready'
export type CircuitDiagnostic = {
  category: 'network' | 'http' | 'mime' | 'parse' | 'runtime' | 'unknown'
  status?: number
}
export type CircuitProgress = {
  scope: 'startup' | 'resource'
  stage: CircuitStartupStage | 'component'
  state: 'loading' | 'ready' | 'failed'
  generation: number
  revision: number
  error?: CircuitDiagnostic
}

const STARTUP_ORDER: CircuitStartupStage[] = ['bootstrap', 'catalog', 'scene', 'engine-js', 'wasm', 'editor-ready']
const STARTUP_STAGES = new Set<string>(STARTUP_ORDER)
const ERROR_CATEGORIES = new Set(['network', 'http', 'mime', 'parse', 'runtime', 'unknown'])

function parseProgress(value: unknown): CircuitProgress | null {
  if (!value || typeof value !== 'object') return null
  const data = value as Record<string, unknown>
  const { scope, stage, state, generation, revision } = data
  if (scope !== 'startup' && scope !== 'resource') return null
  if (typeof stage !== 'string' || (scope === 'startup' ? !STARTUP_STAGES.has(stage) : stage !== 'component')) return null
  if (state !== 'loading' && state !== 'ready' && state !== 'failed') return null
  if (typeof generation !== 'number' || !Number.isSafeInteger(generation) || generation < 0) return null
  if (typeof revision !== 'number' || !Number.isSafeInteger(revision) || revision < 0) return null
  let error: CircuitDiagnostic | undefined
  if (state === 'failed') {
    if (!data.error || typeof data.error !== 'object') return null
    const diagnostic = data.error as Record<string, unknown>
    if (typeof diagnostic.category !== 'string' || !ERROR_CATEGORIES.has(diagnostic.category)) return null
    if (diagnostic.status !== undefined && (diagnostic.category !== 'http' || typeof diagnostic.status !== 'number'
      || !Number.isInteger(diagnostic.status) || diagnostic.status < 100 || diagnostic.status > 599)) return null
    error = { category: diagnostic.category as CircuitDiagnostic['category'] }
    if (diagnostic.status !== undefined) error.status = diagnostic.status as number
  } else if (data.error !== undefined) return null
  return { scope, stage: stage as CircuitProgress['stage'], state, generation, revision, ...(error ? { error } : {}) }
}

function copyProgress(value: CircuitProgress): CircuitProgress {
  return { ...value, ...(value.error ? { error: { ...value.error } } : {}) }
}

export class CircuitInitializationError extends Error {
  readonly progress: CircuitProgress | null
  readonly timedOut: boolean

  constructor(message: string, progress: CircuitProgress | null, timedOut = false) {
    super(message)
    this.name = 'CircuitInitializationError'
    this.progress = progress ? copyProgress(progress) : null
    this.timedOut = timedOut
  }
}

type EditorMessage = {
  channel: typeof CHANNEL
  type: string
  id?: string
  path?: ApiPath
  body?: unknown
  error?: unknown
  scope?: unknown
  stage?: unknown
  state?: unknown
  generation?: unknown
  revision?: unknown
  diagnostic?: unknown
  result?: unknown
  document?: unknown
  thumbnail?: string | null
}

type Pending<T = unknown> = { resolve: (value: T) => void; reject: (error: Error) => void; timer: number }

export class CircuitEditorBridge {
  readonly iframe: HTMLIFrameElement
  private readonly targetOrigin: string
  private readonly postOrigin: string
  private readonly requests = new Map<string, Pending>()
  private sequence = 0
  private closed = false
  private initialization: 'pending' | 'ready' | 'failed' = 'pending'
  private startupProgress: CircuitProgress | null = null
  private resourceProgress: CircuitProgress | null = null
  private readonly progressListeners = new Set<(progress: CircuitProgress) => void>()
  private readyResolve!: () => void
  private readyReject!: (error: Error) => void
  readonly ready = new Promise<void>((resolve, reject) => {
    this.readyResolve = resolve
    this.readyReject = reject
  })
  private readonly initializationTimer: number
  private readonly onMessage = (event: MessageEvent<EditorMessage>) => { void this.receive(event) }

  constructor(container: HTMLElement, baseUrl: string, iframeTitle: string) {
    const editorUrl = new URL(EDITOR_PATH, baseUrl)
    this.targetOrigin = editorUrl.origin
    // Packaged Electron uses file: URLs, whose opaque origin cannot be a targetOrigin.
    // Incoming messages still require the exact iframe WindowProxy and origin.
    this.postOrigin = editorUrl.protocol === 'file:' ? '*' : editorUrl.origin
    this.initializationTimer = window.setTimeout(() => {
      this.failInitialization(new CircuitInitializationError('Circuit editor initialization timed out', this.startupProgress, true))
    }, CIRCUIT_EDITOR_INITIALIZATION_TIMEOUT_MS)
    this.iframe = document.createElement('iframe')
    this.iframe.title = iframeTitle
    this.iframe.className = 'circuit-editor-frame'
    this.iframe.allow = 'fullscreen; clipboard-read; clipboard-write'
    this.iframe.referrerPolicy = 'same-origin'
    this.iframe.addEventListener('load', () => {
      if (this.closed) return
      const frame = this.iframe.contentWindow
      if (frame) frame.postMessage({ channel: CHANNEL, type: 'portal:init' }, this.postOrigin)
    })
    window.addEventListener('message', this.onMessage)
    container.replaceChildren(this.iframe)
    this.iframe.src = editorUrl.toString()
  }

  get lastStartupProgress(): CircuitProgress | null {
    return this.startupProgress ? copyProgress(this.startupProgress) : null
  }

  subscribeProgress(listener: (progress: CircuitProgress) => void): () => void {
    if (this.closed) return () => {}
    this.progressListeners.add(listener)
    if (this.startupProgress) listener(copyProgress(this.startupProgress))
    if (this.resourceProgress) listener(copyProgress(this.resourceProgress))
    return () => { this.progressListeners.delete(listener) }
  }

  private failInitialization(error: Error): void {
    if (this.initialization !== 'pending') return
    this.initialization = 'failed'
    window.clearTimeout(this.initializationTimer)
    this.readyReject(error)
  }

  private acceptProgress(progress: CircuitProgress): boolean {
    if (this.closed || this.initialization === 'failed') return false
    const startup = this.startupProgress
    if (startup && progress.generation < startup.generation) return false
    if (!startup || progress.generation > startup.generation) {
      // A resource completion cannot introduce a new startup generation.
      if (progress.scope !== 'startup' || this.initialization !== 'pending') return false
      if (startup && (progress.stage !== 'bootstrap' || progress.state !== 'loading')) return false
      this.resourceProgress = null
    }
    const previous = progress.scope === 'startup' ? this.startupProgress : this.resourceProgress
    if (previous && previous.generation === progress.generation) {
      if (progress.revision <= previous.revision) return false
      if (progress.scope === 'startup' && (this.initialization !== 'pending'
        || previous.state === 'failed' || (previous.stage === 'editor-ready' && previous.state === 'ready'))) return false
      // A completed stage within the same startup cannot be re-entered by a later revision.
      if (progress.scope === 'startup' && previous.state === 'ready'
        && STARTUP_ORDER.indexOf(progress.stage as CircuitStartupStage) <= STARTUP_ORDER.indexOf(previous.stage as CircuitStartupStage)) return false
    }
    if (progress.scope === 'startup') this.startupProgress = progress
    else this.resourceProgress = progress
    if (progress.scope === 'startup' && progress.state === 'failed') {
      this.failInitialization(new CircuitInitializationError('Circuit editor failed to initialize', progress))
    }
    for (const listener of this.progressListeners) listener(copyProgress(progress))
    return true
  }

  private post<T>(
    type: string,
    payload: Record<string, unknown> = {},
    timeoutMs: number = CIRCUIT_EDITOR_REQUEST_TIMEOUT_MS,
  ): Promise<T> {
    if (this.closed || !this.iframe.contentWindow) return Promise.reject(new Error('Circuit editor is closed'))
    const id = String(++this.sequence)
    return new Promise<T>((resolve, reject) => {
      const timer = window.setTimeout(() => {
        this.requests.delete(id)
        reject(new Error(`Circuit editor request timed out: ${type}`))
      }, timeoutMs)
      this.requests.set(id, { resolve: resolve as (value: unknown) => void, reject, timer })
      this.iframe.contentWindow!.postMessage({ channel: CHANNEL, type, id, ...payload }, this.postOrigin)
    })
  }

  async load(document: unknown, meta?: unknown): Promise<void> {
    await this.ready
    // The editor answers only after every component model in the document has loaded. That
    // download can legitimately take minutes on a slow connection, so the short request deadline
    // does not apply, but a stuck import still fails and can be retried.
    const result = await this.post<{ loaded: boolean }>('editor:load', { document, meta }, CIRCUIT_EDITOR_IMPORT_TIMEOUT_MS)
    if (!result?.loaded) throw new Error('Circuit editor did not load the document')
  }

  async snapshot(): Promise<{ document: unknown; thumbnail: string | null }> {
    await this.ready
    return this.post('editor:snapshot', { includeThumbnail: false })
  }

  close(): void {
    if (this.closed) return
    this.closed = true
    window.clearTimeout(this.initializationTimer)
    this.failInitialization(new Error('Circuit editor closed'))
    this.progressListeners.clear()
    window.removeEventListener('message', this.onMessage)
    for (const request of this.requests.values()) {
      window.clearTimeout(request.timer)
      request.reject(new Error('Circuit editor closed'))
    }
    this.requests.clear()
    this.iframe.src = 'about:blank'
    this.iframe.remove()
  }

  private async receive(event: MessageEvent<EditorMessage>): Promise<void> {
    if (this.closed || event.origin !== this.targetOrigin || event.source !== this.iframe.contentWindow) return
    const message = event.data
    if (!message || message.channel !== CHANNEL) return
    if (message.type === 'editor:progress') {
      const progress = parseProgress(message)
      if (progress) this.acceptProgress(progress)
      return
    }
    if (message.type === 'editor:ready') {
      if (this.initialization !== 'pending') return
      this.initialization = 'ready'
      window.clearTimeout(this.initializationTimer)
      this.readyResolve()
      window.dispatchEvent(new CustomEvent('plweb2:circuit-ready'))
      return
    }
    if (message.type === 'editor:export') {
      window.dispatchEvent(new CustomEvent('plweb2:circuit-export', { detail: this }))
      return
    }
    if (message.type === 'editor:back') {
      window.dispatchEvent(new CustomEvent('plweb2:circuit-back'))
      return
    }
    if (message.type === 'editor:changed') {
      window.dispatchEvent(new CustomEvent('plweb2:circuit-changed'))
      return
    }
    if (message.type === 'editor:error') {
      if (this.initialization !== 'pending') return
      if (message.scope !== undefined || message.generation !== undefined || message.revision !== undefined || message.diagnostic !== undefined) {
        const progress = parseProgress({ ...message, state: 'failed', error: message.diagnostic })
        if (!progress || progress.scope !== 'startup' || !this.acceptProgress(progress)) return
      } else {
        const text = typeof message.error === 'string' ? message.error : 'Circuit editor failed to initialize'
        this.failInitialization(new CircuitInitializationError(text, this.startupProgress))
      }
      window.dispatchEvent(new CustomEvent('plweb2:circuit-error', { detail: 'Circuit editor failed to initialize' }))
      return
    }
    if (message.type === 'api:request') {
      if (!message.id || !message.path || !API_PATHS.has(message.path)) {
        this.reply(message.id, new Error('This API path is not permitted in the circuit editor'))
        return
      }
      try {
        const result = await this.callPortalAPI(message.path, message.body)
        this.reply(message.id, undefined, result)
      } catch (error) {
        this.reply(message.id, error instanceof Error ? error : new Error(String(error)))
      }
      return
    }
    if (message.type === 'editor:response' && message.id) {
      const request = this.requests.get(message.id)
      if (!request) return
      this.requests.delete(message.id)
      window.clearTimeout(request.timer)
      if (message.error) request.reject(new Error(typeof message.error === 'string' ? message.error : 'Circuit editor request failed'))
      else request.resolve(message.result)
    }
  }

  private reply(id: string | undefined, error?: Error, result?: unknown): void {
    if (this.closed || !id || !this.iframe.contentWindow) return
    this.iframe.contentWindow.postMessage({ channel: CHANNEL, type: 'api:response', id, error: error?.message, result }, this.postOrigin)
  }

  private async callPortalAPI(path: ApiPath, body: unknown): Promise<APIResult<typeof path>> {
    const { getData } = await import('@api/getData')
    return getData(path, body as APIParam<typeof path>)
  }
}
