import { test, expect } from './fixtures'
import type { Page } from '@playwright/test'
import {
  injectLoginStateWithoutNavigation,
  TEST_CATEGORY,
  TEST_EXPERIMENT_ID,
  waitForPageReady,
} from './test-helpers'

// Every API call but the one under test is answered with an empty success.
const API_URL_MATCH = (url: URL) => url.pathname.startsWith('/api/')

async function mockOtherApi(page: Page) {
  await page.route(API_URL_MATCH, async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ Status: 200, Message: '', Data: null }),
    })
  })
}

function mockSummaryError(page: Page, status: number, message: string) {
  return page.route('**/api/Contents/GetSummary', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ Status: status, Message: message, Data: null }),
    })
  })
}

const detailUrl = `/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`
const dialogTitle = '#api-error-dialog-title'

test.describe('API 错误呈现 (API error presentation)', () => {
  // These tests intentionally trigger error dialogs, which log to the console.
  test.use({ suppressErrorCollection: true })

  // All requests here are mocked, so skip outbound pacing (it only guards the live API).
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        'userConfig',
        JSON.stringify({
          value: { language: 'zh', languageManuallySelected: true },
          time: Date.now(),
          maxAgeMs: 30 * 24 * 60 * 60 * 1000,
        }),
      )
      ;(
        window as unknown as { __DISABLE_REQUEST_THROTTLE__: boolean }
      ).__DISABLE_REQUEST_THROTTLE__ = true
    })
  })

  test('可重试的服务器错误应显示本地化说明和重试按钮，而不是原始错误键', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockOtherApi(page)
    await mockSummaryError(page, 500, 'Server.Exception')

    await page.goto(detailUrl)
    await waitForPageReady(page)

    const title = page.locator(dialogTitle)
    await expect(title).toBeVisible({ timeout: 10000 })
    // Assert the curated catalog copy, not merely that the raw backend key is absent.
    await expect(title).toHaveText('服务器开小差了')
    await expect(
      page.getByText('服务器处理这次请求时出了点问题。稍等片刻再试一次，通常就能恢复。', {
        exact: true,
      }),
    ).toBeVisible()
    await expect(page.getByText('Server.Exception', { exact: true })).toHaveCount(0)
    // A retryable failure offers a retry action.
    await expect(page.getByRole('button', { name: '重试' })).toBeVisible()
  })

  test('永久性错误应只显示单按钮说明', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockOtherApi(page)
    await mockSummaryError(page, 404, 'Content.Not.Found')

    await page.goto(detailUrl)
    await waitForPageReady(page)

    const title = page.locator(dialogTitle)
    await expect(title).toBeVisible({ timeout: 10000 })
    await expect(title).not.toHaveText('Content.Not.Found')
    // No retry action for a permanent failure; only a dismiss-style confirm button remains.
    await expect(page.getByRole('button', { name: '重试' })).toHaveCount(0)
  })

  test('复用错误弹窗时应同步更新按钮标签和单按钮布局', async ({ page }) => {
    await page.goto('/')
    await page.evaluate(async () => {
      const servicePath = '/src/services/popup/apiError.ts'
      const { showAPiError } = await import(/* @vite-ignore */ servicePath)
      showAPiError('First error', 'First message', async () => undefined, {
        confirmLabel: 'Retry now',
      })
      showAPiError('Second error', 'Second message', undefined, {
        confirmLabel: 'Got it',
        singleAction: true,
      })
    })

    await expect(page.locator(dialogTitle)).toHaveText('Second error')
    await expect(page.getByText('Second message', { exact: true })).toBeVisible()
    const dialog = page.getByRole('dialog', { name: 'Second error' })
    await expect(dialog.getByRole('button', { name: 'Got it' })).toBeVisible()
    await expect(dialog.getByRole('button', { name: 'Retry now' })).toHaveCount(0)
    await expect(dialog.getByRole('button', { name: '取消' })).toHaveCount(0)
  })

  test('没有 HTTP 状态的网络失败应显示可重试的断网文案', async ({ page }) => {
    await page.goto('/')
    const errors = await page.evaluate(async () => {
      const i18nPath = '/src/i18n/index.ts'
      const { default: i18n } = await import(/* @vite-ignore */ i18nPath)
      i18n.global.locale.value = 'Chinese'
      const textModulePath = '/src/i18n/apiErrorText.ts'
      const { describeApiError } = await import(/* @vite-ignore */ textModulePath)
      return [
        describeApiError({ Status: 0 }),
        describeApiError({ Status: 0, Message: 'Network Error' }),
      ].map((result) => ({
        code: result.info.code,
        retryable: result.info.retryable,
        title: result.title,
        message: result.message,
      }))
    })

    for (const error of errors) {
      expect(error.code).toBe('Network.Offline')
      expect(error.retryable).toBe(true)
      expect(error.title).toBe('网络似乎断开了')
      expect(error.message).toContain('检查 Wi-Fi 或移动数据')
      expect(error.message).not.toContain('(0)')
    }
  })

  test('上传超时提示用户先检查状态，不提供可能重复提交的重试', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockOtherApi(page)
    await page.route('**/api/Contents/SubmitExperiment', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 500))
      await route.abort('timedout').catch(() => {})
    })
    await page.goto('/#/about')
    await waitForPageReady(page)
    const response = await page.evaluate(async () => {
      const apiPath = '/src/services/api/getData.ts'
      const { getData } = await import(/* @vite-ignore */ apiPath)
      const popupPath = '/src/services/popup/apiError.ts'
      const { showApiError } = await import(/* @vite-ignore */ popupPath)
      const result = await getData('/Contents/SubmitExperiment', {}, { timeoutMs: 50 })
      showApiError(result, () => {
        throw new Error('Uncertain uploads must not retry')
      })
      return result
    })

    expect(response).toMatchObject({ Status: 0, Message: 'Request.Timeout.Uncertain' })
    const dialog = page.getByRole('dialog', { name: '请先确认上传结果' })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('button', { name: '重试', exact: true })).toHaveCount(0)
    await expect(dialog.getByRole('button')).toHaveCount(1)
  })

  for (const [operation, endpoint] of [
    ['detail', 'GetSummary'],
    ['list', 'QueryExperiments'],
    ['workspace', 'GetWorkspace'],
    ['publish', 'SubmitExperiment'],
  ] as const) {
    test(`编辑器 ${operation} 超时应保留本地化提示`, async ({ page }) => {
      await injectLoginStateWithoutNavigation(page)
      await mockOtherApi(page)
      await page.route(`**/api/Contents/${endpoint}`, async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 500))
        await route.abort('timedout').catch(() => {})
      })
      await page.goto('/#/about')
      await waitForPageReady(page)
      const message = await page.evaluate(async (operation) => {
        const testWindow = window as Window & { __API_REQUEST_TIMEOUT_MS__?: number }
        testWindow.__API_REQUEST_TIMEOUT_MS__ = 50
        const cloudPath = '/src/services/editor/cloudWorks.ts'
        const cloud = await import(/* @vite-ignore */ cloudPath)
        const work = {
          id: 'timeout-work',
          contentId: 'timeout-work',
          category: 'Discussion',
          subject: 'Timeout work',
          markdown: '',
          language: 'Chinese',
          tags: [],
          rawSummary: { ID: 'timeout-work', User: { ID: '6666ff550b5f97d6e49d12d7' } },
        }
        try {
          if (operation === 'detail') await cloud.loadWorkDetail(work)
          else if (operation === 'list') await cloud.fetchEditableWorks([])
          else if (operation === 'workspace') await cloud.fetchWorkspace(work)
          else await cloud.publishEditorWork(work, 'Updated content', 'Updated title')
          return ''
        } catch (error) {
          return (error as Error).message
        }
      }, operation)
      expect(message).toBe(
        operation === 'publish'
          ? '请求超时前，服务器可能已收到这次上传。请先查看内容状态，再决定是否重试。'
          : '网络有点慢，服务器没能及时响应。请稍后重试。',
      )
    })
  }

  test('未知 401 错误不应被误当作登录失效', async ({ page }) => {
    await page.goto('/')
    const error = await page.evaluate(async () => {
      const textModulePath = '/src/i18n/apiErrorText.ts'
      const { describeApiError } = await import(/* @vite-ignore */ textModulePath)
      const result = describeApiError({ Status: 401, Message: 'Gateway.Unauthorized' })
      return { strategy: result.strategy, code: result.info.code }
    })

    expect(error).toEqual({ strategy: 'prompt', code: 'Gateway.Unauthorized' })
  })

  test('后端旧错误码与消息发送错误应命中可读文案', async ({ page }) => {
    await page.goto('/')
    const descriptions = await page.evaluate(async () => {
      const i18nPath = '/src/i18n/index.ts'
      const { default: i18n } = await import(/* @vite-ignore */ i18nPath)
      i18n.global.locale.value = 'Chinese'
      const textModulePath = '/src/i18n/apiErrorText.ts'
      const { describeApiError } = await import(/* @vite-ignore */ textModulePath)
      return [
        describeApiError({ Status: 403, Message: 'Social.Validation.Failed' }).title,
        describeApiError({ Status: 403, Message: 'Social.Blocked' }).title,
        describeApiError({ Status: 500, Message: 'Message.Send.Failed' }).title,
      ]
    })

    expect(descriptions).toEqual(['社交账号验证失败', '没有操作权限', '服务器开小差了'])
  })

  test('未知错误键也应显示可读的兜底文案', async ({ page }) => {
    await injectLoginStateWithoutNavigation(page)
    await mockOtherApi(page)
    await mockSummaryError(page, 400, 'Some.Unknown.Error')

    await page.goto(detailUrl)
    await waitForPageReady(page)

    const title = page.locator(dialogTitle)
    await expect(title).toBeVisible({ timeout: 10000 })
    await expect(page.getByText('Some.Unknown.Error', { exact: true })).toHaveCount(0)
    await expect(title).toHaveText(/.+/)
  })
})
