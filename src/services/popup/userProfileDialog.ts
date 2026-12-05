import { createApp } from 'vue'
import UserCard from '../../components/popup/userProfileDialog.tsx'
import i18n from '@i18n/index'

/** Mounts a user profile card in an independent Vue app.
 * @param userid - ID of the user whose profile to display.
 */
export default async function showUserProfileDialog(userid: string) {
  const div = document.createElement('div')
  document.body.appendChild(div)
  const app = createApp(UserCard, {
    userid,
    close: () => {
      app.unmount()
      div.remove()
    },
  })
  app.use(i18n)
  app.mount(div)
}
