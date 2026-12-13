import { cp, mkdir, rm } from 'node:fs/promises'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const editorRoot = resolve(root, 'vendor/phy-engine-web')
const editorBuild = resolve(editorRoot, 'web/dist')
const target = resolve(root, 'public/circuit-editor')

await rm(target, { recursive: true, force: true })
await mkdir(target, { recursive: true })
await cp(editorBuild, target, { recursive: true })
console.log(`Copied circuit editor from ${editorRoot} into ${target}`)
