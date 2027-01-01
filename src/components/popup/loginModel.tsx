import { defineComponent, ref, type PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import { NButton, NCard, NForm, NFormItemRow, NInput, NTabPane, NTabs } from 'naive-ui'
import { login } from '@api/getData.ts'
import { isLoggedIn } from '@services/session.ts'
import { describeApiError } from '@i18n/apiErrorText.ts'
import { getPath } from '@services/utils'
import Emitter from '@services/eventEmitter'
import { showMessage } from '@popup/naiveui'
import styles from './loginModel.module.css'

interface Props {
  close: () => void
}

function renderLoginIconSuffix() {
  return [<img src={getPath('/@base/assets/login/icon-login.png')} width="15px" />]
}

function renderSignupTab(t: ReturnType<typeof useI18n>['t']) {
  return (
    <NTabPane name="signup" tab={t('login.signup')}>
      <h3 class={styles['signup-title']}>{t('login.signupClosed')}</h3>
      <NForm showLabel={false}>
        <NFormItemRow>
          <NInput
            placeholder={t('login.emailOrPhone')}
            class={styles['input-area']}
            clearable
            disabled
            v-slots={{ suffix: renderLoginIconSuffix }}
          />
        </NFormItemRow>
        <NFormItemRow>
          <NInput
            showPasswordOn="click"
            class={styles['input-area']}
            placeholder={t('login.password')}
            type="password"
            clearable
            disabled
          />
        </NFormItemRow>
        <NFormItemRow>
          <NInput
            showPasswordOn="click"
            class={styles['input-area']}
            placeholder={t('login.passwordAgain')}
            type="password"
            clearable
            disabled
          />
        </NFormItemRow>
      </NForm>
      <NButton type="primary" disabled class={styles['login-button']}>
        {t('login.signup')}
      </NButton>
    </NTabPane>
  )
}

export default defineComponent({
  name: 'LoginModel',
  props: {
    close: { type: Function as PropType<Props['close']>, required: true },
  },
  setup(props) {
    const { t } = useI18n()
    const emailOrPhone = ref('')
    const loginPassword = ref('')
    const submitting = ref(false)
    let loginIsCurrent = true

    function closeLogin() {
      // A response that arrives after this dialog closes must not commit its session.
      loginIsCurrent = false
      props.close()
    }

    async function handlePasswordLogin() {
      if (submitting.value) return
      const account = emailOrPhone.value.trim()
      if (!account) {
        showMessage('error', t('login.accountRequired'))
        return
      }
      // Allow international prefixes and common phone number separators.
      const validAccount = account.includes('@')
        ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account)
        : /^\+?\d+$/.test(account.replace(/[\s().-]/g, ''))
      if (!validAccount) {
        showMessage('error', t('login.accountInvalid'))
        return
      }
      if (!loginPassword.value.trim()) {
        showMessage('error', t('login.passwordRequired'))
        return
      }

      submitting.value = true
      try {
        const res = await login(account, loginPassword.value, false, {
          canCommit: () => loginIsCurrent,
        })
        if (!loginIsCurrent) return
        // Require this response to create the current account session. An HTTP 200 guest
        // response or a previous user's session must not make this login look successful.
        if (res.Status === 200 && res.Token && res.Data?.User?.Nickname != null && isLoggedIn()) {
          Emitter.emit('userLogin', res)
          closeLogin()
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
      <div class={styles.container} data-testid="login-overlay" onClick={closeLogin}>
        <div
          class={styles.card}
          role="dialog"
          aria-modal="true"
          aria-label={t('login.login')}
          data-testid="login-dialog"
          onClick={(event) => event.stopPropagation()}
        >
          <NCard>
            <NTabs
              defaultValue="signin"
              size="large"
              type="segment"
              animated
              paneWrapperStyle="margin: 0 -4px"
              paneStyle="padding-left: 4px; padding-right: 4px; box-sizing: border-box;"
            >
              <NTabPane name="signin" tab={t('login.login')}>
                <NForm showLabel={false}>
                  <NFormItemRow>
                    <NInput
                      value={emailOrPhone.value}
                      class={styles['input-area']}
                      placeholder={t('login.emailOrPhone')}
                      inputProps={{ autocomplete: 'username', name: 'username' }}
                      clearable
                      onUpdate:value={(value) => (emailOrPhone.value = value)}
                      v-slots={{ suffix: renderLoginIconSuffix }}
                    />
                  </NFormItemRow>
                  <NFormItemRow>
                    <NInput
                      value={loginPassword.value}
                      showPasswordOn="click"
                      class={styles['input-area']}
                      placeholder={t('login.password')}
                      type="password"
                      inputProps={{ autocomplete: 'current-password', name: 'password' }}
                      clearable
                      onUpdate:value={(value) => (loginPassword.value = value)}
                    />
                  </NFormItemRow>
                </NForm>
                <p class={styles.terms} innerHTML={t('login.terms')} />
                <NButton
                  type="primary"
                  class={styles['login-button']}
                  data-testid="login-submit"
                  onClick={handlePasswordLogin}
                >
                  {t('login.confirm')}
                </NButton>
              </NTabPane>
              {renderSignupTab(t)}
            </NTabs>
          </NCard>
        </div>
      </div>
    )
  },
})
