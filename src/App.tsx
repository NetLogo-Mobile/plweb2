import { cloneVNode, defineComponent, KeepAlive, onUnmounted, watch } from 'vue'
import { RouterView, useRoute, type RouteLocationNormalizedLoaded } from 'vue-router'
import type { VNode } from 'vue'
import showUserCard, { closeUserProfileDialog } from '@popup/userProfileDialog.ts'
import { showLoginModel } from '@popup/index'
import Emitter from '@services/eventEmitter'
import CookieNotice from './components/utils/CookieNotice.tsx'
import styles from './App.module.css'

export default defineComponent({
  name: 'App',
  setup() {
    const route = useRoute()
    watch(() => route.fullPath, closeUserProfileDialog)

    function handleLoginRequired() {
      showLoginModel()
    }

    Emitter.on('loginRequired', handleLoginRequired)
    onUnmounted(() => {
      closeUserProfileDialog()
      Emitter.off('loginRequired', handleLoginRequired)
    })

    function handleClick(event: MouseEvent) {
      const target = event.target as HTMLElement
      if (target.classList.contains('RUser')) {
        showUserCard(target.dataset.user || '', { nickname: target.textContent?.trim() })
      }
    }

    return () => (
      <div id="app" class={styles.app} onClick={handleClick}>
        <CookieNotice />
        <RouterView>
          {({ Component, route }: { Component?: VNode; route: RouteLocationNormalizedLoaded }) => {
            if (!Component) return null
            const keepAlive = route.meta.keepAlive
            const routeComponent = cloneVNode(Component, { key: route.fullPath })

            return (
              <>
                <KeepAlive max={20}>{keepAlive ? routeComponent : null}</KeepAlive>
                {!keepAlive ? routeComponent : null}
              </>
            )
          }}
        </RouterView>
      </div>
    )
  },
})
