<script setup lang="ts">
import { RouterView } from 'vue-router'
import Header from '@/components/layout/Header.vue'
import Sidebar from '@/components/layout/Sidebar.vue'
import Footer from '@/components/layout/Footer.vue'
import { useAppStore } from '@/stores/app'
import { computed } from 'vue'

const appStore = useAppStore()
const sidebarCollapsed = computed(() => appStore.sidebarCollapsed)
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <Header />
    <div class="flex flex-1">
      <Sidebar />
      <main :class="['flex-1 transition-all duration-300', 'lg:ml-64', sidebarCollapsed ? 'ml-0' : '']">
        <RouterView />
      </main>
    </div>
    <Footer />
  </div>
</template>

<style scoped>
/* 组件特定样式 */
</style>

