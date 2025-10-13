#!/usr/bin/env node

/**
 * 部署前检查脚本
 * 验证构建产物的完整性和配置正确性
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const projectRoot = path.resolve(__dirname, '..')
const distDir = path.join(projectRoot, 'dist')

console.log('🔍 开始部署前检查...\n')

// 检查项目
const checks = [
  {
    name: '检查构建产物目录',
    check: () => fs.existsSync(distDir),
    error: 'dist 目录不存在，请先运行 npm run build'
  },
  {
    name: '检查入口文件',
    check: () => fs.existsSync(path.join(distDir, 'index.html')),
    error: 'index.html 不存在'
  },
  {
    name: '检查静态资源目录',
    check: () => fs.existsSync(path.join(distDir, 'assets')),
    error: 'assets 目录不存在'
  },
  {
    name: '检查图片资源',
    check: () => fs.existsSync(path.join(distDir, 'images')),
    error: 'images 目录不存在'
  },
  {
    name: '检查 Vercel 配置',
    check: () => fs.existsSync(path.join(projectRoot, 'vercel.json')),
    error: 'vercel.json 配置文件不存在'
  },
  {
    name: '检查 Netlify 配置',
    check: () => fs.existsSync(path.join(projectRoot, 'netlify.toml')),
    error: 'netlify.toml 配置文件不存在'
  },
  {
    name: '检查 GitHub Actions 工作流',
    check: () => fs.existsSync(path.join(projectRoot, '.github/workflows/deploy.yml')),
    error: 'GitHub Actions 工作流文件不存在'
  },
  {
    name: '检查重定向文件',
    check: () => fs.existsSync(path.join(distDir, '_redirects')),
    error: '_redirects 文件不存在'
  }
]

let allPassed = true

// 执行检查
checks.forEach(({ name, check, error }) => {
  const passed = check()
  const status = passed ? '✅' : '❌'
  console.log(`${status} ${name}`)
  
  if (!passed) {
    console.log(`   错误: ${error}`)
    allPassed = false
  }
})

console.log('\n📊 构建产物分析:')

// 分析构建产物
if (fs.existsSync(distDir)) {
  const assetsDir = path.join(distDir, 'assets')
  
  if (fs.existsSync(assetsDir)) {
    const jsDir = path.join(assetsDir, 'js')
    const cssDir = path.join(assetsDir, 'css')
    
    if (fs.existsSync(jsDir)) {
      const jsFiles = fs.readdirSync(jsDir)
      console.log(`📦 JavaScript 文件: ${jsFiles.length} 个`)
      jsFiles.forEach(file => {
        const filePath = path.join(jsDir, file)
        const stats = fs.statSync(filePath)
        const sizeKB = (stats.size / 1024).toFixed(2)
        console.log(`   - ${file}: ${sizeKB} KB`)
      })
    }
    
    if (fs.existsSync(cssDir)) {
      const cssFiles = fs.readdirSync(cssDir)
      console.log(`🎨 CSS 文件: ${cssFiles.length} 个`)
      cssFiles.forEach(file => {
        const filePath = path.join(cssDir, file)
        const stats = fs.statSync(filePath)
        const sizeKB = (stats.size / 1024).toFixed(2)
        console.log(`   - ${file}: ${sizeKB} KB`)
      })
    }
  }
  
  // 检查总大小
  const getTotalSize = (dir) => {
    let totalSize = 0
    const files = fs.readdirSync(dir)
    
    files.forEach(file => {
      const filePath = path.join(dir, file)
      const stats = fs.statSync(filePath)
      
      if (stats.isDirectory()) {
        totalSize += getTotalSize(filePath)
      } else {
        totalSize += stats.size
      }
    })
    
    return totalSize
  }
  
  const totalSize = getTotalSize(distDir)
  const totalSizeMB = (totalSize / 1024 / 1024).toFixed(2)
  console.log(`📏 总大小: ${totalSizeMB} MB`)
}

console.log('\n🚀 部署建议:')

if (allPassed) {
  console.log('✅ 所有检查通过！可以开始部署。')
  console.log('\n📋 部署选项:')
  console.log('1. Vercel: vercel --prod')
  console.log('2. Netlify: netlify deploy --prod --dir=dist')
  console.log('3. GitHub Pages: 推送到 main 分支自动部署')
  console.log('\n📖 详细说明请查看 DEPLOYMENT.md')
} else {
  console.log('❌ 存在问题，请修复后再部署。')
  process.exit(1)
}

console.log('\n✨ 检查完成！')