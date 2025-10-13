<template>
  <section id="features" class="section-padding bg-gradient-to-b from-gray-50 to-white" role="region" :aria-label="$t('features.sectionAriaLabel')">
    <div class="container mx-auto px-4">
      <div class="text-center mb-16">
        <h2 id="features-heading" class="text-4xl md:text-5xl font-bold text-gray-900 mb-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 rounded" tabindex="0">
          {{ $t('features.title') }}
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto" aria-describedby="features-heading">
          {{ $t('features.subtitle') }}
        </p>
      </div>
      
      <!-- Desktop Grid -->
      <div class="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto" role="list">
        <article
          v-for="(feature, index) in features"
          :key="index"
          class="feature-card group cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-2xl transition-all duration-200"
          @mouseenter="handleFeatureHover(index, true)"
          @mouseleave="handleFeatureHover(index, false)"
          @focus="handleFeatureHover(index, true)"
          @blur="handleFeatureHover(index, false)"
          role="listitem"
          :aria-labelledby="`feature-title-${index}`"
          :aria-describedby="`feature-desc-${index}`"
          tabindex="0"
          @keydown.enter="handleFeatureClick(index)"
          @keydown.space.prevent="handleFeatureClick(index)"
        >
          <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full">
            <div class="text-center">
              <!-- Icon Container -->
              <div class="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-china-red/10 to-china-gold/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 relative" role="img" :aria-label="feature.iconAlt">
                <div class="text-4xl" aria-hidden="true">{{ feature.icon }}</div>
                
                <!-- Lottie Animation Placeholder -->
                <div
                  v-if="hoveredFeature === index"
                  class="absolute inset-0 rounded-full bg-gradient-to-br from-china-red/20 to-china-gold/20 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <div class="w-12 h-12 rounded-full bg-china-red/30 animate-ping"></div>
                </div>
              </div>
              
              <!-- Title -->
              <h3 :id="`feature-title-${index}`" class="text-xl font-bold text-gray-900 mb-4 group-hover:text-china-red transition-colors duration-300">
                {{ feature.title }}
              </h3>
              
              <!-- Description -->
              <p :id="`feature-desc-${index}`" class="text-gray-600 leading-relaxed mb-6 text-sm">
                {{ feature.description }}
              </p>
              
              <!-- Feature Demo -->
              <div class="bg-gray-50 rounded-lg p-4 group-hover:bg-china-red/5 transition-colors duration-300" role="region" :aria-label="$t('features.demoAriaLabel', { feature: feature.title })">
                <component :is="feature.component" :feature="feature" />
              </div>
            </div>
          </div>
        </article>
      </div>
      
      <!-- Mobile Swiper -->
      <div class="md:hidden">
        <div 
           class="swiper-container overflow-hidden"
           role="region"
           :aria-label="$t('features.mobileCarouselAriaLabel')"
           aria-live="polite"
           @keydown="handleKeyNavigation"
           tabindex="0"
         >
          <div class="flex space-x-4 pb-4" style="width: max-content;" role="list">
            <article
              v-for="(feature, index) in features"
              :key="index"
              class="w-80 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-2xl transition-all duration-200"
              role="listitem"
              :aria-labelledby="`mobile-feature-title-${index}`"
              :aria-describedby="`mobile-feature-desc-${index}`"
              tabindex="0"
              @keydown.enter="handleFeatureClick(index)"
              @keydown.space.prevent="handleFeatureClick(index)"
            >
              <div class="bg-white rounded-2xl p-6 shadow-lg h-full">
                <div class="text-center">
                  <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-china-red/10 to-china-gold/10 flex items-center justify-center" role="img" :aria-label="feature.iconAlt">
                    <div class="text-3xl" aria-hidden="true">{{ feature.icon }}</div>
                  </div>
                  <h3 :id="`mobile-feature-title-${index}`" class="text-lg font-bold text-gray-900 mb-3">{{ feature.title }}</h3>
                  <p :id="`mobile-feature-desc-${index}`" class="text-gray-600 text-sm mb-4">{{ feature.description }}</p>
                  <div class="bg-gray-50 rounded-lg p-3" role="region" :aria-label="$t('features.demoAriaLabel', { feature: feature.title })">
                    <component :is="feature.component" :feature="feature" />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
        
        <!-- Navigation Dots -->
        <div 
          class="flex justify-center space-x-2 mt-6"
          role="tablist"
          aria-label="Feature carousel navigation"
        >
          <button
            v-for="(_, index) in features"
            :key="index"
            @click="currentSlide = index"
            @keydown.enter="currentSlide = index"
            @keydown.space.prevent="currentSlide = index"
            class="w-2 h-2 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-2"
            :class="currentSlide === index ? 'bg-china-red' : 'bg-gray-300'"
            role="tab"
            :aria-selected="currentSlide === index"
            :aria-label="`Go to feature ${index + 1}: ${features[index].title}`"
            :tabindex="currentSlide === index ? 0 : -1"
            type="button"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, defineComponent, h } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const hoveredFeature = ref<number | null>(null)
