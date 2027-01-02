import { test, expect } from './fixtures'
import { waitForPageReady } from './test-helpers'

const views = [
  { name: '首页', path: '/', main: '#home main' },
  { name: '黑洞', path: '/#/b', main: '#blackhole main' },
]

for (const view of views) {
  for (const width of [1280, 2560, 3840]) {
    test(`${view.name}项目区在 ${width}px 视口中保持居中和可读宽度`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 3840 ? 2160 : 900 })
      await page.route('**/Users/Authenticate', (route) =>
        route.fulfill({ json: { Status: 200, Data: { Library: { Blocks: [] } } } }),
      )
      await page.route('**/Contents/GetLibrary', (route) =>
        route.fulfill({ json: { Status: 200, Data: { Blocks: [] } } }),
      )
      await page.goto(view.path)
      await waitForPageReady(page)
      const main = page.locator(view.main)
      const blocks = main.locator('.block-container')
      await expect(blocks).toBeVisible()
      const bounds = await main.boundingBox()
      const container = await blocks.boundingBox()
      const grid = await blocks.locator(':scope > .n-grid').boundingBox()
      if (!bounds || !container || !grid) throw new Error('项目网格没有参与布局')
      expect(container.width).toBeCloseTo(Math.min(bounds.width, 1920), 0)
      expect(container.x + container.width / 2).toBeCloseTo(bounds.x + bounds.width / 2, 0)
      expect(grid.width).toBeCloseTo(container.width - 30, 0)
      expect(grid.x).toBeCloseTo(container.x + 10, 0)
      if (view.path === '/') {
        await expect(page.locator('.logout')).toHaveCount(0)
        await expect(page.locator('.fullScreen:visible')).toHaveCount(1)
        expect(container.y).toBe(50)
      } else {
        await expect(page.locator('.logout, .fullScreen')).toHaveCount(0)
        const title = await page.locator('#blackhole h1').boundingBox()
        expect(container.y).toBe(title?.height)
        expect(container.y).toBeLessThan(32)
        expect(container.y + container.height).toBeCloseTo(
          (await page.locator('footer').boundingBox())!.y,
          0,
        )
      }
    })
  }
}
