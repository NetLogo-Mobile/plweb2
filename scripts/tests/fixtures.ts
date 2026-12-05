import { test as base, expect } from '@playwright/test'

const NOISE_KEYWORDS = [
  'favicon',
  'manifest',
  'service-worker',
  'sw.ts',
  '404',
  // The static CDN can return 424 for missing images. Match the browser's
  // resource error phrase so application failures such as
  // "Avatar upload returned 424" are still reported.
  'status of 424',
  'Failed Dependency',
  'CORS',
  'oss-cn-hongkong.aliyuncs.com',
  'ERR_ABORTED',
  // Navigation can abort in-flight requests; ignore the resulting browser console errors.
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

export const test = base.extend<{ autoCollectErrors: void; suppressErrorCollection: boolean }>({
  // Tests that expect console errors can opt out with test.use({ suppressErrorCollection: true }).
  suppressErrorCollection: [false, { option: true }],

  autoCollectErrors: [
    async ({ page, suppressErrorCollection }, use) => {
      if (suppressErrorCollection) {
        await use()
        return
      }
      const errors: string[] = []
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          errors.push(msg.text())
        }
      })
      await use()
      const critical = errors.filter((e) => !NOISE_KEYWORDS.some((kw) => e.includes(kw)))
      expect(critical.length, critical.length > 0 ? `控制台错误: ${critical.join(' | ')}` : '').toBe(0)
    },
    { auto: true },
  ],
})

export { expect }
