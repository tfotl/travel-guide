<template>
  <section id="social" class="section-padding bg-gradient-to-b from-white to-gray-50" role="region" :aria-label="$t('social.sectionAriaLabel')">
    <div class="container mx-auto px-4">
      <div class="text-center mb-16">
        <h2 id="social-heading" class="text-4xl md:text-5xl font-bold text-gray-900 mb-6 focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-4 rounded-lg" tabindex="0">
          {{ $t('social.title') }}
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto" aria-describedby="social-heading">
          {{ $t('social.subtitle') }}
        </p>
      </div>
      
      <div class="max-w-7xl mx-auto">
        <!-- Social Media Tabs -->
        <div class="flex justify-center mb-12">
          <div class="bg-white rounded-full p-2 shadow-lg" role="tablist" :aria-label="$t('social.tabsAriaLabel')">
            <button
              v-for="tab in socialTabs"
              :key="tab.id"
              @click="activeTab = tab.id"
              @keydown.enter="activeTab = tab.id"
              @keydown.space.prevent="activeTab = tab.id"
              :class="[
                'px-6 py-3 rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-2',
                activeTab === tab.id
                  ? 'bg-china-red text-white shadow-lg'
                  : 'text-gray-600 hover:text-china-red hover:bg-gray-50'
              ]"
              role="tab"
              :aria-selected="activeTab === tab.id"
              :aria-controls="`${tab.id}-panel`"
              :id="`${tab.id}-tab`"
              :aria-label="$t('social.tabAriaLabel', { name: tab.name })"
              type="button"
            >
              <span class="mr-2" role="img" :aria-label="$t('social.tabIconAriaLabel', { name: tab.name })">{{ tab.icon }}</span>
              {{ tab.name }}
            </button>
          </div>
        </div>
        
        <!-- Twitter/X Posts -->
        <div 
          v-if="activeTab === 'twitter'" 
          class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          role="tabpanel"
          id="twitter-panel"
          aria-labelledby="twitter-tab"
          :aria-label="$t('social.twitterPanelAriaLabel')"
        >
          <article
            v-for="(post, index) in twitterPosts"
            :key="index"
            class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-4 rounded-2xl"
            :aria-labelledby="`twitter-post-${index}-author`"
            :aria-describedby="`twitter-post-${index}-content`"
            tabindex="0"
          >
            <div class="flex items-start space-x-3 mb-4">
              <img
                :src="post.avatar"
                :alt="$t('social.avatarAlt', { name: post.name })"
                class="w-12 h-12 rounded-full object-cover"
              />
              <div class="flex-1">
                <div class="flex items-center space-x-2">
                  <h4 :id="`twitter-post-${index}-author`" class="font-semibold text-gray-900">{{ post.name }}</h4>
                  <svg 
                    v-if="post.verified" 
                    class="w-4 h-4 text-blue-500" 
                    fill="currentColor" 
                    viewBox="0 0 20 20"
                    role="img"
                    :aria-label="$t('social.verifiedBadgeAriaLabel')"
                  >
                    <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                </div>
                <p class="text-gray-500 text-sm" aria-hidden="true">@{{ post.username }} · {{ post.time }}</p>
              </div>
            </div>
            
            <p :id="`twitter-post-${index}-content`" class="text-gray-800 mb-4 leading-relaxed">{{ post.content }}</p>
            
            <div v-if="post.image" class="mb-4">
              <img
                :src="post.image"
                :alt="$t('social.postImageAlt', { content: post.content })"
                class="w-full h-48 object-cover rounded-lg"
              />
            </div>
            
            <div class="flex items-center justify-between text-gray-500 text-sm">
              <div class="flex items-center space-x-4">
                <button 
                  class="flex items-center space-x-1 hover:text-blue-500 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 rounded px-1 py-1"
                  :aria-label="$t('social.replyButtonAriaLabel', { count: post.replies })"
                  type="button"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.001 8.001 0 01-7.93-6.7c-.02-.12-.04-.25-.07-.37C5.01 12.93 5 12.96 5 13c0 .55.45 1 1 1h3c0-1.1.9-2 2-2s2 .9 2 2h3c.55 0 1-.45 1-1 0-.04-.01-.07-.01-.1-.03.12-.05.25-.07.37A8.001 8.001 0 0121 12z"></path>
                  </svg>
                  <span aria-hidden="true">{{ post.replies }}</span>
                </button>
                <button 
                  class="flex items-center space-x-1 hover:text-green-500 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-1 rounded px-1 py-1"
                  :aria-label="$t('social.retweetButtonAriaLabel', { count: post.retweets })"
                  type="button"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                  </svg>
                  <span aria-hidden="true">{{ post.retweets }}</span>
                </button>
                <button 
                  class="flex items-center space-x-1 hover:text-red-500 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 rounded px-1 py-1"
                  :aria-label="$t('social.likeButtonAriaLabel', { count: post.likes })"
                  type="button"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                  </svg>
                  <span aria-hidden="true">{{ post.likes }}</span>
                </button>
              </div>
            </div>
          </article>
        </div>
        
        <!-- Instagram Posts -->
        <div 
          v-if="activeTab === 'instagram'" 
          class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          role="tabpanel"
          id="instagram-panel"
          aria-labelledby="instagram-tab"
          :aria-label="$t('social.instagramPanelAriaLabel')"
        >
          <article
            v-for="(post, index) in instagramPosts"
            :key="index"
            class="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-4"
            :aria-labelledby="`instagram-post-${index}-author`"
            :aria-describedby="`instagram-post-${index}-caption`"
            tabindex="0"
          >
            <img
              :src="post.image"
              :alt="$t('social.instagramImageAlt', { caption: post.caption })"
              class="w-full h-64 object-cover"
            />
            <div class="p-6">
              <div class="flex items-center space-x-3 mb-4">
                <img
                  :src="post.avatar"
                  :alt="$t('social.avatarAlt', { name: post.username })"
                  class="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 :id="`instagram-post-${index}-author`" class="font-semibold text-gray-900">{{ post.username }}</h4>
                  <p class="text-gray-500 text-sm" aria-hidden="true">{{ post.location }}</p>
                </div>
              </div>
              <p :id="`instagram-post-${index}-caption`" class="text-gray-800 text-sm leading-relaxed mb-4">{{ post.caption }}</p>
              <div class="flex items-center justify-between text-gray-500 text-sm" aria-hidden="true">
                <span>{{ post.likes }} likes</span>
                <span>{{ post.time }}</span>
              </div>
            </div>
          </article>
        </div>
        
        <!-- User Stories -->
        <div 
          v-if="activeTab === 'stories'" 
          class="grid md:grid-cols-2 gap-8 mb-12"
          role="tabpanel"
          id="stories-panel"
          aria-labelledby="stories-tab"
          :aria-label="$t('social.storiesPanelAriaLabel')"
        >
          <article
            v-for="(story, index) in userStories"
            :key="index"
            class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-4"
            :aria-labelledby="`story-${index}-author`"
            :aria-describedby="`story-${index}-testimonial`"
            tabindex="0"
          >
            <div class="flex items-start space-x-4 mb-6">
              <img
                :src="story.avatar"
                :alt="$t('social.avatarAlt', { name: story.name })"
                class="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h4 :id="`story-${index}-author`" class="font-semibold text-gray-900 text-lg">{{ story.name }}</h4>
                <p class="text-gray-500" aria-hidden="true">{{ story.country }} · {{ story.duration }}</p>
                <div class="flex items-center mt-2">
                  <div 
                    class="flex text-yellow-400" 
                    role="img" 
                    :aria-label="$t('social.ratingAriaLabel', { rating: story.rating, max: 5 })"
                  >
                    <svg 
                      v-for="i in 5" 
                      :key="i" 
                      class="w-4 h-4 fill-current" 
                      viewBox="0 0 20 20"
                      :class="i <= story.rating ? 'text-yellow-400' : 'text-gray-300'"
                      aria-hidden="true"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                  </div>
                  <span class="ml-2 text-gray-600 text-sm" aria-hidden="true">{{ story.rating }}/5</span>
                </div>
              </div>
            </div>
            <blockquote :id="`story-${index}-testimonial`" class="text-gray-700 italic leading-relaxed mb-4">
              "{{ story.testimonial }}"
            </blockquote>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tag in story.tags"
                :key="tag"
                class="px-3 py-1 bg-china-red/10 text-china-red text-xs rounded-full"
              >
                #{{ tag }}
              </span>
            </div>
          </article>
        </div>
        
        <!-- Add Your Story CTA -->
        <div class="text-center">
          <div class="bg-gradient-to-r from-china-red to-china-gold rounded-2xl p-8 text-white" role="region" aria-labelledby="add-story-title">
            <h3 id="add-story-title" class="text-2xl font-bold mb-4">{{ $t('social.addStory.title') }}</h3>
            <p class="text-white/90 mb-6 max-w-2xl mx-auto">
              {{ $t('social.addStory.description') }}
            </p>
            <button
              @click="openStoryUpload"
              @keydown.enter="openStoryUpload"
              @keydown.space.prevent="openStoryUpload"
              type="button"
              class="bg-white text-china-red px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-china-red"
              :aria-label="$t('social.addStory.buttonAriaLabel')"
            >
              {{ $t('social.addStory.button') }}
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Story Upload Modal -->
    <div
      v-if="showStoryUpload"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      @click="closeStoryUpload"
      @keydown.esc="closeStoryUpload"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="'story-modal-title'"
      aria-describedby="story-modal-description"
    >
      <div
        class="bg-white rounded-2xl p-8 max-w-md w-full"
        @click.stop
        role="document"
      >
        <h4 id="story-modal-title" class="text-xl font-semibold text-gray-900 mb-6">Share Your China Story</h4>
        <p id="story-modal-description" class="sr-only">{{ $t('social.modal.description') }}</p>
        <form @submit.prevent="submitStory" class="space-y-4">
          <div>
            <label for="story-name" class="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
            <input
              id="story-name"
              v-model="storyForm.name"
              type="text"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-china-red focus:border-transparent"
              :aria-describedby="storyForm.name ? undefined : 'name-error'"
            />
          </div>
          <div>
            <label for="story-country" class="block text-sm font-medium text-gray-700 mb-2">Country</label>
            <input
              id="story-country"
              v-model="storyForm.country"
              type="text"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-china-red focus:border-transparent"
              :aria-describedby="storyForm.country ? undefined : 'country-error'"
            />
          </div>
          <div>
            <label for="story-content" class="block text-sm font-medium text-gray-700 mb-2">Your Story</label>
            <textarea
              id="story-content"
              v-model="storyForm.story"
              rows="4"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-china-red focus:border-transparent"
              :placeholder="$t('social.modal.storyPlaceholder')"
              :aria-describedby="storyForm.story ? undefined : 'story-error'"
            ></textarea>
          </div>
          <div class="flex gap-3">
            <button
              type="button"
              @click="closeStoryUpload"
              @keydown.enter="closeStoryUpload"
              @keydown.space.prevent="closeStoryUpload"
              class="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-china-red focus:ring-offset-2"
              :aria-label="$t('social.modal.cancelAriaLabel')"
            >
              Cancel
            </button>
            <button
              type="submit"
              @keydown.enter="submitStory"
              @keydown.space.prevent="submitStory"
              class="flex-1 btn-primary focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-china-red"
              :aria-label="$t('social.modal.submitAriaLabel')"
            >
              Submit Story
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'

