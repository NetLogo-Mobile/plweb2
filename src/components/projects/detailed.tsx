import { computed, defineComponent, resolveDirective, withDirectives, type PropType } from 'vue'
import { useRouter } from 'vue-router'
import type { Summary } from '@services/../pl-serve-type-main/type/main'
import parse from '@services/pltxt2htm/commonParser'
import { getCoverUrl, getPath } from '@services/utils'
import Tag from '../utils/Tag.tsx'
import styles from './detailed.module.css'

export default defineComponent({
  name: 'Detailed',
  props: {
    data: { type: Object as PropType<Summary>, required: true },
  },
  setup(props) {
    const router = useRouter()
    const imgUrl = computed(() =>
      props.data.Image != -1
        ? getCoverUrl(props.data)
        : getPath('/@base/assets/messages/Experiment-Default.png'),
    )

    function goToExperimentSummary() {
      router.push({
        name: 'ExperimentSummary',
        params: {
          category: props.data.Category || 'Experiment',
          id: props.data.ID,
        },
      })
    }

    return () => {
      const richText = resolveDirective('richText')!
      const title = withDirectives(<p class={styles.title}></p>, [
        [richText, () => parse(props.data.Subject || '')],
      ])

      return (
        <div class={styles.root} onClick={goToExperimentSummary}>
          <div class={styles.card}>
            <img src={imgUrl.value} class={styles.icon} />
            <div class={styles.text}>
              {title}
              <p class={styles.subtitle}>{props.data.User.Nickname}</p>
              <div class={styles.subtitle}>
                {props.data.Tags.map((tag, index) => (
                  <Tag key={index} category={props.data.Category || 'Experiment'} tag={tag} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )
    }
  },
})
