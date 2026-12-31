import assert from 'node:assert/strict'
import test from 'node:test'
import { plan, publish, readPin } from './sync-phy-engine-web.mjs'

const pin = 'a'.repeat(40)
const target = 'b'.repeat(40)
const base = 'c'.repeat(40)
const head = 'd'.repeat(40)
const older = 'e'.repeat(40)
const prior = 'f'.repeat(40)
const branch = `automation/phy-engine-web/${pin}`
const bot = 'sync-app[bot]'
const path = 'vendor/phy-engine-web'
const repo = { full_name: 'NetLogo-Mobile/plweb2' }
const source = { full_name: 'wsxiaolin/Phy-Engine-Web', visibility: 'public', default_branch: 'main' }
const ref = (name, sha) => ({ ref: `refs/heads/${name}`, object: { type: 'commit', sha } })
const ahead = sha => ({ status: 'ahead', ahead_by: 1, behind_by: 0, merge_base_commit: { sha } })

test('only the expected gitlink and the exact single trusted submodule are accepted', () => {
  const config = `[submodule "${path}"]\n\tpath = ${path}\n\turl = https://github.com/wsxiaolin/Phy-Engine-Web.git\n`
  const entry = `160000 commit ${pin}\t${path}\n`
  const fixture = (modules, link = entry) => readPin(command => command === 'show' ? modules : link)
  assert.equal(fixture(config), pin)
  assert.throws(() => fixture(config.replace('wsxiaolin', 'other')))
  assert.throws(() => fixture(config + '\turl = https://example.org/other.git\n'))
  assert.throws(() => fixture(config, entry.replace('160000 commit', '100644 blob')))
  assert.throws(() => fixture(config, entry.replace(pin, 'HEAD')))
})

test('only a strict forward update on the public default main yields a proposal', async () => {
  const inspect = (repository, next, comparison) => plan(async route => {
    if (!route) return repository
    if (route === '/git/ref/heads/main') return ref('main', next)
    assert.equal(route, `/compare/${pin}...${next}?per_page=1`)
    return comparison
  }, pin)
  assert.equal(await inspect(source, pin), null)
  assert.deepEqual(await inspect(source, target, ahead(pin)), { pin, target })
  for (const change of [{ visibility: 'private' }, { default_branch: 'dev' }, { archived: true }, { full_name: 'moved' }]) {
    await assert.rejects(inspect({ ...source, ...change }, target, ahead(pin)), /Unexpected upstream/)
  }
  await assert.rejects(inspect(source, 'HEAD'), /Invalid SHA/)
  await assert.rejects(inspect(source, target, ahead(older)), /rollback/)
  await assert.rejects(inspect(source, target, { ...ahead(pin), status: 'diverged' }), /divergent/)
})

// In-memory responses only. Unrecognized requests fail instead of reaching GitHub.
function fixture({ open = false, oldBase = base, oldPin = target, closed = false } = {}) {
  const writes = []
  const pull = {
    number: 42, node_id: 'PR42', auto_merge: null, state: 'open', draft: false, user: { type: 'Bot', login: bot },
    base: { ref: 'main', repo, sha: base }, head: { ref: branch, repo, sha: older },
  }
  const commit = {
    sha: older, parents: [{ sha: base }], author: { login: bot }, committer: { login: bot },
    commit: {
      tree: { sha: older }, verification: { verified: true },
      message: `chore: pin Phy-Engine-Web to ${oldPin}\n\nPortal base: ${oldBase}\nhttps://github.com/wsxiaolin/Phy-Engine-Web/compare/${pin}...${oldPin}`,
    },
  }
  const diff = { merge_base_commit: { sha: oldBase }, files: [{ filename: path, status: 'modified' }] }
  const upstream = async route => {
    if (route === '/git/ref/heads/main') return ref('main', target)
    assert.equal(route, `/compare/${oldPin}...${target}?per_page=1`)
    return ahead(oldPin)
  }
  const api = async (route, data, method) => {
    if (data) writes.push({ route, data, method })
    switch (route) {
      case '/pulls?state=open&per_page=100&page=1': return open ? [pull] : []
      case `/pulls?state=closed&head=NetLogo-Mobile:${branch}&per_page=1`: return closed ? [pull] : []
      case `/git/matching-refs/heads/${branch}`: return []
      case '/git/ref/heads/main': return ref('main', base)
      case `/git/ref/heads/${branch}`: return ref(branch, pull.head.sha)
      case `/commits/${older}`: return commit
      case `/compare/${base}...${older}?per_page=1`: return diff
      case `/git/trees/${older}?recursive=1`: return { tree: [{ path, type: 'commit', mode: '160000', sha: oldPin }] }
      case `/git/commits/${base}`: return { tree: { sha: base } }
      case '/git/trees': return { sha: target }
      case '/git/commits': return { sha: head }
      case '/git/refs':
      case `/git/refs/heads/${branch}`: pull.head.sha = data.sha; return {}
      case '/pulls':
      case '/pulls/42': return pull
      default: assert.fail(`Unexpected request: ${route}`)
    }
  }
  const run = (request = api, sourceApi = upstream) => publish(request, sourceApi, { bot, base, pin, target })
  return { api, run, writes, pull, commit, diff }
}

test('first run creates exactly one gitlink tree from main, a fresh branch and a main PR', async () => {
  const { run, writes } = fixture()
  assert.deepEqual(await run(), { pr: 42, head, branch })
  assert.deepEqual(writes.map(write => write.route), ['/git/trees', '/git/commits', '/git/refs', '/pulls'])
  assert.deepEqual(writes[0].data, { base_tree: base, tree: [{ path, mode: '160000', type: 'commit', sha: target }] })
  assert.deepEqual(writes[1].data.parents, [base])
  assert.deepEqual(writes[2].data, { ref: `refs/heads/${branch}`, sha: head })
  assert.equal(writes[3].data.base, 'main')
  assert.equal(writes[3].data.head, branch)
})

