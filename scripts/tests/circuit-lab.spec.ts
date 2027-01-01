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
  options: {
    startupError?: string
    startupErrorCount?: number
    loadError?: string
    loadErrorCount?: number
    snapshotErrors?: number
    snapshotDocument?: unknown
    snapshotUsesDraft?: boolean
    snapshotDelayMs?: number
    progressMessages?: Record<string, unknown>[]
    holdReady?: boolean
  } = {},
) {
  const startupErrorCount = options.startupErrorCount ?? (options.startupError ? 1 : 0)
  const loadErrorCount = options.loadErrorCount ?? (options.loadError ? 1 : 0)
  const startupError = JSON.stringify(options.startupError ?? 'editor startup failed')
  const loadError = JSON.stringify(options.loadError ?? 'editor rejected document')
  const snapshotDocument = JSON.stringify(options.snapshotDocument ?? { Elements: [], Wires: [] })
  const snapshotUsesDraft = options.snapshotUsesDraft ?? false
  const draftInput = snapshotUsesDraft ? '<input id="draft-editor" value="initial draft">' : ''
  const snapshotResult = snapshotUsesDraft ? `{ ...${snapshotDocument}, Draft: draft }` : snapshotDocument
  const progressMessages = JSON.stringify(options.progressMessages ?? [])
  const holdReady = options.holdReady ?? false
  const snapshotErrors = options.snapshotErrors ?? 0
  const snapshotDelayMs = options.snapshotDelayMs ?? 0
  await page.route('**/circuit-editor/embed.html**', route => route.fulfill({
    contentType: 'text/html',
    body: `${draftInput}<button id="fixture-export">Export</button><script>
      const channel = 'plweb2:phy-engine-web:v1'
      document.getElementById('fixture-export').onclick = () =>
        parent.postMessage({ channel, type: 'editor:export' }, location.origin)
      let initCount = 0
      let loadCount = 0
      let snapshotCount = 0
      let initialized = false
      let draft = 'initial draft'
      const draftEditor = document.getElementById('draft-editor')
      draftEditor?.addEventListener('input', () => { draft = draftEditor.value })
      window.addEventListener('message', event => {
        if (event.data?.channel !== channel) return
        if (event.data.type === 'portal:init' && !initialized) {
          initialized = true
          initCount = (parent.__circuitInitCount || 0) + 1
          parent.__circuitInitCount = initCount
          for (const message of ${progressMessages}) parent.postMessage({ channel, ...message }, location.origin)
          if (${holdReady}) return
          if (initCount <= ${startupErrorCount}) {
            parent.postMessage({ channel, type: 'editor:error', error: ${startupError} }, location.origin)
          } else {
            parent.postMessage({ channel, type: 'editor:ready' }, location.origin)
          }
        }
        if (event.data.type === 'editor:load') {
          loadCount = (parent.__circuitLoadCount || 0) + 1
          parent.__circuitLoadCount = loadCount
          if (loadCount <= ${loadErrorCount}) {
            parent.postMessage({ channel, type: 'editor:response', id: event.data.id, error: ${loadError} }, location.origin)
          } else {
            parent.postMessage({ channel, type: 'editor:response', id: event.data.id, result: { loaded: true } }, location.origin)
          }
        }
        if (event.data.type === 'editor:snapshot') {
          snapshotCount = (parent.__circuitSnapshotCount || 0) + 1
          parent.__circuitSnapshotCount = snapshotCount
          const response = snapshotCount <= ${snapshotErrors}
            ? { channel, type: 'editor:response', id: event.data.id, error: 'snapshot failed' }
            : { channel, type: 'editor:response', id: event.data.id, result: { document: ${snapshotResult}, thumbnail: null } }
          window.setTimeout(() => parent.postMessage(response, location.origin), ${snapshotDelayMs})
        }
      })
    </script>`,
  }))
}

