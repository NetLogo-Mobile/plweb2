import { createApp } from 'vue'
import loginModel from '../../components/popup/loginModel.tsx'
import i18n from '@i18n/index'

// Several requests may emit `loginRequired` at once.
let activeLogin: HTMLElement | null = null

export default async function showLoginModel() {
  if (activeLogin) return
  const div = document.createElement('div')
  activeLogin = div
  document.body.appendChild(div)
  const app = createApp(loginModel, {
    close: () => {
      // A response from a dismissed dialog must not release a newer dialog's guard.
      if (activeLogin !== div) return
      // Closing a native dialog restores focus, which can synchronously request login again.
      app.unmount()
      div.remove()
      activeLogin = null
    },
  })
  app.use(i18n)
  app.mount(div)
}
