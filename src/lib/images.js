import { SITE_URL } from '../config.js'

// Jedes Foto liegt genau einmal als optimierte WebP-Datei in public/img/<name>.webp
export const imgSrc = (name) => `/img/${name}.webp`
export const absoluteImage = (name) => SITE_URL + imgSrc(name)
