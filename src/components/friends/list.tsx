import { defineComponent, onBeforeUnmount, ref, watch } from 'vue'
import { NGrid, NGi } from 'naive-ui'
import { useI18n } from 'vue-i18n'
import type { RelationList } from '@services/../pl-serve-type-main/type/main'
import { getData } from '@services/api/getData.ts'
import { showApiError } from '@popup/index.ts'
import { getSession, isLoggedIn } from '@services/session.ts'
import storageManager from '@services/storage'
import InfiniteScroll from '../utils/infiniteScroll'
import UserItem from './item'
import styles from './list.module.css'

const pageSize = 24

function useRelations(
  props: { userid: string; type: number; query: string; active: boolean; profile: boolean },
  onSessionChanged: () => void,
) {
  const loading = ref(false)
  const hasMore = ref(true)
  const failed = ref(false)
  const items = ref<RelationList[]>([])
  const token = getSession()?.token
  let revision = 0
  let disposed = false

  // Friends keys each list by session, category and nickname. Ignore late responses
  // and retry callbacks even if the same category has since become active again.
  function current(requestRevision: number, prefetch = false) {
    if (disposed || (!prefetch && !props.active) || revision !== requestRevision) return false
    // A public profile belongs to the viewed user, but its relation flags belong to the viewer.
    if (getSession()?.token === token) {
      if (props.profile) return [0, 1].includes(props.type)
      if (isLoggedIn() && storageManager.getObj('userInfo').value?.ID === props.userid) return true
    }
    onSessionChanged()
    return false
  }

  async function handleLoad(prefetch = false) {
    const requestRevision = revision
    if (loading.value || !hasMore.value || !current(requestRevision, prefetch)) return
    loading.value = true
    failed.value = false
    try {
      const result = await getData(
        '/Users/GetRelations',
        {
          UserID: props.userid,
          DisplayType: props.type,
          Skip: items.value.length,
          Take: pageSize,
          Query: props.query,
        },
        // Never repeat a personal query as a guest or under a subsequent login.
        { skipAuthRetry: !props.profile },
      ).catch(() => ({ Status: 0, Message: 'Network.Offline', Data: null }))
      if (!current(requestRevision, prefetch)) return
      if (result.Status !== 200) {
        if (!props.active) return
        failed.value = true
        showApiError(result, () => {
          if (current(requestRevision)) return handleLoad()
        })
        return
      }
      const page = result.Data?.$values ?? []
      items.value = [...items.value, ...page]
      hasMore.value = page.length === pageSize
    } finally {
      if (requestRevision === revision) loading.value = false
    }
  }

  onBeforeUnmount(() => {
    disposed = true
  })
  watch(
    () => props.active,
    (active, previous) => {
      // A visitor can sign in on Home after the Friends login prompt.
      if (!props.profile && !active && previous === undefined && props.type === 1) {
        void handleLoad(true)
      } else if (!active) {
        revision++
        loading.value = false
      } else if (!items.value.length && hasMore.value) {
        void handleLoad()
      }
    },
    { immediate: true },
  )

  return { items, loading, hasMore, failed, handleLoad }
}

export default defineComponent({
  name: 'FriendsList',
  props: {
    userid: { type: String, required: true },
    type: { type: Number, required: true },
    query: { type: String, default: '' },
    active: { type: Boolean, default: true },
    profile: Boolean,
    cols: Number,
  },
  emits: ['sessionChanged'],
  setup(props, { emit }) {
    const { t } = useI18n()
    const { items, loading, hasMore, failed, handleLoad } = useRelations(props, () =>
      emit('sessionChanged'),
    )

    if (!props.profile)
      window.$Logger.logPageView({
        pageLink: `/Social/Friends/${props.type}/`,
        timeStamp: Date.now(),
      })

    return () => (
      <InfiniteScroll
        initialItems={items.value}
        hasMore={props.active && hasMore.value && !failed.value}
        marginTop={-160}
        onLoad={handleLoad}
        v-slots={{
          default: ({ items: visibleItems }: { items: unknown[] }) => (
            <div class={styles.content} aria-busy={loading.value}>
              <NGrid cols={props.profile ? '1 350:2' : props.cols || 2} responsive="self">
                {(visibleItems as RelationList[]).map(({ User, Relation, Statistic }) => (
                  <NGi key={User?.ID}>
                    {User && <UserItem user={User} relation={Relation} statistic={Statistic} />}
                  </NGi>
                ))}
              </NGrid>
              <div class={styles.status} role="status">
                {loading.value ? (
                  t('ui.messages.loading')
                ) : hasMore.value ? (
                  <button type="button" onClick={() => handleLoad()}>
                    {failed.value ? t('errors.retry') : t('friends.loadMore')}
                  </button>
                ) : props.query && !items.value.length ? (
                  t('friends.noMatches')
                ) : (
                  t('ui.messages.noMore')
                )}
              </div>
            </div>
          ),
        }}
      />
    )
  },
})
