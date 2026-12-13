import { defineComponent, onActivated, onMounted, onUnmounted, ref, type Ref } from 'vue'
import { NGi, NGrid } from 'naive-ui'
import router from '../router'
import { checkLogin, getPath, getUserUrl } from '@services/utils'
import sm from '@storage/index.ts'
import { useI18n } from 'vue-i18n'
import Emitter from '@services/eventEmitter'
import { useResponsive } from '../layout/useResponsive.ts'
import { login } from '@api/getData'
import Header from '../components/utils/Header.tsx'
import Footer from '../components/utils/Footer'
import Block from '../components/blocks/Block.tsx'
import TopicBlock from '../components/blocks/TopicBlock.tsx'
import { showApiError, showLoginModel } from '@popup/index'
import { getSession, isLoggedIn } from '@services/session.ts'
import type {
  ListBlock,
  ResultOf,
  TopicBlock as TopicBlockType,
  Users,
  UserInfo,
} from '@services/../pl-serve-type-main/type/main'
import '../layout/loading.css'
import '../layout/startPage.css'
import styles from './Home.module.css'

type HomeUser = {
  coins: number
  gems: number
  level: number
  username: string
  avatarUrl: string
  ID: string
}

type HomeRenderProps = {
  isLoading: Ref<boolean>
  blocks: Ref<Array<ListBlock | TopicBlockType>>
  user: Ref<HomeUser>
  blockItemsPerRow: Ref<number>
  maxProjectsPerBlock: Ref<number>
  t: ReturnType<typeof useI18n>['t']
  showModalFn: () => void
  createExperiment: () => void
}

function isTopicBlock(block: ListBlock | TopicBlockType): block is TopicBlockType {
  return block.$type === 'Quantum.Models.Contents.TopicBlock, Quantum Models'
}

function getBlockKey(block: ListBlock | TopicBlockType) {
  return isTopicBlock(block) ? block.Subject : block.Header
}

function mapUser(userInfo: UserInfo): HomeUser {
  return {
    coins: userInfo.Gold,
    gems: userInfo.Diamond,
    level: userInfo.Level,
    username: userInfo.Nickname,
    avatarUrl: getUserUrl(userInfo),
    ID: userInfo.ID,
  }
}

async function initializeHome(
  user: Ref<HomeUser>,
  loadPageData: (response: ResultOf<Users['Authenticate']>) => void,
) {
  // Validate the stored session before trusting the cached profile.
  async function processAuthInfo() {
    const session = getSession()
    if (!session) return
    // login() keeps a valid session and drops a rejected one together with its profile.
    await login(session.token, session.authCode, true)
    const userInfo = sm.getObj('userInfo').value
    if (isLoggedIn() && userInfo) user.value = mapUser(userInfo)
  }

  async function processHomepageProjects() {
    const response = await login(null, null)
    if (response.Status === 200) loadPageData(response)
    else showApiError(response, processHomepageProjects)
    return response
  }

  await Promise.allSettled([processAuthInfo(), processHomepageProjects()])
}

function guestUser(t: ReturnType<typeof useI18n>['t']): HomeUser {
  return {
    coins: 0,
    gems: 0,
    level: 0,
    username: t('user.clickToLogin'),
    avatarUrl: getPath('/@base/assets/user/default-avatar.png'),
    ID: '',
  }
}

