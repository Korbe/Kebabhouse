<script setup>
import { faq } from '../../content.js'
import AppIcon from '../AppIcon.vue'
</script>

<template>
  <section id="faq" class="section-dark section-edge relative py-24 md:py-32" aria-labelledby="faq-title">
    <div class="container-x grid gap-12 lg:grid-cols-12">
      <div v-reveal class="lg:col-span-4">
        <p class="eyebrow">Gut zu wissen</p>
        <h2 id="faq-title" class="h-display mt-5 text-[clamp(2.4rem,6vw,4rem)]">Häufige Fragen</h2>
        <p class="mt-4 text-cream-muted">Noch was offen? Ruf uns einfach an oder komm vorbei.</p>
      </div>
      <div class="space-y-3 lg:col-span-8">
        <details v-for="(f, i) in faq" :key="f.q" v-reveal="i * 50" class="card group px-5 open:border-cream/20 sm:px-7" :open="i === 0">
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-bold text-cream [&::-webkit-details-marker]:hidden">
            <span class="text-base sm:text-lg">{{ f.q }}</span>
            <span class="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-cream/5 transition-transform duration-300 group-open:rotate-180">
              <AppIcon name="chevron-down" :size="18" />
            </span>
          </summary>
          <p class="pb-6 leading-relaxed text-cream-muted">{{ f.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>
