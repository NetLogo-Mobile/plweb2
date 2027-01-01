import { createApp } from 'vue'
import UserCard from '../../components/popup/userProfileDialog.tsx'
import i18n from '@i18n/index'

let active: { userid: string; close: () => void } | undefined

export function closeUserProfileDialog() {
  active?.close()
}

/** Mounts a user profile card in an independent Vue app.
 * @param userid - ID of the user whose profile to display.
 */
export default async function showUserProfileDialog(userid: string) {
  if (!userid || active?.userid === userid) return
  closeUserProfileDialog()

  const div = document.createElement('div')
  const app = createApp(UserCard, { userid, close })
  function close() {
    if (active?.close !== close) return
    active = undefined
    app.unmount()
    div.remove()
  }

  app.use(i18n)
  document.body.appendChild(div)
  active = { userid, close }
  app.mount(div)
}
