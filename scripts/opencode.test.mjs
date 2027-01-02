import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createServer, request } from 'node:http'
import https from 'node:https'
import test from 'node:test'
import { providers, runPasses } from './opencode.mjs'

const event = {
  issue: { number: 42, title: 'Fix the example' },
  pull_request: {
    title: 'Review the example',
    base: { sha: 'a'.repeat(40) },
    head: { sha: 'b'.repeat(40) },
  },
}
const slots = [1, 2, 3].map((slot) => ({
  slot,
  base: `https://group${slot}.example.invalid/v${slot}`,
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
    assert.equal(await runPasses(mode, event, groups, assert.fail), null)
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
  assert.equal(
    report.models,
    '- Group 1 · Requested model: `auto`\n- Group 3 · Requested model: `vendor/model-3`',
  )
})

test('both agents finish each pass before starting the next, including after failures', async (t) => {
  t.mock.method(console, 'warn', () => {})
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
    else assert.match((await result).body, /Group 1[^]*Group 3/)
    assert.deepEqual(
      order,
      slots.flatMap(({ model }) => [model, 'done']),
    )
  }
  await assert.rejects(
    runPasses('review', event, slots, () => assert.fail()),
    /1, 2, 3/,
  )
})

// Exercise the pinned CLI, actual prompts and JSON event stream on GitHub runners only.
test(
  'OpenCode routes each pass and reports the model returned by the API',
  { skip: !process.env.GITHUB_ACTIONS },
  async (t) => {
    const calls = []
    const api = createServer(async (req, res) => {
      let body = ''
      for await (const chunk of req) body += chunk
      const { model, stream, messages } = JSON.parse(body)
      calls.push({
        url: req.headers['x-fixture-url'],
        auth: req.headers.authorization,
        model,
        messages,
      })
      const message = { role: 'assistant', content: `Completed ${model}` }
      const info = { id: 'chatcmpl-test', model: `actual-${model}`, created: 1700000000 }
      if (!stream) {
        res.setHeader('content-type', 'application/json')
        res.end(
          JSON.stringify(
            {
              ...info,
              object: 'chat.completion',
              choices: [{ index: 0, message, finish_reason: 'stop' }],
            },
            null,
            2,
          ),
        )
        return
      }
      res.setHeader('content-type', 'text/event-stream')
      for (const delta of [message, {}]) {
        const reason = model === 'truncated' ? 'length' : 'stop'
        const choices = [{ index: 0, delta, finish_reason: delta.content ? null : reason }]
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
      return request(`http://127.0.0.1:${api.address().port}`, {
        ...options,
        headers: { ...options.headers, 'x-fixture-url': url },
      })
    })
    const jsonReport = await runPasses('review', event, [slots[1]], async (_, __, url, model) => {
      const response = await fetch(`${url}/chat/completions`, {
        method: 'POST',
        body: JSON.stringify({ model, stream: false }),
      })
      return (await response.json()).choices[0].message.content
    })
    assert.ok(jsonReport.models.includes('Group 2 · Model: `actual-vendor/model-2`'))
    for (const mode of ['review', 'fix']) {
      calls.length = 0
      const groups = [slots[0], slots[2]]
      const report = await runPasses(mode, event, groups)
      assert.deepEqual(
        [...new Set(calls.map((c) => c.model))],
        groups.map((group) => group.model),
      )
      for (const { url, auth, model } of calls) {
        const slot = groups.find((group) => group.model === model)
        assert.equal(url, `${slot.base}/chat/completions`)
        assert.equal(auth, `Bearer ${slot.key}`)
        assert.ok(report.body.includes(`Group ${slot.slot} · Model: \`actual-${model}\``))
        assert.ok(report.models.includes(`actual-${model}`))
        assert.ok(!report.body.includes(slot.key))
      }
      const prompts = JSON.stringify(calls.map((c) => c.messages))
      assert.match(prompts, /Do not ask the user questions/)
      assert.match(prompts, /batch as many independent tool calls/)
      if (mode === 'review') {
        assert.match(prompts, /within 100 turns/)
        assert.match(prompts, /git diff a{40}\.\.\.b{40}/)
      } else {
        assert.match(prompts, /Do not run browser tests, Playwright/)
      }
    }
    t.mock.method(console, 'warn', () => {})
    await assert.rejects(
      runPasses('fix', event, [{ ...slots[0], model: 'truncated' }]),
      /group\(s\): 1/,
    )
  },
)
