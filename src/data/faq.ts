/**
 * General questions for /usein-kysyttya (service-specific questions live in services.ts).
 * Answers state only verified facts (hours, address, services, the published starting prices) or
 * general guidance; no response times or durations are promised because they are not public.
 */
import { company, fullAddress } from './company'
import { euro, priceById } from './prices'

export interface FaqItem {
  question: string
  answer: string
  /** Optional internal link shown under the answer. */
  link?: { label: string; to: string }
}

export interface FaqGroup {
  id: string
  title: string
  items: readonly FaqItem[]
}

export const faqGroups: readonly FaqGroup[] = [
  {
    id: 'hinta-ja-varaus',
    title: 'Hinta ja ajanvaraus',
    items: [
      {
        question: 'Paljonko fiksaus maksaa?',
        answer: `Havefixin hinnasto on alkaen-hinnasto: esimerkiksi henkilöauton ulkopesu alkaen ${euro(priceById('ulkopesu-ha').from)}, sisäpuhdistus alkaen ${euro(priceById('sisapuhdistus-ha').from)} ja yhden vuoden pinnoite alkaen ${euro(priceById('pinnoite-1v').from)}. Lopullinen hinta riippuu ajoneuvon koosta ja kunnosta sekä työn laajuudesta, joten saat tarkan hinnan tarjouksena ennen kuin mitään sovitaan.`,
        link: { label: 'Katso hinnasto', to: '/palvelut#hinnasto' },
      },
      {
        question: 'Miten varaan ajan?',
        answer: `Soita numeroon ${company.phone} arkisin ${company.hoursShort.toLowerCase()}, lähetä viesti WhatsAppissa samaan numeroon tai täytä tarjouspyyntö lomakkeella. Työn sisältö ja sopiva aika sovitaan yhdessä.`,
        link: { label: 'Yhteystiedot', to: '/yhteystiedot' },
      },
      {
        question: 'Kauanko fiksaus kestää?',
        answer:
          'Kesto riippuu palvelusta ja ajoneuvon kunnosta: pesu on nopeampi kuin perusteellinen sisäpuhdistus, kiillotus tai pinnoitus. Kysy arvio kestosta tarjouksen yhteydessä, niin voit suunnitella päiväsi.',
      },
      {
        question: 'Saako Havefixiltä lahjakortin?',
        answer: 'Kyllä. Lahjakortin saa haluamallesi summalle, ja sen voi noutaa fiksaamolta. Sopivan paketin voi myös räätälöidä yhdessä.',
        link: { label: 'Lahjakortti', to: '/yritys' },
      },
      {
        question: 'Mitä tietoja tarjouspyyntöön kannattaa laittaa?',
        answer:
          'Ajoneuvon merkki ja malli, mitä haluat tehtävän ja ajoneuvon kunto – esimerkiksi tahrat, hajut, himmeys tai kiveniskut. Mitä tarkemmin kerrot, sitä tarkemman tarjouksen saat.',
      },
    ],
  },
  {
    id: 'palvelut',
    title: 'Palvelut',
    items: [
      {
        question: 'Fiksaatteko muitakin kuin henkilöautoja?',
        answer:
          'Kyllä. Autojen lisäksi Havefix fiksaa moottoripyöriä, pesee ja vahaa alle 6-metrisiä veneitä kuomuineen, ja pinnoitteita tehdään myös moottoripyöriin ja kypäriin.',
        link: { label: 'Moottoripyörät, kypärät ja veneet', to: '/palvelut/moottoripyorat-ja-veneet' },
      },
      {
        question: 'Teettekö mainosteippauksia ja ikkunoiden tummennuksia?',
        answer: 'Kyllä. Havefix tekee yritysautojen mainosteippauksia, suojateippauksia ja ikkunoiden tummennuksia. Kerro tarjouspyynnössä ajoneuvosta ja siitä, mitä toivot.',
        link: { label: 'Teippaukset ja tummennukset', to: '/palvelut/mainosteippaus' },
      },
      {
        question: 'Mitä kiillotus ei korjaa?',
        answer:
          'Kiillotus poistaa pintanaarmuja, himmeyttä ja hapettumaa. Syvät naarmut ja kiveniskut, joissa maali on irronnut, vaativat paikkamaalausta.',
        link: { label: 'Kiveniskujen korjaus', to: '/palvelut/kiveniskut' },
      },
      {
        question: 'Kuinka usein auto kannattaa fiksata?',
        answer:
          'Moni teettää perusteellisen pesun ja sisäpuhdistuksen keväällä talven jälkeen ja maalipinnan suojauksen ennen talvea. Sopiva väli riippuu siitä, paljonko ja millaisissa oloissa ajat.',
      },
    ],
  },
  {
    id: 'sijainti',
    title: 'Sijainti ja aukioloajat',
    items: [
      {
        question: 'Missä Havefix sijaitsee?',
        answer: `Osoitteessa ${fullAddress}. Fiksaamon tunnistaa katoksen päällä olevasta oranssi-mustasta HAVEFIX-kyltistä.`,
        link: { label: 'Reittiohjeet ja kartta', to: '/yhteystiedot#sijainti' },
      },
      {
        question: 'Milloin olette auki?',
        answer: 'Maanantaista perjantaihin klo 8–16. Lauantaisin ja sunnuntaisin fiksaamo on suljettu.',
      },
      {
        question: 'Onko fiksaamoon esteetön sisäänkäynti?',
        answer: 'Kyllä, Havefixin Google-yritysprofiilin mukaan fiksaamossa on esteetön sisäänkäynti.',
      },
    ],
  },
]

export const allFaqItems = faqGroups.flatMap((g) => g.items)
