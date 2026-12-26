import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { getPath } from '@services/utils'
import styles from './ElectromagnetismLab.module.css'

export default defineComponent({
  name: 'ElectromagnetismLab',
  setup() {
    const { t } = useI18n()
    const frameSrc = getPath('/@base/circuit-editor/electromagnet.html')

    return () => (
      <div class={styles.page} data-testid="electromagnetism-lab-page">
        <main class={styles.stage}>
          <iframe
            class={styles.frame}
            src={frameSrc}
            title={t('circuitLab.electromagnetismTitle')}
            allow="fullscreen"
            allowfullscreen
            data-testid="electromagnetism-frame"
          />
        </main>
      </div>
    )
  },
})
