import { defineComponent, onBeforeUnmount, onMounted, ref, type PropType } from 'vue'
import { getData } from '@services/api/getData.ts'
import { copyText, getUserUrl, getPath } from '@services/utils'
import storageManager from '@services/storage/index.ts'
import { useI18n } from 'vue-i18n'
import { showMessage } from '@popup/naiveui'
import Emitter from '@services/eventEmitter.ts'
import { isLoggedIn, isLoginRequired } from '@services/session.ts'
import { describeApiError } from '@i18n/apiErrorText.ts'
import styles from './userProfileDialog.module.css'

interface Props {
  userid: string
  close: () => void
}

const LONG_PRESS_MS = 450

export default defineComponent({
  name: 'UserProfileDialog',
  props: {
    userid: { type: String, required: true },
    close: { type: Function as PropType<Props['close']>, required: true },
  },
  setup(props) {
    const { t } = useI18n()
    const name = ref(t('ui.messages.loading'))
    const snt = ref(t('ui.messages.loading'))
    const avatar = ref(getPath('/@base/assets/user/default-avatar.png'))
    const followingCount = ref(0)
    const followerCount = ref(0)
    const postCount = ref(0)
    const starCount = ref(0)
    const fragmentCount = ref(0)
    const isFollowing = ref(false)
    let userId = ''
    let namePressTimer: number | null = null
    let didLongPress = false
    let isUnmounted = false

    async function copyTextWithMessage(text: string, type: 'id' | 'internalLink') {
      const ok = await copyText(text)
      if (isUnmounted) return

      if (ok && type === 'id') {
        showMessage('info', t('ui.messages.copyIDSuccess'))
      } else if (ok && type === 'internalLink') {
        showMessage('info', t('ui.messages.copyInternalLinkSuccess'))
      } else {
        showMessage('error', t('ui.messages.copyFailed'))
      }
    }

    function copyUserID() {
      if (didLongPress) {
        didLongPress = false
        return
      }
      void copyTextWithMessage(userId, 'id')
    }

    function copyUserInternalLink() {
      void copyTextWithMessage(`<user=${userId}>${name.value}</user>`, 'internalLink')
    }

    function onNamePressStart() {
      didLongPress = false
      if (namePressTimer !== null) window.clearTimeout(namePressTimer)
      namePressTimer = window.setTimeout(() => {
        namePressTimer = null
        didLongPress = true
        copyUserInternalLink()
      }, LONG_PRESS_MS)
    }

    function onNamePressEnd() {
      if (namePressTimer !== null) {
        window.clearTimeout(namePressTimer)
        namePressTimer = null
      }
    }

    function jumpToUser(id: string) {
      props.close()
      window.open(`${getPath('/@root')}/u/${id}`, '_self')
    }

    async function loadUser() {
      const re = await getData('/Users/GetUser', { ID: props.userid }, { skipUserCache: true })
      if (isUnmounted || !re.Data || !re.Data.User) return

      const data = re.Data.User
      name.value = data.Nickname
      snt.value = data.Signature
      avatar.value = getUserUrl(data)
      if (re.Data.Statistic) {
        followingCount.value = re.Data.Statistic.FollowingCount
        followerCount.value = re.Data.Statistic.FollowerCount
        postCount.value = re.Data.Statistic.ExperimentCount
        starCount.value = re.Data.Statistic.StarCount
      }
      userId = re.Data.User.ID
      if (re.Data.Relation === 1 || re.Data.Relation === 3) {
        isFollowing.value = true
      }
      fragmentCount.value = data.Fragment

      const cacheResult = storageManager.getObj('userIDAndAvatarIDMap')
      const cache = cacheResult.status === 'success' && cacheResult.value ? cacheResult.value : {}
      cache[data.ID] = [data.Avatar, Date.now()]
      storageManager.setObj('userIDAndAvatarIDMap', cache, 72 * 60 * 60 * 1000)
      window.$Logger.logPageView({
        pageLink: `/User/${userId}/Profile/`,
        timeStamp: Date.now(),
      })
    }

    /** Returns whether an account session is stored; otherwise opens the login dialog. */
    function requireLogin(): boolean {
      if (isLoggedIn()) return true
      Emitter.emit('loginRequired')
      return false
    }

    async function followUser() {
      if (!requireLogin()) return
      const re = await getData('/Users/Follow', {
        TargetID: userId,
        Action: 1,
      })
      window.$Logger.logEvent({
        category: 'Social',
        action: 'Follow',
        label: userId,
        timestamp: Date.now(),
      })
      if (isUnmounted) return

      if (re.Status === 200) {
        showMessage('success', t('ui.messages.followSuccess'))
        isFollowing.value = true
      } else if (isLoginRequired(re)) {
        Emitter.emit('loginRequired')
      } else if (re.Status === 400 && (re.Data as unknown) === 'TargetID') {
        showMessage('error', t('userCard.cantFollowYourself'))
      } else {
        showMessage('error', describeApiError(re).message)
      }
    }

    async function unfollowUser() {
      if (!requireLogin()) return
      const re = await getData('/Users/Follow', {
        TargetID: userId,
        Action: 0,
      })
      window.$Logger.logEvent({
        category: 'Social',
        action: 'Unfollow',
        label: userId,
        timestamp: Date.now(),
      })
      if (isUnmounted) return

      if (re.Status === 200) {
        showMessage('success', t('ui.messages.unfollowSuccess'))
        isFollowing.value = false
      } else if (isLoginRequired(re)) {
        Emitter.emit('loginRequired')
      } else {
        showMessage('error', describeApiError(re).message)
      }
    }

    onMounted(loadUser)
    onBeforeUnmount(() => {
      isUnmounted = true
      if (namePressTimer !== null) {
        window.clearTimeout(namePressTimer)
        namePressTimer = null
      }
    })

    return () => (
      <div class={styles.container} style={{ zIndex: 100 }} onClick={props.close}>
        <div class={styles.user} onClick={(event) => event.stopPropagation()}>
          <div class={styles['user-info']}>
            <img
              src={avatar.value}
              alt="User Avatar"
              class={styles.avatar}
              onClick={() => jumpToUser(props.userid)}
            />
            <p
              class={styles.username}
              onClick={copyUserID}
              onTouchstart={onNamePressStart}
              onTouchend={onNamePressEnd}
              onTouchcancel={onNamePressEnd}
              onMousedown={onNamePressStart}
              onMouseup={onNamePressEnd}
              onMouseleave={onNamePressEnd}
            >
              {name.value}
            </p>
            <p class={styles.snt}>{snt.value || t('user.noSignature')}</p>
          </div>
          <div class={styles.stats}>
            <div class={styles['stat-item']}>
              <span>{t('userCard.following') + followingCount.value}</span>
            </div>
            <div class={styles['stat-item']}>
              <span>{t('userCard.follower') + followerCount.value}</span>
            </div>
          </div>
          <div class={styles.data}>
            <div class={styles.num}>
              <div>{postCount.value}</div>
              <div>{starCount.value}</div>
              <div>{fragmentCount.value}</div>
            </div>
            <div class={styles.num}>
              <img
                src={getPath('/@base/assets/user/Image-Experiments.png')}
                style={{ filter: 'brightness(0.9)', height: '25px' }}
              />
              <img
                src={getPath('/@base/assets/user/Image-Stars.png')}
                style={{ filter: 'brightness(0.9)', height: '25px' }}
              />
              <img
                src={getPath('/@base/assets/user/Image-Prestige.png')}
                style={{ filter: 'brightness(0.9)', height: '25px' }}
              />
            </div>
          </div>
          {isFollowing.value ? (
            <button class={styles['unfollow-button']} onClick={unfollowUser}>
              {t('userCard.unFollow')}
            </button>
          ) : (
            <button class={styles['follow-button']} onClick={followUser}>
              {t('userCard.follow')}
            </button>
          )}
        </div>
      </div>
    )
  },
})
