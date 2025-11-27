/**
 * API 响应类型定义
 */

/**
 * 通用 API 响应结构
 */
export interface ApiResponse<T = any> {
  code: number
  data: T
  message: string
  timestamp?: number
}

/**
 * 分页请求参数
 */
export interface PaginationParams {
  page: number
  pageSize: number
  [key: string]: any
}

/**
 * 分页响应数据
 */
export interface PaginationData<T = any> {
  list: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

/**
 * 分页 API 响应
 */
export type PaginationResponse<T = any> = ApiResponse<PaginationData<T>>

/**
 * 列表查询参数
 */
export interface ListParams extends PaginationParams {
  keyword?: string
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  [key: string]: any
}
