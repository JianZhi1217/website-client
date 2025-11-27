<script setup lang="ts">
const technologies = ['Vue 3', 'TypeScript', 'Vite', 'TailwindCSS', 'Pinia', 'Vue Router']
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <div class="container-3xl mx-auto px-4 py-12">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-8">关于我们</h1>

        <div class="prose prose-lg dark:prose-invert max-w-none">
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 dark:text-white mb-4">公司简介</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
              我们是一家专注于为企业提供云端服务解决方案的科技公司。我们致力于通过创新的技术和优质的服务，
              帮助企业实现数字化转型，提升业务效率。
            </p>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 dark:text-white mb-4">我们的使命</h2>
            <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
              让每一个企业都能轻松享受云端服务带来的便利，通过技术创新推动行业发展。
            </p>
          </section>

          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 dark:text-white mb-4">技术栈</h2>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div
                v-for="tech in technologies"
                :key="tech"
                class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-elevation-1 text-center"
              >
                <span class="text-gray-900 dark:text-white font-medium">{{ tech }}</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>
