# China 240h - Smart Visa-Free Travel Planner

🇨🇳 **智能240小时免签旅行规划器** - 为外国游客提供中国免签旅行的完整解决方案

## 🌟 项目概述

China 240h 是一个专为享受中国240小时免签政策的外国游客设计的智能旅行规划平台。我们提供个性化的行程规划、实时天气信息、签证资格检查和一键分享功能。

### ✨ 核心功能

- 🕐 **240小时倒计时** - 实时追踪免签时间
- 🛂 **签证资格速测** - 快速检查免签资格
- 🗺️ **智能行程规划** - AI驱动的个性化推荐
- 🌤️ **天气感知推荐** - 基于天气的活动建议
- 📱 **一键社交分享** - 轻松分享旅行体验
- 🌍 **多语言支持** - 支持7种语言

## 🚀 技术栈

- **前端框架**: Vue 3 + TypeScript
- **构建工具**: Vite
- **样式框架**: Tailwind CSS
- **状态管理**: Pinia
- **路由**: Vue Router
- **国际化**: Vue I18n
- **动画**: Lottie + CSS Animations
- **轮播**: Swiper.js
- **工具库**: VueUse

## 📦 项目结构

```
src/
├── components/          # 组件库
│   ├── sections/       # 页面区块组件
│   ├── common/         # 通用组件
│   ├── layout/         # 布局组件
│   └── ui/            # UI组件
├── pages/              # 页面组件
├── router/             # 路由配置
├── store/              # 状态管理
├── types/              # TypeScript类型定义
├── locales/            # 多语言文件
├── services/           # API服务
├── utils/              # 工具函数
└── assets/             # 静态资源
```

## 🛠️ 开发指南

### 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装依赖

```bash
npm install
```

### 开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

### 类型检查

```bash
npm run type-check
```

## 🌍 多语言支持

项目支持以下语言：

- 🇺🇸 English
- 🇨🇳 中文 (简体)
- 🇪🇸 Español
- 🇯🇵 日本語
- 🇰🇷 한국어
- 🇫🇷 Français
- 🇩🇪 Deutsch

### 添加新语言

1. 在 `src/locales/` 目录下创建新的语言文件
2. 在 `src/main.ts` 中注册新语言
3. 在 `FooterSection.vue` 中添加语言选项

## 🎨 设计系统

### 颜色主题

```css
/* 主色调 */
--china-red: #dc2626
--china-gold: #f59e0b

/* 中性色 */
--gray-50: #f9fafb
--gray-900: #111827
```

### 字体

- **主字体**: Inter (英文)
- **中文字体**: Poppins (备选)

### 动画

- **淡入**: fade-in (0.6s)
- **滑入**: slide-up (0.8s)
- **弹跳**: bounce-slow (2s)
- **脉冲**: pulse-slow (3s)

## 📱 响应式设计

- **移动端**: < 768px
- **平板**: 768px - 1024px
- **桌面端**: > 1024px

## 🔧 配置说明

### 环境变量

复制 `.env` 文件并根据需要修改：

```bash
cp .env .env.local
```

主要配置项：

- `VITE_APP_TITLE`: 应用标题
- `VITE_API_BASE_URL`: API基础URL
- `VITE_GA_ID`: Google Analytics ID
- `VITE_WEATHER_API_KEY`: 天气API密钥
- `VITE_MAP_API_KEY`: 地图API密钥

### Tailwind CSS

自定义配置在 `tailwind.config.js` 中：

- 自定义颜色
- 字体配置
- 动画定义
- 响应式断点

## 🧪 测试

```bash
# 单元测试
npm run test:unit

# 集成测试
npm run test:integration

# E2E测试
npm run test:e2e
```

## 📈 性能优化

- **代码分割**: 路由级别的懒加载
- **图片优化**: WebP格式 + 响应式图片
- **字体优化**: 字体预加载
- **CSS优化**: PurgeCSS + 压缩
- **JS优化**: Tree shaking + 压缩

## 🚀 部署

### Vercel (推荐)

```bash
npm run build
vercel --prod
```

### Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### 自定义服务器

```bash
npm run build
# 将 dist/ 目录部署到你的服务器
```

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 代码规范

- 使用 ESLint + Prettier
- 遵循 Vue 3 Composition API 最佳实践
- TypeScript 严格模式
- 组件命名使用 PascalCase
- 文件命名使用 kebab-case

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系我们

- **商务合作**: business@china240h.com
- **技术支持**: support@china240h.com
- **Telegram**: [@china240h](https://t.me/china240h)

## 🙏 致谢

感谢所有为中国240小时免签政策推广做出贡献的开发者和旅行者！

---

**Made with ❤️ for travelers exploring China**