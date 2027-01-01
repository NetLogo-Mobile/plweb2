import { defineComponent, ref } from 'vue'
import router from '../../router/index'
import styles from './Header.module.css'

export default defineComponent({
  name: 'Header',
  setup(_, { slots }) {
    const isFullScreen = ref(false)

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

    /**
     * Clear local storage, restore cookie consent, and reload the home page.
     * @deprecated Replace the full storage reset with targeted session cleanup.
     */
    function logout() {
      localStorage.clear()
      // Logout doubles as a recovery path for storage errors.
      // Restore cookie consent to keep the notice dismissed.
      localStorage.setItem('cookieConsent', '{"value":true,"time":1785328995457}')
      router.push({ name: 'Home' }).then(() => {
        window.location.reload()
      })
    }

    return () => (
      <div class={styles['header-container']}>
        {slots.default?.()}
        {/* @see https://icomoon.io/app/ */}
        <div class={styles.buttons}>
          <div class="logout" onClick={logout}>
            <svg width="25" height="25" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 20v-4h-10v-4h10v-4l6 6zM22 18v8h-10v6l-12-6v-26h22v10h-2v-8h-16l8 4v18h8v-6z"></path>
            </svg>
          </div>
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
