import { getData } from './api/getData'
import { isRequestInterruptedError } from './api/requestInterruption'
import { isRateLimitResponse } from './api/Interceptor'
import type { Ref } from 'vue'
import i18n from '@i18n/index'
import { showMessage } from '@popup/naiveui'
import Emitter from '@services/eventEmitter.ts'
import { isLoggedIn, isLoginRequired } from '@services/session.ts'
import { describeApiError } from '@i18n/apiErrorText.ts'
import type { Category } from '../pl-serve-type-main/type/main'

export default async function postComment(
  comment: Ref<string>,
  isLoading: Ref<boolean>,
  category: Category,
  id: string,
  replyID: Ref<string>,
  updateTrigger: Ref<number>,
) {
  const t = i18n.global.t
  if (isLoading.value || !comment.value.trim()) return
  if (!isLoggedIn()) {
    // Keep the draft and let the caller sign in instead of sending as a guest.
    Emitter.emit('loginRequired')
    return
  }

  isLoading.value = true
  try {
    const response = await getData('/Messages/PostComment', {
      TargetID: id,
      TargetType: category,
      Content: comment.value,
      ReplyID: replyID.value,
      Language: i18n.global.locale.value,
      Special: null,
      ID: '',
      UserID: '',
    })

    window.$Logger.logEvent({
      category: 'Community',
      action: 'Comment',
      label: category,
      timestamp: Date.now(),
    })

    if (response.Status === 200) {
      comment.value = ''
      updateTrigger.value = Math.random()
    } else if (isLoginRequired(response)) {
      // The session ended while the page was open; the draft stays in the composer.
      Emitter.emit('loginRequired')
    } else if (isRateLimitResponse(response)) {
      showMessage('error', t('ui.messages.rateLimitExceeded'), {
        duration: 4000,
      })
    } else {
      // Moderation and other failures share one human explanation; the submitted text lets
      // `Stopword.Blocked.Details|<index>` quote the exact rejected word.
      const error = describeApiError(response, comment.value)
      showMessage('error', error.message, { duration: 5000 })
    }
  } catch (e) {
    // Request interruptions are expected during navigation; keep them out of the console error log.
    if (!isRequestInterruptedError(e)) {
      console.error(e)
    }
  } finally {
    isLoading.value = false
  }
}
