import { defineComponent, nextTick, onActivated, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import NotificationList from '../components/messages/NotificationList'
import Header from '../components/utils/Header.tsx'
import Footer from '../components/utils/Footer'
import { checkLogin, getPath } from '@services/utils'
import { clearNotificationUnread } from '@services/notificationUnread'
import { isLoggedIn } from '@services/session.ts'
import styles from './Notifications.module.css'

const categories = [
  { id: 0, key: 'all', icon: '', background: '#f5f5f5' },
  {
    id: 1,
    key: 'system',
    icon: '/@base/assets/icons/notifications_system.png',
    background: '#fdf1f5',
  },
  {
    id: 3,
    key: 'comments',
    icon: '/@base/assets/icons/notifications_comments.png',
    background: '#f7f2ed',
  },
  {
    id: 2,
    key: 'friends',
    icon: '/@base/assets/icons/notifications_followers.png',
    background: '#fdf1f5',
  },
  {
    id: 4,
    key: 'works',
    icon: '/@base/assets/icons/notifications_projects.png',
    background: '#eef1fa',
  },
  {
    id: 5,
    key: 'admin',
    icon: '/@base/assets/icons/notifications_admin.png',
    background: '#fdf0f0',
  },
] as const

export default defineComponent({
  name: 'Notifications',
  setup() {
    const { t } = useI18n()
    const selected = ref(0)
    // Lists stay mounted after their first visit so switching back keeps their scroll state.
    const visited = ref<number[]>([0])

    onActivated(async () => {
      clearNotificationUnread()
      await nextTick()
      if (isLoggedIn()) return
      checkLogin()
    })

    function selectCategory(id: number) {
      selected.value = id
      if (!visited.value.includes(id)) visited.value = [...visited.value, id]
    }

    return () => (
      <>
        <Header>
          <h1>{t('notifications.title')}</h1>
        </Header>
        <main>
          <div class="outer">
            <div class={styles.filter} role="tablist" aria-label={t('notifications.title')}>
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
                    {category.icon ? (
                      <img
                        class={styles.chipIcon}
                        src={getPath(category.icon)}
                        alt=""
                        aria-hidden="true"
                      />
                    ) : null}
                    {t(`notifications.${category.key}`)}
                  </button>
                )
              })}
            </div>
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
                      CategoryID={category.id}
                      active={selected.value === category.id}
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
