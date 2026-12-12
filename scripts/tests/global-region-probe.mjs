/**
 * Probe the CN/Global regions for an account: where it can sign in, and whether it can
 * switch region. Used to decide how the E2E suite should authenticate against the Global
 * region (see docs/Global-Region-E2E.md). Credentials come from the environment and are
 * never logged.
 *
 * Usage:
 *   PLWEB_LOGIN=you@example.com PLWEB_PASSWORD=**** node scripts/tests/global-region-probe.mjs
 */

const CN = 'https://physics-api-cn.turtlesim.com'
const US = 'https://physics-api-us.turtlesim.com'
const DEVICE = '0d1a760b44023875d2123f2cfcb56dad'
// The API sits behind Cloudflare, which rejects requests without browser-like headers.
const BASE_HEADERS = {
  'Content-Type': 'application/json',
  'User-Agent': 'Mozilla/5.0',
  Origin: 'https://www.turtlesim.com',
  Referer: 'https://www.turtlesim.com/',
  'x-API-Version': '2502',
}

const login = process.env.PLWEB_LOGIN
const password = process.env.PLWEB_PASSWORD
if (!login || !password) {
  console.error('Set PLWEB_LOGIN and PLWEB_PASSWORD')
  process.exit(2)
}

async function safe(fn, label) {
  try {
    return await fn()
  } catch (error) {
    const reason = error?.name || (error instanceof Error ? error.name : 'Error')
    console.log(`${label}: request failed (${reason}) — region may be unreachable/banned`)
    return null
  }
}

async function authenticate(base) {
  const body = {
    Login: login,
    Password: password,
    Version: 2411,
    Device: { Identifier: DEVICE, Language: 'Chinese' },
  }
  const res = await fetch(`${base}/Users/Authenticate`, {
    method: 'POST',
    headers: BASE_HEADERS,
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  })
  const data = await res.json().catch(() => ({}))
  const user = data?.Data?.User || {}
  return {
    http: res.status,
    status: data.Status,
    message: data.Message,
    userId: user.ID,
    nickname: user.Nickname,
    token: res.headers.get('x-api-token') || data.Token || null,
    authCode: res.headers.get('x-api-authcode') || data.AuthCode || null,
  }
}

async function switchRegion(base, token, authCode, region, transfer) {
  const res = await fetch(`${base}/Users/SwitchRegion`, {
    method: 'POST',
    headers: { ...BASE_HEADERS, 'x-API-Token': token, 'x-API-AuthCode': authCode },
    body: JSON.stringify({ Region: region, Transfer: transfer }),
    signal: AbortSignal.timeout(15000),
  })
  const data = await res.json().catch(() => ({}))
  return {
    http: res.status,
    status: data.Status,
    message: data.Message,
    hasToken: !!data?.Data?.Token,
  }
}

function summarize(label, r) {
  console.log(
    `${label}: http=${r.http} status=${r.status} msg=${r.message ?? ''} ` +
      `user=${r.userId ?? '-'} nick=${r.nickname ?? '-'} token=${r.token ? 'yes' : 'no'}`,
  )
}

const [cn, us] = await Promise.all([
  safe(() => authenticate(CN), 'CN login'),
  safe(() => authenticate(US), 'US login'),
])
if (cn) summarize('CN login', cn)
if (us) summarize('US login', us)

if (cn?.token) {
  console.log('--- attempt CN -> US switch ---')
  const sw = await safe(() => switchRegion(CN, cn.token, cn.authCode, 'US', true), 'switch US')
  if (sw)
    console.log(`switch US (Transfer): http=${sw.http} status=${sw.status} msg=${sw.message ?? ''}`)
  const after = await safe(() => authenticate(US), 'US login after switch')
  if (after) summarize('US login after switch', after)
}