const currentSlide = ref(0)

// Feature demo components
const TimeAwareDemo = defineComponent({
  props: ['feature'],
  setup() {
    const timeLeft = ref(194) // hours
    const progress = computed(() => (timeLeft.value / 240) * 100)
    
    return () => h('div', { class: 'space-y-2' }, [
      h('div', { class: 'flex justify-between text-xs text-gray-600' }, [
        h('span', '240h Visa-Free'),
        h('span', `${timeLeft.value}h left`)
      ]),
      h('div', { class: 'w-full bg-gray-200 rounded-full h-2' }, [
        h('div', {
          class: 'bg-gradient-to-r from-china-red to-china-gold h-2 rounded-full transition-all duration-500',
          style: `width: ${progress.value}%`
        })
      ]),
      h('div', { class: 'text-xs text-china-red font-medium' }, 'Auto-adjusts activities')
    ])
  }
})

const WeatherFirstDemo = defineComponent({
  props: ['feature'],
  setup() {
    const isRaining = ref(true)
    
    return () => h('div', { class: 'space-y-2' }, [
      h('div', { class: 'flex items-center justify-center space-x-2 mb-2' }, [
        h('span', { class: 'text-lg' }, isRaining.value ? '🌧️' : '☀️'),
        h('span', { class: 'text-xs text-gray-600' }, isRaining.value ? 'Rainy' : 'Sunny')
      ]),
      h('div', { class: 'text-xs text-gray-600 text-center' }, 
        isRaining.value ? 'Indoor activities suggested' : 'Outdoor activities available'
      ),
      h('button', {
        class: 'text-xs text-china-red hover:underline mt-1 focus:outline-none focus:ring-1 focus:ring-china-red rounded px-1',
        onClick: () => isRaining.value = !isRaining.value,
        'aria-label': `Toggle weather condition. Currently ${isRaining.value ? 'rainy' : 'sunny'}`,
        type: 'button'
      }, 'Toggle Weather')
    ])
  }
})

const VisaSafeDemo = defineComponent({
  props: ['feature'],
  setup() {
    const daysLeft = ref(8)
    const alertLevel = computed(() => {
      if (daysLeft.value <= 2) return 'high'
      if (daysLeft.value <= 5) return 'medium'
      return 'low'
    })
    
    const alertColor = computed(() => {
      switch (alertLevel.value) {
        case 'high': return 'text-red-600'
        case 'medium': return 'text-yellow-600'
        default: return 'text-green-600'
      }
    })
    
    return () => h('div', { class: 'space-y-2' }, [
      h('div', { class: 'flex items-center justify-center space-x-2' }, [
        h('svg', {
          class: `w-4 h-4 ${alertColor.value}`,
          fill: 'none',
          stroke: 'currentColor',
          viewBox: '0 0 24 24'
        }, [
          h('path', {
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            'stroke-width': '2',
            d: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
          })
        ]),
        h('span', { class: `text-xs font-medium ${alertColor.value}` }, `${daysLeft.value} days left`)
      ]),
      h('div', { class: 'text-xs text-gray-600 text-center' }, 'Overstay protection active'),
      h('div', { class: 'text-xs text-china-red text-center' }, 'Auto-alerts enabled')
    ])
  }
})

