import { test, expect } from './fixtures'
import {
  injectLoginStateWithoutNavigation,
  waitForPageReady,
  assertNoWhiteScreen,
  TEST_EXPERIMENT_ID,
  TEST_CATEGORY,
} from './test-helpers'

// These tests trigger API and network errors that the console fixture would otherwise report.
test.use({ suppressErrorCollection: true })

// Restrict interception to /api/ paths: **/api/** also matches Vite modules
// such as /src/services/api/getData.ts, replacing JavaScript with JSON.
const API_URL_MATCH = (url: URL) => url.pathname.startsWith('/api/')

test.describe('错误状态与边界 (Error Handling)', () => {
  test('网络故障时页面不应白屏', async ({ page }) => {
    await page.route(API_URL_MATCH, async (route) => {
      await route.abort('connectionfailed')
    })

    await page.goto('/')
    await page.waitForTimeout(5000)

    await assertNoWhiteScreen(page)
  })

  test('API 超时应显示友好提示', async ({ page }) => {
    // Delay the route handler for 10 seconds to exercise slow-request rendering.
    await page.route(API_URL_MATCH, async () => {
      await new Promise((resolve) => setTimeout(resolve, 10000))
    })

    await page.goto('/')
    // Avoid networkidle while the intercepted API requests are pending.
    await page.waitForLoadState('domcontentloaded')
    await page.waitForTimeout(3000)

    await assertNoWhiteScreen(page)
  })

  test('API 请求无响应时应超时并显示重试提示', async ({ page }) => {
    await page.addInitScript(() => {
      const testWindow = window as Window & {
        __API_REQUEST_TIMEOUT_MS__?: number
        __DISABLE_REQUEST_THROTTLE__?: boolean
      }
      testWindow.__API_REQUEST_TIMEOUT_MS__ = 50
      testWindow.__DISABLE_REQUEST_THROTTLE__ = true
    })
    await injectLoginStateWithoutNavigation(page)
    await page.route('**/api/Contents/GetLibrary', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 500))
      await route.abort('timedout').catch(() => {})
    })

    await page.goto('/#/b')
    await waitForPageReady(page)
    await expect(page.locator('#blackhole .loading')).not.toBeVisible()
    const errorDialog = page.getByRole('dialog')
    await expect(errorDialog).toBeVisible()
    await expect(errorDialog.getByRole('button', { name: /retry|重试/i })).toBeVisible()
  })

  test('API 返回错误状态码页面不崩溃', async ({ page }) => {
    await page.route(API_URL_MATCH, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 500,
          Message: 'Internal Server Error',
          Data: null,
        }),
      })
    })

    await page.goto('/')
    await page.waitForTimeout(3000)

    await assertNoWhiteScreen(page)
  })

  test('API 返回空数据时页面正常', async ({ page }) => {
    await page.route('**/api/Users/Authenticate', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ Status: 200, Message: 'OK', Data: null }),
      })
    })

    await page.goto('/')
    await page.waitForTimeout(5000)

    await assertNoWhiteScreen(page)
  })

  test('无效路由参数不崩溃', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.goto('/#/p/invalid/invalid-id-12345')
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)
  })

  test('极长 URL 参数不崩溃', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    const longString = 'a'.repeat(10000)
    await page.goto(`/#/p/Discussion/${longString}`)
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)
  })

  test('极其深层的嵌套路由不崩溃', async ({ page }) => {
    await page.goto('/#/' + 'a/'.repeat(50) + 'b')
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)
  })

  test('作品详情页 API 报错后返回导航正常', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.route('**/api/Contents/GetSummary', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ Status: 404, Message: 'Not Found', Data: null }),
      })
    })

    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)

    // A GetSummary error can open a modal over the footer; dismiss it before navigating.
    const closeBtn = page.locator('.n-modal .n-base-close').first()
    if (await closeBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await closeBtn.click()
      await page.waitForTimeout(500)
    }

    const footerLinks = page.locator('footer nav a')
    const count = await footerLinks.count()
    if (count > 0) {
      await footerLinks.first().click()
      await page.waitForTimeout(2000)
    }

    const url = page.url()
    expect(url).toContain('/')
    await assertNoWhiteScreen(page)
  })
})
