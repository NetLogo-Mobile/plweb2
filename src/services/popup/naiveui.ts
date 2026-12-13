// Discrete Naive UI APIs shared by popup services.
// https://www.naiveui.com/en-US/os-theme/components/discrete#basic.vue

import { createDiscreteApi } from 'naive-ui'
import type {
  MessageOptions,
  NotificationOptions,
  DialogOptions,
  ModalOptions,
  MessageReactive,
} from 'naive-ui'
import { h, render } from 'vue'
import './loading.css'

const { message, notification, dialog, loadingBar, modal } = createDiscreteApi([
  'message',
  'dialog',
  'notification',
  'loadingBar',
  'modal',
])

export function showMessage(
  type: 'loading' | 'info' | 'success' | 'warning' | 'error' | 'info',
  content: string,
  config?: MessageOptions,
) {
  if (type !== 'loading') return message[type](content, config)

  const container = document.createElement('div')
  document.body.append(container)
  render(
    h('div', { class: 'blocking-loading', role: 'alert', 'aria-live': 'assertive' }, [
      h('div', { class: 'blocking-loading__panel' }, [
        h('span', { class: 'blocking-loading__spinner', 'aria-hidden': 'true' }),
        h('span', content),
      ]),
    ]),
    container,
  )

  let destroyed = false
  let timeout: number | undefined
  const destroy = () => {
    if (destroyed) return
    destroyed = true
    if (timeout !== undefined) window.clearTimeout(timeout)
    render(null, container)
    container.remove()
  }
  const duration = config?.duration ?? 6000
  if (duration > 0) timeout = window.setTimeout(destroy, duration)

  return { destroy } as MessageReactive
}

export function showNotification(config: NotificationOptions) {
  return notification.create(config)
}

export function showDialog(type: 'info' | 'success' | 'warning' | 'error', config: DialogOptions) {
  return dialog[type](config)
}

export function showModal(config: ModalOptions) {
  return modal.create(config)
}

export function showLoadingBar(duration: number) {
  loadingBar.start()
  setTimeout(() => {
    loadingBar.finish()
  }, duration)
}
