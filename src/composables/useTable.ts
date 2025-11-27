import { ref, computed, watch } from 'vue'
import type { ListParams, PaginationData } from '@/types/api'

/**
 * 表格相关 Composable
 * 用于处理分页、排序、筛选等表格功能
 */
export function useTable<T = any>(fetchData: (params: ListParams) => Promise<PaginationData<T>>) {
  // 状态
  const loading = ref<boolean>(false)
  const data = ref<T[]>([])
  const total = ref<number>(0)
  const page = ref<number>(1)
  const pageSize = ref<number>(10)
  const keyword = ref<string>('')
  const sortBy = ref<string>('')
  const sortOrder = ref<'asc' | 'desc'>('desc')

  // 计算属性
  const pagination = computed(() => ({
    page: page.value,
    pageSize: pageSize.value,
    total: total.value,
    totalPages: Math.ceil(total.value / pageSize.value),
  }))

  // 获取数据
  const loadData = async (): Promise<void> => {
    loading.value = true
    try {
      const params: ListParams = {
        page: page.value,
        pageSize: pageSize.value,
        keyword: keyword.value,
        sortBy: sortBy.value,
        sortOrder: sortOrder.value,
      }

      const result = await fetchData(params)
      data.value = result.list
      total.value = result.total
    } catch (error) {
      console.error('加载数据失败:', error)
      data.value = []
      total.value = 0
    } finally {
      loading.value = false
    }
  }

  // 搜索
  const search = (): void => {
    page.value = 1
    loadData()
  }

  // 重置
  const reset = (): void => {
    page.value = 1
    pageSize.value = 10
    keyword.value = ''
    sortBy.value = ''
    sortOrder.value = 'desc'
    loadData()
  }

  // 排序
  const sort = (field: string): void => {
    if (sortBy.value === field) {
      sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
    } else {
      sortBy.value = field
      sortOrder.value = 'asc'
    }
    loadData()
  }

  // 改变页码
  const changePage = (newPage: number): void => {
    page.value = newPage
    loadData()
  }

  // 改变每页条数
  const changePageSize = (newPageSize: number): void => {
    pageSize.value = newPageSize
    page.value = 1
    loadData()
  }

  // 监听页码和每页条数变化
  watch([page, pageSize], () => {
    loadData()
  })

  return {
    // 状态
    loading,
    data,
    total,
    page,
    pageSize,
    keyword,
    sortBy,
    sortOrder,
    // 计算属性
    pagination,
    // 方法
    loadData,
    search,
    reset,
    sort,
    changePage,
    changePageSize,
  }
}
