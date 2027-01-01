import { defineComponent, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import styles from './InputDialog.module.css'

export default defineComponent({
  name: 'InputDialog',
  props: {
    title: { type: String, required: true },
    placeholder: String,
    initialValue: String,
  },
  emits: {
    confirm: (_value: string) => true,
    cancel: () => true,
  },
  setup(props, { emit }) {
    const { t } = useI18n()
    const dialog = ref<HTMLDialogElement>()
    const input = ref<HTMLInputElement>()
    onMounted(() => {
      dialog.value?.showModal()
      input.value?.select()
    })
    onBeforeUnmount(() => dialog.value?.close())

    function submit(event: SubmitEvent) {
      event.preventDefault()
      emit('confirm', input.value?.value ?? '')
    }

    return () => (
      <dialog
        class={styles.dialog}
        ref={dialog}
        aria-label={props.title}
        onCancel={() => emit('cancel')}
        onClick={(event) => {
          if (event.target === dialog.value) emit('cancel')
        }}
      >
        <form class={styles.form} onSubmit={submit}>
          <h2 class={styles.title}>{props.title}</h2>
          <input
            ref={input}
            class={styles.input}
            type="text"
            autofocus
            autocomplete="off"
            aria-label={props.placeholder || props.title}
            placeholder={props.placeholder}
            value={props.initialValue}
          />
          <div class={styles.buttons}>
            <button type="button" onClick={() => emit('cancel')}>
              {t('ui.cancel')}
            </button>
            <button type="submit">{t('ui.ok')}</button>
          </div>
        </form>
      </dialog>
    )
  },
})
