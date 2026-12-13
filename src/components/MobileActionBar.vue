<script setup>
import { business } from '../content.js'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <nav
    class="fixed inset-x-0 bottom-0 z-40 border-t border-cream/10 bg-coal-900/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    aria-label="Schnellaktionen"
  >
    <div class="grid grid-cols-3">
      <a :href="business.phoneHref" class="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-cream" data-track="call">
        <span class="inline-flex size-9 items-center justify-center rounded-full bg-flame text-white"><AppIcon name="phone" :size="17" /></span>
        Anrufen
      </a>
      <a :href="business.google.routeUrl" target="_blank" rel="noopener" class="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-cream" data-track="route">
        <span class="inline-flex size-9 items-center justify-center rounded-full bg-cream/10"><AppIcon name="route" :size="17" /></span>
        Route
      </a>
      <RouterLink :to="{ path: '/', hash: '#kontakt' }" class="flex flex-col items-center gap-1 py-2.5 text-[11px] font-semibold text-cream">
        <span class="inline-flex size-9 items-center justify-center rounded-full bg-cream/10"><AppIcon name="clock" :size="17" /></span>
        Öffnungszeiten
      </RouterLink>
    </div>
  </nav>
</template>
