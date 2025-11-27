<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8"
  >
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
          重置密码
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
          请输入您的邮箱地址，我们将发送重置密码的链接
        </p>
      </div>

      <form class="mt-8 space-y-6" @submit.prevent="handleReset">
        <div class="rounded-md shadow-sm">
          <div>
            <label
              for="email"
              class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
            >
              邮箱地址
            </label>
            <input
              id="email"
              v-model="email"
              type="email"
              required
              class="appearance-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-700 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm bg-white dark:bg-gray-800"
              placeholder="请输入邮箱地址"
            />
          </div>
        </div>

        <div v-if="error" class="rounded-md bg-red-50 dark:bg-red-900 p-4">
          <p class="text-sm text-red-800 dark:text-red-200">{{ error }}</p>
        </div>

        <div v-if="success" class="rounded-md bg-green-50 dark:bg-green-900 p-4">
          <p class="text-sm text-green-800 dark:text-green-200">{{ success }}</p>
        </div>

        <div>
          <button
            type="submit"
            :disabled="loading"
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <span v-if="loading">发送中...</span>
            <span v-else>发送重置链接</span>
          </button>
        </div>

        <div class="text-center">
          <RouterLink
            to="/login"
            class="text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            返回登录
          </RouterLink>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { http } from '@/utils/request'
import { validateEmail } from '@/utils/validate'

const email = ref('')
const loading = ref(false)
const error = ref('')
const success = ref('')

const handleReset = async (): Promise<void> => {
  if (!email.value) {
    error.value = '请输入邮箱地址'
    return
  }

  if (!validateEmail(email.value)) {
    error.value = '请输入有效的邮箱地址'
    return
  }

  loading.value = true
  error.value = ''
  success.value = ''

  try {
    await http.post('/auth/reset-password', { email: email.value })
    success.value = '重置密码链接已发送到您的邮箱，请查收'
    email.value = ''
  } catch (err: any) {
    error.value = err.message || '发送失败，请稍后重试'
  } finally {
    loading.value = false
  }
}
</script>
