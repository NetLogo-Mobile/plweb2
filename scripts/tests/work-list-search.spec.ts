import type { Page } from '@playwright/test'
import { test, expect } from './fixtures'
import { TEST_USER_ID, injectLoginStateWithoutNavigation } from './test-helpers'

type Query = {
  Category: string
  Sort: number
  UserID?: string
  Tags: string[] | null
  Skip: number
  From: string | null
  Take: number
}

function work(index: number, subject: string) {
  return {
    ID: `66a84559${String(index).padStart(16, '0')}`,
    Subject: subject,
    Image: 1,
    User: { ID: TEST_USER_ID, Avatar: 0, Nickname: 'Tester' },
  }
}

async function mockSite(page: Page) {
  const requests: Query[] = []
  await page.addInitScript(() => {
    localStorage.setItem('cookieConsent', JSON.stringify({ value: true, time: Date.now() }))
  })
  await page.route('**/static/**', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" />',
    }),
  )
  // Only intercept API endpoints, not Vite modules under /src/services/api/.
  await page.route(
    (url) => url.pathname.startsWith('/api/'),
    (route) => {
      if (!route.request().url().endsWith('/Contents/QueryExperiments')) {
        return route.fulfill({
          json: { Status: 200, Data: { Blocks: [], Library: { Blocks: [] } } },
        })
      }
      const { Query: query } = route.request().postDataJSON() as { Query: Query }
      requests.push(query)
      const rows = query.UserID
        ? [work(30, 'User result')]
        : query.Skip
          ? [work(23, 'Sample 23'), work(24, 'Next page')]
          : Array.from({ length: 24 }, (_, i) => work(i, `Sample ${i}`))
      return route.fulfill({ json: { Status: 200, Data: { $values: rows } } })
    },
  )
  return requests
}

test.use({ locale: 'zh-CN', viewport: { width: 390, height: 844 } })

test('匿名顶栏可搜索，标题只筛选已加载的作品，翻页保留关键词且去重', async ({ page }) => {
  const requests = await mockSite(page)
  await page.goto('/')
  const search = page.getByTestId('open-work-search')
  await expect(search).toBeVisible()
  await expect(page.locator('.logout')).toHaveCount(0)
  await search.click()
  const title = page.locator('input[name="title"]')
  await expect(title).toBeFocused()
  await expect(page.getByText('Sample 0', { exact: true })).toBeVisible()
  expect(requests[0]).toMatchObject({
    Category: 'Experiment',
    Tags: null,
    Sort: 0,
    Take: 24,
    Skip: 0,
  })
  await title.fill(' neXT ')
  await expect(page.getByText('暂无匹配作品')).toBeVisible()
  expect(requests).toHaveLength(1)
  await page.getByTestId('load-more-works').click()
  await expect(page.getByText('Next page')).toBeVisible()
  expect(requests[1]).toMatchObject({ Skip: 24, From: work(23, '').ID })
  await expect(page.getByTestId('load-more-works')).toHaveCount(0)
  await title.clear()
  await expect(page.getByText('Sample 23', { exact: true })).toHaveCount(1)
  await search.click()
  await expect(title).toBeFocused()
  expect(
    await page.locator('form[role="search"]').evaluate((el) => el.scrollWidth <= el.clientWidth),
  ).toBe(true)
})

test('黑洞最新作品可按作者、标签、分类及热度查询并重置', async ({ page }) => {
  const requests = await mockSite(page)
  await page.goto('/#/b')
  await page.getByTestId('open-work-search').click()
  await expect(page.locator('h2.title')).toHaveText('最新作品')
  await expect(page.getByText('Sample 0', { exact: true })).toBeVisible()
  const form = page.getByRole('search')
  await form.locator('[name="author"]').fill(' Tester ')
  await form.locator('[name="tags"]').fill('精选， 高中')
  await form.locator('[name="category"]').selectOption('Experiment')
  await form.locator('[name="sort"]').selectOption('1')
  await form.locator('[type="submit"]').click()
  await expect(page.getByText('User result')).toBeVisible()
  expect(requests[requests.length - 1]).toMatchObject({
    Category: 'Experiment',
    UserID: 'Tester',
    Tags: ['精选', '高中'],
    Sort: 1,
    Skip: 0,
    From: null,
  })
  await expect(page.getByText('Sample 0', { exact: true })).toHaveCount(0)
  await form.locator('[type="button"]').click()
  await expect(page.getByText('Sample 0', { exact: true })).toBeVisible()
  expect(requests[requests.length - 1]).toMatchObject({ Category: 'Discussion', Sort: 0, Skip: 0 })
  await expect(form.locator('[name="author"]')).toHaveValue('')
})

test('缺省标签的旧链接保留精选，清空标签后可搜索全部作品', async ({ page }) => {
  const requests = await mockSite(page)
  const config = Buffer.from('{}').toString('base64')
  await page.goto(`/#/l/${config}`)
  await expect(page.getByText('Sample 0', { exact: true })).toBeVisible()
  expect(requests[0].Tags).toEqual(['精选'])
  const tags = page.locator('input[name="tags"]')
  await expect(tags).toHaveValue('精选')
  await tags.clear()
  await page.getByRole('search').locator('[type="submit"]').click()
  await expect.poll(() => requests[requests.length - 1].Tags).toBeNull()
})

test('用户作品链接保留作者，登录态显示有提示的退出按钮', async ({ page }) => {
  await injectLoginStateWithoutNavigation(page)
  const requests = await mockSite(page)
  const query = { Category: 'Experiment', UserID: TEST_USER_ID, Sort: 'Popularity', Tags: null }
  const config = Buffer.from(JSON.stringify(query)).toString('base64').replace(/\//g, 'DEVIDER')
  await page.goto(`/#/l/${config}`)
  await expect(page.getByText('User result')).toBeVisible()
  await expect(page.locator('input[name="author"]')).toHaveValue(TEST_USER_ID)
  expect(requests[0]).toMatchObject({ UserID: TEST_USER_ID, Sort: 1 })
  await expect(page.locator('button.logout')).toHaveAttribute('title', '退出登录')
  await page.evaluate(async () => {
    const sessionPath = '/src/services/session.ts'
    const { clearSession } = await import(/* @vite-ignore */ sessionPath)
    clearSession()
  })
  await expect(page.locator('.logout')).toHaveCount(0)
})