const { } = useI18n()

const activeTab = ref('twitter')
const showStoryUpload = ref(false)

const socialTabs = [
  { id: 'twitter', name: 'Twitter/X', icon: '🐦' },
  { id: 'instagram', name: 'Instagram', icon: '📸' },
  { id: 'stories', name: 'User Stories', icon: '💬' }
]

const twitterPosts = ref([
  {
    name: 'Sarah Johnson',
    username: 'sarahtravels',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    verified: true,
    time: '2h',
    content: 'Just used the 240h visa-free transit in Beijing! The auto-generated itinerary was spot on. Visited the Forbidden City, Great Wall, and had amazing Peking duck. Perfect for a quick China experience! #China240h #Beijing',
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400&h=200&fit=crop',
    replies: 12,
    retweets: 45,
    likes: 128
  },
  {
    name: 'Marco Rodriguez',
    username: 'marcoexplores',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    verified: false,
    time: '5h',
    content: 'The weather-aware planning saved my trip! It started raining and the app automatically suggested indoor activities. Ended up discovering amazing museums I wouldn\'t have found otherwise. 🌧️➡️🏛️',
    replies: 8,
    retweets: 23,
    likes: 67
  },
  {
    name: 'Emma Chen',
    username: 'emmawanderlust',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    verified: true,
    time: '1d',
    content: 'As someone who speaks zero Mandarin, the language barrier was my biggest fear. But the app\'s recommendations were so detailed and included translation tips. Made my 240h in Shanghai absolutely seamless! 🇨🇳✨',
    image: 'https://images.unsplash.com/photo-1545893835-abaa50cbe628?w=400&h=200&fit=crop',
    replies: 15,
    retweets: 78,
    likes: 234
  }
])

