<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import EmptyLayout from '@/layouts/EmptyLayout.vue'

const route = useRoute()

// 根据路由meta选择layout，默认为default
const layout = computed(() => {
  const layoutName = (route.meta.layout as string) || 'default'
  return layoutName === 'empty' ? EmptyLayout : DefaultLayout
})
</script>

<template>
  <component :is="layout" />
</template>

<style scoped>
/* 组件特定样式 */
</style>
