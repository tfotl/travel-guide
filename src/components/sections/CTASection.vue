<template>
  <section id="cta" class="section-padding bg-gradient-to-br from-china-red via-china-red to-china-gold relative overflow-hidden" role="region" :aria-label="$t('cta.sectionAriaLabel')">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-10" aria-hidden="true">
      <svg class="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decorative grid pattern">
        <defs>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" stroke-width="0.5"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid)" />
      </svg>
    </div>
    
    <div class="container mx-auto px-4 relative z-10">
      <div class="max-w-4xl mx-auto text-center">
        <!-- Main CTA Content -->
        <div class="mb-12">
          <h2 id="cta-heading" class="text-4xl md:text-5xl font-bold text-white mb-6 text-center focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-4 focus:ring-offset-china-red rounded-lg" tabindex="0">
            {{ isVisaVariant ? $t('cta.visa.title') : $t('cta.beta.title') }}
          </h2>
          
          <p class="text-xl text-white/90 mb-8 text-center max-w-2xl mx-auto" aria-describedby="cta-heading">
            {{ isVisaVariant ? $t('cta.visa.subtitle') : $t('cta.beta.subtitle') }}
          </p>
          
          <p class="text-lg text-white/80 mb-12 text-center max-w-xl mx-auto">
            {{ isVisaVariant ? $t('cta.visa.description') : $t('cta.beta.description') }}
          </p>
          
          <!-- Launch Countdown -->
          <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8 inline-block" role="region" aria-labelledby="countdown-label">
            <div class="flex items-center justify-center space-x-2 text-white">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" aria-label="Clock icon">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <span id="countdown-label" class="text-lg font-medium" :aria-label="$t('cta.countdown.ariaLabel', { days: launchCountdown })">
                {{ $t('cta.countdown.text') }}: <strong>{{ launchCountdown }}</strong> {{ $t('cta.countdown.days') }}
              </span>
            </div>
          </div>
        </div>
        
        <!-- Waitlist Form -->
        <div class="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 max-w-2xl mx-auto" role="region" aria-labelledby="waitlist-form-title">
          <h3 id="waitlist-form-title" class="sr-only">{{ $t('cta.form.title') }}</h3>
          <form @submit.prevent="submitForm" class="space-y-6" :aria-describedby="errors.email || errors.country ? 'form-errors' : undefined">
            <!-- Email Input -->
            <div>
              <label for="email-input" class="block text-white text-sm font-medium mb-2 text-left">
                {{ $t('cta.form.email') }} *
              </label>
              <input
                id="email-input"
                v-model="form.email"
                type="email"
                required
                :placeholder="$t('cta.form.emailPlaceholder')"
                class="w-full px-6 py-4 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent text-lg"
                :class="{ 'border-red-300': errors.email }"
                :aria-describedby="errors.email ? 'email-error' : undefined"
                :aria-invalid="errors.email ? 'true' : 'false'"
              />
              <p v-if="errors.email" id="email-error" class="text-red-200 text-sm mt-2 text-left" role="alert">{{ errors.email }}</p>
            </div>
            
            <!-- Country Select -->
            <div>
              <label for="country-select" class="block text-white text-sm font-medium mb-2 text-left">
                {{ $t('cta.form.country') }} *
              </label>
              <select
                id="country-select"
                v-model="form.country"
                required
                class="w-full px-6 py-4 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent text-lg"
                :class="{ 'border-red-300': errors.country }"
                :aria-describedby="errors.country ? 'country-error' : undefined"
                :aria-invalid="errors.country ? 'true' : 'false'"
              >
                <option value="" disabled class="text-gray-900">{{ $t('cta.form.countryPlaceholder') }}</option>
                <option
                  v-for="country in countries"
                  :key="country.code"
                  :value="country.code"
                  class="text-gray-900"
                >
                  {{ country.flag }} {{ country.name }}
                </option>
              </select>
              <p v-if="errors.country" id="country-error" class="text-red-200 text-sm mt-2 text-left" role="alert">{{ errors.country }}</p>
            </div>
            
            <!-- Travel Month (Optional) -->
            <div>
              <label for="travel-month-select" class="block text-white text-sm font-medium mb-2 text-left">
                {{ $t('cta.form.travelMonth') }} ({{ $t('cta.form.optional') }})
              </label>
              <select
                id="travel-month-select"
                v-model="form.travelMonth"
                class="w-full px-6 py-4 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent text-lg"
                :aria-label="$t('cta.form.travelMonthAriaLabel')"
              >
                <option value="" class="text-gray-900">{{ $t('cta.form.travelMonthPlaceholder') }}</option>
                <option
                  v-for="month in months"
                  :key="month.value"
                  :value="month.value"
                  class="text-gray-900"
                >
                  {{ month.label }}
                </option>
              </select>
            </div>
            
            <!-- Submit Button -->
            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full bg-white text-china-red px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-china-red"
              :aria-label="isSubmitting ? $t('cta.form.submittingAriaLabel') : (isVisaVariant ? $t('cta.visa.buttonAriaLabel') : $t('cta.beta.buttonAriaLabel'))"
            >
              <span v-if="isSubmitting" class="flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" role="img" aria-label="Loading spinner">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ $t('cta.form.submitting') }}
              </span>
              <span v-else>
                {{ isVisaVariant ? $t('cta.visa.button') : $t('cta.beta.button') }}
              </span>
            </button>
          </form>
          
          <!-- Privacy Notice -->
          <p class="text-white/70 text-sm mt-6 leading-relaxed">
            <i18n-t keypath="cta.form.privacy" tag="span">
              <template #privacyLink>
                <a href="/privacy" class="text-white underline hover:text-white/80">{{ $t('cta.form.privacyPolicy') }}</a>
              </template>
              <template #termsLink>
                <a href="/terms" class="text-white underline hover:text-white/80">{{ $t('cta.form.termsOfService') }}</a>
              </template>
            </i18n-t>
          </p>
        </div>
        
        <!-- Social Proof -->
        <div class="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center" role="region" aria-labelledby="stats-heading">
          <h3 id="stats-heading" class="sr-only">{{ $t('cta.stats.title') }}</h3>
          <div class="text-white" role="img" :aria-label="$t('cta.stats.waitlistAriaLabel', { count: waitlistCount })">
            <div class="text-3xl font-bold mb-2" aria-hidden="true">{{ waitlistCount.toLocaleString() }}+</div>
            <div class="text-white/80 text-sm" aria-hidden="true">{{ $t('cta.stats.waitlist') }}</div>
          </div>
          <div class="text-white" role="img" :aria-label="$t('cta.stats.countriesAriaLabel')">
            <div class="text-3xl font-bold mb-2" aria-hidden="true">50+</div>
            <div class="text-white/80 text-sm" aria-hidden="true">{{ $t('cta.stats.countries') }}</div>
          </div>
          <div class="text-white" role="img" :aria-label="$t('cta.stats.visaFreeAriaLabel')">
            <div class="text-3xl font-bold mb-2" aria-hidden="true">240h</div>
            <div class="text-white/80 text-sm" aria-hidden="true">{{ $t('cta.stats.visaFree') }}</div>
          </div>
          <div class="text-white" role="img" :aria-label="$t('cta.stats.planningAriaLabel')">
            <div class="text-3xl font-bold mb-2" aria-hidden="true">30s</div>
            <div class="text-white/80 text-sm" aria-hidden="true">{{ $t('cta.stats.planning') }}</div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Success Modal -->
    <div
      v-if="showSuccess"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
      aria-describedby="success-modal-description"
      @click="closeSuccess"
      @keydown.esc="closeSuccess"
    >
      <div
        class="bg-white rounded-3xl p-8 max-w-md w-full text-center"
        role="document"
        @click.stop
      >
        <div class="w-20 h-20 bg-green-100 rounded-full mx-auto mb-6 flex items-center justify-center">
          <svg class="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" aria-label="Success checkmark">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        
        <h3 id="success-modal-title" class="text-2xl font-bold text-gray-900 mb-4">
          {{ $t('cta.success.title') }}
        </h3>
        
        <p id="success-modal-description" class="text-gray-600 mb-6">
          {{ $t('cta.success.message', { position: successData.position }) }}
        </p>
        
        <!-- Share Buttons -->
        <div class="space-y-3 mb-6" role="group" aria-labelledby="share-buttons-label">
          <h4 id="share-buttons-label" class="sr-only">{{ $t('cta.success.shareLabel') }}</h4>
          <button
            @click="shareOnTwitter"
            @keydown.enter="shareOnTwitter"
            @keydown.space.prevent="shareOnTwitter"
            type="button"
            class="w-full bg-blue-500 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            :aria-label="$t('cta.success.shareTwitterAriaLabel')"
          >
            {{ $t('cta.success.shareTwitter') }}
          </button>
          <button
            @click="copyShareLink"
            @keydown.enter="copyShareLink"
            @keydown.space.prevent="copyShareLink"
            type="button"
            class="w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            :aria-label="$t('cta.success.copyLinkAriaLabel')"
          >
            {{ $t('cta.success.copyLink') }}
          </button>
        </div>
        
        <button
          @click="closeSuccess"
          @keydown.enter="closeSuccess"
          @keydown.space.prevent="closeSuccess"
          type="button"
          class="text-gray-500 hover:text-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 px-2 py-1 rounded"
          :aria-label="$t('cta.success.closeAriaLabel')"
        >
          {{ $t('common.close') }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import type { WaitlistForm, Country } from '@/types'

const { t } = useI18n()

// A/B Test: 50% show visa guide variant
const isVisaVariant = ref(Math.random() < 0.5)

const isSubmitting = ref(false)
const showSuccess = ref(false)
const waitlistCount = ref(1847) // This would come from API
const launchCountdown = ref(42) // Days until launch

const form = reactive<WaitlistForm>({
  email: '',
  country: '',
  travelMonth: ''
})

const errors = reactive({
  email: '',
  country: ''
})

const successData = ref({
  position: 0
})

const countries = ref<Country[]>([
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'UK', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬' },
  { code: 'NL', name: 'Netherlands', flag: '🇳🇱' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹' },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷' },
  { code: 'MX', name: 'Mexico', flag: '🇲🇽' },
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'TH', name: 'Thailand', flag: '🇹🇭' },
  { code: 'MY', name: 'Malaysia', flag: '🇲🇾' },
  { code: 'PH', name: 'Philippines', flag: '🇵🇭' },
])

