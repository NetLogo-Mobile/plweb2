import assert from 'node:assert/strict'
import { createHash, randomBytes } from 'node:crypto'
import { mkdirSync, mkdtempSync, existsSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import { Readable } from 'node:stream'
import { gzipSync } from 'node:zlib'
import test from 'node:test'
import { glob as modernGlob, globSync as modernGlobSync, hasMagic } from 'glob'

const require = createRequire(import.meta.url)
const pwaRequire = createRequire(require.resolve('vite-plugin-pwa'))
const builderRequire = createRequire(require.resolve('electron-builder'))
const legacyRimraf = createRequire(require.resolve('temp'))('rimraf')
const { getManifest } = pwaRequire('workbox-build')
const { FileMatcher } = builderRequire('app-builder-lib/out/fileMatcher')
const tar = require('tar')

function createFixture(t) {
  const temporaryDirectory = realpathSync(tmpdir())
  const root = mkdtempSync(join(temporaryDirectory, 'plweb2-toolchain-'))
  t.after(() => {
    assert.equal(dirname(root), temporaryDirectory)
    assert.match(basename(root), /^plweb2-toolchain-/)
    rmSync(root, { recursive: true, force: true })
  })
  mkdirSync(join(root, 'assets', 'nested'), { recursive: true })
  for (const file of ['index.html', 'assets/app.js', 'assets/app.css', 'assets/nested/parser.wasm', 'assets/ignored.js', 'assets/app.js.map']) {
    writeFileSync(join(root, file), `fixture: ${file}`)
  }
  return root
}

function withWatchdog(promise, onTimeout) {
  let timer
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timer = setTimeout(() => {
        onTimeout?.()
        reject(new Error('Timed out waiting for node-gyp download/extraction'))
      }, 30000)
      timer.unref()
    }),
  ]).finally(() => clearTimeout(timer))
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
  assert(manifestEntries.every(({ revision }) => typeof revision === 'string' && revision.length > 0))
})

test('legacy rimraf keeps callback and sync glob APIs with glob v14', async (t) => {
  const root = createFixture(t)
  const pattern = join(root, '*.tmp').replaceAll('\\', '/')
  const syncFile = join(root, 'sync.tmp')
  writeFileSync(syncFile, 'sync fixture')
  assert.equal(hasMagic(pattern), true)
  assert.equal(modernGlobSync(pattern).length, 1)
  assert.equal((await modernGlob(pattern)).length, 1)
  legacyRimraf.sync(pattern)
  assert.equal(existsSync(syncFile), false)

  const asyncFile = join(root, 'async.tmp')
  writeFileSync(asyncFile, 'async fixture')
  await new Promise((resolve, reject) => {
    legacyRimraf(pattern, (error) => error ? reject(error) : resolve())
  })
  assert.equal(existsSync(asyncFile), false)
})

test('tar v8 node-gyp extraction drains the stream before validating its checksum', async (t) => {
  const root = createFixture(t)
  const source = join(root, 'headers')
  const archive = join(root, 'node-v22.0.0-headers.tar.gz')
  const headerPath = join(source, 'node-v22.0.0', 'include', 'node', 'node_version.h')
  mkdirSync(dirname(headerPath), { recursive: true })
  const headerBytes = randomBytes(1024 * 1024)
  writeFileSync(headerPath, headerBytes)
  await tar.create({ file: archive, gzip: true, portable: true, cwd: source }, ['node-v22.0.0'])

  const tarball = readFileSync(archive)
  const delayedTail = gzipSync(randomBytes(256 * 1024))
  assert(delayedTail.byteLength > 256 * 1024)
  const fullDownload = Buffer.concat([tarball, delayedTail])
  const actualChecksum = createHash('sha256').update(fullDownload).digest('hex')
  const nodeLibBytes = randomBytes(4096)
  const nodeLibChecksum = createHash('sha256').update(nodeLibBytes).digest('hex')
  const downloadModule = require('node-gyp/lib/download.js')
  const originalDownload = downloadModule.download
  const installPath = require.resolve('node-gyp/lib/install.js')
  const nodeGypTar = createRequire(installPath)('tar')
  const originalExtract = nodeGypTar.extract
  const devDir = join(root, 'node-gyp-dev')
  const gyp = {
    opts: { target: '22.0.0', target_arch: 'x64', 'dist-url': 'https://example.test/dist' },
    package: { installVersion: 11 },
    devDir,
    version: '12.4.0',
    commands: {
      remove: async ([version]) => rmSync(join(devDir, version), { recursive: true, force: true }),
    },
  }

  async function runInstall({ checksum = actualChecksum, lateError = false, suffix = '' } = {}) {
    let resolveExtraction
    const extractionComplete = new Promise((resolve) => { resolveExtraction = resolve })
    const controller = new AbortController()
    nodeGypTar.extract = (...args) => {
      const extraction = originalExtract(...args)
      if (extraction.extractionPromise) {
        extraction.extractionPromise.then(resolveExtraction, resolveExtraction)
      }
      return extraction
    }
    downloadModule.download = async (_gyp, url) => {
      if (url.endsWith('-headers.tar.gz')) {
        return {
          status: 200,
          body: Readable.from((async function* () {
            yield tarball
            // Do not send the large trailing member until tar has stopped at the archive end marker.
            await withWatchdog(extractionComplete)
            yield delayedTail
            if (lateError) throw new Error('simulated late download failure')
          })(), { signal: controller.signal }),
        }
      }
      if (url.endsWith('/node.lib')) {
        return { status: 200, body: Readable.from([nodeLibBytes]) }
      }
      if (url.endsWith('SHASUMS256.txt')) {
        return {
          status: 200,
          text: async () => `${checksum}  ./node-v22.0.0-headers.tar.gz\n${nodeLibChecksum}  ./win-x64/node.lib`,
        }
      }
      throw new Error(`Unexpected node-gyp download: ${url}`)
    }

    delete require.cache[installPath]
    try {
      const install = require(installPath)
      return await withWatchdog(
        install({ ...gyp, devDir: `${devDir}${suffix}` }, ['22.0.0']),
        () => controller.abort(),
      )
    } finally {
      controller.abort()
      downloadModule.download = originalDownload
      nodeGypTar.extract = originalExtract
      delete require.cache[installPath]
    }
  }

  await runInstall()
  assert.deepEqual(readFileSync(join(devDir, '22.0.0', 'include', 'node', 'node_version.h')), headerBytes)
  await assert.rejects(runInstall({ checksum: '0'.repeat(64), suffix: '-bad-checksum' }), /not match remote/)
  await assert.rejects(runInstall({ lateError: true, suffix: '-late-error' }), /simulated late download failure/)
})

test('Electron packaging retains assets, traverses directories, and excludes source maps', (t) => {
  const root = createFixture(t)
  const matcher = new FileMatcher(root, join(root, 'output'), (value) => value, ['assets/**/*', '!**/*.map'])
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
