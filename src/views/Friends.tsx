import { defineComponent, nextTick, onActivated, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { NTabs, NTabPane } from 'naive-ui'
import UserList from '../components/friends/list'
import Header from '../components/utils/Header.tsx'
import Footer from '../components/utils/Footer'
import { useResponsive } from '../layout/useResponsive'
import storageManager from '@services/storage'
import { isLoggedIn } from '@services/session.ts'
import { checkLogin } from '@services/utils.ts'
import Emitter from '@services/eventEmitter.ts'
import styles from './Friends.module.css'

export default defineComponent({
  name: 'Friends',
  setup() {
    const isLoggedInState = ref(isLoggedIn())
    const userID = ref<string | undefined>(
      isLoggedInState.value ? storageManager.getObj('userInfo').value?.ID : undefined,
    )
    const { friendItemsPerRow } = useResponsive()
    const { t } = useI18n()

    function refreshUser() {
      isLoggedInState.value = isLoggedIn()
      userID.value = isLoggedInState.value ? storageManager.getObj('userInfo').value?.ID : undefined
    }

    Emitter.on('userLogin', refreshUser)
    Emitter.on('userLogout', refreshUser)
    onUnmounted(() => {
      Emitter.off('userLogin', refreshUser)
      Emitter.off('userLogout', refreshUser)
    })

    onActivated(async () => {
      refreshUser()
      await nextTick()
      if (isLoggedInState.value) return
      checkLogin()
    })

    return () => (
      <>
        <Header>
          <h1>{t('friends.title')}</h1>
        </Header>
        {isLoggedInState.value ? (
          <div class={styles.list}>
            <NTabs defaultValue="following" justifyContent="space-evenly" type="line">
              <NTabPane name="following" tab={t('friends.following')} displayDirective="show:lazy">
                <div class={styles.item}>
                  <UserList
                    key={`${userID.value ?? 'anonymous'}:following`}
                    userid={userID.value}
                    type="1"
                    cols={friendItemsPerRow.value}
                  />
                </div>
              </NTabPane>
              <NTabPane name="follower" tab={t('friends.follower')} displayDirective="show:lazy">
                <div class={styles.item}>
                  <UserList
                    key={`${userID.value ?? 'anonymous'}:follower`}
                    userid={userID.value}
                    type="0"
                    cols={friendItemsPerRow.value}
                  />
                </div>
              </NTabPane>
              <NTabPane name="volunteers" tab={t('friends.volunteers')} displayDirective="show:lazy">
                <div class={styles.item}>
                  <UserList
                    key={`${userID.value ?? 'anonymous'}:volunteers`}
                    userid={userID.value}
                    type="3"
                    cols={friendItemsPerRow.value}
                  />
                </div>
              </NTabPane>
              <NTabPane name="editors" tab={t('friends.editors')} displayDirective="show:lazy">
                <div class={styles.item}>
                  <UserList
                    key={`${userID.value ?? 'anonymous'}:editors`}
                    userid={userID.value}
                    type="4"
                    cols={friendItemsPerRow.value}
                  />
                </div>
              </NTabPane>
              <NTabPane name="en" tab={t('friends.retired')} displayDirective="show:lazy">
                <div class={styles.item}>
                  <UserList
                    key={`${userID.value ?? 'anonymous'}:retired`}
                    userid={userID.value}
                    type="5"
                    cols={friendItemsPerRow.value}
                  />
                </div>
              </NTabPane>
              <NTabPane name="baned" tab={t('friends.baned')} displayDirective="show:lazy">
                <div class={styles.item}>
                  <UserList
                    key={`${userID.value ?? 'anonymous'}:baned`}
                    userid={userID.value}
                    type="2"
                    cols={friendItemsPerRow.value}
                  />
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
        <Footer />
      </>
    )
  },
})
