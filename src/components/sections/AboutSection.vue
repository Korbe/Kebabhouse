<script setup>
import { story, usps, team, business } from '../../content.js'
import SiteImage from '../SiteImage.vue'
import AppIcon from '../AppIcon.vue'
import PhotoPlaceholder from '../PhotoPlaceholder.vue'
</script>

<template>
  <section id="ueber-uns" class="section-dark section-edge relative overflow-hidden py-24 md:py-32" aria-labelledby="about-title">
    <div class="pointer-events-none absolute -left-32 top-24 h-[34rem] w-[34rem] rounded-full bg-flame/15 blur-[140px]" aria-hidden="true" />
    <div class="pointer-events-none absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-ember/10 blur-[140px]" aria-hidden="true" />
    <div class="container-x relative">
      <div class="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <!-- Bildcollage -->
        <div v-reveal class="relative order-2 lg:order-1">
          <div class="grid grid-cols-5 grid-rows-6 gap-3 sm:gap-4" style="aspect-ratio: 1 / 1.05">
            <div class="col-span-3 row-span-6 overflow-hidden rounded-3xl">
              <SiteImage image="kebab-trio-theke" alt="Drei frisch zubereitete Kebabs vor dem Spieß im Kebab House Villach" img-class="h-full w-full object-cover" class="block h-full" />
            </div>
            <div class="col-span-2 row-span-3 overflow-hidden rounded-3xl">
              <SiteImage image="frische-zutaten-hausgemachte-sossen" alt="Frisches Gemüse und hausgemachte Soßen in der Theke" img-class="h-full w-full object-cover" class="block h-full" />
            </div>
            <div class="col-span-2 row-span-3 overflow-hidden rounded-3xl">
              <SiteImage image="gastraum" alt="Gemütlicher, moderner Gastraum des Kebab House" img-class="h-full w-full object-cover" class="block h-full" />
            </div>
          </div>
          <div class="absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-cream/15 bg-coal-800/95 px-5 py-3 shadow-xl backdrop-blur sm:left-6 sm:translate-x-0">
            <span class="h-display text-3xl text-ember">{{ new Date().getFullYear() - business.founded }}+</span>
            <span class="text-xs font-semibold leading-tight text-cream-muted">Jahre<br />am Spieß</span>
          </div>
        </div>

        <!-- Text -->
        <div class="order-1 lg:order-2">
          <p v-reveal class="eyebrow">Über uns</p>
          <h2 v-reveal id="about-title" class="h-display mt-5 text-[clamp(2.6rem,6.5vw,4.75rem)]">
            {{ story.title.replace(story.titleHighlight, '').trim() }} <span class="text-fire">{{ story.titleHighlight }}</span>
          </h2>
          <div v-reveal="80" class="mt-6 space-y-4 text-lg leading-relaxed text-cream-muted">
            <p v-for="(p, i) in story.paragraphs" :key="i">{{ p }}</p>
          </div>

          <ul class="mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <li v-for="(u, i) in usps" :key="u.title" v-reveal="i * 90" class="card flex flex-col gap-4 p-5 lg:flex-row lg:items-center">
              <span class="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-ember/15 text-ember">
                <AppIcon :name="u.icon" :size="22" />
              </span>
              <div>
                <h3 class="font-bold text-cream">{{ u.title }}</h3>
                <p class="mt-1 text-sm leading-relaxed text-cream-muted">{{ u.text }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- Team -->
      <div class="mt-24 md:mt-32">
        <div v-reveal class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h3 class="h-display text-3xl sm:text-4xl">Die Familie hinter dem Spieß</h3>
          <p class="max-w-md text-cream-muted">Bei uns steht kein anonymes Franchise am Grill, sondern Familie Çetin – jeden Tag persönlich.</p>
        </div>
        <ul class="mt-8 grid gap-5 sm:grid-cols-3">
          <li v-for="(m, i) in team" :key="m.name" v-reveal="i * 90" class="card group overflow-hidden p-2.5">
            <div class="relative aspect-[4/5] overflow-hidden rounded-[1.1rem] ring-1 ring-cream/10">
              <SiteImage
                v-if="m.image"
                :image="m.image"
                :alt="`${m.name} – ${m.role} im Kebab House Villach`"
                img-class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                class="block h-full"
              />
              <PhotoPlaceholder v-else :initials="m.initials" :seed="i * 3 + 11" />
            </div>
            <div class="flex items-center justify-between gap-3 px-3 pb-2 pt-4">
              <div>
                <p class="text-lg font-bold text-cream">{{ m.name }}</p>
                <p class="text-sm font-semibold text-ember">{{ m.role }}</p>
              </div>
              <span class="h-display inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-flame to-ember text-base text-white shadow-[0_0_24px_2px] shadow-flame/50" aria-hidden="true">
                {{ m.initials }}
              </span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
