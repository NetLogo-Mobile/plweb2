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
