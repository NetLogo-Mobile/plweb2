// Discrete Naive UI APIs shared by popup services.
// https://www.naiveui.com/en-US/os-theme/components/discrete#basic.vue

import { createDiscreteApi } from 'naive-ui'
import type { MessageOptions, NotificationOptions, DialogOptions, ModalOptions } from 'naive-ui'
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
  return message[type](content, config)
}

/** A bounded blocking indicator for explicit foreground actions only. */
export function showBlockingLoading(content: string, config?: { duration?: number }) {
  const container = document.createElement('div')
  document.body.append(container)
  render(
    h('div', { class: 'blocking-loading', role: 'status', 'aria-live': 'polite' }, [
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
  const duration = config?.duration && config.duration > 0 ? config.duration : 6000
  timeout = window.setTimeout(destroy, Math.min(duration, 60000))

  return { destroy }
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
