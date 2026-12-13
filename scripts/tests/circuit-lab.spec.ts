import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

test('portal hosts the editor and restricts bridged API requests', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'The headless Firefox/WebKit runners do not provide WebGL contexts')
  test.setTimeout(90_000)
  await page.goto('/#/lab')
  const consent = page.getByRole('button', { name: 'Got it' })
  if (await consent.isVisible().catch(() => false)) await consent.click()
  const frame = page.frameLocator('iframe')
  await expect(frame.locator('#viewport')).toBeVisible({ timeout: 90_000 })
  await expect(frame.locator('#loading')).toHaveCount(0, { timeout: 90_000 })

  const response = await frame.locator('body').evaluate(async () => {
    const channel = 'plweb2:phy-engine-web:v1'
    return new Promise<{ error?: string }>((resolve, reject) => {
      const timeout = window.setTimeout(() => reject(new Error('API bridge timed out')), 5_000)
      const listener = (event: MessageEvent) => {
        if (event.source !== window.parent || event.origin !== location.origin) return
        if (event.data?.channel !== channel || event.data.type !== 'api:response' || event.data.id !== 'e2e-query') return
        window.clearTimeout(timeout)
        window.removeEventListener('message', listener)
        resolve(event.data)
      }
      window.addEventListener('message', listener)
      window.parent.postMessage({
        channel,
        type: 'api:request',
        id: 'e2e-query',
        path: '/Users/Authenticate',
        body: {},
      }, location.origin)
    })
  })
  expect(response.error).toContain('not permitted')

  await expect(frame.getByRole('tab', { name: '基础电路' })).toBeVisible()
  await expect(frame.locator('#btn-ar')).toHaveCount(0)
  const exportButton = page.getByTestId('circuit-export')
  const downloadPromise = page.waitForEvent('download')
  await exportButton.click()
  expect((await downloadPromise).suggestedFilename()).toBe('circuit.plsave')
})

test('community export waits for the requested save and preserves standalone autosave', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'The headless Firefox/WebKit runners do not provide WebGL contexts')
  test.setTimeout(90_000)
  await page.addInitScript(() => localStorage.setItem('phyweb.autosave.v1', 'standalone-recovery'))
  await page.route('**/api/Contents/GetSummary', route => route.fulfill({ json: {
    Status: 200, Data: { ID: 'summary-id', ContentID: 'save-id', Type: 0 },
  } }))
  let release!: () => void
  const gate = new Promise<void>(resolve => { release = resolve })
  let requested!: () => void
  const requestSeen = new Promise<void>(resolve => { requested = resolve })
  await page.route('**/api/Contents/GetExperiment', async route => {
    expect(route.request().postDataJSON().ContentID).toBe('save-id')
    requested()
    await gate
    await route.fulfill({ json: { Status: 200, Data: {
      Type: 0,
      StatusSave: JSON.stringify({ Elements: [{
        ModelID: 'Resistor', Identifier: 'portal-test-r', Position: '0,0,0', Properties: { 电阻: 100 },
      }], Wires: [] }),
    } } })
  })
  await page.goto('/#/lab?id=summary-id&category=Experiment')
  await requestSeen
  const exportButton = page.getByTestId('circuit-export')
  await expect(exportButton).toBeDisabled()
  release()
  await expect(exportButton).toBeEnabled({ timeout: 60_000 })
  const downloadPromise = page.waitForEvent('download')
  await exportButton.click()
  const path = await (await downloadPromise).path()
  const saved = JSON.parse(await readFile(path!, 'utf8'))
  expect(JSON.parse(saved.Experiment.StatusSave).Elements[0].Identifier).toBe('portal-test-r')
  expect(await page.evaluate(() => localStorage.getItem('phyweb.autosave.v1'))).toBe('standalone-recovery')
})


