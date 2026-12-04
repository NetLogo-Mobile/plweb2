import { test, expect } from '@playwright/test'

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
      const main = page.locator(view.main)
      const blocks = main.locator('.block-container')
      await expect(blocks).toBeVisible()
      const bounds = await main.boundingBox()
      const grid = await blocks.boundingBox()
      if (!bounds || !grid) throw new Error('项目容器没有参与布局')
      expect(grid.width).toBeCloseTo(Math.min(bounds.width, 1920), 0)
      expect(grid.x - bounds.x).toBeCloseTo(bounds.x + bounds.width - grid.x - grid.width, 0)
    })
  }
}
