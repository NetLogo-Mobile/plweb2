import { test, expect } from './fixtures'
import type { Page } from '@playwright/test'
import {
  injectLoginStateWithoutNavigation,
  TEST_CATEGORY,
  TEST_EXPERIMENT_ID,
  waitForPageReady,
} from './test-helpers'

// Every API call but the one under test is answered with an empty success.
const API_URL_MATCH = (url: URL) => url.pathname.startsWith('/api/')

async function mockOtherApi(page: Page) {
  await page.route(API_URL_MATCH, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ Status: 200, Message: '', Data: null }),
    })
  })
}

function mockSummaryError(page: Page, status: number, message: string) {
  return page.route('**/api/Contents/GetSummary', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ Status: status, Message: message, Data: null }),
    })
  })
}

const detailUrl = `/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`
const dialogTitle = '#api-error-dialog-title'

test.describe('API 错误呈现 (API error presentation)', () => {
  // These tests intentionally trigger error dialogs, which log to the console.
  test.use({ suppressErrorCollection: true })

  // All requests here are mocked, so skip outbound pacing (it only guards the live API).
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      ;(
        window as unknown as { __DISABLE_REQUEST_THROTTLE__: boolean }
      ).__DISABLE_REQUEST_THROTTLE__ = true
    })
  })

  test('可重试的服务器错误应显示本地化说明和重试按钮，而不是原始错误键', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockOtherApi(page)
    await mockSummaryError(page, 500, 'Server.Exception')

    await page.goto(detailUrl)
    await waitForPageReady(page)

    const title = page.locator(dialogTitle)
    await expect(title).toBeVisible({ timeout: 10000 })
    // The raw backend key must not be shown to the user.
    await expect(title).not.toHaveText('Server.Exception')
    await expect(page.getByText('Server.Exception', { exact: true })).toHaveCount(0)
    // A retryable failure offers a retry action.
    await expect(page.getByRole('button', { name: '重试' })).toBeVisible()
  })

  test('永久性错误应只显示单按钮说明', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockOtherApi(page)
    await mockSummaryError(page, 404, 'Content.Not.Found')

    await page.goto(detailUrl)
    await waitForPageReady(page)

    const title = page.locator(dialogTitle)
    await expect(title).toBeVisible({ timeout: 10000 })
    await expect(title).not.toHaveText('Content.Not.Found')
    // No retry action for a permanent failure; only a dismiss-style confirm button remains.
    await expect(page.getByRole('button', { name: '重试' })).toHaveCount(0)
  })

  test('未知错误键也应显示可读的兜底文案', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockOtherApi(page)
    await mockSummaryError(page, 400, 'Some.Unknown.Error')

    await page.goto(detailUrl)
    await waitForPageReady(page)

    const title = page.locator(dialogTitle)
    await expect(title).toBeVisible({ timeout: 10000 })
    await expect(page.getByText('Some.Unknown.Error', { exact: true })).toHaveCount(0)
    await expect(title).toHaveText(/.+/)
  })
})
