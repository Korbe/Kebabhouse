<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { business } from '../../content.js'
import AppIcon from '../AppIcon.vue'
import EmberField from '../EmberField.vue'

const video = ref(null)
const playing = ref(false)
const muted = ref(true)
let io
let userPaused = false

function play() {
  video.value?.play().then(() => (playing.value = true)).catch(() => (playing.value = false))
}
function pause() {
  video.value?.pause()
  playing.value = false
}
function toggle() {
  if (playing.value) {
    userPaused = true
    pause()
  } else {
    userPaused = false
    play()
  }
}
function toggleMute() {
  const v = video.value
  v.muted = !v.muted
  muted.value = v.muted
  if (!playing.value) {
    userPaused = false
    play()
  }
}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || !('IntersectionObserver' in window)) return
  // Nur abspielen, solange das Video sichtbar ist (spart Akku & Datenvolumen)
  io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting && !userPaused) play()
      else if (!e.isIntersecting && playing.value) pause()
    },
    { threshold: 0.35 },
  )
  io.observe(video.value)
})
onBeforeUnmount(() => io?.disconnect())

const points = [
  { icon: 'mountain', text: 'Steak-Kebab – nur echtes Kärntner Steak' },
  { icon: 'flame', text: 'Steak-Dürüm – unser Signature Dish' },
  { icon: 'award', text: '90 Falstaff-Punkte 2026' },
]
</script>

<template>
  <section id="video" class="section-dark section-edge relative overflow-hidden py-24 md:py-32" aria-labelledby="video-title">
    <div class="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 rounded-full bg-flame/15 blur-[150px]" aria-hidden="true" />
    <EmberField :count="22" :seed="5" rise="110vh" :intensity="0.75" />
    <div class="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
      <div v-reveal>
        <p class="eyebrow">Unser Spot</p>
        <h2 id="video-title" class="h-display mt-5 text-[clamp(2.6rem,7vw,5.25rem)]">
          Normaler Döner?<br /><span class="text-fire">Nicht bei uns.</span>
        </h2>
        <p class="mt-6 max-w-lg text-lg leading-relaxed text-cream-muted">
          Bei uns gibt's Steak-Kebab und Steak-Dürüm aus echtem Kärntner Steak – ausgezeichnet mit 90 Falstaff-Punkten. 15 Sekunden, die Hunger machen.
        </p>
        <ul class="mt-8 space-y-3">
          <li v-for="p in points" :key="p.text" class="flex items-center gap-3 text-cream">
            <span class="inline-flex size-10 items-center justify-center rounded-xl bg-ember/15 text-ember"><AppIcon :name="p.icon" :size="20" /></span>
            {{ p.text }}
          </li>
        </ul>
        <div class="mt-10 flex flex-wrap gap-3">
          <a :href="business.google.routeUrl" target="_blank" rel="noopener" class="btn btn-primary" data-track="route"><AppIcon name="route" :size="18" /> Jetzt probieren</a>
          <a :href="business.social.instagram" target="_blank" rel="noopener" class="btn btn-ghost"><AppIcon name="instagram" :size="18" /> Mehr auf Instagram</a>
        </div>
      </div>

      <div v-reveal="120" class="relative mx-auto w-full max-w-[22rem] sm:max-w-sm">
        <div class="pointer-events-none absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-flame/50 via-ember/25 to-transparent opacity-80 blur-2xl" aria-hidden="true" />
        <div class="relative aspect-[9/16] overflow-hidden rounded-[2.25rem] border-[6px] border-coal-700 bg-black shadow-2xl shadow-black/70 ring-1 ring-cream/15">
          <video
            ref="video"
            class="absolute inset-0 h-full w-full object-cover"
            src="/video/kebab-house-villach.mp4"
            poster="/img/kebab-vor-dem-spiess.webp"
            preload="none"
            width="576"
            height="1024"
            muted
            loop
            playsinline
            disablepictureinpicture
            aria-label="Werbespot Kebab House Villach: Steak-Kebab und Steak-Dürüm (15 Sekunden)"
            @click="toggle"
            @play="playing = true"
            @pause="playing = false"
          >
            Dein Browser unterstützt keine Videos. <a href="/video/kebab-house-villach.mp4">Video herunterladen</a>.
          </video>

          <button
            v-if="!playing"
            type="button"
            class="absolute inset-0 flex items-center justify-center bg-black/30 transition hover:bg-black/15"
            aria-label="Video abspielen"
            @click="toggle"
          >
            <span class="relative inline-flex size-20 items-center justify-center rounded-full bg-flame text-white">
              <AppIcon name="play" :size="32" class="relative ml-1" />
            </span>
          </button>

          <div class="absolute inset-x-3 bottom-3 flex justify-between gap-2">
            <button
              type="button"
              class="inline-flex size-11 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80"
              :aria-label="playing ? 'Video pausieren' : 'Video abspielen'"
              @click="toggle"
            >
              <AppIcon :name="playing ? 'pause' : 'play'" :size="18" />
            </button>
            <button
              type="button"
              class="inline-flex h-11 items-center gap-2 rounded-full bg-black/60 px-4 text-sm font-semibold text-white backdrop-blur transition hover:bg-black/80"
              :aria-label="muted ? 'Ton einschalten' : 'Ton ausschalten'"
              @click="toggleMute"
            >
              <AppIcon :name="muted ? 'mute' : 'volume'" :size="18" />
              {{ muted ? 'Ton an' : 'Ton aus' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
