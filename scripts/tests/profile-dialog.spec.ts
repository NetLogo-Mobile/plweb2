import { test, expect } from './fixtures'
import { injectLoginStateWithoutNavigation, TEST_EXPERIMENT_ID, TEST_USER_ID } from './test-helpers'

const user = { ID: TEST_USER_ID, Nickname: 'Profile author', Avatar: 1, Signature: '' }

test.beforeEach(async ({ page }) => {
  await page.route('**/experiments/images/**', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"/>',
    }),
  )
})

test('同一用户的资料卡只挂载一次，路由切换清除资料卡，头像失败使用默认头像', async ({ page }) => {
  await injectLoginStateWithoutNavigation(page)
  await page.route('**/users/avatars/**', (route) => route.fulfill({ status: 404 }))
  await page.route('**/Users/GetUser', (route) =>
    route.fulfill({ json: { Status: 200, Data: { User: user, Statistic: {} } } }),
  )
  await page.route('**/Contents/GetProfile', (route) =>
    route.fulfill({ json: { Status: 200, Data: { Experiments: {} } } }),
  )
  await page.route('**/Contents/GetSummary', (route) =>
    route.fulfill({
      json: {
        Status: 200,
        Data: {
          ID: TEST_EXPERIMENT_ID,
          Category: 'Experiment',
          Subject: 'Profile test',
          Description: [],
          Tags: [],
          Image: 0,
          User: { ...user, Avatar: 0 },
          Coauthors: [],
        },
      },
    }),
  )
  await page.goto(`/#/p/Experiment/${TEST_EXPERIMENT_ID}`)
  const author = page.getByText(user.Nickname, { exact: true }).first()
  await expect(author).toBeVisible({ timeout: 15000 })
  await expect(author.locator('xpath=../..').locator('img')).toHaveCSS('opacity', '1')
  await author.dispatchEvent('click')
  await author.dispatchEvent('click')
  const avatar = page.getByAltText('User Avatar')
  await expect(avatar).toHaveCount(1)
  await expect(page.getByText(user.Nickname, { exact: true })).toHaveCount(2)
  await expect(avatar).toHaveAttribute('src', /default-avatar.png$/)
  await page.evaluate((id) => {
    location.hash = `/u/${id}`
  }, TEST_USER_ID)
  await expect(page.locator('.cover')).toHaveCSS(
    'background-image',
    /users\/avatars\/.*default-avatar.png/,
  )
  await expect(avatar).toHaveCount(0)
})

test('空活动栏不占高度，有活动时仍显示原有横幅', async ({ page }) => {
  const Blocks = ['  ', 'Announcement'].map((AuxiliaryText, index) => ({
    $type: 'Quantum.Models.Contents.TopicBlock, Quantum Models',
    Subject: `Topic ${index}`,
    AuxiliaryText,
    Summaries: [{ ID: TEST_EXPERIMENT_ID, User: user, Subject: 'Example', Image: 0 }],
  }))
  await page.route('**/Users/Authenticate', (route) =>
    route.fulfill({ json: { Status: 200, Data: { Library: { Blocks } } } }),
  )
  await page.goto('/')
  const empty = page.getByText('Topic 0').locator('..')
  await expect(empty).toBeVisible()
  await expect(empty.locator('..').locator('h1')).toHaveCount(0)
  expect(await empty.evaluate((el) => el.clientHeight === el.parentElement?.clientHeight)).toBe(
    true,
  )
  await expect(page.getByRole('heading', { name: 'Announcement' })).toBeVisible()
})
