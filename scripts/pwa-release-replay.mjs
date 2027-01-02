// Diagnostic only: these assertions describe two pinned releases, including their failure modes.
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { appendFileSync, existsSync, readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
import { chromium } from 'playwright'

const A = 'aed8ffe'
const B = '38b98fe'
const newRevision = '85679005241eb406b338e75bfa86623b'
const diagram = 'assets/xychartDiagram-4URNHDU4-_8JfytnW.js'
const mime = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webmanifest': 'application/manifest+json',
  '.wasm': 'application/wasm',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
}

function summary(text) {
  console.log(text)
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${text}\n`)
}

// Serve exact files; only vary which published snapshot answers a request, or fail one chunk.
function fixture() {
  const gate = Promise.withResolvers()
  const reached = Promise.withResolvers()
  const state = { build: 'a', mixed: false, fail: false, hold: false, html: [], errors: [] }
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1')
    if (url.pathname === '/observer.html') {
      res.writeHead(200, { 'Content-Type': 'text/html', 'Cache-Control': 'no-store' })
      res.end('<!doctype html><title>Observer</title>')
      return
    }
    const file = url.pathname.slice(1) || 'index.html'
    const build = state.mixed && url.pathname === '/index.html' ? 'a' : state.build
    if (file === 'index.html') state.html.push({ path: url.pathname + url.search, build })
    if (state.hold && file === diagram) {
      reached.resolve()
      await gate.promise
    }
    const local = join('.replay', build, file)
    const allowed =
      file.startsWith('assets/') ||
      ['index.html', '404.html', 'sw.js', 'manifest.webmanifest'].includes(file)
    if (!allowed || file.includes('..') || !existsSync(local) || (state.fail && file === diagram)) {
      state.errors.push(file)
      res.writeHead(404, { 'Cache-Control': 'no-store' })
      res.end('Not found')
      return
    }
    const data = readFileSync(local)
    res.writeHead(200, {
      'Content-Type': mime[extname(file)] || 'application/octet-stream',
      'Cache-Control': 'max-age=600',
      'Content-Length': data.length,
    })
    res.end(data)
  })
  return { server, state, gate, reached }
}

async function bounded(promise, operation) {
  const limit = Promise.withResolvers()
  const timer = setTimeout(() => limit.reject(new Error(`Timed out: ${operation}`)), 20_000)
  try {
    return await Promise.race([promise, limit.promise])
  } finally {
    clearTimeout(timer)
  }
}

async function version(page, hash) {
  await page.waitForFunction((value) => document.body.textContent.includes(`(${value})`), hash)
  console.log('Visible build:', hash, page.url())
}

async function capture(observer) {
  const result = await observer.evaluate(async () => {
    const cache = await caches.open((await caches.keys()).find((name) => name.includes('precache')))
    const keys = await cache.keys()
    const html = {}
    for (const key of keys) {
      const url = new URL(key.url)
      if (url.pathname !== '/index.html') continue
      const text = await (await cache.match(key)).text()
      html[url.searchParams.get('__WB_REVISION__')] = text.match(/assets\/index-[\w-]+\.js/)?.[0]
    }
    return { events: window.states, count: keys.length, html }
  })
  console.log('Cache and lifecycle:', JSON.stringify(result))
  return result
}

async function replay(browser, { mixed, fail, late }) {
  const { server, state, gate, reached } = fixture()
  const context = await browser.newContext()
  context.setDefaultTimeout(20_000)
  try {
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    const base = `http://127.0.0.1:${server.address().port}/`
    const page = await context.newPage()
    await page.goto(`${base}#/about`)
    await version(page, A)
    await page.waitForFunction(
      async () =>
        navigator.serviceWorker.controller &&
        (await navigator.serviceWorker.ready).active?.state === 'activated',
    )

    // Observe from a separate document that never reloads when the app changes controller.
    const observer = await context.newPage()
    await observer.goto(`${base}observer.html`)
    await observer.evaluate(async () => {
      const reg = await navigator.serviceWorker.ready
      window.states = []
      reg.addEventListener('updatefound', () => {
        const sw = reg.installing
        window.states.push(sw.state)
        sw.addEventListener('statechange', () => window.states.push(sw.state))
      })
    })
    await page.reload({ waitUntil: 'networkidle' })
    await version(page, A)
    assert(await page.evaluate(() => !!navigator.serviceWorker.controller))
    Object.assign(state, { build: 'b', mixed, fail, hold: late, html: [], errors: [] })
    const reloaded = Promise.withResolvers()
    page.once('domcontentloaded', () => reloaded.resolve())
    // The real app's focus listener invokes registration.update().
    await page.evaluate(() => window.dispatchEvent(new Event('focus')))
    let other
    if (late) {
      await bounded(reached.promise, 'install gate')
      other = await context.newPage()
      await other.addInitScript(() => {
        window.changes = 0
        navigator.serviceWorker.addEventListener('controllerchange', () => window.changes++)
      })
      await other.goto(`${base}#/about`, { waitUntil: 'networkidle' })
      await version(other, A)
      gate.resolve()
    }
    if (fail) {
      await observer.waitForFunction(() => window.states.includes('redundant'))
      assert(state.errors.includes(diagram))
      await version(page, A)
      const partial = await capture(observer)
      assert.equal(Object.keys(partial.html).length, 2)
      state.fail = state.mixed = false
      state.html = []
      await observer.evaluate(async () =>
        (await navigator.serviceWorker.ready).update().then(() => true),
      )
    }
    await observer.waitForFunction(() => window.states.includes('activated'))
    await bounded(reloaded.promise, 'automatic reload')
    state.mixed = false
    const active = await capture(observer)
    assert.equal(active.count, 344)
    assert.deepEqual(active.html, {
      [newRevision]: mixed ? 'assets/index-BmyZZEWs.js' : 'assets/index-D0F3kUe4.js',
    })
    if (fail) assert.deepEqual(state.html, [], 'retry should reuse the partial write')
    await version(page, mixed ? A : B)
    if (mixed) {
      state.html = []
      await observer.evaluate(async () =>
        (await navigator.serviceWorker.ready).update().then(() => true),
      )
      for (let n = 0; n < 2; n++) {
        const response = await page.reload({ waitUntil: 'networkidle' })
        assert(response.fromServiceWorker())
        await version(page, A)
      }
      assert.deepEqual(state.html, [], 'regular reloads should not reach the healthy server')
      const fresh = await page.goto(`${base}?check=${B}#/about`)
      assert(!fresh.fromServiceWorker())
      await version(page, B)
      const plain = await page.goto(`${base}#/about`)
      assert(plain.fromServiceWorker())
      await version(page, A)
    }
    if (other) {
      await other.waitForFunction(() => window.changes === 1)
      await other.waitForLoadState('networkidle')
      await version(other, A)
      await other.reload()
      await version(other, B)
    }
  } finally {
    console.log('Server:', JSON.stringify(state))
    gate.resolve()
    await context.close()
    server.closeAllConnections()
    server.close()
  }
}

summary('### PWA diagnostic: aed8ffe → 38b98fe\n')
summary(
  'Pinned gh-pages builds, Chromium, simulated faults. Passing means reproduced, not fixed.\n',
)
const browser = await chromium.launch({
  args: ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],
})
try {
  for (const [label, options] of [
    ['Control: automatic update to B', {}],
    ['One diagram 404: A remains active; retry switches to B', { fail: true }],
    ['Old HTML under B: two reloads A, query B, plain URL A', { mixed: true }],
    ['Old HTML plus 404: healthy retry reuses wrong HTML', { mixed: true, fail: true }],
    ['Tab opened during install: A until manual reload', { late: true }],
  ]) {
    console.log(`::group::${label}`)
    try {
      await replay(browser, { mixed: false, fail: false, late: false, ...options })
      summary(`- Confirmed: ${label}`)
    } catch (error) {
      summary(`- Inconclusive: ${label}`)
      console.error(error)
      process.exitCode = 1
    } finally {
      console.log('::endgroup::')
    }
  }
} finally {
  await browser.close()
}
