import { createApp } from 'vue'
import router from '../../router'
import UserCard from '../../components/popup/userProfileDialog.tsx'
import i18n from '@i18n/index'

let closeCurrentCard: (() => void) | undefined

// The card is mounted outside RouterView, so close it from the router's committed
// navigation hook instead of relying on the card app's own component lifecycle.
router.afterEach(() => closeCurrentCard?.())

/** Mounts a user profile card in an independent Vue app.
 * @param userid - ID of the user whose profile to display.
 */
export default async function showUserProfileDialog(userid: string) {
  if (!userid) return
  closeCurrentCard?.()
  const previousFocus = document.activeElement
  const div = document.createElement('div')
  document.body.appendChild(div)
  const app = createApp(UserCard, { userid, close })
  closeCurrentCard = close
  app.use(i18n)
  app.mount(div)
  div.querySelector('button')?.focus({ preventScroll: true })

  function close() {
    if (closeCurrentCard !== close) return
    closeCurrentCard = undefined
    const restoreFocus = div.contains(document.activeElement)
    app.unmount()
    div.remove()
    if (restoreFocus && previousFocus instanceof HTMLElement && previousFocus.isConnected) {
      previousFocus.focus({ preventScroll: true })
    }
  }
}
