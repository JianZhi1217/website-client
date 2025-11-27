/**
 * 用户相关类型定义
 */

/**
 * 用户信息
 */
export interface User {
  id: number
  username: string
  email: string
  phone?: string
  avatar?: string
  nickname?: string
  role: UserRole
  status: UserStatus
  createdAt: string
  updatedAt: string
}

/**
 * 用户角色
 */
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest',
}

/**
 * 用户状态
 */
export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  BANNED = 'banned',
}

/**
 * 登录请求参数
 */
export interface LoginParams {
  username: string
  password: string
  remember?: boolean
}

/**
 * 注册请求参数
 */
export interface RegisterParams {
  username: string
  email: string
  password: string
  confirmPassword: string
  phone?: string
}

/**
 * 登录响应数据
 */
export interface LoginResponse {
  token: string
  refreshToken?: string
  user: User
  expiresIn?: number
}

/**
 * 用户信息更新参数
 */
export interface UpdateUserParams {
  nickname?: string
  email?: string
  phone?: string
  avatar?: string
}

/**
 * 修改密码参数
 */
export interface ChangePasswordParams {
  oldPassword: string
  newPassword: string
  confirmPassword: string
}
