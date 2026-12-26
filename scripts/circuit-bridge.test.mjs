import test from 'node:test'
import assert from 'node:assert/strict'
import { CircuitEditorBridge, CircuitInitializationError } from '../src/services/editor/circuitBridge.ts'

function setup(base = 'https://portal.example/') {
  const timers = new Map()
  const delays = new Map()
  const listeners = new Map()
  const sent = []
  let sequence = 0
  const frame = {
    contentWindow: { postMessage: (...args) => sent.push(args) },
    addEventListener: (type, listener) => listeners.set(`frame:${type}`, listener),
    remove() {},
  }
  globalThis.window = {
    setTimeout: (fn, ms) => { const id = ++sequence; timers.set(id, fn); delays.set(id, ms); return id },
    clearTimeout: id => { timers.delete(id); delays.delete(id) },
    addEventListener: (type, listener) => listeners.set(type, listener),
    removeEventListener: type => listeners.delete(type),
    dispatchEvent() {},
  }
  globalThis.document = { createElement: () => frame }
  const bridge = new CircuitEditorBridge({ replaceChildren() {} }, base, 'Circuit experiment editor')
  return {
    bridge, frame, timers, delays, sent, listeners,
    ready: () => listeners.get('message')({ origin: new URL(base).origin, source: frame.contentWindow, data: { channel: 'plweb2:phy-engine-web:v1', type: 'editor:ready' } }),
  }
}

test('initialization times out and close releases pending readiness', async () => {
  let state = setup()
  const timedOut = assert.rejects(state.bridge.ready, /initialization timed out/)
  state.timers.values().next().value()
  await timedOut
  state.bridge.close()
  state = setup()
  const closed = assert.rejects(state.bridge.ready, /closed/)
  state.bridge.close()
  await closed
  assert.equal(state.timers.size, 0)
  assert.equal(state.listeners.has('message'), false)
})

test('ready clears the startup deadline and uses exact web origins', async () => {
  const state = setup()
  state.listeners.get('frame:load')()
  assert.equal(state.sent[0][1], 'https://portal.example')
  state.ready()
  await state.bridge.ready
  assert.equal(state.timers.size, 0)
  state.bridge.close()
})

test('file embeds use a valid outgoing target and still verify the frame source', async () => {
  const state = setup('file:///app/dist/')
  state.listeners.get('frame:load')()
  assert.equal(state.sent[0][1], '*')
  state.listeners.get('message')({ origin: 'null', source: {}, data: { channel: 'plweb2:phy-engine-web:v1', type: 'editor:ready' } })
  assert.equal(state.timers.size, 1)
  state.ready()
  await state.bridge.ready
  assert.equal(state.timers.size, 0)
  state.bridge.close()
})


const progress = (stage, state, revision, extra = {}) => ({
  type: 'editor:progress', scope: 'startup', generation: 1, stage, state, revision, ...extra,
})
function send(state, data, extra = {}) {
  state.listeners.get('message')({
    origin: 'https://portal.example', source: state.frame.contentWindow,
    data: { channel: 'plweb2:phy-engine-web:v1', ...data }, ...extra,
  })
}

test('typed startup progress preserves the original deadline and timeout stage', async () => {
  const state = setup()
  const deadline = [...state.timers.entries()][0]
  const seen = []
  const unsubscribe = state.bridge.subscribeProgress(event => seen.push(event))
  send(state, progress('scene', 'loading', 2))
  send(state, progress('component', 'failed', 3, { scope: 'resource', error: { category: 'network' } }))
  send(state, progress('wasm', 'loading', 4))
  assert.equal(state.bridge.lastStartupProgress.stage, 'wasm')
  assert.equal(seen.length, 3)
  assert.equal(state.timers.size, 1)
  assert.equal([...state.timers.values()][0], deadline[1])
  const rejected = assert.rejects(state.bridge.ready, error => {
    assert.ok(error instanceof CircuitInitializationError)
    assert.equal(error.timedOut, true)
    assert.equal(error.progress.stage, 'wasm')
    return true
  })
  deadline[1]()
  await rejected
  send(state, progress('editor-ready', 'ready', 5))
  state.ready()
  assert.equal(state.bridge.lastStartupProgress.stage, 'wasm')
  unsubscribe()
  state.bridge.close()
})

