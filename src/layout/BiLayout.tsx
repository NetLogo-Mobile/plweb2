import { defineComponent } from 'vue'
import styles from './BiLayout.module.css'

// BiLayout用于Profile和ExperimentSummaries页面的适配，宽屏左右分布，长屏上下分布。
// Profile and ExperimentSummaries use two columns on wide screens and stacked blocks on tall screens.
export default defineComponent({
  name: 'BiLayout',
  setup(_props, { slots }) {
    return () => (
      <div class={styles['basic-layout']}>
        <div class={styles['layout-left']}>{slots.left?.()}</div>
        <div class={styles['layout-right']}>{slots.right?.()}</div>
      </div>
    )
  },
})
