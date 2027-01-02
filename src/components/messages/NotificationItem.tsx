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
import { NEllipsis } from 'naive-ui'
import parse from '@services/pltxt2htm/advancedParser'
import showUserCard from '@popup/userProfileDialog.ts'
import { getPath, getUserUrl } from '@services/utils'
import type { Message } from '@services/../pl-serve-type-main/type/main'
import NotificationIcon from './NotificationIcon'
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
  showComment: () => void,
) {
  const richTextDirective = resolveDirective('richText')!

  return (
    <div class={[styles.container, 'notification_container']}>
      <div
        class={[styles.avatarWrapper, 'img']}
        onClick={withModifiers(() => {
          if (notification.Users[0]) {
            showUserCard(notification.Users[0], {
              nickname: notification.UserNames?.[0],
              avatarUrl: notification.msg_type === 1 ? undefined : getPath(avatarUrl),
            })
          }
        }, ['stop'])}
      >
        <img class={styles.avatar} src={getPath(avatarUrl)} />
      </div>
      <div class={[styles.notification, 'notification']}>
        {withDirectives(<div class={[styles.title, 'notification_title']} />, [
          [richTextDirective, () => parse(notification.msg_title)],
        ])}
        <div class={[styles.message, 'notification_message']} onClick={showComment}>
          <NotificationIcon
            class={[styles.icon, 'notification_icon']}
            category={notification.msg_type}
          />
          <div class={[styles.text, 'notification_text']}>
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

    // Comment notifications link to the conversation without a comment anchor.
    function showComment() {
      if (props.notification.msg_type === 3) window.open(getCommentUrl(props.notification), '_self')
    }

    return () => renderNotification(props.notification, avatarUrl.value, showComment)
  },
})
