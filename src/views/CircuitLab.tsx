import { defineComponent, onMounted, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getData } from '@api/getData'
import { describeApiError } from '@i18n/apiErrorText'
import Emitter from '@services/eventEmitter'
import { isLoggedIn, isLoginRequired } from '@services/session'
import { CircuitEditorBridge } from '@services/editor/circuitBridge'
import type { Result } from '../pl-serve-type-main/type/main'
import LabModeNavigation from '../components/labs/LabModeNavigation'
import styles from './CircuitLab.module.css'

function toCircuitDocument(value: Record<string, unknown>, invalidMessage: string) {
  if (value.Experiment) {
    if (Number((value.Experiment as Record<string, unknown>).Type) !== 0) throw new Error(invalidMessage)
    return value
  }
  if (Number(value.Type) !== 0) throw new Error(invalidMessage)
  let status = value.StatusSave
  if (typeof status === 'string') {
    try { status = JSON.parse(status) } catch { throw new Error(invalidMessage) }
  }
  if (!status || typeof status !== 'object') throw new Error(invalidMessage)
  const circuit = status as Record<string, unknown>
  return {
    Type: 0,
    Experiment: {
      ID: value.ID ?? null,
      Type: 0,
      Components: Array.isArray(circuit.Elements) ? circuit.Elements.length : 0,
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
    const error = ref('')
    const editorReady = ref(false)
    const exporting = ref(false)
    const forcePortraitFallback = ref(false)
    let bridge: CircuitEditorBridge | null = null
    let removeBack: (() => void) | null = null
    let removeReady: (() => void) | null = null
    let removeError: (() => void) | null = null
    let awaitingLogin = false
    let orientationLocked = false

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
      error.value = t('user.clickToLogin')
      Emitter.emit('loginRequired')
      return true
    }

    async function openCommunityExperiment(editor: CircuitEditorBridge) {
      const id = String(route.query.id || '')
      if (!id) return
      const category = String(route.query.category || 'Experiment')
      const summary = await getData('/Contents/GetSummary', { ContentID: id, Category: category })
      if (bridge !== editor || promptLogin(summary)) return
      if (summary.Status !== 200 || !summary.Data) throw new Error(summary.Data ? describeApiError(summary).message : t('circuitLab.loadFailed'))
      const contentId = summary.Data.ContentID || summary.Data.ID || id
      const response = await getData('/Contents/GetExperiment', { ContentID: contentId }) as Result<unknown>
      if (bridge !== editor || promptLogin(response)) return
      if (response.Status !== 200 || !response.Data) throw new Error(response.Data ? describeApiError(response).message : t('circuitLab.loadFailed'))
      const document = toCircuitDocument(response.Data as Record<string, unknown>, t('circuitLab.invalidDocument'))
      await editor.load(document)
    }

    async function handleUserLogin() {
      if (!awaitingLogin || !bridge || !isLoggedIn()) return
      const editor = bridge
      awaitingLogin = false
      loading.value = true
      error.value = ''
      try {
        await openCommunityExperiment(editor)
      } catch {
        error.value = t('circuitLab.loadFailed')
      } finally {
        if (bridge === editor) loading.value = false
      }
    }
    Emitter.on('userLogin', handleUserLogin)

    onMounted(async () => {
      updatePortraitFallback()
      window.addEventListener('resize', updatePortraitFallback)
      void requestLandscape()
      if (!frameHost.value) return
      const handleBack = () => { void router.back() }
      const handleReady = () => { editorReady.value = true }
      const handleError = () => { error.value = t('circuitLab.startupFailed') }
      window.addEventListener('plweb2:circuit-back', handleBack)
      window.addEventListener('plweb2:circuit-ready', handleReady)
      window.addEventListener('plweb2:circuit-error', handleError)
      removeBack = () => window.removeEventListener('plweb2:circuit-back', handleBack)
      removeReady = () => window.removeEventListener('plweb2:circuit-ready', handleReady)
      removeError = () => window.removeEventListener('plweb2:circuit-error', handleError)
      try {
        const base = new URL(import.meta.env.BASE_URL, document.baseURI).toString()
        bridge = new CircuitEditorBridge(frameHost.value, base, t('circuitLab.iframeTitle'))
        bridge.iframe.className = styles.frame
        await bridge.ready
        await openCommunityExperiment(bridge)
        loading.value = false
      } catch {
        error.value = editorReady.value ? t('circuitLab.loadFailed') : t('circuitLab.startupFailed')
        loading.value = false
      }
    })

    async function exportDocument() {
      if (!bridge || !editorReady.value || loading.value || error.value || exporting.value) return
      exporting.value = true
      try {
        const snapshot = await bridge.snapshot()
        const blob = new Blob([JSON.stringify(snapshot.document, null, 1)], { type: 'application/json' })
        const link = document.createElement('a')
        const url = URL.createObjectURL(blob)
        link.href = url
        link.download = 'circuit.plsave'
        link.click()
        window.setTimeout(() => URL.revokeObjectURL(url), 1000)
      } catch {
        error.value = t('circuitLab.startupFailed')
      } finally {
        exporting.value = false
      }
    }

    onUnmounted(() => {
      Emitter.off('userLogin', handleUserLogin)
      removeBack?.()
      removeReady?.()
      removeError?.()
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
        <LabModeNavigation active="circuit" />
        <main class={styles.stage}>
          <div class={styles.frameHost} ref={frameHost} />
          <button
            data-testid="circuit-export"
            class={styles.export}
            type="button"
            disabled={!editorReady.value || loading.value || !!error.value || exporting.value}
            onClick={() => void exportDocument()}
            aria-label={t('circuitLab.export')}
          >
            <span class={styles.exportIcon} aria-hidden="true">↧</span>
            {error.value ? t('circuitLab.startupFailed') : editorReady.value ? t('circuitLab.export') : t('circuitLab.starting')}
          </button>
          {loading.value && <div class={styles.status} role="status">{t('circuitLab.loading')}</div>}
          {error.value && <div class={styles.error} role="alert">{error.value}</div>}
        </main>
      </div>
    )
  },
})
