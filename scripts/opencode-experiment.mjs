import { readFileSync } from 'node:fs'
import { runPasses } from './opencode.mjs'

const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'))

function group(n) {
  return {
    slot: n,
    base: process.env[`OPENCODE_BASE_URL_${n}`]?.trim().replace(/\/+$/, ''),
    key: process.env[`OPENCODE_API_KEY_${n}`]?.trim(),
    model: process.env[`OPENCODE_MODEL_${n}`]?.trim(),
  }
}

function variants(base) {
  const set = new Set([base])
  if (base.endsWith('/v1beta')) set.add(`${base.slice(0, -'/v1beta'.length)}/v1`)
  if (base.endsWith('/v1')) set.add(`${base.slice(0, -'/v1'.length)}/v1beta`)
  if (!base.endsWith('/v1') && !base.endsWith('/v1beta')) set.add(`${base}/v1`)
  return [...set]
}

const modes = ['chat', 'responses', 'gemini']
const results = []

for (const n of [1, 2, 3]) {
  const g = group(n)
  if (!g.base || !g.key || !g.model) continue
  let success = null
  for (const base of variants(g.base)) {
    for (const mode of modes) {
      const slot = { ...g, base, mode }
      console.log(`EXPERIMENT group=${n} mode=${mode} base=${base} model=${g.model}`)
      const warnings = []
      const originalWarn = console.warn
      console.warn = (...args) => warnings.push(args.join(' '))
      let ok = false
      let error = ''
      try {
        const report = await runPasses('review', event, [slot])
        ok = report !== null
      } catch (e) {
        error = String(e?.message ?? e)
          .replaceAll(g.key, '***')
          .slice(0, 300)
      }
      console.warn = originalWarn
      const line = `RESULT group=${n} mode=${mode} base=${base} ok=${ok} ${warnings.join(' | ')} ${error}`
      console.log(line)
      results.push(line)
      if (ok) {
        success = line
        break
      }
    }
    if (success) break
  }
}

console.log('EXPERIMENT SUMMARY')
for (const r of results) console.log(r)
