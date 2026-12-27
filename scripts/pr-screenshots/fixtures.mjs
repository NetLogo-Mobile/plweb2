// Synthetic community data only. Never sign in to a real account or expose a user's inbox.
const User = {
  ID: '6666ff550b5f97d6e49d12d7',
  Nickname: '小小实验室',
  Avatar: 0,
  Verification: 'user',
  Signature: '记录有趣的物理实验。',
  Level: 5,
  Gold: 100,
  Diamond: 50,
  Experience: 1200,
  Prestige: 30,
  Decoration: 0,
  Fragment: 10,
  Subscription: 0,
  Regions: [],
  Socials: {},
}
const ID = '66a84559744ed757b46f8917'
const titles = [
  '探索电磁感应',
  '小灯泡的串联与并联',
  '设计一个计数器',
  '用示波器观察交流电',
  '电阻的测量',
  '磁场中的小磁针',
]
const Summaries = titles.map((Subject, index) => ({
  ID: ID.slice(0, -1) + index,
  ContentID: ID,
  Category: 'Experiment',
  Subject,
  User,
  Image: -1,
  Tags: ['精选'],
  Description: ['移动磁铁，观察线圈中电流的方向和大小。'],
  Comments: 1,
  Visits: 128,
  Stars: 16,
  Supports: 3,
  Coauthors: [],
  Language: 'Chinese',
  Type: 0,
}))
const Library = {
  Blocks: [
    { Header: '精选作品', TargetLink: 'experiment://', Summaries },
    {
      $type: 'Quantum.Models.Contents.TopicBlock, Quantum Models',
      Subject: '电路专题',
      TargetLink: 'experiment://',
      AuxiliaryText: '探索物理实验室',
      Summaries: Summaries.slice(0, 3),
    },
    { Header: '最新实验', TargetLink: 'experiment://', Summaries },
  ],
}
const data = {
  Authenticate: { User, Library },
  GetLibrary: Library,
  GetUser: {
    User,
    Relation: 1,
    Statistic: {
      Cover: Summaries[0],
      CommentCount: 1,
      ExperimentCount: 6,
      FollowerCount: 12,
      FollowingCount: 8,
    },
  },
  GetProfile: { Experiments: { Experiment: Summaries } },
  GetRelations: { $values: [{ User }] },
  QueryExperiments: { $values: Summaries },
  GetSummary: { ...Summaries[0], ID },
  GetComments: {
    Comments: [
      {
        ID,
        UserID: User.ID,
        Nickname: User.Nickname,
        Content: '试试改变线圈匝数，看看有什么不同。',
        Flags: [],
      },
    ],
  },
  GetMessages: {
    Templates: [],
    Messages: [
      {
        ID,
        CategoryID: 1,
        Fields: { Content: '欢迎来到物理实验室！' },
        Handled: 0,
        Numbers: {},
        TargetID: '',
        TemplateID: '',
        Timestamp: 1722300000,
        Unread: 1,
        UserNames: [],
        Users: [],
      },
    ],
  },
}

// Wait for rendered fixture data rather than network silence (background work can continue).
export const readyText = {
  Home: titles[0],
  BlackHole: titles[0],
  WorkList: titles[0],
  ExperimentSummary: titles[0],
  Profile: User.Nickname,
  Friends: User.Nickname,
  Notifications: data.GetMessages.Messages[0].Fields.Content,
  Comments: data.GetComments.Comments[0].Content,
}

export const routes = {
  Home: '/',
  BlackHole: '/b',
  Notifications: '/n',
  ExperimentSummary: `/p/Experiment/${ID}`,
  CircuitLab: '/lab',
  ElectromagnetismLab: '/lab/electromagnetism',
  Comments: `/c/Experiment/${ID}/Preview`,
  Profile: `/u/${User.ID}`,
  Friends: '/f',
  WorkList: `/l/${btoa(JSON.stringify({ Category: 'Experiment' }))}`,
  Settings: '/s',
  Editor: '/e',
  About: '/about',
  NotFound: '/missing-page',
}

export async function prepare(page, origin, name) {
  await page.addInitScript(
    ({ user, name }) => {
      if (window !== window.top) return
      window.__DISABLE_REQUEST_THROTTLE__ = true
      const store = (key, value) =>
        localStorage.setItem(key, JSON.stringify({ value, time: Date.now(), maxAgeMs: 3600000 }))
      if (name !== 'CookieNotice') store('cookieConsent', true)
      if (name === 'LoginDialog') return
      store('userInfo', user)
      store('userAuthInfo', { token: 'preview-only', authCode: 'preview-only', userId: user.ID })
    },
    { user: User, name },
  )
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.origin !== origin) return route.abort()
    if (url.pathname.startsWith('/api/')) {
      if (name === 'LoginDialog' && url.pathname.endsWith('/Authenticate')) {
        return route.fulfill({ json: { Status: 200, Data: { Library } } })
      }
      const Data = data[url.pathname.split('/').pop()] ?? null
      return route.fulfill({
        json: { Status: 200, Message: '', Data, Token: 'preview-only', AuthCode: 'preview-only' },
      })
    }
    if (url.pathname.startsWith('/static/')) {
      return route.fulfill({
        path: url.pathname.includes('/avatars/')
          ? 'public/assets/user/default-avatar.png'
          : 'public/assets/messages/Experiment-Default.png',
      })
    }
    return route.continue()
  })
}
