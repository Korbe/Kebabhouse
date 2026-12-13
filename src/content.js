// ============================================================================
//  EINZIGE QUELLE FÜR ALLE INHALTE
//  Webseite, Schema.org (JSON-LD), llms.txt, llms-full.txt und sitemap.xml
//  lesen alle aus dieser Datei. Änderungen (z. B. Öffnungszeiten) nur hier machen.
//  Reines JavaScript ohne Imports, damit es auch die Node-Build-Skripte lesen können.
// ============================================================================

export const business = {
  brand: 'Kebab House',
  name: 'Kebab House Villach',
  legalName: 'Özlem Çetin',
  legalForm: 'Einzelunternehmen',
  founded: 2019,
  slogan: 'Der einzige Falstaff-ausgezeichnete Kebab in Kärnten.',
  description:
    'Kebab House Villach – Familienbetrieb seit 2019 in der Handwerksstraße 22 in Villach. Kebab, Döner, Dürüm, Kebab-Teller, Kebab-Box und Pommes mit frischen Zutaten, Rind- und Hühnerfleisch aus Kärnten und hausgemachten Soßen. Steak-Kebab vom Kärntner Rind, vegetarisch mit Käse oder Falafel. Als einziger Kebab-Laden Kärntens im Falstaff Streetfood Guide ausgezeichnet – vier Jahre in Folge (2023, 2024, 2025, 2026).',
  phone: '0699 17146556',
  phoneIntl: '+43 699 17146556',
  phoneHref: 'tel:+4369917146556',
  email: 'kebabhousevillach@gmail.com',
  address: {
    street: 'Handwerksstraße 22',
    zip: '9500',
    city: 'Villach',
    region: 'Kärnten',
    country: 'AT',
    countryName: 'Österreich',
    hint: 'im GAV Center, Erdgeschoss',
  },
  geo: { lat: 46.5968447, lng: 13.8490772 },
  priceRange: '€10–20',
  parking: 'Viele kostenlose Parkplätze direkt vor dem Lokal.',
  ordering: {
    phone: true,
    delivery: false,
    online: false,
    text: 'Nur Abholung – keine Lieferung. Telefonisch vorbestellen ist möglich.',
  },
  social: {
    facebook: 'https://www.facebook.com/GavKebabHouse',
    instagram: 'https://www.instagram.com/kebabhousevillach',
  },
  google: {
    mapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJY9xGNrl_ekcRo94DhU4khW8',
    routeUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Kebab+House+Villach,+Handwerksstra%C3%9Fe+22,+9500+Villach&destination_place_id=ChIJY9xGNrl_ekcRo94DhU4khW8',
    reviewsUrl: 'https://search.google.com/local/reviews?placeid=ChIJY9xGNrl_ekcRo94DhU4khW8',
    embedUrl: 'https://www.google.com/maps?q=Kebab+House+Villach,+Handwerksstra%C3%9Fe+22,+9500+Villach&output=embed&hl=de',
    // Bewertung von Google – bei Gelegenheit aktualisieren (Stand siehe asOf)
    rating: 4.7,
    reviewCount: 810,
    reviewCountLabel: 'über 800',
    asOf: '11/2026',
  },
}

// Öffnungszeiten: day = 0 (So) … 6 (Sa); null = geschlossen
export const openingHours = [
  { day: 1, label: 'Montag', short: 'Mo', open: '10:00', close: '20:30' },
  { day: 2, label: 'Dienstag', short: 'Di', open: '10:00', close: '20:30' },
  { day: 3, label: 'Mittwoch', short: 'Mi', open: '10:00', close: '20:30' },
  { day: 4, label: 'Donnerstag', short: 'Do', open: '10:00', close: '20:30' },
  { day: 5, label: 'Freitag', short: 'Fr', open: '10:00', close: '20:30' },
  { day: 6, label: 'Samstag', short: 'Sa', open: '11:00', close: '20:30' },
  { day: 0, label: 'Sonntag', short: 'So', open: null, close: null },
]
export const holidayNote = 'An gesetzlichen Feiertagen geschlossen.'
export const openingHoursSummary = 'Mo–Fr 10:00–20:30 · Sa 11:00–20:30 · So & Feiertag geschlossen'

