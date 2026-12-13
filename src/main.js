import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './routes.js'
import { reveal } from './lib/reveal.js'
import { initConsent } from './lib/consent.js'

import '@fontsource/anton/latin-400.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/inter/latin-700.css'
import '@fontsource/inter/latin-800.css'
import './style.css'

export const createApp = ViteSSG(
  App,
  {
    routes,
    scrollBehavior(to, from, saved) {
      if (saved) return saved
      if (to.hash) return { el: to.hash, top: 72, behavior: 'smooth' }
      return { top: 0 }
    },
  },
  ({ app, isClient }) => {
    app.directive('reveal', reveal)
    if (isClient) initConsent()
  },
)
