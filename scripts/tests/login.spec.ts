import { test, expect } from './fixtures'
import { waitForPageReady } from './test-helpers'

test.describe('登录流程', () => {
  test('点击用户区域应弹出登录弹窗', async ({ page }) => {
    await page.goto('/')
    await waitForPageReady(page)
    const userArea = page.locator('.user')
    await userArea.click()
    await expect(page.getByRole('dialog')).toBeVisible({ timeout: 5000 })
  })

  test('登录失败应显示错误消息', async ({ page }) => {
    await page.route('**/api/Users/Authenticate', async (route) => {
      const request = route.request().postDataJSON() as { Login?: string | null }
      const response = request.Login
        ? { Status: 403, Message: 'Login.Password.Invalid', Data: null }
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
          }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(response),
      })
    })
    await page.goto('/')
    await waitForPageReady(page)
    await page.locator('.user').click()
    const loginDialog = page.getByRole('dialog')
    const emailInput = loginDialog.locator('input[name="username"]')
    await emailInput.fill('wrong@example.com')
    const passwordInput = loginDialog.locator('input[name="password"]')
    await passwordInput.fill('wrongpassword')
    await loginDialog.getByTestId('login-submit').click()
    // The client shows a localized, human message for the message key, never the raw key.
    await expect(page.locator('.n-message').filter({ hasText: /incorrect|密码/ })).toBeVisible({
      timeout: 5000,
    })
  })

  test('登录弹窗应可通过点击遮罩关闭', async ({ page }) => {
    await page.goto('/')
    await waitForPageReady(page)
    await page.locator('.user').click()
    const loginDialog = page.getByRole('dialog')
    await expect(loginDialog).toBeVisible({ timeout: 5000 })
    await page.getByTestId('login-overlay').click({ position: { x: 5, y: 5 } })
    await expect(loginDialog).not.toBeVisible({ timeout: 3000 })
  })
})
