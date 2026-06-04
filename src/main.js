import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import i18n from './i18n'
import intersect from './directives/intersect'

// Global Design Framework Styles
import './assets/styles/main.css'
import './assets/styles/animations.css'

const app = createApp(App)

// Chain ALL plugins and custom directives BEFORE calling .mount()
app.use(router)
   .use(i18n)
   .directive('intersect', intersect)
   .mount('#app')