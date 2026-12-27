// Previews render whatever the live community API returns for the CI account.
// Credentials come from repository secrets; without them the pages are captured as a guest.
const API_TARGET = process.env.API_TARGET || 'https://physics-api-cn.turtlesim.com'
// The API only accepts hexadecimal device identifiers.
const DEVICE_ID = '0d1a760b44023875d2123f2cfcb56dad'
const GUEST_AUTH_CODE = 'IKuoMliVTbXte15U7H8ROjaA2CQk96fh'

async function post(path, body, session) {
  const response = await fetch(`${API_TARGET}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-API-Version': '2502',
      'x-API-AuthCode': session?.authCode || GUEST_AUTH_CODE,
      ...(session ? { 'x-API-Token': session.token } : {}),
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(30000),
  })
  const result = await response.json()
  if (!response.ok || result.Status !== 200) {
    throw new Error(`${path} failed: ${result.Message || response.status}`)
  }
  return result
}

/** Signs in once per run; the issued token stays valid for every captured page. */
export async function signIn() {
  const email = process.env.PLWEB_EMAIL
  const password = process.env.PLWEB_PASSWORD
  if (!email || !password) return null
  const result = await post(
    '/Users/Authenticate',
    {
      Login: email,
      Password: password,
      Version: 2411,
      Device: { Identifier: DEVICE_ID, Language: 'Chinese' },
    },
    null,
  )
  const user = result.Data?.User
  if (!result.Token || !user?.ID) throw new Error('Sign-in returned no account session')
  return { token: result.Token, authCode: result.AuthCode || '', user }
}

/**
 * Picks real content for the detail routes: the first featured experiment that has
 * comments, and its author. Falls back to the signed-in account for the profile.
 */
export async function sampleContent(session) {
  const library = await post(
    '/Contents/GetLibrary',
    { Identifier: 'Homepage', Language: 'Chinese' },
    session,
  )
  const summaries = (library.Data?.Blocks ?? []).flatMap((block) => block.Summaries ?? [])
  const experiment = summaries.find((item) => item.Category === 'Experiment' && item.Comments > 0)
  if (!experiment) throw new Error('The homepage library has no commented experiment to preview')
  return { experimentId: experiment.ID, userId: experiment.User?.ID || session?.user.ID }
}

// `%experiment%` and `%user%` are replaced with live ids by resolveRoutes.
export const routes = {
  Home: '/',
  BlackHole: '/b',
  Notifications: '/n',
  ExperimentSummary: '/p/Experiment/%experiment%',
  CircuitLab: '/lab',
  ElectromagnetismLab: '/lab/electromagnetism',
  Comments: `/c/Experiment/%experiment%/Preview`,
  Profile: '/u/%user%',
  Friends: '/f',
  WorkList: `/l/${btoa(JSON.stringify({ Category: 'Experiment' }))}`,
  Settings: '/s',
  Editor: '/e',
  About: '/about',
  NotFound: '/missing-page',
}

export const resolveRoutes = ({ experimentId, userId }) =>
  Object.fromEntries(
    Object.entries(routes).map(([view, path]) => [
      view,
      path.replaceAll('%experiment%', experimentId).replaceAll('%user%', userId),
    ]),
  )

/**
 * Restores the account session before the app boots, exactly as the login flow stores it.
 * The login dialog and the cookie notice keep their own signed-out and consent states.
 */
export async function prepare(page, session, name) {
  await page.addInitScript(
    ({ user, name }) => {
      if (window !== window.top) return
      const store = (key, value, maxAgeMs) =>
        localStorage.setItem(key, JSON.stringify({ value, time: Date.now(), maxAgeMs }))
      if (name !== 'CookieNotice') store('cookieConsent', true)
      if (name === 'LoginDialog' || !user) return
      store(
        'userAuthInfo',
        { token: user.token, authCode: user.authCode, userId: user.id },
        2592000000,
      )
      store('userInfo', user.profile)
    },
    {
      name,
      user: session && {
        token: session.token,
        authCode: session.authCode,
        id: session.user.ID,
        profile: session.user,
      },
    },
  )
  await observeApi(page)
}

// Pages load data at their own pace and lists fetch more while scrolling, so readiness is
// "no API request in flight for a while" rather than fixed text or a fixed delay.
const observed = new WeakMap()

async function observeApi(page) {
  const state = { pending: 0, settledAt: Date.now() }
  observed.set(page, state)
  const isApi = (request) => new URL(request.url()).pathname.startsWith('/api/')
  page.on('request', (request) => {
    if (isApi(request)) {
      state.pending++
      state.settledAt = Infinity
    }
  })
  const done = (request) => {
    if (isApi(request)) {
      state.pending--
      if (state.pending <= 0) state.settledAt = Date.now()
    }
  }
  page.on('requestfinished', done)
  page.on('requestfailed', done)
}

export async function waitForApiIdle(page, quietMs = 800, timeout = 30000) {
  const deadline = Date.now() + timeout
  const state = observed.get(page)
  while (Date.now() < deadline) {
    if (state.pending <= 0 && Date.now() - state.settledAt >= quietMs) return
    await page.waitForTimeout(100)
  }
  throw new Error(`API requests did not settle within ${timeout}ms`)
}
