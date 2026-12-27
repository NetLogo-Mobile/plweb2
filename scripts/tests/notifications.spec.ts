import { test, expect } from './fixtures'
import {
  injectLoginStateWithoutNavigation,
  waitForPageReady,
  assertNoWhiteScreen,
} from './test-helpers'

test.describe('通知中心 (Notifications)', () => {
  test.beforeEach(async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
  })

  test('通知页面应正常加载', async ({ page }) => {
    await page.goto('/#/n')
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)

    const tabs = page.getByRole('tablist')
    await expect(tabs).toBeVisible({ timeout: 10000 })
  })

  test('缓存首屏先显示，源响应到达后替换', async ({ page }) => {
    await page.addInitScript(() => {
      ;(window as any).__DISABLE_REQUEST_THROTTLE__ = true
    })
    let releaseFreshResponse!: () => void
    const freshGate = new Promise<void>((resolve) => {
      releaseFreshResponse = resolve
    })
    let categoryZeroRequests = 0

    // Other tabs would also be cached first and keep the list busy.
    await page.route('**/api/Messages/GetMessages', async (route) => {
      const { CategoryID } = route.request().postDataJSON() as { CategoryID: number }
      if (CategoryID !== 0) {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ Status: 200, Message: '', Data: { Messages: [], Templates: [] } }),
        })
        return
      }
      categoryZeroRequests += 1
      // Only the second request blocks, so the first can seed the cache.
      if (categoryZeroRequests === 2) await freshGate
      const content = categoryZeroRequests === 1 ? 'Cached notice' : 'Fresh notice'
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 200,
          Message: '',
          Data: {
            Messages: [
              {
                ID: `notification-${categoryZeroRequests}`,
                CategoryID: 1,
                Fields: { Content: content },
                Handled: 0,
                Numbers: {},
                TargetID: '',
                TemplateID: 'unknown-template',
                Timestamp: 0,
                TimestampInitial: 0,
                Unread: 1,
                UserAvatar: 0,
                UserNames: [],
                Users: [],
              },
            ],
            Templates: [],
          },
        }),
      })
    })

    await page.goto('/#/n')
    await waitForPageReady(page)
    await expect(page.getByText('Cached notice')).toBeVisible()
    // Reloading remounts the list, which loads the first page again while the
    // second source response is still blocked.
    await page.reload()

    await expect(page.getByText('Cached notice')).toBeVisible()
    releaseFreshResponse()
    await expect(page.getByText('Fresh notice')).toBeVisible()
    // The source page replaces the cached one instead of appending to it.
    await expect(page.getByText('Cached notice')).toHaveCount(0)
    expect(categoryZeroRequests).toBe(2)
  })

  test('默认显示全部通知标签', async ({ page }) => {
    await page.goto('/#/n')
    await waitForPageReady(page)
    await page.waitForTimeout(2000)

    const allTab = page.getByRole('tab', { name: '全部' })
    await expect(allTab).toBeVisible({ timeout: 5000 })
    await expect(allTab).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByRole('tabpanel')).toBeVisible({ timeout: 5000 })
  })

  test('切换通知分类标签不白屏', async ({ page }) => {
    await page.goto('/#/n')
    await waitForPageReady(page)

    const tabLabels = ['系统消息', '回复和评论', '关注和粉丝', '作品', '管理通知']

    for (const label of tabLabels) {
      const tab = page.getByRole('tab', { name: label })
      await expect(tab).toBeVisible({ timeout: 5000 })
      await tab.click()
      await page.waitForTimeout(1500)

      await assertNoWhiteScreen(page)
      await expect(tab).toHaveAttribute('aria-selected', 'true')
    }
  })

  test('通知列表按日期插入日期分隔条', async ({ page }) => {
    const base = new Date(2026, 11, 26, 12).getTime()
    const oneDay = 24 * 60 * 60 * 1000
    const message = (id: string, timestamp: number, content: string) => ({
      ID: id,
      CategoryID: 1,
      Fields: { Content: content },
      Handled: 0,
      Numbers: {},
      TargetID: '',
      TemplateID: 'unknown-template',
      Timestamp: timestamp,
      TimestampInitial: timestamp,
      Unread: 0,
      UserAvatar: 0,
      UserNames: [],
      Users: [],
    })

    let requestCount = 0
    await page.route('**/api/Messages/GetMessages', async (route) => {
      requestCount += 1
      const { CategoryID } = route.request().postDataJSON() as { CategoryID: number }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 200,
          Message: '',
          Data: {
            Messages:
              CategoryID === 0 && requestCount === 1
                ? [
                    message('newer-notice', base, 'Newer notice'),
                    message('older-notice', base - oneDay, 'Older notice'),
                  ]
                : [],
            Templates: [],
          },
        }),
      })
    })

    await page.goto('/#/n')
    await waitForPageReady(page)

    await expect(page.getByText('Newer notice')).toBeVisible({ timeout: 10000 })
    await expect(page.getByText('Older notice')).toBeVisible()

    const separator = page.getByTestId('notification-date-separator')
    await expect(separator).toHaveCount(1)
    await expect(separator).toContainText('12/25')
  })

  test('从底部导航进入通知页', async ({ page }) => {
    await page.goto('/')
    await waitForPageReady(page)

    const notifLink = page.locator('footer nav a').last()
    await expect(notifLink).toBeVisible()
    await notifLink.click()
    await page.waitForTimeout(2000)

    const url = page.url()
    expect(url).toContain('/n')

    await assertNoWhiteScreen(page)
  })

  test('通知页返回首页导航正常', async ({ page }) => {
    await page.goto('/#/n')
    await waitForPageReady(page)

    const homeLink = page.locator('footer nav a').first()
    await homeLink.click()
    await page.waitForTimeout(2000)

    const url = page.url()
    expect(url).toContain('/')

    await assertNoWhiteScreen(page)
  })
})
