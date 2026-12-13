// Öffnungsstatus in Echtzeit (Zeitzone Europe/Vienna) inkl. österreichischer gesetzlicher Feiertage.
import { openingHours } from '../content.js'

const pad = (n) => String(n).padStart(2, '0')

/** Aktuelle Zeit in Wien als { y, m, d, weekday, minutes } */
export function viennaNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Vienna',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (t) => parts.find((p) => p.type === t)?.value
  const wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[get('weekday')]
  return {
    y: +get('year'),
    m: +get('month'),
    d: +get('day'),
    weekday: wd,
    minutes: +get('hour') * 60 + +get('minute'),
  }
}

/** Ostersonntag (Gauß / anonymer gregorianischer Algorithmus) */
function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return new Date(Date.UTC(y, month - 1, day))
}

const holidayCache = new Map()
/** Gesetzliche Feiertage in Österreich als Set von 'MM-DD' */
export function austrianHolidays(y) {
  if (holidayCache.has(y)) return holidayCache.get(y)
  const fixed = ['01-01', '01-06', '05-01', '08-15', '10-26', '11-01', '12-08', '12-25', '12-26']
  const e = easter(y)
  const rel = (days) => {
    const dt = new Date(e.getTime() + days * 86400000)
    return `${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())}`
  }
  const set = new Set([...fixed, rel(1), rel(39), rel(50), rel(60)]) // Ostermontag, Christi Himmelfahrt, Pfingstmontag, Fronleichnam
  holidayCache.set(y, set)
  return set
}

export const isHoliday = (y, m, d) => austrianHolidays(y).has(`${pad(m)}-${pad(d)}`)

const toMin = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}
const hoursFor = (weekday) => openingHours.find((o) => o.day === weekday)

function addDays({ y, m, d }, n) {
  const dt = new Date(Date.UTC(y, m - 1, d + n))
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate(), weekday: dt.getUTCDay() }
}

/**
 * Status für Badge: { open, soon, label, detail }
 */
export function getOpenStatus(date = new Date()) {
  const now = viennaNow(date)
  const today = hoursFor(now.weekday)
  const holidayToday = isHoliday(now.y, now.m, now.d)

  if (!holidayToday && today?.open) {
    const o = toMin(today.open), c = toMin(today.close)
    if (now.minutes >= o && now.minutes < c) {
      const soon = c - now.minutes <= 30
      return { open: true, soon, label: soon ? 'Schließt bald' : 'Jetzt geöffnet', detail: `bis ${today.close} Uhr` }
    }
    if (now.minutes < o) {
      return { open: false, soon: false, label: 'Noch geschlossen', detail: `öffnet heute um ${today.open} Uhr` }
    }
  }

  // nächsten Öffnungstag suchen
  for (let i = 1; i <= 10; i++) {
    const next = addDays(now, i)
    const h = hoursFor(next.weekday)
    if (h?.open && !isHoliday(next.y, next.m, next.d)) {
      const when = i === 1 ? 'morgen' : h.label
      return {
        open: false,
        soon: false,
        label: holidayToday ? 'Heute Feiertag' : 'Geschlossen',
        detail: `öffnet ${when} um ${h.open} Uhr`,
      }
    }
  }
  return { open: false, soon: false, label: 'Geschlossen', detail: '' }
}

/** Heutiger Wochentag in Wien (0–6) */
export const todayWeekday = () => viennaNow().weekday
