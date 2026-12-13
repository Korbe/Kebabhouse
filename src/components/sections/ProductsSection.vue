<script setup>
import { products, extras, toppings, dietNote, business } from '../../content.js'
import SiteImage from '../SiteImage.vue'
import AppIcon from '../AppIcon.vue'

const featured = products.filter((p) => p.highlight)
const more = products.filter((p) => !p.highlight)

const steps = [
  { n: '01', title: 'Fleisch oder Veggie', text: 'Steak vom Kärntner Rind, Huhn aus Kärnten – oder vegetarisch mit Käse oder Falafel.' },
  { n: '02', title: 'Frisches Gemüse', text: 'Täglich frisch geschnitten:', chips: toppings },
  { n: '03', title: 'Hausgemachte Soße', text: 'Nach eigenem Rezept, in unserer Küche gemacht – das schmeckt man.' },
]
</script>

<template>
  <section id="speisen" class="section-lift section-edge relative overflow-hidden py-24 md:py-32" aria-labelledby="products-title">
    <div class="pointer-events-none absolute -left-40 top-40 h-[36rem] w-[36rem] rounded-full bg-flame/20 blur-[140px]" aria-hidden="true" />
    <div class="pointer-events-none absolute -right-40 bottom-20 h-[30rem] w-[30rem] rounded-full bg-ember/15 blur-[140px]" aria-hidden="true" />
    <div class="container-x relative">
      <div class="grid items-end gap-8 lg:grid-cols-2">
        <div v-reveal>
          <p class="eyebrow">Unsere Speisen</p>
          <h2 id="products-title" class="h-display mt-5 text-[clamp(2.6rem,7vw,5.25rem)]">
            Kebab, wie er<br /><span class="text-fire">sein soll.</span>
          </h2>
        </div>
        <p v-reveal="100" class="max-w-xl text-lg leading-relaxed text-cream-muted lg:justify-self-end">
          Keine endlose Karte, sondern ehrliche Klassiker – mit Rindfleisch und Huhn aus Kärnten, täglich frischem Gemüse und Soßen aus der eigenen Küche.
        </p>
      </div>

      <!-- Highlights -->
      <div class="mt-14 grid gap-5 md:grid-cols-3">
        <article
          v-for="(p, i) in featured"
          :key="p.id"
          v-reveal="i * 110"
          class="glow-ring group relative overflow-hidden rounded-3xl bg-coal-800 ring-1 ring-cream/10"
          :class="i === 0 ? 'md:row-span-1' : ''"
        >
          <div class="relative aspect-[4/5] overflow-hidden">
            <SiteImage
              :image="p.image"
              :alt="p.imageAlt"
              img-class="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              class="block h-full"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-coal-950 via-coal-950/30 to-transparent" />
            <span class="absolute left-4 top-4 rounded-full bg-flame px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_0_24px_2px] shadow-flame/60">{{ p.tag }}</span>
          </div>
          <div class="absolute inset-x-0 bottom-0 p-6">
            <h3 class="h-display text-4xl text-cream">{{ p.name }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-cream-muted sm:text-base">{{ p.text }}</p>
          </div>
        </article>
      </div>

      <!-- Weitere -->
      <ul class="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-5">
        <li v-for="(p, i) in more" :key="p.id" v-reveal="i * 70" class="glow-ring group overflow-hidden rounded-3xl bg-coal-800 ring-1 ring-cream/10">
          <div class="aspect-square overflow-hidden">
            <SiteImage
              :image="p.image"
              :alt="p.imageAlt"
              img-class="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              class="block h-full"
            />
          </div>
          <div class="p-4 sm:p-5">
            <h3 class="h-display text-2xl text-cream">{{ p.name }}</h3>
            <p class="mt-1 text-xs leading-relaxed text-cream-muted sm:text-sm">{{ p.text }}</p>
          </div>
        </li>
      </ul>

      <!-- So baust du deinen Kebab -->
      <div v-reveal class="mt-20 rounded-[2rem] border border-cream/10 bg-gradient-to-br from-coal-700/60 to-coal-900 p-6 sm:p-10 lg:p-14">
        <h3 class="h-display text-3xl sm:text-5xl">So wird dein Kebab gemacht</h3>
        <ol class="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          <li v-for="s in steps" :key="s.n" class="relative">
            <span class="h-display text-6xl text-flame/80">{{ s.n }}</span>
            <h4 class="mt-2 text-xl font-bold text-cream">{{ s.title }}</h4>
            <p class="mt-2 leading-relaxed text-cream-muted">{{ s.text }}</p>
            <ul v-if="s.chips" class="mt-3 flex flex-wrap gap-2">
              <li v-for="c in s.chips" :key="c" class="rounded-full border border-basil/30 bg-basil/10 px-3 py-1 text-sm font-semibold text-basil">{{ c }}</li>
            </ul>
          </li>
        </ol>
        <p class="mt-10 inline-flex items-center gap-2 rounded-full bg-cream/5 px-4 py-2 text-sm text-cream-muted">
          <AppIcon name="leaf" :size="16" class="text-basil" /> {{ dietNote }}
        </p>
      </div>

      <!-- Extras + Abholung -->
      <div class="mt-5 grid gap-5 lg:grid-cols-3">
        <div v-for="e in extras" :key="e.name" v-reveal class="card flex items-center gap-5 overflow-hidden p-3 pr-6">
          <div class="size-24 shrink-0 overflow-hidden rounded-2xl sm:size-28">
            <SiteImage :image="e.image" :alt="e.imageAlt" img-class="h-full w-full object-cover" class="block h-full" />
          </div>
          <div>
            <h3 class="h-display text-2xl text-cream">{{ e.name }}</h3>
            <p class="text-sm text-cream-muted">{{ e.text }}</p>
          </div>
        </div>
        <div v-reveal class="card flex flex-col justify-center gap-3 p-6">
          <p class="flex items-center gap-2 font-bold text-cream"><AppIcon name="bag" :size="20" class="text-ember" /> Zum Mitnehmen</p>
          <p class="text-sm leading-relaxed text-cream-muted">{{ business.ordering.text }}</p>
          <a :href="business.phoneHref" class="inline-flex items-center gap-2 text-sm font-semibold text-amber hover:underline"><AppIcon name="phone" :size="16" /> {{ business.phone }}</a>
        </div>
      </div>
    </div>
  </section>
</template>
