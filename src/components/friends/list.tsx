import { defineComponent, onActivated, onDeactivated, onUnmounted, ref } from 'vue'
import { NGrid, NGi } from 'naive-ui'
import type { RelationList } from '@services/../pl-serve-type-main/type/main'
import { getData } from '@services/api/getData.ts'
import { showApiError } from '@popup/index.ts'
import { isLoggedIn, isLoginRequired } from '@services/session.ts'
import { removeToken } from '@services/utils.ts'
import InfiniteScroll from '../utils/infiniteScroll'
import { useI18n } from 'vue-i18n'
import { showMessage } from '@popup/naiveui'
import UserItem from './item'
import Emitter from '@services/eventEmitter.ts'

export default defineComponent({
  name: 'FriendsList',
  props: {
    userid: String,
    type: String,
    cols: Number,
    analyticsSource: String,
  },
  setup(props) {
    let loading = ref(false)
    let skip = ref(0)
    let noMore = ref(false)
    let hasInformed = ref(false)
    const items = ref<RelationList[]>([])
    const isActive = ref(true)
    const { t } = useI18n()
    let awaitingLogin = false

    async function handleLoad() {
      if (!isActive.value || !props.userid || loading.value) return
      if (noMore.value) {
        if (!hasInformed.value) showMessage('info', t('ui.messages.noMore'))
        hasInformed.value = true
        return
      }
      loading.value = true
      try {
        const request = {
          UserID: props.userid,
          DisplayType: props.type ? Number(props.type) : 0,
          Skip: skip.value,
          Take: 24,
          Query: '',
        }
        const getRelationsRes = await getData('/Users/GetRelations', request)
        if (!isActive.value) {
          awaitingLogin = true
          return
        }
        if (getRelationsRes.Status !== 200) {
          showApiError(getRelationsRes, handleLoad)
          if (isLoginRequired(getRelationsRes)) {
            awaitingLogin = true
            return
          }
          const _req = removeToken(request)
          const _res = removeToken(getRelationsRes)
          window.$ErrorLogger.captureApiError(
            'POST',
            '/Users/GetRelations',
            getRelationsRes.Status,
            _res,
            _req,
          )
          console.error(`/Users/GetRelations returned ${getRelationsRes.Status}`, _res)
          return
        }
        awaitingLogin = false
        // Relations use an item offset for Skip.
        noMore.value = (getRelationsRes.Data?.$values?.length ?? 0) < 24
        skip.value += 24
        if (getRelationsRes.Data?.$values) {
          items.value = [...items.value, ...getRelationsRes.Data.$values]
        }
      } finally {
        loading.value = false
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

    window.$Logger.logPageView({
      pageLink: props.analyticsSource ?? `/Social/Friends/${Number(props.type)}/`,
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
