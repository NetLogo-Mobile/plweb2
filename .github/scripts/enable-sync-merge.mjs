// This step never merges. Only GitHub may queue the exact App PR under an
// enforced, up-to-date required check. Missing evidence leaves a normal PR.
import assert from 'node:assert/strict'
import { setTimeout as delay } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'

const repo = 'NetLogo-Mobile/plweb2'
const workflow = 'run-playright-checks.yml'
const context = 'run playwright checks'
const reserved = /^automation\/phy-engine-web\/[a-f0-9]{40}$/
const actions = 15368 // GitHub Actions on github.com

export function protectedMain(rule) {
  const checks = rule.required_status_checks
  assert.ok(rule.enforce_admins?.enabled && !rule.allow_force_pushes?.enabled, 'main must enforce protection')
  assert.ok(checks?.strict && checks.checks?.some(check => check.context === context && check.app_id === actions),
    `Require ${context} from GitHub Actions and strict up-to-date branches`)
  const bypass = rule.required_pull_request_reviews?.bypass_pull_request_allowances
  assert.ok(!bypass?.apps?.length, 'Do not grant Apps approval bypass')
}

async function request(path, body) {
  const response = await fetch(`https://api.github.com${path}`, {
    method: body ? 'POST' : 'GET', redirect: 'error', signal: AbortSignal.timeout(15000),
    headers: { Authorization: `Bearer ${process.env.GH_TOKEN}`, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  })
  assert.ok(response.ok, `GitHub HTTP ${response.status}`)
  const result = await response.json()
  assert.ok(!result.errors, 'GitHub declined native auto-merge; no direct fallback')
  return result
}

export async function enable(env, send = request, pause = delay) {
  const { GITHUB_SHA: base, SYNC_HEAD: head, SYNC_BRANCH: branch, SYNC_BOT: bot, SYNC_PR: number } = env
  assert.equal(env.GITHUB_REPOSITORY, repo)
  assert.equal(env.GITHUB_REF, 'refs/heads/main')
  assert.match(base, /^[a-f0-9]{40}$/)
  assert.match(head, /^[a-f0-9]{40}$/)
  assert.match(branch, reserved)
  assert.match(number, /^[1-9][0-9]*$/)
  assert.match(bot, /^[a-z0-9-]+\[bot\]$/i)
  const get = path => send(`/repos/${repo}${path}`)
  const repository = await get('')
  assert.ok(repository.allow_auto_merge && repository.allow_squash_merge && repository.default_branch === 'main',
    'Repository must allow native auto-merge and squash')
  const validate = async () => {
    protectedMain(await get('/branches/main/protection'))
    const pr = await get(`/pulls/${number}`)
    assert.ok(pr.state === 'open' && !pr.draft && pr.user.type === 'Bot' && pr.user.login === bot &&
      pr.base.repo.full_name === repo && pr.base.ref === 'main' && pr.base.sha === base &&
      pr.head.repo.full_name === repo && pr.head.ref === branch && pr.head.sha === head && pr.mergeable !== false,
    'PR identity, eligibility, base or head changed')
    return pr
  }
  if ((await validate()).auto_merge) return
  // Wait briefly for registration. A missing, skipped or failed check is never
  // treated as pending. Inspect the current attempt, not a previous green run.
  for (let i = 0; i < 12; i++) {
    if (i) await pause(12000)
    const listing = await get(`/actions/workflows/${workflow}/runs?event=pull_request&head_sha=${head}&per_page=1`)
    const run = listing.workflow_runs[0]
    if (!run) continue
    assert.ok(run.event === 'pull_request' && run.head_sha === head && run.head_branch === branch &&
      run.path === `.github/workflows/${workflow}` && run.head_repository?.full_name === repo &&
      run.repository.full_name === repo && run.pull_requests.some(pr => pr.number === Number(number) &&
        pr.head.sha === head && pr.base.sha === base), 'Expected current same-repository PR workflow')
    assert.ok(run.conclusion === null || run.conclusion === 'success', 'CI did not pass')
    const result = await get(`/actions/runs/${run.id}/attempts/${run.run_attempt}/jobs?per_page=100`)
    const jobs = result.jobs.filter(job => job.name === context)
    if (!jobs.length && run.conclusion === null) continue
    assert.equal(jobs.length, 1, 'Missing or ambiguous required job')
    const job = jobs[0]
    assert.equal(job.head_sha, head)
    assert.equal(job.run_id, run.id)
    const checkId = job.check_run_url?.split('/').at(-1)
    assert.match(checkId, /^[1-9][0-9]*$/)
    assert.equal(job.check_run_url, `https://api.github.com/repos/${repo}/check-runs/${checkId}`)
    const check = await get(`/check-runs/${checkId}`)
    assert.ok(check.name === context && check.app.id === actions && check.head_sha === head &&
      check.check_suite.id === run.check_suite_id, 'Required check is not from this Actions run')
    for (const item of [job, check]) {
      assert.ok((['queued', 'pending', 'in_progress'].includes(item.status) && item.conclusion === null) ||
        (item.status === 'completed' && item.conclusion === 'success'), 'Required job was skipped or unsuccessful')
    }
    const pr = await validate()
    if (pr.auto_merge) return
    const response = await send('/graphql', {
      query: `mutation($input: EnablePullRequestAutoMergeInput!) {
        enablePullRequestAutoMerge(input: $input) { pullRequest { number } }
      }`,
      variables: { input: { pullRequestId: pr.node_id, expectedHeadOid: head, mergeMethod: 'SQUASH' } },
    })
    assert.equal(response.data.enablePullRequestAutoMerge.pullRequest.number, Number(number))
    return console.log(`Requested protected native auto-merge for #${number}`)
  }
  throw new Error('Required check not registered; no auto-merge requested')
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    await enable(process.env)
  } catch (error) {
    console.warn(`::warning::Auto-merge not confirmed. Leaving the PR for review: ${error.message.split('\n')[0]}`)
  }
}
