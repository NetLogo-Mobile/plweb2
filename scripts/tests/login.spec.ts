import { test, expect } from './fixtures'
import { waitForPageReady } from './test-helpers'

const anonymousHome = {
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

test.describe('登录流程', () => {
  test.use({ locale: 'zh-CN' })

  test.beforeEach(async ({ page }) => {
    // The home page uses the same endpoint for a guest session before opening the form.
    await page.route('**/api/Users/Authenticate', (route) => route.fulfill({ json: anonymousHome }))
    await page.goto('/')
    await waitForPageReady(page)
    await page.locator('.user').click()
    await expect(page.getByRole('dialog')).toBeVisible()
  })

  test('拦截空白、邮箱格式错误和未同意协议；保留密码原文并显示登录错误', async ({ page }) => {
    const submitted: { Login: string; Password: string }[] = []
    await page.route('**/api/Users/Authenticate', async (route) => {
      const { Login, Password } = route.request().postDataJSON()
      submitted.push({ Login, Password })
      await route.fulfill({ json: { Status: 403, Message: 'Login.Password.Invalid', Data: null } })
    })
    const dialog = page.getByTestId('login-dialog')
    const account = dialog.locator('input[name="username"]')
    const password = dialog.locator('input[name="password"]')
    const consent = dialog.getByRole('checkbox')
    const submit = dialog.getByTestId('login-submit')
    const error = dialog.getByRole('alert')

    await submit.click()
    await expect(error).toHaveText('请输入邮箱或手机号')
    await expect(account).toBeFocused()
    await account.fill('   ')
    await account.press('Enter')
    await expect(error).toHaveText('请输入邮箱或手机号')
    await account.fill('wrong@')
    await submit.click()
    await expect(error).toHaveText('请输入有效的邮箱或手机号')
    await account.fill('  wrong@example.com  ')
    await password.fill('    ')
    await submit.click()
    await expect(error).toHaveText('请输入密码')
    await password.fill(' wrongpassword ')
    await submit.click()
    await expect(error).toContainText('同意')
    await expect(consent).not.toBeChecked()
    expect(submitted).toEqual([])

    await consent.check()
    await password.press('Enter')
    await expect(error).toContainText('密码不正确')
    expect(submitted).toEqual([{ Login: 'wrong@example.com', Password: ' wrongpassword ' }])
  })

  test('手动登录返回匿名会话时提示登录失败而非自动登录失败', async ({ page }) => {
    const dialog = page.getByTestId('login-dialog')
    await dialog.locator('input[name="username"]').fill('+44 7700 900000')
    await dialog.locator('input[name="password"]').fill('mock-password')
    await dialog.getByRole('checkbox').check()
    await dialog.getByTestId('login-submit').click()
    await expect(dialog.getByRole('alert')).toHaveText('登录失败')
  })

  test('条款和隐私政策使用同一 HTTPS 域名，忘记密码可展开帮助', async ({ page }) => {
    const dialog = page.getByTestId('login-dialog')
    for (const [name, filename] of [
      ['使用条款', 'Term-Of-Use.txt'],
      ['隐私政策', 'Privacy-Policy.txt'],
    ]) {
      const link = dialog.getByRole('link', { name })
      await expect(link).toHaveAttribute('href', `https://turtlesim.com/products/${filename}`)
      await expect(link).toHaveAttribute('rel', /noopener/)
    }
    await dialog.getByText('忘记密码？').click()
    await expect(dialog.getByText(/网页版暂不支持重置密码/)).toBeVisible()
    await expect(dialog.getByRole('link', { name: '物理实验室官网' })).toBeVisible()
  })

  test('注册只显示暂停提示，关闭按钮和 Esc 均可退出并重新打开', async ({ page }) => {
    const dialog = page.getByTestId('login-dialog')
    await dialog.getByText('注册', { exact: true }).click()
    await expect(dialog.getByText('暂不开放注册功能')).toBeVisible()
    await expect(dialog.locator('input')).toHaveCount(0)
    await dialog.getByRole('button', { name: '关闭' }).click()
    await expect(dialog).toHaveCount(0)
    await page.locator('.user').click()
    await dialog.locator('input[name="password"]').press('Escape')
    await expect(dialog).toHaveCount(0)
  })

  test('登录弹窗应可通过点击遮罩关闭', async ({ page }) => {
    await page.getByTestId('login-overlay').click({ position: { x: 5, y: 5 } })
    await expect(page.getByTestId('login-dialog')).toHaveCount(0)
  })
})
