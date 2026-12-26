import { test, expect } from './fixtures'
import { faker } from '@faker-js/faker'
import { mkdirSync } from 'fs'
import { join } from 'path'
import { injectLoginStateWithoutNavigation } from './test-helpers'

// Reach detail pages through rendered links rather than constructing IDs.
const ROUTES = ['/', '/b', '/n', '/f', '/s', '/about', '/nonexistent-page']

async function isAppRendered(page: any) {
  return page
    .evaluate(() => {
      const app = document.getElementById('app')
      return app !== null && app.children.length > 0
    })
    .catch(() => false)
}

async function pickRandomNavigable(page: any) {
  const selectors = ['a', 'button', '[role="button"]', 'footer a']
  const candidates: any[] = []
  for (const sel of selectors) {
    const loc = page.locator(sel)
    const n = await loc.count().catch(() => 0)
    for (let i = 0; i < n; i++) {
      candidates.push(loc.nth(i))
    }
  }
  if (candidates.length === 0) return null
  return candidates[faker.number.int({ min: 0, max: candidates.length - 1 })]
}

test.describe('Fuzz Testing', () => {
  test('50 次随机交互 — 基于真实渲染元素 @fuzz', async ({ page }, testInfo) => {
    test.setTimeout(180000)

    const screenshotsDir = join(
      process.cwd(),
      'scripts',
      'tests',
      'reports',
      'fuzz',
      testInfo.project.name,
    )
    mkdirSync(screenshotsDir, { recursive: true })

    interface FuzzError {
      iteration: number
      type: 'console-error' | 'page-error'
      message: string
      url: string
      sourceUrl?: string
      timestamp: number
    }
    const errors: FuzzError[] = []

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push({
          iteration: currentIteration,
          type: 'console-error',
          message: msg.text(),
          url: page.url(),
          sourceUrl: msg.location().url || undefined,
          timestamp: Date.now(),
        })
      }
    })

    page.on('pageerror', (error) => {
      errors.push({
        iteration: currentIteration,
        type: 'page-error',
        message: error.message,
        url: page.url(),
        timestamp: Date.now(),
      })
    })

    // Delay interactions when an API request started less than 250 ms ago.
    let lastApiTime = 0
    page.on('request', (req) => {
      if (req.url().includes('/api/')) {
        lastApiTime = Date.now()
      }
    })
    async function respectRateLimit() {
      const elapsed = Date.now() - lastApiTime
      if (elapsed < 250 && lastApiTime > 0) {
        await new Promise((r) => setTimeout(r, 250 - elapsed))
      }
    }

    let currentIteration = 0
    const totalIterations = 50

    await injectLoginStateWithoutNavigation(page)
    await page.goto('/')
    await page.waitForTimeout(1500)

    for (let i = 0; i < totalIterations; i++) {
      currentIteration = i

      const roll = Math.random()

      if (roll < 0.25) {
        await respectRateLimit()
        const route = ROUTES[Math.floor(faker.number.int({ min: 0, max: ROUTES.length - 1 }))]
        await page.goto(`/#${route}`).catch(() => {})
        await page.waitForTimeout(faker.number.int({ min: 3000, max: 5000 }))
      } else {
        // Use rendered controls without depending on component class names.
        await respectRateLimit()
        const el = await pickRandomNavigable(page)
        if (el) {
          try {
            await el.click({ timeout: 3000 })
            await page.waitForTimeout(faker.number.int({ min: 1500, max: 3000 }))
          } catch {
            // Tolerate failed clicks so later iterations can still run.
          }
        }
      }

      const rendered = await isAppRendered(page)
      if (!rendered) {
        const screenshotPath = join(screenshotsDir, `whitescreen-iter-${i}.png`)
        await page.screenshot({ path: screenshotPath, fullPage: true }).catch(() => {})
      }
    }

    const { writeFileSync } = await import('fs')

    const errorLogsRaw = await page
      .evaluate(() => localStorage.getItem('error_logs'))
      .catch(() => null)
    if (errorLogsRaw) {
      writeFileSync(join(screenshotsDir, 'app-error-logs.json'), errorLogsRaw)
      try {
        const parsed = JSON.parse(errorLogsRaw)
        const lines = parsed.map(
          (log: any) =>
            [
              `[${new Date(log.timestamp).toISOString()}] ${log.type.toUpperCase()}: ${log.message}`,
              log.url ? `\n  URL: ${log.url}` : '',
              log.stack ? `\n  Stack: ${log.stack}` : '',
              log.statusCode ? `\n  Status: ${log.statusCode}` : '',
            ].join(''),
        )
        writeFileSync(join(screenshotsDir, 'app-error-logs.txt'), lines.join('\n\n'))
      } catch {}
    }

    // Preserve every observation, including known noise, for resource diagnostics.
    writeFileSync(join(screenshotsDir, 'fuzz-errors.json'), JSON.stringify(errors, null, 2))

    const NOISE_PATTERNS = [
      'favicon',
      'manifest',
      'service-worker',
      'sw.ts',
      '404',
      'ERR_BLOCKED_BY_CLIENT',
      'Failed to load resource',
      'net::ERR_',
      // Navigation can interrupt in-flight requests; ignore the resulting browser errors.
      //   WebKit:  TypeError: Load failed / AbortError: Fetch is aborted
      //   Firefox: The operation was aborted. / NetworkError when attempting...
      //   Safari:  NSURLErrorDomain cancelled / "The operation couldn't be..."
      'Load failed',
      'Fetch is aborted',
      'The operation was aborted',
      'The operation couldn',
      'NetworkError when attempting',
      'NSURLErrorDomain',
      'AbortError',
    ]
    const filteredErrors = errors.filter((e) => !NOISE_PATTERNS.some((kw) => e.message.includes(kw)))
    const noiseCount = errors.length - filteredErrors.length

    if (noiseCount > 0) {
      console.log(
        `\nℹ️ Fuzz 记录 ${noiseCount} 条已知资源/导航噪声 (${testInfo.project.name})，详见 fuzz-errors.json`,
      )
    }
    if (filteredErrors.length > 0) {
      console.log(`\n❌ Fuzz 测试发现 ${filteredErrors.length} 个错误 (${testInfo.project.name})`)
      for (const err of filteredErrors.slice(0, 20)) {
        console.log(
          `  [iter ${err.iteration}] [${err.type}] ${err.message.slice(0, 200)} (${err.sourceUrl || err.url})`,
        )
      }
      if (filteredErrors.length > 20) {
        console.log(`  ... 还有 ${filteredErrors.length - 20} 个错误`)
      }
    }

    expect(
      filteredErrors.length,
      `[${testInfo.project.name}] ${filteredErrors.length} 个非预期控制台错误`,
    ).toBe(0)
  })
})
