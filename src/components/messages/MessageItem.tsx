import {
  defineComponent,
  onMounted,
  ref,
  watch,
  withModifiers,
  type PropType,
} from 'vue'
import parse from '@services/pltxt2htm/advancedParser'
import showUserCard from '@popup/userProfileDialog.ts'
import { getAvatarUrl } from '@services/getUserCurentAvatarByID'
import storageManager from '@storage/index.ts'
import { formatDate, getPath, getAnonymousAvatarByNickname } from '@services/utils'
import type { CommentResult } from '@services/../pl-serve-type-main/type/main'
import { useI18n } from 'vue-i18n'
import styles from './MessageItem.module.css'

export default defineComponent({
  name: 'MessageItem',
  props: {
    message: { type: Object as PropType<CommentResult>, required: true },
  },
  emits: {
    msgClick: (_message: CommentResult) => true,
    deleteMsg: (_message: CommentResult) => true,
  },
  setup(props, { emit }) {
    const { t } = useI18n()
    const currentUserId = storageManager.getObj('userInfo')?.value?.ID || ''
    const defaultAvatarUrl = getPath('/@base/assets/user/default-avatar.png')
    const avatarUrl = ref(defaultAvatarUrl)
    const avatarLoaded = ref(false)
    let avatarRequest = 0

    function normalizeCommentContent(content: string): string {
      // U+FFFC and the legacy [OBJ] marker represent unsupported embedded objects.
      // Removing them prevents the parser from producing red replacement boxes.
      return content.replace(/\uFFFC|\[OBJ\]/gu, ' ')
    }

    const renderedContent = ref('')
    const contentLoading = ref(true)
    let contentRequest = 0

    const setCurrentAvatar = async () => {
      const request = ++avatarRequest
      avatarLoaded.value = false
      const isAnonymous = props.message.Flags?.includes('Anonymous')
      let nextAvatar = defaultAvatarUrl

      // Use profile avatars only for identified, non-anonymous authors.
      if (!isAnonymous && props.message.UserID !== '') {
        nextAvatar = (await getAvatarUrl(props.message.UserID)) || defaultAvatarUrl
      } else if (/^\d{4}$/.test(props.message.Nickname)) {
        nextAvatar = getAnonymousAvatarByNickname(props.message.Nickname)
      }

      if (request !== avatarRequest) return
      avatarUrl.value = nextAvatar
    }

    function handleAvatarError() {
      // Keep the neutral fallback hidden until its own load event completes.
      if (!avatarUrl.value.includes('default-avatar.png')) {
        avatarUrl.value = defaultAvatarUrl
        avatarLoaded.value = false
        return
      }
      avatarLoaded.value = true
    }

    function escapePlainText(value: string): string {
      return value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;')
    }

    async function renderCommentContent() {
      const request = ++contentRequest
      const source = normalizeCommentContent(props.message.Content)
      contentLoading.value = true
      renderedContent.value = ''
      try {
        const html = await parse(source, {
          visitorId: currentUserId,
          authorId: props.message.UserID,
        })
        if (request === contentRequest) renderedContent.value = html
      } catch (error) {
        console.warn('Failed to render comment content', error)
        if (request === contentRequest) renderedContent.value = escapePlainText(source)
      } finally {
        if (request === contentRequest) contentLoading.value = false
      }
    }

    onMounted(() => {
      void setCurrentAvatar()
      void renderCommentContent()
    })
    watch(
      () => [props.message.UserID, props.message.Nickname, props.message.Flags],
      () => void setCurrentAvatar(),
    )
    watch(
      () => props.message.Content,
      () => void renderCommentContent(),
    )

    function handleReply() {
      emit('msgClick', props.message)
    }

    // The parent owns the list and handles deletion and rollback.
    function deleteMsg() {
      emit('deleteMsg', props.message)
    }

    return () => (
      <div class={styles.container} onClick={handleReply}>
        <div class="img">
          <img
            class={[styles.avatar, avatarLoaded.value && styles.loaded]}
            src={avatarUrl.value}
            onLoad={() => {
              avatarLoaded.value = true
            }}
            onError={handleAvatarError}
            onClick={withModifiers(() => showUserCard(props.message.UserID), ['stop'])}
          />
        </div>
        <div class={[styles.notification, 'notification']}>
          <div class={[styles.title, 'notification_title']}>
            <div class="name">{props.message.Nickname}</div>
            <div class={[styles.timeLabel, 'time']}>
              {formatDate(props.message.ID, true)}
            </div>
            {currentUserId === props.message.UserID && (
              <div
                class={[styles.deleteAction, 'delete']}
                onClick={withModifiers(deleteMsg, ['stop'])}
              >
                {t('messagesI18n.delete')}
              </div>
            )}
          </div>
          <div class={[styles.message, 'notification_message']}>
            <div class={[styles.text, 'notification_text']}>
              {contentLoading.value ? (
                <span class={styles.loading}>{t('ui.messages.loading')}</span>
              ) : (
                <div innerHTML={renderedContent.value} />
              )}
            </div>
          </div>
        </div>
      </div>
    )
  },
})
