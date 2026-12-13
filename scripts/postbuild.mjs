// Läuft nach `vite-ssg build`: erzeugt llms.txt, llms-full.txt, sitemap.xml, robots.txt, 404.html und .htaccess
// – alles aus src/content.js, damit Website und Maschinen-Texte nie auseinanderlaufen.
import { writeFileSync, copyFileSync, existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const c = await import(pathToFileURL(path.join(root, 'src', 'content.js')).href)
const { SITE_URL } = await import(pathToFileURL(path.join(root, 'src', 'config.js')).href)

const { business: b, openingHours, holidayNote, awards, awardClaim, usps, story, team, products, extras, toppings, dietNote, faq, seo, legal } = c
const addr = `${b.address.street}, ${b.address.zip} ${b.address.city}, ${b.address.region}, ${b.address.countryName}`
const today = new Date().toISOString().slice(0, 10)
const hoursLines = openingHours.map((o) => `- ${o.label}: ${o.open ? `${o.open}–${o.close} Uhr` : 'geschlossen'}`).join('\n')
const rating = String(b.google.rating).replace('.', ',')

// ---------------------------------------------------------------- llms.txt
const llms = `# ${b.name}

> ${b.description}

${b.name} ist ein familiengeführtes Kebab-Lokal in Villach (Kärnten, Österreich), gegründet ${b.founded}. ${awardClaim} Google-Bewertung: ${rating} von 5 Sternen (${b.google.reviewCountLabel} Bewertungen, Stand ${b.google.asOf}).

## Auf einen Blick

- Adresse: ${addr} (${b.address.hint})
- Telefon: ${b.phone} (${b.phoneIntl})
- E-Mail: ${b.email}
- Öffnungszeiten: Mo–Fr 10:00–20:30, Sa 11:00–20:30, So und an Feiertagen geschlossen
- Bestellen: ${b.ordering.text}
- Parken: ${b.parking}
- Spezialitäten: Steak-Kebab vom Kärntner Rind, Kebab Huhn (Huhn aus Kärnten), Veggie-Kebab mit Käse oder Falafel
- Auszeichnung: Falstaff Streetfood Guide 2023, 2024, 2025 und 2026 – vier Jahre in Folge (2026: 90 Punkte)
- Vegetarisch: ja · Vegan: nein

## Seiten

- [Startseite](${SITE_URL}/): Auszeichnungen, Über uns, Speisen, Werbespot, Galerie, FAQ, Öffnungszeiten und Anfahrt
- [Impressum](${SITE_URL}/impressum/): Anbieterkennzeichnung und Offenlegung
- [Datenschutz](${SITE_URL}/datenschutz/): Datenschutzerklärung

## Ausführliche Informationen

- [llms-full.txt](${SITE_URL}/llms-full.txt): Alle Fakten zu Speisen, Team, Auszeichnungen, Öffnungszeiten, Anfahrt und FAQ als Fließtext

## Externe Profile

- [Google Maps](${b.google.mapsUrl})
- [Instagram](${b.social.instagram})
- [Facebook](${b.social.facebook})
`

// ---------------------------------------------------------------- llms-full.txt
const llmsFull = `# ${b.name} – Vollständige Informationen

> ${b.description}

Website: ${SITE_URL}/
Stand: ${today}

## Das Wichtigste

- Name: ${b.name} (Marke: ${b.brand})
- Art: Kebab-Lokal / Streetfood-Restaurant, Familienbetrieb
- Gegründet: ${b.founded}
- Adresse: ${addr}
- Lage: ${b.address.hint}
- Koordinaten: ${b.geo.lat}, ${b.geo.lng}
- Telefon: ${b.phone} (international ${b.phoneIntl})
- E-Mail: ${b.email}
- Preisniveau: ${b.priceRange} pro Person
- Google-Bewertung: ${rating}/5 aus ${b.google.reviewCountLabel} Bewertungen (Stand ${b.google.asOf})

## Auszeichnungen

${awardClaim}

${awards.map((a) => `- ${a.title}: ${a.text}`).join('\n')}

## Öffnungszeiten

${hoursLines}

${holidayNote}

## Bestellen, Abholen, Parken

- ${b.ordering.text}
- Telefonische Vorbestellung: ${b.phone}
- Lieferung: nein
- Online-Bestellung: nein
- Parken: ${b.parking}
- Route: ${b.google.routeUrl}

## Über uns

${story.paragraphs.join('\n\n')}

### Was uns ausmacht

${usps.map((u) => `- ${u.title}: ${u.text}`).join('\n')}

### Team (Familie Çetin)

${team.map((t) => `- ${t.name} – ${t.role}`).join('\n')}

## Speisen

Es gibt keine Online-Speisekarte mit Preisen. Das Angebot:

${products.map((p) => `### ${p.name}${p.tag ? ` (${p.tag})` : ''}\n\n${p.text}`).join('\n\n')}

### Außerdem

${extras.map((e) => `- ${e.name}: ${e.text}`).join('\n')}

### Zutaten

- Fleisch: Rindfleisch aus Kärnten (Steak-Kebab) und Huhn aus Kärnten
- Frisches Gemüse: ${toppings.join(', ')}
- Soßen: alle hausgemacht
- ${dietNote}
- Beliebtestes Gericht: Kebab klassisch mit Huhn

## Häufige Fragen

${faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Links

- Website: ${SITE_URL}/
- Google Maps: ${b.google.mapsUrl}
- Instagram: ${b.social.instagram}
- Facebook: ${b.social.facebook}
- Impressum: ${SITE_URL}/impressum/
- Datenschutz: ${SITE_URL}/datenschutz/

## Unternehmensangaben

- Inhaberin: ${legal.provider} (${legal.legalForm})
- Tätigkeitsbereich: ${legal.activity}
- UID: ${legal.uid}
- Mitglied der ${legal.chamber}
`

writeFileSync(path.join(dist, 'llms.txt'), llms)
writeFileSync(path.join(dist, 'llms-full.txt'), llmsFull)

// ---------------------------------------------------------------- sitemap.xml (inkl. Bilder)
const img = (slug, caption) =>
  `    <image:image><image:loc>${SITE_URL}/img/${slug}.webp</image:loc><image:caption>${esc(caption)}</image:caption></image:image>`
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const homeImages = [
  ...products.map((p) => img(p.image, p.imageAlt)),
  ...c.gallery.map((g) => img(g.image, g.alt)),
  ...awards.filter((a) => a.image).map((a) => img(a.image, a.title)),
]
const uniqueHomeImages = [...new Set(homeImages)]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
${uniqueHomeImages.join('\n')}
  </url>
  <url><loc>${SITE_URL}/impressum/</loc><lastmod>${today}</lastmod><changefreq>yearly</changefreq><priority>0.2</priority></url>
  <url><loc>${SITE_URL}/datenschutz/</loc><lastmod>${today}</lastmod><changefreq>yearly</changefreq><priority>0.2</priority></url>
</urlset>
`
writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)

// ---------------------------------------------------------------- robots.txt
writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *
Allow: /
Disallow: /404/

Sitemap: ${SITE_URL}/sitemap.xml
`,
)

// ---------------------------------------------------------------- 404.html
const notFound = path.join(dist, '404', 'index.html')
if (existsSync(notFound)) copyFileSync(notFound, path.join(dist, '404.html'))

// ---------------------------------------------------------------- .htaccess
// Wird nur auf Apache-Servern ausgewertet; auf anderen Servern ist die Datei wirkungslos und schadet nicht.
writeFileSync(
  path.join(dist, '.htaccess'),
  `# Kebab House Villach – optionale Apache-Einstellungen (falls vom Hoster unterstützt)
ErrorDocument 404 /404.html
Options -Indexes
AddDefaultCharset UTF-8
AddType text/plain .txt
AddType image/avif .avif
AddType application/manifest+json .webmanifest

<IfModule mod_rewrite.c>
  RewriteEngine On
  # HTTPS + ohne www
  RewriteCond %{HTTPS} off [OR]
  RewriteCond %{HTTP_HOST} ^www\\. [NC]
  RewriteRule ^ https://kebabhouse.at%{REQUEST_URI} [L,R=301]
</IfModule>

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  <FilesMatch "\\.(js|css|woff2|avif|webp|jpg|png|svg|mp4)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\\.(html|txt|xml)$">
    Header set Cache-Control "public, max-age=0, must-revalidate"
  </FilesMatch>
</IfModule>
`,
)

console.log('✓ llms.txt, llms-full.txt, sitemap.xml, robots.txt, 404.html, .htaccess')
