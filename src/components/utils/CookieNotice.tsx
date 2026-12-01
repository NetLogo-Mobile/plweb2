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
        <aside class={styles['cookie-notice']} role="status" aria-live="polite">
          <div class={styles['cookie-notice__content']}>
            <strong class={styles['cookie-notice__title']}>{t('cookieNotice.title')}</strong>
            <p class={styles['cookie-notice__message']}>{t('cookieNotice.message')}</p>
          </div>
          <button class={styles['cookie-notice__button']} type="button" onClick={dismissNotice}>
            {t('cookieNotice.dismiss')}
          </button>
        </aside>
      ) : null
  },
})
