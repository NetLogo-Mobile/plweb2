import { createApp, ref } from 'vue'
import type { Ref } from 'vue'
import ApiErrorDialog from '../../components/popup/ApiErrorDialog.tsx'
import i18n from '@i18n/index'
import { describeApiError } from '@i18n/apiErrorText.ts'
import { showMessage } from './naiveui'
import Emitter from '@services/eventEmitter.ts'
import type { Result } from '../../pl-serve-type-main/type/main'

interface ShowOptions {
  /** Hides the cancel button; used for informational/prompt-only dialogs. */
  singleAction?: boolean
  /** Confirm button label override (e.g. "Retry", "Sign in", "Got it"). */
  confirmLabel?: string
}

// Reuse one dialog, updating its content instead of stacking dialogs.
let current: {
  close: () => void
  title: Ref<string>
  message: Ref<string>
  confirmLabel: Ref<string>
  singleAction: Ref<boolean>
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

/** Shows an API error dialog, reusing the current dialog and its retry flow when present. */
export function showAPiError(
  title: string,
  message: string,
  retry?: () => Promise<unknown> | void,
  options: ShowOptions = {},
) {
  // Reuse an open dialog with the latest message and retry callback.
  if (current) {
    current.title.value = title
    current.message.value = message
    current.retry = retry
    current.confirmLabel.value = options.confirmLabel || (i18n.global.t('ui.ok') as string) || 'OK'
    current.singleAction.value = Boolean(options.singleAction)
    current.revision += 1
    return
  }

  const titleRef = ref(title)
  const messageRef = ref(message)
  const confirmLabelRef = ref(options.confirmLabel || (i18n.global.t('ui.ok') as string) || 'OK')
  const singleActionRef = ref(Boolean(options.singleAction))

  const div = document.createElement('div')
  document.body.appendChild(div)

  const app = createApp(ApiErrorDialog, {
    // Pass refs so the dialog reflects content updates while it remains mounted.
    titleRef,
    messageRef,
    confirmLabelRef,
    cancelLabel: (i18n.global.t('ui.cancel') as string) || 'Cancel',
    confirmingLabel: (i18n.global.t('ui.retrying') as string) || 'Retrying...',
    singleActionRef,
    onConfirm: async () => {
      if (!current?.retry) {
        close()
        return
      }

      const retry = current.retry
      const revision = current.revision
      try {
        const res = await retry()

        // A retry may update the singleton through showAPiError() instead of returning an API result.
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
      // Continue clearing the dialog state even if component teardown throws.
    }
    if (current && current.close === close) current = null
  }

  current = {
    close,
    title: titleRef,
    message: messageRef,
    confirmLabel: confirmLabelRef,
    singleAction: singleActionRef,
    retry,
    revision: 0,
  }
}

/**
 * Presents a backend failure with a human, localized explanation and a behavior chosen
 * from the error catalog:
 * - `auth`   opens the login flow instead of an error.
 * - `retryable` (manual) shows a retry button bound to `retry`.
 * - everything else is a single-button notice that explains what to do.
 * Returns the resolved strategy so callers can skip their own messaging.
 */
export function showApiError(
  result: { Status?: number; Message?: string; Data?: unknown } | null | undefined,
  retry?: () => Promise<unknown> | void,
  sourceText?: string,
): ReturnType<typeof describeApiError>['strategy'] {
  const error = describeApiError(result, sourceText)
  if (error.strategy === 'auth') {
    Emitter.emit('loginRequired')
    return error.strategy
  }
  if (error.info.retryable && retry) {
    showAPiError(error.title, error.message, retry, { confirmLabel: error.action })
    return error.strategy
  }
  showAPiError(error.title, error.message, undefined, {
    singleAction: true,
    confirmLabel: error.action,
  })
  return error.strategy
}
