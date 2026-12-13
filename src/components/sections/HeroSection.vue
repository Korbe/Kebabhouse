<script setup>
import { business } from '../../content.js'
import SiteImage from '../SiteImage.vue'
import AppIcon from '../AppIcon.vue'
import OpenStatus from '../OpenStatus.vue'


const ticker = ['Steak-Kebab', 'Kebab Huhn', 'Veggie mit Käse oder Falafel', 'Dürüm', 'Kebab-Teller', 'Kebab-Box', 'Fleisch aus Kärnten', 'Soßen hausgemacht']
const sealText = '4× FALSTAFF · 2023 · 2024 · 2025 · 2026 · STREETFOOD GUIDE · '
</script>

<template>
  <section class="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-coal-950" aria-labelledby="hero-title">
    <!-- Hintergrundbild -->
    <div class="absolute inset-0 -z-10">
      <SiteImage
        image="steak-kebab"
        alt="Steak-Kebab vom Kärntner Rind im Kebab House Villach"
        eager
        img-class="h-full w-full object-cover object-[50%_35%] lg:ml-auto lg:w-[62%]"
        class="block h-full w-full"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-coal-950 via-coal-950/80 to-coal-950/30 lg:bg-gradient-to-r lg:from-coal-950 lg:via-coal-950/90 lg:to-coal-950/0" />
      <div class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-coal-950 to-transparent" />
      <div class="absolute -left-40 top-1/4 h-[36rem] w-[36rem] rounded-full bg-flame/30 blur-[130px]" />
      <div class="absolute bottom-0 right-[10%] h-[28rem] w-[40rem] rounded-full bg-ember/25 blur-[140px]" />
    </div>


    <div class="container-x flex flex-1 flex-col justify-end pb-16 pt-28 md:pb-24 lg:justify-center lg:pb-28 lg:pt-32">
      <div class="max-w-3xl">
        <a
          :href="business.google.mapsUrl"
          target="_blank"
          rel="noopener"
          class="group inline-flex items-center gap-2.5 rounded-full border border-cream/15 bg-coal-900/60 py-1.5 pl-2 pr-4 text-xs font-semibold text-cream backdrop-blur-md transition hover:border-amber/50 sm:text-sm"
        >
          <span class="flex items-center gap-0.5 rounded-full bg-amber/15 px-2 py-1 text-amber">
            <AppIcon v-for="n in 5" :key="n" name="star" :size="12" />
          </span>
          <span><strong class="text-cream">{{ String(business.google.rating).replace('.', ',') }}</strong> · {{ business.google.reviewCountLabel }} Google-Bewertungen</span>
          <AppIcon name="arrow-right" :size="14" class="text-cream-dim transition group-hover:translate-x-0.5 group-hover:text-amber" />
        </a>

        <h1 id="hero-title" class="mt-6">
          <span class="block text-sm font-extrabold uppercase tracking-[0.25em] text-ember sm:text-base">Kebab House Villach · seit {{ business.founded }}</span>
          <span class="h-display mt-4 block text-[clamp(3.1rem,11vw,7.5rem)] text-cream">
            Der einzige<br />
            <span class="text-fire">Falstaff-Kebab</span><br />
            Kärntens.
          </span>
        </h1>

        <p class="mt-6 max-w-xl text-base leading-relaxed text-cream-muted sm:text-lg">
          Steak-Kebab vom <strong class="font-semibold text-cream">Kärntner Rind</strong>, Huhn aus Kärnten, Veggie mit Käse oder Falafel – mit täglich frischem Gemüse und
          <strong class="font-semibold text-cream">hausgemachten Soßen</strong>. Ausgezeichnet 2023, 2024, 2025 &amp; 2026.
        </p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a :href="business.google.routeUrl" target="_blank" rel="noopener" class="btn btn-primary !min-h-14 !px-7 text-base" data-track="route">
            <AppIcon name="route" :size="20" /> Route planen
          </a>
          <RouterLink :to="{ path: '/', hash: '#speisen' }" class="btn btn-ghost !min-h-14 !px-7 text-base">
            Unsere Spezialitäten <AppIcon name="arrow-right" :size="18" />
          </RouterLink>
        </div>
        <div class="mt-6 flex flex-wrap items-center gap-3 text-sm text-cream-muted">
          <OpenStatus />
          <span class="inline-flex items-center gap-1.5"><AppIcon name="parking" :size="16" class="text-cream-dim" /> Gratis parken vor der Tür</span>
        </div>
      </div>
    </div>

    <!-- Rotierendes Falstaff-Siegel -->
    <RouterLink
      :to="{ path: '/', hash: '#auszeichnung' }"
      class="absolute right-4 top-24 hidden size-36 sm:block md:right-8 md:top-28 lg:bottom-32 lg:right-[8%] lg:top-auto lg:size-44 xl:size-48"
      aria-label="Zu den Falstaff-Auszeichnungen"
    >
      <svg viewBox="0 0 200 200" class="animate-spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <defs><path id="seal-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
        <text class="fill-cream font-sans text-[15px] font-extrabold tracking-[0.18em]">
          <textPath href="#seal-circle">{{ sealText }}</textPath>
        </text>
      </svg>
      <span class="absolute inset-[22%] flex flex-col items-center justify-center rounded-full bg-falstaff text-center text-white shadow-[0_0_70px_4px] shadow-falstaff/70">
        <span class="h-display text-4xl leading-none lg:text-5xl">4×</span>
        <span class="mt-0.5 text-[9px] font-extrabold uppercase tracking-[0.18em] lg:text-[10px]">Falstaff</span>
      </span>
    </RouterLink>

    <!-- Laufband -->
    <div class="relative z-10 -mb-px -rotate-1 border-y border-amber/40 bg-gradient-to-r from-flame via-[#ea4a24] to-flame py-3 shadow-[0_0_60px_6px] shadow-flame/60" aria-hidden="true">
      <div class="animate-marquee flex w-max">
        <div v-for="n in 2" :key="n" class="flex shrink-0 items-center">
          <span v-for="t in ticker" :key="t" class="h-display flex items-center whitespace-nowrap px-5 text-xl text-white sm:text-2xl">
            {{ t }}<span class="ml-10 text-amber">✦</span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
