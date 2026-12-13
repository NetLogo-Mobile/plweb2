import { defineComponent, onMounted, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getData } from '@api/getData'
import Header from '../components/utils/Header.tsx'
import { CircuitEditorBridge } from '@services/editor/circuitBridge'
import type { Result } from '../pl-serve-type-main/type/main'
import styles from './CircuitLab.module.css'

function toCircuitDocument(value: Record<string, unknown>) {
  if (value.Experiment) return value
  let status = value.StatusSave
  if (typeof status === 'string') status = JSON.parse(status)
  if (!status || typeof status !== 'object') throw new Error('该社区作品没有可读取的电路存档')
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
    let bridge: CircuitEditorBridge | null = null
    let removeBack: (() => void) | null = null
    let removeReady: (() => void) | null = null
    let removeError: (() => void) | null = null

    async function openCommunityExperiment(editor: CircuitEditorBridge) {
      const id = String(route.query.id || '')
      if (!id) return
      const category = String(route.query.category || 'Experiment')
      const summary = await getData('/Contents/GetSummary', { ContentID: id, Category: category })
      if (summary.Status !== 200 || !summary.Data) throw new Error(summary.Message || '无法读取社区作品信息')
      const contentId = summary.Data.ContentID || summary.Data.ID || id
      const response = await getData('/Contents/GetExperiment', { ContentID: contentId }) as Result<unknown>
      if (response.Status !== 200 || !response.Data) throw new Error(response.Message || '无法读取社区电路存档')
      const document = toCircuitDocument(response.Data as Record<string, unknown>)
      await editor.load(document)
    }

    onMounted(async () => {
      if (!frameHost.value) return
      const handleBack = () => { void router.back() }
      const handleReady = () => { editorReady.value = true }
      const handleError = (event: Event) => { error.value = String((event as CustomEvent<string>).detail || '实验编辑器启动失败') }
      window.addEventListener('plweb2:circuit-back', handleBack)
      window.addEventListener('plweb2:circuit-ready', handleReady)
      window.addEventListener('plweb2:circuit-error', handleError)
      removeBack = () => window.removeEventListener('plweb2:circuit-back', handleBack)
      removeReady = () => window.removeEventListener('plweb2:circuit-ready', handleReady)
      removeError = () => window.removeEventListener('plweb2:circuit-error', handleError)
      try {
        const base = new URL(import.meta.env.BASE_URL, document.baseURI).toString()
        bridge = new CircuitEditorBridge(frameHost.value, base)
        bridge.iframe.className = styles.frame
        await bridge.ready
        await openCommunityExperiment(bridge)
        loading.value = false
      } catch (cause) {
        error.value = cause instanceof Error ? cause.message : String(cause)
        loading.value = false
      }
    })

    async function exportDocument() {
      if (!bridge) return
      try {
        const snapshot = await bridge.snapshot()
        const blob = new Blob([JSON.stringify(snapshot.document, null, 1)], { type: 'application/json' })
        const link = document.createElement('a')
        link.href = URL.createObjectURL(blob)
        link.download = 'circuit.plsave'
        link.click()
        URL.revokeObjectURL(link.href)
      } catch (cause) {
        error.value = cause instanceof Error ? cause.message : String(cause)
      }
    }

    onUnmounted(() => {
      removeBack?.()
      removeReady?.()
      removeError?.()
      bridge?.close()
      bridge = null
    })

    return () => (
      <div class={styles.page}>
        <Header>
          <button class={styles.back} type="button" onClick={() => router.back()} aria-label={t('circuitLab.back')}>‹</button>
          <h2 class={styles.title}>{String(route.query.title || t('circuitLab.title'))}</h2>
          <button class={styles.export} type="button" disabled={!editorReady.value} onClick={() => void exportDocument()}>
            <span class={styles.exportIcon} aria-hidden="true">↧</span>
            {editorReady.value ? t('circuitLab.export') : t('circuitLab.starting')}
          </button>
        </Header>
        <main class={styles.stage}>
          <div class={styles.frameHost} ref={frameHost} />
          {loading.value && <div class={styles.status} role="status">{t('circuitLab.loading')}</div>}
          {error.value && <div class={styles.error} role="alert">{error.value}</div>}
        </main>
      </div>
    )
  },
})
