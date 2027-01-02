import { chromium } from '@playwright/test'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { preview } from 'vite'
import { prepare, resolveRoutes, sampleContent, signIn, waitForApiIdle } from './session.mjs'
import { routeFor, screensFor } from './screens.mjs'

const views = JSON.parse(readFileSync('node_modules/.pr-views.json', 'utf8'))
const shots = views.flatMap(screensFor)
const output = process.env.SCREENSHOT_DIR || 'scripts/tests/reports/pr-screenshots'
const MAX_FRAMES_PER_SCREEN = 4
// The backend bans clients that exceed a handful of requests per second; the app paces its
// own requests, and pages are opened one at a time with a pause in between.
const PAUSE_BETWEEN_PAGES_MS = 1500
const manifest = { sha: process.env.PR_HEAD_SHA ?? '', account: '', mobile: [], desktop: [] }
mkdirSync(output, { recursive: true })
if (!shots.length) {
  writeFileSync(`${output}/views.json`, JSON.stringify(manifest))
  process.exit(0)
}

const session = await signIn()
if (session) manifest.account = session.user.Nickname || session.user.ID
const routes = resolveRoutes(await sampleContent(session))
const sizes = { mobile: { width: 390, height: 844 }, desktop: { width: 1440, height: 900 } }
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const origin = `http://127.0.0.1:${server.httpServer.address().port}`

async function takeFrame(page, shotId, device, frame) {
  const id = frame === 0 ? shotId : `${shotId}-p${frame + 1}`
  // Loading toasts outlive the request that showed them for up to six seconds.
  await page
    .waitForFunction(() => !document.querySelector('.n-message'), null, { timeout: 6500 })
    .catch(() => {})
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.allSettled(Array.from(document.images, (img) => img.decode()))
  })
  await page.screenshot({ path: `${output}/${id}-${device}.png`, animations: 'disabled' })
  manifest[device].push(id)
  console.log(id, device)
}

// The app scrolls inside fixed panels instead of the document. Walk each visible
// panel one screen at a time so content below the first viewport has a screenshot.
// Panels are re-queried after each step because Vue replaces them when data loads.
async function scrollInfo(page, activeIndex, top) {
  return page.evaluate(
    ({ activeIndex, top }) => {
      const panels = [...document.querySelectorAll('*')].filter((el) => {
        const style = getComputedStyle(el)
        const rect = el.getBoundingClientRect()
        return (
          el.scrollHeight > el.clientHeight + 4 &&
          ['auto', 'scroll'].includes(style.overflowY) &&
          style.display !== 'none' &&
          style.visibility !== 'hidden' &&
          rect.width > 80 &&
          rect.height > 80 &&
          rect.bottom > 0 &&
          rect.right > 0 &&
          rect.left < innerWidth &&
          rect.top < innerHeight
        )
      })
      panels.forEach((el, index) => {
        if (index !== activeIndex) el.scrollTop = 0
      })
      const el = panels[activeIndex]
      if (!el) return null
      if (top !== null) el.scrollTop = top
      return {
        top: el.scrollTop,
        max: el.scrollHeight - el.clientHeight,
        step: el.clientHeight,
      }
    },
    { activeIndex, top },
  )
}

async function captureFrames(page, shotId, device) {
  let frame = 0
  await takeFrame(page, shotId, device, frame++)
  for (let index = 0; index < 16 && frame < MAX_FRAMES_PER_SCREEN; index++) {
    const panel = await scrollInfo(page, index, 0)
    if (!panel) break
    if (panel.max < 4) continue
    let target = Math.min(panel.step, panel.max)
    let lastTop = 0
    while (frame < MAX_FRAMES_PER_SCREEN) {
      const info = await scrollInfo(page, index, target)
      if (!info || info.top <= lastTop) break
      // Scrolling an infinite list fetches its next page; let it render before the shot.
      await waitForApiIdle(page, 500, 15000).catch(() => {})
      await takeFrame(page, shotId, device, frame++)
      lastTop = info.top
      if (info.top >= info.max - 2) break
      target = info.top + info.step
    }
  }
}

async function ready(page, shot) {
  await page.locator('#app #app > :visible').first().waitFor()
  const lab = shot.view === 'CircuitLab' || shot.view === 'ElectromagnetismLab'
  // Requests start after the first render; give them a moment before judging idleness.
  await page.waitForTimeout(lab ? 0 : 1200)
  await waitForApiIdle(page, 800, lab ? 60000 : 30000)
  if (shot.view === 'CircuitLab') {
    await page.getByTestId('circuit-startup-progress').waitFor({ state: 'hidden' })
    if (await page.getByTestId('circuit-load-error').isVisible())
      throw new Error('Editor failed to load')
  }
}

let browser
try {
  browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  })
  for (const shot of shots.sort((a, b) => a.id.localeCompare(b.id))) {
    if (!Object.hasOwn(routes, shot.view)) throw new Error(`Add a screenshot route for ${shot.id}`)
    // Guests only see a login prompt on these views, which is not worth a screenshot.
    const path = routeFor(shot, routes, session)
    if (path === null) {
      console.log(shot.id, 'skipped: sign-in required')
      continue
    }
    for (const [device, viewport] of Object.entries(sizes)) {
      const mobile = device === 'mobile'
      const page = await browser.newPage({
        viewport,
        isMobile: mobile,
        hasTouch: mobile,
        locale: 'zh-CN',
        reducedMotion: 'reduce',
        serviceWorkers: 'block',
      })
      try {
        const lab = shot.view === 'CircuitLab' || shot.view === 'ElectromagnetismLab'
        page.setDefaultTimeout(lab ? 60000 : 30000)
        await prepare(page, session, shot.id)
        await page.goto(`${origin}/#${path}`, { waitUntil: 'domcontentloaded' })
        await ready(page, shot)
        if (shot.view === 'About') {
          const scene = page.getByTestId('about-scene').contentFrame()
          await scene.locator('#home.on:not([inert])').waitFor()
          await takeFrame(page, shot.id, device, 0)
          await scene.locator('#home').press('r')
          await scene.locator('#poster.ready').waitFor()
          await takeFrame(page, shot.id, device, 1)
          continue
        }
        if (lab) {
          await page.frameLocator('#app iframe').locator('canvas:visible').first().waitFor()
        }
        if (shot.setup) {
          if ((await shot.setup(page)) === false) {
            console.log(shot.id, device, 'skipped: nothing to show for this account')
            continue
          }
          await waitForApiIdle(page, 800, 30000)
        }
        if (shot.view === 'Friends' || shot.own) await takeFrame(page, shot.id, device, 0)
        else await captureFrames(page, shot.id, device)
      } catch (error) {
        console.error(shot.id, device, error)
        process.exitCode = 1
      } finally {
        await page.close()
        await new Promise((resolve) => setTimeout(resolve, PAUSE_BETWEEN_PAGES_MS))
      }
    }
  }
} finally {
  await browser?.close()
  await server.close()
  writeFileSync(`${output}/views.json`, JSON.stringify(manifest))
}
