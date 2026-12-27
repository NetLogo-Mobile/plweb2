import { defineComponent, nextTick, ref, watch, type PropType } from 'vue'
import { NDivider } from 'naive-ui'
import { useI18n } from 'vue-i18n'
import { getData } from '@services/api/getData.ts'
import { showApiError } from '@popup/index.ts'
import { checkLogin, removeToken } from '@services/utils.ts'
import { isLoginRequired } from '@services/session.ts'
import Emitter from '@services/eventEmitter.ts'
import { showMessage } from '@popup/naiveui'
import type {
  Category as CategoryType,
  CommentResult,
} from '@services/../pl-serve-type-main/type/main'
import InfiniteScroll from '../utils/infiniteScroll'
import MessageItem from './MessageItem'

type PMessageItem = CommentResult

export default defineComponent({
  name: 'MessageList',
  props: {
    ID: { type: String, required: true },
    Category: { type: String as PropType<CategoryType | 'User'>, required: true },
    upDate: { type: Number, required: false },
  },
  emits: {
    msgClick: (_message: CommentResult) => true,
  },
  // eslint-disable-next-line max-lines-per-function
  setup(props, { emit }) {
    const items = ref<PMessageItem[]>([]) // Local state supports optimistic deletion and rollback.
    const loading = ref(false)
    const noMore = ref(false)
    const skip = ref(0)
    let from: CommentResult['ID'] | null = null
    const { t } = useI18n()

    async function fetchComments(options?: { from?: CommentResult['ID'] | null; skip?: number }) {
      return getData('/Messages/GetComments', {
        TargetID: props.ID,
        TargetType: props.Category,
        CommentID: options?.from || '',
        Take: 20,
        Skip: options?.skip || 0,
      })
    }

    async function deleteMsg(message: CommentResult) {
      const index = items.value.findIndex((item) => item.ID === message.ID)
      let removed: CommentResult[] = []
      if (index !== -1) {
        removed = items.value.splice(index, 1)
        removed = [...removed]
      }
      try {
        const re = await getData('/Messages/RemoveComment', {
          TargetType: props.Category,
          CommentID: message.ID,
        })
        // A session that ended restores the comment and asks for a login instead of an error.
        if (isLoginRequired(re)) {
          if (index !== -1 && removed[0]) items.value.splice(index, 0, removed[0])
          Emitter.emit('loginRequired')
          return
        }
        // Restore the optimistically removed comment if the API rejects deletion.
        if (re.Status !== 200 && index !== -1 && removed[0]) {
          items.value.splice(index, 0, removed[0])
          showMessage('error', t('messagesI18n.errorOnDelete'), { duration: 2000 })
        }
        window.$Logger.logEvent({
          category: 'Community',
          action: 'Remove',
          label: props.Category,
          timestamp: Date.now(),
        })
      } catch (error) {
        showMessage('error', t('errors.unknownError') + (error ? `: ${String(error)}` : ''), {
          duration: 2000,
        })
      }
    }

    function handleMsgClick(message: CommentResult) {
      emit('msgClick', message)
    }

    // eslint-disable-next-line complexity
    const handleLoad = async (): Promise<boolean> => {
      if (props.Category === 'User' && checkLogin(false) === false) return false
      if (loading.value || noMore.value) return false
      loading.value = true
      try {
        const response = await fetchComments({ from, skip: skip.value })
        // Background loads stay quiet when getData clears a rejected session.
        if (isLoginRequired(response)) return false
        if (response.Status !== 200 || !response.Data) {
          const errorResponse =
            response.Status === 200 ? { Status: 500, Message: 'Server.Exception' } : response
          showApiError(errorResponse, async () => ({
            Status: (await handleLoad()) ? 200 : 500,
          }))
          const request = removeToken({
            TargetID: props.ID,
            TargetType: props.Category,
            CommentID: from || '',
            Take: 20,
            Skip: skip.value,
          })
          const result = removeToken(response)
          window.$ErrorLogger.captureApiError(
            'POST',
            '/Messages/GetComments',
            response.Status,
            result,
            request,
          )
          console.error(`/Messages/GetComments returned ${response.Status}`, result)
          return false
        }
        const messages = [...response.Data.Comments]
        const length = messages.length
        if (from && messages[0]?.ID === from) messages.shift()
        from = messages[messages.length - 1]?.ID ?? from
        items.value = [...items.value, ...messages]
        skip.value += 20
        if (length < 20) {
          noMore.value = true
          showMessage('warning', t('ui.messages.noMore'), { duration: 1000 })
        }
        await nextTick()
        return true
      } finally {
        loading.value = false
      }
    }

    // Prompt once for user comments; automatic page loads check silently.
    if (props.Category === 'User') checkLogin()
    void handleLoad()

    watch(
      () => props.upDate,
      async () => {
        const latestResponse = await fetchComments({ from: null, skip: 0 })
        if (latestResponse.Status !== 200 || !latestResponse.Data?.Comments) {
          return
        }
        const latestComments = latestResponse.Data.Comments
        const existingIds = new Set(items.value.map((item) => item.ID))
        const commentsToPrepend = latestComments.filter((item) => !existingIds.has(item.ID))

        if (commentsToPrepend.length > 0) {
          items.value = [...commentsToPrepend, ...items.value]
        }
      },
    )

    window.$Logger.logPageView({
      pageLink: `/${props.Category}/${props.ID}/Comments/`,
      timeStamp: Date.now(),
    })

    return () => (
      <>
        {loading.value && items.value.length === 0 && (
          <div
            class="comment-loading"
            role="status"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '48px',
              padding: '12px 16px',
              color: '#5f6368',
              textAlign: 'center',
            }}
          >
            {t('ui.messages.loading')}
          </div>
        )}
        <InfiniteScroll
          hasMore={!noMore.value}
          initialItems={items.value}
          marginTop={0}
          onLoad={handleLoad}
          v-slots={{
            default: ({ items: scrollItems }: { items: unknown[] }) => (
              <>
                {(scrollItems as PMessageItem[]).map((item) => (
                  <div key={item.ID}>
                    <MessageItem
                      message={item}
                      onMsgClick={handleMsgClick}
                      onDeleteMsg={deleteMsg}
                    />
                    <NDivider style={{ margin: 0 }} />
                  </div>
                ))}
              </>
            ),
          }}
        />
      </>
    )
  },
})
