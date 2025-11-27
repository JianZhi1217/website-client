/**
 * 简单的 i18n 工具
 * 支持中文简体、中文繁体、英文
 */

export type Locale = 'zh-CN' | 'zh-TW' | 'en'

const LOCALE_STORAGE_KEY = 'locale'
const DEFAULT_LOCALE: Locale = 'zh-CN'

// 动态导入语言文件
const localeModules: Record<Locale, () => Promise<any>> = {
  'zh-CN': () => import('@/locales/zh-CN'),
  'zh-TW': () => import('@/locales/zh-TW'),
  'en': () => import('@/locales/en'),
}

// 当前语言包
let currentMessages: any = null
let currentLocale: Locale = DEFAULT_LOCALE

/**
 * 初始化 i18n
 */
export async function initI18n(): Promise<void> {
  const savedLocale = (localStorage.getItem(LOCALE_STORAGE_KEY) as Locale) || DEFAULT_LOCALE
  await setLocale(savedLocale)
}

/**
 * 设置语言
 */
export async function setLocale(locale: Locale): Promise<void> {
  if (!localeModules[locale]) {
    console.warn(`Locale ${locale} is not supported, falling back to ${DEFAULT_LOCALE}`)
    locale = DEFAULT_LOCALE
  }

  currentLocale = locale
  localStorage.setItem(LOCALE_STORAGE_KEY, locale)

  // 动态加载语言包
  const module = await localeModules[locale]()
  currentMessages = module.default

  // 设置 HTML lang 属性
  document.documentElement.lang = locale
}

/**
 * 获取当前语言
 */
export function getLocale(): Locale {
  return currentLocale
}

/**
 * 翻译函数
 */
export function t(key: string): string {
  if (!currentMessages) {
    console.warn('i18n not initialized, please call initI18n() first')
    return key
  }

  const keys = key.split('.')
  let value: any = currentMessages

  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k]
    } else {
      console.warn(`Translation key "${key}" not found`)
      return key
    }
  }

  return typeof value === 'string' ? value : key
}

/**
 * 获取所有支持的语言
 */
export function getSupportedLocales(): Locale[] {
  return Object.keys(localeModules) as Locale[]
}

