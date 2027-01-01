import { expect, test } from '@playwright/test'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

// Browser jobs consume the build artifact without checking out the submodule.
const electromagnetismPageAvailable =
  process.env.PLWEB_PREBUILT_EDITOR === '1' ||
  existsSync(resolve(process.cwd(), 'vendor/phy-engine-web/web/electromagnet.html'))

test('electromagnetism host preserves iframe content and internal controls without mode navigation', async ({ page }) => {
  await page.route('**/circuit-editor/electromagnet.html', (route) => route.fulfill({
    contentType: 'text/html',
    body: `<main>
      <p>Electromagnetism test workspace</p>
      <button type="button" aria-pressed="false">Internal action</button>
      <script>
        const action = document.querySelector('button')
        action.addEventListener('click', () => {
          action.setAttribute('aria-pressed', String(action.getAttribute('aria-pressed') !== 'true'))
        })
      </script>
    </main>`,
  }))
  await page.goto('/#/lab/electromagnetism?object=coil#field')
  await expect(page).toHaveURL(/#\/lab\/electromagnetism\?object=coil#field$/)
  await expect(page.getByTestId('lab-mode-navigation')).toHaveCount(0)
  await expect(page.getByTestId('electromagnetism-frame')).toHaveAttribute(
    'src',
    /circuit-editor\/electromagnet\.html$/,
  )
  const frame = page.frameLocator('iframe[data-testid="electromagnetism-frame"]')
  await expect(frame.getByText('Electromagnetism test workspace')).toBeVisible()
  const internalAction = frame.getByRole('button', { name: 'Internal action' })
  await expect(internalAction).toHaveAttribute('aria-pressed', 'false')
  await internalAction.click()
  await expect(internalAction).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByTestId('circuit-export')).toHaveCount(0)
})

test('the direct circuit route preserves community parameters and editor lifecycle', async ({ page }) => {
  await page.route('**/circuit-editor/embed.html**', (route) => route.fulfill({
    contentType: 'text/html',
    body: `<input id="unsaved-state" value="initial"><button id="fixture-export" disabled>Export</button>
      <script>
        const channel = 'plweb2:phy-engine-web:v1'
        const exportButton = document.getElementById('fixture-export')
         exportButton.onclick = () => parent.postMessage({ channel, type: 'editor:export' }, location.origin)
         window.addEventListener('message', event => {
          if (event.data?.channel !== channel) return
          if (event.data.type === 'portal:init') {
            parent.postMessage({ channel, type: 'editor:ready' }, location.origin)
          }
          if (event.data.type === 'editor:load') {
             exportButton.disabled = false
            parent.postMessage({
              channel, type: 'editor:response', id: event.data.id, result: { loaded: true },
            }, location.origin)
          }
          if (event.data.type === 'editor:snapshot') {
            parent.postMessage({
              channel,
              type: 'editor:response',
              id: event.data.id,
              result: { document: { Type: 0 }, thumbnail: null },
            }, location.origin)
          }
        })
      </script>`,
  }))
  await page.route('**/api/Contents/GetSummary', (route) => route.fulfill({ json: {
    Status: 200, Data: { ID: 'community-summary', ContentID: 'community-save', Type: 0 },
  } }))
  await page.route('**/api/Contents/GetExperiment', (route) => route.fulfill({ json: {
    Status: 200, Data: { Type: 0, StatusSave: JSON.stringify({ Elements: [], Wires: [] }) },
  } }))
  await page.goto('/#/lab?id=community-summary&category=Experiment&title=Community#editor')
  const consent = page.getByRole('button', { name: 'Got it' })
  if (await consent.isVisible().catch(() => false)) await consent.click()
  const exportButton = page.frameLocator('iframe').locator('#fixture-export')
  await expect(exportButton).toBeEnabled()

  await expect(page).toHaveURL(/#\/lab\?id=community-summary&category=Experiment&title=Community#editor$/)
  await expect(page.getByTestId('lab-mode-navigation')).toHaveCount(0)
  await expect(page.locator('iframe')).toHaveAttribute('src', /circuit-editor\/embed\.html\?portal=1$/)
  const frameElement = await page.locator('iframe').elementHandle()
  const unsavedState = page.frameLocator('iframe').locator('#unsaved-state')
  await unsavedState.fill('unsaved community edit')
  const downloadPromise = page.waitForEvent('download')
  await exportButton.click()
  expect((await downloadPromise).suggestedFilename()).toBe('circuit.plsave')

  expect(await frameElement?.evaluate((element) => element.isConnected)).toBe(true)
  await expect(unsavedState).toHaveValue('unsaved community edit')
  await expect(exportButton).toBeEnabled()
})

test('electromagnetism lab loads the Phy Engine Web page when available', async ({ page }) => {
  test.skip(
    !electromagnetismPageAvailable,
    'The pinned Phy-Engine-Web revision does not include the electromagnetism page yet.',
  )
  const response = await page.request.get('/circuit-editor/electromagnet.html')
  expect(response.status()).toBe(200)

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/lab/electromagnetism')
  await expect(page.getByTestId('lab-mode-navigation')).toHaveCount(0)
  const frame = page.frameLocator('iframe[data-testid="electromagnetism-frame"]')
  await expect(frame.locator('canvas#field-canvas')).toBeVisible()
  await expect(frame.getByRole('tab', { name: '静电场' })).toBeVisible()
  await expect(frame.getByRole('tab', { name: '静磁场' })).toBeVisible()

  const embeddedFrame = page.frames().find((candidate) =>
    candidate.url().includes('/circuit-editor/electromagnet.html'),
  )
  if (!embeddedFrame) throw new Error('The electromagnetism iframe did not attach.')
  await expect.poll(() => embeddedFrame.title()).toBe('电磁实验 · Physics Lab')
  expect(new URL(embeddedFrame.url()).origin).toBe(new URL(page.url()).origin)

  const viewport = await page.getByTestId('electromagnetism-lab-page').boundingBox()
  expect(viewport?.width).toBeCloseTo(390, 0)
  expect(viewport?.height).toBeCloseTo(844, 0)

  const consent = page.getByRole('button', { name: 'Got it' })
  if (await consent.isVisible()) await consent.click()
  const engineDir = 'circuit-editor/wasm/electromagnetism/'
  expect(existsSync(resolve(process.cwd(), 'public', `${engineDir}.gitignore`))).toBe(false)
  const [moduleResponse, wasmResponse] = await Promise.all([
    page.waitForResponse((response) => response.url().endsWith(`${engineDir}electromagnetism_engine.js`)),
    page.waitForResponse((response) => response.url().endsWith(`${engineDir}electromagnetism_engine_bg.wasm`)),
    frame.getByRole('button', { name: '更多实验操作' }).click().then(() =>
      frame.getByRole('button', { name: '打开场线与运动示例' }).click(),
    ),
  ])
  expect(moduleResponse.ok()).toBe(true)
  expect(wasmResponse.ok()).toBe(true)
  await expect(frame.locator('#laboratory')).toHaveAttribute('data-engine', 'ready')
})
