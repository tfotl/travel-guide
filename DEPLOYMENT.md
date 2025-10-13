# 部署指南 (Deployment Guide)

本文档提供了中国240小时免签旅游指南项目的完整部署指南，包括多种部署平台的配置和最佳实践。

## 📋 目录

- [项目概述](#项目概述)
- [构建准备](#构建准备)
- [部署选项](#部署选项)
  - [Vercel 部署](#vercel-部署)
  - [Netlify 部署](#netlify-部署)
  - [GitHub Pages 部署](#github-pages-部署)
- [性能优化](#性能优化)
- [环境变量](#环境变量)
- [故障排除](#故障排除)

## 🚀 项目概述

这是一个基于 Vue 3 + TypeScript + Vite 构建的单页应用程序（SPA），具有以下特性：

- **技术栈**: Vue 3, TypeScript, Vite, Tailwind CSS
- **多语言支持**: Vue I18n (中文/英文)
- **响应式设计**: 移动端优先
- **性能优化**: 代码分割、懒加载、资源压缩
- **SEO 友好**: Meta 标签优化、结构化数据

## 🔧 构建准备

### 环境要求

- Node.js >= 18.0.0
- npm >= 8.0.0 或 pnpm >= 7.0.0

### 本地构建测试

```bash
# 安装依赖
npm install

# 类型检查
npm run type-check

# 代码检查
npm run lint

# 构建项目
npm run build

# 预览构建结果
npm run preview
```

### 构建产物

构建完成后，`dist` 目录包含：

```
dist/
├── assets/
│   ├── css/           # 样式文件
│   ├── js/            # JavaScript 文件
│   ├── img/           # 图片资源
│   └── fonts/         # 字体文件
├── index.html         # 入口文件
└── favicon.ico        # 网站图标
```

## 🌐 部署选项

### Vercel 部署

#### 自动部署（推荐）

1. **连接 GitHub 仓库**
   - 访问 [Vercel Dashboard](https://vercel.com/dashboard)
   - 点击 "New Project"
   - 选择 GitHub 仓库
   - Vercel 会自动检测到 `vercel.json` 配置

2. **配置项目**
   ```json
   {
     "name": "china-240h-visa-free",
     "framework": "vite",
     "buildCommand": "npm run build",
     "outputDirectory": "dist"
   }
   ```

3. **环境变量**
   - 在 Vercel Dashboard 中设置环境变量
   - `NODE_ENV=production`

#### 手动部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel --prod
```

#### 特性

- ✅ 自动 HTTPS
- ✅ 全球 CDN
- ✅ 自动构建
- ✅ 预览部署
- ✅ 性能监控

### Netlify 部署

#### 自动部署（推荐）

1. **连接 GitHub 仓库**
   - 访问 [Netlify Dashboard](https://app.netlify.com/)
   - 点击 "New site from Git"
   - 选择 GitHub 仓库

2. **构建设置**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: `18`

3. **配置文件**
   - `netlify.toml` 已配置完成
   - `public/_redirects` 处理 SPA 路由

#### 手动部署

```bash
# 安装 Netlify CLI
npm install -g netlify-cli

# 登录
netlify login

# 部署
netlify deploy --prod --dir=dist
```

#### 特性

- ✅ 自动 HTTPS
- ✅ 全球 CDN
- ✅ 表单处理
- ✅ 无服务器函数
- ✅ A/B 测试

### GitHub Pages 部署

#### 自动部署

1. **启用 GitHub Pages**
   - 进入仓库 Settings > Pages
   - Source 选择 "GitHub Actions"

2. **工作流配置**
   - `.github/workflows/deploy.yml` 已配置完成
   - 推送到 `main` 分支自动触发部署

3. **自定义域名**（可选）
   ```
   # 在 public 目录创建 CNAME 文件
   echo "your-domain.com" > public/CNAME
   ```

#### 手动部署

```bash
# 构建项目
npm run build

# 部署到 gh-pages 分支
npm install -g gh-pages
gh-pages -d dist
```

#### 特性

- ✅ 免费托管
- ✅ 自动构建
- ✅ 自定义域名
- ✅ HTTPS 支持

## ⚡ 性能优化

### 构建优化

项目已配置以下优化：

1. **代码分割**
   - Vue 核心库单独打包
   - 第三方库按功能分组
   - 路由级别的懒加载

2. **资源压缩**
   - JavaScript/CSS 压缩
   - 图片优化
   - Gzip 压缩

3. **缓存策略**
   - 静态资源长期缓存
   - HTML 文件短期缓存

### 运行时优化

1. **图片优化**
   ```html
   <!-- 使用 WebP 格式 -->
   <img src="image.webp" alt="description" loading="lazy">
   ```

2. **字体优化**
   ```css
   /* 字体预加载 */
   @font-face {
     font-family: 'CustomFont';
     font-display: swap;
   }
   ```

3. **预加载关键资源**
   ```html
   <link rel="preload" href="/assets/critical.css" as="style">
   ```

## 🔐 环境变量

### 生产环境变量

```bash
# 基础配置
NODE_ENV=production
VITE_APP_TITLE=China 240h Visa-Free Guide
VITE_APP_DESCRIPTION=Your ultimate guide to China's 240-hour visa-free policy

# API 配置（如果需要）
VITE_API_BASE_URL=https://api.china240h.com
VITE_API_KEY=your-api-key

# 分析工具（可选）
VITE_GA_ID=G-XXXXXXXXXX
VITE_HOTJAR_ID=your-hotjar-id
```

### 平台特定配置

#### Vercel
```bash
# vercel.json 中已配置
NODE_ENV=production
```

#### Netlify
```bash
# netlify.toml 中已配置
NODE_ENV=production
NODE_VERSION=18
```

#### GitHub Pages
```yaml
# .github/workflows/deploy.yml 中已配置
NODE_ENV: production
```

## 🔍 故障排除

### 常见问题

#### 1. 构建失败

```bash
# 清理缓存
rm -rf node_modules package-lock.json
npm install

# 检查 TypeScript 错误
npm run type-check

# 检查代码规范
npm run lint
```

#### 2. 路由 404 错误

确保 SPA 重定向配置正确：

**Vercel**: `vercel.json` 中的 routes 配置
**Netlify**: `_redirects` 文件
**GitHub Pages**: 404.html 重定向

#### 3. 静态资源加载失败

检查资源路径配置：

```typescript
// vite.config.ts
export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? '/your-repo-name/' : '/',
})
```

#### 4. 环境变量未生效

确保变量名以 `VITE_` 开头：

```bash
# ✅ 正确
VITE_API_URL=https://api.example.com

# ❌ 错误
API_URL=https://api.example.com
```

### 性能问题

#### 1. 首屏加载慢

- 检查 bundle 大小
- 启用代码分割
- 优化图片资源

#### 2. 运行时性能差

- 使用 Vue DevTools 分析
- 检查内存泄漏
- 优化组件渲染

### 调试工具

```bash
# 分析 bundle 大小
npm install -g webpack-bundle-analyzer
npx vite-bundle-analyzer

# 性能测试
npm install -g lighthouse
lighthouse https://your-site.com

# 可访问性测试
npm install -g @axe-core/cli
axe https://your-site.com
```

## 📊 监控和分析

### 推荐工具

1. **性能监控**
   - Google PageSpeed Insights
   - GTmetrix
   - WebPageTest

2. **用户分析**
   - Google Analytics
   - Hotjar
   - Microsoft Clarity

3. **错误监控**
   - Sentry
   - LogRocket
   - Bugsnag

### 关键指标

- **Core Web Vitals**
  - LCP (Largest Contentful Paint) < 2.5s
  - FID (First Input Delay) < 100ms
  - CLS (Cumulative Layout Shift) < 0.1

- **其他指标**
  - TTFB (Time to First Byte) < 600ms
  - FCP (First Contentful Paint) < 1.8s
  - TTI (Time to Interactive) < 3.8s

## 🚀 部署清单

部署前请确认：

- [ ] 代码已通过所有测试
- [ ] TypeScript 类型检查通过
- [ ] ESLint 检查通过
- [ ] 构建成功且无警告
- [ ] 本地预览功能正常
- [ ] 环境变量已配置
- [ ] 域名和 SSL 证书已设置
- [ ] 监控和分析工具已集成
- [ ] 备份和回滚策略已准备

## 📞 支持

如果在部署过程中遇到问题，请：

1. 查看本文档的故障排除部分
2. 检查平台官方文档
3. 在项目仓库提交 Issue
4. 联系开发团队

---

**最后更新**: 2024年1月
**文档版本**: 1.0.0