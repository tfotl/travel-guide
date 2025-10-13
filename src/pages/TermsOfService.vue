<template>
  <div class="terms-of-service-page min-h-screen bg-gray-50 py-12">
    <!-- SEO Head -->
    <SEOHead 
      :title="$t('termsOfService.title')"
      :description="$t('termsOfService.acceptance.content')"
      type="article"
    />
    
    <div class="container mx-auto px-4 max-w-4xl">
      <div class="bg-white rounded-3xl shadow-lg p-8 md:p-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-8">{{ $t('terms.title') }}</h1>
        
        <div class="prose prose-lg max-w-none">
          <p class="text-gray-600 mb-8">
            {{ $t('terms.lastUpdated') }}: {{ lastUpdated }}
          </p>
          
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">{{ $t('terms.sections.acceptance.title') }}</h2>
            <p class="text-gray-700 leading-relaxed">
              {{ $t('terms.sections.acceptance.content') }}
            </p>
          </section>
          
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">{{ $t('terms.sections.services.title') }}</h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              {{ $t('terms.sections.services.content') }}
            </p>
            <ul class="list-disc list-inside text-gray-700 space-y-2">
              <li>{{ $t('terms.sections.services.items.planning') }}</li>
              <li>{{ $t('terms.sections.services.items.visaCheck') }}</li>
              <li>{{ $t('terms.sections.services.items.weather') }}</li>
              <li>{{ $t('terms.sections.services.items.recommendations') }}</li>
            </ul>
          </section>
          
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">{{ $t('terms.sections.userResponsibilities.title') }}</h2>
            <p class="text-gray-700 leading-relaxed">
              {{ $t('terms.sections.userResponsibilities.content') }}
            </p>
          </section>
          
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">{{ $t('terms.sections.disclaimer.title') }}</h2>
            <p class="text-gray-700 leading-relaxed">
              {{ $t('terms.sections.disclaimer.content') }}
            </p>
          </section>
          
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">{{ $t('terms.sections.limitation.title') }}</h2>
            <p class="text-gray-700 leading-relaxed">
              {{ $t('terms.sections.limitation.content') }}
            </p>
          </section>
          
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">{{ $t('terms.sections.modifications.title') }}</h2>
            <p class="text-gray-700 leading-relaxed">
              {{ $t('terms.sections.modifications.content') }}
            </p>
          </section>
          
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4">{{ $t('terms.sections.contact.title') }}</h2>
            <p class="text-gray-700 leading-relaxed">
              {{ $t('terms.sections.contact.content') }}
              <a href="mailto:legal@china240h.com" class="text-china-red hover:underline">legal@china240h.com</a>
            </p>
          </section>
        </div>
        
        <div class="mt-12 pt-8 border-t border-gray-200">
          <router-link
            to="/"
            class="inline-flex items-center text-china-red hover:text-china-red/80 transition-colors"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            {{ $t('common.backToHome') }}
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SEOHead from '@/components/common/SEOHead.vue'

const { } = useI18n()

const lastUpdated = '2024-01-15'
</script>