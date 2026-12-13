<script setup>
// Aufsteigende Glut-Funken mit Glow. Positionen sind deterministisch (gleich beim Vorrendern und im Browser).
// Der Elternbereich braucht `relative overflow-hidden`.
const props = defineProps({
  count: { type: Number, default: 30 },
  seed: { type: Number, default: 1 },
  /** Höhe, bis zu der die Funken steigen (CSS-Länge) */
  rise: { type: String, default: '80vh' },
  /** Glutbett am unteren Rand anzeigen (standardmäßig aus) */
  bed: { type: Boolean, default: false },
  /** 0–1: Grundhelligkeit des Glutbetts */
  intensity: { type: Number, default: 1 },
})

const embers = Array.from({ length: props.count }, (_, i) => {
  const r = (n) => (Math.sin((i + 1) * 997.13 * props.seed + n * 77.7) + 1) / 2
  const big = r(9) > 0.72
  return {
    left: `${(r(1) * 100).toFixed(1)}%`,
    '--size': `${(big ? 8 + r(2) * 7 : 3.5 + r(2) * 4).toFixed(1)}px`,
    '--dur': `${(6 + r(3) * 9).toFixed(1)}s`,
    '--delay': `${(-r(4) * 15).toFixed(1)}s`,
    '--drift': `${((r(5) - 0.5) * 220).toFixed(0)}px`,
    '--sway': `${((r(6) - 0.5) * 70).toFixed(0)}px`,
    '--flicker': `${(0.6 + r(7) * 1.4).toFixed(2)}s`,
    '--rise': props.rise,
  }
})
</script>

<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <div v-if="bed" class="ember-bed" :style="{ '--bed': intensity }" />
    <span v-for="(e, i) in embers" :key="i" class="ember" :style="e" />
  </div>
</template>
