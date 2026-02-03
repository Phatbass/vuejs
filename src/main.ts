import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { useUserStore } from '@/stores/userStore'
import { useCartStore } from '@/stores/cartStore'

const pinia = createPinia()
const app = createApp(App)

app.use(router)
app.use(pinia)

function initializeStores(): Promise<void> {
  const userStore = useUserStore(pinia)
  const cartStore = useCartStore(pinia)

  userStore.loadFromStorage()
  cartStore.loadFromStorage()

  return Promise.resolve()
}

initializeStores().then(() => {
  app.mount('#app')
})