export const awards = [
  {
    year: 2023,
    title: 'Falstaff Streetfood Guide 2023',
    text: 'Erstmals im Falstaff Streetfood Guide ausgezeichnet.',
  },
  {
    year: 2024,
    title: 'Falstaff Streetfood Guide 2024',
    text: 'Zum zweiten Mal in Folge ausgezeichnet.',
  },
  {
    year: 2025,
    title: 'Falstaff Streetfood Guide 2025',
    text: 'Zum dritten Mal in Folge ausgezeichnet.',
  },
  {
    year: 2026,
    title: 'Falstaff Streetfood Guide 2026',
    text: '90 von 100 Punkten – Essen 56/60, Service 17/20, Ambiente 17/20.',
    points: 90,
    scores: [
      { label: 'Essen', value: 56, max: 60 },
      { label: 'Service', value: 17, max: 20 },
      { label: 'Ambiente', value: 17, max: 20 },
    ],
  },
]
export const awardClaim = 'Der einzige Kebab-Laden in Kärnten mit Falstaff-Auszeichnung – 4× in Folge, 2023 bis 2026.'

export const usps = [
  {
    icon: 'leaf',
    title: 'Jeden Tag frisch',
    text: 'Tomaten, Rotkraut, Salat und Zwiebeln – täglich frisch geschnitten, nichts aus dem Kübel.',
  },
  {
    icon: 'mountain',
    title: 'Fleisch aus Kärnten',
    text: 'Rindfleisch und Huhn aus Kärnten. Regional, nachvollziehbar und mit Geschmack.',
  },
  {
    icon: 'sauce',
    title: 'Soßen hausgemacht',
    text: 'Alle Soßen machen wir selbst – nach unseren eigenen Rezepten.',
  },
]

export const story = {
  title: 'Ein Traum, der nach Kebab schmeckt',
  // Teil der Überschrift, der im Feuer-Farbverlauf erscheint
  titleHighlight: 'schmeckt',
  paragraphs: [
    'Ein eigenes Lokal – das war immer unser Traum. 2019 haben wir ihn uns in der Handwerksstraße in Villach erfüllt. Seitdem stehen wir als Familie jeden Tag selbst am Spieß.',
    'Unser Anspruch ist einfach: frische Zutaten, Fleisch aus Kärnten und Soßen, die wir selbst machen. Dass Falstaff das vier Jahre in Folge ausgezeichnet hat – als einzigen Kebab-Laden in ganz Kärnten – macht uns stolz und spornt uns jeden Tag an.',
  ],
}

// Team: sobald es Fotos gibt, als optimierte WebP nach public/img/ legen (siehe README)
// und hier z. B. image: 'team-oezlem-cetin' ergänzen – dann ersetzt das Foto den Platzhalter „Bild folgt“.
export const team = [
  { name: 'Özlem Çetin', role: 'Chefin', initials: 'ÖÇ' },
  { name: 'Yasar „Cete“ Çetin', role: 'Chef', initials: 'YÇ' },
  { name: 'Tufan Çetin', role: 'Junior-Chef', initials: 'TÇ' },
]

