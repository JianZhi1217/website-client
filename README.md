# JianZhi Website

[![Vue](https://img.shields.io/badge/Vue-3.5.22-4FC08D.svg)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.0-3178C6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF.svg)](https://vite.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.17-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

一个现代化的全栈网站应用，基于 Vue 3 + TypeScript + Vite 构建，集成了主题切换、多语言支持、响应式设计等先进特性。

## ✨ 功能特性

### 🎨 主题系统
- **三种主题模式**：浅色模式、深色模式、跟随系统
- **无缝切换**：无闪烁的主题切换体验
- **持久化存储**：自动保存用户主题偏好
- **系统跟随**：自动适应系统深色模式设置

### 🌍 多语言支持
- **三种语言**：简体中文、繁体中文、English
- **动态切换**：实时语言切换，无需刷新页面
- **持久化存储**：自动保存用户语言偏好
- **完整覆盖**：所有界面文本均支持多语言

### 📱 响应式设计
- **移动优先**：完全适配移动端设备
- **自适应布局**：智能适配不同屏幕尺寸
- **触控友好**：优化移动端交互体验

### 🔐 用户认证
- **登录注册**：完整的用户认证流程
- **路由守卫**：基于角色的页面访问控制
- **状态管理**：Pinia 状态管理，数据持久化

### 🎯 现代化架构
- **Vue 3 Composition API**：使用最新的 Vue 3 组合式 API
- **TypeScript**：完整的类型安全支持
- **组件化设计**：高度可复用的组件架构
- **路由系统**：Vue Router 4，支持嵌套路由和守卫

## 🚀 技术栈

### 前端框架
- **Vue 3.5.22** - 渐进式 JavaScript 框架
- **TypeScript 5.9.0** - JavaScript 的超集，提供类型安全
- **Vite 7.2.4** - 下一代前端构建工具

### UI & 样式
- **Tailwind CSS 4.1.17** - 实用优先的 CSS 框架
- **@fortawesome/fontawesome-svg-core** - 图标库
- **PostCSS** - CSS 处理工具

### 状态管理 & 路由
- **Pinia** - Vue 3 官方状态管理库
- **Vue Router 4** - Vue 官方路由管理器

### 开发工具
- **ESLint** - JavaScript/TypeScript 代码检查
- **Prettier** - 代码格式化
- **Vue TSC** - Vue TypeScript 类型检查

## 📁 项目结构

```
src/
├── api/                    # API 接口
│   └── user.ts
├── assets/                 # 静态资源
│   ├── icons/             # 图标组件
│   ├── images/            # 图片资源
│   └── styles/            # 样式文件
├── components/            # 全局组件
│   ├── common/           # 通用组件
│   └── layout/           # 布局组件
│       ├── Header.vue    # 页面头部
│       ├── Sidebar.vue   # 侧边栏
│       └── Footer.vue    # 页面底部
├── composables/          # Vue 组合式函数
│   ├── useAuth.ts       # 认证相关
│   ├── useI18n.ts       # 国际化
│   └── useTable.ts      # 表格相关
├── layouts/             # 布局模板
│   ├── DefaultLayout.vue # 默认布局
│   └── EmptyLayout.vue   # 空布局
├── locales/             # 语言包
│   ├── zh-CN.ts        # 简体中文
│   ├── zh-TW.ts        # 繁体中文
│   └── en.ts           # 英文
├── router/              # 路由配置
│   └── index.ts
├── stores/              # 状态管理
│   ├── app.ts          # 应用状态
│   └── user.ts         # 用户状态
├── types/               # TypeScript 类型定义
│   ├── api.ts          # API 类型
│   ├── index.ts        # 全局类型
│   └── user.ts         # 用户类型
├── utils/               # 工具函数
│   ├── format.ts       # 格式化工具
│   ├── i18n.ts         # 国际化工具
│   ├── rem-adapter.ts  # 响应式适配
│   ├── request.ts      # HTTP 请求
│   ├── theme-adapter.ts # 主题适配
│   └── validate.ts     # 验证工具
└── views/               # 页面组件
    ├── auth/           # 认证页面
    │   ├── Login.vue
    │   ├── Register.vue
    │   └── ResetPassword.vue
    ├── Dashboard.vue   # 仪表盘
    ├── Home.vue        # 首页
    ├── Profile.vue     # 用户资料
    ├── Settings.vue    # 设置页面
    └── NotFound.vue    # 404 页面
```

## 🛠️ 安装和运行

### 环境要求
- Node.js 20.19.0 或更高版本
- npm 或 yarn 或 pnpm

### 安装依赖
```bash
npm install
```

### 开发环境运行
```bash
npm run dev
```
访问 `http://localhost:5173` 查看应用。

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

### 代码检查和格式化
```bash
# 代码检查
npm run lint

# 类型检查
npm run type-check

# 代码格式化
npm run format
```

## 🎨 主题切换使用说明

### 手动切换主题
1. 在首页右上角找到主题切换区域
2. 点击对应的按钮切换主题：
   - **☀️ 浅色**：纯白色背景，深色文字
   - **🌙 深色**：深灰色背景，浅色文字
   - **🖥️ 跟随系统**：自动跟随系统深色模式设置

### 系统跟随模式
当选择"跟随系统"模式时，应用会：
- 自动检测系统的深色模式设置
- 当系统切换时自动调整主题
- 无需手动操作，始终保持与系统一致

## 🌍 多语言使用说明

### 切换语言
1. 在首页右上角找到语言切换区域
2. 点击对应的语言按钮：
   - **简体中文**：简体中文界面
   - **繁體中文**：繁体中文界面
   - **English**：英文界面

### 语言持久化
- 选择的语言会自动保存到本地存储
- 刷新页面或重新打开应用时会保持上次选择的语言

## 📱 响应式适配

项目完全支持响应式设计：
- **桌面端**：完整的功能展示和导航
- **平板端**：适配的布局和交互
- **移动端**：优化的移动端体验，折叠导航菜单

## 🔧 开发指南

### 代码规范
- 使用 ESLint 进行代码检查
- 使用 Prettier 进行代码格式化
- 遵循 Vue 3 Composition API 最佳实践
- 使用 TypeScript 进行类型检查

### 组件开发
- 所有组件使用 Vue 3 Composition API
- 使用 `<script setup>` 语法糖
- 遵循单文件组件规范
- 使用 TypeScript 提供类型安全

### 样式开发
- 使用 Tailwind CSS 进行样式开发
- 支持深色模式，使用 `dark:` 前缀
- 使用 CSS 变量进行主题定制
- 遵循移动优先的响应式设计原则

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request

### 开发环境设置
1. 克隆仓库后安装依赖
2. 运行 `npm run dev` 启动开发服务器
3. 运行 `npm run lint` 检查代码规范
4. 运行 `npm run type-check` 进行类型检查

## 📄 许可证

本项目基于 MIT 许可证开源 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [Vue.js](https://vuejs.org/) - 渐进式 JavaScript 框架
- [Vite](https://vite.dev/) - 下一代前端构建工具
- [Tailwind CSS](https://tailwindcss.com/) - 实用优先的 CSS 框架
- [TypeScript](https://www.typescriptlang.org/) - JavaScript 的超集
- [VueUse](https://vueuse.org/) - Vue Composition API 工具集

## 📞 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 [Issue](https://github.com/your-username/jianzhi-website/issues)
- 发送邮件至 contact@example.com

---

⭐ 如果这个项目对你有帮助，请给它一个 Star！