<script setup>
import { ref, onMounted } from 'vue'
import { business, openingHours, holidayNote, fullAddress } from '../../content.js'
import { todayWeekday } from '../../lib/hours.js'
import AppIcon from '../AppIcon.vue'
import EmberField from '../EmberField.vue'
import OpenStatus from '../OpenStatus.vue'
import MapEmbed from '../MapEmbed.vue'

const today = ref(null)
onMounted(() => (today.value = todayWeekday()))
</script>

<template>
  <section id="kontakt" class="section-lift section-edge relative overflow-hidden py-24 md:py-32" aria-labelledby="visit-title">
    <div class="pointer-events-none absolute -right-40 bottom-0 h-[34rem] w-[34rem] rounded-full bg-flame/10 blur-[140px]" aria-hidden="true" />
    <EmberField :count="14" :seed="7" rise="90vh" :intensity="0.5" />
    <div class="container-x relative">
      <div v-reveal class="max-w-3xl">
        <p class="eyebrow">Besuch &amp; Kontakt</p>
        <h2 id="visit-title" class="h-display mt-5 text-[clamp(2.6rem,7vw,5.25rem)]">
          Komm vorbei –<br /><span class="text-fire">wir warten am Spieß.</span>
        </h2>
      </div>

      <div class="mt-14 grid gap-5 lg:grid-cols-12">
        <!-- Öffnungszeiten -->
        <div v-reveal class="card p-6 sm:p-8 lg:col-span-4">
          <div class="flex items-center justify-between gap-3">
            <h3 class="flex items-center gap-2 text-lg font-bold text-cream"><AppIcon name="clock" class="text-ember" /> Öffnungszeiten</h3>
          </div>
          <OpenStatus class="mt-4" />
          <table class="mt-6 w-full text-sm">
            <caption class="sr-only">Öffnungszeiten Kebab House Villach</caption>
            <tbody>
              <tr
                v-for="o in openingHours"
                :key="o.day"
                class="border-b border-cream/5 last:border-0"
                :class="today === o.day ? 'text-cream' : 'text-cream-muted'"
              >
                <th scope="row" class="py-2.5 text-left font-semibold">
                  <span class="inline-flex items-center gap-2">
                    {{ o.label }}
                    <span v-if="today === o.day" class="rounded-full bg-flame px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">Heute</span>
                  </span>
                </th>
                <td class="py-2.5 text-right tabular-nums" :class="today === o.day ? 'font-bold' : ''">
                  <template v-if="o.open">{{ o.open }} – {{ o.close }}</template>
                  <template v-else>geschlossen</template>
                </td>
              </tr>
            </tbody>
          </table>
          <p class="mt-4 rounded-xl bg-cream/5 px-4 py-3 text-xs text-cream-muted">{{ holidayNote }}</p>
        </div>

        <!-- Adresse & Kontakt -->
        <div v-reveal="80" class="flex flex-col gap-5 lg:col-span-3">
          <div class="card p-6 sm:p-8">
            <h3 class="flex items-center gap-2 text-lg font-bold text-cream"><AppIcon name="pin" class="text-ember" /> Adresse</h3>
            <address class="mt-4 not-italic leading-relaxed text-cream-muted">
              <strong class="text-cream">{{ business.name }}</strong><br />
              {{ business.address.street }}<br />
              {{ business.address.zip }} {{ business.address.city }}<br />
              <span class="text-sm">{{ business.address.hint }}</span>
            </address>
            <a :href="business.google.routeUrl" target="_blank" rel="noopener" class="btn btn-primary mt-6 w-full" data-track="route">
              <AppIcon name="route" :size="18" /> Route planen
            </a>
            <p class="mt-5 flex items-start gap-2.5 text-sm text-cream-muted">
              <AppIcon name="parking" :size="18" class="mt-0.5 shrink-0 text-basil" /> {{ business.parking }}
            </p>
          </div>
          <div class="card p-6 sm:p-8">
            <h3 class="flex items-center gap-2 text-lg font-bold text-cream"><AppIcon name="phone" class="text-ember" /> Kontakt</h3>
            <ul class="mt-4 space-y-3 text-sm">
              <li><a :href="business.phoneHref" class="text-lg font-bold text-cream hover:text-amber" data-track="call">{{ business.phone }}</a></li>
              <li><a :href="'mailto:' + business.email" class="break-all text-cream-muted hover:text-cream">{{ business.email }}</a></li>
              <li class="text-cream-muted">{{ business.ordering.text }}</li>
            </ul>
            <div class="mt-5 flex gap-3">
              <a :href="business.social.instagram" target="_blank" rel="noopener" class="inline-flex size-11 items-center justify-center rounded-full border border-cream/15 text-cream-muted transition hover:border-ember hover:text-ember" aria-label="Instagram"><AppIcon name="instagram" /></a>
              <a :href="business.social.facebook" target="_blank" rel="noopener" class="inline-flex size-11 items-center justify-center rounded-full border border-cream/15 text-cream-muted transition hover:border-ember hover:text-ember" aria-label="Facebook"><AppIcon name="facebook" /></a>
            </div>
          </div>
        </div>

        <!-- Karte -->
        <div v-reveal="160" class="min-h-[26rem] lg:col-span-5">
          <MapEmbed />
          <p class="sr-only">{{ fullAddress() }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
