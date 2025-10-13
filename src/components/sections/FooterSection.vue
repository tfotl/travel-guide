<template>
  <footer class="bg-gray-900 text-white relative overflow-hidden" role="contentinfo" aria-labelledby="footer-heading">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-5" aria-hidden="true">
      <svg class="w-full h-full" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decorative dot pattern">
        <g fill="none" fill-rule="evenodd">
          <g fill="currentColor" fill-opacity="0.4">
            <circle cx="30" cy="30" r="2"/>
            <circle cx="10" cy="10" r="1"/>
            <circle cx="50" cy="10" r="1"/>
            <circle cx="10" cy="50" r="1"/>
            <circle cx="50" cy="50" r="1"/>
          </g>
        </g>
      </svg>
    </div>
    
    <div class="container mx-auto px-4 py-16 relative z-10">
      <!-- Main Footer Content -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <!-- Brand & Description -->
        <div class="lg:col-span-2" role="region" aria-labelledby="brand-heading">
          <div class="flex items-center mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-china-red to-china-gold rounded-xl flex items-center justify-center mr-4" aria-hidden="true">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" aria-label="Clock icon">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <div>
              <h3 id="brand-heading" class="text-2xl font-bold">China 240h</h3>
              <p class="text-gray-400 text-sm">{{ $t('footer.tagline') }}</p>
            </div>
          </div>
          
          <p class="text-gray-300 mb-6 max-w-md leading-relaxed">
            {{ $t('footer.description') }}
          </p>
          
          <!-- App Store Buttons -->
          <div class="flex flex-col sm:flex-row gap-4" role="group" aria-labelledby="download-buttons-label">
            <h4 id="download-buttons-label" class="sr-only">{{ $t('footer.download.title') }}</h4>
            <button
              @click="downloadApp('ios')"
              @keydown.enter="downloadApp('ios')"
              @keydown.space.prevent="downloadApp('ios')"
              class="flex items-center bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-xl transition-colors group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              :aria-label="$t('footer.download.iosAriaLabel')"
            >
              <svg class="w-8 h-8 mr-3" viewBox="0 0 24 24" fill="currentColor" role="img" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <div class="text-left" aria-hidden="true">
                <div class="text-xs text-gray-400">{{ $t('footer.download.available') }}</div>
                <div class="text-sm font-semibold">App Store</div>
              </div>
            </button>
            
            <button
              @click="downloadApp('android')"
              @keydown.enter="downloadApp('android')"
              @keydown.space.prevent="downloadApp('android')"
              class="flex items-center bg-gray-800 hover:bg-gray-700 px-6 py-3 rounded-xl transition-colors group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              :aria-label="$t('footer.download.androidAriaLabel')"
            >
              <svg class="w-8 h-8 mr-3" viewBox="0 0 24 24" fill="currentColor" role="img" aria-hidden="true">
                <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1518-.5972.416.416 0 00-.5972.1518l-2.0223 3.5046C15.5889 8.2231 13.8588 7.8098 12 7.8098s-3.5889.4133-5.1765 1.0316L4.8012 5.3368a.4161.4161 0 00-.5972-.1518.416.416 0 00-.1518.5972L6.0495 9.3214C2.9836 11.3825 1.0417 14.5667 1.0417 18.2083h21.9166c0-3.6416-1.9419-6.8258-5.0078-8.8869"/>
              </svg>
              <div class="text-left" aria-hidden="true">
                <div class="text-xs text-gray-400">{{ $t('footer.download.getOn') }}</div>
                <div class="text-sm font-semibold">Google Play</div>
              </div>
            </button>
          </div>
        </div>
        
        <!-- Quick Links -->
        <nav aria-labelledby="quick-links-heading">
          <h4 id="quick-links-heading" class="text-lg font-semibold mb-6">{{ $t('footer.quickLinks.title') }}</h4>
          <ul class="space-y-3" role="list">
            <li>
              <a 
                href="#hero" 
                @click="scrollToSection('hero')" 
                class="text-gray-300 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 rounded"
                :aria-label="$t('footer.quickLinks.homeAriaLabel')"
              >
                {{ $t('footer.quickLinks.home') }}
              </a>
            </li>
            <li>
              <a 
                href="#features" 
                @click="scrollToSection('features')" 
                class="text-gray-300 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 rounded"
                :aria-label="$t('footer.quickLinks.featuresAriaLabel')"
              >
                {{ $t('footer.quickLinks.features') }}
              </a>
            </li>
            <li>
              <a 
                href="#solution" 
                @click="scrollToSection('solution')" 
                class="text-gray-300 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 rounded"
                :aria-label="$t('footer.quickLinks.demoAriaLabel')"
              >
                {{ $t('footer.quickLinks.demo') }}
              </a>
            </li>
            <li>
              <button 
                @click="downloadPressKit" 
                class="text-gray-300 hover:text-white transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 rounded"
                :aria-label="$t('footer.quickLinks.pressKitAriaLabel')"
              >
                {{ $t('footer.quickLinks.pressKit') }}
              </button>
            </li>
          </ul>
        </nav>
        
        <!-- Contact & Legal -->
        <nav aria-labelledby="contact-legal-heading">
          <h4 id="contact-legal-heading" class="text-lg font-semibold mb-6">{{ $t('footer.contact.title') }}</h4>
          <ul class="space-y-3" role="list">
            <li>
              <a 
                href="mailto:business@china240h.com" 
                class="text-gray-300 hover:text-white transition-colors flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 rounded"
                :aria-label="$t('footer.contact.emailAriaLabel')"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                {{ $t('footer.contact.email') }}
              </a>
            </li>
            <li>
              <a 
                href="https://t.me/china240h" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="text-gray-300 hover:text-white transition-colors flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 rounded"
                :aria-label="$t('footer.contact.telegramAriaLabel')"
              >
                <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24" role="img" aria-hidden="true">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
                {{ $t('footer.contact.telegram') }}
              </a>
            </li>
            <li>
              <a 
                href="/privacy" 
                class="text-gray-300 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 rounded"
                :aria-label="$t('footer.legal.privacyAriaLabel')"
              >
                {{ $t('footer.legal.privacy') }}
              </a>
            </li>
            <li>
              <a href="/terms" class="text-gray-300 hover:text-white transition-colors">
                {{ $t('footer.legal.terms') }}
              </a>
            </li>
          </ul>
        </nav>
      </div>
      
      <!-- Language Selector & Social Media -->
      <div class="border-t border-gray-800 pt-8">
        <div class="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <!-- Language Selector -->
          <div class="flex items-center space-x-4" role="region" aria-labelledby="language-selector-label">
            <label id="language-selector-label" for="language-select" class="text-gray-400 text-sm">{{ $t('footer.languages') }}:</label>
            <div class="relative">
              <select
                id="language-select"
                v-model="currentLocale"
                @change="changeLanguage"
                class="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-china-red focus:border-transparent appearance-none pr-8"
                :aria-label="$t('footer.language.selectAriaLabel')"
              >
                <option
                  v-for="lang in languages"
                  :key="lang.code"
                  :value="lang.code"
                >
                  {{ lang.flag }} {{ lang.name }}
                </option>
              </select>
              <svg class="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>
          </div>
          
          <!-- Social Media Links -->
          <div class="flex items-center space-x-6" role="region" aria-labelledby="social-media-label">
            <span id="social-media-label" class="text-gray-400 text-sm hidden md:block">{{ $t('footer.social.follow') }}:</span>
            <nav class="flex space-x-4" role="list" aria-labelledby="social-media-heading">
              <h4 id="social-media-heading" class="sr-only">{{ $t('footer.social.title') }}</h4>
              <a
                v-for="social in socialLinks"
                :key="social.name"
                :href="social.url"
                target="_blank"
                rel="noopener noreferrer"
                class="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-lg flex items-center justify-center transition-colors group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                :aria-label="$t(`footer.social.${social.name.toLowerCase()}AriaLabel`)"
              >
                <component :is="social.icon" class="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" aria-hidden="true" />
              </a>
            </nav>
          </div>
        </div>
        
        <!-- Copyright -->
        <div class="mt-8 pt-8 border-t border-gray-800 text-center" role="region" aria-labelledby="copyright-heading">
          <h4 id="copyright-heading" class="sr-only">{{ $t('footer.copyright.title') }}</h4>
          <p class="text-gray-400 text-sm">
            {{ $t('footer.copyright.text', { year: currentYear }) }}
          </p>
          <p class="text-gray-500 text-xs mt-2">
            {{ $t('footer.copyright.disclaimer') }}
          </p>
        </div>
      </div>
    </div>
    
    <!-- Press Kit Download Modal -->
    <div
      v-if="showPressKit"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      @click="closePressKit"
      @keydown.esc="closePressKit"
      role="dialog"
      aria-modal="true"
      aria-labelledby="press-kit-modal-title"
      aria-describedby="press-kit-modal-description"
    >
      <div
        class="bg-white rounded-3xl p-8 max-w-md w-full"
        @click.stop
        role="document"
      >
        <div class="text-center mb-6">
          <div class="w-16 h-16 bg-china-red rounded-full mx-auto mb-4 flex items-center justify-center" aria-hidden="true">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" aria-label="Download icon">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
          </div>
          <h3 id="press-kit-modal-title" class="text-2xl font-bold text-gray-900 mb-2">
            {{ $t('footer.pressKit.title') }}
          </h3>
          <p id="press-kit-modal-description" class="text-gray-600">
            {{ $t('footer.pressKit.description') }}
          </p>
        </div>
        
        <div class="space-y-3 mb-6" role="list" aria-labelledby="press-kit-contents-heading">
          <h4 id="press-kit-contents-heading" class="sr-only">{{ $t('footer.pressKit.contentsTitle') }}</h4>
          <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg" role="listitem">
            <span class="text-sm text-gray-700">{{ $t('footer.pressKit.contents.logos') }}</span>
            <span class="text-xs text-gray-500">PNG, SVG</span>
          </div>
          <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg" role="listitem">
            <span class="text-sm text-gray-700">{{ $t('footer.pressKit.contents.screenshots') }}</span>
            <span class="text-xs text-gray-500">JPG, PNG</span>
          </div>
          <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg" role="listitem">
            <span class="text-sm text-gray-700">{{ $t('footer.pressKit.contents.video') }}</span>
            <span class="text-xs text-gray-500">MP4</span>
          </div>
          <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg" role="listitem">
            <span class="text-sm text-gray-700">{{ $t('footer.pressKit.contents.pressRelease') }}</span>
            <span class="text-xs text-gray-500">PDF</span>
          </div>
        </div>
        
        <div class="flex space-x-3" role="group" aria-labelledby="press-kit-actions-label">
          <h4 id="press-kit-actions-label" class="sr-only">{{ $t('footer.pressKit.actionsTitle') }}</h4>
          <button
            @click="downloadPressKitFile"
            @keydown.enter="downloadPressKitFile"
            @keydown.space.prevent="downloadPressKitFile"
            type="button"
            class="flex-1 bg-china-red text-white px-6 py-3 rounded-xl font-medium hover:bg-china-red/90 transition-colors focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-2"
            :aria-label="$t('footer.pressKit.downloadAriaLabel')"
          >
            {{ $t('footer.pressKit.download') }}
          </button>
          <button
            @click="closePressKit"
            @keydown.enter="closePressKit"
            @keydown.space.prevent="closePressKit"
            type="button"
            class="px-6 py-3 text-gray-500 hover:text-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded"
            :aria-label="$t('footer.pressKit.cancelAriaLabel')"
          >
            {{ $t('common.cancel') }}
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

