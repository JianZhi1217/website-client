import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

/**
 * 认证相关 Composable
 */
export function useAuth() {
  const router = useRouter()
  const userStore = useUserStore()

  // 是否已登录
  const isAuthenticated = computed(() => userStore.isAuthenticated)

  // 当前用户
  const currentUser = computed(() => userStore.user)

  // 登录
  const login = async (username: string, password: string, remember?: boolean): Promise<void> => {
    await userStore.login({ username, password, remember })
    // 登录成功后跳转
    const redirect = router.currentRoute.value.query.redirect as string
    router.push(redirect || '/')
  }

  // 登出
  const logout = async (): Promise<void> => {
    await userStore.logout()
    router.push('/login')
  }

  // 检查权限
  const hasPermission = (permission: string): boolean => {
    // 这里可以根据实际需求实现权限检查逻辑
    if (!currentUser.value) return false
    // 示例：检查用户角色
    return true
  }

  // 检查角色
  const hasRole = (role: string): boolean => {
    if (!currentUser.value) return false
    return currentUser.value.role === role
  }

  // 需要登录时跳转到登录页
  const requireAuth = (): void => {
    if (!isAuthenticated.value) {
      router.push({
        path: '/login',
        query: { redirect: router.currentRoute.value.fullPath },
      })
    }
  }

  return {
    isAuthenticated,
    currentUser,
    login,
    logout,
    hasPermission,
    hasRole,
    requireAuth,
  }
}
