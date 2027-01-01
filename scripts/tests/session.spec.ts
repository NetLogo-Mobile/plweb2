import { test, expect } from './fixtures'
import type { Page } from '@playwright/test'
import {
  injectLoginStateWithoutNavigation,
  TEST_CATEGORY,
  TEST_EXPERIMENT_ID,
  TEST_USER_ID,
  waitForPageReady,
} from './test-helpers'

// Every API call is answered here, so these flows never depend on the live server.
const API_URL_MATCH = (url: URL) => url.pathname.startsWith('/api/')
const GUEST_AUTH_CODE = 'IKuoMliVTbXte15U7H8ROjaA2CQk96fh'
const GUEST_LABEL = /点击登录|Click to login/

function envelope(body: unknown) {
  return { status: 200, contentType: 'application/json', body: JSON.stringify(body) }
}

const anonymousHome = {
  Status: 200,
  Message: '',
  Token: null,
  AuthCode: GUEST_AUTH_CODE,
  Data: {
    User: { ID: '6669096e0b5f9775079d18d0', Nickname: null, Avatar: 0, IsBinded: false },
    Library: { Blocks: [] },
    ContentTags: [],
  },
}

function accountSession() {
  return {
    Status: 200,
    Message: '',
    Token: 'account-token',
    AuthCode: 'account-auth-code',
    Data: {
      User: {
        ID: TEST_USER_ID,
        Nickname: 'TestUser',
        Avatar: 1,
        AvatarRegion: 1,
        Verification: 'user',
        IsBinded: true,
      },
      Statistic: {},
    },
  }
}

function summaryResponse() {
  return {
    Status: 200,
    Message: '',
    Data: {
      $type: 'Quantum.Models.Contents.Summary, Quantum Models',
      ID: TEST_EXPERIMENT_ID,
      ContentID: TEST_EXPERIMENT_ID,
      Category: TEST_CATEGORY,
      Subject: 'Session Test Topic',
      Description: ['Hello'],
      Tags: [],
      Image: 0,
      Language: 'Chinese',
      Comments: 0,
      Visibility: 0,
      User: { ID: TEST_USER_ID, Nickname: 'TestUser', Avatar: 0, Verification: 'user' },
      Coauthors: [],
    },
  }
}

const emptyComments = {
  Status: 200,
  Message: '',
  Data: { $type: 'Quantum.Models.Messages.CommentPackage, Quantum Models', Comments: [], Count: 0 },
}

/** Answers API calls that no specific route covers with an empty success. */
async function mockRemainingApi(page: Page) {
  await page.route(API_URL_MATCH, async (route) => {
    await route.fulfill(envelope({ Status: 200, Message: '', Data: null }))
  })
}

/** Answers token logins with `withToken` and anonymous authentications with the home payload. */
async function mockAuthenticate(page: Page, withToken: unknown, tokenHeader?: string[]) {
  await page.route('**/api/Users/Authenticate', async (route) => {
    const header = route.request().headers()['x-api-token']
    if (tokenHeader) tokenHeader.push(header)
    await route.fulfill(envelope(header ? withToken : anonymousHome))
  })
}

async function mockDetailPage(page: Page) {
  await page.route('**/api/Contents/GetSummary', async (route) => {
    await route.fulfill(envelope(summaryResponse()))
  })
  await page.route('**/api/Messages/GetComments', async (route) => {
    await route.fulfill(envelope(emptyComments))
  })
}

function storedSession(page: Page) {
  return page.evaluate(() => ({
    auth: localStorage.getItem('userAuthInfo'),
    user: localStorage.getItem('userInfo'),
  }))
}

