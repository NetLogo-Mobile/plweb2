import { defineComponent, onActivated, onUnmounted, ref, type PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import Emitter from '@services/eventEmitter'
import { clearSession, isLoggedIn } from '@services/session'
import { EncodeAPITargetLink } from '@services/utils'
import router from '../../router/index'
import styles from './Header.module.css'

export default defineComponent({
  name: 'Header',
  props: {
    focusSearch: Function as PropType<() => void>,
  },
  setup(props, { slots }) {
    const { t } = useI18n()
    const isFullScreen = ref(false)
    const signedIn = ref(isLoggedIn())
    const refreshSession = () => {
      signedIn.value = isLoggedIn()
    }
    onActivated(refreshSession)
    Emitter.on('userLogin', refreshSession)
    Emitter.on('userLogout', refreshSession)
    onUnmounted(() => {
      Emitter.off('userLogin', refreshSession)
      Emitter.off('userLogout', refreshSession)
    })

    function openSearch() {
      if (props.focusSearch) return props.focusSearch()
      const category = router.currentRoute.value.name === 'BlackHole' ? 'discussion' : 'experiment'
      void router.push({
        name: 'list',
        params: { config: EncodeAPITargetLink(`${category}://Sort/0`) },
        query: { search: '1' },
      })
    }

    function toggleFullScreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen()
        isFullScreen.value = true
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen()
          isFullScreen.value = false
        }
      }
    }

    function logout() {
      clearSession()
      router.push({ name: 'Home' }).then(() => {
        window.location.reload()
      })
    }

    return () => (
      <div class={styles['header-container']}>
        {slots.default?.()}
        {/* @see https://icomoon.io/app/ */}
        <div class={styles.buttons}>
          <button
            type="button"
            class={styles.action}
            aria-label={t('worklist.search')}
            title={t('worklist.search')}
            data-testid="open-work-search"
            onClick={openSearch}
          >
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="10" cy="10" r="7" />
              <path d="M15 15l6 6" stroke-linecap="round" />
            </svg>
          </button>
          {signedIn.value && (
            <button type="button" class={['logout', styles.action]} title={t('user.logout')} aria-label={t('user.logout')} onClick={logout}>
              <svg width="25" height="25" viewBox="0 0 32 32" aria-hidden="true">
                <path d="M24 20v-4h-10v-4h10v-4l6 6zM22 18v8h-10v6l-12-6v-26h22v10h-2v-8h-16l8 4v18h8v-6z"></path>
              </svg>
            </button>
          )}
          <div
            style={{ display: isFullScreen.value ? 'none' : undefined }}
            class="fullScreen"
            onClick={toggleFullScreen}
          >
            <svg width="22" height="22" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
              <path d="M32 0h-13l5 5-6 6 3 3 6-6 5 5z"></path>
              <path d="M32 32v-13l-5 5-6-6-3 3 6 6-5 5z"></path>
              <path d="M0 32h13l-5-5 6-6-3-3-6 6-5-5z"></path>
              <path d="M0 0v13l5-5 6 6 3-3-6-6 5-5z"></path>
            </svg>
          </div>
          <div
            style={{ display: isFullScreen.value ? undefined : 'none' }}
            class="fullScreen"
            onClick={toggleFullScreen}
          >
            <svg width="25" height="25" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 14h13l-5-5 6-6-3-3-6 6-5-5z"></path>
              <path d="M18 18v13l5-5 6 6 3-3-6-6 5-5z"></path>
              <path d="M14 18h-13l5 5-6 6 3 3 6-6 5 5z"></path>
              <path d="M14 14v-13l-5 5-6-6-3 3 6 6-5 5z"></path>
            </svg>
          </div>
          {slots.actions?.()}
        </div>
      </div>
    )
  },
})
