import {
  defineComponent,
  onMounted,
  ref,
  resolveDirective,
  watch,
  withDirectives,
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
    const avatarUrl = ref(getPath('/@base/assets/user/default-avatar.png'))

    const setCurrentAvatar = async () => {
      const isAnonymous = props.message.Flags?.includes('Anonymous')

      // Use profile avatars only for identified, non-anonymous authors.
      if (!isAnonymous && props.message.UserID !== '') {
        avatarUrl.value = await getAvatarUrl(props.message.UserID)
      } else if (/^\d{4}$/.test(props.message.Nickname)) {
        avatarUrl.value = getAnonymousAvatarByNickname(props.message.Nickname)
      } else {
        avatarUrl.value = getPath('/@base/assets/user/default-avatar.png')
      }
    }

    onMounted(setCurrentAvatar)
    watch(
      () => [props.message.UserID, props.message.Nickname, props.message.Flags],
      setCurrentAvatar,
    )

    function openAuthor() {
      const { UserID, Nickname, Flags } = props.message
      if (!Flags?.includes('Anonymous')) {
        showUserCard(UserID, { nickname: Nickname, avatarUrl: avatarUrl.value })
      }
    }

    function handleReply() {
      emit('msgClick', props.message)
    }

    // The parent owns the list and handles deletion and rollback.
    function deleteMsg() {
      emit('deleteMsg', props.message)
    }

    return () => {
      const richTextDirective = resolveDirective('richText')

      return (
        <div class={styles.container} onClick={handleReply}>
          <div class="img">
            <img
              class={styles.avatar}
              src={avatarUrl.value}
              onClick={withModifiers(openAuthor, ['stop'])}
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
              {withDirectives(<div class={[styles.text, 'notification_text']} />, [
                [
                  richTextDirective!,
                  () =>
                    // Native inline objects have no payload here. Keep the surrounding words apart.
                    parse(props.message.Content?.replace(/\uFFFC+/g, ' '), {
                      visitorId: currentUserId,
                      authorId: props.message.UserID,
                    }),
                ],
              ])}
            </div>
          </div>
        </div>
      )
    }
  },
})
