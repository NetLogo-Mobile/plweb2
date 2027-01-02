import { defineComponent, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import Notification from './NotificationItem'
import { getData } from '@services/api/getData.ts'
import { readOfflineCache } from '@services/api/cache.ts'
import type { APIParam, APIResult } from '@services/api/types.ts'
import { showApiError } from '@popup/index.ts'
import InfiniteScroll from '../utils/infiniteScroll'
import { NDivider } from 'naive-ui'
import { useI18n } from 'vue-i18n'
import storageManager from '@storage/index.ts'
import { getSession, isLoggedIn, isLoginRequired } from '@services/session.ts'
import type { Message, MessageTemplate } from '@services/../pl-serve-type-main/type/main'
import styles from './NotificationList.module.css'

type NotificationMessage = Message & {
  id?: string
  msg_title: string
  msg: string
  msg_type: number
}

function notificationId(item: NotificationMessage) {
  return item.ID || item.id
}

function unseenItems(page: NotificationMessage[], existing: NotificationMessage[] = []) {
  const seen = new Set(existing.map(notificationId))
  return page.filter((item) => {
    const id = notificationId(item)
    if (!id) return true
    if (seen.has(id)) return false
    seen.add(id)
    return true
  })
}

function toLocalDateKey(timestamp: number) {
  const date = new Date(timestamp)
  if (Number.isNaN(date.getTime())) return ''
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
}

const INTL_LOCALE_BY_APP_LANGUAGE: Record<string, string> = {
  Chinese: 'zh-CN',
  English: 'en-US',
  German: 'de-DE',
  Japanese: 'ja-JP',
  French: 'fr-FR',
}

function formatSeparatorDate(timestamp: number, appLanguage: string) {
  const date = new Date(timestamp)
  if (Number.isNaN(date.getTime())) return ''
  // main.ts keeps <html lang> synchronized with the app language as a BCP-47 tag.
  const locale = document.documentElement.lang || INTL_LOCALE_BY_APP_LANGUAGE[appLanguage] || 'en'
  const dayMonth = new Intl.DateTimeFormat(locale, { month: '2-digit', day: '2-digit' }).format(
    date,
  )
  const weekday = new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(date)
  return `${dayMonth} ${weekday}`
}

export default defineComponent({
  name: 'NotificationList',
  props: {
    CategoryID: { type: Number, required: true },
    active: { type: Boolean, default: true },
    refresh: { type: Number, default: 0 },
  },
  emits: ['sessionChanged'],
  setup(props, { emit }) {
    const { locale, t } = useI18n()
    const items = ref<NotificationMessage[]>([])
    // Keep automatic paging suspended during a request and after failure until an explicit retry.
    const pendingRequest = shallowRef<APIParam<'/Messages/GetMessages'>>()
    const hasMore = ref(false)
    const lastPageEmpty = ref(false)
    const refreshVersion = ref(0)
    let loading = false
    const token = getSession()?.token
    let templates: MessageTemplate[] = []
    let disposed = false
    let pendingRefresh = false
    let nextSkip = 0

    onBeforeUnmount(() => {
      disposed = true
    })

    // A cached page or a late response must never cross a login boundary.
    function ownsList() {
      if (disposed) return false
      if (isLoggedIn() && token === getSession()?.token) return true
      emit('sessionChanged')
      return false
    }

    function fillInTemplate(data: string | null, message: Message) {
      const re = (data ?? '')
        .replace(
          /{Users}/g,
          (message.Users ?? [])
            .map(
              (user: string, index: number) => `<user=${user}>${message.UserNames?.[index]}</user>`,
            )
            .join(' '),
        )
        .replace(
          /{Experiment}/g,
          message.Fields?.Discussion
            ? `<discussion=${message.Fields?.DiscussionID}>${message.Fields?.Discussion}</discussion>`
            : `<experiment=${message.Fields?.ExperimentID}>${message.Fields?.Experiment}</experiment>`,
        )
        .replace(/{\$Content}/g, message.Fields?.Content ?? '')
        .replace(
          /{\$TargetName}/g,
          message.Fields?.TargetName || storageManager.getObj('userInfo').value?.Nickname || '',
        )
        .replace(/{\$Until}/g, message.Fields?.Until ?? '')
        .replace(/{\$Editor}/g, message.Fields?.Editor ?? '')
        .replace(/{\$Gold}/g, message.Numbers?.Gold?.toString() || '{error}')
        .replace(/undefined/g, '')
      return re
    }

    function buildItems(messages: Message[]) {
      const lang = (
        [
          'Chinese',
          'English',
          'ChineseTraditional',
          'German',
          'French',
          'Japanese',
          'Italian',
          'Polish',
          'Spanish',
          'Ukrainian',
        ].includes(locale.value)
          ? locale.value
          : 'Chinese'
      ) as keyof MessageTemplate['Subject']
      return messages.map((message) => {
        const template = templates.find((item) => item.ID === message.TemplateID)
        return template
          ? {
              ...message,
              msg_title: fillInTemplate(
                template.Subject?.[lang] ?? template.Subject?.English,
                message,
              ),
              msg: fillInTemplate(
                template.Content?.[lang] ?? template.Content?.English ?? message.Fields?.Content,
                message,
              ),
              msg_type: message.CategoryID,
            }
          : {
              ...message,
              msg_title: '',
              msg: message.Fields?.Content ?? '',
              msg_type: message.CategoryID,
            }
      })
    }

    async function previewFirstPage(request: APIParam<'/Messages/GetMessages'>) {
      try {
        const cached = await readOfflineCache<APIResult<'/Messages/GetMessages'>>(
          '/Messages/GetMessages',
          request,
        )
        if (cached?.Status !== 200 || !Array.isArray(cached.Data?.Messages) || !ownsList()) return
        templates = cached.Data.Templates ?? []
        items.value = unseenItems(buildItems(cached.Data.Messages))
      } catch (error) {
        window.$ErrorLogger.addBreadcrumb('api-cache', 'notification cache read failed', {
          message: error instanceof Error ? error.message : String(error),
        })
      }
    }

    function applyPage(messages: Message[], request: APIParam<'/Messages/GetMessages'>) {
      const existing = request.Skip === 0 ? [] : items.value
      const page = unseenItems(buildItems(messages), existing)
      const fullPage = messages.length === request.Take
      if (request.Skip === 0 && fullPage && nextSkip >= request.Take) {
        // Even an exhausted single page can have its last row pushed off the refreshed head.
        const last = notificationId(page[page.length - 1])
        const join = last ? items.value.findIndex((item) => notificationId(item) === last) : -1
        if (join !== -1) {
          const tail = unseenItems(items.value.slice(join + 1), page)
          items.value = [...page, ...tail]
          nextSkip = messages.length + tail.length
          return
        }
      }
      items.value = [...existing, ...page]
      // Inserts can shift a page onto IDs already rendered, but every server row consumes a slot.
      nextSkip = request.Skip + messages.length
      hasMore.value = fullPage
    }

    async function handleLoad(firstPage = false, overlapBudget = 1): Promise<boolean> {
      if (!props.active || !ownsList() || (!firstPage && !hasMore.value)) return false
      if (loading) {
        if (firstPage) pendingRefresh = true
        return false
      }
      loading = true
      let fullyOverlapped = false
      const request = {
        CategoryID: props.CategoryID,
        Take: 20,
        Skip: firstPage ? 0 : nextSkip,
        NoTemplates: !firstPage,
      }
      pendingRequest.value = request
      const retry = async () => {
        // A refresh, a newer retry or a login change supersedes this dialog's request.
        if (pendingRequest.value !== request || !props.active || !ownsList()) return
        return { Status: (await handleLoad(firstPage, overlapBudget)) ? 200 : 500 }
      }
      try {
        // Start the source first. On a revisit retain the live list, not an older cached copy.
        const [source] = await Promise.allSettled([
          getData('/Messages/GetMessages', request),
          firstPage && !items.value.length && previewFirstPage(request),
        ])
        if (!ownsList()) return false
        if (source.status === 'rejected') throw source.reason
        const response = source.value
        if (isLoginRequired(response)) {
          emit('sessionChanged')
          return false
        }
        if (response.Status !== 200 || !Array.isArray(response.Data?.Messages)) {
          const failure =
            response.Status === 200 ? { Status: 500, Message: 'Server.Exception' } : response
          if (props.active && !pendingRefresh) showApiError(failure, retry)
          return false
        }
        if (firstPage) templates = response.Data.Templates ?? []
        const previousCount = items.value.length
        applyPage(response.Data.Messages, request)
        if (firstPage && previousCount && hasMore.value) refreshVersion.value++
        fullyOverlapped = !firstPage && hasMore.value && items.value.length === previousCount
        lastPageEmpty.value = response.Data.Messages.length === 0
        pendingRequest.value = undefined
        return true
      } catch {
        if (props.active && !pendingRefresh && ownsList()) showApiError({ Status: 0 }, retry)
        return false
      } finally {
        loading = false
        if (pendingRefresh) {
          pendingRefresh = false
          void handleLoad(true)
        } else if (fullyOverlapped && overlapBudget > 0) {
          // The sentinel did not move. Cross one repeated page, never loop on a stale response.
          void handleLoad(false, overlapBudget - 1)
        }
      }
    }

    watch(
      [() => props.active, () => props.refresh],
      ([active]) => {
        if (!active) return
        window.$Logger.logPageView({
          pageLink: `/Social/Notifications/${props.CategoryID}/`,
          timeStamp: Date.now(),
        })
        void handleLoad(true)
      },
      { immediate: true },
    )

    return () => (
      <InfiniteScroll
        hasMore={props.active && hasMore.value && !pendingRequest.value}
        recheckKey={refreshVersion.value}
        initialItems={items.value}
        marginTop={-80}
        onLoad={handleLoad}
        v-slots={{
          default: ({ items: visibleItems }: { items: unknown[] }) => {
            const notifications = visibleItems as NotificationMessage[]
            let previousDateKey: string | null = null
            const rows = notifications.map((item, index) => {
              const dateKey = toLocalDateKey(item.Timestamp)
              const separatorLabel =
                previousDateKey !== null && dateKey !== previousDateKey
                  ? formatSeparatorDate(item.Timestamp, locale.value)
                  : ''
              previousDateKey = dateKey
              const nextItem = notifications[index + 1]
              const nextDateKey = nextItem ? toLocalDateKey(nextItem.Timestamp) : ''
              const nextStartsNewDate = nextDateKey !== '' && nextDateKey !== dateKey
              return (
                <div key={notificationId(item) || index}>
                  {separatorLabel && (
                    <div class={styles['date-separator']} data-testid="notification-date-separator">
                      {separatorLabel}
                    </div>
                  )}
                  <Notification notification={item} />
                  {!nextStartsNewDate && <NDivider style={{ margin: 0 }} />}
                </div>
              )
            })
            return (
              <>
                {rows}
                {props.active && !pendingRequest.value && lastPageEmpty.value && (
                  <div class={styles.status} role="status">
                    {t('ui.messages.noMore')}
                  </div>
                )}
              </>
            )
          },
        }}
      />
    )
  },
})
