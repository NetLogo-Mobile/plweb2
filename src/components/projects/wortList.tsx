import { defineComponent, onActivated, onDeactivated, onUnmounted, ref, type PropType } from 'vue'
import { NGrid, NGi } from 'naive-ui'
import { useI18n } from 'vue-i18n'
import type { ExperimentQuery, Summary } from '@services/../pl-serve-type-main/type/main'
import { getData } from '@services/api/getData.ts'
import { showApiError } from '@popup/index.ts'
import { describeApiError } from '@i18n/apiErrorText'
import { isLoggedIn, isLoginRequired } from '@services/session.ts'
import { removeToken } from '@services/utils.ts'
import { showMessage } from '@popup/naiveui'
import Works from './item'
import InfiniteScroll from '../utils/infiniteScroll'
import Emitter from '@services/eventEmitter.ts'

export default defineComponent({
  name: 'WorksList',
  props: {
    row: Number,
    // Dashboard previews load one short page without pagination notices.
    preview: Boolean,
    q: Object as PropType<Partial<ExperimentQuery>>,
  },
  setup(props) {
    const { t } = useI18n()
    const items = ref<Summary[]>([])
    const previewError = ref<string | null>(null)
    const from = ref('')
    const isGettingData = ref(false)
    const skip = ref(0)
    const noMore = ref(false)
    const hasInformed = ref(false)
    const isActive = ref(true)
    let awaitingLogin = false

    async function handleLoad() {
      if (!isActive.value) return
      if (noMore.value) {
        hasInformed.value = true
        return
      }
      if (isGettingData.value) return
      isGettingData.value = true
      previewError.value = null

      try {
        const request = {
          // Keep nullable API defaults when asserting the stricter ExperimentQuery type.
          Query: {
            Category: 'Discussion',
            Languages: [],
            ExcludeLanguages: null,
            Tags: ['精选'],
            ModelTags: null,
            ExcludeTags: null,
            ModelID: null,
            ParentID: null,
            UserID: null,
            Special: null,
            From: from.value === '' ? null : from.value,
            Skip: skip.value,
            Take: props.preview ? 3 : 24,
            Days: 0,
            Sort: 0,
            ShowAnnouncement: false,
            ...props.q,
          } as ExperimentQuery,
        }
        const getProjectsRes = await getData('/Contents/QueryExperiments', request)
        if (!isActive.value) {
          awaitingLogin = true
          return
        }
        if (getProjectsRes.Status !== 200) {
          // A required login is a navigation state, not an API failure: guide the user
          // to sign in instead of an inline retry block or an error dialog.
          if (isLoginRequired(getProjectsRes)) {
            Emitter.emit('loginRequired')
            awaitingLogin = true
            return
          }
          if (props.preview) {
            previewError.value = describeApiError(getProjectsRes).message
            return
          }
          showApiError(getProjectsRes, handleLoad)
          const _req = removeToken(request)
          const _res = removeToken(getProjectsRes)
          window.$ErrorLogger.captureApiError(
            'POST',
            '/Contents/QueryExperiments',
            getProjectsRes.Status,
            _res,
            _req,
          )
          console.error(`/Contents/QueryExperiments returned ${getProjectsRes.Status}`, _res)
          return
        }
        awaitingLogin = false
        if (!getProjectsRes.Data) {
          if (props.preview) {
            previewError.value = describeApiError({
              Status: 500,
              Message: 'Server.Exception',
            }).message
            return
          }
          showApiError({ Status: 500, Message: 'Server.Exception' }, handleLoad)
          return
        }
        if (props.preview || getProjectsRes.Data.$values.length < 24) {
          if (!props.preview && !hasInformed.value)
            showMessage('warning', t('ui.messages.noMore'), { duration: 1000 })
          noMore.value = true
        }
        skip.value += 24
        items.value.push(...getProjectsRes.Data.$values)
        from.value = items.value[items.value.length - 1]?.ID || ''
      } catch (error) {
        if (!props.preview) throw error
        previewError.value = describeApiError({ Status: 0, Message: 'Network Error' }).message
      } finally {
        isGettingData.value = false
      }
    }

    function handleUserLogin() {
      if (!awaitingLogin || !isActive.value || !isLoggedIn()) return
      void handleLoad()
    }

    Emitter.on('userLogin', handleUserLogin)
    onUnmounted(() => Emitter.off('userLogin', handleUserLogin))
    onDeactivated(() => {
      isActive.value = false
    })
    onActivated(() => {
      isActive.value = true
      if (awaitingLogin) handleUserLogin()
    })

    void handleLoad()

    return () =>
      previewError.value ? (
        <div role="status">
          <p>{previewError.value}</p>
          <button onClick={handleLoad}>{t('errors.retry')}</button>
        </div>
      ) : (
        <InfiniteScroll initialItems={items.value} hasMore={!noMore.value} onLoad={handleLoad}>
          {{
            default: ({ items }: { items: unknown[] }) => (
              <NGrid cols={props.row || 3} xGap={16} yGap={16} responsive="screen">
                {(items as Summary[]).map((item) => (
                  <NGi key={item.ID}>
                    <Works item={item} showName={!props.q?.UserID} />
                  </NGi>
                ))}
              </NGrid>
            ),
          }}
        </InfiniteScroll>
      )
  },
})
