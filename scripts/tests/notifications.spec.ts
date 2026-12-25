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

    const tabs = page.locator('.n-tabs')
    await expect(tabs).toBeVisible({ timeout: 10000 })
  })

  test('默认显示全部通知标签', async ({ page }) => {
    await page.goto('/#/n')
    await waitForPageReady(page)
    await page.waitForTimeout(2000)

    const tabPanes = page.locator('.n-tab-pane')
    const firstPane = tabPanes.first()
    await expect(firstPane).toBeVisible({ timeout: 5000 })
  })

  test('切换通知分类标签不白屏', async ({ page }) => {
    await page.goto('/#/n')
    await waitForPageReady(page)

    const tabLabels = ['系统消息', '回复和评论', '关注和粉丝', '作品', '管理通知']

    for (const label of tabLabels) {
      const tab = page.locator('.n-tabs-tab', { hasText: label })
      if (await tab.isVisible()) {
        await tab.click()
        await page.waitForTimeout(1500)

        await assertNoWhiteScreen(page)

        const activeTab = page.locator('.n-tabs-tab--active')
        const activeText = await activeTab.textContent()
        expect(activeText).toBeTruthy()
      }
    }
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

test.describe('notification date grouping regressions', () => {
  test.use({ timezoneId: 'Asia/Shanghai' })

  test('sorts unordered pages together and groups by local day using Timestamp', async ({
    page,
  }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.addInitScript(() => {
      ;(window as any).__DISABLE_REQUEST_THROTTLE__ = true
    })
    await page.route(
      (url) => url.pathname.startsWith('/api/'),
      (route) =>
        route.fulfill({
          json: {
            Status: 200,
            Data: {
              $values: [],
              Statistic: {},
              Library: { Blocks: [] },
              User: { ID: '6666ff550b5f97d6e49d12d7', Nickname: 'TestUser' },
            },
          },
        }),
    )
    const message = (id: number, timestamp: string) => ({
      ID: `message-${id}`,
      Timestamp: Date.parse(timestamp),
      TimestampInitial: 0,
      TemplateID: 'missing',
      CategoryID: 1,
      Users: [],
      UserNames: [],
      Fields: { Content: `Notification ${id}` },
      Numbers: {},
    })
    // UTC 16:00 is the local day boundary, not UTC midnight.
    const first = [
      message(1, '2026-12-11T15:59:00Z'),
      message(2, '2026-12-11T16:01:00Z'),
      ...Array.from({ length: 18 }, (_, i) => message(i + 3, '2026-12-11T12:00:00Z')),
    ]
    const second = [message(21, '2026-12-11T16:00:00Z'), message(22, '2026-12-12T01:00:00Z')]
    let requests = 0
    await page.route('**/api/Messages/GetMessages', async (route) => {
      const skip = route.request().postDataJSON().Skip
      requests++
      await route.fulfill({
        json: {
          Status: 200,
          Data: {
            Templates: [],
            Messages: skip === 0 ? first : skip === 20 ? second : [],
          },
        },
      })
    })
    await page.goto('/#/n')
    const times = page.locator('.notification_container time')
    await expect(times).toHaveCount(20)
    await expect(times.first()).toHaveAttribute('datetime', '2026-12-11T16:01:00.000Z')
    await page
      .locator('.n-tab-pane .scroll-container')
      .first()
      .locator(':scope > div')
      .last()
      .scrollIntoViewIfNeeded()
    await expect.poll(() => requests).toBeGreaterThan(1)
    await expect(times).toHaveCount(22)
    const actual = await times.evaluateAll((nodes) => nodes.map((n) => n.getAttribute('datetime')))
    const expected = [...first, ...second]
      .sort((a, b) => b.Timestamp - a.Timestamp)
      .map((m) => new Date(m.Timestamp).toISOString())
    expect(actual).toEqual(expected)
    const headings = page.locator('[class*="dateHeading"]')
    await expect(headings).toHaveCount(2)
    await expect(headings.first()).toContainText('12')
    await expect(headings.last()).toContainText('11')
    const englishLabels = await page.evaluate(async () => {
      const path = '/src/i18n/index.ts'
      const { default: i18n } = await import(/* @vite-ignore */ path)
      i18n.global.locale.value = 'English'
      const format = new Intl.DateTimeFormat('en-US', {
        month: '2-digit',
        day: '2-digit',
        weekday: 'short',
      })
      return ['2026-12-12T01:00:00Z', '2026-12-11T15:59:00Z'].map((d) => format.format(new Date(d)))
    })
    await expect(headings).toHaveText(englishLabels)
  })

  test('无效 Timestamp 不阻止渲染，合法值仍写入 datetime', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.addInitScript(() => {
      ;(window as any).__DISABLE_REQUEST_THROTTLE__ = true
    })
    await page.route(
      (url) => url.pathname.startsWith('/api/'),
      (route) => route.fulfill({ json: { Status: 200, Data: { $values: [] } } }),
    )
    const message = (id: string, timestamp: unknown) => ({
      ID: id,
      Timestamp: timestamp,
      TimestampInitial: 0,
      TemplateID: 'missing',
      CategoryID: 1,
      Users: [],
      UserNames: [],
      Fields: { Content: `Notification ${id}` },
      Numbers: {},
    })
    await page.route('**/api/Messages/GetMessages', (route) =>
      route.fulfill({
        json: {
          Status: 200,
          Data: {
            Templates: [],
            Messages: [
              message('null-timestamp', null),
              message('invalid-timestamp', 'not-a-timestamp'),
              // JSON drops the key, so this row arrives without a Timestamp field.
              message('missing-timestamp', undefined),
              message('valid-timestamp', Date.parse('2026-12-11T16:01:00Z')),
            ],
          },
        },
      }),
    )
    await page.goto('/#/n')

    const item = (id: string) =>
      page.locator('.notification_container').filter({ hasText: `Notification ${id}` })
    // A malformed timestamp must not throw during render and hide the other items.
    for (const id of ['null-timestamp', 'invalid-timestamp', 'missing-timestamp']) {
      await expect(item(id)).toBeVisible()
      await expect(item(id).locator('time')).not.toHaveAttribute('datetime')
      await expect(item(id).locator('time')).toHaveText('')
    }
    await expect(item('valid-timestamp').locator('time')).toHaveAttribute(
      'datetime',
      '2026-12-11T16:01:00.000Z',
    )
    // Only the usable row gets a day heading.
    await expect(page.locator('[class*="dateHeading"]')).toHaveCount(1)
  })
})
