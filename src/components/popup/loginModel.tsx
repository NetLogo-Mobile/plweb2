import { defineComponent, onBeforeUnmount, onMounted, ref, type PropType } from 'vue'
import { I18nT, useI18n } from 'vue-i18n'
import { NButton, NInput, NTabPane, NTabs } from 'naive-ui'
import { login } from '@api/getData.ts'
import { isLoggedIn, isLoginRequired } from '@services/session.ts'
import { describeApiError } from '@i18n/apiErrorText.ts'
import { getPath } from '@services/utils'
import Emitter from '@services/eventEmitter'
import styles from './loginModel.module.css'

type Field = 'username' | 'password' | 'consent'

function renderLoginIconSuffix() {
  return [<img src={getPath('/@base/assets/login/icon-login.png')} width="15" alt="" />]
}

export default defineComponent({
  name: 'LoginModel',
  props: {
    close: { type: Function as PropType<() => void>, required: true },
  },
  setup(props) {
    const { t, locale } = useI18n()
    const dialog = ref<HTMLDialogElement>()
    const emailOrPhone = ref('')
    const loginPassword = ref('')
    const agreed = ref(false)
    const submitting = ref(false)
    const error = ref<{ field?: Field; message: string }>()

    // The browser traps focus and directs Escape only to the topmost modal.
    onMounted(() => dialog.value?.showModal())
    onBeforeUnmount(() => dialog.value?.close())

    function fieldProps(name: Field) {
      const invalid = error.value?.field === name
      return {
        name,
        required: true,
        'aria-invalid': invalid,
        'aria-describedby': invalid ? 'login-error' : undefined,
      }
    }

    async function handlePasswordLogin(event: Event) {
      event.preventDefault()
      if (submitting.value) return
      const form = event.currentTarget as HTMLFormElement
      function invalid(field: Field, message: string) {
        error.value = { field, message }
        const input = form.elements.namedItem(field)
        if (input instanceof HTMLInputElement) input.focus()
      }

      const account = emailOrPhone.value.trim()
      if (!account) return invalid('username', t('login.accountRequired'))
      // Don't impose a regional phone format or reject other server-supported login names.
      if (account.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account)) {
        return invalid('username', t('login.accountInvalid'))
      }
      if (!loginPassword.value.trim()) return invalid('password', t('login.passwordRequired'))
      if (!agreed.value) return invalid('consent', t('login.termsRequired'))

      error.value = undefined
      submitting.value = true
      try {
        // Only trim the login name; leading/trailing spaces can be part of the password.
        const res = await login(account, loginPassword.value, false)
        if (res.Status === 200 && res.Token && res.Data?.User?.Nickname != null && isLoggedIn()) {
          Emitter.emit('userLogin', res)
          props.close()
        } else {
          // A guest response is not a successful password login, even with HTTP 200.
          error.value = {
            message:
              res.Status === 200 || isLoginRequired(res)
                ? t('login.loginFailed')
                : describeApiError(res).message,
          }
        }
      } finally {
        submitting.value = false
      }
    }

    function renderTerms() {
      return (
        <label class={styles.terms}>
          <input type="checkbox" {...fieldProps('consent')} v-model={agreed.value} />
          <I18nT
            keypath="login.terms"
            tag="span"
            scope="global"
            v-slots={{
              termsOfUse: () => (
                <a
                  href="https://turtlesim.com/products/Term-Of-Use.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('login.termsOfUse')}
                </a>
              ),
              privacyPolicy: () => (
                <a
                  href="https://turtlesim.com/products/Privacy-Policy.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('login.privacyPolicy')}
                </a>
              ),
            }}
          />
        </label>
      )
    }

    function renderPasswordHelp() {
      const page = locale.value === 'Chinese' ? 'index-cn.html' : 'index.html'
      return (
        <details class={styles.help}>
          <summary>{t('login.forgotPassword')}</summary>
          <p>{t('login.passwordHelp')}</p>
          <a
            href={`https://turtlesim.com/products/physics-lab/${page}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('login.website')}
          </a>
        </details>
      )
    }

    function renderClose() {
      return (
        <button type="button" class={styles.close} aria-label={t('ui.cancel')} onClick={props.close}>
          ×
        </button>
      )
    }

    return () => (
      <dialog
        ref={dialog}
        class={styles.container}
        aria-label={t('login.login')}
        data-testid="login-overlay"
        onCancel={props.close}
        onClick={(event) => {
          if (event.target === event.currentTarget) props.close()
        }}
      >
        <div class={styles.card} data-testid="login-dialog">
          <NTabs defaultValue="signin" size="large" type="segment" v-slots={{ suffix: renderClose }}>
            <NTabPane name="signin" tab={t('login.login')}>
              <form
                class={styles.form}
                novalidate
                onSubmit={handlePasswordLogin}
                onInput={() => (error.value = undefined)}
              >
                <NInput
                  v-model:value={emailOrPhone.value}
                  placeholder={t('login.emailOrPhone')}
                  inputProps={{
                    ...fieldProps('username'),
                    autocomplete: 'username',
                    'aria-label': t('login.emailOrPhone'),
                  }}
                  clearable
                  v-slots={{ suffix: renderLoginIconSuffix }}
                />
                <NInput
                  v-model:value={loginPassword.value}
                  showPasswordOn="click"
                  placeholder={t('login.password')}
                  type="password"
                  inputProps={{
                    ...fieldProps('password'),
                    autocomplete: 'current-password',
                    'aria-label': t('login.password'),
                  }}
                  clearable
                />
                {renderPasswordHelp()}
                {renderTerms()}
                {error.value && (
                  <p class={styles.error} id="login-error" role="alert">
                    {error.value.message}
                  </p>
                )}
                <NButton
                  type="primary"
                  attrType="submit"
                  loading={submitting.value}
                  color="#08704c"
                  data-testid="login-submit"
                >
                  {t('login.confirm')}
                </NButton>
              </form>
            </NTabPane>
            <NTabPane name="signup" tab={t('login.signup')} disabled={submitting.value}>
              <p class={styles.signup}>{t('login.signupClosed')}</p>
            </NTabPane>
          </NTabs>
        </div>
      </dialog>
    )
  },
})