test('progress validates identity and rejects malformed, stale and cross-scope messages', async () => {
  const state = setup()
  const seen = []
  state.bridge.subscribeProgress(event => seen.push(event))
  send(state, progress('scene', 'loading', 1), { source: {} })
  send(state, progress('scene', 'loading', 1), { origin: 'https://foreign.example' })
  for (const extra of [
    { stage: 'private-url' }, { scope: 'resource' }, { generation: '1' },
    { revision: NaN }, { revision: -1 }, { revision: Infinity }, { revision: 0.5 },
    { state: 'failed', error: { category: 'secret' } },
    { state: 'failed', error: { category: 'http', status: '503' } },
    { state: 'failed', error: { category: 'http', status: 999 } },
    { state: 'failed', error: { category: 'network', status: 503 } },
  ]) send(state, progress('scene', 'loading', 1, extra))
  assert.equal(seen.length, 0)
  send(state, progress('scene', 'loading', 2))
  send(state, progress('scene', 'loading', 2, { replay: true }))
  send(state, progress('wasm', 'loading', 1))
  send(state, progress('scene', 'loading', 4, { generation: 0 }))
  send(state, progress('component', 'ready', 100, { scope: 'resource', generation: 2 }))
  assert.equal(seen.length, 1)
  send(state, progress('bootstrap', 'loading', 3, { generation: 2 }))
  send(state, progress('component', 'ready', 7, { scope: 'resource', generation: 2 }))
  send(state, progress('wasm', 'loading', 5, { generation: 2, replay: true }))
  assert.equal(state.bridge.lastStartupProgress.stage, 'wasm')
  assert.equal(seen.length, 4)
  // Listeners and getters receive copies, including the nested diagnostic.
  seen[3].stage = 'catalog'
  const snapshot = state.bridge.lastStartupProgress
  snapshot.stage = 'bootstrap'
  assert.equal(state.bridge.lastStartupProgress.stage, 'wasm')
  state.ready()
  await state.bridge.ready
  state.bridge.close()
})

test('failure is terminal, sanitized and replay cannot turn resource errors into startup errors', async () => {
  const state = setup()
  const rejected = assert.rejects(state.bridge.ready, error => {
    assert.equal(error.progress.stage, 'scene')
    assert.deepEqual(error.progress.error, { category: 'http', status: 503 })
    assert.equal(JSON.stringify(error.progress).includes('private'), false)
    return true
  })
  send(state, progress('scene', 'failed', 1, { error: { category: 'http', status: 503, message: 'private' } }))
  send(state, progress('editor-ready', 'ready', 2))
  state.ready()
  await rejected
  assert.equal(state.bridge.lastStartupProgress.state, 'failed')
  assert.equal(state.timers.size, 0)
  state.bridge.close()

  const ready = setup()
  send(ready, progress('editor-ready', 'ready', 2))
  ready.ready()
  await ready.bridge.ready
  send(ready, progress('component', 'failed', 3, { scope: 'resource', error: { category: 'network' } }))
  send(ready, { type: 'editor:error', scope: 'resource', generation: 1, revision: 3, stage: 'component', diagnostic: { category: 'network' }, error: 'failed' })
  assert.equal(ready.bridge.lastStartupProgress.state, 'ready')
  ready.bridge.close()
})

test('legacy errors remain supported, while close and unsubscribe isolate old instances', async () => {
  const state = setup()
  const events = []
  const unsubscribe = state.bridge.subscribeProgress(value => events.push(value))
  send(state, progress('catalog', 'loading', 1))
  unsubscribe()
  send(state, progress('scene', 'loading', 2))
  assert.equal(events.length, 1)
  const rejected = assert.rejects(state.bridge.ready, /old runtime failure/)
  send(state, { type: 'editor:error', error: 'old runtime failure' })
  await rejected
  const oldListener = state.listeners.get('message')
  state.bridge.close()
  state.bridge.subscribeProgress(value => events.push(value))
  oldListener({ origin: 'https://portal.example', source: state.frame.contentWindow,
    data: { channel: 'plweb2:phy-engine-web:v1', ...progress('wasm', 'loading', 3) } })
  assert.equal(events.length, 1)
})


