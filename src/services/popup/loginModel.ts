import { createApp } from 'vue'
import loginModel from '../../components/popup/loginModel.tsx'
import i18n from '@i18n/index'

// Guards against stacked overlays when several requests emit `loginRequired` at once.
let loginOverlayOpen = false

export default async function showLoginModel() {
  if (loginOverlayOpen) return
  loginOverlayOpen = true
  const div = document.createElement('div')
  Object.assign(div.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    // Keep the full-screen login overlay above app content.
    zIndex: '8000',
    pointerEvents: 'auto',
    background: 'transparent',
  })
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
