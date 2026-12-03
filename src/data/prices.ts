/**
 * Havefix price list – copied from the "HINNASTO" image Havefix posted on its own Facebook page on
 * 7.3.2025 (source-assets/original/facebook/havefix-fb-hinnasto-2025.jpg, docs/CONTENT_SOURCES.md).
 * Every price is a starting price ("alk.") and includes 25,5 % VAT, as on the original.
 * Abbreviations of the original: ha = henkilöauto, pa = pakettiauto.
 * The customer must confirm the prices before production (the SumUp shop lists myllytys at 70 €).
 */
export interface PriceItem {
  id: string
  name: string
  /** Optional clarification shown under the name. */
  detail?: string
  /** Starting price in euros, VAT included. */
  from: number
}

export interface PriceGroup {
  title: string
  items: readonly PriceItem[]
}

export const priceList = {
  published: '7.3.2025',
  vatNote: 'Hinnat ovat alkaen-hintoja ja sisältävät arvonlisäveron 25,5 %.',
  groups: [
    {
      title: 'Pesut ja vahaukset',
      items: [
        { id: 'ulkopesu-ha', name: 'Ulkopesu', detail: 'Henkilöauto', from: 30 },
        { id: 'ulkopesu-pa-pieni', name: 'Ulkopesu', detail: 'Pieni pakettiauto', from: 40 },
        { id: 'ulkopesu-pa-iso', name: 'Ulkopesu', detail: 'Iso pakettiauto', from: 60 },
        { id: 'shinewax-ha', name: 'Ulkopesu + Shine Wax', detail: 'Henkilöauto', from: 90 },
        { id: 'shinewax-pa-pieni', name: 'Ulkopesu + Shine Wax', detail: 'Pieni pakettiauto', from: 120 },
        { id: 'shinewax-pa-iso', name: 'Ulkopesu + Shine Wax', detail: 'Iso pakettiauto', from: 160 },
        { id: 'kestovaha-ha', name: 'Ulkopesu + kestovaha', detail: 'Henkilöauto', from: 150 },
      ],
    },
    {
      title: 'Sisäpuhdistus',
      items: [
        { id: 'sisapuhdistus-ha', name: 'Sisäpuhdistus', detail: 'Henkilöauto – imurointi, ikkunat, pölyt ja matot', from: 80 },
        { id: 'penkkien-pesu', name: 'Penkkien pesu', from: 80 },
        { id: 'moottorin-pesu', name: 'Moottorin pesu', detail: 'Omalla vastuulla', from: 40 },
      ],
    },
    {
      title: 'Kiillotus, pinnoitteet ja suojaus',
      items: [
        { id: 'myllytys', name: 'Myllytys', detail: 'Maalipinnan konekiillotus', from: 100 },
        { id: 'pinnoite-1v', name: 'Pinnoite, 1 vuosi', from: 240 },
        { id: 'pinnoite-3v', name: 'Pinnoite, 3 vuotta', from: 480 },
        { id: 'lastaussuoja', name: 'Takapuskurin lastaussuoja', detail: 'Kirkas tai musta suojakalvo', from: 80 },
      ],
    },
  ] satisfies PriceGroup[],
} as const

const allItems = priceList.groups.flatMap((g) => g.items)

export function priceById(id: string): PriceItem {
  const item = allItems.find((i) => i.id === id)
  if (!item) throw new Error(`Unknown price "${id}"`)
  return item
}

const NBSP = String.fromCharCode(0xa0)
/** 80 → "80 €" (Finnish format, non-breaking space). */
export const euro = (n: number) => `${n}${NBSP}€`
