<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { awards, awardClaim, business } from '../../content.js'
import AppIcon from '../AppIcon.vue'
import EmberField from '../EmberField.vue'

const latest = awards.at(-1)
const counter = ref(latest.points)
const animate = ref(false)
const scoreRef = ref(null)
let io

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
  const rect = scoreRef.value.getBoundingClientRect()
  if (rect.top < window.innerHeight) return
  counter.value = 0
  animate.value = true
  io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return
    io.disconnect()
    animate.value = false
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - start) / 1400)
      counter.value = Math.round(latest.points * (1 - Math.pow(1 - p, 3)))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, { threshold: 0.4 })
  io.observe(scoreRef.value)
})
onBeforeUnmount(() => io?.disconnect())

const tilt = ['lg:-rotate-6 lg:translate-y-6', 'lg:-rotate-2 lg:-translate-y-1 lg:z-10', 'lg:rotate-2 lg:-translate-y-1 lg:z-10', 'lg:rotate-6 lg:translate-y-6']
</script>

<template>
  <section id="auszeichnung" class="section-lift section-edge relative overflow-hidden py-24 md:py-32" aria-labelledby="awards-title">
    <div class="pointer-events-none absolute right-0 top-0 h-[40rem] w-[40rem] translate-x-1/3 -translate-y-1/3 rounded-full bg-falstaff/15 blur-[140px]" aria-hidden="true" />
    <EmberField :count="18" :seed="3" rise="110vh" :intensity="0.6" />

    <div class="container-x relative">
      <div class="grid items-end gap-10 lg:grid-cols-2">
        <div v-reveal>
          <p class="eyebrow">Falstaff Streetfood Guide</p>
          <h2 id="awards-title" class="h-display mt-5 text-[clamp(2.6rem,7vw,5.25rem)]">
            4× in Folge.<br /><span class="text-fire">Einzigartig</span> in Kärnten.
          </h2>
        </div>
        <p v-reveal="100" class="max-w-xl text-lg leading-relaxed text-cream-muted lg:justify-self-end">
          {{ awardClaim }} Für uns ist das Bestätigung und Ansporn zugleich – jeden einzelnen Tag am Spieß.
        </p>
      </div>

      <!-- Urkunden -->
      <div class="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-0">
        <figure
          v-for="(a, i) in awards"
          :key="a.year"
          v-reveal="i * 120"
          class="group relative transition-transform duration-500 lg:-mx-3 lg:hover:z-20 lg:hover:-translate-y-4 lg:hover:rotate-0"
          :class="tilt[i]"
        >
          <div class="overflow-hidden rounded-2xl shadow-2xl shadow-black/60 ring-1 ring-white/10">
            <div
              class="flex aspect-[4/5] w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-coal-700 to-coal-850 p-5 text-center"
              role="img"
              :aria-label="`Auszeichnung ${a.title} für Kebab House Villach`"
            >
              <span class="inline-flex size-14 items-center justify-center rounded-full bg-falstaff text-white"><AppIcon name="award" :size="28" /></span>
              <span class="text-[10px] font-extrabold uppercase tracking-[0.2em] text-falstaff sm:text-xs">Falstaff</span>
              <span class="h-display text-5xl text-cream sm:text-6xl">{{ a.year }}</span>
              <span class="text-xs font-semibold uppercase tracking-[0.15em] text-cream-muted">Streetfood Guide</span>
            </div>
          </div>
          <figcaption class="mt-4 text-center lg:opacity-0 lg:transition-opacity lg:group-hover:opacity-100">
            <span class="h-display text-2xl text-cream">{{ a.year }}</span>
            <span class="block text-sm text-cream-muted">{{ a.text }}</span>
          </figcaption>
        </figure>
      </div>

      <!-- Punkte 2026 + Google -->
      <div class="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-5">
        <div ref="scoreRef" v-reveal class="card relative overflow-hidden p-7 sm:p-10 lg:col-span-3">
          <div class="flex flex-col gap-8 sm:flex-row sm:items-center">
            <div class="shrink-0">
              <p class="text-xs font-extrabold uppercase tracking-[0.2em] text-falstaff">Falstaff {{ latest.year }}</p>
              <p class="h-display mt-2 text-8xl tabular-nums text-cream sm:text-9xl">
                {{ counter }}<span class="ml-1 align-top text-2xl text-cream-dim sm:text-3xl">/100</span>
              </p>
              <p class="text-sm text-cream-muted">Punkte</p>
            </div>
            <ul class="flex-1 space-y-5">
              <li v-for="s in latest.scores" :key="s.label">
                <div class="mb-2 flex justify-between text-sm">
                  <span class="font-semibold text-cream">{{ s.label }}</span>
                  <span class="tabular-nums text-cream-muted">{{ s.value }}/{{ s.max }}</span>
                </div>
                <div class="h-2.5 overflow-hidden rounded-full bg-cream/10">
                  <div
                    class="h-full rounded-full bg-gradient-to-r from-falstaff to-amber transition-[width] duration-[1600ms] ease-out"
                    :style="{ width: animate ? '0%' : `${(s.value / s.max) * 100}%` }"
                  />
                </div>
              </li>
            </ul>
          </div>
        </div>

        <a
          v-reveal="120"
          :href="business.google.mapsUrl"
          target="_blank"
          rel="noopener"
          class="card group flex flex-col justify-between gap-6 p-7 transition hover:border-amber/40 sm:p-10 lg:col-span-2"
        >
          <div>
            <p class="text-xs font-extrabold uppercase tracking-[0.2em] text-amber">Google-Bewertungen</p>
            <div class="mt-3 flex items-end gap-4">
              <span class="h-display text-8xl text-cream sm:text-9xl">{{ String(business.google.rating).replace('.', ',') }}</span>
              <span class="mb-3 flex gap-1 text-amber">
                <AppIcon v-for="n in 5" :key="n" name="star" :size="22" />
              </span>
            </div>
            <p class="mt-2 text-cream-muted">aus {{ business.google.reviewCountLabel }} Bewertungen unserer Gäste</p>
          </div>
          <span class="inline-flex items-center gap-2 text-sm font-semibold text-cream">
            Bewertungen auf Google lesen
            <AppIcon name="external" :size="16" class="text-cream-dim transition group-hover:text-amber" />
          </span>
        </a>
      </div>
    </div>
  </section>
</template>
