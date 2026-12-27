import { defineComponent, nextTick, onActivated, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import UserList from '../components/friends/list'
import Header from '../components/utils/Header.tsx'
import Footer from '../components/utils/Footer'
import { useResponsive } from '../layout/useResponsive'
import storageManager from '@services/storage'
import { isLoggedIn } from '@services/session.ts'
import { checkLogin } from '@services/utils.ts'
import Emitter from '@services/eventEmitter.ts'
import showActionSheet from '@popup/actionSheet.ts'
import styles from './Friends.module.css'

const filterOptions = [
  { key: 'following', type: '1' },
  { key: 'follower', type: '0' },
  { key: 'volunteers', type: '3' },
  { key: 'editors', type: '4' },
  { key: 'retired', type: '5' },
  { key: 'baned', type: '2' },
] as const

export default defineComponent({
  name: 'Friends',
  setup() {
    const isLoggedInState = ref(isLoggedIn())
    const userID = ref<string | undefined>(
      isLoggedInState.value ? storageManager.getObj('userInfo').value?.ID : undefined,
    )
    const { friendItemsPerRow } = useResponsive()
    const { t } = useI18n()
    const selected = ref<string>('following')
    // Lists stay mounted after their first visit so switching back keeps their scroll state.
    const visited = ref<string[]>(['following'])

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

    function openFilter() {
      showActionSheet(
        filterOptions.map((option) => ({
          label: t(`friends.${option.key}`),
          color: option.key === selected.value ? 'rgb(4 94 229)' : '#333',
        })),
        (idx) => {
          const option = filterOptions[idx]
          if (!option) return
          selected.value = option.key
          if (!visited.value.includes(option.key)) visited.value = [...visited.value, option.key]
        },
      )
    }

    return () => (
      <>
        <Header
          v-slots={{
            default: () => <h1>{t('friends.title')}</h1>,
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
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z" fill="currentColor" />
                </svg>
              </button>
            ),
          }}
        />
        <div class={styles.list}>
          {filterOptions.map(
            (option) =>
              visited.value.includes(option.key) && (
                <div
                  key={option.key}
                  class={styles.item}
                  data-testid={`friends-list-${option.key}`}
                  style={{ display: selected.value === option.key ? undefined : 'none' }}
                >
                  <UserList
                    key={`${userID.value ?? 'anonymous'}:${option.key}`}
                    userid={userID.value}
                    type={option.type}
                    cols={friendItemsPerRow.value}
                  />
                </div>
              ),
          )}
        </div>
        <Footer />
      </>
    )
  },
})
