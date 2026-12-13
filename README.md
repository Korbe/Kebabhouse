# Kebab House Villach – kebabhouse.at

One-Pager mit Vue 3 + Vite + vite-ssg (reines JavaScript), Tailwind CSS und @unhead/vue.
Alle Seiten werden zu statischem HTML vorgerendert – ideal für einfachen Webspace ohne Server-Konfiguration.

## Befehle

```bash
npm install        # einmalig
npm run dev        # Entwicklung: http://localhost:5173
npm run build      # Produktions-Build nach dist/
npm run preview    # gebauten Stand ansehen: http://localhost:4173
```

`npm run build` rendert alle Seiten nach `dist/` und erzeugt danach `llms.txt`, `llms-full.txt`, `sitemap.xml`, `robots.txt`, `404.html` und `.htaccess` (`scripts/postbuild.mjs`).

## Hochladen (World4You)

`npm run deploy` baut die Seite und lädt sie per SSH auf den Server (`deploy.ps1`).

Von Hand: den **Inhalt** des Ordners `dist/` (nicht den Ordner selbst) ins Web-Hauptverzeichnis hochladen.
Auch die versteckte Datei `.htaccess` mit hochladen – auf Apache-Servern greifen dann 404-Seite, HTTPS-Weiterleitung und Caching; auf anderen Servern schadet sie nicht.

## Inhalte ändern

Alle Texte, Öffnungszeiten, Speisen, FAQ, Google-Bewertung usw. stehen in **`src/content.js`**.
Website, Schema.org-Daten, llms.txt und Sitemap werden daraus erzeugt – danach `npm run build` und neu hochladen.

## Fotos

Jedes Foto liegt genau **einmal** als optimierte WebP-Datei in `public/img/` (max. 1200 px an der längsten Seite, Qualität ~74, ca. 15–200 KB).
Neues Foto: vorher auf diese Größe bringen (z. B. mit [squoosh.app](https://squoosh.app): WebP, Qualität 74, max. 1200 px), als `public/img/<name>.webp` ablegen und in `src/content.js` mit `<name>` eintragen.
Die Originale in `assets/` werden von der Website nicht verwendet.

## Google Analytics aktivieren

In **`src/config.js`** die Mess-ID eintragen:

```js
export const GA_MEASUREMENT_ID = 'G-XXXXXXXXXX'
```

GA4 wird nur geladen, nachdem im Cookie-Banner (oder über den Button in der Karte) auf „Akzeptieren“ geklickt wurde – mit Consent Mode v2, ohne Werbefunktionen.
In Google Analytics unter *Datenaufbewahrung* höchstens 14 Monate einstellen (so steht es in der Datenschutzerklärung).

## Cookie-Einwilligung

Eine einzige Entscheidung (Akzeptieren / Ablehnen) gilt für Google Maps **und** Google Analytics.
Gespeichert im `localStorage` (`kh-consent-v1`) für 12 Monate. „Cookie-Einstellungen“ im Footer öffnet den Banner erneut; Ablehnen nach vorheriger Zustimmung löscht GA-Cookies und lädt die Seite neu.
