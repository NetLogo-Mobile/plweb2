import { test, expect } from './fixtures'
import {
  injectLoginStateWithoutNavigation,
  waitForPageReady,
  assertNoWhiteScreen,
  TEST_EXPERIMENT_ID,
  TEST_CATEGORY,
  TEST_USER_ID,
} from './test-helpers'

/**
 * WASM 解析器（pltxt2htm 0.27.0）对超过 ~63KiB 的输入会
 * 「memory access out of bounds」并永久污染实例——修复前，本文件构造的
 * 摘要会让详情页所有解析调用（含评论区）连锁崩溃，控制台出现未捕获的
 * RuntimeError。分片守卫（sizeGuard.ts）落地后，页面必须完整渲染。
 */
test.describe('超大摘要分片渲染 (oversize summary chunking)', () => {
  test('超过崩溃阈值的摘要应分片解析并完整渲染', async ({ page }) => {
    // 每行约 200 UTF-8 字节 × 500 行 ≈ 100KB，稳超 63KiB 崩溃阈值
    const line =
      '讨论引用<discussion=6726f367bd3adbd9fcba0296>来自测试用户甲乙丙丁戊己庚辛壬癸</discussion>' +
      '这是一段用于撑大体积的中文正文内容，模拟机器人自动生成的日志作品摘要行。'
    const lines = Array.from({ length: 500 }, (_, i) => `${line} oversize-marker-${i}`)
    const joined = lines.join('\n')
    // 守护测试本身：确保构造的文本确实超过崩溃阈值
    expect(new TextEncoder().encode(joined).length).toBeGreaterThan(65000)

    await injectLoginStateWithoutNavigation(page)
    await page.route('**/api/Contents/GetSummary', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          Status: 200,
          Message: '',
          Data: {
            ID: TEST_EXPERIMENT_ID,
            ContentID: TEST_EXPERIMENT_ID,
            Category: TEST_CATEGORY,
            Subject: 'Oversize Summary Chunking',
            Description: lines,
            Tags: [],
            Image: 0,
            Language: 'Chinese',
            Comments: 0,
            Visibility: 0,
            User: { ID: TEST_USER_ID, Nickname: 'TestUser', Avatar: 0, Verification: 'user' },
            Coauthors: [],
          },
        }),
      })
    })

    await page.goto(`/#/p/${TEST_CATEGORY}/${TEST_EXPERIMENT_ID}`)
    await waitForPageReady(page)
    await assertNoWhiteScreen(page)

    // 页面存活：标题正常
    await expect(page.locator('.cover .title').first()).toHaveText('Oversize Summary Chunking')

    // 全部分片都渲染：最后一行的标记可见（修复前页面已因 WASM 崩溃死掉）
    const intro = page.locator('.intro')
    await expect(intro).toContainText('oversize-marker-0', { timeout: 30000 })
    await expect(intro).toContainText('oversize-marker-499')

    // 行内 discussion 引用仍被解析为链接
    await expect(intro.locator('a').first()).toBeAttached()
  })
})
