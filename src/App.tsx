import { cloneVNode, defineComponent, KeepAlive } from 'vue'
import { RouterView, type RouteLocationNormalizedLoaded } from 'vue-router'
import type { VNode } from 'vue'
import showUserCard from '@popup/userProfileDialog.ts'
import CookieNotice from './components/utils/CookieNotice.tsx'
import styles from './App.module.css'

export default defineComponent({
  name: 'App',
  setup() {
    function handleClick(event: MouseEvent) {
      const target = event.target as HTMLElement
      if (target.classList.contains('RUser')) {
        showUserCard(target.dataset.user || '')
      }
    }

    return () => (
      <div id="app" class={styles.app} onClick={handleClick}>
        <CookieNotice />
        <RouterView>
          {({ Component, route }: { Component: VNode; route: RouteLocationNormalizedLoaded }) => {
            const keepAlive = route.meta.keepAlive
            const routeComponent = cloneVNode(Component, { key: route.fullPath })

            return (
              <>
                <KeepAlive>{keepAlive ? routeComponent : null}</KeepAlive>
                {!keepAlive ? routeComponent : null}
              </>
            )
          }}
        </RouterView>
      </div>
    )
  },
})