const months = computed(() => [
  { value: '2024-01', label: 'January 2024' },
  { value: '2024-02', label: 'February 2024' },
  { value: '2024-03', label: 'March 2024' },
  { value: '2024-04', label: 'April 2024' },
  { value: '2024-05', label: 'May 2024' },
  { value: '2024-06', label: 'June 2024' },
  { value: '2024-07', label: 'July 2024' },
  { value: '2024-08', label: 'August 2024' },
  { value: '2024-09', label: 'September 2024' },
  { value: '2024-10', label: 'October 2024' },
  { value: '2024-11', label: 'November 2024' },
  { value: '2024-12', label: 'December 2024' },
])

const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

const submitForm = async () => {
  // Reset errors
  errors.email = ''
  errors.country = ''
  
  // Validate form
  if (!validateEmail(form.email)) {
    errors.email = t('cta.form.errors.invalidEmail')
    return
  }
  
  if (!form.country) {
    errors.country = t('cta.form.errors.countryRequired')
    return
  }
  
  isSubmitting.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Mock response
    waitlistCount.value += 1
    successData.value.position = waitlistCount.value
    
    // Track A/B test variant
    console.log('A/B Test Variant:', isVisaVariant.value ? 'visa' : 'beta')
    
    showSuccess.value = true
    
    // Reset form
    Object.assign(form, {
      email: '',
      country: '',
      travelMonth: ''
    })
    
  } catch (error) {
    console.error('Submission failed:', error)
    // Handle error (show toast notification, etc.)
  } finally {
    isSubmitting.value = false
  }
}