test('portal hosts the editor and restricts bridged API requests', { tag: '@webgl' }, async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'The headless Firefox/WebKit runners do not provide WebGL contexts')
  test.setTimeout(180_000)
  await page.goto('/#/lab')
  const consent = page.getByRole('button', { name: 'Got it' })
  if (await consent.isVisible().catch(() => false)) await consent.click()
  const frame = page.frameLocator('iframe')
  await expect(frame.locator('#viewport')).toBeVisible({ timeout: 120_000 })
  const editorFrame = page.frame({ url: /embed\.html/ })
  if (editorFrame) {
    await editorFrame.waitForFunction(() => !!(window as any).__app, null, { timeout: 120_000 })
    await editorFrame.evaluate(() => { (window as any).__app.ui.enablePaletteThumbnails = () => {} })
  }
  await expect(frame.locator('#loading')).toHaveCount(0, { timeout: 120_000 })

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
  await expect(frame.locator('#btn-ar')).toHaveCount(1)
  await expect(page.getByTestId('circuit-export')).toHaveCount(0)
  await frame.locator('#btn-more').click({ timeout: 60_000 })
  await frame.locator('#more-menu [data-act="io"]').click({ timeout: 60_000 })
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 90_000 }),
    frame.locator('#io-menu [data-act="export"]').click({ timeout: 60_000 }),
  ])
  expect(download.suggestedFilename()).toBe('circuit.plsave')
})

test('community export waits for the requested save and preserves standalone autosave', { tag: '@webgl' }, async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'The headless Firefox/WebKit runners do not provide WebGL contexts')
  test.setTimeout(180_000)
  await page.addInitScript(() => localStorage.setItem('phyweb.autosave.v1', 'standalone-recovery'))
  await page.route('**/api/Contents/GetSummary', route => route.fulfill({ json: {
    Status: 200, Data: { ID: 'summary-id', ContentID: 'save-id', Type: 0 },
  } }))
  let release!: () => void
  const gate = new Promise<void>(resolve => { release = resolve })
  let requested = false
  await page.route('**/api/Contents/GetExperiment', async route => {
    expect(route.request().postDataJSON().ContentID).toBe('save-id')
    requested = true
    await gate
    await route.fulfill({ json: { Status: 200, Data: {
      Type: 0,
      StatusSave: JSON.stringify({ Elements: [{
        ModelID: 'Resistor', Identifier: 'portal-test-r', Position: '0,0,0', Properties: { 电阻: 100 },
      }], Wires: [] }),
    } } })
  })
  await page.goto('/#/lab?id=summary-id&category=Experiment')
  try {
    await expect.poll(async () => {
      const failure = page.getByTestId('circuit-load-error')
      if (await failure.isVisible()) return await failure.innerText()
      return requested ? 'requested' : 'waiting for editor readiness'
    }, { timeout: 70_000 }).toBe('requested')
    await expect(page.getByTestId('circuit-startup-progress')).toBeVisible()
  } finally {
    release()
  }
  await expect(page.getByTestId('circuit-startup-progress')).toHaveCount(0, { timeout: 60_000 })
  const frame = page.frameLocator('iframe')
  await frame.locator('#btn-more').click({ timeout: 60_000 })
  await frame.locator('#more-menu [data-act="io"]').click({ timeout: 60_000 })
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 90_000 }),
    frame.locator('#io-menu [data-act="export"]').click({ timeout: 60_000 }),
  ])
  const path = await download.path()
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
  signedIn = true
  await page.evaluate(async () => {
    const sessionPath = '/src/services/session.ts'
    const emitterPath = '/src/services/eventEmitter.ts'
    const { saveSession } = await import(sessionPath)
    const { default: emitter } = await import(emitterPath)
    saveSession('test-token', 'test-auth', { ID: 'test-user', Nickname: 'TestUser' })
    emitter.emit('userLogin', { Status: 200, Data: {} })
  })
  await expect(page.getByTestId('circuit-startup-progress')).toHaveCount(0, { timeout: 60_000 })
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
  await expect(page.locator('iframe')).toBeVisible()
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

