<script setup>
import { business, legal, fullAddress } from '../content.js'
import { usePageSeo, useJsonLd, breadcrumbSchema } from '../lib/seo.js'
import { openConsentSettings, consent } from '../lib/consent.js'
import LegalLayout from '../components/LegalLayout.vue'

usePageSeo({
  title: 'Datenschutzerklärung – Kebab House Villach',
  description: 'Datenschutzerklärung von Kebab House Villach: Hosting, Cookie-Einwilligung, Google Maps, Google Analytics, Kontaktaufnahme und deine Rechte nach DSGVO.',
  path: '/datenschutz/',
})
useJsonLd(breadcrumbSchema('Datenschutz', '/datenschutz/'))
</script>

<template>
  <LegalLayout title="Datenschutz">
    <p class="!text-cream">
      Der Schutz deiner persönlichen Daten ist uns wichtig. Wir verarbeiten deine Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO, DSG, TKG 2021). In dieser
      Datenschutzerklärung informieren wir dich über die wichtigsten Aspekte der Datenverarbeitung auf dieser Website.
    </p>

    <div class="mt-8 rounded-2xl border border-cream/10 bg-cream/5 p-5">
      <p class="!text-cream"><strong>Deine aktuelle Cookie-Entscheidung:</strong>
        <span v-if="!consent.ready">–</span>
        <span v-else-if="consent.choice === 'accepted'"> akzeptiert</span>
        <span v-else-if="consent.choice === 'rejected'"> abgelehnt</span>
        <span v-else> noch keine Entscheidung</span>
      </p>
      <button type="button" class="btn btn-primary mt-4" @click="openConsentSettings">Cookie-Einstellungen ändern</button>
    </div>

    <h2>1. Verantwortliche</h2>
    <p>
      {{ legal.provider }} ({{ business.name }})<br />
      {{ fullAddress() }}, {{ business.address.countryName }}<br />
      E-Mail: <a :href="'mailto:' + business.email">{{ business.email }}</a><br />
      Telefon: <a :href="business.phoneHref">{{ business.phone }}</a>
    </p>

    <h2>2. Hosting und Server-Logfiles</h2>
    <p>
      Diese Website wird auf einem Server unseres Hosting-Anbieters betrieben: World4You Internet Services GmbH, Wolfgang-Pauli-Straße 2, BT3, 4020 Linz, Österreich
      (<a href="https://www.world4you.com" target="_blank" rel="noopener">www.world4you.com</a>). Beim Aufruf der Website werden technisch notwendige Daten automatisch in Server-Logfiles gespeichert (z. B.
      IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser und Betriebssystem, Referrer). Diese Daten dienen ausschließlich dem sicheren und stabilen Betrieb der Website und werden nicht mit
      anderen Daten zusammengeführt.
    </p>
    <p>Rechtsgrundlage: berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO) an einem sicheren und funktionsfähigen Webangebot.</p>

    <h2>3. Schriften und Inhalte</h2>
    <p>
      Alle Schriftarten, Bilder und Videos werden direkt von unserem eigenen Server geladen. Es wird dafür keine Verbindung zu Google Fonts oder anderen Drittanbietern hergestellt.
    </p>

    <h2>4. Cookies und Einwilligung</h2>
    <p>
      Beim ersten Besuch fragen wir in einem Banner nach deiner Einwilligung. Es gibt genau eine Entscheidung: <strong class="text-cream">„Akzeptieren“</strong> erlaubt Google Maps und Google
      Analytics, <strong class="text-cream">„Ablehnen“</strong> lädt keinen dieser Dienste. Deine Entscheidung speichern wir im lokalen Speicher deines Browsers (localStorage, Eintrag
      „kh-consent-v1“) für 12 Monate, damit wir dich nicht bei jedem Besuch erneut fragen müssen. Dieser Eintrag ist technisch notwendig und wird nicht an uns oder Dritte übertragen.
    </p>
    <p>
      Rechtsgrundlage für Google Maps und Google Analytics ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 165 Abs. 3 TKG 2021). Du kannst sie jederzeit mit Wirkung für die Zukunft über
      „Cookie-Einstellungen“ ganz unten auf jeder Seite oder über den Button oben widerrufen.
    </p>

    <h2>5. Google Maps</h2>
    <p>
      Zur Darstellung unseres Standorts verwenden wir – nur nach deiner Einwilligung – Google Maps der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland („Google“). Beim Laden der
      Karte wird eine Verbindung zu Servern von Google hergestellt; dabei werden u. a. deine IP-Adresse und Informationen über die Nutzung der Karte an Google übermittelt und unter Umständen Cookies
      gesetzt. Es kann eine Übermittlung in die USA stattfinden; Google LLC ist unter dem EU-US Data Privacy Framework zertifiziert.
    </p>
    <p>
      Ohne Einwilligung zeigen wir nur einen Platzhalter ohne Verbindung zu Google. Mehr Informationen:
      <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">policies.google.com/privacy</a>.
    </p>

    <h2>6. Google Analytics</h2>
    <p>
      Sofern du eingewilligt hast, nutzen wir Google Analytics 4 der Google Ireland Limited, um die Nutzung unserer Website statistisch auszuwerten und unser Angebot zu verbessern. Dabei werden
      Cookies (z. B. „_ga“, „_ga_*“) gesetzt und Nutzungsdaten (z. B. aufgerufene Seiten, Verweildauer, Gerätetyp, ungefährer Standort) verarbeitet. IP-Adressen werden von Google Analytics 4
      nicht gespeichert. Werbefunktionen und personalisierte Werbung sind deaktiviert. Eine Übermittlung in die USA kann stattfinden (EU-US Data Privacy Framework). Die Daten werden nach der in Google Analytics
      eingestellten Aufbewahrungsdauer (höchstens 14 Monate) gelöscht.
    </p>
    <p>
      Mehr Informationen: <a href="https://support.google.com/analytics/answer/6004245" target="_blank" rel="noopener">support.google.com/analytics/answer/6004245</a>.
    </p>

    <h2>7. Links zu sozialen Netzwerken</h2>
    <p>
      Auf unserer Website verlinken wir auf unsere Seiten bei Instagram und Facebook (Meta Platforms Ireland Ltd.). Es handelt sich um reine Links – es werden keine Inhalte oder Skripte dieser
      Netzwerke auf unserer Website eingebunden. Erst wenn du einen Link anklickst, gelten die Datenschutzbestimmungen des jeweiligen Netzwerks.
    </p>

    <h2>8. Kontakt per E-Mail oder Telefon</h2>
    <p>
      Wenn du uns per E-Mail oder Telefon kontaktierst (z. B. für eine Vorbestellung), verarbeiten wir deine Angaben ausschließlich zur Bearbeitung deiner Anfrage. Rechtsgrundlage ist Art. 6 Abs. 1
      lit. b DSGVO (vorvertragliche Maßnahmen) bzw. lit. f DSGVO. Die Daten werden gelöscht, sobald sie nicht mehr benötigt werden und keine gesetzlichen Aufbewahrungspflichten bestehen.
    </p>

    <h2>9. Deine Rechte</h2>
    <p>Dir stehen grundsätzlich folgende Rechte zu:</p>
    <ul>
      <li>Auskunft (Art. 15 DSGVO)</li>
      <li>Berichtigung (Art. 16 DSGVO)</li>
      <li>Löschung (Art. 17 DSGVO)</li>
      <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
      <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
      <li>Widerspruch (Art. 21 DSGVO)</li>
      <li>Widerruf einer Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
    </ul>
    <p>
      Wende dich dafür einfach an <a :href="'mailto:' + business.email">{{ business.email }}</a>. Wenn du glaubst, dass die Verarbeitung deiner Daten gegen das Datenschutzrecht verstößt, kannst du
      dich bei der Aufsichtsbehörde beschweren: Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Wien,
      <a href="https://www.dsb.gv.at" target="_blank" rel="noopener">www.dsb.gv.at</a>.
    </p>

    <p class="mt-10 text-sm !text-cream-dim">Stand: Dezember 2026</p>
  </LegalLayout>
</template>
