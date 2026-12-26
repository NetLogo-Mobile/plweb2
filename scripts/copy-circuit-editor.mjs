import { cp, mkdir, rm } from 'node:fs/promises'
import { basename, resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const editorRoot = resolve(root, 'vendor/phy-engine-web')
const editorBuild = resolve(editorRoot, 'web/dist')
const target = resolve(root, 'public/circuit-editor')

await rm(target, { recursive: true, force: true })
await mkdir(target, { recursive: true })
// Pages stages the published directory using Git. Ignore rules from the editor's
// source tree would make it silently drop the generated engine files.
await cp(editorBuild, target, {
  recursive: true,
  filter: (source) => basename(source) !== '.gitignore',
})
console.log(`Copied circuit editor from ${editorRoot} into ${target}`)
