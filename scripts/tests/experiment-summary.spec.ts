import { test, expect } from './fixtures'
import {
  injectLoginState,
  injectLoginStateWithoutNavigation,
  waitForPageReady,
  assertNoWhiteScreen,
  TEST_EXPERIMENT_ID,
  TEST_CATEGORY,
  TEST_USER_ID,
} from './test-helpers'

test.describe('作品详情页 (ExperimentSummary)', () => {
  test('应正常加载作品详情页', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)

    await assertNoWhiteScreen(page)

    const cover = page.locator('.cover')
    await expect(cover).toBeVisible({ timeout: 10000 })
  })

  test('应显示作品标题', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.route('**/api/Contents/GetSummary', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 200,
          Message: '',
          Data: {
            ID: TEST_EXPERIMENT_ID,
            ContentID: TEST_EXPERIMENT_ID,
            Category: TEST_CATEGORY,
            Subject: 'Deterministic Test Title',
            Description: ['Test description'],
            Tags: [],
            Image: 0,
            Language: 'Chinese',
            Comments: 0,
            Visibility: 0,
            User: { ID: TEST_USER_ID, Nickname: 'TestUser', Avatar: 0, Verification: 'user' },
            Coauthors: [],
          },
        }),
      })
    })
    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)

    await expect(page.locator('.cover .title').first()).toHaveText('Deterministic Test Title')
  })

  test('讨论详情确认后才会打开应用，取消时保留网页', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.route('**/api/Contents/GetSummary', (route) =>
      route.fulfill({
        json: {
          Status: 200,
          Data: {
            ID: TEST_EXPERIMENT_ID,
            Category: 'Discussion',
            Subject: 'Discussion',
            Description: ['Test'],
            Tags: [],
            Image: 0,
            Comments: 0,
            User: { ID: TEST_USER_ID, Nickname: 'TestUser', Avatar: 0 },
            Coauthors: [],
          },
        },
      }),
    )
    const path = `/#/p/Discussion/${TEST_EXPERIMENT_ID}`
    await page.goto(path)
    const prompts: string[] = []
    page.on('dialog', async (dialog) => {
      prompts.push(dialog.type())
      await dialog.dismiss()
    })
    await page.getByRole('button', { name: '阅读全文' }).click()
    await expect.poll(() => prompts).toEqual(['confirm'])
    await expect(page).toHaveURL(path)
    await expect(page.locator('.intro')).toContainText('Test')
  })

  test('应显示标签', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)
    await page.waitForTimeout(2000)

    const tagContainer = page.locator('.tagContainer')
    await expect(tagContainer).toBeVisible({ timeout: 10000 })
  })

  test('已登录用户应能看到评论区', async ({ page }) => {
    await injectLoginState(page)
    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)
    await page.waitForTimeout(2000)

    const context = page.locator('.context')
    await expect(context).toBeVisible({ timeout: 10000 })
  })

  test('点击返回按钮应导航回上一页', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    // Establish a previous page for the return button.
    await page.goto('/')
    await waitForPageReady(page)

    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)

    const returnBtn = page.locator('.return').first()
    if (await returnBtn.isVisible()) {
      await returnBtn.click()
      await page.waitForTimeout(1000)
      const url = page.url()
      expect(url).not.toContain(`/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    }
  })

  test('详情页加载时应触发 GetSummary API', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)

    let getSummaryCalled = false

    await page.route('**/api/Contents/GetSummary', async (route) => {
      getSummaryCalled = true
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 200,
          Message: 'OK',
          // GetSummary returns the summary directly in Data; the view reads res.Data.
          Data: {
            $type: 'Quantum.Models.Contents.Summary, Quantum Models',
            Type: 0,
            ContentID: TEST_EXPERIMENT_ID,
            ID: TEST_EXPERIMENT_ID,
            Category: TEST_CATEGORY,
            Subject: 'Test Discussion Topic',
            LocalizedSubject: null,
            Description: ['Test description'],
            LocalizedDescription: null,
            Tags: ['physics', 'test'],
            Image: 1,
            ImageRegion: 1,
            Version: 0,
            Language: 'Chinese',
            Visits: 10,
            Stars: 10,
            Supports: 0,
            Remixes: 2,
            Comments: 5,
            Price: 0,
            Popularity: 0,
            UpdateDate: Date.now(),
            Visibility: 0,
            SortingDate: Date.now(),
            CreationDate: Date.now(),
            Multilingual: false,
            User: {
              ID: TEST_USER_ID,
              Nickname: 'TestUser',
              Signature: 'Hello from test',
              Avatar: 1,
              AvatarRegion: 1,
              Decoration: 0,
              Verification: 'user',
            },
            Coauthors: [],
          },
        }),
      })
    })

    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)
    await page.waitForTimeout(1500)

    expect(getSummaryCalled).toBeTruthy()
  })

  test('详情页应正确处理 API 错误', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.route('**/api/Contents/GetSummary', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 404,
          Message: 'Not Found',
          Data: null,
        }),
      })
    })

    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)

    await assertNoWhiteScreen(page)
  })

  test('KeepAlive 切换作品后登录只重试当前路由', async ({ page }) => {
    const secondExperimentId = '77a84559744ed757b46f8918'
    const requestedIds: string[] = []
    const callsPerId = new Map<string, number>()
    await page.route('**/api/Contents/GetSummary', async (route) => {
      const body = (route.request().postDataJSON() || {}) as { ContentID?: string }
      const id = body.ContentID || ''
      requestedIds.push(id)
      const count = (callsPerId.get(id) || 0) + 1
      callsPerId.set(id, count)
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(
          count === 1
            ? { Status: 403, Message: 'Login.Required', Data: null }
            : {
                Status: 200,
                Message: '',
                Data: {
                  ID: id,
                  ContentID: id,
                  Category: TEST_CATEGORY,
                  Subject: id === secondExperimentId ? 'Second Summary' : 'First Summary',
                  Description: ['Test'],
                  Tags: [],
                  Image: 0,
                  Language: 'Chinese',
                  Comments: 0,
                  Visibility: 0,
                  User: { ID: TEST_USER_ID, Nickname: 'TestUser', Avatar: 0, Verification: 'user' },
                  Coauthors: [],
                },
              },
        ),
      })
    })
    await page.route('**/api/Users/Authenticate', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 200,
          Message: '',
          Token: 'mock-summary-token',
          AuthCode: 'mock-summary-auth-code',
          Data: {
            User: { ID: TEST_USER_ID, Nickname: 'TestUser', Avatar: 1, Verification: 'user' },
          },
        }),
      })
    })

    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)
    await expect(page.getByTestId('login-dialog')).toBeVisible()

    await page.goto(`/#/p/${TEST_CATEGORY}/${secondExperimentId}`)
    await waitForPageReady(page)
    await expect.poll(() => requestedIds.filter((id) => id === secondExperimentId)).toHaveLength(1)

    const dialog = page.getByTestId('login-dialog')
    await dialog.locator('input[name="username"]').fill('retry@example.test')
    await dialog.locator('input[name="password"]').fill('mock-password')
    await dialog.getByRole('checkbox').check()
    await dialog.getByTestId('login-submit').click()

    await expect.poll(() => requestedIds.filter((id) => id === TEST_EXPERIMENT_ID)).toHaveLength(1)
    await expect.poll(() => requestedIds.filter((id) => id === secondExperimentId)).toHaveLength(2)
    await expect(page.locator('.cover .title').first()).toHaveText('Second Summary')
  })
})
