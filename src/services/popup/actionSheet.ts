import { createApp } from 'vue'
import ActionSheet from '../../components/popup/actionSheet.tsx'

/**
 * To show an action sheet. Click outside to close.Click option to callback.
 * 弹出底部操作选项，点击遮罩关闭，点击选项回调
 * @param options 选项数组，每项 { label: string }
 * @param onSelect 选中回调 (index: number)
 */
export default function showActionSheet(
  options: { label: string }[],
  onSelect: (idx: number) => void,
) {
  const div = document.createElement('div')
  const previousFocus = document.activeElement
  document.body.appendChild(div)
  const app = createApp(ActionSheet, {
    options,
    close,
    onSelect,
  })
  app.mount(div)
  const initialFocusTarget =
    div.querySelector<HTMLButtonElement>('button') ??
    div.querySelector<HTMLElement>('[tabindex="-1"]')
  initialFocusTarget?.focus()

  function close() {
    const shouldRestoreFocus = div.contains(document.activeElement)
    app.unmount()
    div.remove()
    if (shouldRestoreFocus && previousFocus instanceof HTMLElement && previousFocus.isConnected) {
      previousFocus.focus()
    }
  }
}
