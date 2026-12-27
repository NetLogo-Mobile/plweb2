import { computed, defineComponent, resolveDirective, withDirectives, type PropType } from 'vue'
import { RouterLink } from 'vue-router'
import type { Summary } from '@services/../pl-serve-type-main/type/main'
import parse from '@services/pltxt2htm/commonParser'
import { formatDate, getCoverUrl } from '@services/utils.ts'
import styles from './brief.module.css'

declare global {
  interface Window {
    formtDate: typeof formatDate
  }
}

export default defineComponent({
  name: 'Brief',
  props: {
    data: { type: Object as PropType<Summary>, required: true },
  },
  setup(props) {
    window.formtDate = formatDate

    const imgUrl = getCoverUrl(props.data)
    const formattedDate = computed(() => formatDate(props.data.ID))

    return () => {
      const richTextDirective = resolveDirective('richText')!
      const title = withDirectives(<p class={styles.title}></p>, [
        [richTextDirective, () => parse(props.data.Subject || '')],
      ])

      return (
        <RouterLink
          to={{
            name: 'ExperimentSummary',
            params: { category: props.data.Category || 'Experiment', id: props.data.ID },
          }}
          class={styles.link}
        >
          <div class={styles.card}>
            <img src={imgUrl} class={styles.icon} />
            <div class={styles.text}>
              {title}
              <p class={styles.subtitle}>
                <span class={styles.nickname}>{props.data.User.Nickname}</span>
                <span class={styles.separator} aria-hidden="true">
                  -
                </span>
                <span class={styles.date}>{formattedDate.value}</span>
              </p>
            </div>
          </div>
        </RouterLink>
      )
    }
  },
})
