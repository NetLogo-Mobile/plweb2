import assert from 'node:assert/strict'
import test from 'node:test'
import { selectPlan } from './playwright-plan.mjs'

const chromium = ['chromium']
const all = ['chromium', 'firefox', 'webkit']
const regression = { browsers: all, exclude: '@fuzz' }
const full = { browsers: all, exclude: '' }
const pr = (...files) => selectPlan('pull_request', files)

test('ordinary UI changes keep the Chromium suite, minus random and real WebGL tests', () => {
  assert.deepEqual(pr('src/views/Friends.tsx', 'src/i18n/zh.ts', 'scripts/tests/friends.spec.ts'), {
    browsers: chromium,
    exclude: '@fuzz|@webgl',
  })
})

test('lab, bridge, summary and their specs bring both WebGL cases back', () => {
  for (const path of [
    'src/views/CircuitLab.module.css',
    'src/views/ElectromagnetismLab.tsx',
    'src/views/ExperimentSummary.tsx',
    'src/services/editor/circuitBridge.ts',
    'scripts/tests/circuit-lab.spec.ts',
  ]) {
    assert.deepEqual(pr('src/views/Home.tsx', path), { browsers: chromium, exclude: '@fuzz' })
  }
})

test('unknown or shared changes override narrower paths, including the old side of a rename', () => {
  for (const path of [
    'src/services/api/getData.ts',
    'src/services/session.ts',
    'src/router/index.ts',
    'src/components/utils/Footer.tsx',
    'vendor/phy-engine-web',
    'package-lock.json',
    'scripts/tests/fixtures.ts',
    '.github/workflows/run-playright-checks.yml',
    'unknown\npath',
  ]) {
    assert.deepEqual(pr(path, 'src/views/Profile.tsx', 'src/views/CircuitLab.tsx'), regression)
  }
  assert.deepEqual(pr(), regression)
  assert.deepEqual(selectPlan('push'), regression)
})

test('scheduled and manual runs, and PRs changing fuzz itself, include every test', () => {
  assert.deepEqual(selectPlan('schedule'), full)
  assert.deepEqual(selectPlan('workflow_dispatch'), full)
  assert.deepEqual(pr('scripts/tests/fuzz-testing.spec.ts', 'package.json'), full)
})
