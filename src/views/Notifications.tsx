import { defineComponent, onActivated, onBeforeUnmount, onDeactivated, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import NotificationList from '../components/messages/NotificationList'
import Header from '../components/utils/Header.tsx'
import LoginPrompt from '../components/utils/LoginPrompt'
import Footer from '../components/utils/Footer'
import { checkLogin } from '@services/utils'
import NotificationIcon from '../components/messages/NotificationIcon'
import { clearNotificationUnread } from '@services/notificationUnread'
import Emitter from '@services/eventEmitter'
import storageManager from '@services/storage'
import { getSession, isLoggedIn } from '@services/session.ts'
import styles from './Notifications.module.css'

const categories = [
  { id: 0, key: 'all', background: '#f5f5f5' },
  { id: 1, key: 'system', background: '#fdf1f5' },
  { id: 3, key: 'comments', background: '#f7f2ed' },
  { id: 2, key: 'friends', background: '#fdf1f5' },
  { id: 4, key: 'works', background: '#eef1fa' },
  { id: 5, key: 'admin', background: '#fdf0f0' },
] as const

function scrollCategories(event: WheelEvent) {
  if (event.ctrlKey || event.shiftKey || event.deltaX || !event.deltaY) return
  const row = event.currentTarget as HTMLElement
  const before = row.scrollLeft
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? row.clientWidth : 1
  row.scrollLeft += event.deltaY * unit
  if (row.scrollLeft !== before) event.preventDefault()
}

function useNotificationTabs() {
  const selected = ref(0)
  const pageActive = ref(false)
  const refresh = ref(0)
  const visited = ref<number[]>([])
  const sessionVersion = ref(0)
  let owner: string | undefined
  let token: string | undefined

  // Keep scroll positions only within one login. A new login may have the same user ID.
  function syncSession() {
    const userId = isLoggedIn() ? storageManager.getObj('userInfo').value?.ID : undefined
    const nextToken = userId ? getSession()?.token : undefined
    if (owner === userId && token === nextToken) return
    owner = userId
    token = nextToken
    sessionVersion.value++
    selected.value = 0
    visited.value = userId ? [0] : []
    if (!owner && pageActive.value) Emitter.emit('loginRequired')
  }

  function onStorage(event: StorageEvent) {
    if (!event.key || event.key === 'userAuthInfo' || event.key === 'userInfo') syncSession()
  }

  Emitter.on('userLogin', syncSession)
  Emitter.on('userLogout', syncSession)
  window.addEventListener('storage', onStorage)
  window.addEventListener('focus', syncSession)
  onBeforeUnmount(() => {
    Emitter.off('userLogin', syncSession)
    Emitter.off('userLogout', syncSession)
    window.removeEventListener('storage', onStorage)
    window.removeEventListener('focus', syncSession)
  })
  onDeactivated(() => {
    pageActive.value = false
  })
  onActivated(() => {
    syncSession()
    pageActive.value = true
    clearNotificationUnread()
    if (!owner) checkLogin()
  })

  function selectCategory(id: number) {
    syncSession()
    if (!owner) {
      Emitter.emit('loginRequired')
      return
    }
    if (id === selected.value) refresh.value++
    selected.value = id
    if (!visited.value.includes(id)) visited.value.push(id)
  }

  return { selected, pageActive, refresh, visited, sessionVersion, syncSession, selectCategory }
}

export default defineComponent({
  name: 'Notifications',
  setup() {
    const { t } = useI18n()
    const { selected, pageActive, refresh, visited, sessionVersion, syncSession, selectCategory } =
      useNotificationTabs()

    return () => (
      <>
        <Header>
          <h1>{t('notifications.title')}</h1>
        </Header>
        <main>
          <div class="outer">
            <div
              class={styles.filter}
              role="tablist"
              aria-label={t('notifications.title')}
              onWheel={scrollCategories}
            >
              {categories.map((category) => {
                const active = selected.value === category.id
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    class={[styles.chip, active && styles.active]}
                    style={active ? undefined : { backgroundColor: category.background }}
                    onClick={() => selectCategory(category.id)}
                  >
                    <NotificationIcon category={category.id} class={styles.chipIcon} />
                    {t(`notifications.${category.key}`)}
                  </button>
                )
              })}
            </div>
            {!visited.value.length && <LoginPrompt />}
            {categories.map(
              (category) =>
                visited.value.includes(category.id) && (
                  <div
                    key={category.id}
                    role="tabpanel"
                    class={styles.item}
                    style={{ display: selected.value === category.id ? undefined : 'none' }}
                  >
                    <NotificationList
                      key={sessionVersion.value}
                      CategoryID={category.id}
                      active={pageActive.value && selected.value === category.id}
                      refresh={refresh.value}
                      onSessionChanged={syncSession}
                    />
                  </div>
                ),
            )}
          </div>
        </main>
        <Footer />
      </>
    )
  },
})
