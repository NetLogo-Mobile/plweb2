import { test, expect } from './fixtures'
import { injectLoginState, waitForPageReady, assertNoWhiteScreen } from './test-helpers'

test.describe('首页 (Home)', () => {
  test('匿名用户访问首页应正常加载', async ({ page }) => {
    await page.goto('/')
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)
    const homeEl = page.locator('#home')
    await expect(homeEl).toBeVisible({ timeout: 10000 })
    const username = page.locator('.username')
    await expect(username).toBeVisible()
  })

  test('已登录用户访问首页应显示用户信息', async ({ page }) => {
    await injectLoginState(page)
    await page.goto('/')
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)
    const username = page.locator('.username')
    await expect(username).toBeVisible()
  })

  test('首页应显示项目列表', async ({ page }) => {
    await page.goto('/')
    await waitForPageReady(page)
    await page.waitForTimeout(2000)
    const blockContainer = page.locator('.block-container')
    await expect(blockContainer).toBeVisible({ timeout: 10000 })
  })

  test('首页不显示实验室新建入口', async ({ page }) => {
    await page.goto('/')
    await waitForPageReady(page)
    await expect(
      page.getByRole('button', {
        name: /new experiment|新建实验|neues experiment|nouvelle expérience|新しい実験/i,
      }),
    ).toHaveCount(0)
    await expect(page.locator('.user')).toBeVisible()
  })

  test('点击用户头像未登录时应弹出登录框', async ({ page }) => {
    await page.goto('/')
    await waitForPageReady(page)
    const userArea = page.locator('.user')
    await userArea.click()
    await expect(page.getByRole('dialog')).toBeVisible({ timeout: 5000 })
  })

  test('游客登录接口卡住时首页仍应结束加载', async ({ page }) => {
    await page.addInitScript(() => {
      const testWindow = window as Window & {
        __API_REQUEST_TIMEOUT_MS__?: number
        __DISABLE_REQUEST_THROTTLE__?: boolean
      }
      testWindow.__API_REQUEST_TIMEOUT_MS__ = 50
      testWindow.__DISABLE_REQUEST_THROTTLE__ = true
      localStorage.setItem(
        'userConfig',
        JSON.stringify({
          value: { language: 'en', languageManuallySelected: true },
          time: Date.now(),
        }),
      )
    })
    let authenticateCalls = 0
    await page.route('**/Users/Authenticate', async (route) => {
      authenticateCalls++
      if (authenticateCalls === 1) {
        await new Promise((resolve) => setTimeout(resolve, 500))
        await route.abort('timedout').catch(() => {})
        return
      }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 200,
          Message: '',
          Token: null,
          AuthCode: 'mock-guest-auth-code',
          Data: {
            User: { ID: 'guest-user', Nickname: null, Avatar: 0, IsBinded: false },
            Library: { Blocks: [] },
            ContentTags: [],
          },
        }),
      })
    })

    await page.goto('/')
    await waitForPageReady(page)
    await expect(page.locator('.loading')).not.toBeVisible({ timeout: 3000 })
    const errorDialog = page.getByRole('dialog')
    await expect(errorDialog).toBeVisible()
    await expect(errorDialog.getByRole('heading')).toHaveText('The request timed out')
    await errorDialog.getByRole('button', { name: 'Retry', exact: true }).click()
    await expect.poll(() => authenticateCalls).toBe(2)
    await expect(errorDialog).not.toBeVisible()
    await expect(page.locator('.user')).toBeVisible()
  })
})