const OneClickShareDemo = defineComponent({
  props: ['feature'],
  setup() {
    const isExporting = ref(false)
    
    const exportItinerary = async () => {
      isExporting.value = true
      await new Promise(resolve => setTimeout(resolve, 1000))
      isExporting.value = false
    }
    
    return () => h('div', { class: 'space-y-2' }, [
      h('div', { class: 'grid grid-cols-2 gap-2' }, [
        h('button', {
          class: 'text-xs bg-china-red/10 text-china-red px-2 py-1 rounded hover:bg-china-red/20 transition-colors focus:outline-none focus:ring-1 focus:ring-china-red disabled:opacity-50 disabled:cursor-not-allowed',
          onClick: exportItinerary,
          disabled: isExporting.value,
          'aria-label': isExporting.value ? 'Exporting itinerary as PDF' : 'Export itinerary as PDF',
          type: 'button'
        }, isExporting.value ? 'Exporting...' : 'PDF'),
        h('button', {
          class: 'text-xs bg-china-gold/10 text-china-gold px-2 py-1 rounded hover:bg-china-gold/20 transition-colors focus:outline-none focus:ring-1 focus:ring-china-gold disabled:opacity-50 disabled:cursor-not-allowed',
          onClick: exportItinerary,
          disabled: isExporting.value,
          'aria-label': isExporting.value ? 'Exporting itinerary as image' : 'Export itinerary as image',
          type: 'button'
        }, isExporting.value ? 'Exporting...' : 'Image')
      ]),
      h('div', { class: 'text-xs text-gray-600 text-center' }, 'Share with friends'),
      h('div', { class: 'text-xs text-china-red text-center' }, 'One-click export')
    ])
  }
})

const features = computed(() => [
  {
    icon: '⏰',
    title: t('features.items.timeAware.title'),
    description: t('features.items.timeAware.description'),
    iconAlt: t('features.items.timeAware.iconAlt'),
    component: TimeAwareDemo
  },
  {
    icon: '🌦️',
    title: t('features.items.weatherFirst.title'),
    description: t('features.items.weatherFirst.description'),
    iconAlt: t('features.items.weatherFirst.iconAlt'),
    component: WeatherFirstDemo
  },
  {
    icon: '🔒',
    title: t('features.items.visaSafe.title'),
    description: t('features.items.visaSafe.description'),
    iconAlt: t('features.items.visaSafe.iconAlt'),
    component: VisaSafeDemo
  },
  {
    icon: '📤',
    title: t('features.items.oneClick.title'),
    description: t('features.items.oneClick.description'),
    iconAlt: t('features.items.oneClick.iconAlt'),
    component: OneClickShareDemo
  }
])

const handleFeatureHover = (index: number, isHover: boolean) => {
  hoveredFeature.value = isHover ? index : null
}

const handleKeyNavigation = (event: KeyboardEvent) => {
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    currentSlide.value = currentSlide.value > 0 ? currentSlide.value - 1 : features.value.length - 1
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    currentSlide.value = currentSlide.value < features.value.length - 1 ? currentSlide.value + 1 : 0
  }
}

const handleFeatureClick = (index: number) => {
  // 可以在这里添加点击功能卡片的逻辑，比如显示详细信息
  console.log(`Feature ${index} clicked:`, features.value[index].title)
}
</script>

<style scoped>
.feature-card {
  opacity: 0;
  transform: translateY(30px);
  animation: slideUp 0.6s ease-out forwards;
}

.feature-card:nth-child(1) { animation-delay: 0.1s; }
.feature-card:nth-child(2) { animation-delay: 0.2s; }
.feature-card:nth-child(3) { animation-delay: 0.3s; }
.feature-card:nth-child(4) { animation-delay: 0.4s; }

@keyframes slideUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Enhanced hover effects */
.feature-card:hover .bg-white {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
}

/* Icon animation on hover */
.feature-card:hover .w-20 {
  animation: bounce-slow 2s infinite;
}

/* Mobile swiper styling */
.swiper-container {
  padding-left: 1rem;
  padding-right: 1rem;
}

/* Scrollbar for mobile swiper */
.swiper-container::-webkit-scrollbar {
  display: none;
}

.swiper-container {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .feature-card {
    animation: none;
    opacity: 1;
    transform: none;
  }
}

/* Demo component animations */
.bg-gradient-to-r {
  transition: width 0.5s ease-in-out;
}

/* Button hover effects in demos */
button:hover {
  transform: scale(1.05);
  transition: transform 0.2s ease;
}

/* Progress bar animation */
@keyframes progressFill {
  from { width: 0%; }
  to { width: var(--progress); }
}

/* Weather icon animation */
@keyframes weatherBounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}

.text-lg:hover {
  animation: weatherBounce 1s ease-in-out;
}
</style>