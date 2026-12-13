<script setup>
import { ref, computed } from 'vue'
import { gallery, galleryCategories, business } from '../../content.js'
import SiteImage from '../SiteImage.vue'
import ImageLightbox from '../ImageLightbox.vue'
import AppIcon from '../AppIcon.vue'

const filter = ref('alle')
const items = computed(() => (filter.value === 'alle' ? gallery : gallery.filter((g) => g.cat === filter.value)))
const active = ref(null)
</script>

<template>
  <section id="galerie" class="section-lift section-edge relative overflow-hidden py-24 md:py-32" aria-labelledby="gallery-title">
    <div class="container-x">
      <div class="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div v-reveal>
          <p class="eyebrow">Galerie</p>
          <h2 id="gallery-title" class="h-display mt-5 text-[clamp(2.6rem,7vw,5.25rem)]">
            Hunger <span class="text-fire">bekommen?</span>
          </h2>
        </div>
        <div v-reveal="100" class="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="group" aria-label="Galerie filtern">
          <div class="flex w-max gap-2">
            <button
              v-for="c in galleryCategories"
              :key="c.id"
              type="button"
              class="rounded-full border px-5 py-2.5 text-sm font-semibold transition"
              :class="filter === c.id ? 'border-flame bg-flame text-white' : 'border-cream/15 text-cream-muted hover:border-cream/40 hover:text-cream'"
              :aria-pressed="filter === c.id"
              @click="filter = c.id"
            >
              {{ c.label }}
            </button>
          </div>
        </div>
      </div>

      <TransitionGroup
        tag="ul"
        class="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4"
        move-class="transition duration-500"
        enter-active-class="transition duration-500"
        enter-from-class="opacity-0 scale-95"
      >
        <li v-for="(g, i) in items" :key="g.image">
          <button
            type="button"
            class="glow-ring group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-coal-800 ring-1 ring-cream/10 focus-visible:ring-2 focus-visible:ring-amber"
            :aria-label="`Bild vergrößern: ${g.alt}`"
            @click="active = i"
          >
            <SiteImage
              :image="g.image"
              :alt="g.alt"
              img-class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <span class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
        </li>
      </TransitionGroup>

      <div v-reveal class="mt-12 flex flex-col items-center gap-4 text-center">
        <p class="text-cream-muted">Mehr Bilder, Aktionen und News gibt's auf unseren Kanälen:</p>
        <div class="flex flex-wrap justify-center gap-3">
          <a :href="business.social.instagram" target="_blank" rel="noopener" class="btn btn-ghost"><AppIcon name="instagram" :size="18" /> @kebabhousevillach</a>
          <a :href="business.social.facebook" target="_blank" rel="noopener" class="btn btn-ghost"><AppIcon name="facebook" :size="18" /> Facebook</a>
        </div>
      </div>
    </div>

    <ImageLightbox v-model:index="active" :items="items" />
  </section>
</template>
