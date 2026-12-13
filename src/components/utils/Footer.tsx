import { defineComponent, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import Emitter from '@services/eventEmitter'
import { hasUnreadNotifications } from '@services/notificationUnread'
import styles from './Footer.module.css'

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
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8a2 2 0 012 2v10a2 2 0 01-2 2H8a2 2 0 01-2-2V6a2 2 0 012-2z"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              />
            </svg>
            <span>{t('footer.home')}</span>
          </RouterLink>
          <button
            type="button"
            aria-label={t('activities.open')}
            data-testid="open-activities"
            onClick={() => Emitter.emit('openActivities')}
          >
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 3v3m0 12v3m9-9h-3M6 12H3m15.36-6.36-2.12 2.12M7.76 16.24l-2.12 2.12m12.72 0-2.12-2.12M7.76 7.76 5.64 5.64M15 9l-6 6"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              />
              <circle cx="12" cy="12" r="7" stroke-width="2" />
            </svg>
            <span>{t('activities.open')}</span>
          </button>
          <RouterLink to="/b">
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728m-9.9-2.829a5 5 0 010-7.07m7.072 0a5 5 0 010 7.07M12 6v.01M12 12v.01M12 18v.01"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              />
            </svg>
            <span>{t('footer.blackHole')}</span>
          </RouterLink>
          <RouterLink to="/f">
            <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
            <span>{t('footer.friends')}</span>
          </RouterLink>
          <RouterLink to="/n" class="notification-link">
            <span class={styles.notificationIconWrapper}>
              <svg
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                />
                {hasUnreadNotification.value && (
                  <circle
                    class={styles.notificationDot}
                    cx="18"
                    cy="6"
                    r="3.5"
                    fill="#EF4444"
                    stroke="white"
                    stroke-width="2"
                  />
                )}
              </svg>
            </span>
            <span>{t('footer.notifications')}</span>
          </RouterLink>
        </nav>
      </footer>
    )
  },
})
