<script setup lang="ts">
import { computed } from 'vue'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
const isDark = computed(() => appStore.isDark)

// 主题切换已移至首页
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <div class="container-3xl mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">设置</h1>
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-elevation-2 p-6 space-y-6">
        <div>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-4">主题设置</h2>
          <p class="text-gray-600 dark:text-gray-400">
            主题切换功能已移至首页，您可以在首页右上角切换主题模式。
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
