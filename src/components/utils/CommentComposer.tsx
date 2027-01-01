import { computed, defineComponent, nextTick, ref, withKeys } from 'vue'
import { NButton, NInput } from 'naive-ui'
import { useI18n } from 'vue-i18n'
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
    loginRequired: { type: Boolean, default: false },
  },
  emits: {
    'update:modelValue': (_value: string) => true,
    submit: () => true,
    loginRequired: () => true,
  },
  setup(props, { emit }) {
    const { t } = useI18n()
    const inputRef = ref<{ $el?: HTMLElement } | null>(null)
    const { isCompact, isUltraCompact } = useResponsive()
    const isSubmitDisabled = computed(() => props.disabled || props.loading)

    function requestLogin() {
      emit('loginRequired')
    }

    function handleSubmit() {
      if (props.loginRequired) {
        requestLogin()
        return
      }
      if (isSubmitDisabled.value) return
      emit('submit')
    }

    function handleKeydown(event: KeyboardEvent) {
      if (event.isComposing) return
      event.preventDefault()
      handleSubmit()
    }

    async function handleFocus() {
      // Restoring focus when a dialog closes must not open it again.
      if (props.loginRequired) return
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
        class={[
          styles.container,
          isCompact.value && styles.compact,
          props.loginRequired && styles.locked,
        ]}
      >
        <div class={styles.surface}>
          <NInput
            ref={inputRef}
            class={styles.input}
            value={props.modelValue}
            type="text"
            clearable
            readonly={props.loginRequired}
            inputProps={{ onClick: props.loginRequired ? requestLogin : undefined }}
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
            class={styles.send}
            aria-label={props.loginRequired ? t('errors.goLogin') : t('comments.send')}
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
