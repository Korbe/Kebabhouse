<script setup>
import { usePageSeo } from '../lib/seo.js'
import { business } from '../content.js'
import AppIcon from '../components/AppIcon.vue'

usePageSeo({
  title: 'Seite nicht gefunden – Kebab House Villach',
  description: 'Diese Seite gibt es nicht. Zurück zur Startseite von Kebab House Villach.',
  path: '/404/',
  noindex: true,
})
</script>

<template>
  <section class="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32">
    <div class="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-flame/20 blur-[120px]" aria-hidden="true" />
    <div class="container-x relative text-center">
      <p class="h-display text-[clamp(7rem,30vw,16rem)] leading-none text-fire">404</p>
      <h1 class="h-display mt-4 text-[clamp(2rem,6vw,3.5rem)]">Hier ist der Spieß leer.</h1>
      <p class="mx-auto mt-4 max-w-md text-lg text-cream-muted">Die Seite, die du suchst, gibt es nicht (mehr). Aber unser Kebab ist genau da, wo er immer ist.</p>
      <div class="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        <RouterLink to="/" class="btn btn-primary !min-h-14 !px-7"><AppIcon name="chevron-left" :size="18" /> Zur Startseite</RouterLink>
        <a :href="business.google.routeUrl" target="_blank" rel="noopener" class="btn btn-ghost !min-h-14 !px-7"><AppIcon name="route" :size="18" /> Route zum Kebab House</a>
      </div>
    </div>
  </section>
</template>
