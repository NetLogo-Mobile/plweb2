import { test, expect } from './fixtures'
import {
  TEST_USER_ID,
  injectLoginStateWithoutNavigation,
  waitForPageReady,
  assertNoWhiteScreen,
} from './test-helpers'

const message = (id: string, timestamp = 0, content = id) => ({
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
  UserNames: [] as string[],
  Users: [] as string[],
})

const inboxUrl = '**/api/Messages/GetMessages'
const inbox = (...messages: ReturnType<typeof message>[]) => ({
  json: { Status: 200, Message: '', Data: { Messages: messages, Templates: [] } },
})

test.describe('通知中心 (Notifications)', () => {
  test.beforeEach(async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.addInitScript(() => {
      ;(window as any).__DISABLE_REQUEST_THROTTLE__ = true
    })
    // A live backend might reject the injected credentials before the navigation assertions.
    await page.route(inboxUrl, (route) => route.fulfill(inbox()))
    await page.route('**/api/Users/Authenticate', (route) =>
      route.fulfill({
        json: {
          Status: 200,
          Message: '',
          Data: {
            User: { ID: TEST_USER_ID, Nickname: 'TestUser', Avatar: 0 },
            Library: { Blocks: [] },
          },
        },
      }),
    )
  })

  test('通知页面应正常加载', async ({ page }) => {
    await page.goto('/#/n')
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)

    const tabs = page.getByRole('tablist')
    await expect(tabs).toBeVisible({ timeout: 10000 })
  })

  test('通知头像打开的资料卡先显示名字和 ID，未确认关系时不猜测关注动作', async ({ page }) => {
    const id = '640000000000000000000789'
    const notice = { ...message('作者通知'), Users: [id], UserNames: ['通知作者'] }
    let release!: () => void
    const pending = new Promise<void>((resolve) => {
      release = resolve
    })
    await page.route(inboxUrl, (route) => route.fulfill(inbox(notice)))
    await page.route('**/api/Users/GetUser', async (route) => {
      await pending
      await route.fulfill({
        json: {
          Status: 200,
          Data: {
            User: { ID: id, Nickname: '通知作者', Avatar: 0, Signature: '新签名' },
            Relation: 1,
          },
        },
      })
    })
    await page.goto('/#/n')
    await expect(page.getByText('作者通知')).toBeVisible()
    await expect(page.locator('.n-message').getByText('加载中...')).toHaveCount(0, { timeout: 10000 })
    const lookup = page.waitForRequest('**/api/Users/GetUser')
    await page
      .locator('.notification_container')
      .filter({ hasText: '作者通知' })
      .locator('.img')
      .click()
    expect((await lookup).postDataJSON()).toEqual({ ID: id })
    const card = page.getByRole('dialog', { name: '通知作者' })
    await expect(card).toContainText(id)
    await expect(card.getByText('加载中...')).toBeDisabled()
    await expect(page.locator('.n-message').getByText('加载中...')).toHaveCount(0)
    release()
    await expect(card.getByRole('button', { name: '取消关注用户' })).toBeEnabled()
    await expect(card).toContainText('新签名')
  })

  test('缓存首屏先显示，源响应到达后替换', async ({ page }) => {
    let releaseFreshResponse!: () => void
    const freshGate = new Promise<void>((resolve) => {
      releaseFreshResponse = resolve
    })
    let categoryZeroRequests = 0

    await page.route(inboxUrl, async (route) => {
      categoryZeroRequests++
      if (categoryZeroRequests === 2) await freshGate
      const content = categoryZeroRequests === 1 ? 'Cached notice' : 'Fresh notice'
      await route.fulfill(inbox(message(content)))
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

  test('首次打开、空列表切回、再次点击全部均请求带模板的首屏', async ({ page }) => {
    const requests: number[] = []
    await page.route(inboxUrl, async (route) => {
      const body = route.request().postDataJSON()
      expect(body).toMatchObject({ Skip: 0, Take: 20, NoTemplates: false })
      requests.push(body.CategoryID)
      const result = requests.length === 1 ? inbox() : inbox(message(`notice-${requests.length}`))
      await route.fulfill(result)
    })
    await page.goto('/#/n')
    await waitForPageReady(page)
    const all = page.getByRole('tab', { name: '全部' })
    await expect(all).toHaveAttribute('aria-selected', 'true')
    expect(requests).toEqual([0])
    await page.getByRole('tab', { name: '系统消息' }).click()
    await expect(page.getByText('notice-2')).toBeVisible()
    await all.click()
    await expect(page.getByText('notice-3')).toBeVisible()
    await all.click()
    await expect(page.getByText('notice-4')).toBeVisible()
    await expect(page.getByText('notice-3')).toHaveCount(0)
    await page.locator('footer nav a').first().click()
    await expect(page).toHaveURL(/#\/$/)
    await page.goBack()
    await expect(page.getByText('notice-5')).toBeVisible()
    expect(requests).toEqual([0, 1, 0, 0, 0])
  })

  test('会话失效清空所有常驻分类，重新登录加载新账号通知', async ({ page }) => {
    await page.route(inboxUrl, async (route) => {
      const accountB = route.request().headers()['x-api-token'] === 'mock-token-b'
      const { CategoryID } = route.request().postDataJSON()
      if (!accountB && CategoryID === 1) {
        await route.fulfill({ json: { Status: 403, Message: 'Login.Expired', Data: null } })
        return
      }
      await route.fulfill(inbox(message(`${accountB ? 'B' : 'A'}-private-${CategoryID}`)))
    })
    await page.route('**/api/Users/Authenticate', (route) =>
      route.fulfill({
        json: {
          Status: 200,
          Token: 'mock-token-b',
          AuthCode: 'mock-code',
          Data: { User: { ID: 'b'.repeat(24), Nickname: 'OtherAccount', Avatar: 0 } },
        },
      }),
    )
    await page.goto('/#/n')
    await expect(page.getByText('A-private-0')).toBeVisible()
    await page.getByRole('tab', { name: '作品' }).click()
    await expect(page.getByText('A-private-4')).toBeVisible()
    await page.getByRole('tab', { name: '系统消息' }).click()
    const login = page.getByTestId('login-dialog')
    await expect(login).toBeVisible()
    await expect(page.locator('.notification_container')).toHaveCount(0)
    await expect(page.locator('#api-error-dialog-title')).toHaveCount(0)
    await login.locator('input[name="username"]').fill('test@example.test')
    await login.locator('input[name="password"]').fill('mock-password')
    await login.getByTestId('login-submit').click()
    await expect(page.getByText('B-private-0')).toBeVisible()
    await page.getByRole('tab', { name: '作品' }).click()
    await expect(page.getByText('B-private-4')).toBeVisible()
    await expect(page.getByText(/A-private/)).toHaveCount(0)
  })

  test('跨页签切换账号后，迟到响应不污染新账号内容和离线缓存', async ({ page }) => {
    let releaseOld!: () => void
    const oldGate = new Promise<void>((resolve) => {
      releaseOld = resolve
    })
    await page.route(inboxUrl, async (route) => {
      const isNew = route.request().headers()['x-api-token'] === 'new-token'
      if (!isNew) await oldGate
      await route.fulfill(inbox(message(isNew ? 'new-account' : 'old-account')))
    })
    const pending = page.waitForRequest(inboxUrl, { timeout: 25000 })
    await Promise.all([page.goto('/#/n'), pending])
    await page.evaluate(async () => {
      const session = '/src/services/session.ts'
      const { saveSession } = await import(/* @vite-ignore */ session)
      saveSession('new-token', 'code', { ID: 'c'.repeat(24), Nickname: 'New' })
      window.dispatchEvent(new StorageEvent('storage', { key: 'userAuthInfo' }))
    })
    await expect(page.getByText('new-account')).toBeVisible()
    releaseOld()
    await waitForPageReady(page)
    await expect(page.getByText('old-account')).toHaveCount(0)
    const cached = await page.evaluate(async () => {
      const cache = '/src/services/api/cache.ts'
      const { readOfflineCache } = await import(/* @vite-ignore */ cache)
      return readOfflineCache('/Messages/GetMessages', {
        CategoryID: 0,
        Skip: 0,
        Take: 20,
        NoTemplates: false,
      })
    })
    expect(cached.Data.Messages[0].ID).toBe('new-account')
  })

  test('回切只刷新首屏，衔接已加载的分页并保留滚动位置', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 660 })
    const offsets: number[] = []
    await page.route(inboxUrl, async (route) => {
      const { CategoryID, Skip, NoTemplates } = route.request().postDataJSON()
      if (CategoryID) return route.fulfill(inbox(message('other-category')))
      expect(NoTemplates).toBe(Skip > 0)
      offsets.push(Skip)
      const start = offsets.length > 2 ? Skip - 1 : Skip
      const pageSize = Skip === 0 ? 20 : 5
      const pageItems = Array.from({ length: pageSize }, (_, i) => message(`item-${start + i}`))
      await route.fulfill(inbox(...pageItems))
    })
    await page.goto('/#/n')
    await expect(page.getByText('item-19', { exact: true })).toBeVisible()
    const scroll = page.getByRole('tabpanel').locator('.scroll-container')
    await scroll.evaluate((el) => el.lastElementChild?.scrollIntoView({ block: 'center' }))
    await expect(page.getByText('item-24', { exact: true })).toBeVisible()
    const before = await scroll.evaluate((el) => {
      el.scrollTop = 280
      return el.scrollTop
    })
    await page.getByRole('tab', { name: '系统消息' }).click()
    await expect(page.getByText('other-category')).toBeVisible()
    await page.getByRole('tab', { name: '全部' }).click()
    await expect(page.getByText('item--1', { exact: true })).toBeVisible()
    await expect(scroll.locator('.notification_container')).toHaveCount(26)
    await expect(page.getByText('item-24', { exact: true })).toBeVisible()
    // Browsers may anchor the old viewport by adding the height of the prepended row.
    const after = await scroll.evaluate((el) => el.scrollTop)
    const insertedHeight = await scroll.evaluate((el) => el.firstElementChild!.clientHeight)
    expect(before).toBeGreaterThan(0)
    expect(after).toBeGreaterThanOrEqual(before)
    expect(after).toBeLessThanOrEqual(before + insertedHeight + 1)
    expect(offsets).toEqual([0, 20, 0])
  })

  test('窄桌面可用普通纵向滚轮左右移动通知分类', async ({ page }) => {
    await page.setViewportSize({ width: 420, height: 800 })
    await page.goto('/#/n')
    await expect(page.getByRole('tabpanel').getByRole('status')).toHaveText('没有更多了')
    const row = page.getByRole('tablist')
    await row.hover()
    await page.mouse.wheel(0, 240)
    await expect.poll(() => row.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0)
    await page.mouse.wheel(0, -240)
    await expect.poll(() => row.evaluate((el) => el.scrollLeft)).toBe(0)
  })

  test('切换通知分类标签不白屏', async ({ page }) => {
    await page.goto('/#/n')
    await waitForPageReady(page)

    const tabLabels = ['系统消息', '回复和评论', '关注和粉丝', '作品', '管理通知']

    for (const label of tabLabels) {
      const tab = page.getByRole('tab', { name: label })
      await expect(tab).toBeVisible({ timeout: 5000 })
      await tab.click()

      await assertNoWhiteScreen(page)
      await expect(tab).toHaveAttribute('aria-selected', 'true')
    }
  })

  test('通知列表按日期插入日期分隔条', async ({ page }) => {
    const base = new Date(2026, 11, 26, 12).getTime()
    const oneDay = 24 * 60 * 60 * 1000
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
    await expect(page.locator('.fullScreen, .logout')).toHaveCount(0)
    for (const viewport of [
      { width: 960, height: 540 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport)
      const bar = await separator.boundingBox()
      expect(bar?.x).toBe(0)
      expect(bar?.height).toBeCloseTo(31, 0)
      await expect(separator).toHaveCSS('font-size', '14px')
      const avatar = page.locator('.notification_container .img').first()
      expect((await avatar.boundingBox())!.x).toBeCloseTo(7, 0)
      const header = await page.locator('header').boundingBox()
      const title = await page.getByRole('heading', { level: 1 }).boundingBox()
      expect(title!.y - header!.y).toBeCloseTo(7, 0)
      expect(header!.height - title!.height).toBeCloseTo(14, 0)
      expect(title!.height).toBeLessThan(32)
      const scroll = await page.getByRole('tabpanel').locator('.scroll-container').boundingBox()
      expect(scroll!.y + scroll!.height).toBeCloseTo(
        (await page.locator('footer').boundingBox())!.y,
        0,
      )
    }
  })

  test('从底部导航进入通知页', async ({ page }) => {
    await page.goto('/')
    await waitForPageReady(page)

    const notifLink = page.locator('footer nav a').last()
    await expect(notifLink).toBeVisible()
    await notifLink.click()
    await expect(page).toHaveURL(/#\/n$/)

    await assertNoWhiteScreen(page)
  })

  test('通知页返回首页导航正常', async ({ page }) => {
    await page.goto('/#/n')
    await waitForPageReady(page)

    const homeLink = page.locator('footer nav a').first()
    await homeLink.click()
    await expect(page).toHaveURL(/#\/$/)

    await assertNoWhiteScreen(page)
  })
})
