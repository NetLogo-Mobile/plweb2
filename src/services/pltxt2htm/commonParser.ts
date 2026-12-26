import { getWasmInstance } from './wasmLoader'
import { getDeallocator } from './deallocator'
import { escapePlainText, splitIntoSafeChunks } from './sizeGuard'

async function commonParser(text: string): Promise<string> {
  const wasmInstance = await getWasmInstance()
  const instanceAny: any = wasmInstance
  if (!instanceAny.__common_parser_fn) {
    instanceAny.__common_parser_fn = wasmInstance.cwrap('common_parser', 'number', ['string'])
  }
  const deallocate = await getDeallocator()
  const parser = instanceAny.__common_parser_fn as (text: string) => number
  const char8_t_const_ptr = parser(text)
  const result = wasmInstance.UTF8ToString(char8_t_const_ptr)
  deallocate(char8_t_const_ptr)
  return result
}

async function parse(source: string) {
  if (!source) return ''
  // 与 advancedParser 相同：WASM 对超大输入会越界崩溃，分片送入并在
  // 单片崩溃时降级为转义纯文本。
  const chunks = splitIntoSafeChunks(source)
  let result = ''
  for (const chunk of chunks) {
    try {
      result += await commonParser(chunk)
    } catch (error) {
      console.warn('[pltxt2htm] common parser failed on a chunk; rendering it as escaped plain text', error)
      result += escapePlainText(chunk)
    }
  }
  return result
}

export default parse
