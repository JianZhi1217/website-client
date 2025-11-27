import { http } from '@/utils/request'
import type {
  User,
  LoginParams,
  RegisterParams,
  UpdateUserParams,
  ChangePasswordParams,
  LoginResponse,
} from '@/types/user'
import type { ApiResponse, PaginationData, ListParams } from '@/types/api'

/**
 * 用户相关 API
 */

// 登录
export const loginApi = (params: LoginParams): Promise<LoginResponse> => {
  return http.post<LoginResponse>('/auth/login', params)
}

// 注册
export const registerApi = (params: RegisterParams): Promise<void> => {
  return http.post('/auth/register', params)
}

// 登出
export const logoutApi = (): Promise<void> => {
  return http.post('/auth/logout')
}

// 获取用户信息
export const getUserInfoApi = (): Promise<User> => {
  return http.get<User>('/user/info')
}

// 更新用户信息
export const updateUserInfoApi = (params: UpdateUserParams): Promise<User> => {
  return http.put<User>('/user/info', params)
}

// 修改密码
export const changePasswordApi = (params: ChangePasswordParams): Promise<void> => {
  return http.post('/user/change-password', params)
}

// 获取用户列表
export const getUserListApi = (params: ListParams): Promise<PaginationData<User>> => {
  return http.get<PaginationData<User>>('/user/list', { params })
}

// 根据 ID 获取用户
export const getUserByIdApi = (id: number): Promise<User> => {
  return http.get<User>(`/user/${id}`)
}

// 删除用户
export const deleteUserApi = (id: number): Promise<void> => {
  return http.delete(`/user/${id}`)
}

// 刷新 token
export const refreshTokenApi = (refreshToken: string): Promise<LoginResponse> => {
  return http.post<LoginResponse>('/auth/refresh', { refreshToken })
}
