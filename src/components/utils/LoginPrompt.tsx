import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import Emitter from '@services/eventEmitter'
import styles from './LoginPrompt.module.css'

export default defineComponent({
  name: 'LoginPrompt',
  setup() {
    const { t } = useI18n()
    return () => (
      <div class={styles.loginState} role="status">
        <h2>{t('login.loginRequired')}</h2>
        <button
          type="button"
          class={styles.loginButton}
          onClick={() => Emitter.emit('loginRequired')}
        >
          {t('errors.goLogin')}
        </button>
      </div>
    )
  },
})
