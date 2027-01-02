import {
  defineComponent,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  ref,
  watch,
  type Ref,
} from 'vue'
import { useI18n } from 'vue-i18n'
import UserList from '../components/friends/list'
import page from '../layout/Page.module.css'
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

function useFriendFilters(isPortrait: Ref<boolean>) {
  const { t } = useI18n()
  const selected = ref<Category>('following')
  const query = ref('')
  const draft = ref('')
  const active = ref(false)
  const userID = ref<string>()
  const sessionVersion = ref(0)
  const visited = ref<Category[]>([])
  let token: string | undefined
  let closeSheet: (() => void) | undefined
  let closeDialog: (() => void) | undefined

  // The picker options depend on orientation. Don't dismiss a text dialog on keyboard resize.
  watch(isPortrait, () => closeSheet?.())

  function closePopup() {
    closeSheet?.()
    closeDialog?.()
  }

  function setQuery(value: string) {
    query.value = value.trim()
    draft.value = query.value
  }

  function refreshUser() {
    const id = isLoggedIn() ? storageManager.getObj('userInfo').value?.ID : undefined
    const nextToken = id ? getSession()?.token : undefined
    if (id === userID.value && token === nextToken) return
    closePopup()
    token = nextToken
    userID.value = id
    sessionVersion.value++
    selected.value = 'following'
    setQuery('')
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
    closePopup()
    Emitter.off('userLogin', refreshUser)
    Emitter.off('userLogout', refreshUser)
    window.removeEventListener('storage', onStorage)
    window.removeEventListener('focus', refreshUser)
  })
  onDeactivated(() => {
    active.value = false
    closePopup()
  })
  onActivated(() => {
    refreshUser()
    active.value = true
    if (!userID.value) checkLogin()
  })

  function submitSearch(value: string, session = sessionVersion.value) {
    refreshUser()
    if (userID.value && session === sessionVersion.value) setQuery(value)
  }

  function openSearch() {
    // Release the action sheet's focus trap before opening a second dialog.
    closeSheet?.()
    const session = sessionVersion.value
    closeDialog = showInputDialog(
      {
        title: t('friends.search'),
        placeholder: t('friends.searchPlaceholder'),
        initialValue: query.value,
      },
      (value) => submitSearch(value, session),
    )
  }

  function openFilter() {
    refreshUser()
    if (!userID.value) {
      Emitter.emit('loginRequired')
      return
    }
    closePopup()
    const options = filterOptions.map(({ key }) => ({ label: t(`friends.${key}`) }))
    if (isPortrait.value) options.push({ label: t('friends.search') })
    closeSheet = showActionSheet(
      options,
      (idx) => {
        if (idx === filterOptions.length) return openSearch()
        const option = filterOptions[idx]
        if (query.value && option.key !== selected.value) {
          visited.value = visited.value.filter((key) => key !== selected.value)
        }
        setQuery('')
        selected.value = option.key
        if (!visited.value.includes(option.key)) visited.value.push(option.key)
      },
      'picker',
    )
  }

  return {
    selected,
    query,
    draft,
    active,
    userID,
    sessionVersion,
    visited,
    refreshUser,
    openFilter,
    submitSearch,
  }
}

export default defineComponent({
  name: 'Friends',
  setup() {
    const { friendItemsPerRow, isPortrait } = useResponsive()
    const { t } = useI18n()
    const {
      selected,
      query,
      draft,
      active,
      userID,
      sessionVersion,
      visited,
      refreshUser,
      openFilter,
      submitSearch,
    } = useFriendFilters(isPortrait)

    function onSubmit(event: SubmitEvent) {
      event.preventDefault()
      submitSearch(draft.value)
    }

    function onInput(event: Event) {
      draft.value = (event.target as HTMLInputElement).value
      if (!draft.value && query.value) submitSearch('')
    }

    return () => (
      <div class={page.withFooter}>
        <header class={[page.toolbar, styles.header]}>
          <h1 class={styles.title}>{t('friends.title')}</h1>
          {!isPortrait.value && userID.value && (
            <form class={styles.search} role="search" onSubmit={onSubmit}>
              <input
                type="search"
                autocomplete="off"
                aria-label={t('friends.search')}
                placeholder={t('friends.searchPlaceholder')}
                value={draft.value}
                onInput={onInput}
              />
              <button type="submit" aria-label={t('friends.search')}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="10" cy="10" r="7" />
                  <path d="m15 15 6 6" stroke-linecap="round" />
                </svg>
              </button>
            </form>
          )}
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
        </header>
        <main class={styles.list}>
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
        </main>
        <Footer />
      </div>
    )
  },
})