test('a replayed typed startup error carries structured metadata without trusting its raw text', async () => {
  const state = setup()
  const rejected = assert.rejects(state.bridge.ready, error => {
    assert.equal(error.message, 'Circuit editor failed to initialize')
    assert.equal(error.progress.stage, 'engine-js')
    assert.equal(error.progress.generation, 3)
    assert.deepEqual(error.progress.error, { category: 'mime' })
    return true
  })
  send(state, {
    type: 'editor:error', scope: 'startup', generation: 3, revision: 8,
    stage: 'engine-js', diagnostic: { category: 'mime', message: 'private' },
    error: 'private URL and credentials', replay: true,
  })
  await rejected
  assert.equal(state.timers.size, 0)
  state.bridge.close()
})

test('resource errors cannot settle readiness before the startup signal', async () => {
  const state = setup()
  send(state, progress('wasm', 'ready', 3))
  send(state, progress('component', 'failed', 4, { scope: 'resource', error: { category: 'network' } }))
  send(state, {
    type: 'editor:error', scope: 'resource', generation: 1, revision: 4,
    stage: 'component', diagnostic: { category: 'network' }, error: 'resource failed',
  })
  assert.equal(state.timers.size, 1)
  assert.equal(state.bridge.lastStartupProgress.stage, 'wasm')
  state.ready()
  await state.bridge.ready
  state.bridge.close()
})

test('a completed stage is not re-entered by an out-of-order higher revision', async () => {
  const state = setup()
  const seen = []
  state.bridge.subscribeProgress(event => seen.push(event))
  send(state, progress('catalog', 'ready', 2))
  send(state, progress('engine-js', 'loading', 3))
  send(state, progress('wasm', 'ready', 4))
  // engine-js already completed: a stale loading state with a higher revision is dropped.
  send(state, progress('engine-js', 'loading', 5))
  send(state, progress('catalog', 'loading', 6))
  // advancing to the next stage is still accepted
  send(state, progress('editor-ready', 'loading', 7))
  assert.deepEqual(seen.map(event => `${event.stage}/${event.state}`), [
    'catalog/ready', 'engine-js/loading', 'wasm/ready', 'editor-ready/loading',
  ])
  assert.equal(state.bridge.lastStartupProgress.stage, 'editor-ready')
  state.ready()
  await state.bridge.ready
  state.bridge.close()
})

test('editor import keeps a long deadline for slow component downloads while snapshots use 30 seconds', async () => {
  const state = setup()
  state.ready()
  await state.bridge.ready
  assert.equal(state.timers.size, 0)

  const loading = state.bridge.load({ Type: 0 })
  await new Promise(resolve => setImmediate(resolve))
  const loadRequest = state.sent.at(-1)[0]
  assert.equal(loadRequest.type, 'editor:load')
  assert.deepEqual([...state.delays.values()], [600_000])
  // A slow component download may take minutes; the short request deadline no longer applies.
  send(state, { type: 'editor:response', id: loadRequest.id, result: { loaded: true } })
  await loading
  assert.equal(state.timers.size, 0)

  const snapshot = state.bridge.snapshot()
  const snapshotRejected = assert.rejects(snapshot, /timed out: editor:snapshot/)
  await new Promise(resolve => setImmediate(resolve))
  const snapshotRequest = state.sent.at(-1)[0]
  assert.equal(snapshotRequest.type, 'editor:snapshot')
  assert.equal(snapshotRequest.includeThumbnail, false)
  assert.deepEqual([...state.delays.values()], [30_000])
  state.timers.values().next().value()
  await snapshotRejected
  state.bridge.close()
})

test('a stuck import still times out with the retryable request error after its long budget', async () => {
  const state = setup()
  state.ready()
  await state.bridge.ready
  const loading = state.bridge.load({ Type: 0 })
  const timedOut = assert.rejects(loading, /request timed out: editor:load/)
  await new Promise(resolve => setImmediate(resolve))
  assert.deepEqual([...state.delays.values()], [600_000])
  state.timers.values().next().value()
  await timedOut
  state.bridge.close()
})

test('closing rejects a pending editor import and clears its timer', async () => {
  const state = setup()
  state.ready()
  await state.bridge.ready
  const loading = state.bridge.load({ Type: 0 })
  const closed = assert.rejects(loading, /Circuit editor closed/)
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(state.timers.size, 1)
  state.bridge.close()
  await closed
  assert.equal(state.timers.size, 0)
})
