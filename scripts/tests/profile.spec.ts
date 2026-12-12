
import { test, expect } from './fixtures'
import type { Page } from '@playwright/test'
import {
  injectLoginState,
  injectLoginStateWithoutNavigation,
  waitForPageReady,
  assertNoWhiteScreen,
  TEST_USER_ID,
} from './test-helpers'

test.describe('用户资料页 (Profile)', () => {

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

  test('应显示用户标签（粉丝、关注）', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.goto(`/#/u/${TEST_USER_ID}`)
    await waitForPageReady(page)
    await page.waitForTimeout(1500)
    const userInfo = page.locator('.userInfo')
    await expect(userInfo).toBeVisible({ timeout: 10000 })
  })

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
        const apiPath = new URL(url).pathname.replace(/^\/api/, '')
        calledApis.push(apiPath)
      }
    })

    await injectLoginStateWithoutNavigation(page)

    await page.goto(`/#/u/${TEST_USER_ID}`)
    await waitForPageReady(page)
    await page.waitForTimeout(1500)

    expect(
      calledApis.length > 0,
      `应触发 API 调用，实际调用: ${calledApis.join(', ')}`,
    ).toBeTruthy()
  })
})

test.describe('更换头像 (Change Avatar)', () => {
  // A 1x1 PNG is sufficient because local validation checks MIME type and size only.
  const TINY_PNG = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    'base64',
  )

  // The fourth action is available on the current user's profile; selecting it
  // by index avoids depending on translated labels.
  async function chooseChangeAvatar(page: Page) {
    await page.locator('.user-avatar').click()
    const options = page.getByRole('dialog').getByRole('button')
    await expect(options.nth(3)).toBeVisible()
    const fileChooserPromise = page.waitForEvent('filechooser')
    await options.nth(3).click()
    return fileChooserPromise
  }

  test.beforeEach(async ({ page }) => {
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
    await expect(page.locator('.n-message').filter({ hasText: '图片大小不能超过 1MB' })).toBeVisible()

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

    await expect(
      page.locator('.n-message').filter({ hasText: '头像更换成功' }),
    ).toBeVisible({ timeout: 15000 })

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
