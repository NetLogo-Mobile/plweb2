// Known view states captured for each affected route. Keep this registry in sync
// with new tabs/dialogs: file changes locate a route, and every known state of that
// route is rendered so changes outside the first viewport or initial tab are visible.
// Screenshot ids are `<View>-<state>` (or a standalone popup name). A setup that
// returns false skips the state when the live account has nothing to show for it.

const clickNotification = async (page, label) => {
  const tab = { name: label, exact: true }
  await page.getByRole('tab', tab).click()
  await page.getByRole('tab', { ...tab, selected: true }).waitFor()
}

const filterFriends = async (page, label) => {
  const filter = page.getByTestId('friends-filter')
  await filter.click()
  await page.getByRole('dialog').getByRole('button', { name: label, exact: true }).click()
  await filter.getByText(label, { exact: true }).waitFor()
}

const clickTab = async (page, label) => {
  await page.locator('.n-tabs-tab').filter({ hasText: label }).click()
  await page.locator('.n-tabs-tab--active').filter({ hasText: label }).waitFor()
}

const openEditorSidebar = async (page) => {
  await page.locator('button').filter({ hasText: '☰' }).click()
  await page.waitForFunction(() => {
    const sidebar = document.querySelector('aside')
    return !!sidebar && sidebar.getBoundingClientRect().left >= 0
  })
}

// The default state is already captured under the view name.
const categories = (view, select, states, includeDefault = true) => [
  ...(includeDefault ? [{ id: view, view }] : []),
  ...Object.entries(states).map(([slug, label]) => ({
    id: `${view}-${slug}`,
    view,
    setup: (page) => select(page, label),
  })),
]

// Views that only exist for a signed-in account; guests see a login prompt instead.
export const LOGIN_REQUIRED = new Set(['Notifications', 'Friends', 'Settings', 'Editor'])

export const SCREENS = {
  Home: [{ id: 'Home', view: 'Home' }],
  BlackHole: [{ id: 'BlackHole', view: 'BlackHole' }],
  WorkList: [{ id: 'WorkList', view: 'WorkList' }],
  ExperimentSummary: categories('ExperimentSummary', clickTab, { comments: '评论' }),
  Notifications: categories('Notifications', clickNotification, {
    system: '系统消息',
    comments: '回复和评论',
    friends: '关注和粉丝',
    works: '作品',
    admin: '管理通知',
  }),
  Friends: categories(
    'Friends',
    filterFriends,
    {
      editors: '编辑和管理员',
      blocked: '小黑屋',
    },
    false,
  ),
  Profile: [
    ...categories('Profile', clickTab, { comments: '留言板', followers: '粉丝' }),
    {
      id: 'Profile-own',
      view: 'Profile',
      own: true,
      setup: (page) => page.getByRole('button', { name: '基本信息', exact: true }).waitFor(),
    },
    ...Object.entries({ basic: '基本信息', security: '安全中心' }).map(([key, name]) => ({
      id: `Profile-${key}`,
      view: 'Profile',
      own: true,
      setup: async (page) => {
        await page.getByRole('button', { name, exact: true }).click()
        await page.getByRole('dialog', { name, exact: true }).waitFor()
      },
    })),
  ],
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

export function routeFor(shot, routes, session) {
  if (!session && (shot.own || LOGIN_REQUIRED.has(shot.view))) return null
  return shot.own ? `/u/${encodeURIComponent(session.user.ID)}` : routes[shot.view]
}
