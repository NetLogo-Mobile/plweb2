import { defineComponent, nextTick, onActivated } from 'vue'
import { useI18n } from 'vue-i18n'
import { NTabPane, NTabs } from 'naive-ui'
import NotificationList from '../components/messages/NotificationList'
import Header from '../components/utils/Header.tsx'
import Footer from '../components/utils/Footer'
import { checkLogin } from '@services/utils'
import { clearNotificationUnread } from '@services/notificationUnread'
import storageManager from '@storage/index.ts'
import styles from './Notifications.module.css'

export default defineComponent({
  name: 'Notifications',
  setup() {
    const { t } = useI18n()

    onActivated(async () => {
      clearNotificationUnread()
      await nextTick()
      const nickname = storageManager.getObj('userInfo').value?.Nickname
      if (nickname) return
      checkLogin()
    })

    return () => (
      <>
        <Header>
          <h1>{t('notifications.title')}</h1>
        </Header>
        <main>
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
        </main>
        <Footer />
      </>
    )
  },
})
