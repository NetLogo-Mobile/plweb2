import { test, expect } from './fixtures'
import { waitForPageReady } from './test-helpers'

const authenticate = '**/Users/Authenticate'
const guest = { Status: 200, Data: { Library: { Blocks: [] } } }

test.use({ locale: 'zh-CN' })

test('登录校验阻止无效请求，法务链接使用 HTTPS', async ({ page }) => {
  const attempts: string[] = []
  await page.route(authenticate, async (route) => {
    const { Login } = route.request().postDataJSON()
    if (Login !== null) attempts.push(Login)
    await route.fulfill({ json: guest })
  })
  await page.goto('/')
  await waitForPageReady(page)
  await page.locator('.user').click()
  const dialog = page.getByTestId('login-dialog')
  const links = dialog.locator('a')
  await expect(links).toHaveCount(2)
  for (const link of await links.all()) await expect(link).toHaveAttribute('href', /^https:\/\//)
  for (const [account, message] of [
    ['  ', '请输入邮箱或手机号'],
    ['bad@', '请输入有效的邮箱或手机号'],
    ['user@example.com', '请输入密码'],
  ] as const) {
    await dialog.locator('[name="username"]').fill(account)
    await dialog.getByTestId('login-submit').click()
    await expect(page.getByText(message, { exact: true })).toBeVisible()
  }
  expect(attempts).toEqual([])
})

test('关闭弹窗后旧登录响应不得覆盖新会话', async ({ page }) => {
  let release!: () => void
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  let pending = false
  await page.route(authenticate, async (route) => {
    const { Login } = route.request().postDataJSON()
    if (!Login) return route.fulfill({ json: guest })
    const id = Login.split('@')[0]
    if (id === 'old') {
      pending = true
      await gate
    }
    await route.fulfill({
      json: {
        Status: 200,
        Token: `${id}-token`,
        AuthCode: 'mock-code',
        Data: { User: { ID: id, Nickname: id, Avatar: 0 } },
      },
    })
  })
  await page.goto('/')
  await waitForPageReady(page)
  async function submit(id: string) {
    await page.locator('.user').click()
    const dialog = page.getByTestId('login-dialog')
    await dialog.locator('[name="username"]').fill(`${id}@example.com`)
    await dialog.locator('[name="password"]').fill('mock-password')
    await dialog.getByTestId('login-submit').click()
  }
  await submit('old')
  await expect.poll(() => pending).toBe(true)
  await page.getByTestId('login-overlay').click({ position: { x: 4, y: 4 } })
  await submit('new')
  await expect(page.locator('.username')).toHaveText('new')
  const response = page.waitForResponse(authenticate)
  const loading = page.locator('.n-message--loading-type')
  await expect(loading.first()).toBeVisible()
  release()
  await (await response).finished()
  await expect(loading).toHaveCount(0)
  const session = await page.evaluate(() => ({
    token: JSON.parse(localStorage.getItem('userAuthInfo')!).value.token,
    id: JSON.parse(localStorage.getItem('userInfo')!).value.ID,
  }))
  expect(session).toEqual({ token: 'new-token', id: 'new' })
})

test('退出登录后保留偏好和其他存储，清除会话和账号缓存', async ({ page }) => {
  await page.route(authenticate, (route) => route.fulfill({ json: guest }))
  await page.route('**/api/Contents/GetProfile', (route) =>
    route.fulfill({ json: { Status: 200, Data: { Experiments: {} } } }),
  )
  await page.route('**/api/Users/GetUser', (route) =>
    route.fulfill({
      json: {
        Status: 200,
        Data: {
          User: { ID: 'mock', Nickname: 'Test', Avatar: 1, Verification: 'user' },
          Statistic: { FollowerCount: 0, FollowingCount: 0, CommentCount: 0 },
        },
      },
    }),
  )
  await page.addInitScript(() => {
    localStorage.setItem('cookieConsent', JSON.stringify({ value: true, time: Date.now() }))
  })
  await page.goto('/')
  await waitForPageReady(page)
  await page.evaluate(() => {
    const wrapped = (value: unknown) => JSON.stringify({ value, time: Date.now() })
    localStorage.setItem('userAuthInfo', wrapped({ token: 'mock-token', userId: 'mock' }))
    localStorage.setItem('userInfo', wrapped({ ID: 'mock', Nickname: 'Test' }))
    localStorage.setItem(
      'userConfig',
      wrapped({ language: 'Japanese', languageManuallySelected: true }),
    )
    localStorage.setItem('other-key', 'keep')
    localStorage.setItem('userIDAndAvatarIDMap', wrapped({ mock: [1, Date.now()] }))
  })
  await page.goto('/#/u/mock')
  await page.getByRole('button', { name: /^(安全中心|セキュリティ)$/ }).click()
  const logout = page.getByRole('button', { name: /^(登出账号|ログアウト)$/ })
  await Promise.all([page.waitForEvent('load'), logout.click()])
  await expect(page).toHaveURL(/#\/$/)
  const saved = await page.evaluate(() => ({
    auth: localStorage.getItem('userAuthInfo'),
    user: localStorage.getItem('userInfo'),
    cache: localStorage.getItem('userIDAndAvatarIDMap'),
    language: JSON.parse(localStorage.getItem('userConfig')!).value.language,
    other: localStorage.getItem('other-key'),
  }))
  expect(saved).toEqual({
    auth: null,
    user: null,
    cache: null,
    language: 'Japanese',
    other: 'keep',
  })
})
