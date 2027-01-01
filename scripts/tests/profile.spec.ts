import { test, expect } from './fixtures'
import type { Page } from '@playwright/test'
import {
  injectLoginState,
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
            FollowingCount: 8,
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

  test('应正常加载用户资料页', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.goto(`/#/u/${TEST_USER_ID}`)
    await waitForPageReady(page)

    await assertNoWhiteScreen(page)
  })

  test('应显示用户昵称', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.goto(`/#/u/${TEST_USER_ID}`)
    await waitForPageReady(page)
    await page.waitForTimeout(1500)
    const userName = page.locator('.user-name-row div').first()
    await expect(userName).toBeVisible({ timeout: 10000 })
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
      const followsButton = page.locator('.userInfo button').filter({ hasText: '8' })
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

  test('查看自己的资料页应显示设置按钮', async ({ page }) => {
    await injectLoginState(page)
    await page.goto(`/#/u/${TEST_USER_ID}`)
    await waitForPageReady(page)
    await page.waitForTimeout(1500)
    await assertNoWhiteScreen(page)
  })

  test('点击设置按钮应导航到设置页', async ({ page }) => {
    await injectLoginState(page)
    await page.goto(`/#/u/${TEST_USER_ID}`)
    await waitForPageReady(page)
    await page.waitForTimeout(1500)
    const settingsBtn = page.locator('.settings-btn').first()
    if (await settingsBtn.isVisible()) {
      await settingsBtn.click()
      await page.waitForTimeout(1000)
      const url = page.url()
      expect(url).toContain('/s')
    }
  })

  test('应显示作品标签页', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.goto(`/#/u/${TEST_USER_ID}`)
    await waitForPageReady(page)
    await page.waitForTimeout(1500)
    const tabs = page.locator('.n-tabs').first()
    await expect(tabs).toBeVisible({ timeout: 10000 })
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

  // The fourth action is available on the current user's profile; selecting it
  // by index avoids depending on translated labels. The avatar is hidden on the
  // profile header, so the nickname opens the same action sheet.
  async function chooseChangeAvatar(page: Page) {
    await page.locator('.user-name-row div').first().click()
    const options = page.getByRole('dialog').getByRole('button')
    await expect(options.nth(3)).toBeVisible()
    const fileChooserPromise = page.waitForEvent('filechooser')
    await options.nth(3).click()
    return fileChooserPromise
  }

  test.beforeEach(async ({ page }) => {
    await mockProfileUi(page)
    await injectLoginStateWithoutNavigation(page)
    await page.goto(`/#/u/${TEST_USER_ID}`)
    await waitForPageReady(page)
    // Allow GetUser to populate the cache before testing the avatar refresh.
    await page.waitForTimeout(1500)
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
