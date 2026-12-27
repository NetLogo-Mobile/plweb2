import { computed, defineComponent, type PropType } from 'vue'
import { useRouter } from 'vue-router'
import type { TopicBlock as TopicBlockType } from '@services/../pl-serve-type-main/type/main'
import Works from '../projects/brief.tsx'
import { getCoverUrl, getPath, EncodeAPITargetLink } from '@services/utils.ts'
import styles from './TopicBlock.module.css'

export default defineComponent({
  name: 'TopicBlock',
  props: {
    block: { type: Object as PropType<TopicBlockType>, required: true },
    activityProc: { type: Function as PropType<(event: MouseEvent) => void>, default: () => {} },
  },
  setup(props) {
    const router = useRouter()
    const defaultCoverUrl = getPath('/@base/assets/messages/Experiment-Default.png')
    const hasActivity = computed(() => Boolean(props.block.AuxiliaryText?.trim()))

    function handleContainerClick() {
      router.push(`/l/${EncodeAPITargetLink(props.block.TargetLink)}`)
    }

    return () => (
      <div class={styles.root}>
        <div
          class={[styles.container, !hasActivity.value && styles['container-without-activity']]}
          style={{
            backgroundImage: props.block.Summaries[0]
              ? `url(${getCoverUrl(props.block.Summaries[0])}), url(${defaultCoverUrl})`
              : `url(${defaultCoverUrl})`,
          }}
          onClick={handleContainerClick}
        >
          <h2 class={styles.title}>{props.block.Subject}</h2>
          <div class={styles.box} onClick={(event) => event.stopPropagation()}>
            {props.block.Summaries.map((item) => (
              <Works key={item.ID} data={item} />
            ))}
          </div>
        </div>
        {hasActivity.value && (
          <div
            class={styles.activity}
            style={{ backgroundImage: `url(${getPath('/@base/assets/support.png')})` }}
            onClick={props.activityProc}
          >
            <h1 class={styles['activity-text']}>{props.block.AuxiliaryText}</h1>
          </div>
        )}
      </div>
    )
  },
})
