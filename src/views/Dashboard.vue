<script setup lang="ts">
const stats = [
  { label: '总用户数', value: '1,234' },
  { label: '今日访问', value: '567' },
  { label: '总收入', value: '¥12,345' },
  { label: '订单数', value: '89' },
]
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <div class="container-3xl mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">仪表盘</h1>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-elevation-2"
        >
          <div class="text-sm text-gray-600 dark:text-gray-400 mb-2">{{ stat.label }}</div>
          <div class="text-2xl font-bold text-gray-900 dark:text-white">{{ stat.value }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
