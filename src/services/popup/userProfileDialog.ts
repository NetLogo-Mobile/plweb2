import { createApp } from 'vue'
import UserCard from '../../components/popup/userProfileDialog.tsx'
import i18n from '@i18n/index'
import type { Statistic } from '../../pl-serve-type-main/type/main'

export interface UserProfilePreview {
  nickname?: string
  signature?: string | null
  avatarUrl?: string
  fragment?: number
  statistic?: Statistic
}

let active: { userid: string; close: () => void } | undefined

export function closeUserProfileDialog() {
  active?.close()
}

/** Show known fields immediately while refreshing the profile in the background. */
export default async function showUserProfileDialog(userid: string, preview?: UserProfilePreview) {
  if (!userid || active?.userid === userid) return
  closeUserProfileDialog()

  const div = document.createElement('div')
  const app = createApp(UserCard, { userid, preview, close })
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
