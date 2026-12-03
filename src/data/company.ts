/**
 * Verified company facts used across the pages. Sources and check dates: docs/CONTENT_SOURCES.md.
 * Contact basics (name, phone, email, address, business ID) live in site.config.ts → business.
 */
import { site } from '../../site.config'

const b = site.business

export const company = {
  legalName: b.legalName,
  displayName: 'Havefix',
  businessId: b.businessId,
  phone: b.phone,
  email: b.email,
  street: b.address.street,
  postalCode: b.address.postalCode,
  city: b.address.city,
  /** Trade register: founded 2024 (Havefix Oy). */
  founded: 2024,
  /** Google Business Profile, checked 3.12.2026. */
  hours: [
    { days: 'Ma–pe', time: '8–16' },
    { days: 'La–su', time: 'suljettu' },
  ],
  hoursShort: 'Ma–pe 8–16',
  /** Google Business Profile attribute. */
  accessibleEntrance: true,
  /** Facebook: opening party on 21.9.2024 (event on the page, thank-you post 24.9.2024). */
  openingParty: 'syyskuussa 2024',
  geo: { lat: 62.6178089, lng: 29.767188 },
} as const

export const fullAddress = `${company.street}, ${company.postalCode} ${company.city}`

const placeId = 'ChIJVZ_vxYqHm0YRfZLpvtRibv4'
const query = encodeURIComponent(`Havefix Oy, ${fullAddress}`)

export const links = {
  /** Facebook page and Instagram handle: verified on the Facebook page's contact info, 3.12.2026. */
  facebook: 'https://www.facebook.com/p/Autofiksaamo-Havefix-Oy-61560478377741/',
  instagram: 'https://www.instagram.com/autofiksaamohavefix/',
  /** WhatsApp number +358 50 369 4790 (Facebook contact info) – same as the phone number. */
  whatsapp: 'https://wa.me/358503694790',
  googleReviews: `https://search.google.com/local/reviews?placeid=${placeId}`,
  googleMaps: `https://www.google.com/maps/search/?api=1&query=${query}&query_place_id=${placeId}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${query}&destination_place_id=${placeId}`,
  /** Keyless Google Maps embed – loaded only after the visitor asks for it (ClickToLoadEmbed). */
  mapEmbed: `https://www.google.com/maps?q=${query}&hl=fi&z=16&output=embed`,
} as const

/**
 * Google rating and reviews – copied verbatim from Havefix's Google Business Profile on 3.12.2026
 * (all four reviews are positive, so all are shown; Master Prompt §6). Reviewer names shortened to
 * first name + initial (nickname as on Google). Refresh before production.
 */
export const googleRating = { value: 4.8, count: 4, checked: '3.12.2026' } as const

export interface Review {
  author: string
  stars: 4 | 5
  text: string
}

export const reviews: readonly Review[] = [
  { author: 'Olavi M.', stars: 5, text: 'Ammattilaiset asialla. Pinoteksia pintaan ja vanha Nissanikin näyttää nuoremmalta. Hyvä hyvä.' },
  {
    author: 'Jukka H.',
    stars: 4,
    text: 'Joo käytin auton eka kertaa fixsauksessa oli palvelu ja työn jälki erinomaista kiitos Antti paljon tulen käyttämään myös uudestaan Onnea ja hyvää jatkaa firmalle.',
  },
  { author: 'Matchoo', stars: 5, text: 'Todella hyvää palvelua ja puhdasta jälkeä. Suosittelen' },
  { author: 'Anna-Helena K.', stars: 5, text: 'Erinomainen työnjälki ja palvelu!' },
]

/** Finnish number format: 4.8 → "4,8". */
export const fi = (n: number) => n.toFixed(1).replace('.', ',')
