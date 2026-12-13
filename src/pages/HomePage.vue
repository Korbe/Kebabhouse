<script setup>
import { useHead } from '@unhead/vue'
import { seo } from '../content.js'
import { usePageSeo, useJsonLd, restaurantSchema, websiteSchema, faqSchema } from '../lib/seo.js'
import { imgSrc } from '../lib/images.js'
import HeroSection from '../components/sections/HeroSection.vue'
import AwardsSection from '../components/sections/AwardsSection.vue'
import AboutSection from '../components/sections/AboutSection.vue'
import ProductsSection from '../components/sections/ProductsSection.vue'
import VideoSection from '../components/sections/VideoSection.vue'
import GallerySection from '../components/sections/GallerySection.vue'
import FaqSection from '../components/sections/FaqSection.vue'
import VisitSection from '../components/sections/VisitSection.vue'

usePageSeo({ title: seo.title, description: seo.description, path: '/' })
useJsonLd(restaurantSchema(), websiteSchema(), faqSchema())
useHead({
  meta: [{ name: 'keywords', content: seo.keywords.join(', ') }],
  link: [
    // Hero-Bild so früh wie möglich laden (LCP)
    { rel: 'preload', as: 'image', type: 'image/webp', href: imgSrc('steak-kebab'), fetchpriority: 'high' },
  ],
})
</script>

<template>
  <HeroSection />
  <AwardsSection />
  <AboutSection />
  <ProductsSection />
  <VideoSection />
  <GallerySection />
  <FaqSection />
  <VisitSection />
</template>
