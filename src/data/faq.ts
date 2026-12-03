/**
 * General questions for /usein-kysyttya (service-specific questions live in services.ts).
 * Answers state only verified facts (hours, address, services) or general guidance; no response
 * times, prices or durations are promised because they are not public.
 */
import { company, fullAddress } from './company'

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
        answer:
          'Hinta riippuu ajoneuvon koosta ja kunnosta sekä siitä, mitä haluat tehtävän. Siksi Havefixillä ei ole kiinteää hinnastoa verkossa: lähetä tarjouspyyntö tai soita, niin saat hinnan juuri sinun ajoneuvollesi ennen kuin mitään sovitaan.',
        link: { label: 'Pyydä tarjous', to: '/yhteystiedot#tarjouspyynto' },
      },
      {
        question: 'Miten varaan ajan?',
        answer: `Soita numeroon ${company.phone} arkisin ${company.hoursShort.toLowerCase()} tai lähetä tarjouspyyntö lomakkeella. Työn sisältö ja sopiva aika sovitaan yhdessä.`,
        link: { label: 'Yhteystiedot', to: '/yhteystiedot' },
      },
      {
        question: 'Kauanko fiksaus kestää?',
        answer:
          'Kesto riippuu palvelusta ja ajoneuvon kunnosta: pesu on nopeampi kuin perusteellinen sisäpuhdistus, kiillotus tai pinnoitus. Kysy arvio kestosta tarjouksen yhteydessä, niin voit suunnitella päiväsi.',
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
          'Kyllä. Autojen lisäksi Havefix fiksaa moottoripyöriä ja alle 6-metrisiä veneitä, ja pinnoitteita tehdään myös moottoripyöriin ja kypäriin.',
        link: { label: 'Moottoripyörät, kypärät ja veneet', to: '/palvelut/moottoripyorat-ja-veneet' },
      },
      {
        question: 'Teettekö mainosteippauksia yrityksille?',
        answer: 'Kyllä, mainosteippaus kuuluu Havefixin palveluihin. Kerro tarjouspyynnössä ajoneuvosta ja siitä, millainen logo tai aineisto sinulla on.',
        link: { label: 'Mainosteippaus', to: '/palvelut/mainosteippaus' },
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
