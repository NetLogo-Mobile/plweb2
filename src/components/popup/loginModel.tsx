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

    async function handlePasswordLogin() {
      const res = await login(emailOrPhone.value, loginPassword.value, false)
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
    }

    return () => (
      <div class={styles.container} data-testid="login-overlay" onClick={props.close}>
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