const currentLocale = ref(locale.value)
const showPressKit = ref(false)
const currentYear = new Date().getFullYear()

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
]

// Social media icons as inline SVG components
const TwitterIcon = {
  template: `
    <svg fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
    </svg>
  `
}

const InstagramIcon = {
  template: `
    <svg fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-2.508 0-4.541-2.033-4.541-4.541s2.033-4.541 4.541-4.541 4.541 2.033 4.541 4.541-2.033 4.541-4.541 4.541zm7.058 0c-2.508 0-4.541-2.033-4.541-4.541s2.033-4.541 4.541-4.541 4.541 2.033 4.541 4.541-2.033 4.541-4.541 4.541z"/>
    </svg>
  `
}

const TikTokIcon = {
  template: `
    <svg fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
    </svg>
  `
}

const XiaohongshuIcon = {
  template: `
    <svg fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169-.234-.44-.234-.61 0l-1.518 2.1c-.169.234-.169.615 0 .85l1.518 2.1c.169.234.44.234.61 0l1.518-2.1c.169-.234.169-.615 0-.85l-1.518-2.1zm-11.136 0c-.169-.234-.44-.234-.61 0l-1.518 2.1c-.169.234-.169.615 0 .85l1.518 2.1c.169.234.44.234.61 0l1.518-2.1c.169-.234.169-.615 0-.85l-1.518-2.1zm5.568-2.16c-.169-.234-.44-.234-.61 0l-1.518 2.1c-.169.234-.169.615 0 .85l1.518 2.1c.169.234.44.234.61 0l1.518-2.1c.169-.234.169-.615 0-.85l-1.518-2.1z"/>
    </svg>
  `
}

