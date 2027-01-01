import { createApp } from 'vue'
import ActionSheet from '../../components/popup/actionSheet.tsx'

/** Mounts an action sheet that closes on outside click or Escape.
 * The selection callback receives the selected option's zero-based index.
 * @param variant - A compact menu or a larger, divided picker.
 * @param options - Actions to display.
 * @param onSelect - Called with the selected action's index.
 */
export default function showActionSheet(
  options: { label: string; color?: string }[],
  onSelect: (idx: number) => void,
  variant: 'compact' | 'picker' = 'compact',
) {
  const div = document.createElement('div')
  const previousFocus = document.activeElement
  document.body.appendChild(div)
  const app = createApp(ActionSheet, {
    options,
    variant,
    close,
    onSelect,
  })
  app.mount(div)
  const initialFocusTarget =
    div.querySelector<HTMLButtonElement>('button') ??
    div.querySelector<HTMLElement>('[tabindex="-1"]')
  initialFocusTarget?.focus()

  return close

  function close() {
    if (!div.isConnected) return
    const shouldRestoreFocus = div.contains(document.activeElement)
    app.unmount()
    div.remove()
    if (shouldRestoreFocus && previousFocus instanceof HTMLElement && previousFocus.isConnected) {
      previousFocus.focus()
    }
  }
}
