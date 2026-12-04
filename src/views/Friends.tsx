import { defineComponent, nextTick, onActivated } from 'vue'
import { useI18n } from 'vue-i18n'
import { NTabs, NTabPane } from 'naive-ui'
import UserList from '../components/friends/list'
import Header from '../components/utils/Header.tsx'
import Footer from '../components/utils/Footer'
import { useResponsive } from '../layout/useResponsive'
import storageManager from '@services/storage'
import { checkLogin } from '@services/utils.ts'
import styles from './Friends.module.css'

export default defineComponent({
  name: 'Friends',
  setup() {
    const userID = storageManager.getObj('userInfo').value?.ID
    const { friendItemsPerRow } = useResponsive()
    const { t } = useI18n()

    onActivated(async () => {
      await nextTick()
      const nickname = storageManager.getObj('userInfo').value?.Nickname
      if (nickname) return
      checkLogin()
    })

    return () => (
      <>
        <Header>
          <h1>{t('friends.title')}</h1>
        </Header>
        <div class={styles.list}>
          <NTabs defaultValue="following" justifyContent="space-evenly" type="line">
            <NTabPane name="following" tab={t('friends.following')} displayDirective="show:lazy">
              <div class={styles.item}>
                <UserList userid={userID} type="1" cols={friendItemsPerRow.value} />
              </div>
            </NTabPane>
            <NTabPane name="follower" tab={t('friends.follower')} displayDirective="show:lazy">
              <div class={styles.item}>
                <UserList userid={userID} type="0" cols={friendItemsPerRow.value} />
              </div>
            </NTabPane>
            <NTabPane name="volunteers" tab={t('friends.volunteers')} displayDirective="show:lazy">
              <div class={styles.item}>
                <UserList userid={userID} type="3" cols={friendItemsPerRow.value} />
              </div>
            </NTabPane>
            <NTabPane name="editors" tab={t('friends.editors')} displayDirective="show:lazy">
              <div class={styles.item}>
                <UserList userid={userID} type="4" cols={friendItemsPerRow.value} />
              </div>
            </NTabPane>
            <NTabPane name="en" tab={t('friends.retired')} displayDirective="show:lazy">
              <div class={styles.item}>
                <UserList userid={userID} type="5" cols={friendItemsPerRow.value} />
              </div>
            </NTabPane>
            <NTabPane name="baned" tab={t('friends.baned')} displayDirective="show:lazy">
              <div class={styles.item}>
                <UserList userid={userID} type="2" cols={friendItemsPerRow.value} />
              </div>
            </NTabPane>
          </NTabs>
        </div>
        <Footer />
      </>
    )
  },
})
