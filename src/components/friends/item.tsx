import { computed, defineComponent, onMounted, ref, type PropType } from 'vue'
import type { User } from '@services/../pl-serve-type-main/type/main'
import showUserCard from '@popup/userProfileDialog.ts'
import { getData } from '@services/api/getData'
import { getPath, getUserUrl } from '@services/utils'
import { useI18n } from 'vue-i18n'
import styles from './item.module.css'

export default defineComponent({
  name: 'UserItem',
  props: {
    user: { type: Object as PropType<User>, required: true },
    relation: Number,
  },
  setup(props) {
    const { t } = useI18n()
    const fallbackRelation = ref(0)
    const iconPath = computed(() => getPath(getIcon(props.relation ?? fallbackRelation.value)))
    const avatarUrl = computed(() => getUserUrl(props.user))

    function getIcon(relation: number) {
      switch (relation) {
        case 1:
          return '/@base/assets/user/Status-Following.png'
        case 2:
          return '/@base/assets/user/Status-Followed.png'
        case 3:
          return '/@base/assets/user/Status-Friend.png'
        default:
          return '/@base/assets/user/Status-None.png'
      }
    }

    onMounted(async () => {
      if (props.relation != null) return
      const result = await getData('/Users/GetUser', { ID: props.user.ID }).catch(() => null)
      fallbackRelation.value = Number(result?.Data?.Relation ?? 0)
    })

    return () => (
      <div class={styles.container}>
        <div class={styles['user-item']} onClick={() => showUserCard(props.user.ID)}>
          <img class={styles.avatar} src={avatarUrl.value} />
          <div class={styles.info}>
            <div class={styles.username}>{props.user.Nickname}</div>
            <div class={styles.signature}>{props.user.Signature || t('user.noSignature')}</div>
          </div>
          <div class={styles.icon}>
            <img src={iconPath.value} />
          </div>
        </div>
      </div>
    )
  },
})
