<template>
  <div class="landing-page" role="document">
    <!-- SEO Head -->
    <SEOHead />
    
    <!-- Hero Section -->
    <HeroSection 
      id="hero" 
      role="banner"
      aria-label="Hero section with main product introduction"
    />
    
    <!-- Pain Points Section -->
    <PainSection 
      id="pain" 
      role="region"
      aria-labelledby="pain-heading"
    />
    
    <!-- Solution Section -->
    <SolutionSection 
      id="solution" 
      role="region"
      aria-labelledby="solution-heading"
    />
    
    <!-- Features Section -->
    <FeaturesSection 
      id="features" 
      role="region"
      aria-labelledby="features-heading"
    />
    
    <!-- Social Proof Section -->
    <SocialSection 
      id="social" 
      role="region"
      aria-labelledby="social-heading"
    />
    
    <!-- CTA Section -->
    <CTASection 
      id="cta" 
      role="region"
      aria-labelledby="cta-heading"
    />
    
    <!-- Footer Section -->
    <FooterSection 
      id="footer" 
      role="contentinfo"
      aria-label="Site footer with contact information and links"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import SEOHead from '@/components/common/SEOHead.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import PainSection from '@/components/sections/PainSection.vue'
import SolutionSection from '@/components/sections/SolutionSection.vue'
import FeaturesSection from '@/components/sections/FeaturesSection.vue'
import SocialSection from '@/components/sections/SocialSection.vue'
import CTASection from '@/components/sections/CTASection.vue'
import FooterSection from '@/components/sections/FooterSection.vue'

onMounted(() => {
  // Initialize intersection observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-slide-up')
      }
    })
  }, observerOptions)
  
  // Observe all sections
  const sections = document.querySelectorAll('section')
  sections.forEach((section) => observer.observe(section))
})
</script>

<style scoped>
.landing-page {
  @apply min-h-screen;
}

/* Animation classes will be added by intersection observer */
section {
  @apply opacity-0 transform translate-y-8 transition-all duration-700 ease-out;
}

section.animate-slide-up {
  @apply opacity-100 transform translate-y-0;
}
</style>