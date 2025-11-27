import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/Home.vue'),
    meta: {
      title: '首页',
      requiresAuth: false,
      layout: 'default',
    },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/About.vue'),
    meta: {
      title: '关于我们',
      requiresAuth: false,
      layout: 'default',
    },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/auth/Login.vue'),
    meta: {
      title: '登录',
      requiresAuth: false,
      hideForAuth: true, // 已登录用户隐藏此页面
      layout: 'empty',
    },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/auth/Register.vue'),
    meta: {
      title: '注册',
      requiresAuth: false,
      hideForAuth: true,
      layout: 'empty',
    },
  },
  {
    path: '/reset-password',
    name: 'reset-password',
    component: () => import('@/views/auth/ResetPassword.vue'),
    meta: {
      title: '重置密码',
      requiresAuth: false,
      layout: 'empty',
    },
  },
  {
    path: '/logout',
    name: 'logout',
    component: () => import('@/views/auth/Logout.vue'),
    meta: {
      title: '退出登录',
      requiresAuth: true,
      layout: 'default',
    },
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: {
      title: '仪表盘',
      requiresAuth: true,
      layout: 'default',
    },
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('@/views/Profile.vue'),
    meta: {
      title: '个人中心',
      requiresAuth: true,
      layout: 'default',
    },
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import('@/views/Settings.vue'),
    meta: {
      title: '设置',
      requiresAuth: true,
      layout: 'default',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFound.vue'),
    meta: {
      title: '页面未找到',
      requiresAuth: false,
      layout: 'default',
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const { isAuthenticated, requireAuth } = useAuth()

  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title}` : 'JianZhi`website'

  // 需要登录的页面
  if (to.meta.requiresAuth && !isAuthenticated.value) {
    requireAuth()
    return
  }

  // 已登录用户访问登录/注册页，重定向到首页
  if (to.meta.hideForAuth && isAuthenticated.value) {
    next({ path: '/' })
    return
  }

  next()
})

export default router
