import assert from 'node:assert/strict'
import test from 'node:test'
import { enable } from './enable-sync-merge.mjs'

const repo = 'NetLogo-Mobile/plweb2'
const name = 'run playwright checks'
const file = 'run-playright-checks.yml'
const base = 'a'.repeat(40)
const head = 'b'.repeat(40)
const branch = `automation/phy-engine-web/${base}`
const bot = 'sync-app[bot]'
const env = { GITHUB_REPOSITORY: repo, GITHUB_REF: 'refs/heads/main', GITHUB_SHA: base,
  SYNC_HEAD: head, SYNC_BRANCH: branch, SYNC_BOT: bot, SYNC_PR: '8' }

function fixture() {
  const repository = { full_name: repo, allow_auto_merge: true, allow_squash_merge: true, default_branch: 'main' }
  const pr = { number: 8, state: 'open', draft: false, user: { type: 'Bot', login: bot }, node_id: 'PR8',
    base: { repo: repository, ref: 'main', sha: base }, head: { repo: repository, ref: branch, sha: head } }
  const run = { id: 12, event: 'pull_request', head_sha: head, head_branch: branch, check_suite_id: 23,
    path: `.github/workflows/${file}`, head_repository: repository, repository, pull_requests: [pr], run_attempt: 2,
    conclusion: null }
  const binding = { context: name, app_id: 15368 }
  const rule = { enforce_admins: { enabled: true }, required_status_checks: { strict: true, checks: [binding] } }
  const check = { name, head_sha: head, status: 'in_progress', conclusion: null, app: { id: 15368 }, check_suite: { id: 23 } }
  const jobs = [{ ...check, run_id: 12, check_run_url: `https://api.github.com/repos/${repo}/check-runs/44` }]
  const mutations = []
  async function send(url, body) {
    if (body) {
      mutations.push(body)
      assert.equal(url, '/graphql')
      return { data: { enablePullRequestAutoMerge: { pullRequest: { number: 8 } } } }
    }
    const replies = {
      '': repository, '/pulls/8': pr, '/branches/main/protection': rule,
      [`/actions/workflows/${file}/runs?event=pull_request&head_sha=${head}&per_page=1`]: { workflow_runs: [run] },
      '/actions/runs/12/attempts/2/jobs?per_page=100': { jobs }, '/check-runs/44': check,
    }
    const response = replies[url.slice(`/repos/${repo}`.length)]
    assert.ok(response, url)
    return response
  }
  return { pr, run, rule, binding, jobs, check, mutations, request: () => enable(env, send, async () => {}) }
}

test('only the native auto-merge mutation may be sent, bound to the observed SHA', async () => {
  const f = fixture()
  await f.request()
  assert.equal(f.mutations.length, 1)
  assert.match(f.mutations[0].query, /enablePullRequestAutoMerge/)
  assert.deepEqual(f.mutations[0].variables.input, { expectedHeadOid: head, pullRequestId: 'PR8', mergeMethod: 'SQUASH' })
  f.pr.auto_merge = {}
  await f.request()
  assert.equal(f.mutations.length, 1)
})

test('pending is eligible only on a registered, protected current check with no conclusion', async () => {
  for (const issue of ['none', 'failed', 'unbound', 'stale']) {
    const f = fixture()
    f.jobs[0].status = f.check.status = 'pending'
    if (issue === 'failed') f.check.conclusion = 'failure'
    if (issue === 'unbound') f.binding.app_id = null
    if (issue === 'stale') f.check.head_sha = base
    if (issue === 'none') await f.request()
    else await assert.rejects(f.request())
    assert.equal(f.mutations.length, issue === 'none' ? 1 : 0)
  }
})

test('no mutation for unprotected, stale, missing, skipped, spoofed or failed checks', async () => {
  for (const change of [
    f => { delete f.rule.required_status_checks }, f => { f.rule.required_status_checks.strict = false },
    f => { f.binding.app_id = null }, f => { f.pr.head.sha = base }, f => { f.pr.user.login = 'someone' },
    f => { f.run.event = 'push' }, f => { f.jobs.length = 0 }, f => { f.check.app.id = 1 },
    f => { f.check.check_suite.id++ }, f => { f.check.conclusion = 'skipped' }, f => { f.run.conclusion = 'failure' },
  ]) {
    const f = fixture()
    change(f)
    await assert.rejects(f.request())
    assert.deepEqual(f.mutations, [])
  }
})
