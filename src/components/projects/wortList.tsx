import {
  computed,
  defineComponent,
  onActivated,
  onDeactivated,
  onUnmounted,
  ref,
  type PropType,
} from 'vue'
import { NButton, NGrid, NGi } from 'naive-ui'
import { useI18n } from 'vue-i18n'
import type { ExperimentQuery, Summary } from '@services/../pl-serve-type-main/type/main'
import { getData } from '@services/api/getData.ts'
import { showApiError } from '@popup/index.ts'
import { isLoggedIn, isLoginRequired } from '@services/session.ts'
import { removeToken } from '@services/utils.ts'
import Works from './item'
import InfiniteScroll from '../utils/infiniteScroll'
import Emitter from '@services/eventEmitter.ts'

const PAGE_SIZE = 24

function pageQuery(q: Partial<ExperimentQuery> | undefined, from: string, skip: number) {
  // Links describe filters, not the cursor of the current page.
  return {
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
    Days: 0,
    Sort: 0,
    ShowAnnouncement: false,
    ...q,
    From: from || null,
    Skip: skip,
    Take: PAGE_SIZE,
  } as ExperimentQuery
}

export default defineComponent({
  name: 'WorksList',
  props: {
    row: Number,
    q: Object as PropType<Partial<ExperimentQuery>>,
    titleFilter: { type: String, default: '' },
  },
  setup(props) {
    const { t } = useI18n()
    const items = ref<Summary[]>([])
    const seen = new Set<string>()
    const loading = ref(false)
    const noMore = ref(false)
    const failed = ref(false)
    let from = ''
    let skip = 0
    let active = true
    let resumeLoad = false
    let awaitingLogin = false

    // QueryExperiments supports users and tags, but not title keywords. Apply the
    // keyword to all pages loaded so far without discarding the pagination cursor.
    const keyword = computed(() => props.titleFilter.trim().toLowerCase())
    const visible = computed(() =>
      keyword.value
        ? items.value.filter((item) => item.Subject?.toLowerCase().includes(keyword.value))
        : items.value,
    )

    function appendPage(page: Summary[]) {
      const previousSize = seen.size
      for (const work of page) {
        if (seen.has(work.ID)) continue
        seen.add(work.ID)
        items.value.push(work)
      }
      noMore.value = page.length < PAGE_SIZE || seen.size === previousSize
      skip += page.length
      from = page.at(-1)?.ID || ''
    }

    async function handleLoad() {
      if (!active || loading.value || noMore.value) return
      loading.value = true
      failed.value = false
      resumeLoad = false
      const request = { Query: pageQuery(props.q, from, skip) }
      try {
        const result = await getData('/Contents/QueryExperiments', request)
        if (!active) {
          resumeLoad = true
          return
        }
        if (result.Status !== 200 || !Array.isArray(result.Data?.$values)) {
          failed.value = true
          awaitingLogin = isLoginRequired(result)
          const error =
            result.Status === 200 ? { Status: 500, Message: 'Server.Exception' } : result
          showApiError(error, handleLoad)
          if (!awaitingLogin) {
            window.$ErrorLogger.captureApiError(
              'POST',
              '/Contents/QueryExperiments',
              error.Status,
              removeToken(error),
              removeToken(request),
            )
          }
          return
        }
        awaitingLogin = false
        appendPage(result.Data.$values)
      } catch (error) {
        if (!active) {
          resumeLoad = true
          return
        }
        failed.value = true
        window.$ErrorLogger.captureApiError(
          'POST',
          '/Contents/QueryExperiments',
          0,
          { message: error instanceof Error ? error.message : String(error) },
          removeToken(request),
        )
      } finally {
        loading.value = false
      }
    }

    function handleUserLogin() {
      if (awaitingLogin && active && isLoggedIn()) void handleLoad()
    }
    Emitter.on('userLogin', handleUserLogin)
    onUnmounted(() => {
      active = false
      Emitter.off('userLogin', handleUserLogin)
    })
    onDeactivated(() => {
      active = false
    })
    onActivated(() => {
      active = true
      if (resumeLoad) void handleLoad()
      else handleUserLogin()
    })

    void handleLoad()

    return () => (
      <InfiniteScroll
        initialItems={visible.value}
        marginTop={-120}
        hasMore={!noMore.value && !keyword.value && !failed.value}
        onLoad={handleLoad}
      >
        {{
          default: ({ items: rows }: { items: unknown[] }) => (
            <>
              <NGrid cols={props.row || 3} xGap={16} yGap={16} responsive="screen">
                {(rows as Summary[]).map((item) => (
                  <NGi key={item.ID}>
                    <Works item={item} showName={!props.q?.UserID} />
                  </NGi>
                ))}
              </NGrid>
              <div role="status" style={{ padding: '16px 0', textAlign: 'center' }}>
                {!loading.value && !failed.value && !rows.length && <p>{t('worklist.empty')}</p>}
                {!noMore.value ? (
                  <NButton
                    data-testid="load-more-works"
                    disabled={loading.value}
                    onClick={handleLoad}
                  >
                    {loading.value
                      ? t('ui.messages.loading')
                      : failed.value
                        ? t('errors.retry')
                        : t('worklist.loadMore')}
                  </NButton>
                ) : (
                  rows.length > 0 && t('ui.messages.noMore')
                )}
              </div>
            </>
          ),
        }}
      </InfiniteScroll>
    )
  },
})
