import { execFileSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'

const chromium = ['chromium']
const allBrowsers = [...chromium, 'firefox', 'webkit']
const regression = { browsers: allBrowsers, exclude: '@fuzz' }
const full = { browsers: allBrowsers, exclude: '' }

// Only narrow the matrix for known leaf changes. Every PR still runs all
// deterministic Chromium tests except the two real WebGL exports on UI-only PRs.
function isLab(path) {
  return (
    /^src\/views\/(CircuitLab|ElectromagnetismLab|ExperimentSummary)\./.test(path) ||
    path.startsWith('src/services/editor/') ||
    /^scripts\/tests\/(circuit-lab|electromagnetism-lab|experiment-summary)\.spec\.ts$/.test(path)
  )
}

function isLeaf(path) {
  return (
    /^src\/views\/[^/]+\.(tsx|module\.css)$/.test(path) ||
    /^src\/components\/(blocks|friends|messages|projects)\//.test(path) ||
    /^src\/i18n\/(de|en|fr|ja|zh)\.ts$/.test(path) ||
    /^scripts\/tests\/[^/]+\.spec\.ts$/.test(path) ||
    path.endsWith('.md')
  )
}

export function selectPlan(event, files = []) {
  if (event !== 'pull_request') return event === 'push' ? regression : full
  if (files.includes('scripts/tests/fuzz-testing.spec.ts')) return full
  if (!files.length || files.some((file) => !isLab(file) && !isLeaf(file))) return regression
  return { browsers: chromium, exclude: files.some(isLab) ? '@fuzz' : '@fuzz|@webgl' }
}

if (import.meta.main) {
  const { GITHUB_EVENT_NAME, GITHUB_OUTPUT, PR_BASE } = process.env
  // Checkout supplies the PR merge commit and both parents. Compare the tested
  // tree to the base, keeping both paths of renames and changes to gitlinks.
  const diffArgs = ['diff', '--name-only', '-z', '--no-renames', '--ignore-submodules=none']
  const files =
    GITHUB_EVENT_NAME === 'pull_request'
      ? execFileSync('git', [...diffArgs, PR_BASE, 'HEAD', '--'], { encoding: 'utf8' })
          .split('\0')
          .filter(Boolean)
      : []
  const { browsers, exclude } = selectPlan(GITHUB_EVENT_NAME, files)
  console.log(`Browsers: ${browsers.join(', ')}; exclude: ${exclude || 'nothing'}`)
  appendFileSync(GITHUB_OUTPUT, `browsers=${JSON.stringify(browsers)}\nexclude=${exclude}\n`)
}
