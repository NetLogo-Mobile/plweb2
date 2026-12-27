// Known view states captured for each affected route. Keep this registry in sync
// with new tabs/dialogs: file changes locate a route, and every known state of that
// route is rendered so changes outside the first viewport or initial tab are visible.
// Screenshot ids are `<View>-<state>` (or a standalone popup name). A setup that
// returns false skips the state when the live account has nothing to show for it.

const clickTab = async (page, index, label) => {
  await page.locator('.n-tabs-tab').nth(index).click()
  if (label) await page.locator('.n-tabs-tab--active').filter({ hasText: label }).waitFor()
}

const openEditorSidebar = async (page) => {
  await page.locator('button').filter({ hasText: '☰' }).click()
  await page.waitForFunction(() => {
    const sidebar = document.querySelector('aside')
    return !!sidebar && sidebar.getBoundingClientRect().left >= 0
  })
}

const tabs = (view, states) => [
  { id: view, view },
  // The first tab is the default view and has already been captured as `id: view`.
  ...states.slice(1).map(([slug, label], index) => ({
    id: `${view}-${slug}`,
    view,
    setup: (page) => clickTab(page, index + 1, label),
  })),
]

// Views that only exist for a signed-in account; guests see a login prompt instead.
export const LOGIN_REQUIRED = new Set(['Notifications', 'Friends', 'Settings', 'Editor'])

export const SCREENS = {
  Home: [{ id: 'Home', view: 'Home' }],
  BlackHole: [{ id: 'BlackHole', view: 'BlackHole' }],
  WorkList: [{ id: 'WorkList', view: 'WorkList' }],
  ExperimentSummary: tabs('ExperimentSummary', [
    ['intro', '简介'],
    ['comments', '评论'],
  ]),
  Notifications: tabs('Notifications', [
    ['all', '全部'],
    ['system', '系统消息'],
    ['comments', '回复和评论'],
    ['friends', '关注和粉丝'],
    ['works', '作品'],
    ['admin', '管理通知'],
  ]),
  Friends: tabs('Friends', [
    ['following', '关注'],
    ['follower', '粉丝'],
    ['volunteers', '志愿者'],
    ['editors', '编辑和管理员'],
    ['retired', '荣休编辑'],
    ['blocked', '小黑屋'],
  ]),
  Profile: tabs('Profile', [
    ['works', '作品'],
    ['comments', '留言板'],
  ]),
  Settings: [{ id: 'Settings', view: 'Settings' }],
  Comments: [{ id: 'Comments', view: 'Comments' }],
  About: [{ id: 'About', view: 'About' }],
  NotFound: [{ id: 'NotFound', view: 'NotFound' }],
  CircuitLab: [{ id: 'CircuitLab', view: 'CircuitLab' }],
  ElectromagnetismLab: [{ id: 'ElectromagnetismLab', view: 'ElectromagnetismLab' }],
  Editor: [
    { id: 'Editor', view: 'Editor' },
    { id: 'Editor-sidebar', view: 'Editor', setup: openEditorSidebar },
    {
      id: 'Editor-experiment-list',
      view: 'Editor',
      setup: async (page) => {
        await openEditorSidebar(page)
        await page.locator('aside').getByRole('button', { name: '实验', exact: true }).click()
      },
    },
    {
      id: 'Editor-work',
      view: 'Editor',
      // Opens the account's first work; accounts without works have no work editor to show.
      setup: async (page) => {
        await openEditorSidebar(page)
        const work = page.locator('aside [class*="work-item"]').first()
        if (!(await work.count())) return false
        await work.click()
        await page.locator('.md-editor').waitFor()
        return true
      },
    },
  ],
  LoginDialog: [
    {
      id: 'LoginDialog',
      view: 'Home',
      setup: async (page) => {
        await page.locator('#home .user').click()
        await page.getByRole('dialog').waitFor()
      },
    },
  ],
  CookieNotice: [
    {
      id: 'CookieNotice',
      view: 'Home',
      setup: async (page) => {
        await page.locator('aside[role="status"]').waitFor()
      },
    },
  ],
}

export const screensFor = (view) => SCREENS[view] ?? []
