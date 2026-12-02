import { computed, defineComponent, nextTick, ref, withKeys } from 'vue'
import { NButton, NInput } from 'naive-ui'
import { useResponsive } from '../../layout/useResponsive'
import styles from './CommentComposer.module.css'

export default defineComponent({
  name: 'CommentComposer',
  props: {
    modelValue: { type: String, required: true },
    placeholder: { type: String, required: true },
    maxlength: { type: Number, default: 300 },
    loading: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  emits: {
    'update:modelValue': (_value: string) => true,
    submit: () => true,
  },
  setup(props, { emit }) {
    const inputRef = ref<{ $el?: HTMLElement } | null>(null)
    const { isCompact, isUltraCompact } = useResponsive()
    const isSubmitDisabled = computed(() => props.disabled || props.loading)

    function handleSubmit() {
      if (isSubmitDisabled.value) return
      emit('submit')
    }

    function handleKeydown(event: KeyboardEvent) {
      if (event.isComposing) return
      event.preventDefault()
      handleSubmit()
    }

    async function handleFocus() {
      await nextTick()
      setTimeout(() => {
        inputRef.value?.$el?.scrollIntoView({
          block: 'nearest',
          inline: 'nearest',
          behavior: 'smooth',
        })
      }, 180)
    }

    return () => (
      <div
        class={[styles['comment-composer'], isCompact.value && styles['comment-composer--compact']]}
      >
        <div class={styles['comment-composer__surface']}>
          <NInput
            ref={inputRef}
            class={styles['comment-composer__input']}
            value={props.modelValue}
            type="text"
            clearable
            showCount={!isUltraCompact.value}
            maxlength={props.maxlength}
            loading={props.loading}
            disabled={props.loading}
            placeholder={props.placeholder}
            onUpdate:value={(value) => emit('update:modelValue', value)}
            onFocus={handleFocus}
            onKeydown={withKeys(handleKeydown, ['enter'])}
          />
          <NButton
            type="primary"
            strong
            secondary
            class={styles['comment-composer__send']}
            loading={props.loading}
            disabled={isSubmitDisabled.value}
            onClick={handleSubmit}
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 19L20 12L4 5L4 11L15 12L4 13L4 19Z" fill="currentColor" />
            </svg>
          </NButton>
        </div>
      </div>
    )
  },
})
