import { ref } from 'vue'
import storageManager from './storage'
import { showNotification } from '@popup/naiveui'
import { isRequestInterruptedError, isRequestInterruptedMessage } from './api/requestInterruption'

/**
 * Credential keys whose string values retain only a six-character prefix when masked.
 * API errors can bypass call-site redaction, so captureApiError applies this list.
 */
const SENSITIVE_LOG_KEYS = new Set([
  'token',
  'authCode',
  'Token',
  'AuthCode',
  'AccessKey',
  'Authorization',
  'Policy',
  'Signature',
])

function redactSecrets(value: unknown, depth = 0, seen: Set<object> = new Set()): unknown {
  if (!value || typeof value !== 'object' || depth > 8) return value
  if (seen.has(value as object)) return '[Circular]'
  seen.add(value as object)
  if (Array.isArray(value)) {
    return value.map((item) => redactSecrets(item, depth + 1, seen))
  }
  const record = value as Record<string, unknown>
  const result: Record<string, unknown> = {}
  for (const key of Object.keys(record)) {
    const entry = record[key]
    result[key] =
      typeof entry === 'string' && SENSITIVE_LOG_KEYS.has(key)
        ? `${entry.slice(0, 6)}******`
        : redactSecrets(entry, depth + 1, seen)
  }
  return result
}

export interface ErrorContext {
  type: 'vue' | 'window' | 'promise' | 'custom' | 'api' | 'network'
  message: string
  stack?: string
  component?: string
  source?: string
  lineno?: number
  colno?: number
  method?: string
  url?: string
  statusCode?: number
  responseData?: any
  requestData?: any
  userAgent?: string
  userId?: string
  timestamp?: number
  breadcrumbs?: Breadcrumb[]
  [key: string]: any
}

export interface Breadcrumb {
  timestamp: number
  category: string
  message: string
  data?: any
}

export interface ErrorLog extends ErrorContext {
  id: string
  timestamp: number
  sessionId: string
}

/** Captures diagnostic errors and context for storage, inspection, and reporting. */
class ErrorLogger {
  private logs = ref<ErrorLog[]>([])
  private maxLogs = 100
  private idCounter = 0
  private breadcrumbs: Breadcrumb[] = []
  private maxBreadcrumbs = 20
  private sessionId: string
  private debugMode = true
  private maxJsonDepth = 4
  private isDev = false
  private logTextBuffer = ''
  // Track repeated signatures to suppress duplicate notifications and console details.
  private lastErrorSignature?: string
  private lastErrorTime = 0
  private lastErrorCount = 0
  private dedupInterval = 2500 // Milliseconds before matching message/stack output is allowed again.

  constructor(app: any) {
    this.sessionId = this.generateSessionId()
    this.isDev = import.meta.env.DEV
    this.initDebugMode()

    // Load persisted logs before registering handlers; future writes use a bounded snapshot.
    this.loadLogsFromStorage()

    this.setupGlobalHandlers(app)
  }

  private appendToLogBuffer(log: ErrorLog) {
    this.logTextBuffer += `[${new Date(log.timestamp).toISOString()}] ${log.type.toUpperCase()}\n`
    this.logTextBuffer += `Message: ${log.message}\n`
    if (log.url) this.logTextBuffer += `URL: ${log.url}\n`
    if (log.stack) this.logTextBuffer += `Stack: ${log.stack}\n`
    if (log.statusCode) this.logTextBuffer += `Status: ${log.statusCode}\n`
    if (log.requestData) this.logTextBuffer += `Request: ${JSON.stringify(log.requestData)}\n`
    if (log.responseData) this.logTextBuffer += `Response: ${JSON.stringify(log.responseData)}\n`
    this.logTextBuffer += `${'='.repeat(50)}\n\n`
  }

  private initDebugMode() {
    const debugConfig = storageManager.getObj('userConfig').value?.debugger
    this.debugMode = debugConfig === 'on' || debugConfig === 'export'
  }

  private generateId(prefix: string): string {
    const randomUUID = globalThis.crypto?.randomUUID?.()
    const suffix = randomUUID ?? `${Date.now()}_${this.idCounter++}`
    return `${prefix}_${suffix}`
  }

