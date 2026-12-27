import { defineComponent, onBeforeUnmount, onMounted, ref, type PropType } from 'vue'
import { getData } from '@services/api/getData.ts'
import { copyText, EncodeAPITargetLink, getUserUrl, getPath } from '@services/utils'
import storageManager from '@services/storage/index.ts'
import { useI18n } from 'vue-i18n'
import { showMessage } from '@popup/naiveui'
import Emitter from '@services/eventEmitter.ts'
import { isLoggedIn, isLoginRequired } from '@services/session.ts'
import { describeApiError } from '@i18n/apiErrorText.ts'
import router from '../../router'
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
    const userId = ref('')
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
      void copyTextWithMessage(userId.value, 'id')
    }

    function copyUserInternalLink() {
      void copyTextWithMessage(`<user=${userId.value}>${name.value}</user>`, 'internalLink')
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

    function onKeydown(event: KeyboardEvent) {
      if (event.isComposing || event.defaultPrevented) return
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        props.close()
        return
      }
      if (event.key !== 'Tab') return
      const panel = event.currentTarget as HTMLElement
      const buttons = panel.querySelectorAll<HTMLButtonElement>('button:enabled')
      const first = buttons.item(0)
      const last = buttons.item(buttons.length - 1)
      if (event.shiftKey && (event.target === first || event.target === panel)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && event.target === last) {
        event.preventDefault()
        first.focus()
      }
    }

    function openProfile() {
      props.close()
      void router.push({ name: 'profile', params: { id: props.userid } })
    }

    function openExperiments() {
      const config = EncodeAPITargetLink(`experiments://UserID/${userId.value}`)
      props.close()
      void router.push({ name: 'list', params: { config } })
    }

    function promptLogin() {
      props.close()
      Emitter.emit('loginRequired')
    }

    async function loadUser() {
      const re = await getData('/Users/GetUser', { ID: props.userid }, { skipUserCache: true })
      if (isUnmounted) return
      if (isLoginRequired(re)) return promptLogin()
      if (!re.Data?.User) return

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
      userId.value = data.ID
      if (re.Data.Relation === 1 || re.Data.Relation === 3) {
        isFollowing.value = true
      }
      fragmentCount.value = data.Fragment

      const cacheResult = storageManager.getObj('userIDAndAvatarIDMap')
      const cache = cacheResult.status === 'success' && cacheResult.value ? cacheResult.value : {}
      cache[data.ID] = [data.Avatar, Date.now()]
      storageManager.setObj('userIDAndAvatarIDMap', cache, 72 * 60 * 60 * 1000)
      window.$Logger.logPageView({
        pageLink: `/User/${data.ID}/Profile/`,
        timeStamp: Date.now(),
      })
    }

    async function toggleFollow() {
      if (!isLoggedIn()) return promptLogin()
      const follow = !isFollowing.value
      const re = await getData('/Users/Follow', {
        TargetID: userId.value,
        Action: follow ? 1 : 0,
      })
      window.$Logger.logEvent({
        category: 'Social',
        action: follow ? 'Follow' : 'Unfollow',
        label: userId.value,
        timestamp: Date.now(),
      })
      if (isUnmounted) return

      if (re.Status === 200) {
        showMessage(
          'success',
          t(follow ? 'ui.messages.followSuccess' : 'ui.messages.unfollowSuccess'),
        )
        isFollowing.value = follow
      } else if (isLoginRequired(re)) {
        promptLogin()
      } else if (follow && re.Status === 400 && (re.Data as unknown) === 'TargetID') {
        showMessage('error', t('userCard.cantFollowYourself'))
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
      <div class={styles.container} onClick={props.close}>
        <div
          class={styles.user}
          role="dialog"
          aria-modal="true"
          aria-label={name.value}
          tabindex={-1}
          onKeydown={onKeydown}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            class={styles.close}
            aria-label={t('ui.close')}
            onClick={props.close}
          >
            ×
          </button>
          <div class={styles['user-info']}>
            <button
              type="button"
              class={styles.avatar}
              title={t('userCard.viewProfile')}
              onClick={openProfile}
            >
              <img src={avatar.value} alt={name.value} />
            </button>
            <button
              type="button"
              class={styles.username}
              title={t('profile.copyID')}
              disabled={!userId.value}
              onClick={copyUserID}
              onTouchstart={onNamePressStart}
              onTouchend={onNamePressEnd}
              onTouchcancel={onNamePressEnd}
              onMousedown={onNamePressStart}
              onMouseup={onNamePressEnd}
              onMouseleave={onNamePressEnd}
            >
              {name.value}
            </button>
            <p class={styles.snt}>{snt.value || t('user.noSignature')}</p>
            <button type="button" class={styles.link} onClick={openProfile}>
              {t('userCard.viewProfile')}
            </button>
          </div>
          <div class={styles.stats}>
            <div>
              <span>{t('userCard.following')}</span> <strong>{followingCount.value}</strong>
            </div>
            <div>
              <span>{t('userCard.follower')}</span> <strong>{followerCount.value}</strong>
            </div>
          </div>
          <dl class={styles.data}>
            <div>
              <dt>
                <button
                  type="button"
                  class={styles.link}
                  disabled={!userId.value}
                  onClick={openExperiments}
                >
                  {t('worklist.categoryExperiment')}
                </button>
              </dt>
              <dd>{postCount.value}</dd>
            </div>
            <div>
              <dt>{t('userCard.stars')}</dt>
              <dd>{starCount.value}</dd>
            </div>
            <div>
              <dt>{t('userCard.fragments')}</dt>
              <dd>{fragmentCount.value}</dd>
            </div>
          </dl>
          <button
            type="button"
            class={isFollowing.value ? styles['unfollow-button'] : styles['follow-button']}
            disabled={!userId.value}
            onClick={toggleFollow}
          >
            {isFollowing.value ? t('userCard.unFollow') : t('userCard.follow')}
          </button>
        </div>
      </div>
    )
  },
})
