import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import { createHead } from '@unhead/vue/client'
import App from './App.vue'
import router from './router'

// Import styles
import './assets/styles/main.css'

// Import i18n messages
import en from './locales/en.json'
import zh from './locales/zh.json'
import es from './locales/es.json'
import ja from './locales/ja.json'
import ko from './locales/ko.json'
import fr from './locales/fr.json'
import de from './locales/de.json'

// Create i18n instance
const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('locale') || 'en',
  fallbackLocale: 'en',
  messages: {
    en,
    zh,
    es,
    ja,
    ko,
    fr,
    de
  }
})

// Create Vue app
const app = createApp(App)

// Create head instance
const head = createHead()

// Use plugins
app.use(createPinia())
app.use(router)
app.use(i18n)
app.use(head)

// Mount app
app.mount('#app')