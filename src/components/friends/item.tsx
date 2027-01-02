import { computed, defineComponent, onMounted, type PropType } from 'vue'
import type { Statistic, UserInfo } from '@services/../pl-serve-type-main/type/main'
import showUserCard from '@popup/userProfileDialog.ts'
import { useUserRelation } from '@services/userRelation'
import { getPath, getUserUrl } from '@services/utils'
import { useI18n } from 'vue-i18n'
import styles from './item.module.css'

const statusIcons = ['None', 'Following', 'Followed', 'Friend']

export default defineComponent({
  name: 'UserItem',
  props: {
    user: { type: Object as PropType<UserInfo>, required: true },
    relation: Number,
    statistic: Object as PropType<Statistic>,
  },
  setup(props) {
    const { t } = useI18n()
    const { relation, pending, label, toggle, load } = useUserRelation(
      props.user.ID,
      props.relation,
    )
    const iconPath = computed(() =>
      getPath(`/@base/assets/user/Status-${statusIcons[relation.value ?? 0] ?? 'None'}.png`),
    )
    const avatarUrl = computed(() => getUserUrl(props.user))

    onMounted(() => {
      if (relation.value == null) void load()
    })

    function openCard() {
      showUserCard(props.user.ID, {
        nickname: props.user.Nickname,
        signature: props.user.Signature,
        avatarUrl: avatarUrl.value,
        fragment: props.user.Fragment,
        statistic: props.statistic,
        relation: relation.value,
      })
    }

    return () => (
      <div class={styles.container}>
        <div class={styles['user-item']}>
          <button type="button" class={styles.details} onClick={openCard}>
            <img class={styles.avatar} src={avatarUrl.value} alt="" />
            <span class={styles.info}>
              <span class={styles.username}>{props.user.Nickname}</span>
              <span class={styles.signature}>{props.user.Signature || t('user.noSignature')}</span>
            </span>
          </button>
          <button
            type="button"
            class={styles.icon}
            aria-label={`${label.value} ${props.user.Nickname}`}
            title={label.value}
            aria-busy={pending.value}
            disabled={pending.value || relation.value == null}
            onClick={toggle}
          >
            <img src={iconPath.value} alt="" />
          </button>
        </div>
      </div>
    )
  },
})
