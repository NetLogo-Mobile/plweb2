import { defineComponent, ref, type PropType } from 'vue'
import { NGrid, NGi } from 'naive-ui'
import { useI18n } from 'vue-i18n'
import type { ExperimentQuery, Summary } from '@services/../pl-serve-type-main/type/main'
import { getData } from '@services/api/getData.ts'
import { showAPiError } from '@popup/index.ts'
import { removeToken } from '@services/utils.ts'
import { showMessage } from '@popup/naiveui'
import Works from './item'
import InfiniteScroll from '../utils/infiniteScroll'

export default defineComponent({
  name: 'WorksList',
  props: {
    row: Number,
    q: Object as PropType<Partial<ExperimentQuery>>,
  },
  setup(props) {
    const { t } = useI18n()
    const items = ref<Summary[]>([])
    const from = ref('')
    const isGettingData = ref(false)
    const skip = ref(0)
    const noMore = ref(false)
    const hasInformed = ref(false)

    async function handleLoad() {
      if (noMore.value) {
        hasInformed.value = true
        return
      }
      if (isGettingData.value) return
      isGettingData.value = true

      try {
        const request = {
          // Preserve the API's nullable defaults despite the narrower upstream query type.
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
            Take: 24,
            Days: 0,
            Sort: 0,
            ShowAnnouncement: false,
            ...props.q,
          } as ExperimentQuery,
        }
        const getProjectsRes = await getData('/Contents/QueryExperiments', request)
        if (getProjectsRes.Status !== 200) {
          showAPiError(
            t('errors.apiErrorTitle'),
            t('errors.apiErrorMessage', {
              path: '/Contents/QueryExperiments',
              status: getProjectsRes.Status,
              message: getProjectsRes?.Message || '',
            }),
            handleLoad,
          )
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
        if (!getProjectsRes.Data) {
          showAPiError(t('errors.apiErrorTitle'), t('errors.apiErrorMessage'), handleLoad)
          return
        }
        if (getProjectsRes.Data.$values.length < 24) {
          if (!hasInformed.value)
            showMessage('warning', t('ui.messages.noMore'), { duration: 1000 })
          noMore.value = true
        }
        skip.value += 24
        items.value.push(...getProjectsRes.Data.$values)
        from.value = items.value[items.value.length - 1]?.ID || ''
      } finally {
        isGettingData.value = false
      }
    }

    void handleLoad()

    return () => (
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
