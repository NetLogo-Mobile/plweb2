import { test, expect } from './fixtures'
import type { Page } from '@playwright/test'
import {
  injectLoginStateWithoutNavigation,
  waitForPageReady,
  assertNoWhiteScreen,
  TEST_USER_ID,
} from './test-helpers'

async function mockProfileUi(page: Page) {
  await page.route(
    (url) => url.pathname.startsWith('/api/'),
    async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ Status: 200, Message: '', Data: null }),
      })
    },
  )
  await page.route('**/api/Contents/GetProfile', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ Status: 200, Message: '', Data: { Experiments: {} } }),
    })
  })
  await page.route('**/api/Messages/GetComments', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ Status: 200, Message: '', Data: { Comments: [] } }),
    })
  })
  await page.route('**/api/Users/GetUser', async (route) => {
    const body = (route.request().postDataJSON() || {}) as { ID?: string }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        Status: 200,
        Message: '',
        Data: {
          User: {
            ID: body.ID || TEST_USER_ID,
            Nickname: 'TestUser',
            Avatar: 1,
            AvatarRegion: 0,
            Verification: 'user',
            Signature: '',
            Decoration: 0,
            Gold: 0,
            Diamond: 0,
            Fragment: 0,
            Level: 1,
            Experience: 0,
            Prestige: 0,
            Subscription: 0,
            SubscriptionUntil: '',
            IsBinded: true,
            Regions: [],
            Socials: {},
          },
          Statistic: {
            Cover: { ID: '', Category: '', Subject: '', Image: 1 },
            CommentCount: 0,
            ExperimentCount: 0,
            FollowerCount: 17,
            FollowingCount: 23,
          },
        },
      }),
    })
  })
  await page.route('**/api/Users/Authenticate', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        Status: 200,
        Message: '',
        Token: 'mock-profile-token',
        AuthCode: 'mock-profile-auth-code',
        Data: { User: { ID: TEST_USER_ID, Nickname: 'TestUser', Avatar: 1, Verification: 'user' } },
      }),
    })
  })
}

