import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  ssgOptions: {
    // /impressum -> impressum/index.html: funktioniert auf jedem statischen Webspace ohne Server-Konfiguration
    dirStyle: 'nested',
    formatting: 'minify',
    script: 'async',
  },
  build: {
    assetsInlineLimit: 2048,
  },
})
