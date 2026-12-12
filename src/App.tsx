import { cloneVNode, defineComponent, KeepAlive, onUnmounted } from 'vue'
import { RouterView, type RouteLocationNormalizedLoaded } from 'vue-router'
import type { VNode } from 'vue'
import showUserCard from '@popup/userProfileDialog.ts'
import { showLoginModel } from '@popup/index'
import Emitter from '@services/eventEmitter'
import CookieNotice from './components/utils/CookieNotice.tsx'
import ActivityDialog from './components/activities/ActivityDialog.tsx'
import styles from './App.module.css'

export default defineComponent({
  name: 'App',
  setup() {
    function handleLoginRequired() {
      showLoginModel()
    }

    Emitter.on('loginRequired', handleLoginRequired)
    onUnmounted(() => {
      Emitter.off('loginRequired', handleLoginRequired)
    })

    function handleClick(event: MouseEvent) {
      const target = event.target as HTMLElement
      if (target.classList.contains('RUser')) {
        showUserCard(target.dataset.user || '')
      }
    }

    return () => (
      <div id="app" class={styles.app} onClick={handleClick}>
        <CookieNotice />
        <ActivityDialog />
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
