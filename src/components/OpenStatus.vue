<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { getOpenStatus } from '../lib/hours.js'

defineProps({ compact: { type: Boolean, default: false } })

// Erst im Browser berechnen (vorgerendertes HTML kennt die aktuelle Uhrzeit nicht)
const status = ref(null)
let timer
onMounted(() => {
  const update = () => (status.value = getOpenStatus())
  update()
  timer = setInterval(update, 60_000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <span
    class="inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur-sm transition-opacity duration-500"
    :class="[
      status ? 'opacity-100' : 'opacity-0',
      status?.open
        ? status.soon
          ? 'border-amber/40 bg-amber/10 text-amber'
          : 'border-basil/40 bg-basil/10 text-basil'
        : 'border-cream/15 bg-cream/5 text-cream-muted',
    ]"
    aria-live="polite"
  >
    <span class="pulse-dot inline-block size-2 rounded-full bg-current" :class="status?.open ? '' : 'opacity-60'" />
    <template v-if="status">
      <span class="text-current">{{ status.label }}</span>
      <span v-if="!compact && status.detail" class="font-normal text-cream-muted">· {{ status.detail }}</span>
    </template>
    <span v-else>&nbsp;</span>
  </span>
</template>
