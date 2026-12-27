import { defineComponent, nextTick, onActivated, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { NTabPane, NTabs } from 'naive-ui'
import NotificationList from '../components/messages/NotificationList'
import Header from '../components/utils/Header.tsx'
import Footer from '../components/utils/Footer'
import { checkLogin } from '@services/utils'
import { clearNotificationUnread } from '@services/notificationUnread'
import { isLoggedIn } from '@services/session.ts'
import Emitter from '@services/eventEmitter.ts'
import styles from './Notifications.module.css'

export default defineComponent({
  name: 'Notifications',
  setup() {
    const { t } = useI18n()
    const isLoggedInState = ref(isLoggedIn())

    function refreshLoginState() {
      isLoggedInState.value = isLoggedIn()
    }

    Emitter.on('userLogin', refreshLoginState)
    Emitter.on('userLogout', refreshLoginState)
    onUnmounted(() => {
      Emitter.off('userLogin', refreshLoginState)
      Emitter.off('userLogout', refreshLoginState)
    })

    onActivated(async () => {
      refreshLoginState()
      clearNotificationUnread()
      await nextTick()
      if (isLoggedInState.value) return
      checkLogin()
    })

    return () => (
      <>
        <Header>
          <h1>{t('notifications.title')}</h1>
        </Header>
        <main>
          {isLoggedInState.value ? (
            <div class="outer">
              <NTabs type="line" animated justifyContent="space-evenly">
                <NTabPane name="all" tab={t('notifications.all')}>
                  <div class={styles.item}>
                    <NotificationList CategoryID={0} />
                  </div>
                </NTabPane>
                <NTabPane name="system" tab={t('notifications.system')}>
                  <div class={styles.item}>
                    <NotificationList CategoryID={1} />
                  </div>
                </NTabPane>
                <NTabPane name="comments" tab={t('notifications.comments')}>
                  <div class={styles.item}>
                    <NotificationList CategoryID={3} />
                  </div>
                </NTabPane>
                <NTabPane name="friends" tab={t('notifications.friends')}>
                  <div class={styles.item}>
                    <NotificationList CategoryID={2} />
                  </div>
                </NTabPane>
                <NTabPane name="works" tab={t('notifications.works')}>
                  <div class={styles.item}>
                    <NotificationList CategoryID={4} />
                  </div>
                </NTabPane>
                <NTabPane name="admin" tab={t('notifications.admin')}>
                  <div class={styles.item}>
                    <NotificationList CategoryID={5} />
                  </div>
                </NTabPane>
              </NTabs>
            </div>
          ) : (
            <div class={styles.loginState} role="status">
              <h2>{t('login.loginRequired')}</h2>
              <p>{t('login.loginContent')}</p>
              <button
                type="button"
                class={styles.loginButton}
                onClick={() => Emitter.emit('loginRequired')}
              >
                {t('errors.goLogin')}
              </button>
            </div>
          )}
        </main>
        <Footer />
      </>
    )
  },
})
