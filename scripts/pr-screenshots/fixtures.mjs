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
const itemId = (index) => ID.slice(0, -2) + String(index).padStart(2, '0')
const baseTitles = [
  '探索电磁感应',
  '小灯泡的串联与并联',
  '设计一个计数器',
  '用示波器观察交流电',
  '电阻的测量',
  '磁场中的小磁针',
]
const paragraphs = [
  '移动磁铁，观察线圈中电流的方向和大小。',
  '改变磁铁进入和离开线圈的速度，比较感应电流的变化。',
  '把线圈匝数增加一倍，记录小灯泡的亮度。',
  '调换线圈两端接线，观察电流表指针偏转方向。',
  '保持其他条件不变，尝试使用不同磁极。',
  '记录每一次实验数据，整理成表格并进行比较。',
]
const longDescription = Array.from(
  { length: 18 },
  (_, index) =>
    `${index + 1}. ${paragraphs[index % paragraphs.length]} 重复第 ${Math.floor(index / paragraphs.length) + 1} 组观察。`,
)
const tiles = Array.from({ length: 18 }, (_, index) => ({
  ID: itemId(index),
  ContentID: ID,
  Category: 'Experiment',
  Subject: baseTitles[index] ?? `实验示例 ${index + 1}`,
  User,
  Image: -1,
  Tags: ['精选'],
  Description: paragraphs,
  Comments: 18,
  Visits: 128,
  Stars: 16,
  Supports: 3,
  Coauthors: [],
  Language: 'Chinese',
  Type: 0,
}))
const Relations = Array.from({ length: 18 }, (_, index) => ({
  User: { ...User, ID: itemId(index), Nickname: `同好 ${index + 1}` },
}))
const Comments = Array.from({ length: 18 }, (_, index) => ({
  ID: itemId(index),
  UserID: index === 0 ? User.ID : itemId(index),
  Nickname: index % 2 ? `同好 ${index}` : User.Nickname,
  Content: `实验观察 ${index + 1}：${paragraphs[index % paragraphs.length]}`,
  Flags: [],
}))
const Messages = Array.from({ length: 18 }, (_, index) => ({
  ID: itemId(index),
  CategoryID: 1,
  Fields: { Content: `欢迎来到物理实验室！示例通知 ${index + 1}` },
  Handled: 0,
  Numbers: {},
  TargetID: '',
  TemplateID: '',
  Timestamp: 1722300000,
  Unread: 1,
  UserNames: [],
  Users: [],
}))
const Library = {
  Blocks: [
    { Header: '精选作品', TargetLink: 'experiment://', Summaries: tiles },
    {
      $type: 'Quantum.Models.Contents.TopicBlock, Quantum Models',
      Subject: '电路专题',
      TargetLink: 'experiment://',
      AuxiliaryText: '探索物理实验室',
      Summaries: tiles.slice(0, 3),
    },
    { Header: '最新实验', TargetLink: 'experiment://', Summaries: tiles },
  ],
}
const data = {
  Authenticate: { User, Library },
  GetLibrary: Library,
  GetUser: {
    User,
    Relation: 1,
    Statistic: {
      Cover: tiles[0],
      CommentCount: 18,
      ExperimentCount: 18,
      FollowerCount: 12,
      FollowingCount: 8,
    },
  },
  GetProfile: { Experiments: { Experiment: tiles } },
  GetRelations: { $values: Relations },
  QueryExperiments: { $values: tiles },
  GetSummary: { ...tiles[0], ID, Description: longDescription },
  GetComments: { Comments },
  GetMessages: { Templates: [], Messages },
}

// Wait for rendered fixture data rather than network silence (background work can continue).
export const readyText = {
  Home: tiles[0].Subject,
  BlackHole: tiles[0].Subject,
  WorkList: tiles[0].Subject,
  ExperimentSummary: tiles[0].Subject,
  Profile: User.Nickname,
  Friends: Relations[0].User.Nickname,
  Notifications: Messages[0].Fields.Content,
  Comments: Comments[0].Content,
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
      const endpoint = url.pathname.split('/').pop()
      const body = route.request().postDataJSON?.() ?? {}
      const skip = Number(body.Skip ?? body.Query?.Skip ?? 0)
      // Stop infinite lists after their first page so each preview stays finite.
      const exhausted = {
        GetMessages: { Templates: [], Messages: [] },
        GetComments: { Comments: [] },
        GetRelations: { $values: [] },
        QueryExperiments: { $values: [] },
      }[endpoint]
      const Data = skip > 0 && exhausted ? exhausted : (data[endpoint] ?? null)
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
