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

      if (!isAnonymous && props.message.UserID !== '') {
        // 有些地方是匿名的，所以userID为空，不设置心得头像就会沿用默认头像
        // Some places are anonymous, so if userID is empty, the default avatar will be used.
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

    function handleReply() {
      emit('msgClick', props.message)
    }

    // 删除消息需要将n事件上报到父组件，因为其具有数据所有权
    //The delete message needs to report the  event to the parent component, because it has ownership of the data.
    function deleteMsg() {
      emit('deleteMsg', props.message)
    }

    return () => {
      const richTextDirective = resolveDirective('richText')

      return (
        <div class={styles['message-item__container']} onClick={handleReply}>
          <div class="img">
            <img
              class={styles['message-item__avatar']}
              src={avatarUrl.value}
              onClick={withModifiers(() => showUserCard(props.message.UserID), ['stop'])}
            />
          </div>
          <div class={[styles['message-item__notification'], 'notification']}>
            <div class={[styles['message-item__title'], 'notification_title']}>
              <div class="name">{props.message.Nickname}</div>
              <div class={[styles['message-item__time'], 'time']}>
                {formatDate(props.message.ID, true)}
              </div>
              {currentUserId === props.message.UserID && (
                <div
                  class={[styles['message-item__delete'], 'delete']}
                  onClick={withModifiers(deleteMsg, ['stop'])}
                >
                  {t('messagesI18n.delete')}
                </div>
              )}
            </div>
            <div class={[styles['message-item__message'], 'notification_message']}>
              {withDirectives(<div class={[styles['message-item__text'], 'notification_text']} />, [
                [
                  richTextDirective!,
                  () =>
                    parse(props.message.Content, {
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
