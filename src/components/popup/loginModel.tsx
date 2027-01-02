import { defineComponent, ref, type PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import { login } from '@api/getData.ts'
import { isLoggedIn } from '@services/session.ts'
import { describeApiError } from '@i18n/apiErrorText.ts'
import Emitter from '@services/eventEmitter'
import { showMessage } from '@popup/naiveui'
import styles from './loginModel.module.css'

interface Props {
  close: () => void
}

export default defineComponent({
  name: 'LoginModel',
  props: {
    close: { type: Function as PropType<Props['close']>, required: true },
  },
  setup(props) {
    const { t } = useI18n()
    const submitting = ref(false)

    async function handlePasswordLogin(event: Event) {
      event.preventDefault()
      if (submitting.value) return
      const data = new FormData(event.currentTarget as HTMLFormElement)
      submitting.value = true
      try {
        const res = await login(String(data.get('username')), String(data.get('password')), false)
        // login() already persists credentials and profile. Require this response to succeed
        // and the stored session to agree, so neither a downgraded 200 nor a still-present
        // old session can fake a successful sign-in.
        if (res.Status === 200 && isLoggedIn()) {
          Emitter.emit('userLogin', res)
          props.close()
        } else if (res.Status === 200) {
          showMessage('error', t('login.autoLoginFailed'))
        } else if (res.Message) {
          // Login failures (wrong password, unbound method, ...) carry a message key.
          showMessage('error', describeApiError(res).message)
        }
      } finally {
        submitting.value = false
      }
    }

    return () => (
      <div class={styles.container} data-testid="login-overlay" onClick={props.close}>
        <form
          class={styles.card}
          role="dialog"
          aria-modal="true"
          aria-labelledby="login-title"
          data-testid="login-dialog"
          onClick={(event) => event.stopPropagation()}
          onSubmit={handlePasswordLogin}
        >
          <h2 id="login-title" class={styles.title}>
            {t('login.existingAccount')}
          </h2>
          <div class={styles.fields}>
            <label>
              {t('login.loginName')}
              <input
                name="username"
                autocomplete="username"
                placeholder={t('login.emailOrPhone')}
              />
            </label>
            <label>
              {t('login.passwordLabel')}
              <input
                name="password"
                type="password"
                autocomplete="current-password"
                placeholder={t('login.password')}
              />
            </label>
          </div>
          <p class={styles.terms} innerHTML={t('login.terms')} />
          <div class={styles.actions}>
            <button type="button" onClick={props.close}>
              {t('login.back')}
            </button>
            <button type="submit" data-testid="login-submit" disabled={submitting.value}>
              {t('login.confirm')}
            </button>
          </div>
        </form>
      </div>
    )
  },
})
