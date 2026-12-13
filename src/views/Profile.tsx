import {
  computed,
  defineComponent,
  onActivated,
  onDeactivated,
  onMounted,
  onUnmounted,
  ref,
} from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { NTabs, NTabPane, NInput } from 'naive-ui'
import { useI18n } from 'vue-i18n'
import { getData } from '@services/api/getData.ts'
import { showApiError } from '@popup/index.ts'
import { isLoggedIn, isLoginRequired } from '@services/session.ts'
import Emitter from '@services/eventEmitter.ts'
import { removeToken } from '@services/utils.ts'
import storageManager from '@services/storage'
import postComment from '@services/postComment.ts'
import { copyText, getCoverUrl, getUserUrl, getPath } from '@services/utils.ts'
import showActionSheet from '@popup/actionSheet.ts'
import {
  changeAvatar,
  AVATAR_FILE_SIZE_EXCEEDED,
  AVATAR_FILE_TYPE_INVALID,
} from '@services/changeAvatar.ts'
import { showBlockingLoading, showDialog, showMessage } from '@popup/naiveui'
import type {
  CommentResult,
  Statistic,
  Summary,
  UserInfo,
} from '@services/../pl-serve-type-main/type/main'
import Tag from '../components/utils/TagLarger.tsx'
import MessageList from '../components/messages/MessageList.tsx'
import Block from '../components/blocks/Block.tsx'
import UserList from '../components/friends/list'
import { useResponsive } from '../layout/useResponsive'
import BiLayout from '../layout/BiLayout.tsx'
import '../layout/BiLayout.css'
import styles from './Profile.module.css'

type ProfileUserData = {
  User: UserInfo
  Statistic: Pick<
    Statistic,
    'CommentCount' | 'ExperimentCount' | 'FollowerCount' | 'FollowingCount'
  > & {
    Cover: Pick<Statistic['Cover'], 'ID' | 'Category' | 'Subject' | 'Image'>
  }
}

const initialUserData: ProfileUserData = {
  User: {
    ID: '',
    Nickname: 'Loading...',
    Signature: '',
    Verification: 'Banned',
    Avatar: 322,
    AvatarRegion: 0,
    Decoration: 0,
    Gold: 0,
    Diamond: 0,
    Fragment: 0,
    Level: 0,
    Experience: 0,
    Prestige: 0,
    Subscription: 0,
    SubscriptionUntil: '',
    IsBinded: true,
    Regions: [1],
    Socials: {},
  },
  Statistic: {
    Cover: {
      ID: '',
      Category: '',
      Subject: '',
      Image: 1,
    },
    CommentCount: 0,
    ExperimentCount: 0,
    FollowerCount: 0,
    FollowingCount: 0,
  },
}

