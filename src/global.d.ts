import type { MessageReactive as _MessageReactive } from 'naive-ui'
import type { Logger } from './services/api/logWriter'
import type ErrorLogger from './services/errorLogger'

declare global {
  interface Window {
    $BaseUrls: { api?: string; static?: string }
    $Logger: Logger
    $ErrorLogger: ErrorLogger
  }

  const __APP_VERSION__: string
  const __BUILD_DATE__: string
  const __BUILD_HASH__: string
  const __ELECTRON__: true | undefined
}

export {}
