import { defineComponent, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { getData } from '@api/getData'
import { showApiError, showLoginModel, showMessage } from '@popup/index'
import sm from '@storage/index'
import Emitter from '@services/eventEmitter'
import { getSession, isLoggedIn, isLoginRequired } from '@services/session'
import type { Activity, ActivityStatus, Statistic, Sync } from '../../pl-serve-type-main/type/main'
import ActivityContent from './ActivityContent'
import { getActivityLink, localize } from './activityUtils'
import styles from './ActivityDialog.module.css'

export default defineComponent({
  name: 'ActivityDialog',
  setup() {
    const { t } = useI18n()
    const visible = ref(false)
    const loading = ref(false)
    const activities = ref<Activity[]>([])
    const statistic = ref<Statistic | null>(null)
    const selectedIndex = ref(0)
    const claiming = ref('')
    const dialog = ref<HTMLElement | null>(null)
    const inertSiblings = new Map<HTMLElement, boolean>()
    let returnFocus: HTMLElement | null = null
    let requestVersion = 0
    let claimVersion = 0
    let unmounted = false

    const statusFor = (activity: Activity): ActivityStatus | undefined =>
      statistic.value?.Activities?.find((status) => status.ActivityID === activity.ID)

    function updatePackage(data: Sync | null | undefined) {
      if (!data) return
      const selectedId = activities.value[selectedIndex.value]?.ID
      if (data.Activities) {
        activities.value = data.Activities
        selectedIndex.value = Math.max(
          0,
          activities.value.findIndex((item) => item.ID === selectedId),
        )
      }
      if (data.Statistic) statistic.value = data.Statistic
      if (selectedIndex.value >= activities.value.length) selectedIndex.value = 0
    }

    async function syncActivities(showError = true) {
      if (!isLoggedIn()) {
        showLoginModel()
        return
      }

      const version = ++requestVersion
      const token = getSession()?.token
      loading.value = true
      try {
        const response = await getData('/Users/SyncActivities', {})
        if (isLoginRequired(response)) {
          showLoginModel()
          return
        }
        if (unmounted || version !== requestVersion || token !== getSession()?.token) return
        if (response.Status === 200 && response.Data) {
          updatePackage(response.Data)
          return
        }
        if (showError) {
          showApiError(response, () => syncActivities())
        }
      } catch (error) {
        if (!unmounted && version === requestVersion && showError) {
          showApiError(
            { Status: 0, Message: error instanceof Error ? error.message : 'Network Error' },
            () => syncActivities(),
          )
        }
      } finally {
        if (!unmounted && version === requestVersion) loading.value = false
      }
    }

    async function open() {
      if (visible.value || claiming.value) return
      returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
      visible.value = true
      await nextTick()
      const overlay = dialog.value?.parentElement
      for (const element of overlay?.parentElement?.children ?? []) {
        if (element instanceof HTMLElement && element !== overlay) {
          inertSiblings.set(element, element.inert)
          element.inert = true
        }
      }
      dialog.value?.querySelector('button')?.focus()
      if (isLoggedIn()) await syncActivities()
    }

    function handleLogin() {
      requestVersion++
      claimVersion++
      activities.value = []
      statistic.value = null
      claiming.value = ''
      if (visible.value && isLoggedIn()) void syncActivities()
    }

    function handleLogout() {
      requestVersion++
      claimVersion++
      activities.value = []
      statistic.value = null
      claiming.value = ''
      loading.value = false
    }

    function restoreFocus() {
      inertSiblings.forEach((inert, element) => (element.inert = inert))
      inertSiblings.clear()
      returnFocus?.focus()
    }

    function close() {
      visible.value = false
      requestVersion++
      restoreFocus()
    }

    function handleKeydown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        close()
        return
      }
      if (event.key !== 'Tab') return
      const buttons = dialog.value?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]')
      const first = buttons?.[0]
      const last = buttons?.[buttons.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    async function claimReward(activity: Activity, index: number) {
      if (!isLoggedIn()) {
        showLoginModel()
        return
      }
      if (!statistic.value || claiming.value || loading.value) return
      if (
        !statusFor(activity)?.Avails.includes(index) ||
        statusFor(activity)?.Gains.includes(index)
      )
        return
      const key = `${activity.ID}:${index}`
      const version = ++claimVersion
      const userId = sm.getObj('userInfo').value?.ID
      const token = getSession()?.token
      claiming.value = key
      try {
        const response = await getData('/Users/ReceiveBonus', {
          ActivityID: activity.ID,
          Index: index,
          Statistic: statistic.value,
        })
        if (isLoginRequired(response)) {
          showLoginModel()
          return
        }
        if (
          version !== claimVersion ||
          token !== getSession()?.token ||
          !isLoggedIn() ||
          sm.getObj('userInfo').value?.ID !== userId
        )
          return
        if (response.Status === 200 && response.Data) {
          updatePackage(response.Data)
          const user = response.Data.User
          if (user?.ID === userId) {
            sm.setObj('userInfo', user)
            Emitter.emit('activityRewardReceived', user)
          }
          showMessage('success', t('activities.claimSuccess'))
        } else if (response.Message === 'Activity.Bonus.Received') {
          await syncActivities(false)
          showMessage('info', t('activities.alreadyClaimed'))
        } else {
          showApiError(response)
        }
      } catch (error) {
        if (version === claimVersion && !unmounted) {
          await syncActivities(false)
          showApiError({
            Status: 0,
            Message: error instanceof Error ? error.message : 'Network Error',
          })
        }
      } finally {
        if (version === claimVersion) claiming.value = ''
      }
    }

    function openTarget(activity: Activity) {
      const target = getActivityLink(localize(activity.TargetLink))
      if (!target) return
      const url = new URL(target, window.location.href)
      if (url.origin === window.location.origin) {
        close()
        window.location.assign(url.href)
      } else {
        window.open(target, '_blank', 'noopener,noreferrer')
      }
    }

    onMounted(() => {
      Emitter.on('openActivities', open)
      Emitter.on('userLogin', handleLogin)
      Emitter.on('userLogout', handleLogout)
    })

    onUnmounted(() => {
      unmounted = true
      restoreFocus()
      requestVersion++
      claimVersion++
      Emitter.off('openActivities', open)
      Emitter.off('userLogin', handleLogin)
      Emitter.off('userLogout', handleLogout)
    })

    return () =>
      visible.value ? (
        <div class={styles.backdrop} data-testid="activities-overlay" onClick={close}>
          <section
            ref={dialog}
            onKeydown={handleKeydown}
            class={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-label={t('activities.title')}
            data-testid="activities-dialog"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              class={styles.close}
              type="button"
              aria-label={t('activities.close')}
              onClick={close}
            >
              ×
            </button>
            <nav class={styles.tabs} aria-label={t('activities.title')}>
              {activities.value.map((activity, index) => (
                <button
                  class={[styles.tab, index === selectedIndex.value ? styles.selected : null]}
                  type="button"
                  aria-pressed={index === selectedIndex.value}
                  key={activity.ID}
                  onClick={() => (selectedIndex.value = index)}
                >
                  <span>{localize(activity.Subject)}</span>
                  {statusFor(activity)?.Avails?.some(
                    (item) => !statusFor(activity)?.Gains?.includes(item),
                  ) && <i aria-label={t('activities.rewardAvailable')} />}
                </button>
              ))}
            </nav>
            <div class={styles.body} aria-busy={loading.value}>
              {!isLoggedIn() ? (
                <div class={styles.authState}>
                  <p>{t('activities.loginRequired')}</p>
                  <button type="button" onClick={() => void showLoginModel()}>
                    {t('activities.login')}
                  </button>
                </div>
              ) : loading.value && activities.value.length === 0 ? (
                <p class={styles.state}>{t('activities.loading')}</p>
              ) : activities.value.length ? (
                activities.value[selectedIndex.value] && (
                  <ActivityContent
                    activity={activities.value[selectedIndex.value]!}
                    status={statusFor(activities.value[selectedIndex.value]!)}
                    claiming={loading.value ? 'syncing' : claiming.value}
                    onClaim={claimReward}
                    onOpenTarget={openTarget}
                  />
                )
              ) : (
                <p class={styles.state}>{t('activities.empty')}</p>
              )}
            </div>
          </section>
        </div>
      ) : null
  },
})
