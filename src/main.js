import { createApp } from 'vue'
import { initAuth } from '@/composables/useAuth'
import router from '@/router'
import App from './App.vue'
import './assets/main.css'

// Hydrate session exactly once before mounting — guards depend on session ref
await initAuth()

createApp(App).use(router).mount('#app')
