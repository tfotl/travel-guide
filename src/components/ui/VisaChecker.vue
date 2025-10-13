<template>
  <div 
    class="visa-checker bg-white/10 backdrop-blur-custom rounded-2xl p-6 md:p-8 max-w-md mx-auto"
    role="region"
    aria-labelledby="visa-checker-title"
  >
    <h3 
      id="visa-checker-title"
      class="text-xl md:text-2xl font-semibold text-white mb-6 text-center"
    >
      {{ $t('hero.visa.title') }}
    </h3>
    
    <form 
      @submit.prevent="checkVisa" 
      class="space-y-4"
      role="form"
      aria-label="签证检查表单"
    >
      <!-- Nationality Select -->
      <div>
        <label 
          for="nationality-select"
          class="block text-white text-sm font-medium mb-2"
        >
          {{ $t('hero.visa.nationality') }}
        </label>
        <select
          id="nationality-select"
          v-model="form.nationality"
          required
          class="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-china-gold focus:border-transparent"
          aria-describedby="nationality-help"
        >
          <option value="" disabled class="text-gray-900">{{ $t('hero.visa.selectCountry') }}</option>
          <option
            v-for="country in countries"
            :key="country.code"
            :value="country.code"
            class="text-gray-900"
          >
            {{ country.flag }} {{ country.name }}
          </option>
        </select>
        <div id="nationality-help" class="sr-only">
          选择您的国籍以检查签证要求
        </div>
      </div>
      
      <!-- Entry Date -->
      <div>
        <label 
          for="entry-date"
          class="block text-white text-sm font-medium mb-2"
        >
          {{ $t('hero.visa.entryDate') }}
        </label>
        <input
          id="entry-date"
          v-model="form.entryDate"
          type="date"
          required
          :min="today"
          class="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-china-gold focus:border-transparent"
          aria-describedby="entry-date-help"
        />
        <div id="entry-date-help" class="sr-only">
          选择您计划入境中国的日期
        </div>
      </div>
      
      <!-- Entry Port -->
      <div>
        <label 
          for="entry-port"
          class="block text-white text-sm font-medium mb-2"
        >
          {{ $t('hero.visa.port') }}
        </label>
        <select
          id="entry-port"
          v-model="form.port"
          required
          class="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-china-gold focus:border-transparent"
          aria-describedby="entry-port-help"
        >
          <option value="" disabled class="text-gray-900">{{ $t('hero.visa.selectPort') }}</option>
          <option
            v-for="port in entryPorts"
            :key="port.code"
            :value="port.code"
            class="text-gray-900"
          >
            {{ port.name }}
          </option>
        </select>
        <div id="entry-port-help" class="sr-only">
          选择您计划入境的口岸
        </div>
      </div>
      
      <!-- Submit Button -->
      <button
        type="submit"
        :disabled="isChecking"
        class="w-full btn-primary mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
        :aria-label="isChecking ? '正在检查签证要求...' : $t('hero.visa.check')"
      >
        <span v-if="isChecking" class="flex items-center justify-center">
          <svg 
            class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          {{ $t('hero.visa.checking') }}
        </span>
        <span v-else>{{ $t('hero.visa.check') }}</span>
      </button>
    </form>
    
    <!-- Result Modal -->
    <div
      v-if="showResult"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      @click="closeResult"
    >
      <div
        class="bg-white rounded-2xl p-6 max-w-md w-full mx-4"
        @click.stop
      >
        <div class="text-center">
          <div
            :class="[
              'w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center',
              result?.qualified ? 'bg-green-100' : 'bg-red-100'
            ]"
          >
            <svg
              v-if="result?.qualified"
              class="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <svg
              v-else
              class="w-8 h-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </div>
          
          <h4 class="text-xl font-semibold text-gray-900 mb-2">
            {{ result?.qualified ? $t('hero.visa.qualified') : $t('hero.visa.needVisa') }}
          </h4>
          
          <p class="text-gray-600 mb-6">
            {{ result?.message }}
          </p>
          
          <div class="flex gap-3">
            <button
              @click="closeResult"
              @keydown.enter="closeResult"
              @keydown.space.prevent="closeResult"
              type="button"
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              :aria-label="$t('common.closeAriaLabel')"
            >
              {{ $t('common.close') }}
            </button>
            <button
              v-if="result?.qualified"
              @click="tryNow"
              @keydown.enter="tryNow"
              @keydown.space.prevent="tryNow"
              type="button"
              class="flex-1 btn-primary focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-2"
              :aria-label="$t('hero.visa.tryNowAriaLabel')"
            >
              {{ $t('hero.visa.tryNow') }}
            </button>
            <button
              v-else
              @click="requestVisaGuide"
              @keydown.enter="requestVisaGuide"
              @keydown.space.prevent="requestVisaGuide"
              type="button"
              class="flex-1 btn-primary focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-2"
              :aria-label="$t('hero.visa.getGuideAriaLabel')"
            >
              {{ $t('hero.visa.getGuide') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { VisaCheckRequest, VisaCheckResponse, Country } from '@/types'

interface Props {
  onResult?: (result: VisaCheckResponse) => void
}

const props = defineProps<Props>()
const emit = defineEmits<{
  result: [result: VisaCheckResponse]
}>()

const form = ref<VisaCheckRequest>({
  nationality: '',
  entryDate: '',
  port: ''
})

const isChecking = ref(false)
const showResult = ref(false)
const result = ref<VisaCheckResponse | null>(null)

const today = computed(() => {
  return new Date().toISOString().split('T')[0]
})

// Mock data - in real app, this would come from API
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
])

