import { createApp } from 'vue'
import i18n from '@i18n/index'
import InputDialog from '../../components/popup/InputDialog'

interface InputDialogOptions {
  title: string
  placeholder?: string
  initialValue?: string
}

/** Opens a single-line prompt. Only confirmation returns text, including an empty string. */
export default function showInputDialog(
  options: InputDialogOptions,
  onConfirm: (value: string) => void,
  onCancel?: () => void,
) {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const app = createApp(InputDialog, {
    ...options,
    onConfirm(value: string) {
      close()
      onConfirm(value)
    },
    onCancel() {
      close()
      onCancel?.()
    },
  })
  app.use(i18n)
  app.mount(host)

  function close() {
    if (!host.isConnected) return
    app.unmount()
    host.remove()
  }
  return close
}
