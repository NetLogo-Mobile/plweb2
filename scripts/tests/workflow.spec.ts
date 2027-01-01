import { test, expect } from './fixtures'
import { faker } from '@faker-js/faker'
import {
  injectLoginState,
  injectLoginStateWithoutNavigation,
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

    await page.locator('.cover .return').click()
    await expect(firstWork).toBeVisible()
    await assertNoWhiteScreen(page)
  })

  test('已登录用户: 首页 → 个人资料 → 设置页', async ({ page }) => {
    await injectLoginState(page)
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
                : { Data: null }
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ Status: 200, Message: '', ...response }),
        })
      },
    )
    await injectLoginState(page)
    await waitForPageReady(page)

    const tabs = [
      { path: '/', content: page.locator('#home') },
      { path: '/b', content: page.locator('#blackhole') },
      { path: '/f', content: page.getByTestId('friends-filter') },
      { path: '/n', content: page.getByRole('tablist') },
    ]

    for (let index = 0; index < tabs.length; index++) {
      const tab = tabs[index]
      const link = page.locator('footer nav a').nth(index)
      await link.click()
      await expect(page).toHaveURL((url) => url.hash === `#${tab.path}`)
      await expect(link).toHaveAttribute('aria-current', 'page')
      await expect(tab.content).toBeVisible()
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

  test('已登录用户可打开评论区并填写草稿', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.route('**/api/Messages/GetComments', (route) =>
      route.fulfill({ json: { Status: 200, Message: '', Data: { Comments: [] } } }),
    )
    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await page.locator('.context .n-tabs-tab').nth(1).click()
    const draft = page.locator('.sendComment input')
    await draft.fill('评论草稿')
    await expect(draft).toHaveValue('评论草稿')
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
    await expect(page.locator('#blackhole')).toBeVisible()

    await page.goBack()
    await expect(page.locator('#home')).toBeVisible()

    await page.goForward()
    await expect(page.locator('#blackhole')).toBeVisible()
  })
})