test('reruns expose only the verified open PR to the guard; closed PRs stay closed', async () => {
  const existing = fixture({ open: true })
  assert.deepEqual(await existing.run(), { pr: 42, head: older, branch })
  const closed = fixture({ closed: true })
  assert.equal(await closed.run(), null)
  assert.deepEqual([...existing.writes, ...closed.writes], [])
})

test('unmerged PR advances without force, incorporating changed main as a second parent', async () => {
  for (const oldBase of [base, '1'.repeat(40)]) {
    const { run, writes } = fixture({ open: true, oldPin: prior, oldBase })
    assert.deepEqual(await run(), { pr: 42, head, branch })
    assert.deepEqual(writes[1].data.parents, oldBase === base ? [older] : [older, base])
    assert.deepEqual(writes[2], { route: `/git/refs/heads/${branch}`, method: 'PATCH', data: { sha: head, force: false } })
    assert.equal(writes.length, 3)
  }
})

test('a changed head must drop the App queue even without a new auto-merge opt-in', async () => {
  for (const optIn of [true, false]) {
    const f = fixture({ open: true, oldPin: prior })
    f.pull.auto_merge = { enabled_by: { type: 'Bot', login: bot } }
    let cancelled = false
    const proposed = await f.run((route, data, method) => {
      if (route === '/graphql') {
        assert.match(data.query, /disablePullRequestAutoMerge/)
        assert.equal(data.variables.id, 'PR42')
        f.pull.auto_merge = null
        cancelled = true
        return { data: { disablePullRequestAutoMerge: { pullRequest: { number: 42 } } } }
      }
      if (method === 'PATCH') assert.ok(cancelled && f.pull.auto_merge === null)
      return f.api(route, data, method)
    })
    assert.equal(proposed.head, head)
    // Only the separate workflow opt-in can pass this fresh OID to the guard.
    const guardInput = optIn ? proposed.head : null
    assert.notEqual(guardInput, older)
    assert.equal(f.pull.auto_merge, null)
  }
})

test('foreign or unknown queues, failed cancellation and stale head races prevent ref updates', async () => {
  for (const issue of ['foreign', 'unknown', 'failed', 'still queued', 'moved']) {
    const f = fixture({ open: true, oldPin: prior })
    f.pull.auto_merge = { enabled_by: { type: 'Bot', login: issue === 'foreign' ? 'other[bot]' : bot } }
    if (issue === 'unknown') delete f.pull.auto_merge
    let mutations = 0
    await assert.rejects(f.run((route, ...args) => {
      if (route !== '/graphql') return f.api(route, ...args)
      mutations++
      if (issue === 'failed') return { errors: [{ message: 'denied' }] }
      if (issue === 'moved') { f.pull.auto_merge = null; f.pull.head.sha = target }
      return { data: { disablePullRequestAutoMerge: { pullRequest: { number: 42 } } } }
    }))
    assert.equal(mutations, ['foreign', 'unknown'].includes(issue) ? 0 : 1)
    assert.ok(!f.writes.some(w => w.method === 'PATCH'))
  }
})

test('foreign, unsigned, rewritten, edited and non-forward PRs fail before mutation', async () => {
  for (const change of [
    f => { f.pull.user.login = 'someone-else' },
    f => { f.pull.draft = true },
    f => { f.commit.commit.verification.verified = false },
    f => { f.commit.committer.login = 'someone-else' },
    f => { f.diff.merge_base_commit.sha = older },
    f => { f.diff.files.push({ filename: 'unexpected' }) },
  ]) {
    const f = fixture({ open: true, oldPin: prior })
    change(f)
    await assert.rejects(f.run(), /Unexpected|other changes/)
    assert.deepEqual(f.writes, [])
  }
  const f = fixture({ open: true, oldPin: prior })
  await assert.rejects(f.run(f.api, async () => ({ ...ahead(prior), status: 'behind' })), /rollback/)
  assert.deepEqual(f.writes, [])
})

test('only an exact signed orphan can resume at PR creation without moving the branch', async () => {
  for (const exact of [true, false]) {
    const f = fixture()
    if (!exact) f.commit.parents.push({ sha: prior })
    const resume = f.run((route, ...rest) => route === `/git/matching-refs/heads/${branch}`
      ? [ref(branch, older)] : f.api(route, ...rest))
    if (exact) {
      assert.deepEqual(await resume, { pr: 42, head: older, branch })
      assert.deepEqual(f.writes.map(w => w.route), ['/pulls'])
    } else {
      await assert.rejects(resume, /orphaned/)
      assert.deepEqual(f.writes, [])
    }
  }
})

test('ref races and concurrent branch creation do not lead to an overwrite or PR', async () => {
  const race = fixture({ open: true, oldPin: prior })
  await assert.rejects(race.run((route, ...rest) => route === `/git/ref/heads/${branch}`
    ? ref(branch, target) : race.api(route, ...rest)), /branch moved/)
  const collision = fixture()
  await assert.rejects(collision.run((route, ...rest) => {
    if (route === '/git/refs') throw new Error('HTTP 422')
    return collision.api(route, ...rest)
  }), /422/)
  for (const f of [race, collision]) assert.deepEqual(f.writes.map(w => w.route), ['/git/trees', '/git/commits'])
})
