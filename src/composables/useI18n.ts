/**
 * i18n composable
 * 提供响应式的翻译功能
 */
import { ref, computed } from 'vue'
import { t as translate, setLocale, getLocale, type Locale, getSupportedLocales } from '@/utils/i18n'

export function useI18n() {
  const locale = ref<Locale>(getLocale())

  // t 函数：访问 locale.value 以确保响应性
  const t = (key: string): string => {
    // 访问 locale 以确保当语言变化时，使用 t 的 computed 会重新计算
    void locale.value
    return translate(key)
  }

  const changeLocale = async (newLocale: Locale): Promise<void> => {
    await setLocale(newLocale)
    locale.value = newLocale
  }

  const supportedLocales = computed(() => getSupportedLocales())

  return {
    locale,
    t,
    changeLocale,
    supportedLocales,
  }
}

