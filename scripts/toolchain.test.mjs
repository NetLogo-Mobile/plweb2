import assert from 'node:assert/strict'
import {
  closeSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  realpathSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { promisify } from 'node:util'
import { tmpdir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import test from 'node:test'
import { buildEditor } from './build-with-circuit-editor.mjs'
import { cdnInputs, productionModelBase } from './production-editor-models.mjs'

test('production keeps the model CDN across unrelated editor syncs', () => {
  const inputs = { ...cdnInputs, 'web/src/ui.js': 'changed' }
  assert.equal(
    productionModelBase(inputs, assert.fail),
    'https://phy-engine-web-models.pages.dev/assets/',
  )
})

test('changed or missing model inputs warn and select same-origin assets', () => {
  for (const path of [
    'build/assets',
    'tools/optimize-component-textures.mjs',
    'web/vite.config.js',
  ]) {
    for (const value of ['changed', undefined]) {
      const warnings = []
      const inputs = { ...cdnInputs, [path]: value }
      assert.equal(
        productionModelBase(inputs, (message) => warnings.push(message)),
        '',
      )
      assert.equal(warnings.length, 1)
      assert.match(warnings[0], /^::warning::.*same-origin/)
      assert.ok(warnings[0].includes(path))
    }
  }
})

const downloadError = (message) => ({
  status: 1,
  stderr: Buffer.from(
    `${message}\n    at async file:///editor/tools/sync-electromagnetism-engine.mjs:18:17`,
  ),
})

test('editor retries temporary engine download failures with bounded backoff', async () => {
  const waits = []
  const results = [downloadError('HTTP 503'), downloadError('HTTP 429'), { status: 0 }]
  await buildEditor(
    () => results.shift(),
    (ms) => waits.push(ms),
  )
  assert.deepEqual(waits, [2000, 4000])

  let attempts = 0
  await assert.rejects(
    buildEditor(
      () => {
        attempts++
        return downloadError('HTTP 503')
      },
      () => {},
    ),
    /exit 1/,
  )
  assert.equal(attempts, 3)
})

test('editor does not retry bad pins, checksum failures or unrelated build errors', async () => {
  for (const result of [
    downloadError('HTTP 404'),
    downloadError('SHA256 mismatch'),
    { status: 1, stderr: 'Vite failed: HTTP 503' },
  ]) {
    await assert.rejects(
      buildEditor(() => result, assert.fail),
      /exit 1/,
    )
  }
})

const require = createRequire(import.meta.url)
const pwaRequire = createRequire(require.resolve('vite-plugin-pwa'))
const builderRequire = createRequire(require.resolve('electron-builder'))
const { getManifest } = pwaRequire('workbox-build')
const { FileMatcher } = builderRequire('app-builder-lib/out/fileMatcher')
const temp = require('temp').track()

function createFixture(t) {
  const temporaryDirectory = realpathSync(tmpdir())
  const root = mkdtempSync(join(temporaryDirectory, 'plweb2-toolchain-'))
  t.after(() => {
    assert.equal(dirname(root), temporaryDirectory)
    assert.match(basename(root), /^plweb2-toolchain-/)
    rmSync(root, { recursive: true, force: true })
  })
  mkdirSync(join(root, 'assets', 'nested'), { recursive: true })
  for (const file of [
    'index.html',
    'assets/app.js',
    'assets/app.css',
    'assets/nested/parser.wasm',
    'assets/ignored.js',
    'assets/app.js.map',
  ]) {
    writeFileSync(join(root, file), `fixture: ${file}`)
  }
  return root
}

test('Workbox precaches nested application assets and respects ignored files', async (t) => {
  const root = createFixture(t)
  // glob 11 assumes RegExp segments; minimatch 11 uses Matcher segments instead.
  // Exercise Workbox itself so an incompatible override cannot silently empty the cache.
  const { manifestEntries, warnings } = await getManifest({
    globDirectory: root,
    globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,jpeg,webp,wasm}'],
    globIgnores: ['**/ignored.js'],
  })

  assert.deepEqual(warnings, [])
  assert.deepEqual(manifestEntries.map(({ url }) => url).sort(), [
    'assets/app.css',
    'assets/app.js',
    'assets/nested/parser.wasm',
    'index.html',
  ])
  assert(
    manifestEntries.every(({ revision }) => typeof revision === 'string' && revision.length > 0),
  )
})

test('Electron temporary files can still be cleaned with the glob override', async (t) => {
  const { path, fd } = await new Promise((resolve, reject) => {
    temp.open('plweb2-toolchain-', (error, file) => (error ? reject(error) : resolve(file)))
  })
  closeSync(fd)
  t.after(() => rmSync(path, { force: true }))

  await new Promise((resolve, reject) => {
    temp.cleanup((error) => (error ? reject(error) : resolve()))
  })

  assert.equal(existsSync(path), false)
})

test('Electron packaging retains assets, traverses directories, and excludes source maps', (t) => {
  const root = createFixture(t)
  const matcher = new FileMatcher(root, join(root, 'output'), (value) => value, [
    'assets/**/*',
    '!**/*.map',
  ])
  const filter = matcher.createFilter()
  const matches = (relative) => {
    const file = join(root, relative)
    return filter(file, statSync(file))
  }

  assert.equal(matches('assets'), true)
  assert.equal(matches('assets/nested'), true)
  assert.equal(matches('assets/app.js'), true)
  assert.equal(matches('assets/nested/parser.wasm'), true)
  assert.equal(matches('assets/app.js.map'), false)
  assert.equal(matches('index.html'), false)
})