test('a transient snapshot failure can be retried without reloading the editor', async ({ page }) => {
  await page.route('**/circuit-editor/embed.html**', route => route.fulfill({
    contentType: 'text/html',
    body: `<script>
      const channel = 'plweb2:phy-engine-web:v1'
      let snapshots = 0
      window.addEventListener('message', event => {
        if (event.data?.channel !== channel) return
        if (event.data.type === 'portal:init') parent.postMessage({ channel, type: 'editor:ready' }, location.origin)
        if (event.data.type === 'editor:snapshot') {
          snapshots++
          parent.postMessage(snapshots === 1
            ? { channel, type: 'editor:response', id: event.data.id, error: 'snapshot timed out' }
            : { channel, type: 'editor:response', id: event.data.id, result: { document: { Type: 0 }, thumbnail: null } }, location.origin)
        }
      })
    </script>`,
  }))
  await page.goto('/#/lab')
  const exportButton = page.getByTestId('circuit-export')
  await expect(exportButton).toBeEnabled({ timeout: 60_000 })
  await exportButton.click()
  await expect(page.getByRole('alert')).toHaveText('The circuit could not be exported. Try again.')
  await expect(exportButton).toBeEnabled()
  await expect(exportButton).toHaveText(/Retry export/)
  const downloadPromise = page.waitForEvent('download')
  await exportButton.click()
  expect((await downloadPromise).suggestedFilename()).toBe('circuit.plsave')
  await expect(page.getByRole('alert')).toHaveCount(0)
})


test('a login-required community save prompts login and retries after login', async ({ page }) => {
  test.setTimeout(90_000)
  let signedIn = false
  await page.route('**/circuit-editor/embed.html**', route => route.fulfill({
    contentType: 'text/html',
    body: `<script>
      const channel = 'plweb2:phy-engine-web:v1'
      window.addEventListener('message', event => {
        if (event.data?.channel !== channel) return
        if (event.data.type === 'portal:init') parent.postMessage({ channel, type: 'editor:ready' }, location.origin)
        if (event.data.type === 'editor:load') parent.postMessage({ channel, type: 'editor:response', id: event.data.id, result: { loaded: true } }, location.origin)
      })
    </script>`,
  }))
  await page.route('**/api/Contents/GetSummary', route => route.fulfill({ json: signedIn
    ? { Status: 200, Data: { ID: 'private-summary', ContentID: 'private-save', Type: 0 } }
    : { Status: 403, Message: 'Login.Required', Data: null },
  }))
  await page.route('**/api/Contents/GetExperiment', route => route.fulfill({ json: {
    Status: 200, Data: { Type: 0, StatusSave: JSON.stringify({ Elements: [], Wires: [] }) },
  } }))
  await page.goto('/#/lab?id=private-summary')
  await expect(page.locator('input[type="password"]').first()).toBeVisible({ timeout: 60_000 })
  const exportButton = page.getByTestId('circuit-export')
  await expect(exportButton).toBeDisabled()
  signedIn = true
  await page.evaluate(async () => {
    const sessionPath = '/src/services/session.ts'
    const emitterPath = '/src/services/eventEmitter.ts'
    const { saveSession } = await import(sessionPath)
    const { default: emitter } = await import(emitterPath)
    saveSession('test-token', 'test-auth', { ID: 'test-user', Nickname: 'TestUser' })
    emitter.emit('userLogin', { Status: 200, Data: {} })
  })
  await expect(exportButton).toBeEnabled({ timeout: 60_000 })
})

test('summary API failure keeps the native experiment entry available', async ({ page }) => {
  await page.route('**/api/Contents/GetSummary', route => route.fulfill({ json: {
    Status: 500, Message: 'Request.ServerError', Data: null,
  } }))
  await page.goto('/#/p/Experiment/non-circuit-failed')
  await expect(page.locator('button.enter')).toBeEnabled()
  expect(page.url()).not.toContain('/lab')
})

test('summary waits for the real experiment type before enabling entry', async ({ page }) => {
  let release!: () => void
  const gate = new Promise<void>(resolve => { release = resolve })
  await page.route('**/api/Contents/GetSummary', async route => {
    await gate
    await route.fulfill({ json: { Status: 200, Data: {
      ID: 'non-circuit', ContentID: 'non-circuit-save', Type: 1,
      Category: 'Experiment', Subject: 'Non-circuit experiment', Description: [], Tags: [],
      User: { ID: 'test-user', Nickname: 'Tester', Avatar: 0, AvatarRegion: 0 },
    } } })
  })
  await page.goto('/#/p/Experiment/non-circuit')
  await expect(page.locator('button.enter')).toBeDisabled()
  release()
  await expect(page.locator('button.enter')).toBeEnabled()
  expect(page.url()).not.toContain('/lab')
})
