import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    requiresAuth?: boolean
    hideForAuth?: boolean
    layout?: 'default' | 'empty'
  }
}

