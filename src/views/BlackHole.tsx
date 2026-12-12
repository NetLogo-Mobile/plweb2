import { defineComponent, onActivated, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { NGi, NGrid } from 'naive-ui'
import Header from '../components/utils/Header.tsx'
import TopicBlock from '../components/blocks/TopicBlock.tsx'
import Block from '../components/blocks/Block.tsx'
import Footer from '../components/utils/Footer'
import { useResponsive } from '../layout/useResponsive'
import { getData } from '@services/api/getData.ts'
import { showApiError } from '@popup/index.ts'
import { isLoginRequired } from '@services/session.ts'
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

    async function fetchLibrary() {
      const getLibraryResponse = await getData('/Contents/GetLibrary', {
        Identifier: 'Discussions',
        Language: 'Chinese',
      })

      if (getLibraryResponse.Status !== 200 || !getLibraryResponse.Data) {
        showApiError(getLibraryResponse, fetchLibrary)
        // A login-required result is an expected gate (this region needs an account for the
        // library), handled by the login prompt; it is not an API failure to log.
        if (isLoginRequired(getLibraryResponse)) return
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
      loading.value = false
      blocks.value = getLibraryResponse.Data.Blocks
    }

    onMounted(() => {
      fetchLibrary()
    })

    onActivated(() => {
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
      <div id="blackhole">
        <Header>
          <h1>{t('blackhole.title')}</h1>
        </Header>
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
