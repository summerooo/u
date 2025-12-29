import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import Particles from "@tsparticles/vue3";
import { loadFull } from "tsparticles"; 
import { createI18n } from 'vue-i18n'
import zh from './locales/zh'
import en from './locales/en'
import App from './App.vue'
import router from './router'
import './assets/styles/main.scss'

const app = createApp(App)

const i18n = createI18n({
  legacy: false,
  locale: 'zh',
  fallbackLocale: 'en',
  messages: {
    zh,
    en
  }
})

app.use(createPinia())
app.use(router)
app.use(ElementPlus)
app.use(i18n)
app.use(Particles, {
  init: async engine => {
    await loadFull(engine);
  }
});

app.mount('#app')
