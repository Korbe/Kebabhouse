<script setup>
import AppIcon from './AppIcon.vue'
defineProps({ title: { type: String, required: true }, eyebrow: { type: String, default: 'Rechtliches' } })
</script>

<template>
  <div class="relative overflow-hidden pb-24 pt-32 md:pt-40">
    <div class="pointer-events-none absolute -top-40 left-1/2 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-flame/10 blur-[120px]" aria-hidden="true" />
    <div class="container-x relative max-w-3xl">
      <nav aria-label="Brotkrümelnavigation" class="text-sm text-cream-dim">
        <ol class="flex items-center gap-2">
          <li><RouterLink to="/" class="hover:text-cream">Startseite</RouterLink></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" class="text-cream-muted">{{ title }}</li>
        </ol>
      </nav>
      <p class="eyebrow mt-8">{{ eyebrow }}</p>
      <h1 class="h-display mt-4 text-[clamp(2.8rem,9vw,5rem)]">{{ title }}</h1>
      <div class="prose-legal mt-10">
        <slot />
      </div>
      <RouterLink to="/" class="btn btn-ghost mt-14"><AppIcon name="chevron-left" :size="18" /> Zurück zur Startseite</RouterLink>
    </div>
  </div>
</template>
