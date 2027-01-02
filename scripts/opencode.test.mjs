import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { once } from 'node:events'
import { mkdtempDisposableSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createServer, request } from 'node:http'
import https from 'node:https'
import test from 'node:test'
import { gitWorktree, providers, runPasses } from './opencode.mjs'

const event = {
  issue: { number: 42, title: 'Fix the example' },
  pull_request: {
    title: 'Review the example',
    base: { sha: 'a'.repeat(40) },
    head: { sha: 'b'.repeat(40) },
  },
}
const noWorktree = { snapshot: () => null, verify: () => {}, restore: () => {} }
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
    OPENCODE_API_MODE_3: ' Responses ',
    OPENCODE_API_MODE_1: ' ',
    OPENCODE_BASE_URL_1: slots[0].base,
    OPENCODE_API_KEY_1: slots[0].key,
  })
  const discovery = t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, `${slots[0].base}/models`)
    assert.equal(options.headers.authorization, `Bearer ${slots[0].key}`)
    return Response.json({ data: [{ id: 'auto' }, null, { id: 'second' }] })
  })
  const report = await runPasses('review', event, groups, async (_, __, url, id) => id)
  assert.equal(discovery.mock.callCount(), 1)
  assert.equal(groups[0].mode, 'chat')
  assert.equal(groups[1].mode, 'responses')
  assert.equal(
    report.models,
    '- Group 1 · Requested model: `auto`\n- Group 3 · Requested model: `vendor/model-3`',
  )
})

test('a Gemini root selects native discovery unless the protocol is explicit', async (t) => {
  const env = {
    OPENCODE_BASE_URL_1: 'https://example.invalid/v1beta/',
    OPENCODE_API_KEY_1: 'fixture',
  }
  const [google] = providers(env)
  assert.equal(google.mode, 'gemini')
  assert.equal(providers({ ...env, OPENCODE_API_MODE_1: 'chat' })[0].mode, 'chat')
  t.mock.method(globalThis, 'fetch', async (url, { headers }) => {
    assert.equal(url, `${google.base}/models`)
    assert.deepEqual(headers, { 'x-goog-api-key': google.key })
    return Response.json({ models: [null, { name: 'models/gemini-test' }] })
  })
  const run = t.mock.fn(async (_, __, url, id) => id)
  const report = await runPasses('review', event, [google], run)
  assert.match(report.models, /Requested model: `gemini-test`/)
  t.mock.method(console, 'warn', () => {})
  await assert.rejects(
    runPasses('review', event, [{ ...google, model: '../other' }], run),
    /group\(s\): 1/,
  )
  assert.equal(run.mock.callCount(), 1)
})

test('model discovery reports a redirect without following it or logging its contents', async (t) => {
  const warnings = []
  t.mock.method(console, 'warn', (message) => warnings.push(message))
  const discovery = t.mock.method(
    globalThis,
    'fetch',
    async () =>
      new Response('private body', {
        status: 302,
        headers: { location: 'https://private.invalid' },
      }),
  )
  const run = t.mock.fn(assert.fail)
  await assert.rejects(
    runPasses('review', event, [{ ...slots[0], model: '' }], run),
    /group\(s\): 1/,
  )
  assert.equal(discovery.mock.calls[0].arguments[1].redirect, 'manual')
  assert.equal(run.mock.callCount(), 0)
  assert.match(warnings[0], /Provider HTTP 302/)
  assert.doesNotMatch(warnings.join(' '), /private|fixture-key/)
})

test('unsupported API modes fail before contacting the provider', async (t) => {
  t.mock.method(console, 'warn', () => {})
  const groups = providers({
    OPENCODE_BASE_URL_1: slots[0].base,
    OPENCODE_API_KEY_1: slots[0].key,
    OPENCODE_API_MODE_1: 'other',
  })
  const discovery = t.mock.method(globalThis, 'fetch', assert.fail)
  const run = t.mock.fn(assert.fail)
  await assert.rejects(runPasses('review', event, groups, run), /group\(s\): 1/)
  assert.equal(discovery.mock.callCount(), 0)
  assert.equal(run.mock.callCount(), 0)
})

