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
  },
  setup(props) {
    const { t } = useI18n()
    const iconPath = ref(getPath('/@base/assets/user/Status-None.png'))
    const avatarUrl = computed(() => getUserUrl(props.user))

    async function getIconPath() {
      const re = await getData('/Users/GetUser', { ID: props.user.ID })
      if (!re.Data) return '/@base/assets/user/Status-None.png'
      return getIcon(Number(re.Data.Relation))
    }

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
      const path = await getIconPath()
      iconPath.value = getPath(path)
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
