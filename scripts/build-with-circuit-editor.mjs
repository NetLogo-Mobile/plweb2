import { execFileSync, spawnSync } from 'node:child_process'
import { setTimeout as delay } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'

// The editor's prebuild fetches pinned WASM assets from GitHub. Its sync script
// verifies cached files and downloads missing ones before Vite starts.
export async function buildEditor(run, wait = delay) {
  for (let attempt = 1; ; attempt++) {
    const { status, signal, error, stderr } = run()
    if (error) throw error
    if (status === 0) return

    const transient =
      /sync-electromagnetism-engine\.mjs/.test(stderr) && /HTTP (?:429|5\d\d)\b/.test(stderr)
    if (signal || !transient || attempt >= 3) {
      throw new Error(`Circuit editor build failed (${signal || `exit ${status}`})`)
    }
    console.warn(`Retrying editor engine download (attempt ${attempt + 1}/3)`)
    await wait(1000 * 2 ** attempt)
  }
}

// Node 24.0 and 24.1 do not yet expose import.meta.main.
if (import.meta.main ?? process.argv[1] === import.meta.filename) {
  const root = fileURLToPath(new URL('..', import.meta.url))
  const editor = `${root}/vendor/phy-engine-web`
  const npmCli = process.env.npm_execpath
  if (!npmCli) throw new Error('Run this script through npm run build:circuit-editor')

  execFileSync('git', ['-C', editor, 'lfs', 'pull'], { stdio: 'inherit' })
  // Execute npm's JS entry with Node, including on Windows where .cmd cannot be execFile'd.
  execFileSync(process.execPath, [npmCli, 'ci'], { cwd: `${editor}/web`, stdio: 'inherit' })
  await buildEditor(() => {
    const result = spawnSync(process.execPath, [npmCli, 'run', 'build'], {
      cwd: `${editor}/web`,
      stdio: ['inherit', 'inherit', 'pipe'],
    })
    if (result.stderr) process.stderr.write(result.stderr)
    return result
  })
  execFileSync(process.execPath, [`${root}/scripts/copy-circuit-editor.mjs`], {
    cwd: root,
    stdio: 'inherit',
  })
}
