import type { Page } from '@playwright/test'
import { test, expect } from './fixtures'
import {
  injectLoginStateWithoutNavigation,
  waitForPageReady,
  assertNoWhiteScreen,
  TEST_USER_ID,
} from './test-helpers'

async function openSearch(page: Page) {
  await page.getByTestId('friends-filter').click()
  await page.getByRole('button', { name: '搜索好友' }).click()
  return page.getByPlaceholder('请输入好友昵称')
}

function relation(Nickname: string) {
  return { Relation: 3, User: { ID: Nickname, Nickname, Avatar: 0, Signature: '签名' } }
}

test.describe('好友/社交页 (Friends)', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    // Keep these UI-only tests independent of real region-specific account gates.
    await page.route(
      (url) => url.pathname.startsWith('/api/'),
      async (route) => {
        const response = route.request().url().includes('/Users/Authenticate')
          ? {
              Status: 200,
              Message: '',
              Token: 'mock-session-token',
              AuthCode: 'mock-auth-code',
              Data: {
                User: {
                  ID: TEST_USER_ID,
                  Nickname: 'TestUser',
                  Avatar: 1,
                  Gold: 0,
                  Diamond: 0,
                  Level: 1,
                },
                Library: { Blocks: [] },
                ContentTags: [],
              },
            }
          : { Status: 200, Message: '', Data: null }
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(response),
        })
      },
    )
    await page.route('**/api/Users/GetRelations', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ Status: 200, Message: '', Data: { $values: [] } }),
      })
    })
    if (testInfo.title !== '匿名访客登录后应加载好友关系') {
      await injectLoginStateWithoutNavigation(page)
    }
  })

  test('匿名访客登录后应加载好友关系', async ({ page }) => {
    await page.route('**/api/Users/Authenticate', async (route) => {
      const body = (route.request().postDataJSON() || {}) as { Login?: string | null }
      const authenticated = Boolean(body.Login)
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(
          authenticated
            ? {
                Status: 200,
                Message: '',
                Token: 'mock-session-token',
                AuthCode: 'mock-auth-code',
                Data: {
                  User: {
                    ID: TEST_USER_ID,
                    Nickname: 'TestUser',
                    Avatar: 1,
                    Verification: 'user',
                    Gold: 0,
                    Diamond: 0,
                    Level: 1,
                  },
                  Library: { Blocks: [] },
                  ContentTags: [],
                },
              }
            : {
                Status: 200,
                Message: '',
                Token: null,
                AuthCode: 'mock-guest-auth-code',
                Data: {
                  User: { ID: 'guest-user', Nickname: null, Avatar: 0, IsBinded: false },
                  Library: { Blocks: [] },
                  ContentTags: [],
                },
              },
        ),
      })
    })
    const relationUserIds: string[] = []
    await page.route('**/api/Users/GetRelations', async (route) => {
      const body = (route.request().postDataJSON() || {}) as { UserID?: string }
      relationUserIds.push(body.UserID || '')
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ Status: 200, Message: '', Data: { $values: [] } }),
      })
    })

    await page.goto('/#/f')
    await waitForPageReady(page)
    const requiredLogin = page.getByRole('dialog')
    await expect(requiredLogin).toBeVisible()
    await requiredLogin.getByRole('button').last().click()
    await expect(page).toHaveURL(/#\/$/)

    await page.locator('.user').click()
    const loginDialog = page.getByTestId('login-dialog')
    await expect(loginDialog).toBeVisible()
    await loginDialog.locator('input[name="username"]').fill('guest@example.test')
    await loginDialog.locator('input[name="password"]').fill('mock-password')
    await loginDialog.getByTestId('login-submit').click()

    await expect.poll(() => relationUserIds).toContain(TEST_USER_ID)
  })

  test('好友页应正常加载', async ({ page }) => {
    await page.goto('/#/f')
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)

    const filter = page.getByTestId('friends-filter')
    await expect(filter).toBeVisible({ timeout: 10000 })
    await expect(page.locator('.fullScreen, .logout')).toHaveCount(0)
    await filter.click()
    await filter.dispatchEvent('click')
    await expect(page.getByRole('dialog')).toHaveCount(1)
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })

  test('右侧按钮直接回关，立即更新互关图标，失败时回滚', async ({ page }) => {
    const row = { ...relation('小猫'), Relation: 2 }
    const actions: unknown[] = []
    let release!: () => void
    const pending = new Promise<void>((resolve) => {
      release = resolve
    })
    await page.route('**/api/Users/GetRelations', (route) =>
      route.fulfill({ json: { Status: 200, Data: { $values: [row] } } }),
    )
    await page.route('**/api/Users/Follow', async (route) => {
      actions.push(route.request().postDataJSON())
      await pending
      await route.fulfill({
        json:
          actions.length === 2
            ? { Status: 500, Message: 'Server.Exception', Data: null }
            : { Status: 200, Data: true },
      })
    })
    await page.goto('/#/f')
    const list = page.getByTestId('friends-list-following')
    const button = list.getByRole('button', { name: /关注用户 小猫/ })
    const icon = button.locator('img')
    await expect(icon).toHaveAttribute('src', /Status-Followed\.png/)
    await expect(page.locator('.n-message').getByText('加载中...')).toHaveCount(0, {
      timeout: 10000,
    })
    await button.click()
    await expect(icon).toHaveAttribute('src', /Status-Friend\.png/)
    await expect(button).toBeDisabled()
    await button.dispatchEvent('click')
    await expect.poll(() => actions).toEqual([{ TargetID: '小猫', Action: 1 }])
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect(page.locator('.n-message').getByText('加载中...')).toHaveCount(0)
    release()
    await expect(button).toBeEnabled()
    await button.click()
    await expect(button).toBeEnabled()
    await expect(icon).toHaveAttribute('src', /Status-Friend\.png/)
    await button.click()
    await expect(icon).toHaveAttribute('src', /Status-Followed\.png/)
    await expect(button).toBeEnabled()
    expect(actions).toEqual([
      { TargetID: '小猫', Action: 1 },
      { TargetID: '小猫', Action: 0 },
      { TargetID: '小猫', Action: 0 },
    ])
  })

  test('关系查询失败可在原位重试，不猜测关注动作', async ({ page }) => {
    const { User } = relation('小鱼')
    let attempts = 0
    const actions: unknown[] = []
    await page.route('**/api/Users/GetRelations', (route) =>
      route.fulfill({ json: { Status: 200, Data: { $values: [{ User }] } } }),
    )
    await page.route('**/api/Users/GetUser', (route) =>
      route.fulfill({
        json:
          ++attempts === 1
            ? { Status: 500, Message: 'Server.Exception', Data: null }
            : { Status: 200, Data: { User, Relation: 1 } },
      }),
    )
    await page.route('**/api/Users/Follow', (route) => {
      actions.push(route.request().postDataJSON())
      return route.fulfill({ json: { Status: 200, Data: true } })
    })
    await page.goto('/#/f')
    const list = page.getByTestId('friends-list-following')
    await list.getByRole('button', { name: '重试 小鱼' }).click()
    await expect(list.getByRole('button', { name: '取消关注用户 小鱼' })).toBeEnabled()
    expect(attempts).toBe(2)
    expect(actions).toEqual([])
  })

  test('资料卡立即展示已知字段并允许复制 ID 和关注，慢响应不覆盖新关系', async ({ page }) => {
    const user = { ...relation('小鹿').User, ID: '640000000000000000000123', Fragment: 5 }
    const row = { User: user, Relation: 0, Statistic: { FollowingCount: 0, FollowerCount: 17 } }
    let release!: () => void
    const pending = new Promise<void>((resolve) => {
      release = resolve
    })
    await page.route('**/api/Users/GetRelations', (route) =>
      route.fulfill({ json: { Status: 200, Data: { $values: [row] } } }),
    )
    await page.route('**/api/Users/GetUser', async (route) => {
      await pending
      await route.fulfill({
        json: { Status: 200, Data: { ...row, User: { ...user, Signature: '更新的签名' } } },
      })
    })
    await page.goto('/#/f')
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async (text: string) => {
            document.documentElement.dataset.copied = text
          },
        },
      })
    })
    const list = page.getByTestId('friends-list-following')
    const icon = list.getByRole('button', { name: /关注用户 小鹿/ }).locator('img')
    await expect(icon).toHaveAttribute('src', /Status-None\.png/)
    const lookup = page.waitForRequest('**/api/Users/GetUser')
    await list.getByText('小鹿').click()
    await lookup
    const card = page.getByRole('dialog', { name: '小鹿' })
    await expect(card).toContainText('签名')
    await expect(card).toContainText('关注0')
    await expect(card).toContainText('粉丝17')
    await expect(card).toContainText(user.ID)
    await expect(card).not.toContainText('加载中')
    await card.getByText('小鹿', { exact: true }).click()
    await expect(page.locator('html')).toHaveAttribute('data-copied', user.ID)
    const follow = page.waitForRequest('**/api/Users/Follow')
    await card.getByRole('button', { name: '关注用户', exact: true }).click()
    expect((await follow).postDataJSON()).toEqual({ TargetID: user.ID, Action: 1 })
    const unfollow = card.getByRole('button', { name: '取消关注用户' })
    await expect(unfollow).toBeEnabled()
    await expect(icon).toHaveAttribute('src', /Status-Following\.png/)
    release()
    await expect(card).toContainText('更新的签名')
    await expect(unfollow).toBeEnabled()
    await expect(icon).toHaveAttribute('src', /Status-Following\.png/)

    // The delayed response cached Relation=0. A failed refresh must not restore it.
    await page.mouse.click(4, 4)
    await expect(card).toHaveCount(0)
    await page.route('**/api/Users/GetUser', (route) => route.fulfill({ body: 'invalid JSON' }))
    const refresh = page.waitForResponse('**/api/Users/GetUser')
    await list.getByText('小鹿').click()
    await refresh
    await page.waitForLoadState('networkidle')
    await expect(unfollow).toBeEnabled()
    await expect(icon).toHaveAttribute('src', /Status-Following\.png/)
    await unfollow.click()
    await expect(card.getByRole('button', { name: '关注用户', exact: true })).toBeEnabled()
    await expect(icon).toHaveAttribute('src', /Status-None\.png/)
  })

  test('通过右上角筛选按钮切换好友分类不白屏', async ({ page }) => {
    await page.goto('/#/f')
    await waitForPageReady(page)

    const options = [
      { label: '我的粉丝', key: 'follower' },
      { label: '我的黑名单', key: 'blocklist' },
      { label: '编辑和管理员', key: 'editors' },
      { label: '志愿者', key: 'volunteers' },
      { label: '荣休编辑', key: 'retired' },
      { label: '小黑屋', key: 'baned' },
    ]
    const filter = page.getByTestId('friends-filter')

    for (const { label, key } of options) {
      await expect(filter).toBeVisible()
      await filter.click()

      const dialog = page.getByRole('dialog', { name: new RegExp(label) })
      await expect(dialog).toBeVisible()
      await expect(dialog.getByRole('button')).toHaveText([
        '我的关注',
        ...options.map((option) => option.label),
      ])
      await dialog.getByRole('button', { name: label }).click()

      await assertNoWhiteScreen(page)
      await expect(page.getByTestId(`friends-list-${key}`)).toBeVisible()
      await expect(filter).toContainText(label)
    }
  })

  test('横屏在页头右侧提交和清除搜索，竖屏保留菜单入口和已提交的昵称', async ({ page }) => {
    const queries: string[] = []
    await page.route('**/api/Users/GetRelations', async (route) => {
      const { Query } = route.request().postDataJSON()
      queries.push(Query)
      const rows = [relation(Query || '默认好友')]
      await route.fulfill({ json: { Status: 200, Message: '', Data: { $values: rows } } })
    })
    await page.setViewportSize({ width: 568, height: 320 })
    await page.goto('/#/f')
    await expect(page.getByText('默认好友')).toBeVisible()
    const filter = page.getByTestId('friends-filter')
    const input = page.locator('header').getByRole('searchbox', { name: '搜索好友' })
    await expect(input).toBeVisible()
    const button = await filter.boundingBox()
    const inputBox = await input.boundingBox()
    expect(inputBox!.x + inputBox!.width).toBeLessThan(button!.x)
    await input.fill('  小猫  ')
    await input.press('Enter')
    await expect(page.getByText('小猫', { exact: true })).toBeVisible()
    await expect(input).toHaveValue('小猫')
    await filter.click()
    await expect(page.getByRole('dialog').getByRole('button', { name: '搜索好友' })).toHaveCount(0)
    await page.setViewportSize({ width: 768, height: 1024 })
    await expect(input).toHaveCount(0)
    await expect(page.getByRole('dialog')).toHaveCount(0)
    const dialogInput = await openSearch(page)
    await expect(dialogInput).toHaveValue('小猫')
    await dialogInput.fill('小狗')
    await dialogInput.press('Enter')
    await expect(page.getByText('小狗', { exact: true })).toBeVisible()
    await page.setViewportSize({ width: 1024, height: 768 })
    await expect(input).toHaveValue('小狗')
    await input.fill('')
    await expect(page.getByText('默认好友')).toBeVisible()
    expect(queries).toEqual(['', '小猫', '小狗', ''])
  })

  test('窄屏双列，黑名单内按昵称搜索并从正确位置继续加载', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 520 })
    const requests: { DisplayType: number; Query: string; Skip: number; Take: number }[] = []
    await page.route('**/api/Users/GetRelations', async (route) => {
      const body = route.request().postDataJSON()
      requests.push(body)
      const names = body.Query
        ? Array.from({ length: 25 }, (_, i) => `小猫${i}`)
        : ['甲', '乙', '丙']
      const rows = names.slice(body.Skip, body.Skip + body.Take).map(relation)
      await route.fulfill({ json: { Status: 200, Message: '', Data: { $values: rows } } })
    })
    await page.goto('/#/f')
    await expect(page.getByText('甲', { exact: true })).toBeVisible()
    const [a, b, c] = await Promise.all(
      ['甲', '乙', '丙'].map((name) => page.getByText(name, { exact: true }).boundingBox()),
    )
    expect(a?.y).toBe(b?.y)
    expect(c!.y).toBeGreaterThan(a!.y)
    const filter = page.getByTestId('friends-filter')
    await expect(filter).toHaveText('我的关注')
    await filter.click()
    await page.getByRole('button', { name: '我的黑名单' }).click()
    const list = page.getByTestId('friends-list-blocklist')
    await expect(list).toContainText('甲')
    const input = await openSearch(page)
    await expect(input).toBeFocused()
    await input.fill('取消查询')
    await page.getByRole('button', { name: '取消', exact: true }).click()
    await expect(filter).toBeFocused()
    await openSearch(page)
    await expect(input).toHaveValue('')
    await input.fill('  小猫  ')
    await input.press('Enter')
    await expect(list).toContainText('小猫23')
    await list.locator('.scroll-container').evaluate((el) => {
      el.scrollTop = el.scrollHeight
    })
    await expect(list).toContainText('小猫24')
    await expect(list).toContainText('没有更多了')
    expect(
      requests.map(({ DisplayType, Query, Skip, Take }) => [DisplayType, Query, Skip, Take]),
    ).toEqual([
      [1, '', 0, 24],
      [-1, '', 0, 24],
      [-1, '小猫', 0, 24],
      [-1, '小猫', 24, 24],
    ])
    await openSearch(page)
    await expect(input).toHaveValue('小猫')
    await input.fill('   ')
    await page.getByRole('button', { name: '确定' }).click()
    await expect(list).toContainText('甲')
    expect(requests[requests.length - 1]).toMatchObject({ DisplayType: -1, Query: '', Skip: 0 })
  })

  test('分类切换忽略旧搜索，退出账号清空结果和未提交的昵称', async ({ page }) => {
    let release!: () => void
    const pending = new Promise<void>((resolve) => {
      release = resolve
    })
    await page.route('**/api/Users/GetRelations', async (route) => {
      const { Query, DisplayType } = route.request().postDataJSON()
      if (Query === '旧昵称') await pending
      const rows = [relation(Query || (DisplayType === 2 ? '封禁账号' : '默认关注'))]
      await route.fulfill({ json: { Status: 200, Message: '', Data: { $values: rows } } })
    })
    await page.goto('/#/f')
    await expect(page.getByText('默认关注')).toBeVisible()
    const input = page.getByRole('searchbox', { name: '搜索好友' })
    await input.fill('旧昵称')
    const stale = page.waitForRequest(
      (request) =>
        request.url().endsWith('/GetRelations') && request.postDataJSON().Query === '旧昵称',
    )
    await input.press('Enter')
    await stale
    await page.getByTestId('friends-filter').click()
    await page.getByRole('button', { name: '小黑屋' }).click()
    await expect(page.getByText('封禁账号')).toBeVisible()
    const finished = page.waitForResponse(
      (response) =>
        response.url().endsWith('/GetRelations') &&
        response.request().postDataJSON().Query === '旧昵称',
    )
    release()
    await finished
    await expect(input).toHaveValue('')
    await input.fill('新昵称')
    await page.getByRole('button', { name: '搜索好友' }).click()
    await expect(page.getByText('新昵称')).toBeVisible()
    await expect(page.getByText('旧昵称')).toHaveCount(0)
    await input.fill('私密草稿')
    await page.evaluate(() => {
      localStorage.removeItem('userAuthInfo')
      window.dispatchEvent(new StorageEvent('storage', { key: 'userAuthInfo' }))
    })
    await expect(input).toHaveCount(0)
    await expect(page.getByText('新昵称')).toHaveCount(0)
    await expect(page.getByTestId('login-dialog')).toBeVisible()
  })

  test('旧搜索返回登录失效时不向新账号或游客重发', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.addInitScript(() => {
      Object.assign(window, { __DISABLE_REQUEST_THROTTLE__: true })
    })
    const queries: string[] = []
    await page.route('**/api/Users/GetRelations', async (route) => {
      const { UserID, Query } = route.request().postDataJSON()
      if (!Query) {
        const rows = [relation(UserID === TEST_USER_ID ? '原账号列表' : '新账号列表')]
        return route.fulfill({ json: { Status: 200, Message: '', Data: { $values: rows } } })
      }
      queries.push(Query)
      if (queries.length === 1) {
        // Replace A while its search is in flight, before its 403 reaches recovery.
        await page.evaluate(async () => {
          const session = '/src/services/session.ts'
          const { saveSession } = await import(/* @vite-ignore */ session)
          saveSession('new-token', 'code', { ID: 'b'.repeat(24), Nickname: 'New' })
          window.dispatchEvent(new StorageEvent('storage', { key: 'userAuthInfo' }))
        })
      }
      await route.fulfill({ json: { Status: 403, Message: 'Login.Expired', Data: null } })
    })
    await page.goto('/#/f')
    await expect(page.getByText('原账号列表')).toBeVisible()
    const input = await openSearch(page)
    await input.fill('原账号查询')
    await input.press('Enter')
    await expect(page.getByText('新账号列表')).toBeVisible()
    await page.waitForLoadState('networkidle')
    expect(queries).toEqual(['原账号查询'])
    await openSearch(page)
    await expect(input).toHaveValue('')
    await input.fill('新账号查询')
    await input.press('Enter')
    await expect(page.getByTestId('login-dialog')).toBeVisible()
    await page.waitForLoadState('networkidle')
    expect(queries).toEqual(['原账号查询', '新账号查询'])
    await expect(page.locator('#api-error-dialog-title')).toHaveCount(0)
  })

  test('搜索失败可原条件重试，空结果及 Esc 取消不保留上次结果', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    let attempts = 0
    await page.route('**/api/Users/GetRelations', async (route) => {
      const { Query, Skip } = route.request().postDataJSON()
      const fail = Query === '不存在' && Skip === 0 && ++attempts === 1
      await route.fulfill({
        json: fail
          ? { Status: 500, Message: 'Server.Exception', Data: null }
          : { Status: 200, Message: '', Data: { $values: Query ? [] : [relation('原列表')] } },
      })
    })
    await page.goto('/#/f')
    await expect(page.getByText('原列表')).toBeVisible()
    const input = await openSearch(page)
    await input.fill('不存在')
    await input.press('Enter')
    await page.getByRole('dialog').getByRole('button', { name: '重试' }).click()
    await expect(page.getByText('没有找到匹配的好友')).toBeVisible()
    await expect(page.getByText('原列表')).toHaveCount(0)
    await openSearch(page)
    await input.press('Escape')
    await expect(input).toHaveCount(0)
    expect(attempts).toBe(2)
  })

  test('从底部导航进入好友页', async ({ page }) => {
    await page.goto('/')
    await waitForPageReady(page)

    const friendLink = page.locator('footer nav a').nth(2)
    await friendLink.click()
    await page.waitForTimeout(2000)

    const url = page.url()
    expect(url).toContain('/f')

    await assertNoWhiteScreen(page)
  })
})
