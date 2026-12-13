import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { _electron as electron } from 'playwright'

const packageDirectory = process.arch === 'arm64' ? 'linux-arm64-unpacked' : 'linux-unpacked'
const { name } = JSON.parse(await readFile('package.json', 'utf8'))
const appPath = resolve(`dist_electron/${packageDirectory}/${name.toLowerCase()}`)
await access(appPath)
const app = await electron.launch({
  executablePath: appPath,
  args: [
    '--no-sandbox',
    '--enable-logging',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
  ],
})
try {
  const page = await app.firstWindow()
  const failures = []
  page.on('console', message => {
    if (message.type() === 'error') failures.push(message.text())
  })
  page.on('pageerror', error => failures.push(error.message))
  await page.evaluate(() => { location.hash = '/lab' })
  const frame = page.frameLocator('iframe')
  await frame.locator('#viewport').waitFor({ state: 'visible', timeout: 90_000 })
  try {
    await frame.locator('#loading').waitFor({ state: 'detached', timeout: 90_000 })
  } catch (error) {
    throw new Error(`${error instanceof Error ? error.message : String(error)}\nElectron renderer errors:\n${failures.join('\n')}`)
  }
  assert.match(page.url(), /^file:/)
  const frameUrl = await page.locator('iframe').getAttribute('src')
  assert.match(new URL(frameUrl, page.url()).protocol, /^file:$/)
  const policy = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content')
  assert.match(policy, /frame-src 'self'/)
  const downloadPromise = page.waitForEvent('download', { timeout: 30_000 })
  await page.getByTestId('circuit-export').click()
  const download = await downloadPromise
  assert.equal(download.suggestedFilename(), 'circuit.plsave')
  assert.deepEqual(failures, [], `Electron renderer logged errors: ${failures.join('\n')}`)
} finally {
  await app.close()
}