  private generateSessionId(): string {
    return this.generateId('session')
  }

  /** Bounds nested JSON depth, array length, and object property count for log data. */
  private limitJsonDepth(obj: any, depth = 0): any {
    if (depth >= this.maxJsonDepth) {
      if (typeof obj === 'object' && obj !== null) {
        return `[Object - max depth ${this.maxJsonDepth} reached]`
      }
      return obj
    }

    if (obj === null || obj === undefined) {
      return obj
    }

    if (typeof obj !== 'object') {
      return obj
    }

    if (Array.isArray(obj)) {
      return obj.slice(0, 10).map((item) => this.limitJsonDepth(item, depth + 1))
    }

    const result: any = {}
    const keys = Object.keys(obj).slice(0, 20)

    for (const key of keys) {
      try {
        result[key] = this.limitJsonDepth(obj[key], depth + 1)
      } catch {
        result[key] = '[Error reading property]'
      }
    }

    if (Object.keys(obj).length > 20) {
      result['...'] = `[${Object.keys(obj).length - 20} more properties]`
    }

    return result
  }

  private loadLogsFromStorage() {
    try {
      const stored = localStorage.getItem('error_logs')
      if (stored) {
        this.logs.value = JSON.parse(stored)
        // Read directly to avoid relying on StorageManager while handling storage-related errors.
      }
    } catch (e) {
      console.error('Failed to load error logs from storage', e)
    }
  }

  private saveLogsToStorage() {
    try {
      // Persist selected fields, omitting original Error objects and arbitrary context fields.
      const toStore = this.logs.value.slice(-this.maxLogs).map((log) => {
        return {
          id: log.id,
          timestamp: log.timestamp,
          sessionId: log.sessionId,
          userAgent: log.userAgent,
          userId: log.userId,
          url: log.url,
          type: log.type,
          message: log.message,
          // Keep only the first stack line to reduce storage use.
          stack: log.stack ? String(log.stack).split('\n')[0] : undefined,
          statusCode: log.statusCode,
          responseData: log.responseData,
          requestData: log.requestData,
          breadcrumbs: log.breadcrumbs,
        }
      })

      localStorage.setItem('error_logs', JSON.stringify(toStore))
    } catch (e) {
      console.error('Failed to save error logs to storage', e)
    }
  }

  private setupGlobalHandlers(app: any) {
    // These handlers remain installed for the instance's lifetime; no teardown is provided.
    // Vue error handler
    app.config.errorHandler = (err: any, _vm: any, info: any) => {
      this.captureError({
        type: 'vue',
        message: err?.message || String(err),
        stack: err?.stack,
        // Pass the original Error so the console can expand it.
        error: err,
        component: info,
        breadcrumbs: [...this.breadcrumbs],
      })
    }

    // Window error handler
    window.onerror = (message, source, lineno, colno, error) => {
      this.captureError({
        type: 'window',
        message: String(message),
        stack: error?.stack,
        // Pass the original error object so the console can expand it.
        error,
        source,
        lineno,
        colno,
        breadcrumbs: [...this.breadcrumbs],
      })
      // Returning false leaves the browser's default error reporting enabled.
      return false
    }

    // Unhandled promise rejection
    window.addEventListener('unhandledrejection', (event) => {
      const context: ErrorContext = {
        type: 'promise',
        message: event.reason?.message || String(event.reason),
        stack: event.reason?.stack,
        // Pass the original rejection reason so the console can expand it.
        error: event.reason,
        breadcrumbs: [...this.breadcrumbs],
      }
      this.captureError(context)
      // Suppress native reporting only for likely request interruptions; keep other rejections visible.
      if (this.isBenignRequestInterruption(context)) {
        event.preventDefault()
      }
    })
  }

