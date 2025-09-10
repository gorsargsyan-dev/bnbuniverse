import Vue from 'vue'
import Router from 'vue-router'
import { normalizeURL, decode } from 'ufo'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _6c710ab3 = () => interopDefault(import('../pages/case.vue' /* webpackChunkName: "pages/case" */))
const _67a26a42 = () => interopDefault(import('../pages/index.vue' /* webpackChunkName: "pages/index" */))
const _724276ba = () => interopDefault(import('../pages/nfts/item/_id.vue' /* webpackChunkName: "pages/nfts/item/_id" */))
const _64005deb = () => interopDefault(import('../pages/farms/_tab.vue' /* webpackChunkName: "pages/farms/_tab" */))
const _53e68d3b = () => interopDefault(import('../pages/nfts/_tab.vue' /* webpackChunkName: "pages/nfts/_tab" */))

const emptyFn = () => {}

Vue.use(Router)

export const routerOptions = {
  mode: 'history',
  base: '/',
  linkActiveClass: 'nuxt-link-active',
  linkExactActiveClass: 'nuxt-link-exact-active',
  scrollBehavior,

  routes: [{
    path: "/case",
    component: _6c710ab3,
    name: "case"
  }, {
    path: "/",
    component: _67a26a42,
    name: "index"
  }, {
    path: "/nfts/item/:id?",
    component: _724276ba,
    name: "nfts-item-id"
  }, {
    path: "/farms/:tab?",
    component: _64005deb,
    name: "farms-tab"
  }, {
    path: "/nfts/:tab?",
    component: _53e68d3b,
    name: "nfts-tab"
  }],

  fallback: false
}

export function createRouter (ssrContext, config) {
  const base = (config._app && config._app.basePath) || routerOptions.base
  const router = new Router({ ...routerOptions, base  })

  // TODO: remove in Nuxt 3
  const originalPush = router.push
  router.push = function push (location, onComplete = emptyFn, onAbort) {
    return originalPush.call(this, location, onComplete, onAbort)
  }

  const resolve = router.resolve.bind(router)
  router.resolve = (to, current, append) => {
    if (typeof to === 'string') {
      to = normalizeURL(to)
    }
    return resolve(to, current, append)
  }

  return router
}
