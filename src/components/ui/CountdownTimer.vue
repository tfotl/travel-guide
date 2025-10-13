<template>
  <div 
    class="countdown-timer text-center" 
    role="timer" 
    :aria-label="$t('accessibility.countdownTimer')"
    aria-live="polite"
  >
    <div class="relative inline-block">
      <!-- Circular Progress -->
      <svg 
        class="countdown-circle w-32 h-32 md:w-40 md:h-40" 
        viewBox="0 0 120 120"
        :aria-label="$t('accessibility.countdownProgress', { progress: progressPercentage })"
        role="img"
      >
        <!-- Background circle -->
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="rgba(255, 255, 255, 0.2)"
          stroke-width="4"
        />
        <!-- Progress circle -->
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="#FFDE00"
          stroke-width="4"
          stroke-linecap="round"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="strokeDashoffset"
          transform="rotate(-90 60 60)"
          class="transition-all duration-1000 ease-linear"
        />
      </svg>
      
      <!-- Center Content -->
      <div class="absolute inset-0 flex flex-col items-center justify-center text-white">
        <div class="text-2xl md:text-3xl font-bold font-display">
          {{ formattedTime.hours }}
        </div>
        <div class="text-xs md:text-sm uppercase tracking-wider opacity-80">
          {{ $t('hero.countdown.hours') }}
        </div>
      </div>
    </div>
    
    <!-- Time Details -->
    <div class="mt-4 flex justify-center space-x-6 text-white">
      <div class="text-center">
        <div class="text-lg md:text-xl font-semibold">{{ formattedTime.minutes }}</div>
        <div class="text-xs uppercase opacity-80">{{ $t('hero.countdown.minutes') }}</div>
      </div>
      <div class="text-center">
        <div class="text-lg md:text-xl font-semibold">{{ formattedTime.seconds }}</div>
        <div class="text-xs uppercase opacity-80">{{ $t('hero.countdown.seconds') }}</div>
      </div>
    </div>
    
    <!-- Remaining Text -->
    <div class="mt-2 text-sm text-white opacity-80">
      {{ $t('hero.countdown.remaining') }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface Props {
  initialHours?: number
  autoStart?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  initialHours: 240,
  autoStart: true
})

const totalSeconds = ref(props.initialHours * 3600)
const currentSeconds = ref(totalSeconds.value)
const intervalId = ref<number>()

const circumference = 2 * Math.PI * 54 // radius = 54

const formattedTime = computed(() => {
  const hours = Math.floor(currentSeconds.value / 3600)
  const minutes = Math.floor((currentSeconds.value % 3600) / 60)
  const seconds = currentSeconds.value % 60
  
  return {
    hours: hours.toString().padStart(3, '0'),
    minutes: minutes.toString().padStart(2, '0'),
    seconds: seconds.toString().padStart(2, '0')
  }
})

const strokeDashoffset = computed(() => {
  const progress = currentSeconds.value / totalSeconds.value
  return circumference * (1 - progress)
})

const progressPercentage = computed(() => {
  return Math.round((currentSeconds.value / totalSeconds.value) * 100)
})

const startCountdown = () => {
  if (intervalId.value) return
  
  intervalId.value = window.setInterval(() => {
    if (currentSeconds.value > 0) {
      currentSeconds.value--
    } else {
      // Reset to full time when reaches 0 (demo purposes)
      currentSeconds.value = totalSeconds.value
    }
  }, 1000)
}

const stopCountdown = () => {
  if (intervalId.value) {
    clearInterval(intervalId.value)
    intervalId.value = undefined
  }
}

onMounted(() => {
  if (props.autoStart) {
    startCountdown()
  }
})

onUnmounted(() => {
  stopCountdown()
})

defineExpose({
  start: startCountdown,
  stop: stopCountdown,
  reset: () => {
    currentSeconds.value = totalSeconds.value
  }
})
</script>

<style scoped>
.countdown-circle {
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
}

/* Pulse animation for the circle */
@keyframes pulse-glow {
  0%, 100% {
    filter: drop-shadow(0 4px 8px rgba(255, 222, 0, 0.3));
  }
  50% {
    filter: drop-shadow(0 4px 16px rgba(255, 222, 0, 0.6));
  }
}

.countdown-circle circle:last-child {
  animation: pulse-glow 2s ease-in-out infinite;
}
</style>