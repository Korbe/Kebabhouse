<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { business, nav } from '../content.js'
import AppIcon from './AppIcon.vue'
import OpenStatus from './OpenStatus.vue'

const scrolled = ref(false)
const menuOpen = ref(false)
const route = useRoute()

const onScroll = () => (scrolled.value = window.scrollY > 24)
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

watch(menuOpen, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
})
watch(() => route.fullPath, () => (menuOpen.value = false))

const onKey = (e) => e.key === 'Escape' && (menuOpen.value = false)
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50">
    <!-- Hintergrund als eigene Ebene: backdrop-filter direkt am <header> würde das
         fixed positionierte Mobile-Menü auf die Header-Höhe einsperren -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-10 border-b transition-all duration-500"
      :class="scrolled || menuOpen ? 'border-cream/10 bg-coal-900/85 backdrop-blur-xl' : 'border-transparent'"
    />
    <a
      href="#inhalt"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-flame focus:px-4 focus:py-2 focus:text-white"
    >
      Zum Inhalt springen
    </a>
    <div class="container-x flex h-16 items-center justify-between gap-4 md:h-[72px]">
      <RouterLink to="/" class="shrink-0" aria-label="Kebab House Villach – zur Startseite">
        <img src="/logo-compact.svg" alt="Kebab House Villach" width="594" height="108" fetchpriority="high" class="h-10 w-auto md:h-12" />
      </RouterLink>

      <nav class="hidden lg:block" aria-label="Hauptnavigation">
        <ul class="flex items-center gap-1">
          <li v-for="item in nav" :key="item.id">
            <RouterLink
              :to="{ path: '/', hash: '#' + item.id }"
              class="whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-cream-muted transition-colors hover:bg-cream/5 hover:text-cream xl:px-3.5"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <span class="hidden sm:block lg:hidden xl:block"><OpenStatus compact /></span>
        <a :href="business.phoneHref" class="btn btn-primary hidden !min-h-10 !px-4 !py-2 md:inline-flex" data-track="call">
          <AppIcon name="phone" :size="16" />
          <span>Anrufen</span>
        </a>
        <button
          type="button"
          class="inline-flex size-11 items-center justify-center rounded-full border border-cream/15 bg-cream/5 lg:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Menü schließen' : 'Menü öffnen'"
          @click="menuOpen = !menuOpen"
        >
          <AppIcon :name="menuOpen ? 'x' : 'menu'" :size="22" />
        </button>
      </div>
    </div>

    <!-- Mobiles Menü -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-200 ease-in"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-show="menuOpen"
        id="mobile-menu"
        class="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-coal-900/98 backdrop-blur-xl lg:hidden"
      >
        <nav class="container-x flex min-h-full flex-col py-8" aria-label="Mobile Navigation">
          <ul class="space-y-1">
            <li v-for="(item, i) in nav" :key="item.id">
              <RouterLink
                :to="{ path: '/', hash: '#' + item.id }"
                class="h-display flex items-center justify-between border-b border-cream/10 py-4 text-4xl text-cream transition-colors hover:text-ember"
                @click="menuOpen = false"
              >
                <span>{{ item.label }}</span>
                <span class="font-sans text-sm text-cream-dim">0{{ i + 1 }}</span>
              </RouterLink>
            </li>
          </ul>
          <div class="mt-auto space-y-4 pt-10">
            <OpenStatus />
            <div class="grid grid-cols-2 gap-3">
              <a :href="business.phoneHref" class="btn btn-primary"><AppIcon name="phone" :size="18" /> Anrufen</a>
              <a :href="business.google.routeUrl" target="_blank" rel="noopener" class="btn btn-ghost"><AppIcon name="route" :size="18" /> Route</a>
            </div>
            <div class="flex gap-3 pt-2">
              <a :href="business.social.instagram" target="_blank" rel="noopener" class="inline-flex size-11 items-center justify-center rounded-full border border-cream/15" aria-label="Instagram"><AppIcon name="instagram" /></a>
              <a :href="business.social.facebook" target="_blank" rel="noopener" class="inline-flex size-11 items-center justify-center rounded-full border border-cream/15" aria-label="Facebook"><AppIcon name="facebook" /></a>
            </div>
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>
