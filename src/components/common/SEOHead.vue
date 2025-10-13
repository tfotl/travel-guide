<template>
  <!-- This component doesn't render anything visible -->
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string
  image?: string
  type?: string
  url?: string
}

const props = withDefaults(defineProps<SEOProps>(), {
  title: '',
  description: '',
  keywords: '',
  image: '/og-image.svg',
  type: 'website',
  url: ''
})

const { t, locale } = useI18n()
const route = useRoute()

const siteTitle = computed(() => t('seo.siteTitle'))
const siteDescription = computed(() => t('seo.siteDescription'))
const siteKeywords = computed(() => t('seo.keywords'))

const fullTitle = computed(() => {
  if (props.title) {
    return `${props.title} | ${siteTitle.value}`
  }
  return siteTitle.value
})

const description = computed(() => props.description || siteDescription.value)
const keywords = computed(() => props.keywords || siteKeywords.value)
const currentUrl = computed(() => props.url || `https://china240h.com${route.path}`)

useHead({
  title: fullTitle,
  meta: [
    { name: 'description', content: description },
    { name: 'keywords', content: keywords },
    { name: 'robots', content: 'index, follow' },
    { name: 'author', content: 'China 240h Team' },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:image', content: props.image },
    { property: 'og:url', content: currentUrl },
    { property: 'og:type', content: props.type },
    { property: 'og:locale', content: locale.value === 'zh' ? 'zh_CN' : 'en_US' },
    { property: 'og:site_name', content: 'China 240h' },
    { property: 'twitter:card', content: 'summary_large_image' },
    { property: 'twitter:title', content: fullTitle },
    { property: 'twitter:description', content: description },
    { property: 'twitter:image', content: props.image },
    { property: 'twitter:creator', content: '@china240h' }
  ],
  link: [
    { rel: 'canonical', href: currentUrl }
  ],
  htmlAttrs: {
    lang: locale.value
  }
})
</script>