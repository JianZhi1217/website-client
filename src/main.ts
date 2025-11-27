import './style.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

// 引入Font Awesome核心库
import { library } from '@fortawesome/fontawesome-svg-core'
// 引入需要使用的图标包
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
// 引入Vue Font Awesome组件
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

import App from '@/App.vue'
import router from '@/router'
import { initRemAdapter } from '@/utils/rem-adapter'
import { initTheme } from '@/utils/theme-adapter'
import { initI18n } from '@/utils/i18n'
import { useAppStore } from '@/stores/app'
import { useUserStore } from '@/stores/user'

// 移除这里的主题初始化，避免频闪
// 主题已经在 index.html 中初始化过了

// 初始化 rem 适配
initRemAdapter()

// 初始化 i18n（异步，但不阻塞应用启动）
initI18n().catch((err) => {
  console.error('Failed to initialize i18n:', err)
})

// 将图标添加到库中
library.add(fas, far, fab)

const app = createApp(App)

const pinia = createPinia()
app.use(pinia)
app.use(router)

// 初始化 stores
const appStore = useAppStore()
const userStore = useUserStore()
appStore.init()
userStore.init()

app.component('font-awesome-icon', FontAwesomeIcon)

app.mount('#app')
