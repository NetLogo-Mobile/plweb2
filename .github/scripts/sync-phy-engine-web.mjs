import { execFileSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const portal = 'NetLogo-Mobile/plweb2'
const source = 'wsxiaolin/Phy-Engine-Web'
const path = 'vendor/phy-engine-web'
const prefix = 'automation/phy-engine-web/'
const url = `https://github.com/${source}`

function requireState(condition, message) {
  if (!condition) throw new Error(message)
}

function sha(value) {
  requireState(typeof value === 'string' && /^[0-9a-f]{40}$/.test(value) && !/^0+$/.test(value), 'Invalid SHA')
  return value
}

// Never send installation credentials to the upstream API or follow a repository redirect.
function api(repo, token) {
  return async (route, data, method = data ? 'POST' : 'GET') => {
    const graphql = route === '/graphql'
    if (graphql) requireState(repo === portal && token && method === 'POST', 'Expected the portal App')
    const url = graphql ? 'https://api.github.com/graphql' : `https://api.github.com/repos/${repo}${route}`
    const response = await fetch(url, {
      method,
      headers: {
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: data && JSON.stringify(data),
      redirect: 'error',
      signal: AbortSignal.timeout(30000),
    })
    requireState(response.ok, `${method} ${repo}${route}: HTTP ${response.status}`)
    return response.json()
  }
}

export function readPin(git) {
  // Deliberately fail closed on additional stanzas, duplicate keys or overrides.
  const expected = `[submodule "${path}"]\n\tpath = ${path}\n\turl = ${url}.git`
  requireState(git('show', 'HEAD:.gitmodules').trimEnd() === expected, 'Review unexpected .gitmodules changes')
  const entry = git('ls-tree', 'HEAD', '--', path)
  return sha(/^160000 commit ([0-9a-f]{40})\tvendor\/phy-engine-web\n$/.exec(entry)?.[1])
}

async function tip(request, branch = 'main') {
  const result = await request(`/git/ref/heads/${branch}`)
  requireState(result.ref === `refs/heads/${branch}` && result.object.type === 'commit', 'Invalid branch ref')
  return sha(result.object.sha)
}

async function forward(request, from, to) {
  const result = await request(`/compare/${from}...${to}?per_page=1`)
  requireState(result.status === 'ahead' && result.behind_by === 0 && result.ahead_by > 0 &&
    result.merge_base_commit.sha === from, 'Refusing rollback or divergent history')
}

export async function plan(upstream, pin) {
  sha(pin)
  const repo = await upstream('')
  requireState(repo.full_name === source && repo.visibility === 'public' && !repo.archived &&
    !repo.disabled && repo.default_branch === 'main', 'Unexpected upstream repository or default branch')
  const target = await tip(upstream)
  if (pin === target) return null
  await forward(upstream, pin, target)
  return { pin, target }
}

const message = (pin, target, base) =>
  `chore: pin Phy-Engine-Web to ${target}\n\nPortal base: ${base}\n${url}/compare/${pin}...${target}`

async function pending(request, branch) {
  // An unrelated edit to main's pin must not leave us managing competing PRs.
  let found
  for (let page = 1; ; page++) {
    const results = await request(`/pulls?state=open&per_page=100&page=${page}`)
    for (const pr of results) {
      if (pr.head.repo?.full_name !== portal || !pr.head.ref.startsWith(prefix)) continue
      requireState(!found && pr.head.ref === branch, 'Resolve conflicting editor sync PRs manually')
      found = pr
    }
    if (results.length < 100) return found
  }
}

function checkPull(pr, bot, branch, head, base) {
  requireState(Number.isSafeInteger(pr.number) && pr.number > 0 && pr.state === 'open' && !pr.draft &&
    pr.user.type === 'Bot' && pr.user.login === bot && pr.head.repo.full_name === portal &&
    pr.head.ref === branch && pr.head.sha === head && pr.base.repo.full_name === portal &&
    pr.base.ref === 'main' && pr.base.sha === base, 'Unexpected or changed sync PR; refusing to modify it')
}

async function previous(request, upstream, { bot, base, pin, target }, head) {
  const commit = await request(`/commits/${head}`)
  const prior = sha(commit.commit.message.slice(-40))
  // Compare the full PR against its merge base, not just the last bot commit.
  const diff = await request(`/compare/${base}...${head}?per_page=1`)
  const parent = sha(diff.merge_base_commit.sha)
  requireState(commit.sha === head && commit.author?.login === bot && commit.committer?.login === bot &&
    commit.commit.verification?.verified && commit.commit.message === message(pin, prior, parent),
    'Unexpected sync commit or rewritten main; refusing to take over')
  const file = diff.files[0]
  requireState(diff.files.length === 1 && file.filename === path && file.status === 'modified',
    'Sync PR contains other changes')
  const tree = await request(`/git/trees/${sha(commit.commit.tree.sha)}?recursive=1`)
  const link = tree.tree.find(entry => entry.path === path)
  requireState(!tree.truncated && link?.type === 'commit' && link.mode === '160000' && link.sha === prior,
    'Unexpected gitlink on the sync branch')
  if (prior !== target) await forward(upstream, prior, target)
  return { prior, parent, parents: commit.parents }
}

// A push by a writer need not cancel GitHub's native auto-merge. Never carry a
// request for the old OID onto a new one, even when opt-in has since been removed.
async function releaseOldHead(request, number, bot, branch, head, base) {
  const current = await request(`/pulls/${number}`)
  checkPull(current, bot, branch, head, base)
  if (current.auto_merge === null) return
  const owner = current.auto_merge?.enabled_by
  requireState(owner?.type === 'Bot' && owner.login === bot && current.node_id,
    'Auto-merge owner is unknown or not this App; do not move the branch')
  const result = await request('/graphql', {
    query: `mutation($id: ID!) {
      disablePullRequestAutoMerge(input: { pullRequestId: $id }) { pullRequest { number } }
    }`,
    variables: { id: current.node_id },
  })
  requireState(!result.errors && result.data?.disablePullRequestAutoMerge?.pullRequest?.number === number,
    'Could not confirm cancellation of the old auto-merge request')
}

export async function publish(request, upstream, options) {
  const { bot, pin, target, base } = options
  sha(pin)
  sha(target)
  sha(base)
  requireState(bot?.endsWith('[bot]') && bot.length > 5 && pin !== target, 'Invalid sync parameters')
  const branch = prefix + pin
  const pr = await pending(request, branch)
  const oldHead = pr && sha(pr.head.sha)
  let parents = [base]
  let head
  if (pr) {
    checkPull(pr, bot, branch, oldHead, base)
    const { prior, parent } = await previous(request, upstream, options, oldHead)
    if (parent === base && prior === target) head = oldHead
    // Fast-forward the existing branch, incorporating unrelated main changes as a second parent.
    parents = parent === base ? [oldHead] : [oldHead, base]
  } else {
    const closed = await request(`/pulls?state=closed&head=NetLogo-Mobile:${branch}&per_page=1`)
    if (closed.length) {
      console.log('A maintainer closed the PR for this pin. Not reopening it.')
      return null
    }
    // An earlier run might have created the ref but lost the PR response. Only reuse an
    // exact, signed, single-commit proposal; never move a ref without its matching open PR.
    const refs = await request(`/git/matching-refs/heads/${branch}`)
    const orphan = refs.find(item => item.ref === `refs/heads/${branch}`)
    if (orphan) {
      head = sha(orphan.object.sha)
      const saved = await previous(request, upstream, options, head)
      requireState(saved.prior === target && saved.parent === base && saved.parents.length === 1 &&
        saved.parents[0].sha === base, 'Review the orphaned editor branch manually')
    }
  }

  async function checkRefs() {
    requireState(await tip(request) === base && await tip(upstream) === target, 'main moved; run again')
  }

  await checkRefs()
  if (!head) {
    const main = await request(`/git/commits/${base}`)
    const tree = await request('/git/trees', {
      base_tree: sha(main.tree.sha),
      tree: [{ path, mode: '160000', type: 'commit', sha: target }],
    })
    const commit = await request('/git/commits', { message: message(pin, target, base), tree: sha(tree.sha), parents })
    head = sha(commit.sha)
    await checkRefs()
    if (pr) {
      await releaseOldHead(request, pr.number, bot, branch, oldHead, base)
      await checkRefs()
      const current = await request(`/pulls/${pr.number}`)
      checkPull(current, bot, branch, oldHead, base)
      requireState(current.auto_merge === null, 'Auto-merge still enabled or unknown; refusing to move the branch')
      requireState(await tip(request, branch) === oldHead, 'Sync branch moved')
      await request(`/git/refs/heads/${branch}`, { sha: head, force: false }, 'PATCH')
    } else {
      // Atomic create only: do not update a branch that appeared after discovery.
      await request('/git/refs', { ref: `refs/heads/${branch}`, sha: head })
    }
  }

  requireState(await tip(request, branch) === head, 'Sync branch moved')
  const pull = pr ? await request(`/pulls/${pr.number}`) : await request('/pulls', {
    base: 'main',
    head: branch,
    title: 'chore: update the pinned Phy-Engine-Web editor',
    body: `Only the \`${path}\` gitlink should change. See the latest commit for the exact upstream comparison. ` +
      'Review the same-origin editor, its build scripts and LFS assets, and require the portal PR checks.',
  })
  checkPull(pull, bot, branch, head, base)
  console.log(`Editor PR #${pull.number}: ${pin} -> ${target} (${head})`)
  return { pr: pull.number, head, branch }
}

if (fileURLToPath(import.meta.url) === process.argv[1]) {
  const env = process.env
  requireState(env.GITHUB_REPOSITORY === portal && env.GITHUB_REF === 'refs/heads/main', 'Not portal main')
  const upstream = api(source)
  let output
  if (process.argv[2] === 'plan') {
    const git = (...args) => execFileSync('git', args, { encoding: 'utf8' })
    requireState(git('rev-parse', 'HEAD').trim() === sha(env.GITHUB_SHA), 'Wrong portal checkout')
    output = await plan(upstream, readPin(git))
    if (!output) console.log('Editor is up to date.')
  } else {
    requireState(process.argv[2] === 'publish' && env.GH_TOKEN, 'Missing sync command or App token')
    output = await publish(api(portal, env.GH_TOKEN), upstream, {
      pin: env.SYNC_PIN, target: env.SYNC_TARGET, base: env.GITHUB_SHA, bot: env.SYNC_BOT,
    })
  }
  for (const [key, value] of Object.entries(output ?? {})) appendFileSync(env.GITHUB_OUTPUT, `${key}=${value}\n`)
}
