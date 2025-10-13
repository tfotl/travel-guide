<template>
  <section 
    class="hero-section relative min-h-screen flex items-center justify-center overflow-hidden"
    role="banner"
    :aria-label="$t('hero.bannerAriaLabel')"
  >
    <!-- Background Image -->
    <div class="absolute inset-0 z-0" aria-hidden="true">
      <div 
        class="w-full h-full bg-cover bg-center bg-no-repeat"
        style="background-image: url('/images/china-heritage-collection.svg')"
        role="img"
        :aria-label="$t('hero.backgroundImageAlt')"
      ></div>
      <div class="absolute inset-0 gradient-overlay"></div>
    </div>
    
    <!-- Content -->
    <div class="relative z-10 container-custom text-center text-white">
      <div class="max-w-4xl mx-auto">
        <!-- Main Title -->
        <h1 
          class="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-4 text-shadow-lg animate-fade-in focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-4 focus:ring-offset-china-red rounded-lg"
          tabindex="0"
          :aria-label="$t('hero.titleAriaLabel')"
        >
          {{ $t('hero.title') }}
        </h1>
        
        <!-- Subtitle -->
        <p 
          class="text-xl md:text-2xl lg:text-3xl font-light mb-8 text-shadow animate-fade-in" 
          style="animation-delay: 0.2s"
          :aria-label="$t('hero.subtitleAriaLabel')"
          aria-describedby="hero-description"
        >
          {{ $t('hero.subtitle') }}
        </p>
        
        <!-- Description -->
        <p 
          id="hero-description"
          class="text-lg md:text-xl mb-12 max-w-2xl mx-auto text-shadow animate-fade-in" 
          style="animation-delay: 0.4s"
          role="text"
        >
          {{ $t('hero.description') }}
        </p>
        
        <!-- Countdown and Visa Checker Container -->
        <div 
          class="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16"
          role="region"
          :aria-label="$t('hero.toolsRegionAriaLabel')"
        >
          <!-- Countdown Timer -->
          <div 
            class="animate-fade-in" 
            style="animation-delay: 0.6s"
            role="timer"
            :aria-label="$t('hero.countdownAriaLabel')"
          >
            <CountdownTimer :initial-hours="240" />
          </div>
          
          <!-- Visa Checker -->
          <div 
            class="animate-fade-in" 
            style="animation-delay: 0.8s"
            role="application"
            :aria-label="$t('hero.visaCheckerAriaLabel')"
          >
            <VisaChecker @result="handleVisaResult" />
          </div>
        </div>
        
        <!-- Scroll Indicator -->
        <div 
          class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-4 focus:ring-offset-china-red rounded-lg"
          role="button"
          tabindex="0"
          :aria-label="$t('hero.scrollIndicatorAriaLabel')"
          @click="scrollToNextSection"
          @keydown.enter="scrollToNextSection"
          @keydown.space.prevent="scrollToNextSection"
        >
          <div class="w-6 h-10 border-2 border-white rounded-full flex justify-center cursor-pointer hover:border-gray-200 transition-colors duration-200">
            <div class="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import CountdownTimer from '@/components/ui/CountdownTimer.vue'
import VisaChecker from '@/components/ui/VisaChecker.vue'
import type { VisaCheckResponse } from '@/types'

const handleVisaResult = (result: VisaCheckResponse) => {
  if (result.qualified) {
    // Scroll to solution section
    document.getElementById('solution')?.scrollIntoView({ behavior: 'smooth' })
  } else {
    // Show email collection modal for visa guide
    // This will be implemented in the VisaChecker component
  }
}

const scrollToNextSection = () => {
  // Find the next section after hero
  const heroSection = document.querySelector('.hero-section')
  const nextSection = heroSection?.nextElementSibling as HTMLElement
  
  if (nextSection) {
    nextSection.scrollIntoView({ behavior: 'smooth' })
    // Focus on the next section for accessibility
    nextSection.focus()
  }
}
</script>

<style scoped>
.hero-section {
  /* 移除红色背景，让背景图片正常显示 */
  background: transparent;
  /* 如果图片加载失败，使用深色备用背景 */
  background-color: #1a1a1a;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 0.8s ease-out forwards;
  opacity: 0;
}

/* Responsive video sizing */
@media (max-width: 768px) {
  .hero-section video {
    object-position: center center;
  }
}
</style>