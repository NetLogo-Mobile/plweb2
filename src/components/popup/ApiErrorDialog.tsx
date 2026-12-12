import { computed, defineComponent, ref, type PropType, type Ref } from 'vue'
import { useI18n } from 'vue-i18n'
import styles from './ApiErrorDialog.module.css'

interface Props {
  title?: string
  message?: string
  titleRef?: Ref<string>
  messageRef?: Ref<string>
  confirmLabel?: string
  confirmLabelRef?: Ref<string>
  singleAction?: boolean
  singleActionRef?: Ref<boolean>
  cancelLabel?: string
  confirmingLabel?: string
  onConfirm?: () => Promise<unknown> | void
  close?: () => void
}

export default defineComponent({
  name: 'ApiErrorDialog',
  props: {
    title: String,
    message: String,
    titleRef: Object as PropType<Props['titleRef']>,
    messageRef: Object as PropType<Props['messageRef']>,
    confirmLabel: String,
    confirmLabelRef: Object as PropType<Props['confirmLabelRef']>,
    singleAction: Boolean,
    singleActionRef: Object as PropType<Props['singleActionRef']>,
    cancelLabel: String,
    confirmingLabel: String,
    onConfirm: Function as PropType<Props['onConfirm']>,
    close: Function as PropType<Props['close']>,
  },
  setup(props) {
    const { t } = useI18n()
    const loading = ref(false)

    const displayTitle = computed(() => props.titleRef?.value ?? props.title ?? '')
    const displayMessage = computed(() => props.messageRef?.value ?? props.message ?? '')
    const displayConfirmLabel = computed(
      () => props.confirmLabelRef?.value ?? props.confirmLabel ?? t('ui.ok'),
    )

    async function onConfirmClick() {
      if (!props.onConfirm) {
        props.close?.()
        return
      }
      try {
        loading.value = true
        await props.onConfirm()
        // The caller controls closing after a successful confirmation.
      } catch (_e) {
        // Leave the dialog open so the user can retry a failed confirmation.
      } finally {
        loading.value = false
      }
    }

    function onCancel() {
      props.close?.()
    }

    return () => (
      <div class={styles['api-error-popup']}>
        <div class={styles.overlay} onClick={onCancel} />
        <div
          class={styles.dialog}
          role="dialog"
          aria-modal="true"
          aria-labelledby="api-error-dialog-title"
        >
          <h3 id="api-error-dialog-title" class={styles.title}>
            {displayTitle.value}
          </h3>
          <p class={styles.message}>{displayMessage.value}</p>
          <div class={styles.buttons}>
            {(props.singleActionRef?.value ?? props.singleAction) ? null : (
              <button class={[styles.btn, styles.cancel]} onClick={onCancel}>
                {props.cancelLabel || t('ui.cancel')}
              </button>
            )}
            <button
              class={[styles.btn, styles.confirm]}
              disabled={loading.value}
              onClick={onConfirmClick}
            >
              {loading.value
                ? props.confirmingLabel || t('ui.retrying')
                : displayConfirmLabel.value}
            </button>
          </div>
        </div>
      </div>
    )
  },
})
