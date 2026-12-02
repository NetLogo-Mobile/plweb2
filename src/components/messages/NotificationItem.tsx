import {
  computed,
  defineComponent,
  onMounted,
  ref,
  resolveDirective,
  watch,
  withDirectives,
  withModifiers,
  type PropType,
} from 'vue'
import { NEllipsis } from 'naive-ui'
import parse from '@services/pltxt2htm/advancedParser'
import showUserCard from '@popup/userProfileDialog.ts'
import { getPath, getUserUrl } from '@services/utils'
import type { Message } from '@services/../pl-serve-type-main/type/main'
import styles from './NotificationItem.module.css'

interface NotificationItemMessage extends Message {
  msg_title: string
  msg: string
  msg_type: number
}

function getCommentCategory(notification: NotificationItemMessage) {
  if (notification.Fields?.Discussion) return 'Discussion'
  if (notification.Fields?.Experiment) return 'Experiment'
  return 'User'
}

function getCommentTargetID(notification: NotificationItemMessage) {
  return (
    notification.Fields?.ExperimentID ||
    notification.Fields?.DiscussionID ||
    notification.Fields?.UserID
  )
}

function getCommentName(notification: NotificationItemMessage) {
  return (
    notification.Fields?.Discussion || notification.Fields?.Experiment || notification.Fields.User
  )
}

function getCommentUrl(notification: NotificationItemMessage) {
  return `${getPath('/@root')}/c/${getCommentCategory(notification)}/${getCommentTargetID(notification)}/${getCommentName(notification)}`
}

function renderNotification(
  notification: NotificationItemMessage,
  avatarUrl: string,
  messageIconUrl: string,
  showComment: () => void,
) {
  const richTextDirective = resolveDirective('richText')!

  return (
    <div class={[styles['notification-item__container'], 'notification_container']}>
      <div
        class={[styles['notification-item__avatar-wrapper'], 'img']}
        onClick={withModifiers(() => {
          if (notification.Users[0]) showUserCard(notification.Users[0])
        }, ['stop'])}
      >
        <img class={styles['notification-item__avatar']} src={getPath(avatarUrl)} />
      </div>
      <div class={[styles['notification-item__notification'], 'notification']}>
        {withDirectives(
          <div class={[styles['notification-item__title'], 'notification_title']} />,
          [[richTextDirective, () => parse(notification.msg_title)]],
        )}
        <div
          class={[styles['notification-item__message'], 'notification_message']}
          onClick={showComment}
        >
          <div class={[styles['notification-item__icon'], 'notification_icon']}>
            <img class={styles['notification-item__icon']} src={getPath(messageIconUrl)} />
          </div>
          <div class={[styles['notification-item__text'], 'notification_text']}>
            {withDirectives(<NEllipsis expandTrigger="click" lineClamp={2} tooltip={false} />, [
              [richTextDirective, () => parse(notification.msg)],
            ])}
          </div>
        </div>
      </div>
    </div>
  )
}

export default defineComponent({
  name: 'NotificationItem',
  props: {
    notification: { type: Object as PropType<NotificationItemMessage>, required: true },
  },
  setup(props) {
    const avatarUrl = ref('/@base/assets/user/default-avatar.png')

    const fetchAvatar = async () => {
      avatarUrl.value =
        props.notification.msg_type === 1
          ? '/@base/assets/messages/Message-Unread.png'
          : await getUserUrl({
              ID: props.notification.Users[0] ?? '',
              Avatar: props.notification.UserAvatar,
            })
    }

    onMounted(fetchAvatar)
    watch(() => props.notification.Users[0], fetchAvatar)

    const messageIconUrl = computed(() => {
      switch (props.notification.msg_type) {
        case 1:
          return '/@base/assets/icons/notifications_system.png'
        case 3:
          return '/@base/assets/icons/notifications_comments.png'
        case 2:
          return '/@base/assets/icons/notifications_followers.png'
        case 4:
          return '/@base/assets/icons/notifications_projects.png'
        case 5:
          return '/@base/assets/icons/notifications_admin.png'
        default:
          return ''
      }
    })

    // Navigate to the conversation context; later this may jump directly to the sentence index.
    function showComment() {
      if (props.notification.msg_type === 3) window.open(getCommentUrl(props.notification), '_self')
    }

    return () =>
      renderNotification(props.notification, avatarUrl.value, messageIconUrl.value, showComment)
  },
})
