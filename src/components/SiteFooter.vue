<script setup>
import { business, openingHours, holidayNote, nav, fullAddress } from '../content.js'
import { openConsentSettings } from '../lib/consent.js'
import AppIcon from './AppIcon.vue'

const year = new Date().getFullYear()
const grouped = [
  { label: 'Mo – Fr', value: `${openingHours[0].open} – ${openingHours[0].close}` },
  { label: 'Samstag', value: `${openingHours[5].open} – ${openingHours[5].close}` },
  { label: 'Sonntag', value: 'geschlossen' },
]
</script>

<template>
  <footer class="relative border-t border-cream/10 bg-coal-950 pb-28 pt-16 md:pb-10">
    <div class="container-x relative">
      <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <img src="/logo-web.svg" alt="Kebab House Villach – Est. 2019" width="1000" height="336" loading="lazy" class="w-72 max-w-full" />
          <p class="mt-6 max-w-sm text-sm leading-relaxed text-cream-muted">
            Familienbetrieb seit {{ business.founded }}. Fleisch aus Kärnten, hausgemachte Soßen – und als einziger Kebab-Laden Kärntens 4× in Folge von Falstaff ausgezeichnet.
          </p>
          <div class="mt-6 flex gap-3">
            <a :href="business.social.instagram" target="_blank" rel="noopener" class="inline-flex size-11 items-center justify-center rounded-full border border-cream/15 text-cream-muted transition hover:border-ember hover:text-ember" aria-label="Kebab House Villach auf Instagram"><AppIcon name="instagram" /></a>
            <a :href="business.social.facebook" target="_blank" rel="noopener" class="inline-flex size-11 items-center justify-center rounded-full border border-cream/15 text-cream-muted transition hover:border-ember hover:text-ember" aria-label="Kebab House Villach auf Facebook"><AppIcon name="facebook" /></a>
          </div>
        </div>

        <div class="lg:col-span-3">
          <h2 class="text-xs font-extrabold uppercase tracking-[0.2em] text-ember">Besuch uns</h2>
          <address class="mt-4 space-y-3 text-sm not-italic text-cream-muted">
            <p class="flex gap-3"><AppIcon name="pin" :size="18" class="mt-0.5 shrink-0 text-cream-dim" /><span>{{ business.name }}<br />{{ fullAddress() }}<br />{{ business.address.countryName }}</span></p>
            <p class="flex gap-3"><AppIcon name="phone" :size="18" class="mt-0.5 shrink-0 text-cream-dim" /><a :href="business.phoneHref" class="hover:text-cream">{{ business.phone }}</a></p>
            <p class="flex gap-3"><AppIcon name="mail" :size="18" class="mt-0.5 shrink-0 text-cream-dim" /><a :href="'mailto:' + business.email" class="break-all hover:text-cream">{{ business.email }}</a></p>
          </address>
        </div>

        <div class="lg:col-span-3">
          <h2 class="text-xs font-extrabold uppercase tracking-[0.2em] text-ember">Öffnungszeiten</h2>
          <dl class="mt-4 space-y-2 text-sm">
            <div v-for="g in grouped" :key="g.label" class="flex justify-between gap-4 border-b border-cream/5 pb-2">
              <dt class="text-cream-muted">{{ g.label }}</dt>
              <dd class="font-semibold tabular-nums text-cream">{{ g.value }}</dd>
            </div>
          </dl>
          <p class="mt-3 text-xs text-cream-dim">{{ holidayNote }}</p>
        </div>

        <div class="lg:col-span-2">
          <h2 class="text-xs font-extrabold uppercase tracking-[0.2em] text-ember">Seite</h2>
          <ul class="mt-4 space-y-2 text-sm">
            <li v-for="item in nav" :key="item.id">
              <RouterLink :to="{ path: '/', hash: '#' + item.id }" class="text-cream-muted hover:text-cream">{{ item.label }}</RouterLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-14 flex flex-col gap-4 border-t border-cream/10 pt-6 text-xs text-cream-dim sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} {{ business.name }} · {{ business.legalName }}</p>
        <ul class="flex flex-wrap gap-x-5 gap-y-2">
          <li><RouterLink to="/impressum/" class="hover:text-cream">Impressum</RouterLink></li>
          <li><RouterLink to="/datenschutz/" class="hover:text-cream">Datenschutz</RouterLink></li>
          <li><button type="button" class="hover:text-cream" @click="openConsentSettings">Cookie-Einstellungen</button></li>
        </ul>
      </div>

      <p class="mt-5 text-center text-xs text-cream-dim">
        Entwickelt von
        <a href="https://korbitsch.at" target="_blank" rel="noopener" class="font-semibold text-cream-muted underline-offset-4 hover:text-cream hover:underline">Ing. Lukas Korbitsch</a>
      </p>
    </div>
  </footer>
</template>
