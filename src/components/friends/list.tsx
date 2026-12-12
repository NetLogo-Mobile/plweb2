import { defineComponent, ref } from 'vue'
import { NGrid, NGi } from 'naive-ui'
import type { RelationList } from '@services/../pl-serve-type-main/type/main'
import { getData } from '@services/api/getData.ts'
import { showApiError } from '@popup/index.ts'
import { isLoginRequired } from '@services/session.ts'
import { removeToken } from '@services/utils.ts'
import InfiniteScroll from '../utils/infiniteScroll'
import { useI18n } from 'vue-i18n'
import { showMessage } from '@popup/naiveui'
import UserItem from './item'

export default defineComponent({
  name: 'FriendsList',
  props: {
    userid: String,
    type: String,
    cols: Number,
  },
  setup(props) {
    let loading = ref(false)
    let skip = ref(0)
    let noMore = ref(false)
    let hasInformed = ref(false)
    const items = ref<RelationList[]>([])
    const { t } = useI18n()

    async function handleLoad() {
      if (!props.userid) return
      if (loading.value) return // Prevent overlapping page requests.
      loading.value = true
      if (noMore.value) {
        if (!hasInformed.value) showMessage('info', t('ui.messages.noMore'))
        hasInformed.value = true
        return
      }
      const getRelationsRes = await getData('/Users/GetRelations', {
        UserID: props.userid,
        DisplayType: props.type ? Number(props.type) : 0,
        Skip: skip.value,
        Take: 24,
        Query: '',
      })
      if (getRelationsRes.Status !== 200) {
        showApiError(getRelationsRes, handleLoad)
        if (isLoginRequired(getRelationsRes)) return
        const _req = removeToken({
          UserID: props.userid,
          DisplayType: props.type,
          Skip: skip.value,
          Take: 24,
          Query: '',
        })
        const _res = removeToken(getRelationsRes)
        window.$ErrorLogger.captureApiError(
          'POST',
          '/Users/GetRelations',
          getRelationsRes.Status,
          _res,
          _req,
        )
        console.error(`/Users/GetRelations returned ${getRelationsRes.Status}`, _res)
        loading.value = false
        return
      }
      // Relations use an item offset for Skip.
      noMore.value = (getRelationsRes.Data?.$values?.length ?? 0) < 24
      loading.value = false
      skip.value += 24
      if (getRelationsRes.Data?.$values) {
        items.value = [...items.value, ...getRelationsRes.Data.$values]
      }
    }

    window.$Logger.logPageView({
      pageLink: `/Social/Friends/${Number(props.type)}/`,
      timeStamp: Date.now(),
    })

    handleLoad()

    return () => (
      <InfiniteScroll
        initialItems={items.value}
        hasMore={!noMore.value}
        marginTop={-200}
        onLoad={handleLoad}
        v-slots={{
          default: ({ items: visibleItems }: { items: unknown[] }) => (
            <NGrid cols={props.cols || 2}>
              {(visibleItems as RelationList[]).map((user) => (
                <NGi key={user.User?.ID}>{user.User && <UserItem user={user.User} />}</NGi>
              ))}
            </NGrid>
          ),
        }}
      />
    )
  },
})
