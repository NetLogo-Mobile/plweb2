import { computed, defineComponent, type PropType } from 'vue'
import type { Summary } from '@services/../pl-serve-type-main/type/main'
import router from '../../router'
import { getCoverUrl, getUserUrl, getAnonymousAvatarByNickname, formatDate } from '@services/utils'
import { useResponsive } from '../../layout/useResponsive'
import styles from './item.module.css'

export default defineComponent({
  name: 'ProjectItem',
  props: {
    item: { type: Object as PropType<Summary>, required: true },
    showName: Boolean,
  },
  setup(props) {
    const { projectsHeight, fontSizeS } = useResponsive()
    const imgUrl = computed(() => getCoverUrl(props.item))
    const avatarUrl = computed(() =>
      /^\d{4}$/.test(props.item.User.Nickname)
        ? getAnonymousAvatarByNickname(props.item.User.Nickname)
        : getUserUrl(props.item.User),
    )

    const handleClick = () => {
      router.push(`/p/${props.item.Category}/${props.item.ID}`)
    }

    return () => (
      <div class={styles['work-box']} onClick={handleClick}>
        <div class={styles.cover} style={{ height: projectsHeight.value }}>
          <img src={imgUrl.value} alt="" />
          <div class={styles.time}>{formatDate(props.item.ID, false, 'date')}</div>
        </div>
        <div class={styles.info}>
          <div class={styles.title}>{props.item.Subject}</div>
          {props.showName && (
            <div class={styles.user}>
              <div
                class={styles.avartar}
                style={{
                  height: `${Number(fontSizeS.value.slice(0, 2)) * 3 - 20}px`,
                  minWidth: `${Number(fontSizeS.value.slice(0, 2)) * 3 - 20}px`,
                }}
              >
                <img src={avatarUrl.value} alt="item.User.Nickname" />
              </div>
              <div class={styles.name} style={{ fontSize: fontSizeS.value }}>
                {props.item.User.Nickname}
              </div>
            </div>
          )}
        </div>
      </div>
    )
  },
})