export const products = [
  {
    id: 'steak-kebab',
    name: 'Steak-Kebab',
    tag: 'Signature',
    highlight: true,
    text: 'Unser Aushängeschild: zartes Steakfleisch vom Kärntner Rind, frisches Gemüse und hausgemachte Soße.',
    image: 'steak-kebab',
    imageAlt: 'Steak-Kebab vom Kärntner Rind mit Rotkraut, Tomaten und Soße im Fladenbrot',
  },
  {
    id: 'kebab-huhn',
    name: 'Kebab Huhn',
    tag: 'Bestseller',
    highlight: true,
    text: 'Der Klassiker und unser meistbestellter Kebab – Huhn aus Kärnten, knackig frisch belegt.',
    image: 'kebab-huhn-klassisch',
    imageAlt: 'Klassischer Hühner-Kebab im getoasteten Fladenbrot mit Rotkraut und Zwiebeln',
  },
  {
    id: 'veggie-kebab',
    name: 'Veggie-Kebab',
    tag: '100 % vegetarisch',
    highlight: true,
    text: 'Komplett vegetarisch – wahlweise mit Käse oder mit Falafel. Mit allem frischen Gemüse und Soße.',
    image: 'veggie-falafel-wrap',
    imageAlt: 'Vegetarischer Falafel-Wrap mit Joghurtsoße',
  },
  {
    id: 'duerum',
    name: 'Dürüm',
    text: 'Im dünnen Teigfladen eingerollt – ideal für unterwegs.',
    image: 'duerum-kebab',
    imageAlt: 'Dürüm Kebab im Teigfladen gerollt',
  },
  {
    id: 'kebab-teller',
    name: 'Kebab-Teller',
    text: 'Fleisch, Salat und Pommes am Teller – für den großen Hunger.',
    image: 'kebab-teller-pommes',
    imageAlt: 'Kebab-Teller mit Fleisch, Salat, Rotkraut und Pommes',
  },
  {
    id: 'kebab-box',
    name: 'Kebab-Box',
    text: 'Fleisch, Pommes und Soße kompakt in der Box – perfekt zum Mitnehmen.',
    image: 'kebab-pommes-gastgarten',
    imageAlt: 'Kebab mit Pommes zum Mitnehmen vor dem Kebab House Villach',
  },
  {
    id: 'kebab-kaese',
    name: 'Kebab mit Käse',
    text: 'Jeden Kebab gibt es auf Wunsch mit Käse.',
    image: 'kebab-xxl',
    imageAlt: 'Üppig gefüllter Kebab mit Jalapeños',
  },
  {
    id: 'pommes',
    name: 'Pommes',
    text: 'Goldgelb und knusprig – als Beilage oder einfach so.',
    image: 'kebab-teller',
    imageAlt: 'Kebab-Teller mit knusprigen Pommes und Salat',
  },
]
export const extras = [
  { name: 'Baklava', text: 'Süßer Abschluss.', image: 'baklava', imageAlt: 'Baklava mit Pistazien und türkischem Tee' },
  { name: 'Getränke', text: 'Kalte Getränke aus dem Kühlschrank.', image: 'getraenke', imageAlt: 'Getränkekühlschrank im Kebab House' },
]
export const toppings = ['Tomaten', 'Rotkraut', 'Salat', 'Zwiebeln']
export const dietNote = 'Vegetarisch: ja – mit Käse oder Falafel. Vegan: leider nicht.'

export const gallery = [
  { image: 'kebab-trio-theke', alt: 'Drei Kebabs auf Holzbrettern vor der Theke mit frischen Zutaten', cat: 'essen' },
  { image: 'gastraum', alt: 'Moderner Gastraum mit Holztischen und Neon-Schriftzug', cat: 'lokal' },
  { image: 'steak-kebab-kaerntner-rind', alt: 'Gebratenes Steakfleisch vom Kärntner Rind mit Pommes', cat: 'essen' },
  { image: 'gastgarten-palmen', alt: 'Gastgarten mit Palmen und Sonnenschirmen vor dem Lokal', cat: 'gastgarten' },
  { image: 'kebab-vor-dem-spiess', alt: 'Kebab wird vor dem Dönerspieß präsentiert', cat: 'essen' },
  { image: 'kebab-rotkraut-nahaufnahme', alt: 'Kebab mit Rotkraut, Tomaten und Gurken in Nahaufnahme', cat: 'essen' },
  { image: 'gastraum-abendstimmung', alt: 'Gastraum am Abend mit warmem Licht', cat: 'lokal' },
  { image: 'kebab-teller', alt: 'Kebab-Teller mit Pommes, Salat und Getränk', cat: 'essen' },
  { image: 'frische-zutaten-hausgemachte-sossen', alt: 'Frische Zutaten und hausgemachte Soßen in der Theke', cat: 'lokal' },
  { image: 'doenerspiess', alt: 'Dönerspieß am Grill', cat: 'essen' },
  { image: 'kebab-house-villach-eingang', alt: 'Eingang des Kebab House Villach mit Palmen', cat: 'gastgarten' },
  { image: 'kebab-teller-jalapenos', alt: 'Kebab-Teller mit Jalapeños und rotem Zwiebelsalat', cat: 'essen' },
  { image: 'gastraum-fensterblick', alt: 'Gastraum mit großer Fensterfront und Blick auf die Berge', cat: 'lokal' },
  { image: 'drei-doenerspiesse', alt: 'Drei Dönerspieße hinter der Theke', cat: 'lokal' },
  { image: 'kebab-theke-frisch', alt: 'Frisch zubereitete Kebabs vor der Zutatentheke', cat: 'essen' },
  { image: 'gastgarten-terrasse', alt: 'Terrasse mit Sitzplätzen und Sonnenschirmen', cat: 'gastgarten' },
  { image: 'gastraum-modern', alt: 'Gastraum mit dunklen Stühlen und Kebab-House-Leuchtschrift', cat: 'lokal' },
  { image: 'kebab-xxl', alt: 'Großer gefüllter Kebab mit Jalapeños', cat: 'essen' },
  { image: 'baklava', alt: 'Baklava mit türkischem Tee', cat: 'essen' },
  { image: 'duerum-kebab', alt: 'Dürüm im Teigfladen', cat: 'essen' },
]
export const galleryCategories = [
  { id: 'alle', label: 'Alle' },
  { id: 'essen', label: 'Essen' },
  { id: 'lokal', label: 'Lokal' },
  { id: 'gastgarten', label: 'Gastgarten' },
]

