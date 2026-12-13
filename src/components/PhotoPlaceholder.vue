<script setup>
// Platzhalter „Bild folgt“ mit glühenden Funken und dezentem Wärme-Glow.
import EmberField from './EmberField.vue'
import AppIcon from './AppIcon.vue'

defineProps({
  initials: { type: String, default: '' },
  seed: { type: Number, default: 1 },
  label: { type: String, default: 'Bild folgt' },
})
</script>

<template>
  <div class="relative isolate h-full w-full overflow-hidden bg-coal-950">
    <!-- Wärme-Glow von unten -->
    <div class="absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(75%_60%_at_50%_100%,rgb(242_120_30/0.32),rgb(224_38_46/0.14)_45%,transparent_75%)]" />

    <!-- Initialen als Wasserzeichen -->
    <span class="h-display absolute inset-0 flex items-center justify-center text-[8rem] leading-none text-cream/[0.05] select-none" aria-hidden="true">{{ initials }}</span>

    <EmberField :count="22" :seed="seed" rise="26rem" :bed="false" />

    <!-- Hinweis -->
    <div class="absolute inset-0 flex flex-col items-center justify-center gap-2.5 text-center">
      <span class="inline-flex size-12 items-center justify-center rounded-full border border-cream/15 bg-coal-900/60 text-amber shadow-[0_0_30px_rgb(242_140_40/0.35)] backdrop-blur">
        <AppIcon name="camera" :size="22" />
      </span>
      <span class="rounded-full border border-amber/30 bg-coal-900/60 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.2em] text-amber backdrop-blur [text-shadow:0_0_14px_rgb(255_193_90/0.7)]">
        {{ label }}
      </span>
    </div>
  </div>
</template>
