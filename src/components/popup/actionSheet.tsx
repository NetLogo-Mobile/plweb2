import { defineComponent, type PropType } from 'vue'
import styles from './actionSheet.module.css'

interface ActionSheetOption {
  label: string
  color?: string
}

interface Props {
  options: ActionSheetOption[]
  close: () => void
  onSelect: (idx: number) => void
}

export default defineComponent({
  name: 'ActionSheet',
  props: {
    options: { type: Array as PropType<ActionSheetOption[]>, required: true },
    variant: String,
    close: { type: Function as PropType<Props['close']>, required: true },
    onSelect: { type: Function as PropType<Props['onSelect']>, required: true },
  },
  setup(props) {
    function select(idx: number) {
      try {
        props.onSelect(idx)
      } finally {
        props.close()
      }
    }

    function onKeydown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        props.close()
        return
      }

      if (event.key !== 'Tab') return
      const sheet = event.currentTarget as HTMLElement
      const buttons = sheet.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')
      const firstButton = buttons.item(0)
      const lastButton = buttons.item(buttons.length - 1)

      if (event.shiftKey && document.activeElement === firstButton) {
        event.preventDefault()
        lastButton?.focus()
      } else if (!event.shiftKey && document.activeElement === lastButton) {
        event.preventDefault()
        firstButton?.focus()
      }
    }

    function onFocusout(event: FocusEvent) {
      const sheet = event.currentTarget as HTMLElement
      const nextTarget = event.relatedTarget as Node | null
      if (nextTarget && sheet.contains(nextTarget)) return

      const firstButton = sheet.querySelector<HTMLButtonElement>('button:not(:disabled)')
      const focusTarget = firstButton ?? sheet
      focusTarget.focus()
    }

    return () => (
      <div
        class={[styles['action-sheet-mask'], props.variant === 'picker' && styles.picker]}
        tabindex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={props.options.map(({ label }) => label).join(', ')}
        onClick={props.close}
        onKeydown={onKeydown}
        onFocusout={onFocusout}
      >
        <div class={styles['action-sheet-panel']} onClick={(event) => event.stopPropagation()}>
          {props.options.map((item, idx) => (
            <button
              key={idx}
              type="button"
              class={styles['action-sheet-option']}
              style={{ color: item.color }}
              onClick={() => select(idx)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    )
  },
})
