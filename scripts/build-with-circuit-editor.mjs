import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const editor = `${root}/vendor/phy-engine-web`
const npmCli = process.env.npm_execpath
if (!npmCli) throw new Error('Run this script through npm run build:circuit-editor')

execFileSync('git', ['-C', editor, 'lfs', 'pull'], { stdio: 'inherit' })
// Execute npm's JS entry with Node, including on Windows where .cmd cannot be execFile'd.
execFileSync(process.execPath, [npmCli, 'ci'], { cwd: `${editor}/web`, stdio: 'inherit' })
execFileSync(process.execPath, [npmCli, 'run', 'build'], { cwd: `${editor}/web`, stdio: 'inherit' })
execFileSync(process.execPath, [`${root}/scripts/copy-circuit-editor.mjs`], { cwd: root, stdio: 'inherit' })
