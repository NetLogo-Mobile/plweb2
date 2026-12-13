/**
 * WASM 解析器输入体量守卫。
 *
 * pltxt2htm.wasm（0.27.0）的 `fixedadv_parser` / `common_parser` 对超过
 * ~63 KiB（UTF-8 字节）的输入会写越界（RuntimeError: memory access out
 * of bounds），且崩溃后同一 WASM 实例永久失效，页面上后续所有解析调用
 * 一并失败。大日志作品（摘要/评论由 bot 自动生成、行数上千）会触发。
 *
 * 在前端把超长文本按行边界切成安全的小块逐段送入解析器即可规避；
 * 单行超限的极端情况按字符硬切。实测 48 KiB 以内输出膨胀后仍远低于
 * 崩溃边界（真实 64 KiB 文本分 2 片解析：336 个内联引用零丢失）。
 */

const WASM_SAFE_INPUT_BYTES = 48 * 1024

const textEncoder = new TextEncoder()

/**
 * 将文本切成每片 UTF-8 字节数不超过 limit 的块。
 * 优先在换行符处断开；无换行的超长单行按字符硬切。
 * 各片拼接后与原文完全一致，不增删任何字符。
 */
export function splitIntoSafeChunks(text: string, limit: number = WASM_SAFE_INPUT_BYTES): string[] {
  if (textEncoder.encode(text).length <= limit) return [text]

  const chars = Array.from(text)
  const widths: number[] = new Array(chars.length)
  for (let i = 0; i < chars.length; i++) widths[i] = textEncoder.encode(chars[i]).length

  const chunks: string[] = []
  let start = 0
  while (start < chars.length) {
    let acc = 0
    let end = start
    let lastLineBreak = -1
    while (end < chars.length && acc + widths[end] <= limit) {
      acc += widths[end]
      if (chars[end] === '\n') lastLineBreak = end + 1
      end++
    }
    if (end >= chars.length) {
      chunks.push(chars.slice(start).join(''))
      break
    }
    // 能在行边界断就在行边界断，否则（无换行的超长单行）按字符硬切
    const cut = lastLineBreak > start ? lastLineBreak : end
    chunks.push(chars.slice(start, cut).join(''))
    start = cut
  }
  return chunks
}

/**
 * WASM 崩溃时的降级渲染：转义为纯 HTML 文本。
 * 正常内容永远不会走到这里；它保证解析器崩溃时页面仍能读出原文，
 * 而不是整页死亡。
 */
export function escapePlainText(text: string): string {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
  return `<p>${escaped.replace(/\n/g, '<br />')}</p>`
}
