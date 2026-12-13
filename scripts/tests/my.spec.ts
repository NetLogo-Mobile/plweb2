import { test, expect } from './fixtures'
import { injectLoginStateWithoutNavigation, TEST_USER_ID } from './test-helpers'

// Deterministic dashboard/loader regressions: no live backend or real credentials.
test.describe('My dashboard regressions', () => {
  test.beforeEach(async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.addInitScript(() => {
      ;(window as any).__DISABLE_REQUEST_THROTTLE__ = true
    })
    await page.route(
      (url) => url.pathname.startsWith('/api/'),
      async (route) => {
        await route.fulfill({
          json: {
            Status: 200,
            Data: {
              $values: [],
              User: {
                ID: TEST_USER_ID,
                Nickname: 'TestUser',
                Avatar: 1,
              },
              Statistic: {},
              Library: { Blocks: [] },
            },
          },
        })
      },
    )
  })

  test('empty previews use unfiltered short queries without toast spam or locale refetch', async ({
    page,
  }) => {
    const queries: any[] = []
    await page.route('**/api/Contents/QueryExperiments', async (route) => {
      queries.push(route.request().postDataJSON().Query)
      await route.fulfill({ json: { Status: 200, Data: { $values: [] } } })
    })
    await page.goto('/#/my')
    await expect(page.locator('main section')).toHaveCount(6)
    await expect.poll(() => queries.length).toBe(5)
    for (const query of queries) {
      expect(query.Tags).toBeNull()
      expect(query.Take).toBe(3)
    }
    expect(queries.map((q) => [q.Category, q.Special])).toEqual([
      ['Experiment', null],
      ['Discussion', null],
      ['Experiment', 'Support'],
      ['Discussion', 'Support'],
      ['Experiment', 'Favorite'],
    ])
    await expect(page.locator('.n-message').filter({ hasText: '没有更多' })).toHaveCount(0)
    const links = await page
      .locator('main a')
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute('href')))
    await page.evaluate(async () => {
      const path = '/src/i18n/index.ts'
      const { default: i18n } = await import(/* @vite-ignore */ path)
      i18n.global.locale.value = 'English'
    })
    await expect(page.getByText('View list', { exact: true })).toHaveCount(5)
    expect(
      await page.locator('main a').evaluateAll((nodes) => nodes.map((n) => n.getAttribute('href'))),
    ).toEqual(links)
    expect(queries).toHaveLength(5)
    await page.locator('footer a[href="#/f"]').click()
    await expect(page).toHaveURL(/#\/f$/)
  })

  test('preview failures stay inline instead of stacking modal dialogs', async ({ page }) => {
    await page.route('**/api/Contents/QueryExperiments', async (route) => {
      await route.fulfill({ json: { Status: 500, Message: 'Server.Exception', Data: null } })
    })
    await page.goto('/#/my')
    await expect(page.locator('main button')).toHaveCount(5)
    await expect(page.locator('#api-error-dialog-title, .blocking-loading')).toHaveCount(0)
    await page.locator('footer a[href="#/f"]').click()
    await expect(page).toHaveURL(/#\/f$/)
  })

  test('overlapping background requests never block navigation and clean up after completion', async ({
    page,
  }) => {
    await page.goto('/#/my')
    await expect(page.locator('main section')).toHaveCount(6)
    await page.evaluate(async () => {
      const path = '/src/services/api/Interceptor.ts'
      const api = await import(/* @vite-ignore */ path)
      api.beforeRequest('/Contents/QueryExperiments')
      api.beforeRequest('/Messages/GetMessages')
    })
    await expect(page.getByRole('img', { name: 'loading', exact: true })).toBeVisible()
    await expect(page.locator('.blocking-loading')).toHaveCount(0)
    await page.locator('footer a[href="#/f"]').click()
    await expect(page).toHaveURL(/#\/f$/)
    await page.evaluate(async () => {
      const path = '/src/services/api/Interceptor.ts'
      const api = await import(/* @vite-ignore */ path)
      api.afterRequest('/Contents/QueryExperiments')
      api.afterRequest('/Messages/GetMessages')
    })
    await expect(page.getByRole('img', { name: 'loading', exact: true })).toHaveCount(0)
  })

  test('explicit blocking indicators have a safety deadline and idempotent cleanup', async ({
    page,
  }) => {
    await page.goto('/#/about')
    await page.evaluate(async () => {
      const path = '/src/services/popup/naiveui.ts'
      const { showBlockingLoading } = await import(/* @vite-ignore */ path)
      const handle = showBlockingLoading('Foreground test', { duration: 1000 })
      ;(window as any).testLoadingHandle = handle
    })
    await expect(page.getByRole('status').filter({ hasText: 'Foreground test' })).toBeVisible()
    await expect(page.locator('.blocking-loading')).toHaveCount(0, { timeout: 3000 })
    await page.evaluate(() => {
      ;(window as any).testLoadingHandle.destroy()
      ;(window as any).testLoadingHandle.destroy()
    })
  })

  test('guest and token authentication stay non-blocking while pending', async ({ page }) => {
    await page.goto('/#/about')
    let started = 0
    let release!: () => void
    const gate = new Promise<void>((resolve) => {
      release = resolve
    })
    await page.route('**/api/Users/Authenticate', async (route) => {
      started++
      await gate
      await route.fulfill({
        json: {
          Status: 200,
          Data: {
            User: { ID: TEST_USER_ID, Nickname: 'TestUser' },
            Statistic: {},
          },
        },
      })
    })
    const pending = page.evaluate(async () => {
      const path = '/src/services/api/getData.ts'
      const { login } = await import(/* @vite-ignore */ path)
      return Promise.all([login(null, null), login('token', 'auth', true)])
    })
    await expect(page.locator('.blocking-loading')).toHaveCount(0)
    await expect.poll(() => started).toBe(2)
    await expect(page.locator('.blocking-loading')).toHaveCount(0)
    release()
    expect((await pending).map((result) => result.Status)).toEqual([200, 200])
    await expect(page.locator('.blocking-loading')).toHaveCount(0)
  })

  test('reactivating My after an account switch reloads all five previews', async ({ page }) => {
    const queries: { Query: { UserID: string | null }; token?: string }[] = []
    await page.route('**/api/Contents/QueryExperiments', async (route) => {
      queries.push({
        ...route.request().postDataJSON(),
        token: route.request().headers()['x-api-token'],
      })
      await route.fulfill({ json: { Status: 200, Data: { $values: [] } } })
    })
    await page.goto('/#/my')
    await expect.poll(() => queries.length).toBe(5)
    await page.locator('footer a[href="#/f"]').click()
    await expect(page).toHaveURL(/#\/f$/)
    await page.evaluate(async () => {
      const path = '/src/services/session.ts'
      const { saveSession } = await import(/* @vite-ignore */ path)
      saveSession('second-token', 'second-auth', { ID: 'second-user', Nickname: 'SecondUser' })
    })
    await page.locator('footer a[href="#/my"]').click()
    await expect.poll(() => queries.length).toBe(10)
    expect(queries.slice(5).map((query) => query.token)).toEqual(Array(5).fill('second-token'))
    expect(
      queries
        .slice(5)
        .map((query) => query.Query.UserID)
        .filter(Boolean),
    ).toEqual(['second-user', 'second-user'])
  })

  test.describe('API loader completion', () => {
    test.use({ suppressErrorCollection: true })
    for (const kind of ['http', 'json', 'timeout'] as const) {
      test(`actual getData ${kind} failure releases its loading message`, async ({ page }) => {
        await page.goto('/#/about')
        await page.route('**/api/Contents/GetLibrary', async (route) => {
          if (kind === 'timeout') return
          await new Promise((resolve) => setTimeout(resolve, 600))
          await route.fulfill({
            status: kind === 'http' ? 500 : 200,
            contentType: 'application/json',
            body: kind === 'http' ? JSON.stringify({ Status: 500, Data: null }) : '{invalid',
          })
        })
        const pending = page.evaluate(async () => {
          const path = '/src/services/api/getData.ts'
          const { getData } = await import(/* @vite-ignore */ path)
          try {
            return await getData(
              '/Contents/GetLibrary',
              { Identifier: 'loader-regression' },
              { timeoutMs: 1200 },
            )
          } catch {
            return { rejected: true }
          }
        })
        await expect(page.getByRole('img', { name: 'loading', exact: true })).toBeVisible()
        const result = await pending
        if (kind === 'http') expect(result.Status).toBe(500)
        if (kind === 'json') expect(result.rejected).toBe(true)
        if (kind === 'timeout') expect(result.Message).toBe('Request.Timeout')
        await expect(page.getByRole('img', { name: 'loading', exact: true })).toHaveCount(0)
        await expect(page.locator('.blocking-loading')).toHaveCount(0)
      })
    }
  })

  test('preview lists guide login instead of showing inline retry errors', async ({ page }) => {
    let requests = 0
    await page.route('**/api/Contents/QueryExperiments', async (route) => {
      requests += 1
      await route.fulfill({ json: { Status: 403, Message: 'Login.Required', Data: null } })
    })

    await page.goto('/#/my')

    await expect(page.locator('[data-testid="login-overlay"]')).toBeVisible({ timeout: 10000 })
    // A required login must not turn each preview into an inline error with a retry button.
    await expect(page.locator('main [role="status"]')).toHaveCount(0)
    expect(requests).toBeGreaterThan(0)
  })
})
