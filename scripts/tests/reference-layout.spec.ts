import { test, expect } from './fixtures'
import { injectLoginStateWithoutNavigation, TEST_USER_ID } from './test-helpers'

for (const viewport of [
  { width: 375, height: 812 },
  { width: 1280, height: 900 },
]) {
  test(`reference UI layout fits ${viewport.width}px viewport`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await injectLoginStateWithoutNavigation(page)
    await page.route(
      (url) => url.pathname.startsWith('/api/'),
      (route) =>
        route.fulfill({
          json: {
            Status: 200,
            Data: {
              $values: [],
              Messages: [],
              Templates: [],
              Blocks: [],
              Statistic: {},
              Library: { Blocks: [] },
              User: { ID: TEST_USER_ID, Nickname: 'TestUser', Avatar: 1 },
            },
          },
        }),
    )
    for (const [path, content] of [
      ['/my', 'main'],
      ['/n', '.n-tab-pane .scroll-container'],
      ['/f', '.n-tab-pane .scroll-container'],
      ['/', '.block-container'],
      ['/b', '.block-container'],
    ]) {
      await page.goto(`/#${path}`)
      const body = page.locator(content!).first()
      await expect(body).toBeVisible()
      const footer = page.locator('footer')
      await expect(footer).toBeVisible()
      await expect(footer).toHaveCSS('position', 'fixed')
      await expect
        .poll(() => footer.evaluate((el) => el.getBoundingClientRect().top))
        .toBeGreaterThan(0)
      const bottom = await body.evaluate((el) => el.getBoundingClientRect().bottom)
      const footerTop = await footer.evaluate((el) => el.getBoundingClientRect().top)
      expect(bottom, `${path} content must end above the fixed footer`).toBeLessThanOrEqual(
        footerTop + 1,
      )
    }
    await page.goto('/#/s')
    const rows = page.locator('[class*="setting-item"]')
    await expect(rows.first()).toBeVisible()
    for (const row of await rows.all()) {
      const bounds = await row.evaluate((el) => {
        const rect = el.getBoundingClientRect()
        return { right: rect.right, width: el.clientWidth, scroll: el.scrollWidth }
      })
      expect(bounds.right).toBeLessThanOrEqual(viewport.width)
      expect(bounds.scroll).toBeLessThanOrEqual(bounds.width + 1)
    }
  })
}
