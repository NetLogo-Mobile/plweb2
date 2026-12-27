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
import { useI18n } from 'vue-i18n'
import parse from '@services/pltxt2htm/advancedParser'
import showUserCard from '@popup/userProfileDialog.ts'
import { getPath, getUserUrl, parseTimestamp } from '@services/utils'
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
  formatTime: (timestamp: number) => string,
  datetime: string | undefined,
) {
  const richTextDirective = resolveDirective('richText')!

  return (
    <div class={[styles.container, 'notification_container']}>
      <div
        class={[styles.avatarWrapper, 'img']}
        onClick={withModifiers(() => {
          if (notification.Users[0]) showUserCard(notification.Users[0])
        }, ['stop'])}
      >
        <img class={styles.avatar} src={getPath(avatarUrl)} />
      </div>
      <div class={[styles.notification, 'notification']}>
        <div class={styles.titleRow}>
          {withDirectives(<div class={[styles.title, 'notification_title']} />, [
            [richTextDirective, () => parse(notification.msg_title)],
          ])}
          <time class={styles.time} datetime={datetime}>
            {formatTime(notification.Timestamp)}
          </time>
        </div>
        <div class={[styles.message, 'notification_message']} onClick={showComment}>
          <div class={[styles.icon, 'notification_icon']}>
            <img class={styles.icon} src={getPath(messageIconUrl)} />
          </div>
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
    const { d } = useI18n()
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

    // Comment notifications link to the conversation without a comment anchor.
    function showComment() {
      if (props.notification.msg_type === 3) window.open(getCommentUrl(props.notification), '_self')
    }

    // vue-i18n throws on an invalid Date, so format only usable timestamps.
    const formatTime = (timestamp: number) => {
      const date = parseTimestamp(timestamp)
      return date ? d(date, 'time') : ''
    }

    // `toISOString` throws for an invalid date, so only emit the attribute when the
    // timestamp is usable; a malformed message must not break the whole list.
    const notificationDatetime = computed(() => {
      const date = parseTimestamp(props.notification.Timestamp)
      return date ? date.toISOString() : undefined
    })

    return () =>
      renderNotification(
        props.notification,
        avatarUrl.value,
        messageIconUrl.value,
        showComment,
        formatTime,
        notificationDatetime.value,
      )
  },
})