test.describe('用户资料页 (Profile)', () => {
  test.beforeEach(async ({ page }) => {
    await mockProfileUi(page)
  })

  test('资料页应显示昵称、粉丝、关注和作品标签', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.goto(`/#/u/${TEST_USER_ID}`)
    const info = page.locator('.userInfo')
    const nickname = info.locator('.user-name-row div').first()
    await expect(nickname).toHaveText('TestUser', { timeout: 10000 })
    await expect(nickname).toBeVisible()
    await expect(info.getByText('粉丝 17', { exact: true })).toBeVisible()
    await expect(info.getByText('关注 23', { exact: true })).toBeVisible()
    await expect(page.locator('.n-tabs-tab').getByText('作品', { exact: true })).toBeVisible()
    await assertNoWhiteScreen(page)
  })

  test('其他用户的主页不提供账户入口', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.goto('/#/u/123456789012345678901234')
    await expect(page.locator('.user-name-row')).toContainText('TestUser')
    await expect(page.getByRole('button', { name: /基本信息|安全中心/ })).toHaveCount(0)
  })

  test('本人可修改用户名和签名，安全操作不可用', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await injectLoginStateWithoutNavigation(page)
    await page.goto(`/#/u/${TEST_USER_ID}`)
    const button = (name: string) => page.getByRole('button', { name, exact: true })
    await button('基本信息').click()
    await expect(button('更换头像')).toBeVisible()
    await button('用户名').click()
    await expect(page.locator('dialog input')).toHaveValue('TestUser')
    await button('取消').click()
    await button('用户名').click()
    await page.getByRole('textbox').fill('NewName')
    const rename = page.waitForRequest('**/Users/Rename')
    await button('确定').click()
    expect((await rename).postDataJSON()).toMatchObject({ UserID: TEST_USER_ID, Target: 'NewName' })
    await expect(page.locator('.user-name-row')).toContainText('NewName')
    await page.getByRole('button', { name: /个性签名/ }).click()
    const editor = page.getByRole('textbox', { name: '个性签名' })
    await expect(editor).toBeFocused()
    await editor.pressSequentially('我的新签名')
    await expect(editor).toHaveValue('我的新签名')
    const signature = page.waitForRequest('**/Users/ModifyInformation')
    await button('保存').click()
    expect((await signature).postDataJSON()).toMatchObject({
      Field: 'Signature',
      Target: '我的新签名',
    })
    await expect(page.getByText('我的新签名')).toBeVisible()
    await button('关闭').click()
    await button('安全中心').click()
    await expect(page.getByRole('button', { name: /登录密码.*暂不可用/ })).toBeDisabled()
    await expect(page.getByRole('button', { name: /绑定邮箱.*暂不可用/ })).toBeDisabled()
  })

  test('切换账号后关闭个人面板，不用新账号重试旧签名', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.goto(`/#/u/${TEST_USER_ID}`)
    let requests = 0
    await page.route('**/api/Users/ModifyInformation', async (route) => {
      requests++
      await page.evaluate(() => {
        const ID = '123456789012345678901234'
        const time = Date.now()
        localStorage.setItem(
          'userAuthInfo',
          JSON.stringify({ time, value: { token: 'new-token', userId: ID } }),
        )
        localStorage.setItem('userInfo', JSON.stringify({ time, value: { ID, Nickname: 'Other' } }))
        window.dispatchEvent(new StorageEvent('storage', { key: 'userInfo' }))
      })
      await route.fulfill({ json: { Status: 403, Message: 'Login.Expired', Data: null } })
    })
    await page.getByRole('button', { name: '基本信息' }).click()
    await page.getByRole('button', { name: /个性签名/ }).click()
    const editor = page.getByRole('textbox', { name: '个性签名' })
    await expect(editor).toBeFocused()
    await editor.fill('old signature')
    await expect(editor).toHaveValue('old signature')
    const response = page.waitForResponse('**/Users/ModifyInformation')
    await page.getByRole('button', { name: '保存' }).click()
    await response
    await expect(page.getByRole('button', { name: /基本信息|安全中心/ })).toHaveCount(0)
    await expect(page.locator('textarea')).toHaveCount(0)
    expect(requests).toBe(1)
  })

  test('跨标签切换账号后关闭旧资料卡，按新账号刷新个人页关系', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    const User = { ID: '640000000000000000000456', Nickname: '目标用户', Avatar: 0 }
    await page.route('**/api/Users/GetRelations', (route) => {
      const Relation = route.request().headers()['x-api-token'] === 'new-token' ? 0 : 3
      return route.fulfill({ json: { Status: 200, Data: { $values: [{ User, Relation }] } } })
    })
    await page.goto('/#/u/640000000000000000000123')
    await page.locator('.userInfo button').filter({ hasText: '17' }).click()
    await expect(page.getByRole('button', { name: '取消关注用户 目标用户' })).toBeVisible()
    await page.getByText('目标用户', { exact: true }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.evaluate(async () => {
      const session = '/src/services/session.ts'
      const { saveSession } = await import(/* @vite-ignore */ session)
      saveSession('new-token', 'code', { ID: 'b'.repeat(24), Nickname: 'New' })
      window.dispatchEvent(new StorageEvent('storage', { key: 'userAuthInfo' }))
    })
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect(page.getByRole('button', { name: '关注用户 目标用户', exact: true })).toBeEnabled()
  })

  for (const id of [TEST_USER_ID, '640000000000000000000123']) {
    test(`个人页 ${id} 默认粉丝标签可通过顶部计数切换关注与粉丝`, async ({ page }) => {
      await injectLoginStateWithoutNavigation(page)
      if (id !== TEST_USER_ID) await page.setViewportSize({ width: 390, height: 844 })
      await page.route('**/api/Users/GetRelations', async (route) => {
        const { UserID, DisplayType, Skip } = route.request().postDataJSON()
        const User = {
          ID: '640000000000000000000456',
          Nickname: `${UserID}-${DisplayType}-${Skip}`,
          Avatar: 1,
        }
        await route.fulfill({ json: { Status: 200, Data: { $values: [{ User, Relation: 0 }] } } })
      })
      await page.goto(`/#/u/${id}`)
      const tabs = page.locator('.n-tabs-tab')
      await expect(tabs).toHaveCount(3)
      const relations = tabs.last()
      await expect(page.locator('#project-list')).toBeVisible()
      const fansButton = page.locator('.userInfo button').filter({ hasText: '17' })
      const followsButton = page.locator('.userInfo button').filter({ hasText: '23' })
      await expect(relations).toHaveText(await fansButton.innerText())
      await relations.click()
      const followers = page.getByText(`${id}-0-0`, { exact: true })
      const following = page.getByText(`${id}-1-0`, { exact: true })
      await expect(followers).toBeVisible()
      await tabs.first().click()
      await followsButton.click()
      await expect(relations).toHaveText(await followsButton.innerText())
      await expect(following).toBeVisible()
      await expect(followers).not.toBeVisible()
      await fansButton.click()
      await expect(relations).toHaveText(await fansButton.innerText())
      await expect(followers).toBeVisible()
      await expect(following).not.toBeVisible()
      if (id !== TEST_USER_ID) {
        await page.setViewportSize({ width: 640, height: 360 })
        await expect.poll(() => followers.evaluate((el) => el.clientWidth)).toBeGreaterThan(80)
      }
    })
  }

  test('自己的资料页应显示设置按钮并能进入设置页', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.goto(`/#/u/${TEST_USER_ID}`)
    // The header and portrait buttons are mutually exclusive at this viewport.
    const settings = page.locator('.settings-btn:visible')
    await expect(settings).toBeVisible({ timeout: 10000 })
    await settings.click()
    await expect(page).toHaveURL(/#\/s$/)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('button', { name: '导出错误日志' })).toBeVisible()
    await expect(page.getByText(/Base URL|收集调试信息/)).toHaveCount(0)
  })

  test('资料页应触发 GetProfile 和 GetUser API', async ({ page }) => {
    const calledApis: string[] = []
    page.on('request', (request) => {
      const url = request.url()
      if (url.includes('/api/')) {
        calledApis.push(new URL(url).pathname.replace(/^\/api/, ''))
      }
    })

    await injectLoginStateWithoutNavigation(page)
    await page.goto(`/#/u/${TEST_USER_ID}`)
    await waitForPageReady(page)
    await expect(page.locator('.user-name-row div').first()).toHaveText('TestUser')

    expect(calledApis).toContain('/Contents/GetProfile')
    expect(calledApis).toContain('/Users/GetUser')
  })

  test('登录门控后登录成功应自动重试资料读取', async ({ page }) => {
    let getProfileCalls = 0
    await page.route('**/api/Contents/GetProfile', async (route) => {
      getProfileCalls++
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(
          getProfileCalls === 1
            ? { Status: 403, Message: 'Login.Required', Data: null }
            : { Status: 200, Message: '', Data: { Experiments: {} } },
        ),
      })
    })
    await page.route('**/api/Users/GetUser', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 200,
          Message: '',
          Data: {
            User: {
              ID: TEST_USER_ID,
              Nickname: 'RetryUser',
              Avatar: 1,
              AvatarRegion: 0,
              Verification: 'user',
              Signature: '',
              Decoration: 0,
              Gold: 0,
              Diamond: 0,
              Fragment: 0,
              Level: 0,
              Experience: 0,
              Prestige: 0,
              Subscription: 0,
              SubscriptionUntil: '',
              IsBinded: true,
              Regions: [],
              Socials: {},
            },
            Statistic: {
              Cover: { ID: '', Category: '', Subject: '', Image: 1 },
              CommentCount: 0,
              ExperimentCount: 0,
              FollowerCount: 0,
              FollowingCount: 0,
            },
          },
        }),
      })
    })
    await page.route('**/api/Users/Authenticate', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 200,
          Message: '',
          Token: 'mock-session-token',
          AuthCode: 'mock-auth-code',
          Data: {
            User: {
              ID: TEST_USER_ID,
              Nickname: 'RetryUser',
              Avatar: 1,
              Verification: 'user',
            },
          },
        }),
      })
    })

    await page.goto(`/#/u/${TEST_USER_ID}`)
    await waitForPageReady(page)
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await dialog.locator('input[name="username"]').fill('retry@example.test')
    await dialog.locator('input[name="password"]').fill('mock-password')
    await dialog.getByTestId('login-submit').click()

    await expect(page.locator('.user-name-row div').first()).toHaveText('RetryUser')
    expect(getProfileCalls).toBe(2)
  })

  test('KeepAlive 切换资料页后登录只重试当前路由', async ({ page }) => {
    const secondUserId = '7777ff550b5f97d6e49d12d7'
    const requestedProfileIds: string[] = []
    const profileRequests = new Map<string, number>()
    await page.route('**/api/Contents/GetProfile', async (route) => {
      const body = (route.request().postDataJSON() || {}) as { ID?: string }
      const userId = body.ID || ''
      requestedProfileIds.push(userId)
      const requestCount = (profileRequests.get(userId) || 0) + 1
      profileRequests.set(userId, requestCount)
      const blocked = requestCount === 1
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(
          blocked
            ? { Status: 403, Message: 'Login.Required', Data: null }
            : { Status: 200, Message: '', Data: { Experiments: {} } },
        ),
      })
    })
    await page.route('**/api/Users/GetUser', async (route) => {
      const body = (route.request().postDataJSON() || {}) as { ID?: string }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 200,
          Message: '',
          Data: {
            User: {
              ID: body.ID,
              Nickname: body.ID === secondUserId ? 'SecondUser' : 'FirstUser',
              Avatar: 1,
              Verification: 'user',
              IsBinded: true,
              Regions: [],
              Socials: {},
            },
            Statistic: {
              Cover: { ID: '', Category: '', Subject: '', Image: 1 },
              CommentCount: 0,
              ExperimentCount: 0,
              FollowerCount: 0,
              FollowingCount: 0,
            },
          },
        }),
      })
    })

    await page.goto(`/#/u/${TEST_USER_ID}`)
    await waitForPageReady(page)
    await expect(page.getByTestId('login-dialog')).toBeVisible()

    await page.goto(`/#/u/${secondUserId}`)
    await waitForPageReady(page)
    await expect.poll(() => requestedProfileIds.filter((id) => id === secondUserId)).toHaveLength(1)

    const dialog = page.getByTestId('login-dialog')
    await dialog.locator('input[name="username"]').fill('retry@example.test')
    await dialog.locator('input[name="password"]').fill('mock-password')
    await dialog.getByTestId('login-submit').click()

    await expect.poll(() => requestedProfileIds.filter((id) => id === TEST_USER_ID)).toHaveLength(1)
    await expect.poll(() => requestedProfileIds.filter((id) => id === secondUserId)).toHaveLength(2)
    await expect(page.locator('.user-name-row div').first()).toHaveText('SecondUser')
  })
})

