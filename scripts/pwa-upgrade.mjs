// Exercise the published app and the PR's production build, not the Vite dev server.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { once } from 'node:events'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
import { chromium } from 'playwright'

const scope = '/ci/portal/'
const html = readFileSync('dist/index.html', 'utf8')
const shell = readdirSync('dist').find((file) => /^pwa-shell-[\w-]+\.html$/.test(file))
const diagram = readdirSync('dist/assets').find((file) => /^xychartDiagram-.*\.js$/.test(file))
assert(shell && diagram, 'Expected a versioned shell and a lazy Mermaid chart in dist')
assert.equal(readFileSync(join('dist', shell), 'utf8'), html)
const mime = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webmanifest': 'application/manifest+json',
  '.wasm': 'application/wasm',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
}

let release = 'published'
let shellServed = false
let staleEntries = 0
const gate = Promise.withResolvers()
const server = createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://127.0.0.1')
  const file = pathname.slice(scope.length) || 'index.html'
  // Keep HTTP caching out of the offline assertions. Cache Storage is real throughout.
  res.setHeader('Cache-Control', 'no-store')
  if (pathname === `${scope}hold-install`) return gate.promise.then(() => res.end())
  const published = release === 'published' || file === 'index.html'
  const path = join(published ? '.pwa-release' : 'dist', file)
  if (
    !pathname.startsWith(scope) ||
    file.startsWith('.') ||
    (!published && file === `assets/${diagram}`) ||
    !statSync(path, { throwIfNoEntry: false })?.isFile()
  ) {
    res.writeHead(404).end()
    return
  }
  if (file === shell) shellServed = true
  if (file === 'index.html' && release !== 'published') staleEntries++
  res.setHeader('Content-Type', mime[extname(file)] || 'application/octet-stream')
  res.write(readFileSync(path))
  // Change only the worker bytes and hold install so a second tab misses updatefound.
  if (release === 'followup' && file === 'sw.js') {
    res.write(`\nself.addEventListener('install', e => e.waitUntil(fetch('./hold-install')))\n`)
  }
  res.end()
})

async function checkAbout(page, commit = process.env.GITHUB_SHA) {
  // The pinned published release still shows the old version card.
  const version =
    release === 'published' ? page.locator('#banknoteCard') : page.getByTestId('about-version')
  const text = await version.textContent()
  const hash = text.match(/\(([0-9a-f]{7,40})\)/)?.[1]
  assert(hash && commit.startsWith(hash), `Expected ${commit} on About, got ${text}`)
  if (release !== 'published') {
    await page
      .getByTestId('about-scene')
      .contentFrame()
      .locator('#portrait')
      .waitFor({ state: 'attached' })
  }
  console.log(release, page.url(), hash)
}

async function checkEntry(page, response) {
  assert(response.fromServiceWorker(), `Uncontrolled navigation to ${response.url()}`)
  assert.equal(await response.text(), html)
  await checkAbout(page)
}

const browser = await chromium.launch({
  args: ['--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'],
})
try {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = `http://127.0.0.1:${server.address().port}${scope}`
  const about = `${base}#/about`
  const context = await browser.newContext()
  context.setDefaultTimeout(20_000)
  const page = await context.newPage()
  await page.goto(about)
  await page.waitForFunction(() => navigator.serviceWorker.controller?.state === 'activated')
  assert((await page.reload({ waitUntil: 'networkidle' })).fromServiceWorker())
  await checkAbout(page, '38b98fe')

  // An interrupted Workbox install could store a stale 200 under the NEXT HTML's MD5.
  await page.evaluate(
    async ({ revision, chart }) => {
      const { scope } = await navigator.serviceWorker.ready
      const cache = await caches.open(`workbox-precache-v2-${scope}`)
      const keys = await cache.keys()
      const entry = keys.find((key) => key.url.startsWith(`${scope}index.html?__WB_REVISION__=`))
      await cache.put(`${scope}index.html?__WB_REVISION__=${revision}`, await cache.match(entry))
      // Even if the lazy chunk's hash is unchanged, it must not mask the server's 404.
      await cache.delete(`${scope}assets/${chart}`, { ignoreSearch: true })
      const peer = await caches.open(`workbox-precache-v2-${location.origin}/other/`)
      await peer.put('/other/draft', new Response('keep'))
      const value = { language: 'German', languageManuallySelected: true }
      localStorage.setItem('userConfig', JSON.stringify({ value, time: Date.now() }))
    },
    { revision: createHash('md5').update(html).digest('hex'), chart: diagram },
  )

  release = 'candidate'
  const updated = page.waitForEvent('domcontentloaded')
  await page.evaluate(() => window.dispatchEvent(new Event('focus')))
  await updated
  await checkAbout(page)
  assert(shellServed, 'Installation never requested the new immutable shell')
  await checkEntry(page, await page.reload())
  staleEntries = 0
  await checkEntry(page, await page.goto(`${base}index.html#/about`))
  assert(staleEntries > 0, 'Online navigation did not check the stale 200 response')
  await checkEntry(page, await page.goto(`${base}?check=update#/about`))

  release = 'followup'
  await page.evaluate(() => {
    navigator.serviceWorker.ready.then((registration) => registration.update())
  })
  await page.waitForFunction(async () => !!(await navigator.serviceWorker.ready).installing)
  const late = await context.newPage()
  await checkEntry(late, await late.goto(about))
  const reloaded = late.waitForEvent('domcontentloaded')
  gate.resolve()
  await reloaded
  await checkAbout(late)

  await context.setOffline(true)
  await checkEntry(late, await late.reload())
  await checkEntry(late, await late.goto(`${base}index.html#/about`))
  assert.deepEqual(
    await late.evaluate(async () => [
      JSON.parse(localStorage.getItem('userConfig'))?.value.language,
      await (await caches.match('/other/draft'))?.text(),
    ]),
    ['German', 'keep'],
  )
} finally {
  gate.resolve()
  await browser.close()
  server.closeAllConnections()
  server.close()
}
