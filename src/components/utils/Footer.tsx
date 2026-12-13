import { defineComponent, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import Emitter from '@services/eventEmitter'
import { hasUnreadNotifications } from '@services/notificationUnread'
import { getPath } from '@services/utils'

import styles from './Footer.module.css'

const iconStyle = (asset: string) => {
  const mask = `url("${getPath(asset)}")`
  return { maskImage: mask, WebkitMaskImage: mask }
}

export default defineComponent({
  name: 'Footer',
  setup() {
    const { t } = useI18n()
    const hasUnreadNotification = ref(hasUnreadNotifications())

    function handleNotificationUnreadChanged(hasUnread: boolean) {
      hasUnreadNotification.value = hasUnread
    }

    onMounted(() => {
      Emitter.on('notificationUnreadChanged', handleNotificationUnreadChanged)
      hasUnreadNotification.value = hasUnreadNotifications()
    })

    onUnmounted(() => {
      Emitter.off('notificationUnreadChanged', handleNotificationUnreadChanged)
    })

    return () => (
      <footer class={styles.footer}>
        <nav class={styles.nav}>
          <RouterLink to="/">
            <span
              class={styles.navIcon}
              style={iconStyle('/@base/assets/library/Icon-Homepage.png')}
              aria-hidden="true"
            />
            <span>{t('footer.home')}</span>
          </RouterLink>
          <RouterLink to="/b">
            <span
              class={styles.navIcon}
              style={iconStyle('/@base/assets/library/Icon-Blackhole.png')}
              aria-hidden="true"
            />
            <span>{t('footer.blackHole')}</span>
          </RouterLink>
          <RouterLink to="/my">
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 00-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 00-.1-7.8z"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              />
            </svg>
            <span>{t('footer.my')}</span>
          </RouterLink>
          <RouterLink to="/f">
            <span
              class={styles.navIcon}
              style={iconStyle('/@base/assets/library/Icon-Friends.png')}
              aria-hidden="true"
            />
            <span>{t('footer.friends')}</span>
          </RouterLink>
          <RouterLink to="/n" class="notification-link">
            <span class={styles.notificationIconWrapper}>
              <span
                class={styles.navIcon}
                style={iconStyle('/@base/assets/library/Icon-Notifications.png')}
                aria-hidden="true"
              />
              {hasUnreadNotification.value && <span class={styles.notificationDot} />}
            </span>
            <span>{t('footer.notifications')}</span>
          </RouterLink>
        </nav>
      </footer>
    )
  },
})