  /** Records errors, suppressing notifications and error-level output for likely request interruptions. */
  captureError(context: ErrorContext) {
    // Retain interrupted requests for diagnostics without error-level output or notifications.
    const isInterruption = this.isBenignRequestInterruption(context)
    // Debug mode gates custom logs; Vue, window, promise, API, and network errors are always retained.
    if (!this.debugMode && !['vue', 'window', 'promise', 'api', 'network'].includes(context.type)) {
      return
    }

    // Bound request/response data and breadcrumb details before storing the entry.
    const errorLog: ErrorLog = {
      id: this.generateId('error'),
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userAgent: navigator.userAgent,
      userId: storageManager.getObj('userInfo')?.value?.ID || 'unknown',
      url: window.location.href,
      ...context,
      responseData: context.responseData
        ? this.limitJsonDepth(context.responseData)
        : context.responseData,
      requestData: context.requestData
        ? this.limitJsonDepth(context.requestData)
        : context.requestData,
      breadcrumbs:
        context.breadcrumbs?.map((bc) => ({
          ...bc,
          data: bc.data ? this.limitJsonDepth(bc.data) : bc.data,
        })) || [],
    }

    // Suppress repeated output for the last message/stack pair within the deduplication window.
    const signature = `${context.message || ''}||${context.stack || ''}`
    const now = Date.now()
    const isDuplicate =
      signature === this.lastErrorSignature && now - this.lastErrorTime < this.dedupInterval

    // Persist every occurrence, including duplicates.
    if (this.logs.value.length >= this.maxLogs) this.logs.value.shift()
    this.logs.value.push(errorLog)
    this.saveLogsToStorage()

    if (this.isDev) {
      this.appendToLogBuffer(errorLog)
    }

    if (isDuplicate) {
      this.lastErrorCount++
      // Skip console and notification output for duplicates.
      return
    }

    // Summarize prior repeats before starting another deduplication window.
    if (this.lastErrorCount > 1) {
      console.info(`(Previous error repeated ${this.lastErrorCount} times)`)
    }

    // Start a new deduplication window for this signature.
    this.lastErrorSignature = signature
    this.lastErrorTime = now
    this.lastErrorCount = 1

    // Notify only for critical errors that are not likely request interruptions.
    if (this.isErrorCritical(context.type) && !isInterruption) {
      this.showErrorNotification(errorLog, this.lastErrorCount)
    }

    // Keep console output concise; recognized interruptions do not need error details.
    const rawContext = { ...context }
    console.info(context.message)
    if (!isInterruption) {
      if (rawContext.error) {
        // Print the original Error object so it can be expanded when needed.
        console.error('Error object:', rawContext.error)
      } else if (context.stack) {
        console.error('Stack:', context.stack)
      }
    }
    if (this.debugMode && !isInterruption) {
      console.debug('Full context (sanitized):', errorLog)
    }
    console.groupEnd()
  }

  /** Uses the shared error and message heuristics to identify likely request interruptions. */
  private isBenignRequestInterruption(context: ErrorContext): boolean {
    return isRequestInterruptedError(context.error) || isRequestInterruptedMessage(context.message)
  }

  /** Adds a timestamped breadcrumb and retains only the most recent entries. */
  addBreadcrumb(category: string, message: string, data?: any) {
    const breadcrumb: Breadcrumb = {
      timestamp: Date.now(),
      category,
      message,
      data: data ? this.limitJsonDepth(data) : undefined,
    }

    this.breadcrumbs.push(breadcrumb)

    if (this.breadcrumbs.length > this.maxBreadcrumbs) {
      this.breadcrumbs.shift()
    }
  }

  /** Records a custom diagnostic message when debug mode is enabled. */
  writeLog(message: any, category = 'info', data?: any) {
    if (!this.debugMode) return

    const messageStr =
      typeof message === 'string' ? message : JSON.stringify(this.limitJsonDepth(message))
    this.addBreadcrumb(category, messageStr, data)

    this.captureError({
      type: 'custom',
      message: messageStr,
      breadcrumbs: [...this.breadcrumbs],
    })
  }

  /**
   * Records an API failure with bounded request/response data and masked credential
   * fields. Masked strings retain their first six characters.
   */
  captureApiError(
    method: string,
    path: string,
    statusCode: number,
    responseData?: any,
    requestData?: any,
  ) {
    this.captureError({
      type: 'api',
      message: `API Error: ${method} ${path}`,
      method,
      url: path,
      statusCode,
      // Redact credential strings before bounding nested depth, array length, and property count.
      responseData: responseData ? this.limitJsonDepth(redactSecrets(responseData)) : undefined,
      requestData: requestData ? this.limitJsonDepth(redactSecrets(requestData)) : undefined,
      breadcrumbs: [...this.breadcrumbs],
    })
  }

