import { useHead, useSeoMeta } from '@unhead/vue'
import { SITE_URL } from '../config.js'
import { business, seo, openingHours, awards, faq, fullAddress } from '../content.js'
import { absoluteImage } from './images.js'

/** Meta-Tags für eine Seite (Title, Description, Canonical, Open Graph, Twitter) */
export function usePageSeo({ title, description, path = '/', noindex = false }) {
  const url = SITE_URL + path
  const image = SITE_URL + seo.ogImage
  useSeoMeta({
    title,
    description,
    robots: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1',
    ogType: 'website',
    ogSiteName: business.name,
    ogLocale: seo.locale,
    ogTitle: title,
    ogDescription: description,
    ogUrl: url,
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: seo.ogImageAlt,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  })
  useHead({
    link: noindex ? [] : [{ rel: 'canonical', href: url }],
  })
}

/** JSON-LD einbinden */
export function useJsonLd(...objects) {
  useHead({
    script: objects.map((o) => ({
      type: 'application/ld+json',
      innerHTML: JSON.stringify(o),
    })),
  })
}

const dayMap = { 0: 'Sunday', 1: 'Monday', 2: 'Tuesday', 3: 'Wednesday', 4: 'Thursday', 5: 'Friday', 6: 'Saturday' }

export function restaurantSchema() {
  // Gleiche Zeiten zusammenfassen
  const groups = {}
  for (const o of openingHours.filter((o) => o.open)) {
    const k = `${o.open}-${o.close}`
    ;(groups[k] ||= { opens: o.open, closes: o.close, days: [] }).days.push(dayMap[o.day])
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${SITE_URL}/#restaurant`,
    name: business.name,
    alternateName: business.brand,
    description: business.description,
    slogan: business.slogan,
    url: `${SITE_URL}/`,
    telephone: business.phoneIntl,
    email: business.email,
    logo: `${SITE_URL}/logo-dark.png`,
    image: [
      `${SITE_URL}${seo.ogImage}`,
      absoluteImage('steak-kebab'),
      absoluteImage('kebab-trio-theke'),
      absoluteImage('gastraum'),
      absoluteImage('kebab-house-villach-eingang'),
    ],
    priceRange: business.priceRange,
    servesCuisine: ['Kebab', 'Döner', 'Dürüm', 'Türkisch', 'Streetfood'],
    foundingDate: String(business.founded),
    acceptsReservations: false,
    hasMap: business.google.mapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      postalCode: business.address.zip,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      addressCountry: business.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
    areaServed: [
      { '@type': 'City', name: 'Villach' },
      { '@type': 'State', name: 'Kärnten' },
    ],
    openingHoursSpecification: Object.values(groups).map((g) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: g.days,
      opens: g.opens,
      closes: g.closes,
    })),
    award: awards.map((a) => a.title),
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Kostenlose Parkplätze', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Gastgarten', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Abholung', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Lieferung', value: false },
    ],
    sameAs: [business.social.facebook, business.social.instagram, business.google.mapsUrl],
    founder: { '@type': 'Person', name: business.legalName },
    knowsAbout: ['Kebab', 'Döner', 'Steak-Kebab', 'Kärntner Rindfleisch', 'Huhn aus Kärnten', 'Hausgemachte Soßen'],
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: business.name,
    inLanguage: 'de-AT',
    publisher: { '@id': `${SITE_URL}/#restaurant` },
  }
}

export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function breadcrumbSchema(name, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
    ],
  }
}

export { fullAddress }
