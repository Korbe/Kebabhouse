<script setup>
import { consent, acceptAll, rejectAll, closeConsentBanner } from '../lib/consent.js'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <Transition
    enter-active-class="transition duration-500 ease-out"
    enter-from-class="opacity-0 translate-y-6"
    leave-active-class="transition duration-300 ease-in"
    leave-to-class="opacity-0 translate-y-6"
  >
    <div
      v-if="consent.ready && consent.bannerOpen"
      class="fixed inset-x-3 bottom-[calc(76px+env(safe-area-inset-bottom))] z-[70] mx-auto max-w-xl md:inset-x-auto md:bottom-6 md:right-6 md:mx-0"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-text"
    >
      <div class="rounded-3xl border border-cream/15 bg-coal-800/95 p-5 shadow-2xl shadow-black/60 backdrop-blur-xl sm:p-6">
        <div class="flex items-start gap-4">
          <span class="hidden size-11 shrink-0 items-center justify-center rounded-2xl bg-ember/15 text-ember sm:inline-flex">
            <AppIcon name="cookie" :size="22" />
          </span>
          <div class="min-w-0 flex-1">
            <div class="flex items-start justify-between gap-3">
              <h2 id="cookie-title" class="text-base font-bold text-cream">Cookies &amp; externe Dienste</h2>
              <button
                v-if="consent.choice !== null"
                type="button"
                class="-mr-1 -mt-1 inline-flex size-8 items-center justify-center rounded-full text-cream-muted hover:bg-cream/10 hover:text-cream"
                aria-label="Schließen"
                @click="closeConsentBanner"
              >
                <AppIcon name="x" :size="18" />
              </button>
            </div>
            <p id="cookie-text" class="mt-2 text-sm leading-relaxed text-cream-muted">
              Wir nutzen Google Maps und Google Analytics – dabei können Daten an Google übertragen werden. „Akzeptieren“ erlaubt beides, jederzeit änderbar über
              „Cookie-Einstellungen“ im Footer.
              <RouterLink to="/datenschutz/" class="text-amber underline underline-offset-2">Datenschutz</RouterLink>
            </p>
            <div class="mt-4 grid grid-cols-2 gap-2.5">
              <button type="button" class="btn btn-ghost !min-h-11" @click="rejectAll">Ablehnen</button>
              <button type="button" class="btn btn-primary !min-h-11" @click="acceptAll">Akzeptieren</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>
