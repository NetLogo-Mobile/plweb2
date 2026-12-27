import { test, expect } from './fixtures'
import { TEST_EXPERIMENT_ID, TEST_USER_ID, injectLoginStateWithoutNavigation } from './test-helpers'
import type { Page } from '@playwright/test'

const summaryPath = `/#/p/Experiment/${TEST_EXPERIMENT_ID}`
const author = {
  ID: TEST_USER_ID,
  Nickname: '作者',
  Signature: '',
  Avatar: 0,
  Verification: 'user',
}

async function openCard(page: Page) {
  await page.getByText(author.Nickname, { exact: true }).click()
  const card = page.getByRole('dialog', { name: '用户卡片测试' })
  await expect(card).toBeVisible()
  return card
}

test.use({ locale: 'zh-CN' })

test.beforeEach(async ({ page }) => {
  await page.route('**/static/**', (route) => route.fulfill({ status: 204 }))
  const responses: Record<string, unknown> = {
    '/api/Contents/GetSummary': {
      ID: TEST_EXPERIMENT_ID,
      ContentID: TEST_EXPERIMENT_ID,
      Category: 'Experiment',
      Subject: '测试作品',
      Description: ['简介'],
      Tags: [],
      Image: 0,
      Language: 'Chinese',
      Comments: 0,
      Visibility: 0,
      User: author,
      Coauthors: [],
    },
    '/api/Users/GetUser': {
      User: {
        ...author,
        Nickname: '用户卡片测试',
        Signature: '卡片签名',
        Fragment: 7,
        Prestige: 42,
      },
      Statistic: { FollowingCount: 18, FollowerCount: 6, ExperimentCount: 1, StarCount: 2 },
    },
    '/api/Contents/GetProfile': { Experiments: {} },
    '/api/Contents/QueryExperiments': { $values: [] },
    '/api/Messages/GetComments': { Comments: [] },
  }
  await page.route(
    (url) => url.pathname.startsWith('/api/'),
    (route) => {
      const path = new URL(route.request().url()).pathname
      return route.fulfill({ json: { Status: 200, Message: '', Data: responses[path] ?? null } })
    },
  )
})

test('从作品详情切换到好友页时销毁用户卡片，返回时不复活', async ({ page }) => {
  await page.goto(summaryPath)
  await page.getByText(author.Nickname, { exact: true }).click()
  const signature = page.getByText('卡片签名', { exact: true })
  await expect(signature).toBeVisible()
  await page.evaluate(() => {
    location.hash = '/f'
  })
  await expect(page.getByRole('heading', { name: '好友', exact: true })).toBeVisible()
  await expect(signature).toHaveCount(0)
  await page.goBack()
  await expect(page.getByText(author.Nickname, { exact: true })).toBeVisible()
  await expect(signature).toHaveCount(0)
})

test('用户卡片可通过 Esc、关闭按钮和遮罩关闭，键盘焦点不会跳出', async ({ page }) => {
  await page.goto(summaryPath)
  const card = await openCard(page)
  const close = card.getByRole('button', { name: '关闭' })
  await expect(close).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(card.getByRole('button', { name: '关注用户', exact: true })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(close).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(card).toHaveCount(0)
  await openCard(page)
  await close.click()
  await expect(card).toHaveCount(0)
  await openCard(page)
  await page.mouse.click(5, 5)
  await expect(card).toHaveCount(0)
})

test('未登录关注仅打开登录弹窗，不保留底层卡片', async ({ page }) => {
  await page.goto(summaryPath)
  const card = await openCard(page)
  await card.getByRole('button', { name: '关注用户', exact: true }).click()
  await expect(page.getByTestId('login-dialog')).toBeVisible()
  await expect(card).toHaveCount(0)
})

test('卡片标注统计项，并按作者 ID 打开实验列表', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto(summaryPath)
  const card = await openCard(page)
  await expect(card.locator('dt')).toHaveText(['实验', '星数', '碎片'])
  await expect(card.locator('dd')).toHaveText(['1', '2', '7'])
  await expect(card.locator('strong')).toHaveText(['18', '6'])
  expect(await card.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
  const request = page.waitForRequest('**/api/Contents/QueryExperiments')
  await card.getByRole('button', { name: '实验', exact: true }).click()
  expect((await request).postDataJSON().Query).toMatchObject({
    Category: 'Experiment',
    UserID: TEST_USER_ID,
    Tags: null,
  })
  await expect(card).toHaveCount(0)
})

test('显式主页入口进入作者作品页，加载态使用当前语言', async ({ page }) => {
  await page.goto(summaryPath)
  const card = await openCard(page)
  let release!: () => void
  const pending = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route('**/api/Contents/GetProfile', async (route) => {
    await pending
    await route.fallback()
  })
  await card.getByRole('button', { name: '查看主页与作品' }).click()
  try {
    await expect(page).toHaveURL(`/#/u/${TEST_USER_ID}`)
    await expect(card).toHaveCount(0)
    await expect(page.locator('.user-name-row div').first()).toHaveText('加载中...')
  } finally {
    release()
  }
  await expect(page.locator('.user-name-row div').first()).toHaveText('用户卡片测试')
  await expect(page.locator('#project-list')).toBeAttached()
})

test('已登录关注和取消关注保持正确的目标与动作', async ({ page }) => {
  await injectLoginStateWithoutNavigation(page)
  const actions: unknown[] = []
  await page.route('**/api/Users/Follow', async (route) => {
    actions.push(route.request().postDataJSON())
    await route.fulfill({ json: { Status: 200, Message: '', Data: null } })
  })
  await page.goto(summaryPath)
  const card = await openCard(page)
  const follow = card.getByRole('button', { name: '关注用户', exact: true })
  await follow.click()
  await card.getByRole('button', { name: '取消关注用户' }).click()
  await expect(follow).toBeVisible()
  expect(actions).toEqual([
    { TargetID: TEST_USER_ID, Action: 1 },
    { TargetID: TEST_USER_ID, Action: 0 },
  ])
})
