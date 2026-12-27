import { chromium } from '@playwright/test'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { preview } from 'vite'
import { prepare, readyText, routes } from './fixtures.mjs'

const views = JSON.parse(readFileSync('node_modules/.pr-views.json', 'utf8'))
const output = process.env.SCREENSHOT_DIR || 'scripts/tests/reports/pr-screenshots'
mkdirSync(output, { recursive: true })
writeFileSync(`${output}/views.json`, JSON.stringify(views))
if (!views.length) process.exit(0)

const sizes = { mobile: { width: 390, height: 844 }, desktop: { width: 1440, height: 900 } }
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const origin = `http://127.0.0.1:${server.httpServer.address().port}`
let browser
try {
  browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
  })
  for (const name of views.sort()) {
    const view = ['LoginDialog', 'CookieNotice'].includes(name) ? 'Home' : name
    if (!Object.hasOwn(routes, view)) throw new Error(`Add a screenshot route for ${name}`)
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
        const lab = name === 'CircuitLab' || name === 'ElectromagnetismLab'
        page.setDefaultTimeout(lab ? 60000 : 30000)
        await prepare(page, origin, name)
        if (name === 'About') await page.clock.install()
        await page.goto(`${origin}/#${routes[view]}`, { waitUntil: 'domcontentloaded' })
        await page.locator('#app #app > :visible').first().waitFor()
        if (readyText[view]) await page.getByText(readyText[view]).first().waitFor()
        if (name === 'LoginDialog') {
          await page.locator('#home .user').click()
          await page.getByRole('dialog').waitFor()
        }
        if (name === 'CookieNotice') await page.locator('aside[role="status"]').waitFor()
        // The About page starts with five dots and reveals its version card after typing.
        if (name === 'About') await page.clock.runFor(90000)
        if (lab) {
          await page.frameLocator('#app iframe').locator('canvas:visible').first().waitFor()
        }
        if (name === 'CircuitLab') {
          await page.getByTestId('circuit-startup-progress').waitFor({ state: 'hidden' })
          if (await page.getByTestId('circuit-load-error').isVisible())
            throw new Error('Editor failed to load')
        }
        await page.evaluate(async () => {
          await document.fonts.ready
          await Promise.allSettled(Array.from(document.images, (img) => img.decode()))
        })
        console.log(name, device)
        await page.screenshot({ path: `${output}/${name}-${device}.png`, animations: 'disabled' })
      } catch (error) {
        console.error(name, device, error)
        process.exitCode = 1
      } finally {
        await page.close()
      }
    }
  }
} finally {
  await browser?.close()
  await server.close()
}
