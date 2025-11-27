<script setup lang="ts">
import { computed } from 'vue'
import { useAuth } from '@/composables/useAuth'

const { currentUser } = useAuth()
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <div class="container-3xl mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">个人中心</h1>
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-elevation-2 p-6">
        <div v-if="currentUser" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >用户名</label
            >
            <p class="text-gray-900 dark:text-white">{{ currentUser.username }}</p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >邮箱</label
            >
            <p class="text-gray-900 dark:text-white">{{ currentUser.email }}</p>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >角色</label
            >
            <p class="text-gray-900 dark:text-white">{{ currentUser.role }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
