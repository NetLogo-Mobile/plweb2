import { test, expect } from './fixtures'
import {
  injectLoginStateWithoutNavigation,
  waitForPageReady,
  assertNoWhiteScreen,
  TEST_USER_ID,
} from './test-helpers'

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
  })

  test('通过右上角筛选按钮切换好友分类不白屏', async ({ page }) => {
    await page.goto('/#/f')
    await waitForPageReady(page)

    const options = [
      { label: '粉丝', key: 'follower' },
      { label: '志愿者', key: 'volunteers' },
      { label: '编辑和管理员', key: 'editors' },
      { label: '荣休编辑', key: 'retired' },
      { label: '小黑屋', key: 'baned' },
    ]
    const filter = page.getByTestId('friends-filter')

    for (const { label, key } of options) {
      await expect(filter).toBeVisible()
      await filter.click()

      const dialog = page.getByRole('dialog', { name: new RegExp(label) })
      await expect(dialog).toBeVisible()
      await dialog.getByRole('button', { name: label }).click()
      await page.waitForTimeout(1500)

      await assertNoWhiteScreen(page)
      await expect(page.getByTestId(`friends-list-${key}`)).toBeVisible()
      await expect(filter).toContainText(label)
    }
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
