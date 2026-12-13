<script setup>
import { imgSrc } from '../lib/images.js'

defineProps({
  image: { type: String, required: true },
  alt: { type: String, required: true },
  eager: { type: Boolean, default: false },
  imgClass: { type: String, default: '' },
})
</script>

<template>
  <img
    :src="imgSrc(image)"
    :alt="alt"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : 'auto'"
    decoding="async"
    :class="imgClass"
  />
</template>
