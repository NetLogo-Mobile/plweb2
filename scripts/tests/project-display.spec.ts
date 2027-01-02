import type { Locator } from '@playwright/test'
import { expect, test } from './fixtures'
import {
  injectLoginStateWithoutNavigation,
  TEST_CATEGORY,
  TEST_EXPERIMENT_ID,
  TEST_USER_ID,
} from './test-helpers'

const subject = `HYPERION-${'作品标题'.repeat(30)}`
const nickname = `Author${'W'.repeat(90)}`
const user = {
  ID: TEST_USER_ID,
  Nickname: nickname,
  Avatar: 0,
  Signature: '',
  Verification: 'user',
  Gold: 1,
  Diamond: 2,
  Level: 3,
}
const summary = {
  ID: TEST_EXPERIMENT_ID,
  ContentID: TEST_EXPERIMENT_ID,
  Category: TEST_CATEGORY,
  Subject: subject,
  Image: 1,
  User: user,
  Description: [],
  Comments: 1,
  Coauthors: [],
  Tags: [],
}
const block = { Header: '作品', TargetLink: 'discussion://', Summaries: [summary] }
const topic = {
  ...block,
  $type: 'Quantum.Models.Contents.TopicBlock, Quantum Models',
  Subject: '精选作品',
}

async function expectEllipsis(text: Locator) {
  await expect(text).toBeVisible()
  await expect(text).toHaveCSS('text-overflow', 'ellipsis')
  await expect(text).toHaveCSS('overflow-x', 'hidden')
  await expect(text).toHaveCSS('white-space', 'nowrap')
  expect(await text.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
}

test.use({ viewport: { width: 390, height: 844 } })

test.beforeEach(async ({ page }) => {
  await injectLoginStateWithoutNavigation(page)
  await page.route('**/static/**', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120"><rect width="100%" height="100%" fill="white"/></svg>',
    }),
  )
  const data: Record<string, unknown> = {
    '/api/Users/Authenticate': { User: user, Library: { Blocks: [block, topic] } },
    '/api/Contents/QueryExperiments': { $values: [summary] },
    '/api/Contents/GetSummary': summary,
    '/api/Contents/GetProfile': { Experiments: {} },
    '/api/Users/GetUser': {
      User: user,
      Statistic: { Cover: summary, FollowingCount: 1, FollowerCount: 2, CommentCount: 1 },
    },
    '/api/Messages/GetComments': {
      Comments: [
        {
          ID: TEST_EXPERIMENT_ID,
          UserID: TEST_USER_ID,
          Nickname: nickname,
          Content: 'before\uFFFC\uFFFCafter [OBJ] 🙂',
        },
      ],
    },
  }
  await page.route(
    (url) => url.pathname.startsWith('/api/'),
    (route) => {
      const path = new URL(route.request().url()).pathname
      return route.fulfill({ json: { Status: 200, Message: '', Data: data[path] ?? null } })
    },
  )
})

test('首页长昵称和作品标题省略，专题作者与日期之间不显示 HTML 实体', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.username')).toHaveText(nickname)
  await expectEllipsis(page.locator('.username'))
  const list = page.locator('.block').first()
  await expectEllipsis(list.locator('p').filter({ hasText: subject }))
  await expectEllipsis(list.getByText(nickname, { exact: true }))
  const link = page.locator(`.block a[href$="/${TEST_EXPERIMENT_ID}"]`)
  await expectEllipsis(link.locator('p').filter({ hasText: subject }))
  await expectEllipsis(link.getByText(nickname, { exact: true }))
  await expect(link).not.toContainText('&nbsp;')
  await expect(link.getByText(/^- .*\d/)).toBeVisible()
})

test('作品列表长标题和昵称不硬裁切，白底封面的日期有暗色衬底', async ({ page }) => {
  await page.goto('/#/l/e30=')
  const list = page.locator('.scroll-container')
  await expectEllipsis(list.getByText(subject, { exact: true }))
  await expectEllipsis(list.getByText(nickname, { exact: true }))
  await expect(list.locator('img + div')).toHaveCSS('background-color', /rgba\(0, 0, 0, 0\.[5-9]/)
})

test('个人页长昵称、封面作品名称保持单行且设置入口仍在屏内', async ({ page }) => {
  await page.goto(`/#/u/${TEST_USER_ID}`)
  const row = page.locator('.user-name-row')
  await expectEllipsis(row.getByText(nickname, { exact: true }))
  await expect(row.getByRole('button')).toBeInViewport({ ratio: 1 })
  await expectEllipsis(page.locator('.coverProject').getByText(subject, { exact: true }))
})

test('详情页保留封面遮罩和作者信息，评论仅清理对象替换符', async ({ page }) => {
  await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
  const cover = page.locator('.cover')
  await expect(cover.locator('.title')).toHaveText(subject)
  await expectEllipsis(cover.locator('.title'))
  const gradient = await cover.evaluate(
    (el) => getComputedStyle(el.parentElement!, '::before').backgroundImage,
  )
  expect(gradient).toMatch(/rgba\(0, 0, 0, 0\.[5-9]/)
  await expectEllipsis(page.locator('.gray').getByText(nickname, { exact: true }))
  await page.locator('.n-tabs-tab').filter({ hasText: '评论' }).click()
  await expect(page.locator('.notification_text')).toHaveText('before after [OBJ] 🙂')
  await expectEllipsis(page.locator('.notification_title .name'))
  await expect(page.locator('.notification_title .time')).toBeInViewport({ ratio: 1 })
  await expect(page.locator('.notification_title .delete')).toBeInViewport({ ratio: 1 })
})
