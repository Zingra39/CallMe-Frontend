import { createApp } from 'vue'
import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import ConfirmationService from 'primevue/confirmationservice'
import Aura from '@primeuix/themes/aura'

import App from './App.vue'
import { router } from './router'

import 'primeicons/primeicons.css'
import './assets/main.css'

createApp(App)
  .use(router)
  .use(PrimeVue, {
    theme: {
      preset: Aura,
      options: { darkModeSelector: 'system' },
    },
  })
  .use(ToastService)
  .use(ConfirmationService)
  .mount('#app')
