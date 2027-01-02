import { createApp } from 'vue'
import loginModel from '../../components/popup/loginModel.tsx'
import i18n from '@i18n/index'

// Guards against stacked overlays when several requests emit `loginRequired` at once.
let loginOverlayOpen = false

export default async function showLoginModel() {
  if (loginOverlayOpen) return
  loginOverlayOpen = true
  const div = document.createElement('div')
  document.body.appendChild(div)
  const app = createApp(loginModel, {
    close: () => {
      loginOverlayOpen = false
      app.unmount()
      div.remove()
    },
  })
  app.use(i18n)
  app.mount(div)
}
