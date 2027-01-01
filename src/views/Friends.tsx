import { defineComponent, onActivated, onBeforeUnmount, onDeactivated, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import UserList from '../components/friends/list'
import Header from '../components/utils/Header.tsx'
import LoginPrompt from '../components/utils/LoginPrompt'
import Footer from '../components/utils/Footer'
import { useResponsive } from '../layout/useResponsive'
import storageManager from '@services/storage'
import { getSession, isLoggedIn } from '@services/session.ts'
import { checkLogin } from '@services/utils.ts'
import Emitter from '@services/eventEmitter.ts'
import showActionSheet from '@popup/actionSheet.ts'
import { showInputDialog } from '@popup/index.ts'
import styles from './Friends.module.css'

const filterOptions = [
  { key: 'following', type: 1 },
  { key: 'follower', type: 0 },
  { key: 'blocklist', type: -1 },
  { key: 'editors', type: 4 },
  { key: 'volunteers', type: 3 },
  { key: 'retired', type: 5 },
  { key: 'baned', type: 2 },
] as const

type Category = (typeof filterOptions)[number]['key']

function useFriendFilters() {
  const { t } = useI18n()
  const selected = ref<Category>('following')
  const query = ref('')
  const active = ref(false)
  const userID = ref<string>()
  const sessionVersion = ref(0)
  const visited = ref<Category[]>([])
  let token: string | undefined
  let closePopup: (() => void) | undefined

  function refreshUser() {
    const id = isLoggedIn() ? storageManager.getObj('userInfo').value?.ID : undefined
    const nextToken = id ? getSession()?.token : undefined
    if (id === userID.value && token === nextToken) return
    closePopup?.()
    token = nextToken
    userID.value = id
    sessionVersion.value++
    selected.value = 'following'
    query.value = ''
    visited.value = id ? ['following'] : []
    if (!id && active.value) Emitter.emit('loginRequired')
  }

  function onStorage(event: StorageEvent) {
    if (!event.key || event.key === 'userAuthInfo' || event.key === 'userInfo') refreshUser()
  }

  Emitter.on('userLogin', refreshUser)
  Emitter.on('userLogout', refreshUser)
  window.addEventListener('storage', onStorage)
  window.addEventListener('focus', refreshUser)
  onBeforeUnmount(() => {
    closePopup?.()
    Emitter.off('userLogin', refreshUser)
    Emitter.off('userLogout', refreshUser)
    window.removeEventListener('storage', onStorage)
    window.removeEventListener('focus', refreshUser)
  })
  onDeactivated(() => {
    active.value = false
    closePopup?.()
  })
  onActivated(() => {
    refreshUser()
    active.value = true
    if (!userID.value) checkLogin()
  })

  function openSearch() {
    // Release the action sheet's focus trap before opening a second dialog.
    closePopup?.()
    const session = sessionVersion.value
    closePopup = showInputDialog(
      {
        title: t('friends.search'),
        placeholder: t('friends.searchPlaceholder'),
        initialValue: query.value,
      },
      (value) => {
        refreshUser()
        if (session === sessionVersion.value) query.value = value.trim()
      },
    )
  }

  function openFilter() {
    refreshUser()
    if (!userID.value) {
      Emitter.emit('loginRequired')
      return
    }
    closePopup?.()
    closePopup = showActionSheet(
      [
        ...filterOptions.map(({ key }) => ({ label: t(`friends.${key}`) })),
        { label: t('friends.search') },
      ],
      (idx) => {
        if (idx === filterOptions.length) return openSearch()
        const option = filterOptions[idx]
        if (query.value && option.key !== selected.value) {
          visited.value = visited.value.filter((key) => key !== selected.value)
        }
        query.value = ''
        selected.value = option.key
        if (!visited.value.includes(option.key)) visited.value.push(option.key)
      },
      'picker',
    )
  }

  return { selected, query, active, userID, sessionVersion, visited, refreshUser, openFilter }
}

export default defineComponent({
  name: 'Friends',
  setup() {
    const { friendItemsPerRow } = useResponsive()
    const { t } = useI18n()
    const { selected, query, active, userID, sessionVersion, visited, refreshUser, openFilter } =
      useFriendFilters()

    return () => (
      <>
        <Header
          class={styles.header}
          v-slots={{
            default: () => <h1 class={styles.title}>{t('friends.title')}</h1>,
            actions: () => (
              <button
                type="button"
                class={styles.filterButton}
                data-testid="friends-filter"
                aria-haspopup="dialog"
                onClick={openFilter}
              >
                <span class={styles.filterLabel}>{t(`friends.${selected.value}`)}</span>
                <svg
                  class={styles.chevron}
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                >
                  <path
                    d="m2 5 6 6 6-6"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    fill="none"
                  />
                </svg>
              </button>
            ),
          }}
        />
        <div class={styles.list}>
          {!userID.value && <LoginPrompt />}
          {filterOptions.map(({ key, type }) => {
            if (!visited.value.includes(key) || !userID.value) return null
            const current = selected.value === key
            const nickname = current ? query.value : ''
            return (
              <div
                key={key}
                class={styles.item}
                data-testid={`friends-list-${key}`}
                style={{ display: current ? undefined : 'none' }}
              >
                <UserList
                  key={`${sessionVersion.value}:${nickname}`}
                  userid={userID.value}
                  type={type}
                  query={nickname}
                  active={current && active.value}
                  cols={Math.max(2, friendItemsPerRow.value)}
                  onSessionChanged={refreshUser}
                />
              </div>
            )
          })}
        </div>
        <Footer />
      </>
    )
  },
})
