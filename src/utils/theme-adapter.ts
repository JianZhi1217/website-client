/**
 * 主题适配工具
 * 支持 light、dark、system 三种主题模式
 * 结合 Tailwind CSS 4.x 的 class 模式
 */

export type ThemeMode = 'light' | 'dark' | 'system'

const THEME_STORAGE_KEY = 'theme'
const DEFAULT_THEME: ThemeMode = 'system'

// 系统主题变化监听器
let systemThemeListener: ((e: MediaQueryListEvent) => void) | null = null
let systemDarkQuery: MediaQueryList | null = null

/**
 * 检查系统是否为深色模式
 */
function isSystemDark(): boolean {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

/**
 * 验证主题值是否有效
 */
function isValidTheme(theme: string): theme is ThemeMode {
  return ['light', 'dark', 'system'].includes(theme)
}

/**
 * 应用主题到 DOM
 */
function applyThemeToDOM(theme: ThemeMode): void {
  const htmlElement = document.documentElement
  const isDark = theme === 'dark' || (theme === 'system' && isSystemDark())

  // 强制移除所有可能的 dark 相关 class
  htmlElement.classList.remove('dark')

  // Tailwind CSS 4.x 使用 class 模式，只需要添加/移除 'dark' class
  if (isDark) {
    htmlElement.classList.add('dark')
    console.log(`Theme applied: ${theme} -> dark mode enabled`)
  } else {
    console.log(`Theme applied: ${theme} -> light mode enabled`)
  }

  // 强制触发样式重绘 - 更温和的方式
  htmlElement.style.setProperty('color-scheme', isDark ? 'dark' : 'light')

  // 延迟触发重绘，确保 CSS 已经应用
  setTimeout(() => {
    htmlElement.style.display = 'none'
    htmlElement.offsetHeight // 触发重绘
    htmlElement.style.display = ''
  }, 0)
}

/**
 * 初始化系统主题监听器
 */
function initSystemThemeListener(): void {
  // 如果已经存在监听器，先移除
  if (systemThemeListener && systemDarkQuery) {
    systemDarkQuery.removeEventListener('change', systemThemeListener)
  }

  systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)')
  systemThemeListener = () => {
    // 只有在 system 模式下才响应系统主题变化
    if (getCurrentTheme() === 'system') {
      applyThemeToDOM('system')
    }
  }
  systemDarkQuery.addEventListener('change', systemThemeListener)
}

/**
 * 移除系统主题监听器
 */
function removeSystemThemeListener(): void {
  if (systemDarkQuery && systemThemeListener) {
    systemDarkQuery.removeEventListener('change', systemThemeListener)
    systemThemeListener = null
  }
}

/**
 * 初始化主题
 * 在应用启动前应用保存的主题，避免闪烁
 */
export function initTheme(): void {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null
  const theme: ThemeMode = savedTheme && isValidTheme(savedTheme) ? savedTheme : DEFAULT_THEME
  
  applyThemeToDOM(theme)
  
  // 只有在 system 模式下才监听系统主题变化
  if (theme === 'system') {
    initSystemThemeListener()
  }
}

/**
 * 设置主题
 */
export function setTheme(theme: ThemeMode): void {
  console.log(`Setting theme to: ${theme}`)

  // 保存到 localStorage
  localStorage.setItem(THEME_STORAGE_KEY, theme)

  // 立即应用主题
  applyThemeToDOM(theme)

  // 管理监听器
  if (theme === 'system') {
    initSystemThemeListener()
  } else {
    removeSystemThemeListener()
  }

  console.log(`Theme set to: ${theme}, current classes:`, document.documentElement.className)
}

/**
 * 获取当前主题
 */
export function getCurrentTheme(): ThemeMode {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null
  return savedTheme && isValidTheme(savedTheme) ? savedTheme : DEFAULT_THEME
}

/**
 * 获取当前实际应用的主题（light 或 dark）
 */
export function getActualTheme(): 'light' | 'dark' {
  const theme = getCurrentTheme()
  if (theme === 'system') {
    return isSystemDark() ? 'dark' : 'light'
  }
  return theme
}
