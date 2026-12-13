import { createHash } from 'node:crypto'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const editor = `${root}/vendor/phy-engine-web`
const web = `${editor}/web`
const runtime = `${root}/public/circuit-editor`
const cacheFile = `${root}/node_modules/.cache/circuit-editor-build.json`
const npmCli = process.env.npm_execpath
if (!npmCli) throw new Error('Run this script through npm run build:circuit-editor')

const git = (args) => execFileSync('git', ['-C', editor, ...args], { encoding: 'utf8' }).trim()
const sourceCommit = git(['rev-parse', 'HEAD'])
const sourceChanges = execFileSync('git', ['-C', editor, 'status', '--porcelain'], { encoding: 'utf8' })
  .split('\n')
  .filter(Boolean)
const sourceDirty = sourceChanges.some((line) => !line.slice(3).startsWith('web/dist/'))
const lock = await readFile(`${web}/package-lock.json`)
const packageJson = await readFile(`${web}/package.json`)
const fingerprint = createHash('sha256')
  .update(sourceCommit)
  .update(lock)
  .update(packageJson)
  .digest('hex')

let cached
try { cached = JSON.parse(await readFile(cacheFile, 'utf8')) } catch { /* Build cache is absent or invalid. */ }

if (!sourceDirty && cached?.fingerprint === fingerprint && await exists(`${runtime}/embed.html`)) {
  console.log('Circuit editor runtime is current; skipping submodule install and build.')
} else {
  execFileSync('git', ['-C', editor, 'lfs', 'pull'], { stdio: 'inherit' })
  const depsFingerprint = createHash('sha256').update(lock).update(packageJson).digest('hex')
  let installedFingerprint = ''
  try { installedFingerprint = await readFile(`${web}/node_modules/.plweb2-deps-fingerprint`, 'utf8') } catch { /* Dependencies are not cached. */ }
  if (installedFingerprint.trim() !== depsFingerprint) {
    // Execute npm's JS entry with Node, including on Windows where .cmd cannot be execFile'd.
    execFileSync(process.execPath, [npmCli, 'ci'], { cwd: web, stdio: 'inherit' })
    await writeFile(`${web}/node_modules/.plweb2-deps-fingerprint`, depsFingerprint)
  } else {
    console.log('Circuit editor dependencies are current; skipping npm ci.')
  }
  execFileSync(process.execPath, [npmCli, 'run', 'build'], { cwd: web, stdio: 'inherit' })
  execFileSync(process.execPath, [`${root}/scripts/copy-circuit-editor.mjs`], { cwd: root, stdio: 'inherit' })
  await mkdir(`${root}/node_modules/.cache`, { recursive: true })
  await writeFile(cacheFile, JSON.stringify({ fingerprint }))
}

async function exists(path) {
  try { await readFile(path); return true } catch { return false }
}
