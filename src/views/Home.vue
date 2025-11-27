<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useI18n } from '@/composables/useI18n'
import type { ThemeMode } from '@/utils/theme-adapter'
import type { Locale } from '@/utils/i18n'

const appStore = useAppStore()
const { t, changeLocale, locale: currentLocale } = useI18n()

// 调试用
const isDarkMode = computed(() => appStore.isDark)
const currentTheme = computed(() => appStore.theme)

// 主题选项
const themeOptions = computed(() => [
  { value: 'light' as ThemeMode, label: t('theme.light'), icon: 'sun' },
  { value: 'dark' as ThemeMode, label: t('theme.dark'), icon: 'moon' },
  { value: 'system' as ThemeMode, label: t('theme.system'), icon: 'desktop' },
])

// 语言选项
const localeOptions: { value: Locale; label: string }[] = [
  { value: 'zh-CN', label: '简体中文' },
  { value: 'zh-TW', label: '繁體中文' },
  { value: 'en', label: 'English' },
]

// 当前主题 - 从 store 获取，确保响应式
// const currentTheme = computed(() => appStore.theme) // 移到上面了

// 切换主题
const handleThemeChange = (theme: ThemeMode): void => {
  console.log(`Theme change requested: ${theme}`)
  appStore.setTheme(theme)
  console.log(`After theme change, current theme in store:`, appStore.theme)
}

// 切换语言
const handleLocaleChange = async (locale: Locale): Promise<void> => {
  await changeLocale(locale)
  await appStore.setLocale(locale)
}

// 特性列表（使用 i18n）
const features = computed(() => [
  {
    title: t('features.performance.title'),
    description: t('features.performance.description'),
    icon: 'LightningIcon',
  },
  {
    title: t('features.security.title'),
    description: t('features.security.description'),
    icon: 'ShieldIcon',
  },
  {
    title: t('features.usability.title'),
    description: t('features.usability.description'),
    icon: 'UserIcon',
  },
])

// 统计数据（使用 i18n）
const stats = computed(() => [
  { label: t('stats.users'), value: '10K+' },
  { label: t('stats.companies'), value: '500+' },
  { label: t('stats.availability'), value: '99.9%' },
  { label: t('stats.responseTime'), value: '<100ms' },
])

// 简单的图标组件
const LightningIcon = {
  template:
    '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>',
}
const ShieldIcon = {
  template:
    '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>',
}
const UserIcon = {
  template:
    '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>',
}
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-gray-900" style="min-height: 100vh; padding: 2rem;">
    <div class="container-3xl mx-auto px-4 py-12">
      <!-- Theme & Language Switcher Section -->
      <section class="mb-8 flex justify-center gap-4">
        <!-- Language Switcher -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center space-x-2">
            <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ t('language.label') }}：</span>
            <div class="flex space-x-2">
              <button
                v-for="option in localeOptions"
                :key="option.value"
                @click="handleLocaleChange(option.value)"
                :class="[
                  'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                  currentLocale === option.value
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600',
                ]"
                :title="option.label"
              >
                {{ option.label }}
              </button>
            </div>
          </div>
        </div>

        <!-- Theme Switcher -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-200 dark:border-gray-700">
          <div class="flex items-center space-x-2">
            <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ t('theme.label') }}：</span>
            <div class="flex space-x-2">
              <button
                v-for="option in themeOptions"
                :key="option.value"
                @click="handleThemeChange(option.value)"
                :class="[
                  'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                  currentTheme === option.value
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600',
                ]"
                :title="option.label"
              >
                <font-awesome-icon :icon="option.icon" class="mr-1" />
                {{ option.label }}
              </button>
            </div>
          </div>
          <!-- 调试信息 -->
          <div class="mt-2 text-xs text-gray-500 dark:text-gray-400">
            当前主题: {{ currentTheme }} | 深色模式: {{ isDarkMode ? '是' : '否' }} | HTML类: {{ $el?.ownerDocument?.documentElement?.className }}
          </div>
        </div>
      </section>

      <!-- Hero Section -->
      <section class="text-center mb-16">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
          {{ t('common.welcome') }}
        </h1>
        <p class="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          {{ t('common.subtitle') }}
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <RouterLink
            to="/register"
            class="px-6 py-3 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors font-medium"
          >
            {{ t('common.register') }}
          </RouterLink>
          <RouterLink
            to="/about"
            class="px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md border border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors font-medium"
          >
            {{ t('common.learnMore') }}
          </RouterLink>
        </div>
      </section>

      <!-- Features Section -->
      <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        <div
          v-for="feature in features"
          :key="feature.title"
          class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700"
        >
          <div
            class="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center mb-4"
          >
            <component :is="feature.icon" class="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {{ feature.title }}
          </h3>
          <p class="text-gray-600 dark:text-gray-400">{{ feature.description }}</p>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-16 border border-gray-200 dark:border-gray-700">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div v-for="stat in stats" :key="stat.label">
            <div class="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
              {{ stat.value }}
            </div>
            <div class="text-sm text-gray-600 dark:text-gray-400">{{ stat.label }}</div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
