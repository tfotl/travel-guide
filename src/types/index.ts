// Common types
export interface Country {
  code: string
  name: string
  flag: string
}

export interface VisaCheckRequest {
  nationality: string
  entryDate: string
  port: string
}

export interface VisaCheckResponse {
  qualified: boolean
  message: string
  requirements?: string[]
}

// Itinerary types
export interface Location {
  id: string
  name: string
  type: 'attraction' | 'restaurant' | 'hotel' | 'transport'
  coordinates: [number, number]
  duration: number // in minutes
  description: string
  weatherDependent: boolean
  indoorAlternative?: string
}

export interface ItineraryDay {
  date: string
  theme: string
  activities: Array<{
    time: string
    duration: string
    title: string
    description: string
    location: string
    icon: string
  }>
}

export interface Itinerary {
  id: string
  title: string
  totalTime: string
  days: ItineraryDay[]
}

// Weather types
export interface WeatherInfo {
  temperature: number
  condition: 'sunny' | 'cloudy' | 'rainy' | 'snowy'
  icon: string
  description: string
}

// Form types
export interface WaitlistForm {
  email: string
  country: string
  travelMonth?: string
}

export interface WaitlistResponse {
  success: boolean
  position?: number
  message: string
}

// Feature types
export interface Feature {
  id: string
  title: string
  description: string
  icon: string
  lottieUrl?: string
}

// Social types
export interface SocialPost {
  id: string
  platform: 'twitter' | 'xiaohongshu' | 'instagram'
  content: string
  author: string
  avatar: string
  timestamp: string
  likes: number
  url: string
}

// Language types
export type SupportedLanguage = 'en' | 'zh' | 'es' | 'ja' | 'ko' | 'fr' | 'de'

export interface LanguageOption {
  code: SupportedLanguage
  name: string
  nativeName: string
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Animation types
export interface AnimationConfig {
  duration: number
  delay?: number
  easing?: string
}

// Component Props types
export interface CountdownProps {
  initialHours?: number
  autoStart?: boolean
}

export interface VisaCheckerProps {
  onResult?: (result: VisaCheckResponse) => void
}

export interface ItineraryDemoProps {
  city?: string
  maxShuffles?: number
}

// Store types
export interface AppState {
  locale: SupportedLanguage
  theme: 'light' | 'dark'
  isLoading: boolean
  error: string | null
}

export interface VisaState {
  lastCheck: VisaCheckResponse | null
  isChecking: boolean
  countries: Country[]
}

export interface ItineraryState {
  currentItinerary: Itinerary | null
  shuffleCount: number
  isGenerating: boolean
}

export interface WaitlistState {
  isSubmitting: boolean
  position: number | null
  hasSubmitted: boolean
}