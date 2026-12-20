import type { ApiPath, APIParam, APIResult } from '@api/types'

const CHANNEL = 'plweb2:phy-engine-web:v1'
const EDITOR_PATH = 'circuit-editor/embed.html?portal=1'
export const CIRCUIT_EDITOR_INITIALIZATION_TIMEOUT_MS = 60_000
export const CIRCUIT_EDITOR_REQUEST_TIMEOUT_MS = 30_000
const API_PATHS = new Set<ApiPath>([
  '/Contents/GetExperiment',
  '/Contents/QueryExperiments',
  '/Contents/GetSummary',
])

type EditorMessage = {
  channel: typeof CHANNEL
  type: string
  id?: string
  path?: ApiPath
  body?: unknown
  error?: string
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
      this.readyReject(new Error('Circuit editor initialization timed out'))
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

  private post<T>(type: string, payload: Record<string, unknown> = {}): Promise<T> {
    if (this.closed || !this.iframe.contentWindow) return Promise.reject(new Error('Circuit editor is closed'))
    const id = String(++this.sequence)
    return new Promise<T>((resolve, reject) => {
      const timer = window.setTimeout(() => {
        this.requests.delete(id)
        reject(new Error(`Circuit editor request timed out: ${type}`))
      }, CIRCUIT_EDITOR_REQUEST_TIMEOUT_MS)
      this.requests.set(id, { resolve: resolve as (value: unknown) => void, reject, timer })
      this.iframe.contentWindow!.postMessage({ channel: CHANNEL, type, id, ...payload }, this.postOrigin)
    })
  }

  async load(document: unknown): Promise<void> {
    await this.ready
    const result = await this.post<{ loaded: boolean }>('editor:load', { document })
    if (!result?.loaded) throw new Error('Circuit editor did not load the document')
  }

  async snapshot(): Promise<{ document: unknown; thumbnail: string | null }> {
    await this.ready
    return this.post('editor:snapshot')
  }

  close(): void {
    if (this.closed) return
    this.closed = true
    window.clearTimeout(this.initializationTimer)
    this.readyReject(new Error('Circuit editor closed'))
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
    if (message.type === 'editor:ready') {
      window.clearTimeout(this.initializationTimer)
      this.readyResolve()
      window.dispatchEvent(new CustomEvent('plweb2:circuit-ready'))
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
      const error = new Error(message.error || 'Circuit editor failed to initialize')
      window.clearTimeout(this.initializationTimer)
      this.readyReject(error)
      window.dispatchEvent(new CustomEvent('plweb2:circuit-error', { detail: error.message }))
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
      if (message.error) request.reject(new Error(message.error))
      else request.resolve(message.result)
    }
  }

  private reply(id: string | undefined, error?: Error, result?: unknown): void {
    if (!id || !this.iframe.contentWindow) return
    this.iframe.contentWindow.postMessage({ channel: CHANNEL, type: 'api:response', id, error: error?.message, result }, this.postOrigin)
  }

  private async callPortalAPI(path: ApiPath, body: unknown): Promise<APIResult<typeof path>> {
    const { getData } = await import('@api/getData')
    return getData(path, body as APIParam<typeof path>)
  }
}
