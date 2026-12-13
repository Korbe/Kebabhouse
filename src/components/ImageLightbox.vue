<script setup>
import { computed, watch, onBeforeUnmount, nextTick, ref } from 'vue'
import { imgSrc } from '../lib/images.js'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  items: { type: Array, required: true },
  index: { type: Number, default: null },
})
const emit = defineEmits(['update:index'])

const open = computed(() => props.index !== null)
const item = computed(() => (open.value ? props.items[props.index] : null))
const closeBtn = ref(null)
let lastFocus = null

const go = (dir) => emit('update:index', (props.index + dir + props.items.length) % props.items.length)
const close = () => emit('update:index', null)

function onKey(e) {
  if (!open.value) return
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowRight') go(1)
  else if (e.key === 'ArrowLeft') go(-1)
}

let touchX = null
const onTouchStart = (e) => (touchX = e.touches[0].clientX)
const onTouchEnd = (e) => {
  if (touchX === null) return
  const dx = e.changedTouches[0].clientX - touchX
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
  touchX = null
}

watch(open, async (isOpen) => {
  if (typeof document === 'undefined') return
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
  if (isOpen) {
    lastFocus = document.activeElement
    window.addEventListener('keydown', onKey)
    await nextTick()
    closeBtn.value?.focus()
  } else {
    window.removeEventListener('keydown', onKey)
    lastFocus?.focus?.()
  }
})
onBeforeUnmount(() => {
  if (typeof window !== 'undefined') window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <Teleport to="body">
    <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0" leave-active-class="transition duration-200" leave-to-class="opacity-0">
      <div
        v-if="open"
        class="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        :aria-label="`Bild ${index + 1} von ${items.length}: ${item.alt}`"
        @click.self="close"
        @touchstart.passive="onTouchStart"
        @touchend.passive="onTouchEnd"
      >
        <figure class="flex max-h-full w-full flex-col items-center px-3 py-16 sm:px-20">
          <img
            :key="item.image"
            :src="imgSrc(item.image)"
            :alt="item.alt"
            class="max-h-[78vh] w-auto rounded-xl object-contain shadow-2xl"
          />
          <figcaption class="mt-4 max-w-2xl text-center text-sm text-cream-muted">
            <span class="mr-2 tabular-nums text-cream-dim">{{ index + 1 }} / {{ items.length }}</span>{{ item.alt }}
          </figcaption>
        </figure>

        <button ref="closeBtn" type="button" class="absolute right-3 top-3 inline-flex size-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Schließen" @click="close">
          <AppIcon name="x" :size="24" />
        </button>
        <button type="button" class="absolute left-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:inline-flex" aria-label="Vorheriges Bild" @click="go(-1)">
          <AppIcon name="chevron-left" :size="26" />
        </button>
        <button type="button" class="absolute right-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:inline-flex" aria-label="Nächstes Bild" @click="go(1)">
          <AppIcon name="chevron-right" :size="26" />
        </button>
      </div>
    </Transition>
  </Teleport>
</template>
