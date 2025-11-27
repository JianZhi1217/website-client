import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getCurrentTheme, setTheme, getActualTheme, type ThemeMode } from '@/utils/theme-adapter'
import { getLocale, setLocale, type Locale } from '@/utils/i18n'

export const useAppStore = defineStore('app', () => {
  // 状态
  const loading = ref<boolean>(false)
  const sidebarCollapsed = ref<boolean>(false)
  const theme = ref<ThemeMode>(getCurrentTheme())
  const locale = ref<Locale>(getLocale())

  // 计算属性
  const isDark = computed(() => getActualTheme() === 'dark')

  // 设置加载状态
  const setLoading = (value: boolean): void => {
    loading.value = value
  }

  // 切换侧边栏
  const toggleSidebar = (): void => {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  // 设置侧边栏状态
  const setSidebarCollapsed = (collapsed: boolean): void => {
    sidebarCollapsed.value = collapsed
  }

  // 设置主题
  const setThemeMode = (newTheme: ThemeMode): void => {
    setTheme(newTheme) // 先应用主题
    theme.value = newTheme // 再更新 store 状态
  }

  // 设置语言
  const setLocaleMode = async (newLocale: Locale): Promise<void> => {
    await setLocale(newLocale)
    locale.value = newLocale
  }

  // 初始化：从 localStorage 恢复设置
  const init = (): void => {
    // 恢复主题
    theme.value = getCurrentTheme()

    // 恢复语言
    locale.value = getLocale()

    // 恢复侧边栏状态
    const savedSidebarState = localStorage.getItem('sidebarCollapsed')
    if (savedSidebarState !== null) {
      sidebarCollapsed.value = savedSidebarState === 'true'
    }
  }

  return {
    // 状态
    loading,
    sidebarCollapsed,
    theme,
    locale,
    // 计算属性
    isDark,
    // 方法
    setLoading,
    toggleSidebar,
    setSidebarCollapsed,
    setTheme: setThemeMode,
    setLocale: setLocaleMode,
    init,
  }
})
