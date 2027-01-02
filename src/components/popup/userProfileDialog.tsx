import { computed, defineComponent, onBeforeUnmount, onMounted, ref, type PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import { copyText, getUserUrl, getPath } from '@services/utils'
import { setAvatarCache } from '@services/getUserCurentAvatarByID'
import { useUserRelation } from '@services/userRelation'
import { getSession } from '@services/session.ts'
import Emitter from '@services/eventEmitter.ts'
import { showMessage } from '@popup/naiveui'
import type { UserProfilePreview } from '@popup/userProfileDialog'
import styles from './userProfileDialog.module.css'

const LONG_PRESS_MS = 450

function useNameCopy(userId: string, name: () => string) {
  const { t } = useI18n()
  let namePressTimer: number | null = null
  let didLongPress = false
  let isUnmounted = false

  async function copyTextWithMessage(text: string, type: 'id' | 'internalLink') {
    const ok = await copyText(text)
    if (isUnmounted) return
    if (!ok) showMessage('error', t('ui.messages.copyFailed'))
    else if (type === 'id') showMessage('info', t('ui.messages.copyIDSuccess'))
    else showMessage('info', t('ui.messages.copyInternalLinkSuccess'))
  }

  function copyUserID() {
    if (didLongPress) {
      didLongPress = false
      return
    }
    void copyTextWithMessage(userId, 'id')
  }

  function onNamePressStart() {
    didLongPress = false
    onNamePressEnd()
    namePressTimer = window.setTimeout(() => {
      namePressTimer = null
      didLongPress = true
      void copyTextWithMessage(`<user=${userId}>${name()}</user>`, 'internalLink')
    }, LONG_PRESS_MS)
  }

  function onNamePressEnd() {
    if (namePressTimer !== null) window.clearTimeout(namePressTimer)
    namePressTimer = null
  }

  onBeforeUnmount(() => {
    isUnmounted = true
    onNamePressEnd()
  })
  return { copyUserID, onNamePressStart, onNamePressEnd }
}

export default defineComponent({
  name: 'UserProfileDialog',
  props: {
    userid: { type: String, required: true },
    preview: Object as PropType<UserProfilePreview>,
    close: { type: Function as PropType<() => void>, required: true },
  },
  setup(props) {
    const { t } = useI18n()
    const { userid, preview } = props
    const token = getSession()?.token
    const { profile, load, relation, following, pending, toggle, label } = useUserRelation(userid)
    const user = computed(() => profile.value?.User)
    const name = computed(() => user.value?.Nickname || preview?.nickname || userid)
    const avatar = computed(() =>
      user.value?.Avatar != null
        ? getUserUrl(user.value)
        : preview?.avatarUrl || getPath('/@base/assets/user/default-avatar.png'),
    )
    const signature = computed(() => {
      const value = user.value?.Signature === undefined ? preview?.signature : user.value.Signature
      return value === undefined ? '—' : value || t('user.noSignature')
    })
    const stats = computed(() => ({ ...preview?.statistic, ...profile.value?.Statistic }))
    const { copyUserID, onNamePressStart, onNamePressEnd } = useNameCopy(userid, () => name.value)
    const loading = ref(false)

    function jumpToUser() {
      props.close()
      window.open(`${getPath('/@root')}/u/${userid}`, '_self')
    }

    let closed = false
    function checkSession() {
      if (getSession()?.token !== token) props.close()
    }

    async function refresh() {
      loading.value = true
      const result = await load()
      if (closed || getSession()?.token !== token) return
      loading.value = false
      if (result === 'login') return Emitter.emit('loginRequired')
      if (user.value?.Avatar != null) setAvatarCache(userid, user.value.Avatar)
    }

    onMounted(() => {
      window.$Logger.logPageView({ pageLink: `/User/${userid}/Profile/`, timeStamp: Date.now() })
      void refresh()
      Emitter.on('userLogin', props.close)
      Emitter.on('userLogout', props.close)
      window.addEventListener('storage', checkSession)
      window.addEventListener('focus', checkSession)
    })
    onBeforeUnmount(() => {
      closed = true
      Emitter.off('userLogin', props.close)
      Emitter.off('userLogout', props.close)
      window.removeEventListener('storage', checkSession)
      window.removeEventListener('focus', checkSession)
    })

    return () => (
      <div class={styles.container} style={{ zIndex: 100 }} onClick={props.close}>
        <div
          class={styles.user}
          role="dialog"
          aria-label={name.value}
          onClick={(event) => event.stopPropagation()}
        >
          <div class={styles['user-info']}>
            <img src={avatar.value} alt="User Avatar" class={styles.avatar} onClick={jumpToUser} />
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
            {name.value !== userid && (
              <button
                type="button"
                class={styles.id}
                title={t('profile.copyID')}
                onClick={copyUserID}
              >
                {userid}
              </button>
            )}
            <p class={styles.snt}>{signature.value}</p>
          </div>
          <div class={styles.stats}>
            <div class={styles['stat-item']}>
              <span>
                {t('userCard.following')}
                {stats.value.FollowingCount ?? '—'}
              </span>
            </div>
            <div class={styles['stat-item']}>
              <span>
                {t('userCard.follower')}
                {stats.value.FollowerCount ?? '—'}
              </span>
            </div>
          </div>
          <div class={styles.data}>
            <div class={styles.num}>
              <div>{stats.value.ExperimentCount ?? '—'}</div>
              <div>{stats.value.StarCount ?? '—'}</div>
              <div>{user.value?.Fragment ?? preview?.fragment ?? '—'}</div>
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
          <button
            type="button"
            class={styles[following.value ? 'unfollow-button' : 'follow-button']}
            disabled={pending.value || (relation.value == null && loading.value)}
            onClick={relation.value == null ? refresh : toggle}
          >
            {relation.value != null
              ? label.value
              : loading.value
                ? t('ui.messages.loading')
                : t('errors.retry')}
          </button>
        </div>
      </div>
    )
  },
})