const instagramPosts = ref([
  {
    username: 'alex_adventures',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=400&fit=crop',
    caption: 'Great Wall sunrise hits different when you have exactly 240 hours to explore China! 🌅 Thanks to smart planning, I made it here at the perfect time.',
    location: 'Great Wall of China',
    likes: 1247,
    time: '3 days ago'
  },
  {
    username: 'foodie_travels',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d51a?w=400&h=400&fit=crop',
    caption: 'When the app suggests the best local restaurants based on your remaining time... 🥟 This xiaolongbao spot was INCREDIBLE!',
    location: 'Shanghai, China',
    likes: 892,
    time: '5 days ago'
  },
  {
    username: 'culture_seeker',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=400&h=400&fit=crop',
    caption: 'Temple of Heaven at golden hour. The timing recommendations in this app are pure magic! ✨ Every moment of my 240h was perfectly planned.',
    location: 'Beijing, China',
    likes: 1456,
    time: '1 week ago'
  }
])

const userStories = ref([
  {
    name: 'David Thompson',
    country: 'United Kingdom',
    duration: '240h in Beijing & Shanghai',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    testimonial: 'I was skeptical about fitting everything into 240 hours, but this tool made it possible. The time-aware planning ensured I never felt rushed, and the visa countdown feature gave me peace of mind. Absolutely brilliant!',
    tags: ['Beijing', 'Shanghai', 'FirstTime', 'Amazing']
  },
  {
    name: 'Lisa Park',
    country: 'South Korea',
    duration: '240h in Guangzhou',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    testimonial: 'The weather integration was a game-changer. When typhoon warnings came up, the app instantly rerouted my plans to indoor activities. I still had an incredible time despite the weather!',
    tags: ['Guangzhou', 'Weather', 'Flexible', 'Smart']
  }
])