test.describe('更换头像 (Change Avatar)', () => {
  // A 1x1 PNG is sufficient because local validation checks MIME type and size only.
  const TINY_PNG = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    'base64',
  )

  async function chooseChangeAvatar(page: Page) {
    const avatar = page.getByRole('button', { name: '更换头像' })
    if (!(await avatar.isVisible())) await page.getByRole('button', { name: '基本信息' }).click()
    const fileChooserPromise = page.waitForEvent('filechooser')
    await avatar.click()
    return fileChooserPromise
  }

  test.beforeEach(async ({ page }) => {
    await mockProfileUi(page)
    await injectLoginStateWithoutNavigation(page)
    await page.goto(`/#/u/${TEST_USER_ID}`)
    // The nickname is rendered only after the mocked GetUser response is applied.
    await expect(page.locator('.user-name-row div').first()).toHaveText('TestUser', {
      timeout: 10000,
    })
  })

  test('应拒绝非图片与超过 1MB 的文件且不发起上传', async ({ page }) => {
    let requestAvatarCalls = 0
    await page.route('**/api/Users/RequestAvatar', async (route) => {
      requestAvatarCalls++
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ Status: 200, Message: '', Data: null }),
      })
    })

    const fileChooser1 = await chooseChangeAvatar(page)
    await fileChooser1.setFiles({
      name: 'notes.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('not an image'),
    })
    await expect(page.locator('.n-message').filter({ hasText: '仅支持图片文件' })).toBeVisible()

    // Exceed the backend's 1 MiB upload limit by one byte.
    const fileChooser2 = await chooseChangeAvatar(page)
    await fileChooser2.setFiles({
      name: 'huge.png',
      mimeType: 'image/png',
      buffer: Buffer.alloc(1024 * 1024 + 1, 1),
    })
    await expect(
      page.locator('.n-message').filter({ hasText: '图片大小不能超过 1MB' }),
    ).toBeVisible()

    expect(requestAvatarCalls).toBe(0)
  })

  test('应绕过用户缓存重读头像索引并确认新值', async ({ page }) => {
    // Return a recognizable server index to detect stale cached data during confirmation.
    const MOCK_SERVER_AVATAR = 424242
    const confirmBodies: { Avatar?: number }[] = []
    let getUserNetworkCalls = 0

    await page.route('**/api/Users/GetUser', async (route) => {
      getUserNetworkCalls++
      const body = (route.request().postDataJSON() || {}) as { ID?: string }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 200,
          Message: '',
          Data: { User: { ID: body.ID, Avatar: MOCK_SERVER_AVATAR, Nickname: 'TestUser' } },
        }),
      })
    })
    await page.route('**/api/Users/RequestAvatar', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 200,
          Message: '',
          Data: {
            AccessKey: null,
            Authorization: 'test-authorization',
            Policy: 'test-policy',
            RequestHost: null,
            RequestURI: '/qphysics',
          },
        }),
      })
    })
    await page.route('**/v0.api.upyun.com/**', async (route) => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{}' })
    })
    await page.route('**/api/Users/ConfirmAvatar', async (route) => {
      confirmBodies.push((route.request().postDataJSON() || {}) as { Avatar?: number })
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ Status: 200, Message: '', Data: null }),
      })
    })

    const fileChooser = await chooseChangeAvatar(page)
    await fileChooser.setFiles({ name: 'avatar.png', mimeType: 'image/png', buffer: TINY_PNG })

    await expect(page.locator('.n-message').filter({ hasText: '头像更换成功' })).toBeVisible({
      timeout: 15000,
    })

    // Avatar refresh must bypass the five-minute user cache populated during page load
    // by passing skipUserCache.
    expect(
      getUserNetworkCalls,
      'changeAvatar 的 GetUser 应绕过用户缓存（真实网络请求）',
    ).toBeGreaterThanOrEqual(1)
    // ConfirmAvatar must receive the fresh server index plus one.
    expect(confirmBodies[0]?.Avatar).toBe(MOCK_SERVER_AVATAR + 1)
  })
})
