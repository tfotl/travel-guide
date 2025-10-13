<template>
  <section id="solution" class="section-padding bg-gradient-to-b from-white to-gray-50" role="region" aria-labelledby="solution-heading">
    <div class="container mx-auto px-4">
      <div class="text-center mb-16">
        <h2 id="solution-heading" class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          {{ $t('solution.title') }}
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          {{ $t('solution.subtitle') }}
        </p>
        
        <!-- Time Usage Display -->
        <div 
          class="inline-flex items-center bg-china-red/10 rounded-full px-6 py-3 mb-8"
          role="status"
          :aria-label="$t('solution.timeUsageAriaLabel', { used: currentItinerary.totalTime, total: '240h' })"
        >
          <svg class="w-5 h-5 text-china-red mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <span class="text-china-red font-semibold" aria-hidden="true">
            {{ $t('solution.timeUsed') }}: {{ currentItinerary.totalTime }} / 240h
          </span>
        </div>
      </div>
      
      <div class="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
        <!-- Itinerary Timeline -->
        <div class="space-y-6">
          <div class="flex items-center justify-between mb-6">
            <h3 id="itinerary-title" class="text-2xl font-bold text-gray-900">
              {{ currentItinerary.title }}
            </h3>
            <button
              @click="shuffleItinerary"
              @keydown.enter="shuffleItinerary"
              @keydown.space.prevent="shuffleItinerary"
              :disabled="shuffleCount >= 3 || isShuffling"
              class="btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              :aria-label="$t('solution.shuffleAriaLabel', { remaining: 3 - shuffleCount })"
              :aria-describedby="isShuffling ? 'shuffle-status' : undefined"
            >
              <svg v-if="isShuffling" class="animate-spin w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" role="img" aria-hidden="true">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span :id="isShuffling ? 'shuffle-status' : undefined">
                {{ isShuffling ? $t('solution.generating') : `${$t('solution.shuffle')} (${3 - shuffleCount} ${$t('solution.left')})` }}
              </span>
            </button>
          </div>
          
          <!-- Timeline -->
          <div class="relative" role="list" aria-labelledby="itinerary-title" aria-label="Travel itinerary timeline">
            <div class="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-china-red to-china-gold" aria-hidden="true"></div>
            
            <div
              v-for="(day, dayIndex) in currentItinerary.days"
              :key="dayIndex"
              class="relative mb-8 last:mb-0"
              role="listitem"
              :aria-labelledby="`day-${dayIndex}-header`"
            >
              <!-- Day Header -->
              <div class="flex items-center mb-4">
                <div 
                  class="w-16 h-16 bg-china-red rounded-full flex items-center justify-center text-white font-bold text-lg relative z-10"
                  role="img"
                  :aria-label="$t('solution.dayBadgeAriaLabel', { day: dayIndex + 1 })"
                >
                  <span aria-hidden="true">D{{ dayIndex + 1 }}</span>
                </div>
                <div class="ml-4">
                  <h4 :id="`day-${dayIndex}-header`" class="text-lg font-semibold text-gray-900">{{ day.date }}</h4>
                  <p class="text-gray-600">{{ day.theme }}</p>
                </div>
              </div>
              
              <!-- Activities -->
              <div 
                class="ml-20 space-y-3"
                role="list"
                :aria-label="$t('solution.activitiesAriaLabel', { day: dayIndex + 1, date: day.date })"
              >
                <article
                  v-for="(activity, actIndex) in day.activities"
                  :key="actIndex"
                  class="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200 border-l-4 border-china-gold focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2"
                  role="listitem"
                  :aria-labelledby="`activity-${dayIndex}-${actIndex}-title`"
                  :aria-describedby="`activity-${dayIndex}-${actIndex}-desc activity-${dayIndex}-${actIndex}-location`"
                  tabindex="0"
                >
                  <div class="flex items-start justify-between">
                    <div class="flex-1">
                      <div class="flex items-center mb-2" role="group" :aria-label="$t('solution.activityTimeAriaLabel')">
                        <span 
                          class="text-sm font-medium text-china-red bg-china-red/10 px-2 py-1 rounded"
                          :aria-label="$t('solution.activityTimeLabel', { time: activity.time })"
                        >
                          {{ activity.time }}
                        </span>
                        <span 
                          class="ml-2 text-sm text-gray-500"
                          :aria-label="$t('solution.activityDurationLabel', { duration: activity.duration })"
                        >
                          {{ activity.duration }}
                        </span>
                      </div>
                      <h5 :id="`activity-${dayIndex}-${actIndex}-title`" class="font-semibold text-gray-900 mb-1">{{ activity.title }}</h5>
                      <p :id="`activity-${dayIndex}-${actIndex}-desc`" class="text-gray-600 text-sm mb-2">{{ activity.description }}</p>
                      <div :id="`activity-${dayIndex}-${actIndex}-location`" class="flex items-center text-xs text-gray-500">
                        <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" :aria-label="$t('solution.locationIconAriaLabel')">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                        </svg>
                        {{ activity.location }}
                      </div>
                    </div>
                    <div 
                      class="text-2xl ml-4" 
                      role="img" 
                      :aria-label="$t('solution.activityIconAriaLabel', { title: activity.title })"
                    >
                      {{ activity.icon }}
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Map and Weather -->
        <div class="space-y-6">
          <!-- Interactive Map Placeholder -->
          <div class="bg-white rounded-2xl p-6 shadow-lg" role="region" aria-labelledby="map-title">
            <h4 id="map-title" class="text-lg font-semibold text-gray-900 mb-4">{{ $t('solution.map.title') }}</h4>
            <div 
              class="aspect-square bg-gradient-to-br from-blue-50 to-green-50 rounded-lg flex items-center justify-center relative overflow-hidden"
              role="img"
              :aria-label="$t('solution.map.ariaLabel')"
              aria-describedby="map-description"
            >
              <div id="map-description" class="sr-only">
                {{ $t('solution.map.description') }}
              </div>
              <!-- Map SVG Illustration -->
              <svg viewBox="0 0 400 400" class="w-full h-full" aria-hidden="true">
                <!-- Beijing area -->
                <circle cx="200" cy="150" r="8" fill="#dc2626" class="animate-pulse" />
                <text x="210" y="155" class="text-xs fill-gray-700">Beijing</text>
                
                <!-- Route lines -->
                <path d="M200 150 Q250 180 280 220 Q300 250 320 280" stroke="#dc2626" stroke-width="2" fill="none" stroke-dasharray="5,5" class="animate-pulse" />
                
                <!-- Points of interest -->
                <circle cx="280" cy="220" r="4" fill="#f59e0b" />
                <text x="285" y="225" class="text-xs fill-gray-700">Forbidden City</text>
                
                <circle cx="320" cy="280" r="4" fill="#f59e0b" />
                <text x="325" y="285" class="text-xs fill-gray-700">Great Wall</text>
                
                <!-- Background elements -->
                <rect x="0" y="0" width="400" height="400" fill="url(#mapGradient)" opacity="0.1" />
                <defs>
                  <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
                    <stop offset="100%" style="stop-color:#10b981;stop-opacity:1" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          
          <!-- Weather Widget -->
          <div class="bg-white rounded-2xl p-6 shadow-lg" role="region" aria-labelledby="weather-title">
            <div class="flex items-center justify-between mb-4">
              <h4 id="weather-title" class="text-lg font-semibold text-gray-900">{{ $t('solution.weather.title') }}</h4>
              <button
                @click="showWeatherDetails = !showWeatherDetails"
                @keydown.enter="showWeatherDetails = !showWeatherDetails"
                @keydown.space.prevent="showWeatherDetails = !showWeatherDetails"
                class="text-china-red hover:text-china-red/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 rounded"
                :aria-label="$t('solution.weather.detailsButtonAriaLabel')"
                :aria-expanded="showWeatherDetails"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </button>
            </div>
            
            <div class="grid grid-cols-3 gap-4" role="list" :aria-label="$t('solution.weather.forecastAriaLabel')">
              <div
                v-for="(weather, index) in weatherForecast"
                :key="index"
                class="text-center p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2"
                role="listitem"
                :aria-label="$t('solution.weather.dayAriaLabel', { day: weather.day, temp: weather.temp, condition: weather.condition })"
                tabindex="0"
              >
                <div class="text-2xl mb-2" role="img" :aria-label="$t('solution.weather.iconAriaLabel', { condition: weather.condition })">{{ weather.icon }}</div>
                <div class="text-sm font-medium text-gray-900" aria-hidden="true">{{ weather.day }}</div>
                <div class="text-xs text-gray-600" aria-hidden="true">{{ weather.temp }}</div>
                <div class="text-xs text-gray-500" aria-hidden="true">{{ weather.condition }}</div>
              </div>
            </div>
            
            <!-- Weather Details Modal -->
            <div
              v-if="showWeatherDetails"
              class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
              @click="showWeatherDetails = false"
            >
              <div
                class="bg-white rounded-2xl p-6 max-w-md w-full"
                @click.stop
              >
                <h5 class="text-lg font-semibold text-gray-900 mb-4">{{ $t('solution.weather.packingTitle') }}</h5>
                <div class="space-y-3">
                  <div
                    v-for="item in packingList"
                    :key="item"
                    class="flex items-center space-x-3"
                  >
                    <svg class="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span class="text-gray-700">{{ item }}</span>
                  </div>
                </div>
                <button
                  @click="showWeatherDetails = false"
                  class="w-full mt-6 btn-primary"
                >
                  {{ $t('common.close') }}
                </button>
              </div>
            </div>
          </div>
          
          <!-- CTA Button -->
          <div class="text-center">
            <button
              @click="scrollToCTA"
              @keydown.enter="scrollToCTA"
              @keydown.space.prevent="scrollToCTA"
              type="button"
              class="btn-primary w-full text-lg py-4 focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-2"
              :aria-label="$t('solution.ctaAriaLabel')"
            >
              {{ $t('solution.cta') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Itinerary } from '@/types'

const { t } = useI18n()

const shuffleCount = ref(0)
const isShuffling = ref(false)
const showWeatherDetails = ref(false)

// Mock itineraries
const itineraries = ref<Itinerary[]>([
  {
    id: '1',
    title: 'Beijing Classic 48h',
    totalTime: '46h 12min',
    days: [
      {
        date: 'Day 1 - Today',
        theme: 'Imperial Heritage',
        activities: [
          {
            time: '09:00',
            duration: '3h',
            title: 'Forbidden City',
            description: 'Explore the magnificent imperial palace complex',
            location: 'Dongcheng District',
            icon: '🏛️'
          },
          {
            time: '14:00',
            duration: '2h',
            title: 'Tiananmen Square',
            description: 'Visit the world\'s largest public square',
            location: 'Dongcheng District',
            icon: '🏛️'
          },
          {
            time: '19:00',
            duration: '2h',
            title: 'Peking Duck Dinner',
            description: 'Authentic Beijing cuisine experience',
            location: 'Quanjude Restaurant',
            icon: '🦆'
          }
        ]
      },
      {
        date: 'Day 2 - Tomorrow',
        theme: 'Great Wall Adventure',
        activities: [
          {
            time: '08:00',
            duration: '6h',
            title: 'Great Wall of China',
            description: 'Hike the magnificent Mutianyu section',
            location: 'Mutianyu, Huairou',
            icon: '🏔️'
          },
          {
            time: '16:00',
            duration: '2h',
            title: 'Temple of Heaven',
            description: 'Beautiful imperial temple complex',
            location: 'Dongcheng District',
            icon: '⛩️'
          },
          {
            time: '19:30',
            duration: '1.5h',
            title: 'Hutong Tour',
            description: 'Explore traditional Beijing alleys',
            location: 'Shichahai Area',
            icon: '🚲'
          }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'Beijing Modern 48h',
    totalTime: '44h 30min',
    days: [
      {
        date: 'Day 1 - Today',
        theme: 'Modern Beijing',
        activities: [
          {
            time: '10:00',
            duration: '2h',
            title: 'Olympic Park',
            description: 'Visit Bird\'s Nest and Water Cube',
            location: 'Chaoyang District',
            icon: '🏟️'
          },
          {
            time: '14:30',
            duration: '3h',
            title: '798 Art District',
            description: 'Contemporary art galleries and cafes',
            location: 'Chaoyang District',
            icon: '🎨'
          },
          {
            time: '19:00',
            duration: '2h',
            title: 'Sanlitun Nightlife',
            description: 'Modern dining and entertainment',
            location: 'Chaoyang District',
            icon: '🍸'
          }
        ]
      },
      {
        date: 'Day 2 - Tomorrow',
        theme: 'Cultural Fusion',
        activities: [
          {
            time: '09:30',
            duration: '2.5h',
            title: 'Summer Palace',
            description: 'Imperial garden and lake views',
            location: 'Haidian District',
            icon: '🏞️'
          },
          {
            time: '15:00',
            duration: '2h',
            title: 'Lama Temple',
            description: 'Tibetan Buddhist temple',
            location: 'Dongcheng District',
            icon: '🏮'
          },
          {
            time: '18:00',
            duration: '2h',
            title: 'Wangfujing Street',
            description: 'Shopping and street food',
            location: 'Dongcheng District',
            icon: '🛍️'
          }
        ]
      }
    ]
  }
])

const currentItinerary = ref(itineraries.value[0])

const weatherForecast = ref([
  { day: 'Today', temp: '22°C', condition: 'Sunny', icon: '☀️' },
  { day: 'Tomorrow', temp: '18°C', condition: 'Cloudy', icon: '☁️' },
  { day: 'Day 3', temp: '15°C', condition: 'Rain', icon: '🌧️' }
])

const packingList = computed(() => [
  t('solution.weather.packing.jacket'),
  t('solution.weather.packing.umbrella'),
  t('solution.weather.packing.shoes'),
  t('solution.weather.packing.layers'),
  t('solution.weather.packing.camera')
])

const shuffleItinerary = async () => {
  if (shuffleCount.value >= 3 || isShuffling.value) return
  
  isShuffling.value = true
  shuffleCount.value++
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  // Switch to different itinerary
  const currentIndex = itineraries.value.findIndex(it => it.id === currentItinerary.value.id)
  const nextIndex = (currentIndex + 1) % itineraries.value.length
  currentItinerary.value = itineraries.value[nextIndex]
  
  isShuffling.value = false
}

const scrollToCTA = () => {
  document.getElementById('cta')?.scrollIntoView({ 
    behavior: 'smooth',
    block: 'start'
  })
}
</script>

<style scoped>
/* Timeline animations */
.relative .absolute {
  background: linear-gradient(to bottom, #dc2626, #f59e0b);
}

/* Activity card hover effects */
.bg-white:hover {
  transform: translateX(4px);
  transition: transform 0.2s ease;
}

/* Map animation */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

/* Weather card hover */
.bg-gray-50:hover {
  background-color: #f3f4f6;
  transform: scale(1.05);
  transition: all 0.2s ease;
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .ml-20 {
    margin-left: 4rem;
  }
}

@media (max-width: 768px) {
  .ml-20 {
    margin-left: 2rem;
  }
  
  .absolute.left-8 {
    left: 1rem;
  }
  
  .w-16.h-16 {
    width: 3rem;
    height: 3rem;
  }
}
</style>