export default defineComponent({
  name: 'Profile',
  // eslint-disable-next-line max-lines-per-function
  setup() {
    const { t } = useI18n()
    const { friendItemsPerRow } = useResponsive()
    const route = useRoute()
    const router = useRouter()
    const initialRoutePath = route.fullPath
    const routeUserId = route.params.id
    const initialUserId = Array.isArray(routeUserId) ? routeUserId[0] || '' : routeUserId || ''
    const profileUserId = computed(() => initialUserId)
    const isActive = ref(true)

    function isCurrentProfile() {
      return isActive.value && route.fullPath === initialRoutePath
    }
    const comment = ref('')
    const isLoading = ref(false)
    const upDate = ref(1)
    const replyID = ref('')
    // App keys cached page instances by full route, keeping this flag scoped to one profile.
    const isOwnProfile = ref(false)
    const avatarChanging = ref(false)
    const selectedTab = ref('Intro')
    const defaultCoverUrl = getPath('/@base/assets/messages/Experiment-Default.png')
    const coverUrl = ref(defaultCoverUrl)
    const userData = ref<ProfileUserData>(initialUserData)
    const expData = ref<Record<string, Summary[]>>({})
    const expEntries = computed<[string, Summary[]][]>(() => Object.entries(expData.value))
    const userAvatarUrl = computed(() => getUserUrl(userData.value.User))
    let awaitingLogin = false
    let fetchingProfile = false

    function onAvatarError(event: Event) {
      const img = event.target
      if (img instanceof HTMLImageElement && !img.src.includes('default-avatar')) {
        img.src = getPath('/@base/assets/user/default-avatar.png')
      }
    }

    function onAvatarClick() {
      if (isOwnProfile.value) copyUser()
    }

    // eslint-disable-next-line complexity
    async function fetchProfile() {
      const userId = profileUserId.value
      if (!userId || fetchingProfile || !isCurrentProfile()) return
      fetchingProfile = true
      try {
        const expRes = await getData('/Contents/GetProfile', { ID: userId })
        if (!isCurrentProfile()) {
          awaitingLogin = true
          return
        }
        if (expRes.Status !== 200) {
          showApiError(expRes, fetchProfile)
          if (isLoginRequired(expRes)) {
            awaitingLogin = true
            userData.value = {
              ...userData.value,
              User: { ...userData.value.User, Nickname: '' },
            }
            return
          }
          const _req = removeToken({ ID: userId })
          const _res = removeToken(expRes)
          window.$ErrorLogger.captureApiError(
            'POST',
            '/Contents/GetProfile',
            expRes.Status,
            _res,
            _req,
          )
          console.error(`/Contents/GetProfile returned ${expRes.Status}`, _res)
          return
        }
        if (!expRes.Data) return

        expData.value = expRes.Data.Experiments
        if (!isCurrentProfile()) {
          awaitingLogin = true
          return
        }
        const userRes = await getData('/Users/GetUser', { ID: userId })
        if (!isCurrentProfile()) {
          awaitingLogin = true
          return
        }
        if (userRes.Status !== 200) {
          if (isLoginRequired(userRes)) {
            showApiError(userRes, fetchProfile)
            awaitingLogin = true
            userData.value = {
              ...userData.value,
              User: { ...userData.value.User, Nickname: '' },
            }
          }
          return
        }
        if (!userRes.Data?.User || !userRes.Data.Statistic) return
        awaitingLogin = false

        const { User, Statistic: statistic } = userRes.Data
        userData.value = {
          User,
          Statistic: {
            Cover: statistic.Cover,
            CommentCount: statistic.CommentCount,
            ExperimentCount: statistic.ExperimentCount,
            FollowerCount: statistic.FollowerCount,
            FollowingCount: statistic.FollowingCount,
          },
        }

        const currentUser = storageManager.getObj('userInfo').value
        if (currentUser && currentUser.ID === userId) isOwnProfile.value = true

        coverUrl.value = statistic.Cover ? getCoverUrl(statistic.Cover) : getUserUrl(User)
        window.$Logger.logPageView({
          pageLink: `/User/${initialUserId}/`,
          timeStamp: Date.now(),
        })
      } finally {
        fetchingProfile = false
      }
    }

    function handleUserLogin() {
      if (!awaitingLogin || !isCurrentProfile() || !isLoggedIn()) return
      void fetchProfile()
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

    onMounted(() => {
      void fetchProfile()
    })

    function handleMsgClick(item: CommentResult) {
      replyID.value = item.UserID
      comment.value = `${t('ui.messages.replyToUser')}@${item.Nickname}: `
    }

    async function handleEnter() {
      const userId = profileUserId.value
      if (!userId) return
      await postComment(comment, isLoading, 'User', userId, replyID, upDate)
    }

    function goBack() {
      window.history.back()
    }

    function goToSettings() {
      void router.push('/s')
    }

    function openBasicInfo() {
      showDialog('info', {
        title: t('profile.basicInfo'),
        content: () => (
          <div>
            <div>{userData.value.User.Nickname}</div>
            <div>{userData.value.User.Signature || t('user.noSignature')}</div>
            <div>ID: {userData.value.User.ID}</div>
          </div>
        ),
        positiveText: t('ui.ok'),
      })
    }

    function getLink(name: string) {
      switch (name) {
        case 'Latest-Experiments':
          return `experiments://UserID/${initialUserId}`
        case 'Featured-Experiments':
          return `experiments://UserID/${initialUserId}/Tags/精选`
        case 'Latest-Discussions':
          return `discussions://UserID/${initialUserId}`
        case 'Featured-Discussions':
          return `discussions://UserID/${initialUserId}/Tags/精选`
        case 'Popular-Discussions':
          return `discussions://UserID/${initialUserId}/Sort/2`
        case 'Popular-Experiments':
          return `experiments://UserID/${initialUserId}/Sort/2`
        default:
          return `discussions://user${initialUserId}`
      }
    }

    async function copy(text: string) {
      const ok = await copyText(text)
      if (ok) {
        showMessage('info', t('ui.messages.copySuccess'), { duration: 1000 })
      } else {
        showMessage('error', t('ui.messages.copyFailed'), { duration: 2000 })
      }
    }

    function copyUser() {
      const list: { label: string }[] = [
        { label: t('profile.copyID') },
        { label: t('profile.copyInternalLink') },
        { label: t('profile.copyExternalLink') },
      ]
      if (isOwnProfile.value) list.push({ label: t('profile.changeAvatar') })

      showActionSheet(list, (idx) => {
        if (idx === 0) {
          void copy(userData.value.User.ID)
        } else if (idx === 1) {
          void copy(`<user=${userData.value.User.ID}>${userData.value.User.Nickname}</user>`)
        } else if (idx === 2) {
          void copy(
            `<external=${window.location.href}>${userData.value.User.Nickname}[web]</external>`,
          )
        } else if (idx === 3) {
          pickAvatar()
        }
      })
    }

    function pickAvatar() {
      if (avatarChanging.value) return
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = 'image/jpeg, image/png, image/webp'
      avatarChanging.value = true

      const resetIfDismissed = () => {
        window.removeEventListener('focus', resetIfDismissed)
        if (!input.files?.length) avatarChanging.value = false
      }
      window.addEventListener('focus', resetIfDismissed)
      input.onchange = async (event: Event) => {
        const target = event.target
        const file = target instanceof HTMLInputElement ? target.files?.[0] : undefined
        if (!file) return

        const loading = showBlockingLoading(t('ui.messages.loading'), { duration: 30000 })
        try {
          const updatedUser = await changeAvatar(file)
          userData.value.User = { ...userData.value.User, ...updatedUser }
          coverUrl.value = userData.value.Statistic.Cover
            ? getCoverUrl(userData.value.Statistic.Cover)
            : getUserUrl(userData.value.User)
          showMessage('success', t('ui.messages.avatarUploadSuccess'), { duration: 2000 })
        } catch (error) {
          const message = error instanceof Error ? error.message : ''
          if (message === AVATAR_FILE_TYPE_INVALID) {
            showMessage('error', t('ui.messages.avatarFileTypeInvalid'), { duration: 3000 })
          } else if (message === AVATAR_FILE_SIZE_EXCEEDED) {
            showMessage('error', t('ui.messages.avatarFileSizeExceeded'), { duration: 3000 })
          } else {
            showMessage('error', t('ui.messages.avatarUploadFailed'), { duration: 2000 })
          }
          if (!message.startsWith('Avatar.File.')) console.error('Change avatar failed', error)
        } finally {
          loading.destroy()
          avatarChanging.value = false
        }
      }
      input.click()
    }

    function renderSettingsButton(className: 'settingsBtnHeader' | 'settingsBtnPortrait') {
      return (
        <button
          class={[
            styles.settingsBtn,
            'settings-btn',
            styles[className],
            className === 'settingsBtnHeader' ? 'settings-btn-header' : 'settings-btn-portrait',
          ]}
          title={t('settings.settings')}
          onClick={goToSettings}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="2.5" fill="white" />
            <path
              d="M12 2C11.7348 2 11.4804 2.1054 11.2929 2.2929C11.1054 2.4804 11 2.7348 11 3V4C11 4.2652 10.8946 4.5196 10.7071 4.7071C10.5196 4.8948 10.2652 5 10 5H9.5C9.2348 5 8.9804 4.8948 8.7929 4.7071C8.6054 4.5196 8.5 4.2652 8.5 4V3C8.5 2.7348 8.3946 2.4804 8.2071 2.2929C8.0196 2.1054 7.7652 2 7.5 2C6.5 2 5.5 2.5 5.5 3.5C5.5 4 5.8 4.5 6 5C4 6 2 8 2 10.5C2 14.09 5.13 17 9 17C9.45 17 9.87 16.96 10.29 16.88C10.4725 16.9533 10.6725 17 10.88 17H13.12C13.3275 17 13.5275 16.9533 13.71 16.88C14.13 16.96 14.55 17 15 17C18.87 17 22 14.09 22 10.5C22 8 20 6 18 5C18.2 4.5 18.5 4 18.5 3.5C18.5 2.5 17.5 2 16.5 2C16.2348 2 15.9804 2.1054 15.7929 2.2929C15.6054 2.4804 15.5 2.7348 15.5 3V4C15.5 4.2652 15.3946 4.5196 15.2071 4.7071C15.0196 4.8948 14.7652 5 14.5 5H14C13.7348 5 13.4804 4.8948 13.2929 4.7071C13.1054 4.5196 13 4 13 4V3C13 2.7348 12.8946 2.4804 12.7071 2.2929C12.5196 2.1054 12.2652 2 12 2Z"
              fill="white"
            />
          </svg>
        </button>
      )
    }

    function renderLeft() {
      return (
        <div
          class={[styles.cover, 'cover', styles.profileDiv]}
          style={{
            backgroundImage: `url(${coverUrl.value}), url(${defaultCoverUrl})`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div class={[styles.coverHeader, 'cover-header', styles.profileDiv]}>
            <img
              src={getPath('/@base/assets/library/Navigation-Return.png')}
              style={{ width: '2.7em' }}
              class="return"
              onClick={goBack}
            />
            {isOwnProfile.value && renderSettingsButton('settingsBtnHeader')}
          </div>
          <div class={[styles.userInfo, 'userInfo', styles.profileDiv]}>
            <div class={[styles.userNameRow, 'user-name-row', styles.profileDiv]}>
              <img
                class={[
                  styles.userAvatar,
                  'user-avatar',
                  isOwnProfile.value && styles.userAvatarEditable,
                  isOwnProfile.value && 'user-avatar-editable',
                ]}
                src={userAvatarUrl.value}
                alt={userData.value.User.Nickname}
                title={isOwnProfile.value ? t('profile.changeAvatar') : ''}
                referrerpolicy="no-referrer"
                onError={onAvatarError}
                onClick={onAvatarClick}
              />
              <div
                class={styles.profileDiv}
                style={{ color: 'white', fontSize: '2em', textAlign: 'left', flex: 1 }}
                onClick={copyUser}
              >
                {userData.value.User.Nickname}
              </div>
              {isOwnProfile.value && renderSettingsButton('settingsBtnPortrait')}
            </div>
            <Tag
              category="User"
              tag={
                userData.value.User.Verification
                  ? `C-${userData.value.User.Verification}`
                  : 'C-user'
              }
              style={{ color: 'aquamarine', fontWeight: 'bold' }}
            />
            <Tag
              category="User"
              tag={t('profile.fans', { count: userData.value.Statistic.FollowerCount })}
            />
            <Tag
              category="User"
              tag={t('profile.follows', { count: userData.value.Statistic.FollowingCount })}
            />
            {isOwnProfile.value && (
              <div class={styles.profileActions}>
                <button type="button" onClick={openBasicInfo}>
                  {t('profile.basicInfo')}
                </button>
                <button type="button" onClick={goToSettings}>
                  {t('profile.securityCenter')}
                </button>
              </div>
            )}
          </div>
          {userData.value.Statistic?.Cover && (
            <div class={[styles.coverProject, 'coverProject', 'coverBottom', styles.profileDiv]}>
              <RouterLink
                to={`/experimentSummary/${userData.value.Statistic.Cover.Category}/${userData.value.Statistic.Cover.ID}`}
                style={{
                  color: 'white',
                  textAlign: 'left',
                  textDecoration: 'none',
                  zIndex: 30,
                  position: 'relative',
                }}
              >
                <p style={{ margin: 0, fontSize: 'smaller' }}>{t('profile.coverTip')}</p>
                <p style={{ margin: 0, fontSize: 'medium' }}>
                  {userData.value.Statistic.Cover.Subject}
                </p>
              </RouterLink>
            </div>
          )}
        </div>
      )
    }

    function renderRight() {
      return (
        <div class={[styles.container, 'container', styles.profileDiv]}>
          <NTabs
            value={selectedTab.value}
            justifyContent="space-evenly"
            type="line"
            onUpdate:value={(value) => (selectedTab.value = String(value))}
          >
            <NTabPane name="Intro" tab={t('profile.works')} {...{ animated: true }}>
              <div id="project-list" class={[styles.projects, 'projects', styles.profileDiv]}>
                {expEntries.value.map(([name, summaries]) => {
                  const block = {
                    Header: name,
                    Summaries: summaries,
                    TargetLink: getLink(name),
                    DefaultLink: '',
                    DefaultText: '',
                    FetchAmount: 0,
                    FetchConfiguration: null,
                    FetchSource: '',
                    Locations: null,
                    Permission: null,
                    Type: 0,
                  }
                  return (
                    <div key={name} class={styles.profileDiv}>
                      {summaries.length > 0 && <Block block={block} />}
                    </div>
                  )
                })}
              </div>
            </NTabPane>
            <NTabPane
              name="Comment"
              tab={t('profile.comments', { count: userData.value.Statistic.CommentCount })}
            >
              <div class={['right-bottom-container', styles.profileDiv]}>
                <div class={['message-wrapper', styles.profileDiv]}>
                  {profileUserId.value && (
                    <MessageList
                      ID={profileUserId.value}
                      Category="User"
                      upDate={upDate.value}
                      onMsgClick={handleMsgClick}
                    />
                  )}
                </div>
                <div class={['sendComment', styles.profileDiv]}>
                  <NInput
                    value={comment.value}
                    style={{ textAlign: 'left' }}
                    type="text"
                    placeholder={t('comments.placeholder')}
                    showCount
                    maxlength={300}
                    loading={isLoading.value}
                    disabled={isLoading.value}
                    onUpdate:value={(value) => (comment.value = value)}
                    onKeyup={(event: KeyboardEvent) => {
                      if (event.key === 'Enter') void handleEnter()
                    }}
                  />
                </div>
              </div>
            </NTabPane>
            <NTabPane name="Relations" tab={t('profile.relations')}>
              <NTabs type="segment" justifyContent="space-evenly">
                <NTabPane
                  name="following"
                  tab={t('friends.following')}
                  displayDirective="show:lazy"
                >
                  <UserList
                    userid={profileUserId.value}
                    type="1"
                    cols={friendItemsPerRow.value}
                    analyticsSource={`/User/${profileUserId.value}/Relations/1/`}
                  />
                </NTabPane>
                <NTabPane name="followers" tab={t('friends.follower')} displayDirective="show:lazy">
                  <UserList
                    userid={profileUserId.value}
                    type="0"
                    cols={friendItemsPerRow.value}
                    analyticsSource={`/User/${profileUserId.value}/Relations/0/`}
                  />
                </NTabPane>
              </NTabs>
            </NTabPane>
          </NTabs>
        </div>
      )
    }

    return () => <BiLayout v-slots={{ left: renderLeft, right: renderRight }} />
  },
})
