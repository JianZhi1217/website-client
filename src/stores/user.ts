import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, LoginParams, RegisterParams, UpdateUserParams } from '@/types/user'
import { http } from '@/utils/request'
import type { ApiResponse, LoginResponse } from '@/types'

export const useUserStore = defineStore('user', () => {
  // 状态
  const token = ref<string | null>(localStorage.getItem('token'))
  const user = ref<User | null>(null)
  const isAuthenticated = computed(() => !!token.value && !!user.value)

  // 登录
  const login = async (params: LoginParams): Promise<void> => {
    try {
      const response = await http.post<LoginResponse>('/auth/login', params)
      token.value = response.token
      user.value = response.user

      // 保存 token 到 localStorage
      if (params.remember) {
        localStorage.setItem('token', response.token)
        if (response.refreshToken) {
          localStorage.setItem('refreshToken', response.refreshToken)
        }
      } else {
        sessionStorage.setItem('token', response.token)
      }
    } catch (error) {
      console.error('登录失败:', error)
      throw error
    }
  }

  // 注册
  const register = async (params: RegisterParams): Promise<void> => {
    try {
      await http.post('/auth/register', params)
    } catch (error) {
      console.error('注册失败:', error)
      throw error
    }
  }

  // 登出
  const logout = async (): Promise<void> => {
    try {
      await http.post('/auth/logout')
    } catch (error) {
      console.error('登出失败:', error)
    } finally {
      // 清除状态
      token.value = null
      user.value = null
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')
      sessionStorage.removeItem('token')
    }
  }

  // 获取用户信息
  const fetchUserInfo = async (): Promise<void> => {
    try {
      const response = await http.get<User>('/user/info')
      user.value = response
    } catch (error) {
      console.error('获取用户信息失败:', error)
      // 如果获取失败，清除 token
      logout()
    }
  }

  // 更新用户信息
  const updateUserInfo = async (params: UpdateUserParams): Promise<void> => {
    try {
      const response = await http.put<User>('/user/info', params)
      user.value = response
    } catch (error) {
      console.error('更新用户信息失败:', error)
      throw error
    }
  }

  // 刷新 token
  const refreshToken = async (): Promise<void> => {
    try {
      const refreshTokenValue = localStorage.getItem('refreshToken')
      if (!refreshTokenValue) {
        throw new Error('没有刷新令牌')
      }

      const response = await http.post<LoginResponse>('/auth/refresh', {
        refreshToken: refreshTokenValue,
      })

      token.value = response.token
      if (response.refreshToken) {
        localStorage.setItem('refreshToken', response.refreshToken)
      }
      localStorage.setItem('token', response.token)
    } catch (error) {
      console.error('刷新 token 失败:', error)
      logout()
      throw error
    }
  }

  // 初始化：从 localStorage 恢复 token
  const init = (): void => {
    const savedToken = localStorage.getItem('token') || sessionStorage.getItem('token')
    if (savedToken) {
      token.value = savedToken
      // 尝试获取用户信息
      fetchUserInfo().catch(() => {
        // 如果获取失败，清除 token
        logout()
      })
    }
  }

  return {
    // 状态
    token,
    user,
    isAuthenticated,
    // 方法
    login,
    register,
    logout,
    fetchUserInfo,
    updateUserInfo,
    refreshToken,
    init,
  }
})
