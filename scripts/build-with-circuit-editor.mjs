import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const editor = `${root}/vendor/phy-engine-web`
const npx = process.platform === 'win32' ? 'npm.cmd' : 'npm'

execFileSync('git', ['-C', editor, 'lfs', 'pull'], { stdio: 'inherit' })
execFileSync(npx, ['ci'], { cwd: `${editor}/web`, stdio: 'inherit' })
execFileSync(npx, ['run', 'build'], { cwd: `${editor}/web`, stdio: 'inherit' })
execFileSync(process.execPath, [`${root}/scripts/copy-circuit-editor.mjs`], { cwd: root, stdio: 'inherit' })