const socialLinks = [
  {
    name: 'Twitter',
    url: 'https://twitter.com/china240h',
    icon: TwitterIcon
  },
  {
    name: 'Instagram',
    url: 'https://instagram.com/china240h',
    icon: InstagramIcon
  },
  {
    name: 'TikTok',
    url: 'https://tiktok.com/@china240h',
    icon: TikTokIcon
  },
  {
    name: 'Xiaohongshu',
    url: 'https://xiaohongshu.com/china240h',
    icon: XiaohongshuIcon
  }
]

const changeLanguage = () => {
  locale.value = currentLocale.value
  localStorage.setItem('preferred-language', currentLocale.value)
  
  // Update document title and meta tags
  document.title = t('common.siteTitle')
  
  // Update HTML lang attribute
  document.documentElement.lang = currentLocale.value
}

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

const downloadApp = (platform: 'ios' | 'android') => {
  // For now, just show a coming soon message
  alert(t('footer.download.comingSoon'))
  
  // Track download intent
  console.log(`Download intent: ${platform}`)
}

const downloadPressKit = () => {
  showPressKit.value = true
}

const closePressKit = () => {
  showPressKit.value = false
}

const downloadPressKitFile = () => {
  // In production, this would trigger actual file download
  const link = document.createElement('a')
  link.href = '/press-kit/china240h-press-kit.zip'
  link.download = 'china240h-press-kit.zip'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  
  closePressKit()
  
  // Track press kit download
  console.log('Press kit downloaded')
}

