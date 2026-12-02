import { createApp, ref } from 'vue'
import type { Ref } from 'vue'
import ApiErrorDialog from '../../components/popup/ApiErrorDialog.tsx'
import i18n from '@i18n/index'
import { showMessage } from './naiveui'
import type { Result } from '../../pl-serve-type-main/type/main'

// Single dialog state for reuse (prevents stacking)
let current: {
  close: () => void
  title: Ref<string>
  message: Ref<string>
  retry?: () => Promise<unknown> | void
  revision: number
} | null = null

function retrySucceeded(result: unknown, startRevision: number, currentRevision: number) {
  const status = (result as Result | null)?.Status
  return currentRevision === startRevision && (status === 200 || result === undefined)
}

function showRetryFailure() {
  showMessage('error', (i18n.global.t('ui.retryFailed') as string) || 'Retry failed', {
    duration: 3000,
  })
}

export function showAPiError(
  title: string,
  message: string,
  retry?: () => Promise<unknown> | void,
) {
  // If there's already a dialog, update its content and retry handler and reuse it
  if (current) {
    current.title.value = title
    current.message.value = message
    current.retry = retry
    current.revision += 1
    return
  }

  const titleRef = ref(title)
  const messageRef = ref(message)

  const div = document.createElement('div')
  document.body.appendChild(div)

  const app = createApp(ApiErrorDialog, {
    // pass refs so the component can display live updates
    titleRef,
    messageRef,
    confirmLabel: (i18n.global.t('ui.ok') as string) || 'OK',
    cancelLabel: (i18n.global.t('ui.cancel') as string) || 'Cancel',
    confirmingLabel: (i18n.global.t('ui.retrying') as string) || 'Retrying...',
    onConfirm: async () => {
      if (!current?.retry) {
        close()
        return
      }

      const retry = current.retry
      const revision = current.revision
      try {
        const res = await retry()

        // Retry callbacks may return no API result and report failure by
        // updating this singleton with showAPiError().
        if (current?.close !== close) return

        if (retrySucceeded(res, revision, current.revision)) {
          showMessage('success', (i18n.global.t('ui.retrySuccess') as string) || 'Success')
          close()
        } else {
          showRetryFailure()
        }
        return res
      } catch (_e) {
        if (current?.close === close) showRetryFailure()
      }
    },
    close: close,
  })

  app.use(i18n)
  app.mount(div)

  function close() {
    try {
      app.unmount()
      div.remove()
    } catch (_e) {
      // ignore
    }
    if (current && current.close === close) current = null
  }

  current = { close, title: titleRef, message: messageRef, retry, revision: 0 }
}
