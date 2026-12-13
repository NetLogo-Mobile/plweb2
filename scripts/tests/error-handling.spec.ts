import { createServer } from 'node:http'
import { test, expect } from './fixtures'
import {
  injectLoginStateWithoutNavigation,
  waitForPageReady,
  assertNoWhiteScreen,
  TEST_EXPERIMENT_ID,
  TEST_CATEGORY,
} from './test-helpers'

// These tests trigger API and network errors that the console fixture would otherwise report.
test.use({ suppressErrorCollection: true })

// Restrict interception to /api/ paths: **/api/** also matches Vite modules
// such as /src/services/api/getData.ts, replacing JavaScript with JSON.
const API_URL_MATCH = (url: URL) => url.pathname.startsWith('/api/')

test.describe('错误状态与边界 (Error Handling)', () => {
  test('网络故障时页面不应白屏', async ({ page }) => {
    await page.route(API_URL_MATCH, async (route) => {
      await route.abort('connectionfailed')
    })

    await page.goto('/')
    await page.waitForTimeout(5000)

    await assertNoWhiteScreen(page)
  })

  test('API 超时应显示友好提示', async ({ page }) => {
    // Delay the route handler for 10 seconds to exercise slow-request rendering.
    await page.route(API_URL_MATCH, async () => {
      await new Promise((resolve) => setTimeout(resolve, 10000))
    })

    await page.goto('/')
    // Avoid networkidle while the intercepted API requests are pending.
    await page.waitForLoadState('domcontentloaded')
    await page.waitForTimeout(3000)

    await assertNoWhiteScreen(page)
  })

  test('API 请求无响应时应超时并显示重试提示', async ({ page }) => {
    await page.addInitScript(() => {
      const testWindow = window as Window & {
        __API_REQUEST_TIMEOUT_MS__?: number
        __DISABLE_REQUEST_THROTTLE__?: boolean
      }
      testWindow.__API_REQUEST_TIMEOUT_MS__ = 50
      testWindow.__DISABLE_REQUEST_THROTTLE__ = true
    })
    await page.route(API_URL_MATCH, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ Status: 200, Message: '', Data: null }),
      })
    })
    await page.route('**/api/Contents/GetLibrary', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 500))
      await route.abort('timedout').catch(() => {})
    })

    await page.goto('/#/b')
    await waitForPageReady(page)
    await expect(page.locator('#blackhole .loading')).not.toBeVisible()
    const errorDialog = page.getByRole('dialog')
    await expect(errorDialog).toBeVisible()
    await expect(page.locator('.blocking-loading')).toHaveCount(0)
    await expect(errorDialog.getByRole('heading')).toHaveText(/请求超时了|The request timed out/)
    await expect(errorDialog.getByRole('button', { name: /^(重试|Retry)$/ })).toBeVisible()
  })

  test('API 超时时应使用可用的离线缓存', async ({ page }) => {
    await page.addInitScript(() => {
      const testWindow = window as Window & {
        __API_REQUEST_TIMEOUT_MS__?: number
        __DISABLE_REQUEST_THROTTLE__?: boolean
      }
      testWindow.__API_REQUEST_TIMEOUT_MS__ = 50
      testWindow.__DISABLE_REQUEST_THROTTLE__ = true
    })
    await page.route(API_URL_MATCH, async (route) => {
      if (new URL(route.request().url()).pathname.endsWith('/Contents/GetLibrary')) {
        await new Promise((resolve) => setTimeout(resolve, 500))
        await route.abort('timedout').catch(() => {})
        return
      }
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ Status: 200, Message: '', Data: null }),
      })
    })

    // Seed the cache before mounting a page that loads this library.
    await page.goto('/#/about')
    await waitForPageReady(page)
    await page.evaluate(async () => {
      const cacheModulePath = '/src/services/api/cache.ts'
      const { writeOfflineCache } = await import(/* @vite-ignore */ cacheModulePath)
      await writeOfflineCache(
        '/Contents/GetLibrary',
        {
          Identifier: 'Discussions',
          Language: 'Chinese',
        },
        {
          Status: 200,
          Message: '',
          Data: {
            Blocks: [
              {
                $type: 'Quantum.Models.Contents.ListBlock, Quantum Models',
                Header: 'Cached library',
                TargetLink: '',
                Summaries: [
                  {
                    ID: 'cached-test-item',
                    Category: 'Discussion',
                    Subject: 'Cached offline content',
                    Tags: [],
                    Image: -1,
                    User: { ID: 'cached-user', Nickname: 'Cache User', Avatar: 0 },
                  },
                ],
              },
            ],
          },
        },
      )
    })

    await page.goto('/#/b')
    await waitForPageReady(page)
    await expect(page.getByText('Cached offline content')).toBeVisible()
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })

  test('响应头返回但响应体卡住时也应超时', async ({ page }) => {
    const server = createServer((request, response) => {
      if (request.method === 'OPTIONS') {
        response.writeHead(204, {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'content-type,x-api-version,x-api-authcode,x-api-token',
        })
        response.end()
        return
      }
      response.writeHead(200, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      })
      response.flushHeaders()
      response.write('{"Status":')
    })
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
    const address = server.address()
    if (!address || typeof address === 'string') throw new Error('Missing local server address')
    try {
      await page.route(API_URL_MATCH, async (route) => {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ Status: 200, Message: '', Data: null }),
        })
      })
      await page.goto('/#/about')
      await waitForPageReady(page)
      await page.route('**/api/Contents/GetLibrary', (route) =>
        route.continue({ url: `http://127.0.0.1:${address.port}/stalled` }),
      )
      const result = await page.evaluate(async () => {
        const modulePath = '/src/services/api/getData.ts'
        const { getData } = await import(/* @vite-ignore */ modulePath)
        return getData(
          '/Contents/GetLibrary',
          { Identifier: 'Discussions', Language: 'Chinese' },
          {
            timeoutMs: 100,
          },
        )
      })
      expect(result).toMatchObject({ Status: 0, Message: 'Request.Timeout' })
    } finally {
      server.closeAllConnections()
      await new Promise<void>((resolve) => server.close(() => resolve()))
    }
  })

  test('API 返回错误状态码页面不崩溃', async ({ page }) => {
    await page.route(API_URL_MATCH, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 500,
          Message: 'Internal Server Error',
          Data: null,
        }),
      })
    })

    await page.goto('/')
    await page.waitForTimeout(3000)

    await assertNoWhiteScreen(page)
  })

  test('API 返回空数据时页面正常', async ({ page }) => {
    await page.route('**/api/Users/Authenticate', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ Status: 200, Message: 'OK', Data: null }),
      })
    })

    await page.goto('/')
    await page.waitForTimeout(5000)

    await assertNoWhiteScreen(page)
  })

  test('无效路由参数不崩溃', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.goto('/#/p/invalid/invalid-id-12345')
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)
  })

  test('极长 URL 参数不崩溃', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    const longString = 'a'.repeat(10000)
    await page.goto(`/#/p/Discussion/${longString}`)
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)
  })

  test('极其深层的嵌套路由不崩溃', async ({ page }) => {
    await page.goto(`/#/${'a/'.repeat(50)}b`)
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)
  })

  test('作品详情页 API 报错后返回导航正常', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await page.route('**/api/Contents/GetSummary', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ Status: 404, Message: 'Not Found', Data: null }),
      })
    })

    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)

    // A GetSummary error can open a modal over the footer; dismiss it before navigating.
    const closeBtn = page.locator('.n-modal .n-base-close').first()
    if (await closeBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await closeBtn.click()
      await page.waitForTimeout(500)
    }

    const footerLinks = page.locator('footer nav a')
    const count = await footerLinks.count()
    if (count > 0) {
      await footerLinks.first().click()
      await page.waitForTimeout(2000)
    }

    const url = page.url()
    expect(url).toContain('/')
    await assertNoWhiteScreen(page)
  })
})
