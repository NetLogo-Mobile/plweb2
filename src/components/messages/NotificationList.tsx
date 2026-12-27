import { defineComponent, ref, onActivated } from 'vue'
import Notification from './NotificationItem'
import { getData } from '@services/api/getData.ts'
import { readOfflineCache } from '@services/api/cache.ts'
import type { APIResult } from '@services/api/types.ts'
import { showApiError } from '@popup/index.ts'
import { removeToken } from '@services/utils.ts'
import { showMessage } from '@popup/naiveui'
import InfiniteScroll from '../utils/infiniteScroll'
import { NDivider } from 'naive-ui'
import { useI18n } from 'vue-i18n'
import storageManager from '@storage/index.ts'
import { isLoggedIn, isLoginRequired } from '@services/session.ts'
import type { Message, MessageTemplate } from '@services/../pl-serve-type-main/type/main'
import styles from './NotificationList.module.css'

type NotificationMessage = Message & {
  id?: string
  msg_title: string
  msg: string
  msg_type: number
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
  const locale =
    document.documentElement.lang || INTL_LOCALE_BY_APP_LANGUAGE[appLanguage] || 'en'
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
  },
  setup(props) {
    onActivated(() => {
      if (!props.active) return
      window.$Logger.logPageView({
        pageLink: `/Social/Notifications/${props.CategoryID}/`,
        timeStamp: Date.now(),
      })
    })

    const { locale, t } = useI18n()

    const items = ref<NotificationMessage[]>([])
    const loading = ref(false)
    const skip = ref(0) // Advance the item offset only after appending a successful page.
    const noMore = ref(false)
    let templates: MessageTemplate[] = [
      {
        ID: '5c90f172a2409b51dc5cb945',
        Identifier: 'Letter-Test',
        CategoryID: 1,
        Management: false,
        Subject: {
          Chinese: '一封测试邮件 {Users}',
          English: 'A letter for test {Users}',
          ChineseTraditional: '一封測試郵件 {Users}',
          German: 'Ein Brief für den Test {Benutzer}',
          French: 'Une lettre pour le test {Utilisateurs}',
          Japanese: 'テスト用の手紙{Users}',
          Italian: 'Una lettera per il test {Utenti}',
          Polish: null,
          Spanish: null,
          Ukrainian: null,
        },
        Content: {
          Chinese: '这是一封测试邮件，用于测试所有功能。{Users}',
          English: 'This is a letter for test to test every features. {Users}',
          ChineseTraditional: '這是一封測試郵件，用於測試所有功能。 {Users}',
          German: 'Dies ist ein Testbrief zum Testen aller Funktionen. {Benutzer}',
          French:
            'Ceci est une lettre de test pour tester toutes les fonctionnalités. {Utilisateurs}',
          Japanese: 'これはすべての機能をテストするためのテスト用の手紙です。 {ユーザー}',
          Italian: 'Questa è una lettera per test per testare tutte le funzionalità. {} utenti',
          Polish: null,
          Spanish: null,
          Ukrainian: null,
        },
        Description: null,
        Bonuses: {
          Fragment: 1,
        },
        Action: null,
        CombineLimit: 0,
        AvailableFrom: 1546322400000,
        AvailableUntil: 1893477600000,
        Push: 0,
      },
    ]

    function fillInTemplate(data: string | null, message: Message) {
      const re = (data ?? '')
        .replace(
          /{Users}/g,
          message.Users.map(
            (user: string, index: number) => `<user=${user}>${message.UserNames[index]}</user>`,
          ).join(' '),
        )
        .replace(
          /{Experiment}/g,
          message.Fields?.Discussion
            ? `<discussion=${message.Fields?.DiscussionID}>${message.Fields?.Discussion}</discussion>`
            : `<experiment=${message.Fields?.ExperimentID}>${message.Fields?.Experiment}</experiment>`,
        )
        .replace(/{\$Content}/g, message.Fields.Content)
        .replace(
          /{\$TargetName}/g,
          message.Fields.TargetName || storageManager.getObj('userInfo').value?.Nickname || '',
        )
        .replace(/{\$Until}/g, message.Fields.Until)
        .replace(/{\$Editor}/g, message.Fields.Editor)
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
              msg_title: fillInTemplate(template.Subject[lang], message),
              msg: fillInTemplate(template.Content[lang], message),
              msg_type: message.CategoryID,
            }
          : {
              ...message,
              msg_title: '',
              msg: message.Fields.Content,
              msg_type: message.CategoryID,
            }
      })
    }

    const handleLoad = async (noTemplates = true): Promise<boolean> => {
      if (!isLoggedIn() || loading.value || noMore.value) return false
      loading.value = true
      const isFirstPage = skip.value === 0
      try {
        const request = {
          CategoryID: props.CategoryID,
          Take: 20,
          Skip: skip.value,
          NoTemplates: noTemplates,
        }
        // Start the request before reading the cache so a cache hit never delays it.
        const source = getData('/Messages/GetMessages', request).then(
          (value) => ({ value, error: null }),
          (error: unknown) => ({ value: null, error }),
        )
        // The first page renders from IndexedDB while the source result is in flight,
        // then the source result replaces it. Later pages always come from the source.
        if (isFirstPage) {
          // A cache read or render must never hide a source response that did arrive.
          try {
            const cached = await readOfflineCache<APIResult<'/Messages/GetMessages'>>(
              '/Messages/GetMessages',
              request,
            )
            const cachedMessages = cached?.Status === 200 ? cached.Data?.Messages : null
            if (Array.isArray(cachedMessages)) {
              if (!noTemplates && cached?.Data?.Templates) templates = cached.Data.Templates
              items.value = buildItems(cachedMessages)
            }
          } catch (error) {
            window.$ErrorLogger.addBreadcrumb('api-cache', 'notification cache read failed', {
              message: error instanceof Error ? error.message : String(error),
            })
          }
        }

        const { value: response, error: sourceError } = await source
        if (sourceError) throw sourceError
        if (!response) return false
        if (isLoginRequired(response)) {
          // The session was rejected, so cached rows no longer belong to a signed-in user.
          items.value = []
          return false
        }

        if (response.Status !== 200 || !response.Data) {
          const errorResponse =
            response.Status === 200 ? { Status: 500, Message: 'Server.Exception' } : response
          showApiError(errorResponse, async () => ({
            Status: (await handleLoad(noTemplates)) ? 200 : 500,
          }))
          const safeRequest = removeToken(request)
          const safeResult = removeToken(response)
          window.$ErrorLogger.captureApiError(
            'POST',
            '/Messages/GetMessages',
            response.Status,
            safeResult,
            safeRequest,
          )
          console.error(`/Messages/GetMessages returned ${response.Status}`, safeResult)
          return false
        }

        if (!noTemplates) templates = response.Data.Templates
        const messages = response.Data.Messages
        if (messages.length === 0) {
          noMore.value = true
          showMessage('warning', t('ui.messages.noMore'), { duration: 2000 })
        }
        const newItems = buildItems(messages)
        if (isFirstPage) {
          items.value = newItems
          skip.value = newItems.length
        } else {
          items.value = [...items.value, ...newItems]
          skip.value += 20
        }
        return true
      } catch (error) {
        showMessage('error', String(error), { duration: 5000 })
        return false
      } finally {
        loading.value = false
      }
    }

    handleLoad(false)

    return () => (
      <InfiniteScroll
        hasMore={!noMore.value}
        initialItems={items.value}
        onLoad={handleLoad}
        v-slots={{
          default: ({ items: visibleItems }: { items: unknown[] }) => {
            const notifications = visibleItems as NotificationMessage[]
            let previousDateKey: string | null = null
            return notifications.map((item, index) => {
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
                <div key={item.ID || item.id || index}>
                  {separatorLabel && (
                    <div
                      class={styles['date-separator']}
                      data-testid="notification-date-separator"
                    >
                      {separatorLabel}
                    </div>
                  )}
                  <Notification notification={item} />
                  {!nextStartsNewDate && <NDivider style={{ margin: 0 }} />}
                </div>
              )
            })
          },
        }}
      />
    )
  },
})
