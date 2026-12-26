import { defineComponent, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import storageManager from '@storage/index'
import styles from './CookieNotice.module.css'

export default defineComponent({
  name: 'CookieNotice',
  setup() {
    const { t } = useI18n()
    const isVisible = ref(storageManager.getObj('cookieConsent').status !== 'success')

    function dismissNotice() {
      storageManager.setObj('cookieConsent', true)
      isVisible.value = false
    }

    return () =>
      isVisible.value ? (
        <aside class={styles.container} role="status" aria-live="polite">
          <div class={styles.content}>
            <strong class={styles.title}>{t('cookieNotice.title')}</strong>
            <p class={styles.message}>{t('cookieNotice.message')}</p>
          </div>
          <button class={styles.button} type="button" onClick={dismissNotice}>
            {t('cookieNotice.dismiss')}
          </button>
        </aside>
      ) : null
  },
})
