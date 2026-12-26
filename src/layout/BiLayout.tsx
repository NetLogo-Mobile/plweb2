import { defineComponent } from 'vue'
import styles from './BiLayout.module.css'

/** Displays profile and experiment details side by side in landscape and stacked in portrait. */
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
