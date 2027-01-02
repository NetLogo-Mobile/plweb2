import { execFileSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'

// Phy-Engine-Web fc4ffc0: update only after publishing and verifying the matching CDN package.
// The tree covers LFS pointers too. Compare inputs, not HEAD, so code-only syncs keep the CDN.
export const cdnInputs = {
  'build/assets': '66cd569bf9b7e4ac1fd1ccde12650187226a2f5e',
  'tools/optimize-component-textures.mjs': 'e47e25c4923215616ab992d119c6bf43855566c9',
  'web/vite.config.js': 'efa9533b913afff1274cca8eabc20a8f856b12a8',
}

export function productionModelBase(inputs, warn = console.log) {
  for (const [path, expected] of Object.entries(cdnInputs)) {
    if (inputs[path] !== expected) {
      warn(`::warning::Editor ${path} no longer matches the model CDN; using same-origin models.`)
      return ''
    }
  }
  return 'https://phy-engine-web-models.pages.dev/assets/'
}

if (import.meta.main ?? process.argv[1] === import.meta.filename) {
  const tree = execFileSync(
    'git',
    ['ls-tree', '--format=%(path) %(objectname)', 'HEAD', '--', ...Object.keys(cdnInputs)],
    { cwd: 'vendor/phy-engine-web', encoding: 'utf8' },
  )
  const inputs = Object.fromEntries(
    tree
      .trim()
      .split('\n')
      .map((line) => line.split(' ')),
  )
  appendFileSync(process.env.GITHUB_OUTPUT, `base=${productionModelBase(inputs)}\n`)
}