test('both agents finish each pass before starting the next, including after failures', async (t) => {
  t.mock.method(console, 'warn', () => {})
  for (const mode of ['review', 'fix']) {
    const order = []
    const result = runPasses(
      mode,
      event,
      slots,
      async (_, __, url, id) => {
        order.push(id)
        await new Promise((resolve) => setImmediate(resolve))
        order.push('done')
        if (id === slots[1].model) throw new Error('fixture failure')
        return id
      },
      noWorktree,
    )
    assert.match((await result).body, /Group 1[^]*Group 3/)
    assert.deepEqual(
      order,
      slots.flatMap(({ model }) => [model, 'done']),
    )
  }
  for (const mode of ['review', 'fix']) {
    await assert.rejects(
      runPasses(mode, event, slots, () => assert.fail(), noWorktree),
      /1, 2, 3/,
    )
  }
})

test('a failed fix pass restores the worktree before the next group runs', async (t) => {
  t.mock.method(console, 'warn', () => {})
  const events = []
  const worktree = {
    snapshot: () => {
      events.push('snapshot')
      return 'snap'
    },
    verify: () => {},
    restore: (snap) => events.push(`restore:${snap}`),
  }
  const report = await runPasses(
    'fix',
    event,
    slots,
    async (_, __, url, id) => {
      if (id === slots[1].model) throw new Error('fixture failure')
      return id
    },
    worktree,
  )
  assert.deepEqual(events, ['snapshot', 'snapshot', 'restore:snap', 'snapshot'])
  assert.match(report.body, /Group 1[^]*Group 3/)
  events.length = 0
  await runPasses('review', event, slots, async () => 'ok', worktree)
  assert.deepEqual(events, [])
})

test('fix fallback discards a failed commit and preserves the last successful file tree', async (t) => {
  using fixture = mkdtempDisposableSync(join(tmpdir(), 'opencode-git-'))
  const cwd = fixture.path
  const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()
  const write = (name, contents) => writeFileSync(join(cwd, name), contents)
  git('init', '-q')
  git('config', 'user.name', 'Fixture')
  git('config', 'user.email', 'fixture@example.invalid')
  write('base.txt', 'original')
  git('add', '-A')
  git('commit', '-qm', 'base')
  const initialHead = git('rev-parse', 'HEAD')
  t.mock.method(console, 'warn', () => {})

  const report = await runPasses(
    'fix',
    event,
    slots,
    async (_, __, url, id) => {
      if (id === slots[0].model) {
        unlinkSync(join(cwd, 'base.txt'))
        write('good.txt', 'successful')
      } else if (id === slots[1].model) {
        write('base.txt', 'regression')
        write('good.txt', 'partial')
        git('add', '-A')
        git('commit', '-qm', 'unexpected commit')
        write('untracked.txt', 'partial')
        return 'apparent success'
      } else {
        assert.equal(git('rev-parse', 'HEAD'), initialHead)
        assert.equal(readFileSync(join(cwd, 'good.txt'), 'utf8'), 'successful')
        assert.deepEqual(git('status', '--porcelain').split('\n'), ['D  base.txt', 'A  good.txt'])
        write('next.txt', 'fallback')
      }
      return 'success'
    },
    gitWorktree(cwd),
  )
  assert.match(report.models, /Group 1[^]*Group 3/)
  assert.doesNotMatch(report.models, /Group 2/)
  assert.match(git('status', '--porcelain'), /\?\? next\.txt/)
})

