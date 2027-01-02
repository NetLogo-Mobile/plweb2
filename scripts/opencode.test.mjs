import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createServer, request } from 'node:http'
import https from 'node:https'
import test from 'node:test'
import { providers, runPasses } from './opencode.mjs'

const event = {
  issue: { number: 42, title: 'Fix the example' },
  pull_request: { title: 'Review the example', base: { sha: 'a'.repeat(40) } },
}
const slots = [1, 2, 3].map((slot) => ({
  slot,
  base: `https://example.invalid/v${slot}`,
  key: `fixture-key-${slot}`,
  model: `vendor/model-${slot}`,
}))

test('empty, incomplete and out-of-range groups do not run or produce a report', async () => {
  const groups = providers({
    OPENCODE_BASE_URL_1: 'https://example.invalid',
    OPENCODE_API_KEY_2: 'fixture',
    OPENCODE_BASE_URL_3: '   ',
    OPENCODE_API_KEY_3: 'fixture',
    OPENCODE_BASE_URL_4: 'https://example.invalid',
    OPENCODE_API_KEY_4: 'fixture',
  })
  assert.deepEqual(groups, [])
  for (const mode of ['review', 'fix']) {
    assert.equal(await runPasses(mode, event, groups, assert.fail), '')
  }
})

test('gaps keep their numbers and only groups without a model query /models', async (t) => {
  const groups = providers({
    OPENCODE_BASE_URL_3: `${slots[2].base}/`,
    OPENCODE_API_KEY_3: slots[2].key,
    OPENCODE_MODEL_3: slots[2].model,
    OPENCODE_BASE_URL_1: slots[0].base,
    OPENCODE_API_KEY_1: slots[0].key,
  })
  const discovery = t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, `${slots[0].base}/models`)
    assert.equal(options.headers.Authorization, `Bearer ${slots[0].key}`)
    return Response.json({ data: [{ id: 'auto' }, { id: 'second' }] })
  })
  const report = await runPasses('review', event, groups, async (_, __, url, id) => id)
  assert.equal(discovery.mock.callCount(), 1)
  assert.match(report, /Group 1\n\nauto\n\n### Group 3\n\nvendor\/model-3/)
})

test('both agents finish each pass before starting the next, including after failures', async () => {
  for (const mode of ['review', 'fix']) {
    const order = []
    const result = runPasses(mode, event, slots, async (_, __, url, id) => {
      order.push(id)
      await new Promise((resolve) => setImmediate(resolve))
      order.push('done')
      if (id === slots[1].model) throw new Error('fixture failure')
      return id
    })
    if (mode === 'fix') await assert.rejects(result, /group\(s\): 2/)
    else assert.match(await result, /Group 1[^]*Group 3/)
    assert.deepEqual(
      order,
      slots.flatMap(({ model }) => [model, 'done']),
    )
  }
  await assert.rejects(runPasses('review', event, slots, assert.fail), /1, 2, 3/)
})

// Exercise the pinned CLI and its real JSON event stream on GitHub runners only.
test(
  'OpenCode uses only the selected chat endpoint and model',
  { skip: !process.env.GITHUB_ACTIONS },
  async (t) => {
    const calls = []
    const api = createServer(async (req, res) => {
      let body = ''
      for await (const chunk of req) body += chunk
      const { model, stream } = JSON.parse(body)
      calls.push([req.url, req.headers.authorization, model])
      const message = { role: 'assistant', content: `Completed ${model}` }
      const info = { id: 'chatcmpl-test', model, created: 1700000000 }
      if (!stream) {
        res.setHeader('content-type', 'application/json')
        res.end(
          JSON.stringify({
            ...info,
            object: 'chat.completion',
            choices: [{ index: 0, message, finish_reason: 'stop' }],
          }),
        )
        return
      }
      res.setHeader('content-type', 'text/event-stream')
      for (const delta of [message, {}]) {
        const choices = [{ index: 0, delta, finish_reason: delta.content ? null : 'stop' }]
        res.write(
          `data: ${JSON.stringify({ ...info, object: 'chat.completion.chunk', choices })}\n\n`,
        )
      }
      res.end('data: [DONE]\n\n')
    })
    api.listen(0, '127.0.0.1')
    await once(api, 'listening')
    t.after(() => api.close())
    t.mock.method(https, 'request', (url, options) => {
      const { pathname } = new URL(url)
      return request(`http://127.0.0.1:${api.address().port}${pathname}`, options)
    })
    for (const [mode, slot] of [
      ['review', slots[0]],
      ['fix', slots[2]],
    ]) {
      calls.length = 0
      const report = await runPasses(mode, event, [slot])
      assert.ok(report.endsWith(`Completed ${slot.model}`))
      assert.ok(calls.length > 0)
      for (const call of calls) {
        assert.deepEqual(call, [
          `/v${slot.slot}/chat/completions`,
          `Bearer ${slot.key}`,
          slot.model,
        ])
      }
    }
  },
)
