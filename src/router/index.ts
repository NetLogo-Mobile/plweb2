import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'
import Home from '../views/Home.tsx'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { keepAlive: true },
  },
  {
    path: '/b',
    name: 'BlackHole',
    component: () => import('../views/BlackHole.tsx'),
    meta: { keepAlive: true },
  },
  {
    path: '/n',
    name: 'notifications',
    component: () => import('../views/Notifications.tsx'),
    meta: { keepAlive: true },
  },
  {
    path: '/p/:category/:id',
    name: 'ExperimentSummary',
    component: () => import('../views/ExperimentSummary.tsx'),
    meta: { keepAlive: true },
  },
  {
    path: '/lab',
    name: 'CircuitLab',
    component: () => import('../views/CircuitLab.tsx'),
    meta: { keepAlive: false },
  },
  {
    path: '/lab/electromagnetism',
    name: 'ElectromagnetismLab',
    component: () => import('../views/ElectromagnetismLab.tsx'),
    meta: { keepAlive: false },
  },
  {
    path: '/c/:category/:id/:name',
    name: 'Comments',
    component: () => import('../views/Comments.tsx'),
    meta: { keepAlive: true },
  },
  {
    path: '/u/:id',
    name: 'profile',
    component: () => import('../views/Profile.tsx'),
    meta: { keepAlive: true },
  },
  {
    path: '/f',
    name: 'friends',
    component: () => import('../views/Friends.tsx'),
    meta: { keepAlive: true },
  },
  {
    path: '/l/:config',
    name: 'list',
    component: () => import('../views/WorkList.tsx'),
    meta: { keepAlive: true },
  },
  {
    path: '/s',
    name: 'settings',
    component: () => import('../views/Settings.tsx'),
    meta: { keepAlive: false },
  },

  // Preserve links that use legacy route paths.
  { path: '/black-hole', redirect: '/b' },
  { path: '/notifications', redirect: '/n' },

  {
    path: '/e/:category?/:id?',
    name: 'Editor',
    component: () => import('../views/Editor.tsx'),
    meta: { keepAlive: false },
  },
  {
    path: '/ExperimentSummary/:category/:id',
    redirect: (to) => ({
      name: 'ExperimentSummary',
      params: to.params,
    }),
  },

  {
    path: '/Comments/:category/:id/:name',
    redirect: (to) => ({
      name: 'Comments',
      params: to.params,
    }),
  },

  {
    path: '/profile/:id',
    redirect: (to) => ({
      name: 'profile',
      params: to.params,
    }),
  },

  { path: '/friends', redirect: '/f' },

  {
    path: '/list/:config',
    redirect: (to) => ({
      name: 'list',
      params: to.params,
    }),
  },

  { path: '/settings', redirect: '/s' },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/About.tsx'),
    meta: { keepAlive: false },
  },
  {
    path: '/:catchAll(.*)',
    component: () => import('../views/NotFound.tsx'),
    meta: { keepAlive: true },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

router.onError((error, to) => {
  if (error.message?.includes('Failed to fetch dynamically imported module')) {
    const recoveryUrl = new URL(import.meta.env.BASE_URL, window.location.href)
    recoveryUrl.hash = to.fullPath
    window.location.replace(recoveryUrl)
  }
})

export default router