  private isErrorCritical(type: string): boolean {
    return ['vue', 'window', 'promise'].includes(type)
  }

  private showErrorNotification(errorLog: ErrorLog, repeatCount = 1) {
    const shortDescription = repeatCount > 1 ? `Occurred ${repeatCount} times` : ''

    showNotification({
      title: 'Error',
      content: errorLog.message,
      description: shortDescription,
    })

    // Include stored context and any original error when debug mode is enabled.
    if (this.debugMode) {
      console.group(`Error details: ${errorLog.id}`)
      console.log('Sanitized context:', errorLog)
      const raw = (errorLog as any).error
      if (raw) console.log('Original error:', raw)
      console.groupEnd()
    }
  }

  /** Returns the live array of retained error logs. */
  getLogs() {
    return this.logs.value
  }

  /** Returns retained logs matching all nonempty filters. */
  filterLogs(filter: { type?: string; sessionId?: string; userId?: string }) {
    return this.logs.value.filter((log) => {
      if (filter.type && log.type !== filter.type) return false
      if (filter.sessionId && log.sessionId !== filter.sessionId) return false
      if (filter.userId && log.userId !== filter.userId) return false
      return true
    })
  }

  /** Returns the live array of recent diagnostic breadcrumbs. */
  getBreadcrumbs() {
    return this.breadcrumbs
  }

  /** Clears the log and breadcrumb arrays and removes persisted error logs. */
  clearLogs() {
    this.logs.value = []
    this.breadcrumbs = []
    localStorage.removeItem('error_logs')
  }

  /** Summarizes retained logs by type, including the first and last stored entries. */
  getStatistics() {
    const typeCount: { [key: string]: number } = {}
    this.logs.value.forEach((log) => {
      typeCount[log.type] = (typeCount[log.type] || 0) + 1
    })

    return {
      totalErrors: this.logs.value.length,
      sessionId: this.sessionId,
      typeCount,
      firstError: this.logs.value[0],
      lastError: this.logs.value[this.logs.value.length - 1],
    }
  }

  exportToTxt(): void {
    let content = `=== Error Log Report ===\n`
    content += `Generated: ${new Date().toISOString()}\n`
    content += `Session ID: ${this.sessionId}\n`
    content += `Total Errors: ${this.logs.value.length}\n`
    content += `\n=== Statistics ===\n`

    const stats = this.getStatistics()
    Object.entries(stats.typeCount).forEach(([type, count]) => {
      content += `${type}: ${count}\n`
    })

    content += `\n=== Errors ===\n`
    this.logs.value.forEach((log) => {
      content += `\n[${new Date(log.timestamp).toISOString()}] ${log.type.toUpperCase()}\n`
      content += `ID: ${log.id}\n`
      content += `Message: ${log.message}\n`
      content += `URL: ${log.url}\n`
      content += `User: ${log.userId}\n`
      if (log.stack) {
        content += `Stack: ${log.stack}\n`
      }
      if (log.statusCode) {
        content += `Status Code: ${log.statusCode}\n`
      }
      if (log.requestData) {
        content += `\nRequest Data:\n${JSON.stringify(log.requestData, null, 2)}\n`
      }
      if (log.responseData) {
        content += `\nResponse Data:\n${JSON.stringify(log.responseData, null, 2)}\n`
      }
      if (log.breadcrumbs && log.breadcrumbs.length > 0) {
        content += `\nBreadcrumbs:\n`
        log.breadcrumbs.forEach((bc) => {
          content += `  - [${new Date(bc.timestamp).toISOString()}] ${bc.category}: ${bc.message}\n`
        })
      }
      content += `\n${'='.repeat(50)}\n`
    })

    if (content === '') content = 'No error logs available.'
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `error_logs_${new Date().toISOString().slice(0, 10)}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }
}

export default ErrorLogger
