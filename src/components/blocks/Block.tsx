import { computed, defineComponent, type PropType } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import type { Block as BlockType, TopicBlock } from '@services/../pl-serve-type-main/type/main'
import { useResponsive } from '../../layout/useResponsive'
import Detailed from '../projects/detailed.tsx'
import { EncodeAPITargetLink } from '@services/utils.ts'
import styles from './Block.module.css'

export default defineComponent({
  name: 'Block',
  props: {
    block: { type: Object as PropType<BlockType | TopicBlock>, required: true },
    maxProjectsPerBlock: Number,
  },
  setup(props) {
    const { t } = useI18n()
    const { maxProjectsPerBlock: maxDefault } = useResponsive()
    const displayCount = computed(() => props.maxProjectsPerBlock ?? maxDefault.value)

    return () => (
      <div class={styles.outer}>
        <div class={styles.head}>
          {/* The title should be processed automatically by the server for i18n. */}
          <div class={styles.title}>{props.block.Header}</div>
          <RouterLink class={styles.more} to={`/l/${EncodeAPITargetLink(props.block.TargetLink)}`}>
            <div>{t('worklist.more')}</div>
          </RouterLink>
        </div>
        <div class={styles.projects}>
          {props.block.Summaries.slice(0, displayCount.value).map((item, index) => (
            <Detailed key={index} data={item} />
          ))}
        </div>
      </div>
    )
  },
})