onMounted(() => {
  // Load saved language preference
  const savedLanguage = localStorage.getItem('preferred-language')
  if (savedLanguage && languages.some(lang => lang.code === savedLanguage)) {
    currentLocale.value = savedLanguage
    locale.value = savedLanguage
  }
})
</script>

<style scoped>
/* Custom select styling */
select {
  background-image: none;
}

/* Hover effects for social links */
.group:hover .group-hover\:text-white {
  color: white;
}

/* App store button hover effects */
.group:hover {
  transform: translateY(-2px);
}

/* Language selector focus */
select:focus {
  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.3);
}

/* Modal animations */
.fixed {
  animation: fadeIn 0.3s ease-out;
}

.bg-white.rounded-3xl {
  animation: slideUp 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Link hover effects */
a:hover {
  text-decoration: none;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .grid-cols-4 {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .lg\:col-span-2 {
    grid-column: span 1;
  }
  
  .flex-col.sm\:flex-row {
    flex-direction: column;
  }
  
  .space-x-4 > * + * {
    margin-left: 0;
    margin-top: 1rem;
  }
}

/* Press kit modal content styling */
.bg-gray-50 {
  border: 1px solid #f3f4f6;
}

/* Social media icon hover effects */
.w-10.h-10:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* Copyright text styling */
.text-gray-500 {
  line-height: 1.4;
}

/* Background pattern animation */
.absolute.inset-0 svg {
  animation: float 6s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Button transitions */
button, a {
  transition: all 0.3s ease;
}

/* Focus states for accessibility */
button:focus,
a:focus,
select:focus {
  outline: 2px solid #dc2626;
  outline-offset: 2px;
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .text-gray-400 {
    color: #9ca3af;
  }
  
  .text-gray-300 {
    color: #d1d5db;
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>