const storyForm = reactive({
  name: '',
  country: '',
  story: ''
})

const openStoryUpload = () => {
  showStoryUpload.value = true
}

const closeStoryUpload = () => {
  showStoryUpload.value = false
  // Reset form
  Object.assign(storyForm, {
    name: '',
    country: '',
    story: ''
  })
}

const submitStory = async () => {
  // Here you would submit to your CMS/backend
  console.log('Submitting story:', storyForm)
  
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Show success message (you could use a toast notification)
  alert('Thank you for sharing your story! It will be reviewed and published soon.')
  
  closeStoryUpload()
}
</script>

<style scoped>
/* Tab transition animations */
.transition-all {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Social post hover effects */
.hover\:-translate-y-1:hover {
  transform: translateY(-4px);
}

.hover\:shadow-xl:hover {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

/* Avatar hover effects */
img:hover {
  transform: scale(1.05);
  transition: transform 0.2s ease;
}

/* Button hover animations */
button:hover svg {
  transform: scale(1.1);
  transition: transform 0.2s ease;
}

/* Story card animations */
.bg-white {
  transition: all 0.3s ease;
}

.bg-white:hover {
  transform: translateY(-2px);
  box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.15);
}

/* Tag animations */
.px-3:hover {
  background-color: rgba(220, 38, 38, 0.2);
  transform: scale(1.05);
  transition: all 0.2s ease;
}

/* Modal animations */
.fixed {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.bg-white.rounded-2xl {
  animation: slideUp 0.3s ease-out;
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

/* Responsive adjustments */
@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
  
  .flex.justify-center .bg-white {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .flex.justify-center button {
    width: 100%;
    justify-content: center;
  }
}

/* Loading states */
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
}
</style>