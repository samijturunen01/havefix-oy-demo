/**
 * PROJECT FORM REGISTRY – the forms whose payload a backend receives, by form id.
 * apps-script/Site.js declares which form it serves (SITE.formId); the unit test
 * apps-script/site-sync.test.ts checks that its fields mirror the spec registered here.
 *
 * Havefix has one inquiry form: the quote request ("tarjouspyyntö") on /yhteystiedot. Its options
 * come from the verified service list (Google Business Profile description + trade register,
 * docs/CONTENT_SOURCES.md) – the service pages in src/data/services.ts link here with ?palvelu=…
 */
import type { FormSpec } from './core/forms/types'

export const SERVICE_OPTIONS = [
  { value: 'kiillotus', label: 'Kiillotus tai kovavahaus' },
  { value: 'pinnoite', label: 'Pinnoite' },
  { value: 'pesu-ja-sisapuhdistus', label: 'Pesu ja sisäpuhdistus' },
  { value: 'otsonointi', label: 'Otsonointi (hajunpoisto)' },
  { value: 'kiveniskut', label: 'Kiveniskujen korjaus' },
  { value: 'mainosteippaus', label: 'Mainosteippaus, suojakalvo tai tummennus' },
  { value: 'muu', label: 'Muu tai en ole varma' },
] as const

export const VEHICLE_OPTIONS = [
  { value: 'henkiloauto', label: 'Henkilöauto' },
  { value: 'pakettiauto', label: 'Pakettiauto tai muu iso auto' },
  { value: 'moottoripyora', label: 'Moottoripyörä' },
  { value: 'kypara', label: 'Kypärä' },
  { value: 'vene', label: 'Vene (alle 6 m)' },
  { value: 'muu', label: 'Muu' },
] as const

export type ServiceOption = (typeof SERVICE_OPTIONS)[number]['value']
export type VehicleOption = (typeof VEHICLE_OPTIONS)[number]['value']

export const quoteForm: FormSpec = {
  id: 'tarjous',
  fields: [
    { name: 'palvelu', label: 'Mitä haluat teettää?', type: 'radio', required: true, options: SERVICE_OPTIONS },
    { name: 'ajoneuvo', label: 'Mitä fiksataan?', type: 'radio', required: true, options: VEHICLE_OPTIONS },
    { name: 'malli', label: 'Merkki ja malli', type: 'text', maxLength: 80 },
    // Advertising decals are business work: ask for the company only when it is relevant.
    {
      name: 'yritys',
      label: 'Yrityksen nimi',
      type: 'text',
      maxLength: 100,
      autoComplete: 'organization',
      showWhen: (v) => v.palvelu === 'mainosteippaus',
    },
    { name: 'lisatiedot', label: 'Kerro lyhyesti toiveistasi ja ajoneuvon kunnosta', type: 'textarea', maxLength: 2000 },
    { name: 'ajankohta', label: 'Toivottu ajankohta', type: 'text', maxLength: 120 },
    { name: 'nimi', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'puhelin', label: 'Puhelinnumero', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel' },
    { name: 'email', label: 'Sähköposti', type: 'email', maxLength: 120, autoComplete: 'email' },
  ],
}

export const forms: Record<string, FormSpec> = {
  tarjous: quoteForm,
}
