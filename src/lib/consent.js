// Cookie-Einwilligung: EINE Entscheidung für alles (Google Maps + Google Analytics).
// - „Akzeptieren“ lädt Google Maps und – falls eine Mess-ID gesetzt ist – Google Analytics 4.
// - „Ablehnen“ lädt nichts davon.
// - Die Entscheidung liegt im localStorage (technisch notwendig, kein Tracking) und gilt 12 Monate.
// - Über „Cookie-Einstellungen“ im Footer kann sie jederzeit geändert werden.
import { reactive, readonly } from 'vue'
import { CONSENT_STORAGE_KEY, GA_MEASUREMENT_ID } from '../config.js'

const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000

const state = reactive({
  ready: false, // erst nach dem Lesen im Browser true (verhindert Flackern beim Vorrendern)
  choice: null, // null | 'accepted' | 'rejected'
  bannerOpen: false,
})

export const consent = readonly(state)
export const hasConsent = () => state.choice === 'accepted'

function read() {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data?.choice || Date.now() - data.ts > MAX_AGE_MS) return null
    return data.choice
  } catch {
    return null
  }
}

function write(choice) {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ choice, ts: Date.now() }))
  } catch {
    /* privater Modus o. Ä. – Entscheidung gilt dann nur für diesen Seitenaufruf */
  }
}

export function initConsent() {
  state.choice = read()
  state.ready = true
  state.bannerOpen = state.choice === null
  if (state.choice === 'accepted') loadAnalytics()
}

export function acceptAll() {
  state.choice = 'accepted'
  state.bannerOpen = false
  write('accepted')
  loadAnalytics()
}

export function rejectAll() {
  const wasAccepted = state.choice === 'accepted'
  state.choice = 'rejected'
  state.bannerOpen = false
  write('rejected')
  if (wasAccepted) {
    deleteAnalyticsCookies()
    // bereits geladene Dienste (Maps-iframe, gtag) vollständig entfernen
    window.location.reload()
  }
}

export function openConsentSettings() {
  state.bannerOpen = true
}
export function closeConsentBanner() {
  if (state.choice !== null) state.bannerOpen = false
}

// ---------------------------------------------------------------------------
// Google Analytics 4 (vorbereitet – Mess-ID in src/config.js eintragen)
// ---------------------------------------------------------------------------
let gaLoaded = false

export function loadAnalytics() {
  if (gaLoaded || !GA_MEASUREMENT_ID || typeof window === 'undefined') return
  if (state.choice !== 'accepted') return
  gaLoaded = true

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  // Consent Mode v2: Standard „verweigert“, dann nur Statistik freigeben – keine Werbung
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  })
  window.gtag('consent', 'update', { analytics_storage: 'granted' })
  window.gtag('js', new Date())
  window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true })

  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`
  document.head.appendChild(s)
}

/** Seitenaufruf bei Routenwechsel melden (nur wenn GA geladen ist) */
export function trackPageView(path) {
  if (!gaLoaded || !window.gtag) return
  window.gtag('event', 'page_view', { page_path: path, page_location: window.location.href, page_title: document.title })
}

function deleteAnalyticsCookies() {
  const host = window.location.hostname
  const domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')]
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim()
    if (/^_ga|^_gid|^_gat/.test(name)) {
      domains.forEach((d) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/;${d ? ' domain=' + d + ';' : ''}`
      })
    }
  })
}