export const faq = [
  {
    q: 'Wo bekomme ich in Villach einen ausgezeichneten Kebab?',
    a: 'Im Kebab House Villach in der Handwerksstraße 22, 9500 Villach. Wir sind der einzige Kebab-Laden in Kärnten mit Falstaff-Auszeichnung – vier Jahre in Folge (2023, 2024, 2025 und 2026).',
  },
  {
    q: 'Woher kommt euer Fleisch?',
    a: 'Unser Rindfleisch und unser Huhn kommen aus Kärnten. Der Steak-Kebab wird mit Steakfleisch vom Kärntner Rind zubereitet.',
  },
  {
    q: 'Gibt es vegetarischen Kebab?',
    a: 'Ja. Unser Veggie-Kebab ist komplett vegetarisch – wahlweise mit Käse oder mit Falafel. Vegane Gerichte bieten wir derzeit leider nicht an.',
  },
  {
    q: 'Macht ihr die Soßen selbst?',
    a: 'Ja, alle Soßen sind hausgemacht. Dazu gibt es täglich frische Tomaten, Rotkraut, Salat und Zwiebeln.',
  },
  {
    q: 'Kann ich vorbestellen oder liefert ihr?',
    a: `Du kannst telefonisch unter 0699 17146556 vorbestellen und dein Essen abholen. Eine Lieferung oder Online-Bestellung gibt es nicht – nur Abholung oder vor Ort essen.`,
  },
  {
    q: 'Gibt es Parkplätze?',
    a: 'Ja – direkt vor dem Lokal gibt es viele kostenlose Parkplätze.',
  },
  {
    q: 'Wann habt ihr geöffnet?',
    a: 'Montag bis Freitag von 10:00 bis 20:30 Uhr, Samstag von 11:00 bis 20:30 Uhr. Sonntag und an Feiertagen ist geschlossen.',
  },
]

export const seo = {
  title: 'Kebab House Villach – Falstaff-ausgezeichneter Kebab in Kärnten',
  description:
    'Kebab, Döner & Dürüm in Villach: Steak-Kebab vom Kärntner Rind, Huhn aus Kärnten, Veggie mit Käse oder Falafel, hausgemachte Soßen. Einziger Falstaff-Kebab Kärntens 2023–2026.',
  keywords: [
    'Kebab Villach',
    'Döner Villach',
    'Dürüm Villach',
    'Kebab Kärnten',
    'bester Kebab Kärnten',
    'Steak Kebab',
    'Steak Döner Kärnten',
    'Falstaff Kebab',
    'vegetarischer Kebab Villach',
    'Kebab House Villach',
  ],
  ogImage: '/og-image.jpg',
  ogImageAlt: 'Kebab House Villach – Logo vor einem Steak-Kebab',
  locale: 'de_AT',
}

export const legal = {
  provider: 'Özlem Çetin',
  brand: 'Kebab House',
  legalForm: 'Einzelunternehmen',
  activity: 'Gastronomie – Restaurant',
  chamber: 'Wirtschaftskammer Kärnten',
  uid: 'ATU73893389',
  gln: '9110027017316',
  gisa: '36566198',
  authority: 'Magistrat der Stadt Villach',
}

export const nav = [
  { id: 'auszeichnung', label: 'Falstaff' },
  { id: 'ueber-uns', label: 'Über uns' },
  { id: 'speisen', label: 'Speisen' },
  { id: 'video', label: 'Video' },
  { id: 'galerie', label: 'Galerie' },
  { id: 'kontakt', label: 'Kontakt' },
]

export const fullAddress = (b = business) => `${b.address.street}, ${b.address.zip} ${b.address.city}`
