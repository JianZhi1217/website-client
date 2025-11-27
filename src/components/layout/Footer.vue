<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
  <footer class="bg-gray-50 dark:bg-black border-t border-gray-200 dark:border-gray-700 mt-auto">
    <div class="container-3xl mx-auto px-4 py-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Company Info -->
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">关于我们</h3>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">快速链接</h3>
          <ul class="space-y-2">
            <li>
              <RouterLink
                to="/"
                class="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                首页
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/about"
                class="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                关于我们
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/contact"
                class="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                联系我们
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">联系我们</h3>
          <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li>邮箱: contact@gmail.com</li>
            <li>电话: 400-123-4567</li>
            <li>地址: 北京市朝阳区xxx街道xxx号</li>
          </ul>
        </div>
      </div>

      <div
        class="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-600 dark:text-gray-400"
      >
        <p>&copy; {{ currentYear }}</p>
      </div>
    </div>
  </footer>
</template>