const entryPorts = ref([
  { code: 'PEK', name: 'Beijing Capital International Airport' },
  { code: 'PVG', name: 'Shanghai Pudong International Airport' },
  { code: 'CAN', name: 'Guangzhou Baiyun International Airport' },
  { code: 'SZX', name: 'Shenzhen Bao\'an International Airport' },
  { code: 'CTU', name: 'Chengdu Shuangliu International Airport' },
  { code: 'XIY', name: 'Xi\'an Xianyang International Airport' },
])

// Mock visa eligibility check
const checkVisa = async () => {
  isChecking.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // Mock logic - most countries are eligible for 240h visa-free
    const eligibleCountries = ['US', 'UK', 'CA', 'AU', 'DE', 'FR', 'JP', 'KR', 'SG', 'NL', 'ES', 'IT']
    const qualified = eligibleCountries.includes(form.value.nationality)
    
    result.value = {
      qualified,
      message: qualified 
        ? 'You are eligible for 240-hour visa-free transit in China!'
        : 'You need a visa to enter China. We can help you with the application process.'
    }
    
    showResult.value = true
    
    // Emit result
    emit('result', result.value)
    if (props.onResult) {
      props.onResult(result.value)
    }
    
  } catch (error) {
    console.error('Visa check failed:', error)
    result.value = {
      qualified: false,
      message: 'Unable to check visa requirements. Please try again.'
    }
    showResult.value = true
  } finally {
    isChecking.value = false
  }
}

const closeResult = () => {
  showResult.value = false
}

const tryNow = () => {
  closeResult()
  // Scroll to solution section
  document.getElementById('solution')?.scrollIntoView({ behavior: 'smooth' })
}

const requestVisaGuide = () => {
  closeResult()
  // Scroll to CTA section for email collection
  document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => {
  // Set default entry date to tomorrow
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  form.value.entryDate = tomorrow.toISOString().split('T')[0]
})
</script>

<style scoped>
/* Custom select styling for better visibility on dark background */
select option {
  background-color: white;
  color: #1f2937;
}

/* Date input styling */
input[type="date"]::-webkit-calendar-picker-indicator {
  filter: invert(1);
  cursor: pointer;
}

/* Focus states for accessibility */
select:focus,
input:focus {
  box-shadow: 0 0 0 3px rgba(255, 222, 0, 0.3);
}
</style>