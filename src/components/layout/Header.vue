<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { useAuth } from '@/composables/useAuth'

const appStore = useAppStore()
const { isAuthenticated, currentUser, logout } = useAuth()

const showUserMenu = ref(false)

const toggleSidebar = (): void => {
  appStore.toggleSidebar()
}

const handleLogout = async (): Promise<void> => {
  await logout()
  showUserMenu.value = false
}

// 点击外部关闭菜单的指令
// const vClickOutside = {
//   mounted(el: HTMLElement, binding: any) {
//     el.clickOutsideEvent = (event: MouseEvent) => {
//       if (!(el === event.target || el.contains(event.target as Node))) {
//         binding.value()
//       }
//     }
//     document.addEventListener('click', el.clickOutsideEvent)
//   },
//   unmounted(el: any) {
//     document.removeEventListener('click', el.clickOutsideEvent)
//   },
// }
</script>

<template>
  <header class="bg-white dark:bg-gray-900 shadow-lg sticky top-0 z-sticky border-b border-gray-200 dark:border-gray-700">
    <div class="container-3xl mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <div class="flex items-center">
          <button @click="toggleSidebar"
            class="lg:hidden p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <RouterLink to="/" class="flex items-center space-x-2">
            <img src="@/assets/logo.svg" alt="Logo" class="h-8 w-8" />
            <span class="text-xl font-bold text-gray-900 dark:text-white">JianZhi`Website</span>
          </RouterLink>
        </div>

        <!-- Navigation -->
        <nav v-if="false" class="hidden md:flex items-center space-x-4">
          <RouterLink to="/"
            class="px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            active-class="bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400">
            首页
          </RouterLink>
          <RouterLink to="/about"
            class="px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            active-class="bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400">
            关于
          </RouterLink>
        </nav>

        <!-- User Actions -->
        <div class="flex items-center space-x-4">
          <!-- Theme Toggle -->


          <!-- From Uiverse.io by Yaya12085 -->
          <!-- <div class="radio-inputs">
            <label class="radio">
              <input type="radio" name="radio" checked="">
              <span class="name">HTML</span>
            </label>
            <label class="radio">
              <input type="radio" name="radio">
              <span class="name">React</span>
            </label>
                
            <label class="radio">
              <input type="radio" name="radio">
              <span class="name">Vue</span>
            </label>
          </div> -->

          <!-- <div
            class="w-32 flex justify-around bg-[#EEE] box-border shadow-[0_0_0px_1px_rgba(0,0,0,0.06)] text-sm p-1 rounded-lg">
            <div
              class="flex flex-auto cursor-pointer items-center justify-center text-slate-700 transition-all duration-[0.15s] ease-[ease-in-out] px-0 py-2 rounded-lg border-[none]">
              <font-awesome-icon icon="sun" class="cursor-pointer w-5 h-5 bg-white font-semibold" />
            </div>
            <div
              class="flex flex-auto cursor-pointer items-center justify-center text-slate-700 transition-all duration-[0.15s] ease-[ease-in-out] px-0 py-2 rounded-lg border-[none]">
              <font-awesome-icon icon="moon" class="cursor-pointer w-5 h-5 bg-white font-semibold" />
            </div>
            <div
              class="flex flex-auto cursor-pointer items-center justify-center text-slate-700 transition-all duration-[0.15s] ease-[ease-in-out] px-0 py-2 rounded-lg border-[none]">
              <font-awesome-icon icon="desktop" class="cursor-pointer w-5 h-5 bg-white font-semibold" />
            </div>
          </div> -->




          <!-- User Menu -->
          <div v-if="isAuthenticated" class="relative">
            <button @click="showUserMenu = !showUserMenu"
              class="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <img v-if="currentUser?.avatar" :src="currentUser.avatar"
                :alt="currentUser.nickname || currentUser.username" class="w-8 h-8 rounded-full" />
              <span class="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-300">
                {{ currentUser?.nickname || currentUser?.username || '用户' }}
              </span>
              <svg class="w-4 h-4 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <!-- Dropdown Menu -->
            <div v-if="showUserMenu" v-click-outside="() => (showUserMenu = false)"
              class="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-elevation-4 z-dropdown">
              <div class="py-1">
                <RouterLink to="/profile"
                  class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  @click="showUserMenu = false">
                  个人中心
                </RouterLink>
                <RouterLink to="/settings"
                  class="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  @click="showUserMenu = false">
                  设置
                </RouterLink>
                <hr class="my-1 border-gray-200 dark:border-gray-700" />
                <button @click="handleLogout"
                  class="block w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                  退出登录
                </button>
              </div>
            </div>
          </div>

          <!-- Login Button -->
          <!-- <RouterLink v-else to="/login"
            class="px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors text-sm font-medium">
            登录
          </RouterLink> -->
        </div>
      </div>
    </div>
  </header>
</template>
