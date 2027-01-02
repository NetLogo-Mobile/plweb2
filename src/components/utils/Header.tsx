import { defineComponent, ref } from 'vue'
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

    return () => (
      <div class={styles['header-container']}>
        {slots.default?.()}
        {/* @see https://icomoon.io/app/ */}
        <div class={styles.buttons}>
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
