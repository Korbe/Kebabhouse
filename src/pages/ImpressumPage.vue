<script setup>
import { business, legal, fullAddress } from '../content.js'
import { usePageSeo, useJsonLd, breadcrumbSchema } from '../lib/seo.js'
import LegalLayout from '../components/LegalLayout.vue'

usePageSeo({
  title: 'Impressum – Kebab House Villach',
  description: 'Impressum und Offenlegung gemäß § 5 ECG und § 25 MedienG von Kebab House Villach (Özlem Çetin), Handwerksstraße 22, 9500 Villach.',
  path: '/impressum/',
})
useJsonLd(breadcrumbSchema('Impressum', '/impressum/'))
</script>

<template>
  <LegalLayout title="Impressum">
    <p>Informationen gemäß § 5 E-Commerce-Gesetz (ECG), § 14 Unternehmensgesetzbuch, § 63 Gewerbeordnung und Offenlegungspflicht gemäß § 25 Mediengesetz.</p>

    <h2>Diensteanbieter</h2>
    <p>
      <strong class="text-cream">{{ legal.provider }}</strong><br />
      Marke: {{ legal.brand }}<br />
      {{ fullAddress() }}<br />
      {{ business.address.countryName }}
    </p>

    <h2>Kontakt</h2>
    <p>
      E-Mail: <a :href="'mailto:' + business.email">{{ business.email }}</a><br />
      Telefon: <a :href="business.phoneHref">{{ business.phone }}</a>
    </p>

    <h2>Unternehmensdaten</h2>
    <dl>
      <dt>Rechtsform</dt>
      <dd>{{ legal.legalForm }}</dd>
      <dt>Tätigkeitsbereich bzw. Unternehmensgegenstand</dt>
      <dd>{{ legal.activity }}</dd>
      <dt>Umsatzsteuer-Identifikationsnummer (UID)</dt>
      <dd>{{ legal.uid }}</dd>
      <dt>GLN-Zahl</dt>
      <dd>{{ legal.gln }}</dd>
      <dt>GISA-Zahl</dt>
      <dd>{{ legal.gisa }}</dd>
      <dt>Kammer/Berufsverband – Zugehörigkeit</dt>
      <dd>{{ legal.chamber }}</dd>
      <dt>Anwendbare Rechtsvorschriften</dt>
      <dd>Gewerbeordnung (GewO), abrufbar unter <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener">www.ris.bka.gv.at</a></dd>
      <dt>Aufsichtsbehörde gem. ECG (E-Commerce-Gesetz)</dt>
      <dd>{{ legal.authority }}</dd>
    </dl>

    <h2>Offenlegung gemäß § 25 Mediengesetz</h2>
    <p>
      Medieninhaberin: {{ legal.provider }}, {{ fullAddress() }}.<br />
      Grundlegende Richtung (Blattlinie): Information über das Restaurant {{ business.name }}, seine Speisen, Öffnungszeiten und Neuigkeiten.
    </p>

    <h2>Haftung für Inhalte und Links</h2>
    <p>
      Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Für die Inhalte
      verlinkter externer Seiten sind ausschließlich deren Betreiber verantwortlich. Sollten Sie auf rechtswidrige Inhalte aufmerksam werden, bitten wir um einen Hinweis – wir entfernen solche Links
      umgehend.
    </p>

    <h2>Urheberrecht</h2>
    <p>Texte, Fotos, Videos und Grafiken dieser Website sind urheberrechtlich geschützt. Eine Verwendung ist nur mit ausdrücklicher Zustimmung von {{ legal.provider }} erlaubt.</p>
  </LegalLayout>
</template>
