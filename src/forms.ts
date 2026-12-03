/**
 * PROJECT FORM REGISTRY – the forms whose payload a backend receives, by form id.
 * apps-script/Site.js declares which form it serves (SITE.formId); the unit test
 * apps-script/site-sync.test.ts checks that its fields mirror the spec registered here.
 *
 * Havefix has one inquiry form: the quote request ("tarjouspyyntö") on /yhteystiedot. Its options
 * come from the verified service list (docs/CONTENT_SOURCES.md) – see src/data/services.ts.
 */
import type { FormSpec } from './core/forms/types'

export const SERVICE_OPTIONS = [
  { value: 'ulkopesu', label: 'Ulkopesu' },
  { value: 'sisapuhdistus', label: 'Sisäpuhdistus' },
  { value: 'pesu-ja-sisapuhdistus', label: 'Ulkopesu + sisäpuhdistus' },
  { value: 'kiillotus', label: 'Kiillotus' },
  { value: 'mainosteippaus', label: 'Mainosteippaus' },
  { value: 'muu', label: 'Muu tai en ole varma' },
] as const

export const VEHICLE_OPTIONS = [
  { value: 'henkiloauto', label: 'Henkilöauto' },
  { value: 'pakettiauto', label: 'Pakettiauto tai muu iso auto' },
  { value: 'moottoripyora', label: 'Moottoripyörä' },
  { value: 'vene', label: 'Vene (alle 6 m)' },
  { value: 'muu', label: 'Muu ajoneuvo' },
] as const

export type ServiceOption = (typeof SERVICE_OPTIONS)[number]['value']
export type VehicleOption = (typeof VEHICLE_OPTIONS)[number]['value']

export const quoteForm: FormSpec = {
  id: 'tarjous',
  fields: [
    { name: 'palvelu', label: 'Mitä haluat teettää?', type: 'radio', required: true, options: SERVICE_OPTIONS },
    { name: 'ajoneuvo', label: 'Mikä ajoneuvo?', type: 'radio', required: true, options: VEHICLE_OPTIONS },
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
    { name: 'lisatiedot', label: 'Kerro lyhyesti toiveistasi tai ajoneuvon kunnosta', type: 'textarea', maxLength: 2000 },
    { name: 'ajankohta', label: 'Toivottu ajankohta', type: 'text', maxLength: 120 },
    { name: 'nimi', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'puhelin', label: 'Puhelinnumero', type: 'tel', required: true, maxLength: 30, autoComplete: 'tel' },
    { name: 'email', label: 'Sähköposti', type: 'email', maxLength: 120, autoComplete: 'email' },
  ],
}

export const forms: Record<string, FormSpec> = {
  tarjous: quoteForm,
}
