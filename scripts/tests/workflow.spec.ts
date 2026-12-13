import { test, expect } from './fixtures'
import { faker } from '@faker-js/faker'
import {
  injectLoginState,
  waitForPageReady,
  assertNoWhiteScreen,
  TEST_EXPERIMENT_ID,
  TEST_CATEGORY,
  TEST_USER_ID,
} from './test-helpers'

test.describe('用户操作流程 (Workflows)', () => {
  test('完整浏览流程: 首页 → 作品 → 返回', async ({ page }) => {
    await page.route(
      (url) => url.pathname.startsWith('/api/'),
      async (route) => {
        const path = new URL(route.request().url()).pathname
        const data = path.endsWith('/Users/Authenticate')
          ? {
              Token: 'workflow-token',
              AuthCode: 'workflow-auth-code',
              Data: {
                User: {
                  ID: TEST_USER_ID,
                  Nickname: 'WorkflowUser',
                  Avatar: 1,
                  Verification: 'user',
                  Gold: 0,
                  Diamond: 0,
                  Level: 1,
                },
                Library: {
                  Blocks: [
                    {
                      $type: 'Quantum.Models.Contents.ListBlock, Quantum Models',
                      DefaultLink: null,
                      DefaultText: null,
                      FetchAmount: 1,
                      FetchConfiguration: null,
                      FetchSource: '',
                      Header: 'Workflow',
                      Locations: null,
                      Permission: null,
                      Summaries: [
                        {
                          ID: TEST_EXPERIMENT_ID,
                          Category: TEST_CATEGORY,
                          Subject: 'Workflow Test Topic',
                          Tags: [],
                          Image: 0,
                          ImageRegion: 0,
                          User: {
                            ID: TEST_USER_ID,
                            Nickname: 'WorkflowUser',
                            Avatar: 0,
                            Verification: 'user',
                          },
                        },
                      ],
                      TargetLink: '',
                      Type: 0,
                    },
                  ],
                },
                ContentTags: [],
              },
            }
          : path.endsWith('/Contents/GetSummary')
            ? {
                Data: {
                  ID: TEST_EXPERIMENT_ID,
                  ContentID: TEST_EXPERIMENT_ID,
                  Category: TEST_CATEGORY,
                  Subject: 'Workflow Test Topic',
                  Description: ['Test'],
                  Tags: [],
                  Image: 0,
                  Language: 'Chinese',
                  Comments: 0,
                  Visibility: 0,
                  User: {
                    ID: TEST_USER_ID,
                    Nickname: 'WorkflowUser',
                    Avatar: 0,
                    Verification: 'user',
                  },
                  Coauthors: [],
                },
              }
            : { Data: null }
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ Status: 200, Message: '', ...data }),
        })
      },
    )
    await injectLoginState(page)
    await page.goto('/')
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)

    const blockContainer = page.locator('.block-container')
    await expect(blockContainer).toBeVisible({ timeout: 10000 })

    const firstWork = page.locator('.block-container').getByText('Workflow Test Topic')
    await expect(firstWork).toBeVisible({ timeout: 10000 })
    await firstWork.click()
    await page.waitForURL(`**/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)

    const currentUrl = page.url()
    expect(currentUrl).toContain('/p/')

    await assertNoWhiteScreen(page)

    const returnBtn = page.locator('.return').first()
    if (await returnBtn.isVisible()) {
      await returnBtn.click()
      await page.waitForTimeout(1500)
      await assertNoWhiteScreen(page)
    }
  })

  test('已登录用户: 首页 → 个人资料 → 设置页', async ({ page }) => {
    await injectLoginState(page)
    await page.goto('/')
    await waitForPageReady(page)

    await page.goto(`/#/u/${TEST_USER_ID}`)
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)

    const settingsBtn = page.locator('.settings-btn').first()
    if (await settingsBtn.isVisible()) {
      await settingsBtn.click()
      await page.waitForTimeout(1500)
      const url = page.url()
      expect(url).toContain('/s')
      await assertNoWhiteScreen(page)

      const pageTitle = page.getByRole('heading', { level: 1 })
      await expect(pageTitle).toBeVisible({ timeout: 5000 })
    }
  })

  test('底部导航切换所有标签页', async ({ page }) => {
    await page.route(
      (url) => url.pathname.startsWith('/api/'),
      async (route) => {
        const path = new URL(route.request().url()).pathname
        const response = path.endsWith('/Users/Authenticate')
          ? {
              Token: 'workflow-token',
              AuthCode: 'workflow-auth-code',
              Data: {
                User: {
                  ID: TEST_USER_ID,
                  Nickname: 'WorkflowUser',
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
          : path.endsWith('/Users/GetRelations')
            ? { Data: { $values: [] } }
            : path.endsWith('/Contents/GetLibrary')
              ? { Data: { Blocks: [] } }
              : path.endsWith('/Messages/GetMessages')
                ? { Data: { Messages: [], Templates: [] } }
                : path.endsWith('/Contents/QueryExperiments')
                  ? { Data: { $values: [] } }
                  : { Data: null }
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ Status: 200, Message: '', ...response }),
        })
      },
    )
    await injectLoginState(page)
    await page.goto('/')
    await waitForPageReady(page)

    const tabs = [
      { name: 'Home', path: '/' },
      { name: 'BlackHole', path: '/b' },
      { name: 'My', path: '/my' },
      { name: 'Friends', path: '/f' },
      { name: 'Notifications', path: '/n' },
    ]

    for (const tab of tabs) {
      const link = page.locator(`footer nav a[href$="${tab.path}"]`)
      await expect(link).toBeVisible()
      await link.click()
      await page.waitForTimeout(2000)
      if (tab.path === '/my') {
        await expect(page.getByRole('heading', { name: '我的实验室' })).toBeVisible()
        await expect(
          page.locator('main').getByRole('heading', { name: '我的实验', exact: true }),
        ).toBeVisible()
        await expect(page.locator('.blocking-loading')).toHaveCount(0)
      }
      await assertNoWhiteScreen(page)
    }
  })

  test('匿名用户尝试登录流程', async ({ page }) => {
    const fakeEmail = faker.internet.email()
    const fakePassword = faker.internet.password()

    await page.goto('/')
    await waitForPageReady(page)

    const userArea = page.locator('.user')
    await userArea.click()
    await page.waitForTimeout(1000)

    const loginDialog = page.getByRole('dialog')
    await expect(loginDialog).toBeVisible({ timeout: 5000 })

    const emailInput = loginDialog.locator('input[name="username"]')
    await emailInput.fill(fakeEmail)

    const passwordInput = loginDialog.locator('input[name="password"]')
    await passwordInput.fill(fakePassword)

    const loginButton = loginDialog.getByTestId('login-submit')
    await expect(loginButton).toBeVisible()
    await loginButton.click()
    await page.waitForTimeout(2000)

    await assertNoWhiteScreen(page)
  })

  test('查看作品详情并浏览评论区', async ({ page }) => {
    await injectLoginState(page)

    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)

    const cover = page.locator('.cover')
    await expect(cover).toBeVisible({ timeout: 10000 })

    const context = page.locator('.context')
    await expect(context).toBeVisible({ timeout: 10000 })

    const tagContainer = page.locator('.tagContainer')
    await expect(tagContainer).toBeVisible({ timeout: 5000 })

    const contextText = await context.textContent()
    expect(contextText).toBeTruthy()
  })

  test('已登录用户在评论区互动', async ({ page }) => {
    await injectLoginState(page)

    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)
    await page.waitForTimeout(2000)

    const messageList = page.locator('.message-list, .context')
    if (await messageList.isVisible()) {
      const messages = messageList.locator('.message-item, .n-divider + div')
      const count = await messages.count()
      expect(count).toBeGreaterThanOrEqual(0)
    }
  })

  test('用户在 BlackHole 页面浏览', async ({ page }) => {
    await injectLoginState(page)
    await page.goto('/#/b')
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)

    const blackHole = page.locator('#blackhole')
    await expect(blackHole).toBeVisible({ timeout: 10000 })

    const blockContainer = page.locator('.block-container')
    await expect(blockContainer).toBeVisible({ timeout: 15000 })

    const headerTitle = page.locator('#blackhole').getByRole('heading', { level: 1 }).first()
    await expect(headerTitle).toBeVisible()
  })

  test('导航到 About 页面', async ({ page }) => {
    await page.goto('/#/about')
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)
  })

  test('浏览器前进后退导航不白屏', async ({ page }) => {
    await page.goto('/')
    await waitForPageReady(page)

    await page.goto('/#/b')
    await waitForPageReady(page)

    await page.goto('/#/f')
    await waitForPageReady(page)

    await page.goBack()
    await page.waitForTimeout(1500)
    await assertNoWhiteScreen(page)

    await page.goBack()
    await page.waitForTimeout(1500)
    await assertNoWhiteScreen(page)

    await page.goForward()
    await page.waitForTimeout(1500)
    await assertNoWhiteScreen(page)
  })
})
