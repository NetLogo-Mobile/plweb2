import { defineComponent, onActivated, onDeactivated, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { NGi, NGrid } from 'naive-ui'
import page from '../layout/Page.module.css'
import TopicBlock from '../components/blocks/TopicBlock.tsx'
import Block from '../components/blocks/Block.tsx'
import Footer from '../components/utils/Footer'
import { useResponsive } from '../layout/useResponsive'
import { getData } from '@services/api/getData.ts'
import { showApiError } from '@popup/index.ts'
import { isLoggedIn, isLoginRequired } from '@services/session.ts'
import Emitter from '@services/eventEmitter.ts'
import { getPath, removeToken } from '@services/utils.ts'
import type {
  ListBlock,
  TopicBlock as TopicBlockType,
} from '@services/../pl-serve-type-main/type/main'
import '../layout/loading.css'
import '../layout/startPage.css'
import styles from './BlackHole.module.css'

function isTopicBlock(block: ListBlock | TopicBlockType): block is TopicBlockType {
  return block.$type === 'Quantum.Models.Contents.TopicBlock, Quantum Models'
}

function getBlockKey(block: ListBlock | TopicBlockType) {
  return isTopicBlock(block) ? block.Subject : block.Header
}

const goToWebCommunity = () => {
  window.$Logger.logEvent({
    category: 'Activity',
    action: 'Visit-External',
    label: 'https://pl.turtlesim.com',
    timestamp: Date.now(),
  })
  window.open('https://pl.turtlesim.com')
}

const goToDevelopment = () => {
  window.$Logger.logEvent({
    category: 'Activity',
    action: 'Visit-External',
    label: 'https://github.com/NetLogo-Mobile/plweb2',
    timestamp: Date.now(),
  })
  window.open(getPath('/@root/about'))
}

// Activity links are adapted for the web in the API layer; see Interceptor.AfterRequest.
const activityLinkMap: Record<string, () => void> = {
  'internal://forum': goToWebCommunity,
  'internal://co-dev': goToDevelopment,
}

const getActivityProc = (link: string | undefined): ((event: MouseEvent) => void) => {
  const fn = link ? activityLinkMap[link] : undefined
  return fn
    ? (event: MouseEvent) => {
        event?.preventDefault?.()
        fn()
      }
    : () => {}
}

export default defineComponent({
  name: 'BlackHole',
  setup() {
    const loading = ref(true)
    const blocks = ref<Array<ListBlock | TopicBlockType>>([])
    const { blockItemsPerRow, maxProjectsPerBlock } = useResponsive()
    const { t } = useI18n()
    const isActive = ref(true)
    let awaitingLogin = false

    async function fetchLibrary() {
      if (!isActive.value) return
      loading.value = true
      try {
        const getLibraryResponse = await getData('/Contents/GetLibrary', {
          Identifier: 'Discussions',
          Language: 'Chinese',
        })
        if (!isActive.value) {
          awaitingLogin = true
          return
        }

        if (getLibraryResponse.Status !== 200 || !getLibraryResponse.Data) {
          const errorResponse =
            getLibraryResponse.Status === 200
              ? { Status: 500, Message: 'Server.Exception' }
              : getLibraryResponse
          showApiError(errorResponse, fetchLibrary)
          // A login-required result is an expected gate handled by the login prompt.
          if (isLoginRequired(getLibraryResponse)) {
            awaitingLogin = true
            return
          }
          const _req = removeToken({
            Identifier: 'Discussions',
            Language: 'Chinese',
          })
          const _res = removeToken(getLibraryResponse)
          window.$ErrorLogger.captureApiError(
            'POST',
            '/Contents/GetLibrary',
            getLibraryResponse.Status,
            _res,
            _req,
          )
          console.error(`/Contents/GetLibrary returned ${getLibraryResponse.Status}`, _res)
          return
        }
        awaitingLogin = false
        blocks.value = getLibraryResponse.Data.Blocks
      } finally {
        loading.value = false
      }
    }

    function handleUserLogin() {
      if (!awaitingLogin || !isActive.value || !isLoggedIn()) return
      void fetchLibrary()
    }

    Emitter.on('userLogin', handleUserLogin)
    onUnmounted(() => Emitter.off('userLogin', handleUserLogin))

    onDeactivated(() => {
      isActive.value = false
    })

    onMounted(() => {
      void fetchLibrary()
    })

    onActivated(() => {
      isActive.value = true
      if (awaitingLogin) handleUserLogin()
      window.$Logger.logPageView({
        pageLink: '/Discussions/',
        timeStamp: Date.now(),
      })
      window.$Logger.logPageView({
        pageLink: '/Library/Discussions/',
        timeStamp: Date.now(),
      })
    })

    return () => (
      <div id="blackhole" class={page.withFooter}>
        <header class={page.titleBar}>
          <h1>{t('blackhole.title')}</h1>
        </header>
        <main>
          <div
            v-show={loading.value}
            class="loading"
            style={{
              backgroundImage: `url(${getPath('/@base/assets/messages/Message-Default.png')})`,
            }}
          />
          <div v-show={!loading.value} class="block-container">
            <NGrid xGap={12} yGap={12} cols={blockItemsPerRow.value}>
              {blocks.value
                .filter((block) => block.Summaries.length > 0)
                .map((block) => (
                  <NGi key={getBlockKey(block)}>
                    <div class={['block', styles.block]}>
                      {isTopicBlock(block) ? (
                        <TopicBlock
                          block={block}
                          activityProc={(event) =>
                            getActivityProc(block.AuxiliaryLink || 'internal://co-dev')?.(event) ??
                            undefined
                          }
                        />
                      ) : (
                        <Block block={block} maxProjectsPerBlock={maxProjectsPerBlock.value} />
                      )}
                    </div>
                  </NGi>
                ))}
            </NGrid>
          </div>
        </main>
        <Footer />
      </div>
    )
  },
})