test('mobile Discussion circuit summaries open the lab and load the cloud save', async ({ page }) => {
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
      ID: 'discussion-circuit', ContentID: 'discussion-save-id', Category: 'Discussion', Type: 0,
      Subject: 'Discussion circuit', Description: [], Tags: [], Image: 0, Language: 'Chinese',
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

  await page.goto('/#/p/Discussion/discussion-circuit')
  await page.locator('button.enter').click()

  await expect(page).toHaveURL(/\/lab/)
  await expect(page.locator('iframe')).toBeVisible()
  await expect(page.getByTestId('circuit-startup-progress')).toHaveCount(0)
  await expect(page.getByTestId('circuit-export')).toHaveCount(0)
  await expect.poll(() => downloadedContentId).toBe('discussion-save-id')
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

test.describe('circuit load retry regressions', () => {
  test('startup retry starts the editor again after a user action', async ({ page }) => {
    await setCircuitLanguage(page, 'en')
    await stubCircuitEditor(page, { startupError: 'WASM initialization failed', startupErrorCount: 1 })
    await page.goto('/#/lab')
    await expect(page.getByTestId('circuit-error-stage')).toHaveText('Editor startup')
    await page.getByTestId('circuit-retry').click()
    await expect(page.getByTestId('circuit-startup-progress')).toHaveCount(0, { timeout: 60_000 })
    expect(await page.evaluate(() => (window as Window & { __circuitInitCount?: number }).__circuitInitCount)).toBe(2)
  })

  test('summary API retry reloads the community save after a user action', async ({ page }) => {
    await setCircuitLanguage(page, 'en')
    await stubCircuitEditor(page)
    let summaryCount = 0
    await page.route('**/api/Contents/GetSummary', route => {
      summaryCount += 1
      return route.fulfill({ json: summaryCount === 1
        ? { Status: 500, Message: 'Server.Exception', Data: null }
        : { Status: 200, Data: { ID: 'summary-id', ContentID: 'save-id', Type: 0 } } })
    })
    await page.route('**/api/Contents/GetExperiment', route => route.fulfill({ json: {
      Status: 200, Data: { Type: 0, StatusSave: JSON.stringify({ Elements: [], Wires: [] }) },
    } }))
    await page.goto('/#/lab?id=summary-retry')
    await expect(page.getByTestId('circuit-error-stage')).toHaveText('Community summary request')
    await page.getByTestId('circuit-retry').click()
    await expect(page.getByTestId('circuit-startup-progress')).toHaveCount(0, { timeout: 60_000 })
    expect(summaryCount).toBe(2)
  })

  test('editor import retry reloads the save after a user action', async ({ page }) => {
    await setCircuitLanguage(page, 'en')
    await stubCircuitEditor(page, { loadError: 'editor rejected document', loadErrorCount: 1 })
    await page.route('**/api/Contents/GetSummary', route => route.fulfill({ json: {
      Status: 200, Data: { ID: 'summary-id', ContentID: 'save-id', Type: 0 },
    } }))
    await page.route('**/api/Contents/GetExperiment', route => route.fulfill({ json: {
      Status: 200, Data: { Type: 0, StatusSave: JSON.stringify({ Elements: [], Wires: [] }) },
    } }))
    await page.goto('/#/lab?id=import-retry')
    await expect(page.getByTestId('circuit-error-stage')).toHaveText('Editor import')
    await page.getByTestId('circuit-retry').click()
    await expect(page.getByTestId('circuit-startup-progress')).toHaveCount(0, { timeout: 60_000 })
    expect(await page.evaluate(() => (window as Window & { __circuitLoadCount?: number }).__circuitLoadCount)).toBe(2)
  })
})

const exportLocales = [
  { language: 'zh', stage: '导出快照', retry: '重试', continueEditing: '继续编辑' },
  { language: 'en', stage: 'Export snapshot', retry: 'Retry', continueEditing: 'Continue editing' },
  { language: 'de', stage: 'Schnappschuss exportieren', retry: 'Erneut versuchen', continueEditing: 'Weiter bearbeiten' },
  { language: 'fr', stage: 'Export de l’instantané', retry: 'Réessayer', continueEditing: 'Continuer la modification' },
  { language: 'ja', stage: 'スナップショットのエクスポート', retry: '再試行', continueEditing: '編集を続ける' },
] as const

test.describe('circuit export diagnostics', () => {
  test('retries snapshot export in the same editor without losing unsaved data', async ({ page }) => {
    await setCircuitLanguage(page, 'en')
    await stubCircuitEditor(page, {
      snapshotErrors: 1,
      snapshotUsesDraft: true,
      snapshotDocument: { Elements: [], Wires: [] },
    })
    await page.goto('/#/lab')
    const iframe = page.locator('iframe')
    await expect(page.getByTestId('circuit-startup-progress')).toHaveCount(0, { timeout: 60_000 })
    const iframeToken = await iframe.evaluate(element => {
      const token = `editor-${Date.now()}-${Math.random()}`
      element.setAttribute('data-test-editor-token', token)
      return token
    })
    await page.frameLocator('iframe').locator('#draft-editor').fill('draft-edited-by-user')

    await page.frameLocator('iframe').locator('#fixture-export').click()
    await expect(page.getByTestId('circuit-export-error')).toBeVisible()
    await expect(page.getByTestId('circuit-export-error-stage')).toHaveText('Export snapshot')
    await expect(page.getByTestId('circuit-export-retry')).toHaveText('Retry')
    await expect(page.getByTestId('circuit-export-dismiss')).toHaveText('Continue editing')
    expect(await page.evaluate(() => (window as Window & { __circuitSnapshotCount?: number }).__circuitSnapshotCount)).toBe(1)

    const downloadPromise = page.waitForEvent('download')
    await page.getByTestId('circuit-export-retry').click()
    const savedPath = await (await downloadPromise).path()
    const saved = JSON.parse(await readFile(savedPath!, 'utf8'))
    expect(saved.Draft).toBe('draft-edited-by-user')
    expect(await iframe.evaluate(element => ({ connected: element.isConnected, token: element.getAttribute('data-test-editor-token') })))
      .toEqual({ connected: true, token: iframeToken })
    expect(await page.evaluate(() => ({
      initCount: (window as Window & { __circuitInitCount?: number }).__circuitInitCount,
      loadCount: (window as Window & { __circuitLoadCount?: number }).__circuitLoadCount ?? 0,
      snapshotCount: (window as Window & { __circuitSnapshotCount?: number }).__circuitSnapshotCount,
    }))).toEqual({ initCount: 1, loadCount: 0, snapshotCount: 2 })
    await expect(page.getByTestId('circuit-export-error')).toHaveCount(0)
  })

  test('does not apply a pending snapshot result after the editor is unmounted', async ({ page }) => {
    await setCircuitLanguage(page, 'en')
    await stubCircuitEditor(page, { snapshotDelayMs: 250 })
    let downloadSeen = false
    page.on('download', () => { downloadSeen = true })
    await page.goto('/#/lab')
    await expect(page.getByTestId('circuit-startup-progress')).toHaveCount(0, { timeout: 60_000 })
    await page.frameLocator('iframe').locator('#fixture-export').click()
    await page.waitForFunction(() => (window as Window & { __circuitSnapshotCount?: number }).__circuitSnapshotCount === 1)
    await page.goto('/#/')
    await new Promise(resolve => setTimeout(resolve, 350))
    expect(downloadSeen).toBe(false)
  })

  for (const locale of exportLocales) {
    test(`localizes export diagnostics in ${locale.language}`, async ({ page }) => {
      await setCircuitLanguage(page, locale.language)
      await stubCircuitEditor(page, { snapshotErrors: 1 })
      await page.goto('/#/lab')
      await expect(page.getByTestId('circuit-startup-progress')).toHaveCount(0, { timeout: 60_000 })
      await page.frameLocator('iframe').locator('#fixture-export').click()

      await expect(page.getByTestId('circuit-export-error-stage')).toHaveText(locale.stage)
      await expect(page.getByTestId('circuit-export-retry')).toHaveText(locale.retry)
      await expect(page.getByTestId('circuit-export-dismiss')).toHaveText(locale.continueEditing)
    })
  }
})


test.describe('structured circuit startup diagnostics', () => {
  const progress = (stage: string, state: string, revision: number, extra: Record<string, unknown> = {}) => ({
    type: 'editor:progress', scope: 'startup', generation: 1, stage, state, revision, ...extra,
  })

  test('shows the actual startup stage and keeps it when a resource event arrives', async ({ page }) => {
    await setCircuitLanguage(page, 'en')
    await stubCircuitEditor(page, {
      holdReady: true,
      progressMessages: [
        progress('wasm', 'loading', 4),
        progress('component', 'failed', 5, { scope: 'resource', error: { category: 'network' } }),
        progress('catalog', 'loading', 2, { replay: true }),
      ],
    })
    await page.goto('/#/lab')
    await expect(page.getByTestId('circuit-startup-progress')).toHaveText('Editor startup: WASM initialization (in progress)')
    await expect(page.getByTestId('circuit-load-error')).toHaveCount(0)
    await page.frameLocator('iframe').locator('body').evaluate(() => {
      parent.postMessage({ channel: 'plweb2:phy-engine-web:v1', type: 'editor:ready' }, location.origin)
    })
    await expect(page.getByTestId('circuit-startup-progress')).toHaveCount(0)
  })

  test('displays a sanitized typed failure instead of an untrusted error string', async ({ page }) => {
    await setCircuitLanguage(page, 'en')
    await stubCircuitEditor(page, {
      holdReady: true,
      progressMessages: [{
        type: 'editor:error', scope: 'startup', generation: 1, revision: 3,
        stage: 'engine-js', diagnostic: { category: 'http', status: 503, message: 'private-secret' },
        error: 'https://private.example/?token=private-secret', replay: true,
      }],
    })
    await page.goto('/#/lab')
    await expect(page.getByTestId('circuit-error-stage')).toHaveText('Editor startup')
    await expect(page.getByTestId('circuit-error-detail')).toContainText('Engine JavaScript')
    await expect(page.getByTestId('circuit-error-detail')).toContainText('HTTP 503')
    await expect(page.getByTestId('circuit-load-error')).not.toContainText('private-secret')
    await expect(page.getByTestId('circuit-export')).toHaveCount(0)
  })

  test('a startup timeout retains the last stage without calling it a network failure', async ({ page }) => {
    await setCircuitLanguage(page, 'en')
    await page.clock.install()
    await stubCircuitEditor(page, { holdReady: true, progressMessages: [progress('scene', 'loading', 2)] })
    await page.goto('/#/lab')
    await expect(page.getByTestId('circuit-startup-progress')).toContainText('Scene resources')
    await page.clock.fastForward(60_001)
    await expect(page.getByTestId('circuit-error-detail')).toContainText('Scene resources')
    await expect(page.getByTestId('circuit-error-detail')).toContainText('60 seconds')
    await expect(page.getByTestId('circuit-error-detail')).not.toContainText('network')
  })

  for (const [language, stage] of [
    ['zh', '首帧渲染'], ['en', 'First frame'], ['de', 'Erstes Bild'],
    ['fr', 'Première image'], ['ja', '最初のフレーム'],
  ]) {
    test(`renders the first-frame failure stage in ${language}`, async ({ page }) => {
      await setCircuitLanguage(page, language)
      await stubCircuitEditor(page, {
        holdReady: true,
        progressMessages: [progress('editor-ready', 'failed', 8, { error: { category: 'runtime' } })],
      })
      await page.goto('/#/lab')
      await expect(page.getByTestId('circuit-error-detail')).toContainText(stage)
      await expect(page.getByTestId('circuit-load-error')).not.toContainText('circuitLab.')
    })
  }
})
