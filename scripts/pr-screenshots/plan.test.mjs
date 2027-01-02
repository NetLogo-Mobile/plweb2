import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import test from 'node:test'
import { routes } from './session.mjs'
import { affectedViews, webChanges } from './plan.mjs'
import { SCREENS, routeFor, screensFor } from './screens.mjs'

const view = (name) => `src/views/${name}.tsx`
const router = 'src/router/index.ts'
const graph = [
  [view('Home'), [router]],
  [view('Profile'), [], [router]],
  [view('Settings'), [], [router]],
  [router, ['src/main.ts', view('Home')]],
  ['src/views/Profile.module.css', [view('Profile')]],
  ['src/components/Card.module.css?used', ['src/components/Card.tsx']],
  ['src/components/Card.tsx', [view('Home'), 'src/components/Wrapper.tsx']],
  ['src/components/Wrapper.tsx', [view('Profile'), 'src/components/Card.tsx']],
].map(([path, parents, dynamic = []]) => ({
  id: resolve(path),
  importers: parents.map((file) => resolve(file)),
  dynamicImporters: dynamic.map((file) => resolve(file)),
}))

test('follow shared dependencies, CSS modules and cycles without crossing the router', () => {
  assert.deepEqual(affectedViews(['src/views/Profile.module.css'], graph), ['Profile'])
  assert.deepEqual(affectedViews(['src/components/Card.module.css', view('Home')], graph), [
    'Home',
    'Profile',
  ])
  assert.deepEqual(affectedViews(['vendor/phy-engine-web'], graph), [
    'CircuitLab',
    'ElectromagnetismLab',
  ])
})

test('global and deleted dependencies are conservative; docs and unrelated CI are skipped', () => {
  for (const path of [router, 'src/main.ts', 'public/image.svg', 'src/removed.ts', 'index.html']) {
    assert.deepEqual(affectedViews(webChanges([path]), graph), ['Home', 'Profile', 'Settings'])
  }
  assert.deepEqual(
    webChanges([
      'README.md',
      'src/services/api/readme.md',
      'scripts/tests/home.spec.ts',
      '.github/workflows/build.yml',
    ]),
    [],
  )
})

test('every routed view has a known screenshot state with a publisher-safe id', () => {
  assert.deepEqual(
    Object.keys(SCREENS).sort(),
    [...Object.keys(routes), 'CookieNotice', 'LoginDialog'].sort(),
  )
  const ids = Object.values(SCREENS)
    .flat()
    .map((shot) => shot.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const shot of Object.values(SCREENS).flat()) {
    assert.match(shot.id, /^[A-Za-z][A-Za-z0-9_-]*$/)
    assert.ok(shot.view in routes, shot.view)
  }
})

test('every routed view has a concrete, non-redirecting URL for preview', () => {
  const source = readFileSync(router, 'utf8')
  const names = Array.from(source.matchAll(/views\/(\w+)\.tsx/g), ([, name]) => name)
  assert.deepEqual(Object.keys(routes).sort(), names.sort())
  for (const path of Object.values(routes)) assert.match(path, /^\/[^:]*$/)
})

test('only two friend filters and signed-in owner previews alongside public profiles', () => {
  const shots = affectedViews(['src/views/Profile.module.css'], graph).flatMap(screensFor)
  const paths = { Profile: '/u/author', Friends: '/f' }
  const session = { user: { ID: 'self' } }
  assert.deepEqual(
    shots.map((s) => s.id),
    [
      'Profile',
      'Profile-comments',
      'Profile-followers',
      'Profile-own',
      'Profile-basic',
      'Profile-security',
    ],
  )
  for (const [i, shot] of shots.entries()) {
    assert.equal(routeFor(shot, paths, session), i < 3 ? '/u/author' : '/u/self')
    assert.equal(routeFor(shot, paths, null), i < 3 ? '/u/author' : null)
  }
  assert.deepEqual(
    screensFor('Friends').map((s) => s.id),
    ['Friends-editors', 'Friends-blocked'],
  )
  for (const shot of screensFor('Friends')) assert.equal(routeFor(shot, paths, null), null)
})
