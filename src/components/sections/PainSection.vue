<template>
  <section id="pain" class="section-padding bg-gradient-to-b from-gray-50 to-white" role="region" :aria-label="$t('pain.sectionAriaLabel')">
    <div class="container mx-auto px-4">
      <div class="text-center mb-16">
        <h2 id="pain-heading" class="text-4xl md:text-5xl font-bold text-gray-900 mb-6 focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-4 rounded-lg" tabindex="0">
          {{ $t('pain.title') }}
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto" aria-describedby="pain-heading">
          {{ $t('pain.subtitle') }}
        </p>
      </div>
      
      <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto" role="list" :aria-label="$t('pain.painPointsListAriaLabel')">
        <article
          v-for="(pain, index) in painPoints"
          :key="index"
          :ref="(el) => { if (el) painCards[index] = el as HTMLElement }"
          class="pain-card group cursor-pointer focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-4 rounded-2xl transition-all duration-300"
          @mouseenter="handleCardHover(index, true)"
          @mouseleave="handleCardHover(index, false)"
          @focus="handleCardHover(index, true)"
          @blur="handleCardHover(index, false)"
          role="listitem"
          :aria-label="$t('pain.cardAriaLabel', { title: pain.title, description: pain.description })"
          tabindex="0"
          @keydown.enter="handlePainClick(index)"
          @keydown.space.prevent="handlePainClick(index)"
        >
          <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full">
            <div class="text-center">
              <!-- Icon -->
              <div 
                class="w-20 h-20 mx-auto mb-6 text-6xl flex items-center justify-center rounded-full bg-gradient-to-br from-china-red/10 to-china-gold/10 group-hover:scale-110 transition-transform duration-300"
                role="img"
                :aria-label="$t('pain.iconAlt', { title: pain.title })"
              >
                <span aria-hidden="true">{{ pain.icon }}</span>
              </div>
              
              <!-- Title -->
              <h3 class="text-2xl font-bold text-gray-900 mb-4 group-hover:text-china-red transition-colors duration-300">
                {{ pain.title }}
              </h3>
              
              <!-- Description -->
              <p class="text-gray-600 leading-relaxed mb-6">
                {{ pain.description }}
              </p>
              
              <!-- Stats -->
              <div 
                class="bg-gray-50 rounded-lg p-4 group-hover:bg-china-red/5 transition-colors duration-300"
                role="region"
                :aria-label="$t('pain.statsAriaLabel', { stat: pain.stat, label: pain.statLabel })"
              >
                <div class="text-3xl font-bold text-china-red mb-1" aria-hidden="true">
                  {{ pain.stat }}
                </div>
                <div class="text-sm text-gray-500" aria-hidden="true">
                  {{ pain.statLabel }}
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
      
      <!-- Bottom CTA -->
      <div class="text-center mt-16">
        <p class="text-lg text-gray-600 mb-6">
          {{ $t('pain.cta.text') }}
        </p>
        <button
          @click="scrollToSolution"
          @keydown.enter="scrollToSolution"
          @keydown.space.prevent="scrollToSolution"
          class="btn-primary inline-flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-4 rounded-lg transition-all duration-300 hover:scale-105"
          :aria-label="$t('pain.cta.buttonAriaLabel')"
          type="button"
        >
          <span>{{ $t('pain.cta.button') }}</span>
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const painCards = ref<HTMLElement[]>([])
const observer = ref<IntersectionObserver | null>(null)

const painPoints = computed(() => [
  {
    icon: '⏱️',
    title: t('pain.points.time.title'),
    description: t('pain.points.time.description'),
    stat: '240h',
    statLabel: t('pain.points.time.stat')
  },
  {
    icon: '🌧️',
    title: t('pain.points.weather.title'),
    description: t('pain.points.weather.description'),
    stat: '67%',
    statLabel: t('pain.points.weather.stat')
  },
  {
    icon: '🧳',
    title: t('pain.points.language.title'),
    description: t('pain.points.language.description'),
    stat: '89%',
    statLabel: t('pain.points.language.stat')
  }
])

const handleCardHover = (index: number, isHover: boolean) => {
  const card = painCards.value[index]
  if (!card) return
  
  if (isHover) {
    // Add subtle animation on hover
    card.style.transform = 'translateY(-8px) scale(1.02)'
  } else {
    card.style.transform = 'translateY(0) scale(1)'
  }
}

const handlePainClick = (index: number) => {
  // 可以在这里添加点击痛点卡片的逻辑，比如显示详细信息或滚动到解决方案
  console.log(`Pain point ${index} clicked:`, painPoints.value[index].title)
  scrollToSolution()
}

const scrollToSolution = () => {
  document.getElementById('solution')?.scrollIntoView({ 
    behavior: 'smooth',
    block: 'start'
  })
}

const setupIntersectionObserver = () => {
  observer.value = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger animation for each card
          setTimeout(() => {
            entry.target.classList.add('animate-slide-up')
          }, index * 200)
        }
      })
    },
    {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }
  )
  
  // Observe all pain cards
  painCards.value.forEach(card => {
    if (card) {
      observer.value?.observe(card)
    }
  })
}

onMounted(() => {
  setupIntersectionObserver()
})

onUnmounted(() => {
  observer.value?.disconnect()
})
</script>

<style scoped>
.pain-card {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.pain-card.animate-slide-up {
  opacity: 1;
  transform: translateY(0);
}

/* Enhanced hover effects */
.pain-card:hover .bg-white {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
}

/* Icon animation */
.pain-card:hover .w-20 {
  animation: bounce-slow 2s infinite;
}

/* Gradient background animation */
.pain-card:hover .bg-gradient-to-br {
  background: linear-gradient(135deg, rgba(220, 38, 38, 0.15), rgba(245, 158, 11, 0.15));
}

/* Stats highlight animation */
.pain-card:hover .text-china-red {
  animation: pulse-slow 2s infinite;
}

@keyframes bounce-slow {
  0%, 20%, 53%, 80%, 100% {
    transform: translate3d(0, 0, 0) scale(1.1);
  }
  40%, 43% {
    transform: translate3d(0, -8px, 0) scale(1.15);
  }
  70% {
    transform: translate3d(0, -4px, 0) scale(1.12);
  }
  90% {
    transform: translate3d(0, -2px, 0) scale(1.11);
  }
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .pain-card {
    margin-bottom: 2rem;
  }
  
  .pain-card:hover {
    transform: translateY(-4px) scale(1.01);
  }
}
</style>