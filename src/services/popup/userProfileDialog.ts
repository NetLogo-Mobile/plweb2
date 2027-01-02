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
  relation?: number
}

/** Show known fields immediately while refreshing the profile in the background. */
export default async function showUserProfileDialog(userid: string, preview?: UserProfilePreview) {
  if (!userid) return
  const div = document.createElement('div')
  document.body.appendChild(div)
  const app = createApp(UserCard, {
    userid,
    preview,
    close: () => {
      app.unmount()
      div.remove()
    },
  })
  app.use(i18n)
  app.mount(div)
}