function renderHome({
  isLoading,
  blocks,
  user,
  blockItemsPerRow,
  maxProjectsPerBlock,
  t,
  showModalFn,
  createExperiment,
}: HomeRenderProps) {
  return (
    <>
      <div id="home">
        <Header>
          <div class={['user', styles.user]} onClick={showModalFn}>
            <img
              class={['avatar', styles.avatar]}
              src={user.value.avatarUrl || getPath('/@base/assets/user/default-avatar.png')}
              alt="Avatar"
            />
            <div class={['user-info', styles['user-info']]}>
              <div class={['username', styles.username]}>{user.value.username}</div>
              <div class={['level', styles.level]}>
                {t('user.level')} {user.value.level}
              </div>
            </div>
            <div class={['resources', styles.resources]}>
              <div class={['resource', styles.resource]}>
                <img
                  class={['icon', styles.icon]}
                  src={getPath('/@base/assets/icons/coins.png')}
                  alt="Coins"
                />
                <span>{user.value.coins}</span>
              </div>
              <div class={['resource', styles.resource]}>
                <img
                  class={['icon', 'gems', styles.icon, styles.gems]}
                  src={getPath('/@base/assets/icons/gems.png')}
                  alt="Gems"
                />
                <span>{user.value.gems}</span>
              </div>
            </div>
          </div>
          <button class={styles.createExperiment} type="button" onClick={createExperiment}>
            {t('circuitLab.newExperiment')}
          </button>
        </Header>
        <main>
          <div
            v-show={isLoading.value}
            class="loading"
            style={{
              backgroundImage: `url(${getPath('/@base/assets/messages/Message-Default.png')})`,
            }}
          />
          <div v-show={!isLoading.value} class="block-container">
            <NGrid xGap={12} yGap={12} cols={blockItemsPerRow.value}>
              {blocks.value
                .filter((block) => block.Summaries.length > 0)
                .map((block) => (
                  <NGi key={getBlockKey(block)}>
                    <div class={['block', styles.block]}>
                      {isTopicBlock(block) ? (
                        <TopicBlock block={block} />
                      ) : (
                        <Block block={block} maxProjectsPerBlock={maxProjectsPerBlock.value} />
                      )}
                    </div>
                  </NGi>
                ))}
            </NGrid>
          </div>
        </main>
      </div>
      <Footer />
    </>
  )
}

export default defineComponent({
  name: 'Home',
  setup() {
    const isLoading = ref(true)
    const blocks = ref<Array<ListBlock | TopicBlockType>>([])
    const { t } = useI18n()

    // The cached profile is shown only while a stored session can still back it.
    const cachedUser = sm.getObj('userInfo').value
    const user = ref<HomeUser>(
      isLoggedIn() && cachedUser && cachedUser.Avatar >= 1 ? mapUser(cachedUser) : guestUser(t),
    )

    const { blockItemsPerRow, maxProjectsPerBlock } = useResponsive()

    onMounted(async () => {
      await initializeHome(user, loadPageData)
      isLoading.value = false
    })

    onActivated(() => {
      window.$Logger.logPageView({
        pageLink: '/',
        timeStamp: Date.now(),
      })
    })

    function handleUserLogin(response: ResultOf<Users['Authenticate']>) {
      const userInfo = response.Data?.User
      if (!userInfo) return
      user.value = mapUser(userInfo)
    }

    function handleActivityReward(userInfo: UserInfo) {
      user.value = mapUser(userInfo)
    }

    Emitter.on('userLogin', handleUserLogin)
    Emitter.on('activityRewardReceived', handleActivityReward)

    // A session the server rejects is cleared while the page is open.
    function handleUserLogout() {
      user.value = guestUser(t)
    }
    Emitter.on('userLogout', handleUserLogout)

    onUnmounted(() => {
      Emitter.off('userLogin', handleUserLogin)
      Emitter.off('activityRewardReceived', handleActivityReward)
      Emitter.off('userLogout', handleUserLogout)
    })

    // Anonymous authentication returns home blocks in the same response envelope as user login.
    function loadPageData(response: ResultOf<Users['Authenticate']>) {
      if (!response.Data) return
      isLoading.value = false
      if (response.Data.ContentTags) {
        Emitter.emit('updateTagConfig', response.Data.ContentTags)
      }
      blocks.value = [...(response.Data.Library?.Blocks ?? [])]
      const userData = response.Data.User

      // Anonymous responses may include a placeholder user with a null nickname.
      if (userData?.Nickname != null) {
        user.value = {
          ...mapUser(userData),
          username: userData.Nickname || t('user.clickToLogin'),
        }
      }

      window.$Logger.logPageView({
        pageLink: '/Account/Login/',
        timeStamp: Date.now(),
      })
    }

    function showModalFn() {
      if (checkLogin(false)) {
        router.push(`/u/${user.value.ID}`)
        window.$Logger.logPageView({
          pageLink: '/Profile/',
          timeStamp: Date.now(),
        })
      } else {
        showLoginModel()
      }
    }

    return () =>
      renderHome({
        isLoading,
        blocks,
        user,
        blockItemsPerRow,
        maxProjectsPerBlock,
        t,
        showModalFn,
        createExperiment: () => router.push({ name: 'CircuitLab' }),
      })
  },
})
