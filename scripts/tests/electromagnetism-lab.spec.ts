import { expect, test } from '@playwright/test'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const electromagnetismPageAvailable = existsSync(
  resolve(process.cwd(), 'vendor/phy-engine-web/web/electromagnet.html'),
)

test('lab modes expose the electromagnetism route and same-origin circuit return', async ({ page }) => {
  await page.route('**/circuit-editor/electromagnet.html', (route) => route.fulfill({
    contentType: 'text/html',
    body: '<main>Electromagnetism test workspace</main>',
  }))
  await page.route('**/circuit-editor/embed.html**', (route) => route.fulfill({
    contentType: 'text/html',
    body: `<script>
      const channel = 'plweb2:phy-engine-web:v1'
      window.addEventListener('message', event => {
        if (event.data?.channel === channel && event.data.type === 'portal:init') {
          parent.postMessage({ channel, type: 'editor:ready' }, location.origin)
        }
      })
    </script>`,
  }))
  await page.goto('/#/lab')
  const consent = page.getByRole('button', { name: 'Got it' })
  if (await consent.isVisible().catch(() => false)) await consent.click()

  const navigation = page.getByTestId('lab-mode-navigation')
  await expect(navigation).toBeVisible()
  await navigation.locator('a[href="#/lab/electromagnetism"]').click()
  await expect(page).toHaveURL(/#\/lab\/electromagnetism$/)
  await expect(navigation.locator('a[href="#/lab/electromagnetism"]')).toHaveAttribute('aria-current', 'page')
  await expect(page.getByTestId('electromagnetism-frame')).toHaveAttribute(
    'src',
    /circuit-editor\/electromagnet\.html$/,
  )
  await expect(page.getByTestId('circuit-export')).toHaveCount(0)

  await navigation.locator('a[href="#/lab"]').click()
  await expect(page).toHaveURL(/#\/lab$/)
  await expect(navigation.locator('a[href="#/lab"]')).toHaveAttribute('aria-current', 'page')
})

test('the active circuit mode preserves community parameters and editor state', async ({ page }) => {
  await page.route('**/circuit-editor/embed.html**', (route) => route.fulfill({
    contentType: 'text/html',
    body: `<input id="unsaved-state" value="initial">
      <script>
        const channel = 'plweb2:phy-engine-web:v1'
        window.addEventListener('message', event => {
          if (event.data?.channel !== channel) return
          if (event.data.type === 'portal:init') {
            parent.postMessage({ channel, type: 'editor:ready' }, location.origin)
          }
          if (event.data.type === 'editor:load') {
            parent.postMessage({
              channel, type: 'editor:response', id: event.data.id, result: { loaded: true },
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
  await page.goto('/#/lab?id=community-summary&category=Experiment&title=Community')
  const consent = page.getByRole('button', { name: 'Got it' })
  if (await consent.isVisible().catch(() => false)) await consent.click()
  await expect(page.getByTestId('circuit-export')).toBeEnabled()

  const initialUrl = page.url()
  const frameElement = await page.locator('iframe').elementHandle()
  const unsavedState = page.frameLocator('iframe').locator('#unsaved-state')
  await unsavedState.fill('unsaved community edit')
  const activeMode = page.getByTestId('lab-mode-navigation').locator('a[aria-current="page"]')
  await expect(activeMode).toHaveAttribute('href', '#/lab?id=community-summary&category=Experiment&title=Community')
  await activeMode.click()

  await expect(page).toHaveURL(initialUrl)
  expect(await frameElement?.evaluate((element) => element.isConnected)).toBe(true)
  await expect(unsavedState).toHaveValue('unsaved community edit')
  await expect(page.getByTestId('circuit-export')).toBeEnabled()
})

test('electromagnetism mode loads the Phy Engine Web page when available', async ({ page }) => {
  test.skip(
    !electromagnetismPageAvailable,
    'The pinned Phy-Engine-Web revision does not include the electromagnetism page yet.',
  )
  const response = await page.request.get('/circuit-editor/electromagnet.html')
  expect(response.status()).toBe(200)

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#/lab/electromagnetism')
  const frame = page.frameLocator('iframe[data-testid="electromagnetism-frame"]')
  await expect(frame.locator('h1')).toHaveText('电磁场实验')
  await expect(frame.locator('canvas#field-canvas')).toBeVisible()
  await expect(frame.locator('button#start-engine')).toBeVisible()
  await expect(frame.locator('select#object-list')).toBeVisible()

  const embeddedFrame = page.frames().find((candidate) =>
    candidate.url().includes('/circuit-editor/electromagnet.html'),
  )
  if (!embeddedFrame) throw new Error('The electromagnetism iframe did not attach.')
  await expect.poll(() => embeddedFrame.title()).toBe('电磁场 · Phy Engine Web')
  expect(new URL(embeddedFrame.url()).origin).toBe(new URL(page.url()).origin)

  const viewport = await page.getByTestId('electromagnetism-lab-page').boundingBox()
  expect(viewport?.width).toBeCloseTo(390, 0)
  expect(viewport?.height).toBeCloseTo(844, 0)
  await page.getByTestId('lab-mode-navigation').locator('a[href="#/lab"]').click()
  await expect(page).toHaveURL(/#\/lab$/)
})
