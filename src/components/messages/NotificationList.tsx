import { computed, defineComponent, ref, onActivated } from 'vue'
import Notification from './NotificationItem'
import { getData } from '@services/api/getData.ts'
import { showApiError } from '@popup/index.ts'
import { removeToken } from '@services/utils.ts'
import { showMessage } from '@popup/naiveui'
import InfiniteScroll from '../utils/infiniteScroll'
import { NDivider } from 'naive-ui'
import { useI18n } from 'vue-i18n'
import storageManager from '@storage/index.ts'
import { isLoggedIn, isLoginRequired } from '@services/session.ts'
import { parseTimestamp } from '@services/utils.ts'
import type { Message, MessageTemplate } from '@services/../pl-serve-type-main/type/main'
import styles from './NotificationList.module.css'

type NotificationMessage = Message & {
  id?: string
  msg_title: string
  msg: string
  msg_type: number
}

const DATE_LOCALE: Record<string, string> = {
  Chinese: 'zh-CN',
  English: 'en-US',
  German: 'de-DE',
  French: 'fr-FR',
  Japanese: 'ja-JP',
}

// A malformed Timestamp must not throw: Intl formatting rejects an invalid date.
function getMessageDate(message: NotificationMessage): Date | null {
  return parseTimestamp(message.Timestamp)
}

function getDateKey(message: NotificationMessage) {
  const date = getMessageDate(message)
  return date ? `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}` : null
}

export default defineComponent({
  name: 'NotificationList',
  props: {
    CategoryID: { type: Number, required: true },
  },
  setup(props) {
    onActivated(() => {
      window.$Logger.logPageView({
        pageLink: `/Social/Notifications/${props.CategoryID}/`,
        timeStamp: Date.now(),
      })
    })

    const { locale, t } = useI18n()
    const dateFormatter = computed(
      () =>
        new Intl.DateTimeFormat(DATE_LOCALE[locale.value] || 'en-US', {
          month: '2-digit',
          day: '2-digit',
          weekday: 'short',
        }),
    )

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

    const handleLoad = async (noTemplates = true): Promise<boolean> => {
      if (!isLoggedIn() || loading.value || noMore.value) return false
      loading.value = true
      try {
        const request = {
          CategoryID: props.CategoryID,
          Take: 20,
          Skip: skip.value,
          NoTemplates: noTemplates,
        }
        const response = await getData('/Messages/GetMessages', request)
        if (isLoginRequired(response)) return false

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
        const newItems = messages.map((message) => {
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
        // The endpoint can return unordered pages. Sort the full merged list, not each page.
        // Invalid timestamps would make the comparator return NaN and scatter rows.
        const sortKey = (message: NotificationMessage) =>
          getMessageDate(message)?.getTime() ?? -Infinity
        items.value = [...items.value, ...newItems].sort((a, b) => sortKey(b) - sortKey(a))
        skip.value += 20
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
            const list = visibleItems as NotificationMessage[]
            const dates = list.map(getMessageDate)
            // Compare against the last heading actually rendered, so a malformed row
            // between two rows of the same day cannot repeat the heading.
            let lastKey: string | null = null
            const showHeadings = list.map((item, index) => {
              if (!dates[index]) return false
              const key = getDateKey(item)
              if (key === lastKey) return false
              lastKey = key
              return true
            })
            return list.map((item, index) => {
              const date = dates[index]
              const showDate = showHeadings[index] && date !== null
              return (
                <div key={item.ID || item.id || index}>
                  {showDate && (
                    <div class={styles.dateHeading}>{dateFormatter.value.format(date)}</div>
                  )}
                  <Notification notification={item} />
                  <NDivider style={{ margin: 0 }} />
                </div>
              )
            })
          },
        }}
      />
    )
  },
})