test('the proxy routes each pass to its configured API and reports the model returned by the provider', async (t) => {
  const calls = []
  const api = createServer(async (req, res) => {
    let body = ''
    for await (const chunk of req) body += chunk
    const payload = JSON.parse(body)
    const { stream, messages, input, contents } = payload
    const model = payload.model ?? req.url.split('/models/')[1]?.split(':')[0]
    const actualModel = `actual-${model}`
    calls.push({
      path: req.url,
      url: req.headers['x-fixture-url'],
      userAgent: req.headers['user-agent'],
      auth: req.headers.authorization,
      googleKey: req.headers['x-goog-api-key'],
      contents,
      model,
      actualModel,
      messages,
      input,
    })
    if (contents) {
      assert.ok(Array.isArray(contents))
      const part = { text: `Completed ${model}` }
      const candidate = {
        index: 0,
        content: { role: 'model', parts: [part] },
        finishReason: 'STOP',
      }
      const result = JSON.stringify({
        candidates: [candidate],
        modelVersion: actualModel,
        usageMetadata: { promptTokenCount: 1, candidatesTokenCount: 2, totalTokenCount: 3 },
      })
      const streaming = req.url.endsWith(':streamGenerateContent?alt=sse')
      res.setHeader('content-type', streaming ? 'text/event-stream' : 'application/json')
      res.end(streaming ? `data: ${result}\n\n` : result)
      return
    }
    if (model === 'http-error') {
      res.statusCode = 401
      res.setHeader('content-type', 'application/json')
      res.end(JSON.stringify({ error: { message: 'fixture body must not be logged' } }))
      return
    }
    if (req.url.endsWith('/responses')) {
      assert.ok(Array.isArray(input), 'Responses requests use input instead of messages')
      const text = `Completed ${model}`
      const message = { id: 'msg-test', type: 'message', role: 'assistant' }
      const item = {
        ...message,
        status: 'completed',
        content: [{ type: 'output_text', text, annotations: [] }],
      }
      const info = { id: 'resp-test', created_at: 1700000000, model: actualModel }
      const usage = { input_tokens: 1, output_tokens: 2, total_tokens: 3 }
      const response = { ...info, status: 'completed', output: [item], usage }
      if (!stream) {
        res.setHeader('content-type', 'application/json')
        res.end(JSON.stringify(response))
        return
      }
      res.setHeader('content-type', 'text/event-stream')
      const send = (type, data) => res.write(`data: ${JSON.stringify({ type, ...data })}\n\n`)
      send('response.created', { response: { ...info, model } })
      send('response.output_item.added', {
        output_index: 0,
        item: { ...message, status: 'in_progress', content: [] },
      })
      send('response.output_text.delta', {
        output_index: 0,
        content_index: 0,
        item_id: item.id,
        delta: text,
      })
      send('response.output_item.done', { output_index: 0, item })
      send('response.completed', { response })
      res.end()
      return
    }
    const message = { role: 'assistant', content: `Completed ${model}` }
    const info = { id: 'chatcmpl-test', model: actualModel, created: 1700000000 }
    assert.ok(Array.isArray(messages), 'Chat Completions requests use messages')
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
    const target = new URL(url)
    return request(`http://127.0.0.1:${api.address().port}${target.pathname}${target.search}`, {
      ...options,
      headers: { ...options.headers, 'x-fixture-url': url },
    })
  })
  const groups = [
    slots[0],
    { ...slots[1], model: 'gemini-test', mode: 'gemini' },
    { ...slots[2], mode: 'responses' },
  ]
  const headers = {
    'user-agent': 'fixture-client/1.0 (node)',
    authorization: 'Bearer local-proxy',
    'x-goog-api-key': 'local-proxy',
  }
  const run = async (_, __, url, model, apiMode) => {
    const post = (path, body) =>
      fetch(`${url}${path}`, { method: 'POST', headers, body: JSON.stringify(body) })
    if (apiMode === 'gemini') {
      const wrong = await post('/models/other:generateContent', { contents: [] })
      assert.equal(wrong.status, 404)
      const result = await post(`/models/${model}:generateContent`, { contents: [] })
      return (await result.json()).candidates[0].content.parts[0].text
    }
    const responses = apiMode === 'responses'
    const path = responses ? '/responses' : '/chat/completions'
    const body = responses ? { model, input: [], stream: true } : { model, messages: [] }
    const result = await post(path, body)
    if (!result.ok) throw new Error(await result.text())
    return responses ? result.text() : (await result.json()).choices[0].message.content
  }
  const report = await runPasses('review', event, groups, run)
  assert.match(report.models, /Group 1 · Model: `actual-vendor\/model-1`/)
  assert.match(report.models, /Group 2 · Model: `actual-gemini-test`/)
  assert.match(report.models, /Group 3 · Model: `actual-vendor\/model-3`/)
  assert.deepEqual(
    calls.map(({ path }) => path),
    ['/v1/chat/completions', '/v2/models/gemini-test:generateContent', '/v3/responses'],
  )
  for (const call of calls) {
    assert.equal(call.userAgent, 'fixture-client/1.0 (node)')
    const slot = slots.find((candidate) => candidate.slot === Number(call.path[2]))
    if (call.googleKey) assert.equal(call.googleKey, slot.key)
    else assert.equal(call.auth, `Bearer ${slot.key}`)
  }
  const warnings = []
  t.mock.method(console, 'warn', (message) => warnings.push(message))
  await assert.rejects(
    runPasses('fix', event, [{ ...groups[2], model: 'http-error' }], run, noWorktree),
    /group\(s\): 3/,
  )
  assert.match(warnings[0], /Provider HTTP 401/)
  assert.doesNotMatch(warnings[0], /fixture body must not be logged/)

  await t.test(
    'the pinned OpenCode CLI uses all three protocols for review and fix',
    { skip: !process.env.GITHUB_ACTIONS },
    async () => {
      for (const mode of ['review', 'fix']) {
        calls.length = 0
        const report = await runPasses(mode, event, groups, undefined, noWorktree)
        assert.deepEqual(
          [...new Set(calls.map((c) => c.model))],
          groups.map((group) => group.model),
        )
        for (const { path, url, auth, googleKey, model, actualModel, userAgent } of calls) {
          assert.match(userAgent ?? '', /^opencode\//)
          const slot = groups.find((group) => group.model === model)
          if (slot.mode === 'gemini') {
            assert.ok(
              [
                `${slot.base}/models/${model}:generateContent`,
                `${slot.base}/models/${model}:streamGenerateContent?alt=sse`,
              ].includes(url),
            )
            assert.equal(googleKey, slot.key)
            assert.equal(auth, undefined)
          } else {
            const expectedPath = slot.mode === 'responses' ? '/responses' : '/chat/completions'
            assert.equal(url, `${slot.base}${expectedPath}`)
            assert.equal(auth, `Bearer ${slot.key}`)
            assert.equal(googleKey, undefined)
          }
          assert.equal(path, url.slice(new URL(url).origin.length))
          assert.ok(report.body.includes(`Group ${slot.slot} · Model: \`${actualModel}\``))
          assert.ok(report.models.includes(actualModel))
          assert.ok(!report.body.includes(slot.key))
        }
        for (const group of groups) {
          const prompts = JSON.stringify(
            calls
              .filter((c) => c.model === group.model)
              .map((c) => c.messages ?? c.input ?? c.contents),
          )
          assert.match(prompts, /Do not ask the user questions/)
          assert.match(prompts, /batch as many independent tool calls/)
          if (mode === 'review') {
            assert.match(prompts, /within 100 turns/)
            assert.match(prompts, /git diff a{40}\.\.\.b{40}/)
          } else {
            assert.match(prompts, /Do not run browser tests, Playwright/)
          }
        }
      }
      await assert.rejects(
        runPasses('fix', event, [{ ...slots[0], model: 'truncated' }], undefined, noWorktree),
        /group\(s\): 1/,
      )
      assert.match(warnings.at(-1), /OpenCode execution/)
    },
  )
})