const closeSuccess = () => {
  showSuccess.value = false
}

const shareOnTwitter = () => {
  const text = encodeURIComponent(`I just joined the waitlist for the China 240h visa-free trip planner! Can't wait to explore China with smart itinerary planning. Join me: ${window.location.href}`)
  window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank')
}

const copyShareLink = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href)
    // Show success feedback (you could use a toast notification)
    alert('Link copied to clipboard!')
  } catch (error) {
    console.error('Failed to copy link:', error)
  }
}

onMounted(() => {
  // Update countdown daily (in real app, this would be calculated from launch date)
  const updateCountdown = () => {
    const launchDate = new Date('2024-03-15') // Example launch date
    const now = new Date()
    const diffTime = launchDate.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    launchCountdown.value = Math.max(0, diffDays)
  }
  
  updateCountdown()
  
  // Update every hour
  const interval = setInterval(updateCountdown, 3600000)
  
  // Cleanup
  return () => clearInterval(interval)
})
</script>

<style scoped>
/* Background animation */
.bg-gradient-to-br {
  background-size: 400% 400%;
  animation: gradientShift 8s ease infinite;
}

@keyframes gradientShift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

/* Form input focus effects */
input:focus,
select:focus {
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
}

/* Button hover effects */
.hover\:scale-105:hover {
  transform: scale(1.05);
}

/* Success modal animation */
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

/* Stats counter animation */
.text-3xl {
  animation: countUp 2s ease-out;
}

@keyframes countUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Select dropdown styling */
select option {
  background-color: white;
  color: #1f2937;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .grid-cols-4 {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  
  .text-6xl {
    font-size: 2.5rem;
  }
  
  .text-2xl {
    font-size: 1.25rem;
  }
}

/* Loading spinner */
.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Error state styling */
.border-red-300 {
  border-color: #fca5a5;
  box-shadow: 0 0 0 3px rgba(252, 165, 165, 0.3);
}

/* Privacy links hover */
a:hover {
  text-decoration-color: rgba(255, 255, 255, 0.8);
}
</style>