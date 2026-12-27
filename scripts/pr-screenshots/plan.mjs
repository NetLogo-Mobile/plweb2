import { execFileSync } from 'node:child_process'
import { appendFileSync, writeFileSync } from 'node:fs'
import { relative } from 'node:path'
import { build } from 'vite'

const labs = ['CircuitLab', 'ElectromagnetismLab']

// Use the actual Vite graph (including aliases, CSS modules and dynamic imports).
// Stop at the router: pages import the router, which in turn imports every page.
export function affectedViews(changed, modules) {
  const parents = new Map()
  const views = new Map()
  for (const { id, importers, dynamicImporters } of modules) {
    const file = relative(process.cwd(), id.split('?')[0])
    if (!file.startsWith('src/')) continue
    const view = file.match(/^src\/views\/(\w+)\.tsx$/)
    if (view) views.set(file, view[1])
    if (!parents.has(file)) parents.set(file, new Set())
    for (const importer of [...importers, ...dynamicImporters]) {
      parents.get(file).add(relative(process.cwd(), importer.split('?')[0]))
    }
  }

  const result = new Set()
  for (const path of changed) {
    if (
      path === 'vendor/phy-engine-web' ||
      /^scripts\/(build-with|copy)-circuit-editor\.mjs$/.test(path)
    ) {
      for (const name of labs) result.add(name)
      continue
    }
    const owners = new Set()
    const queue = new Set([path])
    for (const file of queue) {
      if (views.has(file)) owners.add(views.get(file))
      if (file === 'src/main.ts') return [...views.values()]
      for (const parent of parents.get(file) ?? []) {
        if (!parent.startsWith('src/router/')) queue.add(parent)
      }
    }
    // Public assets, removed dependencies and global configuration cannot safely be narrowed.
    if (!owners.size) return [...views.values()]
    for (const name of owners) result.add(name)
  }
  return [...result]
}

export function webChanges(files) {
  return files.filter(
    (file) =>
      !/\.md$/i.test(file) &&
      /^(src\/|public\/|vendor\/phy-engine-web$|scripts\/pr-screenshots\/(capture|fixtures|plan|screens)\.mjs$|scripts\/(build-with|copy)-circuit-editor\.mjs$|index\.html$|vite\.config\.ts$|package(-lock)?\.json$|\.env(\.production)?$)/.test(
        file,
      ),
  )
}

if (import.meta.main) {
  // pull_request checks out GitHub's test merge; its first parent is the exact base.
  const files =
    process.argv.length > 2
      ? process.argv.slice(2)
      : execFileSync('git', ['diff', '--name-only', '--no-renames', '-z', 'HEAD^1', 'HEAD'], {
          encoding: 'utf8',
        }).split('\0')
  const changed = webChanges(files)
  let views = []
  if (changed.length) {
    process.env.VITE_API_URL = '/api'
    process.env.VITE_STATIC_URL = '/static'
    await build({
      logLevel: 'warn',
      plugins: [
        {
          name: 'pr-affected-views',
          buildEnd(error) {
            if (error) return
            const modules = Array.from(this.getModuleIds(), (id) => this.getModuleInfo(id))
            views = affectedViews(changed, modules)
          },
        },
      ],
    })
    if (!views.length) throw new Error('No page modules found in Vite build')
  }
  if (changed.some((path) => /\/loginModel\./.test(path))) views.push('LoginDialog')
  if (changed.some((path) => /\/CookieNotice\./.test(path))) views.push('CookieNotice')
  console.log('PR screenshots:', views)
  writeFileSync('node_modules/.pr-views.json', JSON.stringify(views))
  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      `capture=${!!views.length}\nlabs=${views.some((name) => labs.includes(name))}\n`,
    )
  }
}
