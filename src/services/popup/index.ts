// Popup-service exports are available through the @popup alias.
// Custom dialogs mount independent Vue apps; their components live under components/popup/.
import showLoginModel from './loginModel'
import showInputDialog from './inputDialog'
import { showDialog, showLoadingBar, showMessage, showModal, showNotification } from './naiveui'
import showUserProfileDialog from './userProfileDialog'
import { showAPiError, showApiError } from './apiError'

export {
  showMessage,
  showDialog,
  showLoadingBar,
  showModal,
  showNotification,
  showUserProfileDialog,
  showLoginModel,
  showInputDialog,
  showAPiError,
  showApiError,
}
