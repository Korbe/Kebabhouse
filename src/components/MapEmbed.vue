<script setup>
import { computed } from 'vue'
import { consent, acceptAll } from '../lib/consent.js'
import { business } from '../content.js'
import AppIcon from './AppIcon.vue'

// Google Maps wird erst geladen, wenn die (eine) Cookie-Einwilligung erteilt wurde –
// entweder im Banner oder direkt über den Button in der Karte.
const allowed = computed(() => consent.ready && consent.choice === 'accepted')
</script>

<template>
  <div class="relative h-full min-h-[22rem] overflow-hidden rounded-3xl bg-coal-800 ring-1 ring-cream/10">
    <iframe
      v-if="allowed"
      :src="business.google.embedUrl"
      title="Google Maps: Kebab House Villach, Handwerksstraße 22, 9500 Villach"
      class="absolute inset-0 h-full w-full border-0 [filter:grayscale(.35)_invert(.9)_hue-rotate(180deg)_contrast(.9)]"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      allowfullscreen
    />

    <!-- Platzhalter ohne Verbindung zu Google -->
    <div v-else class="absolute inset-0">
      <svg class="absolute inset-0 h-full w-full text-cream/[0.07]" aria-hidden="true">
        <defs>
          <pattern id="map-grid" width="44" height="44" patternUnits="userSpaceOnUse">
            <path d="M44 0H0V44" fill="none" stroke="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#map-grid)" />
        <path d="M-20 260 C 120 200, 220 320, 380 240 S 640 120, 900 200" fill="none" stroke="currentColor" stroke-width="18" />
        <path d="M180 -20 C 220 140, 160 260, 260 420 S 360 640, 420 760" fill="none" stroke="currentColor" stroke-width="12" />
      </svg>
      <div class="absolute inset-0 bg-gradient-to-b from-coal-800/40 via-coal-800/70 to-coal-800" />
      <div class="relative flex h-full flex-col items-center justify-center p-6 text-center sm:p-10">
        <span class="relative mb-5 inline-flex size-16 items-center justify-center rounded-full bg-flame text-white shadow-xl shadow-flame/40">
          <span class="absolute inset-0 animate-ping rounded-full bg-flame/30" />
          <AppIcon name="pin" :size="28" class="relative" />
        </span>
        <p class="text-lg font-bold text-cream">Karte von Google Maps laden?</p>
        <p class="mt-2 max-w-sm text-sm leading-relaxed text-cream-muted">
          Beim Laden der Karte werden Daten an Google übertragen. Mit „Zustimmen &amp; Karte laden“ akzeptierst du Cookies und externe Dienste (Google Maps &amp; Google Analytics) –
          widerrufbar über „Cookie-Einstellungen“. Details in der
          <RouterLink to="/datenschutz/" class="text-amber underline underline-offset-2">Datenschutzerklärung</RouterLink>.
        </p>
        <button type="button" class="btn btn-primary mt-6" @click="acceptAll">
          <AppIcon name="check" :size="18" /> Zustimmen &amp; Karte laden
        </button>
        <a :href="business.google.mapsUrl" target="_blank" rel="noopener" class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cream-muted hover:text-cream">
          Ohne Zustimmung in Google Maps öffnen <AppIcon name="external" :size="14" />
        </a>
      </div>
    </div>
  </div>
</template>
