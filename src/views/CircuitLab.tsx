import { defineComponent, onMounted, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { classifyApiError } from '@api/errors.ts'
import { getApiRequestTimeoutMs, getData } from '@api/getData'
import { isRequestInterruptedError } from '@api/requestInterruption.ts'
import Emitter from '@services/eventEmitter'
import { isLoggedIn, isLoginRequired } from '@services/session'
import {
  CIRCUIT_EDITOR_IMPORT_TIMEOUT_MS,
  CIRCUIT_EDITOR_INITIALIZATION_TIMEOUT_MS,
  CIRCUIT_EDITOR_REQUEST_TIMEOUT_MS,
  CircuitEditorBridge,
  CircuitInitializationError,
  type CircuitProgress,
} from '@services/editor/circuitBridge'
import type { ApiPath } from '@api/types'
import type { Result } from '../pl-serve-type-main/type/main'
import styles from './CircuitLab.module.css'

type CircuitFailureStage = 'startup' | 'summary' | 'experiment' | 'document' | 'import'

type CircuitFailure = {
  stage: CircuitFailureStage
  detail: string
  retryable: boolean
}

type CircuitExportFailure = {
  detail: string
  retryable: boolean
}

class CircuitLoadError extends Error {
  readonly stage: CircuitFailureStage
  readonly retryable: boolean

  constructor(stage: CircuitFailureStage, detail: string, retryable: boolean) {
    super(detail)
    this.name = 'CircuitLoadError'
    this.stage = stage
    this.retryable = retryable
  }
}

function toCircuitDocument(value: Record<string, unknown>) {
  const nested = value.Experiment && typeof value.Experiment === 'object' && !Array.isArray(value.Experiment)
    ? value.Experiment as Record<string, unknown>
    : null
  const source = nested || value
  if (Number(source.Type) !== 0) throw new Error('invalid circuit document')
  let status = source.StatusSave
  if (typeof status === 'string') {
    try { status = JSON.parse(status) } catch { throw new Error('invalid circuit document') }
  }
  if (!status || typeof status !== 'object' || Array.isArray(status)) throw new Error('invalid circuit document')
  const circuit = status as Record<string, unknown>
  if (!Array.isArray(circuit.Elements) || !Array.isArray(circuit.Wires)) throw new Error('invalid circuit document')
  if (nested) return value
  return {
    Type: 0,
    Experiment: {
      ID: value.ID ?? null,
      Type: 0,
      Components: circuit.Elements.length,
      Subject: value.Subject ?? null,
      StatusSave: JSON.stringify(circuit),
      CameraSave: typeof value.CameraSave === 'string' ? value.CameraSave : JSON.stringify(value.CameraSave || {}),
      Version: value.Version ?? 2404,
      CreationDate: value.CreationDate ?? Date.now(),
      Paused: false,
      Summary: null,
      Plots: null,
    },
  }
}

export default defineComponent({
  name: 'CircuitLab',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const { t } = useI18n()
    const frameHost = ref<HTMLElement | null>(null)
    const loading = ref(true)
    const failure = ref<CircuitFailure | null>(null)
    const exportFailure = ref<CircuitExportFailure | null>(null)
    const message = ref('')
    const editorReady = ref(false)
    const startupProgress = ref<CircuitProgress | null>(null)
    const exporting = ref(false)
    const forcePortraitFallback = ref(false)
    let bridge: CircuitEditorBridge | null = null
    let removeBack: (() => void) | null = null
    let removeProgress: (() => void) | null = null
    let awaitingLogin = false
    let orientationLocked = false
    let mounted = true

    function stageName(stage: CircuitFailureStage) {
      return t(`circuitLab.failureStages.${stage}`)
    }

    function updatePortraitFallback() {
      forcePortraitFallback.value = window.innerWidth <= 767 && window.innerHeight > window.innerWidth
    }

    async function requestLandscape() {
      if (!window.matchMedia('(max-width: 767px)').matches) return
      const orientation = window.screen?.orientation as
        | (ScreenOrientation & { lock?: (value: 'landscape') => Promise<void> })
        | undefined
      if (typeof orientation?.lock !== 'function') return
      try {
        await orientation.lock('landscape')
        orientationLocked = true
      } catch {
        // CSS rotates the lab viewport when the browser does not allow orientation locking.
      }
    }

    function promptLogin(result: { Status?: number; Message?: string }): boolean {
      if (!isLoginRequired(result)) return false
      awaitingLogin = true
      failure.value = null
      exportFailure.value = null
      message.value = t('user.clickToLogin')
      Emitter.emit('loginRequired')
      return true
    }

    function apiFailure(stage: CircuitFailureStage, result: { Status?: number; Message?: string; Data?: unknown }, path: string) {
      const info = classifyApiError(result)
      if (info.code === 'Request.Timeout') {
        const seconds = Math.ceil(getApiRequestTimeoutMs(path) / 1000)
        return new CircuitLoadError(stage, t('circuitLab.failureTimedOut', { seconds }), true)
      }
      if (info.code === 'Network.Offline') {
        return new CircuitLoadError(stage, t('circuitLab.failureNetwork'), true)
      }
      if (result.Status === 200 && !result.Data) {
        return new CircuitLoadError(stage, t('circuitLab.failureEmptyResponse'), false)
      }
      const code = /^[A-Za-z0-9_.-]{1,80}$/.test(info.code) ? info.code : 'Unknown'
      const detail = info.status > 0
        ? t('circuitLab.failureApiResponse', { status: info.status, code })
        : t('circuitLab.failureUnknown')
      return new CircuitLoadError(stage, detail, info.retryable)
    }

    function thrownFailure(stage: CircuitFailureStage, cause: unknown, requestTimeoutMs?: number) {
      if (stage === 'startup' && cause instanceof CircuitInitializationError && cause.progress) {
        const progress = cause.progress
        const stageLabel = t(`circuitLab.startupStages.${progress.stage}`)
        let detail = t('circuitLab.failureUnknown')
        if (cause.timedOut) {
          detail = t('circuitLab.failureTimedOut', { seconds: CIRCUIT_EDITOR_INITIALIZATION_TIMEOUT_MS / 1000 })
        } else if (progress.error?.status !== undefined) {
          detail = t('circuitLab.failureResourceStatus', { status: progress.error.status })
        } else if (progress.error) {
          detail = t(`circuitLab.startupErrors.${progress.error.category}`)
        }
        return new CircuitLoadError(stage, `${t('circuitLab.startupLastStage', { stage: stageLabel })} ${detail}`, true)
      }
      const raw = cause instanceof Error ? cause.message : String(cause ?? '')
      if (/timed?\s*out|timeout/i.test(raw)) {
        const timeoutMs = requestTimeoutMs ?? (stage === 'startup'
          ? CIRCUIT_EDITOR_INITIALIZATION_TIMEOUT_MS
          : stage === 'import'
            ? CIRCUIT_EDITOR_IMPORT_TIMEOUT_MS
            : getApiRequestTimeoutMs(stage === 'summary' ? '/Contents/GetSummary' : '/Contents/GetExperiment'))
        return new CircuitLoadError(stage, t('circuitLab.failureTimedOut', { seconds: Math.ceil(timeoutMs / 1000) }), true)
      }
      const httpStatus = raw.match(/\b(?:HTTP(?:\s+status)?\s*|status(?:\s+code)?\s*[:=]?\s*)([45]\d{2})\b/i)
        || raw.match(/\b([45]\d{2})\s*:/)
      if (httpStatus) {
        return new CircuitLoadError(stage, t('circuitLab.failureResourceStatus', { status: httpStatus[1] }), true)
      }
      if (isRequestInterruptedError(cause) || (stage !== 'startup' && /network|fetch/i.test(raw))) {
        return new CircuitLoadError(stage, t('circuitLab.failureNetwork'), true)
      }
      return new CircuitLoadError(stage, t('circuitLab.failureUnknown'), stage !== 'document')
    }

    function presentFailure(cause: unknown, fallbackStage: CircuitFailureStage) {
      const issue = cause instanceof CircuitLoadError ? cause : thrownFailure(fallbackStage, cause)
      failure.value = {
        stage: issue.stage,
        detail: issue.message,
        retryable: issue.retryable,
      }
      message.value = ''
    }

    function presentExportFailure(cause: unknown) {
      // Snapshot export keeps its short local deadline, unlike the slow model-download import.
      const issue = thrownFailure('import', cause, CIRCUIT_EDITOR_REQUEST_TIMEOUT_MS)
      exportFailure.value = {
        detail: issue.message,
        retryable: true,
      }
    }

    async function getCommunityData(path: ApiPath, body: unknown, stage: 'summary' | 'experiment') {
      try {
        return await getData(path, body) as Result<unknown>
      } catch (cause) {
        throw thrownFailure(stage, cause)
      }
    }

    async function openCommunityExperiment(editor: CircuitEditorBridge) {
      const id = String(route.query.id || '')
      if (!id) return
      const category = String(route.query.category || 'Experiment')
      const summary = await getCommunityData('/Contents/GetSummary', { ContentID: id, Category: category }, 'summary')
      if (bridge !== editor || promptLogin(summary)) return
      if (summary.Status !== 200 || !summary.Data) throw apiFailure('summary', summary, '/Contents/GetSummary')
      const summaryType = Number((summary.Data as Record<string, unknown>).Type)
      if (summaryType === 4) {
        await router.replace({ name: 'ElectromagnetismLab', query: route.query })
        return
      }
      if (summaryType === 3) {
        throw new CircuitLoadError('document', t('expeSummary.unsupportedExperiment'), false)
      }
      const contentId = (summary.Data as Record<string, unknown>).ContentID || (summary.Data as Record<string, unknown>).ID || id
      const response = await getCommunityData('/Contents/GetExperiment', { ContentID: contentId }, 'experiment')
      if (bridge !== editor || promptLogin(response)) return
      if (response.Status !== 200 || !response.Data) throw apiFailure('experiment', response, '/Contents/GetExperiment')
      let document: Record<string, unknown>
      try {
        document = toCircuitDocument(response.Data as Record<string, unknown>)
      } catch {
        throw new CircuitLoadError('document', t('circuitLab.invalidDocument'), false)
      }
      try {
        const meta = summary.Data && typeof summary.Data === 'object' ? summary.Data : undefined
        await editor.load(document, meta)
      } catch (cause) {
        throw thrownFailure('import', cause)
      }
    }

    async function handleUserLogin() {
      if (!awaitingLogin || !bridge || !isLoggedIn()) return
      const editor = bridge
      awaitingLogin = false
      loading.value = true
      failure.value = null
      message.value = ''
      try {
        await openCommunityExperiment(editor)
      } catch (cause) {
        if (bridge === editor) presentFailure(cause, 'summary')
      } finally {
        if (bridge === editor) loading.value = false
      }
    }
    Emitter.on('userLogin', handleUserLogin)

    async function startLab() {
      const host = frameHost.value
      if (!host || !mounted) return
      removeProgress?.()
      removeProgress = null
      bridge?.close()
      bridge = null
      editorReady.value = false
      startupProgress.value = null
      exporting.value = false
      failure.value = null
      exportFailure.value = null
      message.value = ''
      awaitingLogin = false
      loading.value = true
      let editor: CircuitEditorBridge | null = null
      try {
        const base = new URL(import.meta.env.BASE_URL, document.baseURI).toString()
        editor = new CircuitEditorBridge(host, base, t('circuitLab.iframeTitle'))
        bridge = editor
        editor.iframe.className = styles.frame
        const activeEditor = editor
        removeProgress = editor.subscribeProgress(progress => {
          if (mounted && bridge === activeEditor && progress.scope === 'startup') startupProgress.value = progress
        })
        await editor.ready
        if (!mounted || bridge !== editor) return
        editorReady.value = true
        await openCommunityExperiment(editor)
      } catch (cause) {
        if (mounted && (!editor || bridge === editor)) presentFailure(cause, editorReady.value ? 'import' : 'startup')
      } finally {
        if (mounted && (!editor || bridge === editor)) loading.value = false
      }
    }

    onMounted(() => {
      updatePortraitFallback()
      window.addEventListener('resize', updatePortraitFallback)
      void requestLandscape()
      if (!frameHost.value) return
      const handleBack = () => { void router.back() }
      window.addEventListener('plweb2:circuit-back', handleBack)
      removeBack = () => window.removeEventListener('plweb2:circuit-back', handleBack)
      window.addEventListener('plweb2:circuit-export', handleEditorExport)
      void startLab()
    })

    function handleEditorExport(event: Event) {
      if ((event as CustomEvent).detail === bridge) void exportDocument()
    }

    async function exportDocument() {
      const editor = bridge
      if (!editor || !editorReady.value || loading.value || failure.value || message.value || exportFailure.value || exporting.value) return
      exporting.value = true
      exportFailure.value = null
      try {
        const snapshot = await editor.snapshot()
        if (!mounted || bridge !== editor) return
        const blob = new Blob([JSON.stringify(snapshot.document, null, 1)], { type: 'application/json' })
        const link = document.createElement('a')
        const url = URL.createObjectURL(blob)
        link.href = url
        link.download = 'circuit.plsave'
        link.click()
        window.setTimeout(() => URL.revokeObjectURL(url), 1000)
      } catch (cause) {
        if (mounted && bridge === editor) presentExportFailure(cause)
      } finally {
        if (mounted && bridge === editor) exporting.value = false
      }
    }

    function retryExport() {
      exportFailure.value = null
      void exportDocument()
    }

    onUnmounted(() => {
      mounted = false
      Emitter.off('userLogin', handleUserLogin)
      removeBack?.()
      window.removeEventListener('plweb2:circuit-export', handleEditorExport)
      removeProgress?.()
      removeProgress = null
      bridge?.close()
      bridge = null
      window.removeEventListener('resize', updatePortraitFallback)
      if (orientationLocked) window.screen.orientation.unlock()
    })

    return () => (
      <div
        class={[styles.page, forcePortraitFallback.value && styles.portraitFallback]}
        data-testid="circuit-lab-page"
      >
        <main class={styles.stage}>
          <div class={styles.frameHost} ref={frameHost} />
          {loading.value && (
            <div class={styles.status} role="status" data-testid="circuit-startup-progress">
              {!editorReady.value && startupProgress.value
                ? t('circuitLab.startupProgress', {
                    stage: t(`circuitLab.startupStages.${startupProgress.value.stage}`),
                    state: t(`circuitLab.startupStates.${startupProgress.value.state}`),
                  })
                : t('circuitLab.loading')}
            </div>
          )}
          {message.value && <div class={styles.error} role="alert">{message.value}</div>}
          {failure.value && (
            <div class={styles.error} role="alert" data-testid="circuit-load-error">
              <strong data-testid="circuit-error-stage">{stageName(failure.value.stage)}</strong>
              <span data-testid="circuit-error-detail">{failure.value.detail}</span>
              {failure.value.retryable && (
                <button
                  class={styles.retry}
                  type="button"
                  data-testid="circuit-retry"
                  disabled={loading.value}
                  onClick={() => void startLab()}
                >
                  {t('circuitLab.retry')}
                </button>
              )}
            </div>
          )}
          {exportFailure.value && (
            <div class={styles.error} role="alert" data-testid="circuit-export-error">
              <strong data-testid="circuit-export-error-stage">{t('circuitLab.exportFailureStage')}</strong>
              <span data-testid="circuit-export-error-detail">{exportFailure.value.detail}</span>
              {exportFailure.value.retryable && (
                <button
                  class={styles.retry}
                  type="button"
                  data-testid="circuit-export-retry"
                  disabled={exporting.value}
                  onClick={() => retryExport()}
                >
                  {t('circuitLab.retry')}
                </button>
              )}
              <button
                class={styles.retry}
                type="button"
                data-testid="circuit-export-dismiss"
                disabled={exporting.value}
                onClick={() => { exportFailure.value = null }}
              >
                {t('circuitLab.continueEditing')}
              </button>
            </div>
          )}
        </main>
      </div>
    )
  },
})
