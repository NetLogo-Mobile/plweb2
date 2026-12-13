import test from 'node:test'
import assert from 'node:assert/strict'
import { CircuitEditorBridge } from '../src/services/editor/circuitBridge.ts'

function setup(base = 'https://portal.example/') {
  const timers = new Map()
  const listeners = new Map()
  const sent = []
  let sequence = 0
  const frame = {
    contentWindow: { postMessage: (...args) => sent.push(args) },
    addEventListener: (type, listener) => listeners.set(`frame:${type}`, listener),
    remove() {},
  }
  globalThis.window = {
    setTimeout: fn => { timers.set(++sequence, fn); return sequence },
    clearTimeout: id => timers.delete(id),
    addEventListener: (type, listener) => listeners.set(type, listener),
    removeEventListener: type => listeners.delete(type),
    dispatchEvent() {},
  }
  globalThis.document = { createElement: () => frame }
  const bridge = new CircuitEditorBridge({ replaceChildren() {} }, base, 'Circuit experiment editor')
  return {
    bridge, frame, timers, sent, listeners,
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
