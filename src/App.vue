<template>
  <div id="app" class="min-h-screen">
    <!-- 跳过链接 - 无障碍功能 -->
    <a 
      href="#main-content" 
      class="skip-link"
      @click="skipToMainContent"
    >
      {{ $t('accessibility.skipToMain') }}
    </a>
    
    <!-- 主要内容区域 -->
    <main id="main-content" tabindex="-1">
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

onMounted(() => {
  // Set initial locale from localStorage or browser preference
  const savedLocale = localStorage.getItem('locale')
  const browserLocale = navigator.language.split('-')[0]
  
  if (savedLocale) {
    locale.value = savedLocale
  } else if (['en', 'zh', 'es', 'ja', 'ko', 'fr', 'de'].includes(browserLocale)) {
    locale.value = browserLocale
    localStorage.setItem('locale', browserLocale)
  }
})

const skipToMainContent = () => {
  const mainContent = document.getElementById('main-content')
  if (mainContent) {
    mainContent.focus()
    mainContent.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<style>
/* Global styles are imported in main.ts */
</style>