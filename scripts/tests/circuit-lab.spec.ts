import { expect, test, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'

async function setCircuitLanguage(page: Page, language: string) {
  await page.addInitScript(({ language: selectedLanguage }) => {
    localStorage.setItem('userConfig', JSON.stringify({
      value: { language: selectedLanguage, languageManuallySelected: true },
      time: Date.now(),
    }))
    localStorage.setItem('cookieConsent', JSON.stringify({ value: true, time: Date.now() }))
  }, { language })
}

async function stubCircuitEditor(
  page: Page,
  options: { startupError?: string; loadError?: string } = {},
) {
  const startup = options.startupError
    ? `parent.postMessage({ channel, type: 'editor:error', error: ${JSON.stringify(options.startupError)} }, location.origin)`
    : `parent.postMessage({ channel, type: 'editor:ready' }, location.origin)`
  const load = options.loadError
    ? `parent.postMessage({ channel, type: 'editor:response', id: event.data.id, error: ${JSON.stringify(options.loadError)} }, location.origin)`
    : `parent.postMessage({ channel, type: 'editor:response', id: event.data.id, result: { loaded: true } }, location.origin)`
  await page.route('**/circuit-editor/embed.html**', route => route.fulfill({
    contentType: 'text/html',
    body: `<script>
      const channel = 'plweb2:phy-engine-web:v1'
      window.addEventListener('message', event => {
        if (event.data?.channel !== channel) return
        if (event.data.type === 'portal:init') ${startup}
        if (event.data.type === 'editor:load') ${load}
      })
    </script>`,
  }))
}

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

test('mobile circuit summaries open the full-screen lab and load the cloud save', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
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
  await page.route('**/api/Contents/GetSummary', route => route.fulfill({ json: {
    Status: 200,
    Data: {
      ID: 'circuit-summary', ContentID: 'cloud-save-id', Category: 'Experiment', Type: 0,
      Subject: 'Circuit experiment', Description: [], Tags: [], Image: 0, Language: 'Chinese',
      Comments: 0, Visibility: 0,
      User: { ID: 'test-user', Nickname: 'Tester', Avatar: 0, Verification: 'user' },
      Coauthors: [],
    },
  } }))
  let downloadedContentId = ''
  await page.route('**/api/Contents/GetExperiment', async route => {
    downloadedContentId = route.request().postDataJSON().ContentID
    await route.fulfill({ json: {
      Status: 200,
      Data: { Type: 0, StatusSave: JSON.stringify({ Elements: [], Wires: [] }) },
    } })
  })

  await page.goto('/#/p/Experiment/circuit-summary')
  const enterButton = page.locator('button.enter')
  await expect(enterButton).toBeEnabled()
  await enterButton.click()

  await expect(page).toHaveURL(/\/lab/)
  await expect(page.getByTestId('circuit-export')).toBeVisible()
  await expect.poll(() => downloadedContentId).toBe('cloud-save-id')
  await expect(page.getByTestId('circuit-lab-page').locator('.header-container')).toHaveCount(0)
  const layout = await page.getByTestId('circuit-lab-page').evaluate(element => ({
    width: parseFloat(getComputedStyle(element).width),
    height: parseFloat(getComputedStyle(element).height),
  }))
  const viewport = await page.getByTestId('circuit-lab-page').boundingBox()
  expect(layout.width).toBeCloseTo(844, 0)
  expect(layout.height).toBeCloseTo(390, 0)
  expect(viewport?.width).toBeCloseTo(390, 0)
  expect(viewport?.height).toBeCloseTo(844, 0)
  expect(viewport?.x).toBeCloseTo(0, 0)
  expect(viewport?.y).toBeCloseTo(0, 0)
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

const diagnosticLocales = [
  { language: 'zh', stage: '读取社区摘要', detail: '服务器返回状态 500（Server.Exception）。', retry: '重试' },
  { language: 'en', stage: 'Community summary request', detail: 'The server returned status 500 (Server.Exception).', retry: 'Retry' },
  { language: 'de', stage: 'Community-Zusammenfassung', detail: 'Der Server hat Status 500 (Server.Exception) zurückgegeben.', retry: 'Erneut versuchen' },
  { language: 'fr', stage: 'Résumé communautaire', detail: 'Le serveur a renvoyé le statut 500 (Server.Exception).', retry: 'Réessayer' },
  { language: 'ja', stage: 'コミュニティ概要の取得', detail: 'サーバーがステータス 500（Server.Exception）を返しました。', retry: '再試行' },
] as const

test.describe('circuit load diagnostics', () => {
  test('identifies an editor startup failure and keeps retry available', async ({ page }) => {
    await setCircuitLanguage(page, 'en')
    await stubCircuitEditor(page, { startupError: 'WASM initialization failed' })
    await page.goto('/#/lab?id=startup-failure')

    await expect(page.getByTestId('circuit-error-stage')).toHaveText('Editor startup')
    await expect(page.getByTestId('circuit-error-detail')).toHaveText('The browser did not provide safe error details.')
    await expect(page.getByTestId('circuit-retry')).toHaveText('Retry')
  })

  test('identifies a community summary API failure', async ({ page }) => {
    await setCircuitLanguage(page, 'en')
    await stubCircuitEditor(page)
    await page.route('**/api/Contents/GetSummary', route => route.fulfill({ json: {
      Status: 500, Message: 'Request.ServerError', Data: null,
    } }))
    await page.goto('/#/lab?id=summary-failure')

    await expect(page.getByTestId('circuit-error-stage')).toHaveText('Community summary request')
    await expect(page.getByTestId('circuit-error-detail')).toHaveText('The server returned status 500 (Request.ServerError).')
    await expect(page.getByTestId('circuit-retry')).toBeVisible()
  })

  test('identifies a community experiment API failure', async ({ page }) => {
    await setCircuitLanguage(page, 'en')
    await stubCircuitEditor(page)
    await page.route('**/api/Contents/GetSummary', route => route.fulfill({ json: {
      Status: 200, Data: { ID: 'summary-id', ContentID: 'save-id', Type: 0 },
    } }))
    await page.route('**/api/Contents/GetExperiment', route => route.fulfill({ json: {
      Status: 504, Message: 'Gateway.Timeout', Data: null,
    } }))
    await page.goto('/#/lab?id=experiment-failure')

    await expect(page.getByTestId('circuit-error-stage')).toHaveText('Community save download')
    await expect(page.getByTestId('circuit-error-detail')).toHaveText('The server returned status 504 (Gateway.Timeout).')
    await expect(page.getByTestId('circuit-retry')).toBeVisible()
  })

  test('identifies invalid community document data without offering a retry', async ({ page }) => {
    await setCircuitLanguage(page, 'en')
    await stubCircuitEditor(page)
    await page.route('**/api/Contents/GetSummary', route => route.fulfill({ json: {
      Status: 200, Data: { ID: 'summary-id', ContentID: 'save-id', Type: 0 },
    } }))
    await page.route('**/api/Contents/GetExperiment', route => route.fulfill({ json: {
      Status: 200, Data: { Type: 1, StatusSave: JSON.stringify({ Elements: [], Wires: [] }) },
    } }))
    await page.goto('/#/lab?id=document-failure')

    await expect(page.getByTestId('circuit-error-stage')).toHaveText('Save validation')
    await expect(page.getByTestId('circuit-error-detail')).toHaveText('This community item is not a readable circuit save.')
    await expect(page.getByTestId('circuit-retry')).toHaveCount(0)
  })

  test('identifies editor load failures separately from document validation', async ({ page }) => {
    await setCircuitLanguage(page, 'en')
    await stubCircuitEditor(page, { loadError: 'editor rejected document' })
    await page.route('**/api/Contents/GetSummary', route => route.fulfill({ json: {
      Status: 200, Data: { ID: 'summary-id', ContentID: 'save-id', Type: 0 },
    } }))
    await page.route('**/api/Contents/GetExperiment', route => route.fulfill({ json: {
      Status: 200, Data: { Type: 0, StatusSave: JSON.stringify({ Elements: [], Wires: [] }) },
    } }))
    await page.goto('/#/lab?id=import-failure')

    await expect(page.getByTestId('circuit-error-stage')).toHaveText('Editor import')
    await expect(page.getByTestId('circuit-error-detail')).toHaveText('The browser did not provide safe error details.')
    await expect(page.getByTestId('circuit-retry')).toBeVisible()
  })

  for (const locale of diagnosticLocales) {
    test(`localizes summary diagnostics in ${locale.language}`, async ({ page }) => {
      await setCircuitLanguage(page, locale.language)
      await stubCircuitEditor(page)
      await page.route('**/api/Contents/GetSummary', route => route.fulfill({ json: {
        Status: 500, Message: 'Server.Exception', Data: null,
      } }))
      await page.goto('/#/lab?id=localized-summary-failure')

      await expect(page.getByTestId('circuit-error-stage')).toHaveText(locale.stage)
      await expect(page.getByTestId('circuit-error-detail')).toHaveText(locale.detail)
      await expect(page.getByTestId('circuit-retry')).toHaveText(locale.retry)
    })
  }
})
