<script setup>
import { useHead } from '@unhead/vue'
import { useRouter } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import MobileActionBar from './components/MobileActionBar.vue'
import CookieBanner from './components/CookieBanner.vue'
import { trackPageView } from './lib/consent.js'

useHead({
  htmlAttrs: { lang: 'de-AT' },
  titleTemplate: (t) => t || 'Kebab House Villach',
})

const router = useRouter()
router.afterEach((to, from) => {
  if (from.matched.length && to.path !== from.path) trackPageView(to.fullPath)
})
</script>

<template>
  <SiteHeader />
  <main id="inhalt">
    <RouterView />
  </main>
  <SiteFooter />
  <MobileActionBar />
  <CookieBanner />
</template>