test.describe('登录状态与会话 (Session)', () => {
  // All requests here are mocked, so skip outbound pacing (it only guards the live API).
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      ;(
        window as unknown as { __DISABLE_REQUEST_THROTTLE__: boolean }
      ).__DISABLE_REQUEST_THROTTLE__ = true
    })
  })

  test('保存的会话被服务器拒绝时应回到游客状态且不弹请求错误', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockRemainingApi(page)
    await mockAuthenticate(page, { Status: 403, Message: 'Login.Expired', Data: null })

    await page.goto('/')
    await waitForPageReady(page)

    // The cached profile must not outlive the credentials the server rejected.
    await expect(page.locator('.username')).toHaveText(GUEST_LABEL, { timeout: 10000 })
    expect(await storedSession(page)).toEqual({ auth: null, user: null })
    await expect(page.locator('#api-error-dialog-title')).toHaveCount(0)
    await expect(page.getByTestId('login-dialog')).toHaveCount(0)
  })

  test('Token 登录只返回匿名用户时应视为未登录', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockRemainingApi(page)
    await mockAuthenticate(page, {
      Status: 200,
      Message: '',
      Token: 'anonymous-token',
      AuthCode: GUEST_AUTH_CODE,
      Data: { ...anonymousHome.Data },
    })

    await page.goto('/')
    await waitForPageReady(page)

    await expect(page.locator('.username')).toHaveText(GUEST_LABEL, { timeout: 10000 })
    expect(await storedSession(page)).toEqual({ auth: null, user: null })
  })

  test('测试登录注入器不应在同源子框架中重建已清除的会话', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockRemainingApi(page)
    await mockAuthenticate(page, accountSession())
    await page.goto('/#/about')
    await waitForPageReady(page)

    await page.evaluate(async () => {
      const sessionPath = '/src/services/session.ts'
      const { clearSession } = await import(/* @vite-ignore */ sessionPath)
      clearSession()
      await new Promise<void>((resolve) => {
        const iframe = document.createElement('iframe')
        iframe.src = 'about:blank'
        iframe.onload = () => {
          iframe.remove()
          resolve()
        }
        document.body.appendChild(iframe)
      })
    })

    expect(await storedSession(page)).toEqual({ auth: null, user: null })
  })

  test('有效的会话应保留并随 Token 登录刷新', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockRemainingApi(page)
    await mockAuthenticate(page, accountSession())

    await page.goto('/')
    await waitForPageReady(page)

    await expect(page.locator('.username')).toHaveText('TestUser', { timeout: 10000 })
    const stored = await storedSession(page)
    expect(JSON.parse(stored.auth || '{}').value).toMatchObject({
      token: 'account-token',
      authCode: 'account-auth-code',
      userId: TEST_USER_ID,
    })
    expect(JSON.parse(stored.user || '{}').value.Nickname).toBe('TestUser')
  })

  test('公开接口拒绝失效凭据时应自动以游客身份重试', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockRemainingApi(page)
    await mockAuthenticate(page, accountSession())

    const tokenHeaders: string[] = []
    await page.route('**/api/Contents/GetSummary', async (route) => {
      tokenHeaders.push(route.request().headers()['x-api-token'])
      const rejected = tokenHeaders.length === 1
      await route.fulfill(
        envelope(
          rejected ? { Status: 403, Message: 'Login.Required', Data: null } : summaryResponse(),
        ),
      )
    })

    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)

    // The first request carries the stored token; the retry goes out without one.
    await expect(page.getByText('Session Test Topic').first()).toBeVisible({ timeout: 10000 })
    expect(tokenHeaders).toHaveLength(2)
    expect(tokenHeaders[0]).toBeTruthy()
    expect(tokenHeaders[1]).toBeUndefined()
    expect((await storedSession(page)).auth).toBeNull()
    await expect(page.locator('#api-error-dialog-title')).toHaveCount(0)
  })

  test('非登录类的 403 不应清除登录状态', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockRemainingApi(page)
    await mockAuthenticate(page, accountSession())
    await mockDetailPage(page)
    await page.route('**/api/Messages/PostComment', async (route) => {
      await route.fulfill(envelope({ Status: 403, Message: 'Stopword.Blocked|0', Data: null }))
    })

    let postCommentRequests = 0
    page.on('request', (request) => {
      if (request.url().includes('/api/Messages/PostComment')) postCommentRequests++
    })

    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)
    await page.locator('.n-tabs-tab').nth(1).click()
    const input = page.locator('.sendComment input')
    await input.fill('hello')
    await input.press('Enter')

    // The content filter's 403 is not a credential failure: the injected session stays.
    await expect.poll(() => postCommentRequests).toBe(1)
    const stored = await storedSession(page)
    expect(JSON.parse(stored.auth || '{}').value.token).toBe('pKexl3M9jB1iWX2tyCPh6udYmEOFUnRz')
    expect(JSON.parse(stored.user || '{}').value.Nickname).toBe('TestUser')
    await expect(page.getByTestId('login-dialog')).toHaveCount(0)
  })

  test('匿名用户访问通知页不应请求通知列表', async ({ page }) => {
    await mockRemainingApi(page)
    await mockAuthenticate(page, accountSession())

    const requested: string[] = []
    page.on('request', (request) => {
      if (request.url().includes('/api/')) requested.push(new URL(request.url()).pathname)
    })

    await page.goto('/#/n')
    await waitForPageReady(page)

    await expect(page.getByRole('tablist')).toBeVisible({ timeout: 10000 })
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await page.locator('main [role="status"] button').click()
    await expect(page.getByTestId('login-dialog')).toBeVisible()
    expect(requested).not.toContain('/api/Messages/GetMessages')
    await expect(page.locator('#api-error-dialog-title')).toHaveCount(0)
  })

  test('评论页的登录框关闭后不会因焦点恢复而反复弹出', async ({ page }) => {
    await mockRemainingApi(page)
    await mockDetailPage(page)
    await page.goto(`/#/c/Discussion/${TEST_EXPERIMENT_ID}/Topic`)
    const input = page.locator('.comments-page__composer input')
    await input.waitFor({ state: 'visible' })
    await expect(input).not.toBeEditable()
    await input.click()
    const dialog = page.getByTestId('login-dialog')
    await expect(dialog).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
    await page.locator('.comments-page__composer button').click()
    await expect(dialog).toBeVisible()
  })

  test('评论页会话过期，重新登录后可继续编辑未提交的草稿', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockRemainingApi(page)
    await mockDetailPage(page)
    await page.route('**/api/Users/Authenticate', (route) =>
      route.fulfill(envelope(accountSession())),
    )
    await page.route('**/api/Messages/PostComment', (route) =>
      route.fulfill(envelope({ Status: 403, Message: 'Login.Expired', Data: null })),
    )
    await page.goto(`/#/c/Discussion/${TEST_EXPERIMENT_ID}/Topic`)
    const input = page.locator('.comments-page__composer input')
    await input.fill('保留这段草稿')
    await input.press('Enter')
    const dialog = page.getByTestId('login-dialog')
    await expect(dialog).toBeVisible()
    await expect(input).not.toBeEditable()
    await dialog.locator('[name="username"]').fill('test@example.test')
    await dialog.locator('[name="password"]').fill('mock-password')
    await dialog.getByRole('checkbox').check()
    await dialog.getByTestId('login-submit').click()
    await expect(dialog).toHaveCount(0)
    await expect(input).toBeEditable()
    await expect(input).toHaveValue('保留这段草稿')
  })

  test('匿名用户发表评论时应提示登录而不发送请求', async ({ page }) => {
    await mockRemainingApi(page)
    await mockAuthenticate(page, accountSession())
    await mockDetailPage(page)

    let postCommentRequests = 0
    page.on('request', (request) => {
      if (request.url().includes('/api/Messages/PostComment')) postCommentRequests++
    })

    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)
    await page.locator('.n-tabs-tab').nth(1).click()
    const input = page.locator('.sendComment input')
    await input.fill('hello')
    await input.press('Enter')

    await expect(page.getByTestId('login-dialog')).toBeVisible({ timeout: 5000 })
    expect(postCommentRequests).toBe(0)
  })

  // The browser logs the non-2xx response as a console error; this test expects it.
  test.describe('HTTP 层错误信封', () => {
    test.use({ suppressErrorCollection: true })

    test('HTTP 层 403 携带业务信封时应同样以游客身份重试', async ({ page }) => {
      await injectLoginStateWithoutNavigation(page)
      await mockRemainingApi(page)
      await mockAuthenticate(page, accountSession())

      const tokenHeaders: string[] = []
      await page.route('**/api/Contents/GetSummary', async (route) => {
        tokenHeaders.push(route.request().headers()['x-api-token'])
        if (tokenHeaders.length === 1) {
          // A gateway may forward the business envelope with its own HTTP status.
          await route.fulfill({
            status: 403,
            contentType: 'application/json',
            body: JSON.stringify({ Status: 403, Message: 'Login.Expired', Data: null }),
          })
          return
        }
        await route.fulfill(envelope(summaryResponse()))
      })

      await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
      await waitForPageReady(page)

      await expect(page.getByText('Session Test Topic').first()).toBeVisible({ timeout: 10000 })
      expect(tokenHeaders).toHaveLength(2)
      expect(tokenHeaders[1]).toBeUndefined()
      expect((await storedSession(page)).auth).toBeNull()
      await expect(page.locator('#api-error-dialog-title')).toHaveCount(0)
    })

    test('Token 登录在 HTTP 403 携带 Login.Expired 时应清除失效会话', async ({ page }) => {
      await injectLoginStateWithoutNavigation(page)
      await mockRemainingApi(page)
      // The gateway rejects the stored token login with a non-2xx status but a Login.* body;
      // a guest login (no token header) still succeeds, as it would against the real server.
      await page.route('**/api/Users/Authenticate', async (route) => {
        const hasToken = Boolean(route.request().headers()['x-api-token'])
        await route.fulfill(
          hasToken
            ? {
                status: 403,
                contentType: 'application/json',
                body: JSON.stringify({ Status: 403, Message: 'Login.Expired', Data: null }),
              }
            : envelope(anonymousHome),
        )
      })

      await page.goto('/')
      await waitForPageReady(page)

      await expect(page.locator('.username')).toHaveText(GUEST_LABEL, { timeout: 10000 })
      expect(await storedSession(page)).toEqual({ auth: null, user: null })
      await expect(page.locator('#api-error-dialog-title')).toHaveCount(0)
    })

    test('Token 登录在 HTTP 401 携带 Login.Expired 时应清除失效会话', async ({ page }) => {
      await injectLoginStateWithoutNavigation(page)
      await mockRemainingApi(page)
      await page.route('**/api/Users/Authenticate', async (route) => {
        const hasToken = Boolean(route.request().headers()['x-api-token'])
        await route.fulfill(
          hasToken
            ? {
                status: 401,
                contentType: 'application/json',
                body: JSON.stringify({ Status: 401, Message: 'Login.Expired', Data: null }),
              }
            : envelope(anonymousHome),
        )
      })

      await page.goto('/')
      await waitForPageReady(page)

      await expect(page.locator('.username')).toHaveText(GUEST_LABEL, { timeout: 10000 })
      expect(await storedSession(page)).toEqual({ auth: null, user: null })
      await expect(page.locator('#api-error-dialog-title')).toHaveCount(0)
    })
  })

  test('仅残留 userInfo 而没有可用的凭据时应视为未登录', async ({ page }) => {
    // A legacy client removed only userAuthInfo on 403, leaving the cached profile behind.
    await page.addInitScript(() => {
      localStorage.setItem('userAuthInfo', JSON.stringify({ status: 'empty', value: null }))
      localStorage.setItem(
        'userInfo',
        JSON.stringify({
          value: { ID: TEST_USER_ID, Nickname: 'TestUser', Avatar: 1, IsBinded: true },
          time: Date.now(),
          maxAgeMs: 30 * 24 * 60 * 60 * 1000,
        }),
      )
    })
    await mockRemainingApi(page)
    await mockAuthenticate(page, accountSession())

    await page.goto('/')
    await waitForPageReady(page)

    await expect(page.locator('.username')).toHaveText(GUEST_LABEL, { timeout: 10000 })
  })

  test('密码登录成功时应保存会话与档案', async ({ page }) => {
    await mockRemainingApi(page)
    await page.route('**/api/Users/Authenticate', async (route) => {
      const body = (route.request().postDataJSON() || {}) as { Login?: string }
      await route.fulfill(envelope(body.Login ? accountSession() : anonymousHome))
    })

    await page.goto('/')
    await waitForPageReady(page)
    await page.locator('.user').click()
    const loginDialog = page.getByTestId('login-dialog')
    await expect(loginDialog).toBeVisible({ timeout: 5000 })
    await loginDialog.locator('input[name="username"]').fill('user@example.com')
    await loginDialog.locator('input[name="password"]').fill('user-password')
    await loginDialog.getByRole('checkbox').check()
    await loginDialog.getByTestId('login-submit').click()

    await expect(page.locator('.username')).toHaveText('TestUser', { timeout: 10000 })
    const stored = await storedSession(page)
    expect(JSON.parse(stored.auth || '{}').value.token).toBe('account-token')
    expect(JSON.parse(stored.auth || '{}').value.userId).toBe(TEST_USER_ID)
    expect(JSON.parse(stored.user || '{}').value.Nickname).toBe('TestUser')
  })
})
