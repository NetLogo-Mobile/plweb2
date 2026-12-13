import { expect, test } from '@playwright/test'

test('portal hosts the editor and restricts bridged API requests', async ({ page }) => {
  test.setTimeout(90_000)
  await page.goto('/#/lab')
  const consent = page.getByRole('button', { name: 'Got it' })
  if (await consent.isVisible().catch(() => false)) await consent.click()
  const frame = page.frameLocator('iframe[title="电路实验编辑器"]')
  await expect(frame.locator('#viewport')).toBeVisible({ timeout: 90_000 })
  await expect(frame.locator('#loading')).toHaveCount(0, { timeout: 90_000 })

  const response = await frame.locator('body').evaluate(async () => {
    const channel = 'plweb2:phy-engine-web:v1'
    return new Promise<{ error?: string }>((resolve, reject) => {
      const timeout = window.setTimeout(() => reject(new Error('API bridge timed out')), 5_000)
      const listener = (event: MessageEvent) => {
        if (event.source !== window.parent || event.origin !== location.origin) return
        if (event.data?.channel !== channel || event.data.type !== 'api:response' || event.data.id !== 'e2e-query') return
        window.clearTimeout(timeout)
        window.removeEventListener('message', listener)
        resolve(event.data)
      }
      window.addEventListener('message', listener)
      window.parent.postMessage({
        channel,
        type: 'api:request',
        id: 'e2e-query',
        path: '/Users/Authenticate',
        body: {},
      }, location.origin)
    })
  })
  expect(response.error).toContain('not permitted')

  await expect(frame.getByRole('tab', { name: '基础电路' })).toBeVisible()
  await expect(frame.locator('#btn-ar')).toHaveCount(0)
  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export circuit' }).click()
  expect((await downloadPromise).suggestedFilename()).toBe('circuit.plsave')
})
