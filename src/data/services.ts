/**
 * Havefix services – the single content source for the service overview, the service pages,
 * the homepage service list and the situation chooser.
 *
 * Verified basis (docs/CONTENT_SOURCES.md):
 *  - Google Business Profile description (owner): "Maalipinnan kiilloitukset, kovavahaukset,
 *    sisäpuhdistukset, otsonoinnit, kivenisku maalaukset. Takuu pinnoitteet autoihin,
 *    moottoripyöriin, kypäriin laadukkailla ammattilaistuotteilla."
 *  - Trade register line of business: "Auto pesu, auton puhdistus, auton kiillotus, mainosteippaus."
 *  - Facebook intro (search index): boats up to 6 m and motorcycles, boat winter storage – confirm.
 *  - Havefix's own Facebook posts (2024): boat washes and waxing, canopy washing and protective
 *    treatment (16.10.2024); window tinting, protective films and wraps (June–July 2024).
 *  - Havefix's SumUp shop: coatings INNOKEM Ceramic and Cartec Ceramic Guard SiCarbon.
 * Starting prices come from Havefix's Facebook price list of 7.3.2025 (src/data/prices.ts).
 * General explanations ("what polishing is") describe the service type, not promises of results.
 * No durations or warranty terms are published: they are not public (quote request).
 */
import type { ImageName } from '../core/media/ResponsiveImage'
import type { ServiceOption, VehicleOption } from '../forms'

export interface TextBlock {
  title: string
  text: string
}

export interface Service {
  id: string
  path: string
  /** Short name in lists and breadcrumbs. */
  name: string
  eyebrow: string
  /** Route <title> part and meta description (src/routes.ts). */
  title: string
  description: string
  h1: string
  lead: string
  /** One sentence for lists. */
  summary: string
  /** Keywords shown as small tags in lists. */
  tags: readonly string[]
  image: ImageName
  imageAlt: string
  detailImage?: ImageName
  detailAlt?: string
  intro: { title: string; paragraphs: readonly string[] }
  parts?: readonly TextBlock[]
  moments: readonly TextBlock[]
  note?: TextBlock & { link?: { label: string; to: string } }
  tellUs: readonly string[]
  faq: readonly { question: string; answer: string }[]
  /** Starting prices from the published price list (src/data/prices.ts). */
  prices?: readonly string[]
  formService: ServiceOption
  formVehicle?: VehicleOption
  related: readonly string[]
}

export const services: readonly Service[] = [
  {
    id: 'kiillotus',
    path: '/palvelut/kiillotus-ja-vahaus',
    name: 'Kiillotus ja kovavahaus',
    eyebrow: 'Maalipinta',
    title: 'Auton kiillotus ja kovavahaus Joensuussa',
    description:
      'Maalipinnan kiillotus ja kovavahaus Joensuussa. Himmeä pinta takaisin kiiltäväksi ja suojaan – pyydä tarjous Havefix Autofiksaamosta.',
    h1: 'Auton kiillotus ja kovavahaus Joensuussa',
    lead: 'Pesukadun harjat, tiehiekka ja aurinko himmentävät maalipintaa vuosien mittaan. Kiillotus palauttaa pintaan syvyyttä ja kiiltoa, ja kovavahaus antaa sille suojaavan kerroksen.',
    summary: 'Himmeä, pesunaarmuinen maalipinta takaisin kiiltäväksi – ja vahakerros suojaksi.',
    tags: ['Kiillotus', 'Kovavahaus'],
    image: 'tyo-opel-kiilto',
    imageAlt: 'Punaisen Opel Astran kiiltävä konepelti Havefixin hallissa',
    detailImage: 'vesihelmet',
    detailAlt: 'Vesipisaroita kiiltävällä valkoisella maalipinnalla',
    intro: {
      title: 'Mitä kiillotuksessa tehdään?',
      paragraphs: [
        'Kiillotuksessa maalipinnan päällimmäistä kerrosta työstetään kiillotuskoneella ja kiillotusaineilla. Näin pinnasta saadaan pois pesunaarmuja, himmeyttä ja hapettumaa, ja väri näyttää taas syvemmältä.',
        'Kovavahaus tehdään puhtaalle, kiillotetulle pinnalle. Vahakerros suojaa maalia, ja lika ja vesi tarttuvat pintaan heikommin – auton pitäminen siistinä helpottuu.',
      ],
    },
    moments: [
      { title: 'Auto menee myyntiin', text: 'Kiiltävä auto näyttää paremmalta myynti-ilmoituksen kuvissa ja ostajan silmissä.' },
      { title: 'Pinta on himmeä tai harmaantunut', text: 'Varsinkin tummissa autoissa pesunaarmut ja himmeys näkyvät auringonvalossa.' },
      { title: 'Ennen talvea', text: 'Vahattu pinta on hyvä lähtökohta suolakelien alle.' },
    ],
    note: {
      title: 'Hyvä tietää',
      text: 'Kiillotus poistaa pintanaarmuja, mutta ei maalin läpi ulottuvia syviä naarmuja tai kiveniskuja. Niihin auttaa paikkamaalaus.',
      link: { label: 'Kiveniskujen korjaus', to: '/palvelut/kiveniskut' },
    },
    tellUs: ['Auton merkki, malli ja väri', 'Mitä haluat parantaa: himmeys, pesunaarmut vai kiilto', 'Haluatko kiillotuksen lisäksi kovavahauksen tai pinnoitteen'],
    faq: [
      {
        question: 'Poistaako kiillotus kaikki naarmut?',
        answer:
          'Ei. Kiillotus poistaa pintanaarmuja, himmeyttä ja hapettumaa. Syvät naarmut ja kiveniskut, joissa maali on irronnut, vaativat paikkamaalausta – kysy samalla kiveniskujen korjauksesta.',
      },
      {
        question: 'Mitä eroa on kovavahauksella ja pinnoitteella?',
        answer:
          'Molemmat suojaavat maalipintaa. Pinnoite on vahaa pitkäikäisempi suojaus, vaha taas edullisempi ja nopeampi tapa. Kerro toiveistasi tarjouspyynnössä, niin saat ehdotuksen autollesi sopivasta vaihtoehdosta.',
      },
    ],
    prices: ['myllytys', 'shinewax-ha', 'kestovaha-ha'],
    formService: 'kiillotus',
    related: ['pinnoitteet', 'kiveniskut'],
  },
  {
    id: 'pinnoitteet',
    path: '/palvelut/pinnoitteet',
    name: 'Pinnoitteet',
    eyebrow: 'Suojaus',
    title: 'Pinnoitteet autoihin, moottoripyöriin ja kypäriin',
    description:
      'Takuupinnoitteet autoihin, moottoripyöriin ja kypäriin laadukkailla ammattilaistuotteilla. Havefix Autofiksaamo, Wahlforssinkatu 1, Joensuu.',
    h1: 'Pinnoitteet autoihin, moottoripyöriin ja kypäriin',
    lead: 'Havefix tekee takuupinnoitteita autoihin, moottoripyöriin ja kypäriin laadukkailla ammattilaistuotteilla. Pinnoite suojaa puhdasta ja kiiltävää pintaa ja pitää sen pidempään helppohoitoisena.',
    summary: 'Takuupinnoite autoon, moottoripyörään tai kypärään – kiilto ja suoja pitkäksi aikaa.',
    tags: ['Autot', 'Moottoripyörät', 'Kypärät'],
    image: 'tyo-volvo-v40',
    imageAlt: 'Kiiltävä musta Volvo V40 Havefixin hallissa',
    detailImage: 'moottoripyora',
    detailAlt: 'Moottoripyörän tankkia pyyhitään mikrokuituliinalla',
    intro: {
      title: 'Mikä pinnoite on?',
      paragraphs: [
        'Pinnoite on maalipinnan päälle levitettävä suojakerros. Se levitetään puhtaalle pinnalle, joten pinnoitukseen kuuluu yleensä huolellinen pesu ja tarvittaessa kiillotus ennen varsinaista työtä.',
        'Pinnoitettu pinta hylkii vettä ja likaa, joten ajoneuvo pysyy pidempään siistinä ja sen pesu on helpompaa.',
        'Havefixin valikoimassa on yhden ja kolmen vuoden pinnoitteita, esimerkiksi INNOKEM Ceramic- ja Cartec Ceramic Guard -pinnoitteet.',
      ],
    },
    moments: [
      { title: 'Uusi tai uudehko auto', text: 'Kun maalipinta on vielä hyvässä kunnossa, se kannattaa suojata ennen ensimmäisiä suolakelejä.' },
      { title: 'Kiillotuksen jälkeen', text: 'Pinnoite pitää vasta kiillotetun pinnan kiiltävänä pidempään.' },
      { title: 'Moottoripyörä tai kypärä', text: 'Pinnoite sopii myös moottoripyörän maalipinnoille ja kypärään.' },
    ],
    note: {
      title: 'Takuupinnoitteet',
      text: 'Havefixin pinnoitteet ovat takuupinnoitteita. Takuun ehdot riippuvat pinnoitteesta – kysy ne ja hinta ajoneuvollesi tarjouspyynnöllä.',
    },
    tellUs: ['Pinnoitettava ajoneuvo tai kypärä', 'Ajoneuvon ikä ja maalipinnan kunto', 'Onko pinta kiillotettu vai tarvitaanko kiillotus ensin'],
    faq: [
      {
        question: 'Onko pinnoitteella takuu?',
        answer: 'Havefix tekee takuupinnoitteita. Takuun ehdot riippuvat valitusta pinnoitteesta, joten kysy ne tarjouksen yhteydessä.',
      },
      {
        question: 'Voiko kypärän pinnoittaa?',
        answer: 'Kyllä. Havefix pinnoittaa autojen lisäksi moottoripyöriä ja kypäriä.',
      },
    ],
    prices: ['pinnoite-1v', 'pinnoite-3v'],
    formService: 'pinnoite',
    related: ['kiillotus', 'moottoripyorat'],
  },
  {
    id: 'puhdistus',
    path: '/palvelut/pesu-ja-sisapuhdistus',
    name: 'Pesu, sisäpuhdistus ja otsonointi',
    eyebrow: 'Puhdistus',
    title: 'Auton pesu, sisäpuhdistus ja otsonointi Joensuussa',
    description:
      'Auton pesu, sisäpuhdistus ja otsonointi hajunpoistoon Joensuussa. Puhdas auto sisältä ja ulkoa – pyydä tarjous Havefix Autofiksaamosta.',
    h1: 'Auton pesu, sisäpuhdistus ja otsonointi',
    lead: 'Hiekkaa matoissa, tahroja istuimissa ja talven suolaa helmoissa – arjen jäljet kertyvät autoon huomaamatta. Havefixillä auto pestään ja puhdistetaan sisältä, ja sitkeisiin hajuihin auttaa otsonointi.',
    summary: 'Auto puhtaaksi sisältä ja ulkoa – ja otsonointi hajuihin, joita pesu ei poista.',
    tags: ['Pesu', 'Sisäpuhdistus', 'Otsonointi'],
    image: 'tyo-xc90-sisatila',
    imageAlt: 'Puhdistettu Volvo XC90:n ohjaamo: vaaleat nahkaistuimet ja mustat matot',
    detailImage: 'tyo-takaistuin',
    detailAlt: 'Puhdistettu vaalea kangastakaistuin henkilöautossa',
    intro: {
      title: 'Kolme tapaa saada auto puhtaaksi',
      paragraphs: [
        'Valitse pelkkä pesu, pelkkä sisäpuhdistus tai molemmat samalla kertaa. Jos autossa on haju, jota pesu ei vie, otsonointi on oma palvelunsa.',
      ],
    },
    parts: [
      {
        title: 'Pesu',
        text: 'Ulkopinnan pesu poistaa tiesuolan, katupölyn ja lian maalipinnalta. Puhdas pinta on myös kiillotuksen, vahauksen ja pinnoituksen lähtökohta.',
      },
      {
        title: 'Sisäpuhdistus',
        text: 'Sisäpuhdistuksessa auton sisätilat puhdistetaan. Kerro, mikä autossa vaivaa – esimerkiksi tahrat, lemmikin karvat tai hiekka – niin työ kohdistetaan oikeisiin asioihin.',
      },
      {
        title: 'Otsonointi',
        text: 'Otsonointi on menetelmä hajujen poistoon. Sitä käytetään esimerkiksi tupakan, lemmikin tai kosteuden aiheuttamiin hajuihin, joita pelkkä puhdistus ei poista.',
      },
    ],
    moments: [
      { title: 'Talven jälkeen', text: 'Suola ja hiekka jäävät helmoihin, pyöränkoteloihin ja mattoihin. Kevät on hyvä hetki aloittaa puhtaalta pohjalta.' },
      { title: 'Myynti tai vaihto', text: 'Siisti auto tekee paremman ensivaikutelman ostajalle.' },
      { title: 'Käytetty auto', text: 'Edellisen omistajan jäljet ja hajut pois ennen kuin auto otetaan omaan käyttöön.' },
      { title: 'Lapset ja lemmikit', text: 'Murut, tahrat ja karvat kertyvät nopeasti – sisäpuhdistus palauttaa auton siistiksi.' },
    ],
    tellUs: ['Pelkkä pesu, sisäpuhdistus vai molemmat', 'Erityiset ongelmat: tahrat, karvat tai hajut', 'Istuinten materiaali: kangas vai nahka'],
    faq: [
      {
        question: 'Mitä otsonointi tarkoittaa?',
        answer:
          'Otsonointi on hajunpoistomenetelmä, jossa auton sisätiloihin johdetaan otsonia. Sitä käytetään esimerkiksi tupakan, lemmikin tai kosteuden aiheuttamiin hajuihin, joita pelkkä puhdistus ei poista.',
      },
      {
        question: 'Voiko pesun ja sisäpuhdistuksen teettää samalla käynnillä?',
        answer: 'Kyllä. Valitse tarjouspyynnössä "Pesu ja sisäpuhdistus" ja kerro toiveesi, niin molemmat sovitaan samaan käyntiin.',
      },
    ],
    prices: ['ulkopesu-ha', 'sisapuhdistus-ha', 'penkkien-pesu', 'moottorin-pesu'],
    formService: 'pesu-ja-sisapuhdistus',
    related: ['kiillotus', 'pinnoitteet'],
  },
  {
    id: 'kiveniskut',
    path: '/palvelut/kiveniskut',
    name: 'Kiveniskujen korjaus',
    eyebrow: 'Maalipinta',
    title: 'Kiveniskujen korjaus ja paikkamaalaus Joensuussa',
    description:
      'Kiveniskujen paikkamaalaus Joensuussa. Pienet maalivauriot kannattaa korjata ennen kuin ruoste ehtii alkaa – pyydä tarjous Havefixiltä.',
    h1: 'Kiveniskujen korjaus Joensuussa',
    lead: 'Sorateiltä ja talven hiekoituksesta sinkoavat kivet jättävät konepeltiin ja keulaan pieniä maalivaurioita. Havefix tekee kiveniskumaalauksia, joilla vauriot paikataan.',
    summary: 'Konepellin ja keulan kiveniskut paikkamaalaten – ennen kuin ruoste ehtii alkaa.',
    tags: ['Paikkamaalaus'],
    image: 'kiillotus-kone',
    imageAlt: 'Kiillotuskone tumman auton lokasuojalla',
    intro: {
      title: 'Miksi kivenisku kannattaa korjata?',
      paragraphs: [
        'Kiveniskussa maali lohkeaa pieneltä alueelta, ja paljas pelti voi alkaa ruostua. Paikkamaalauksessa vaurio puhdistetaan ja täytetään maalilla, jotta pelti on taas suojassa ja kolhu huomaamattomampi.',
        'Pieni vaurio on nopeampi ja edullisempi korjata kuin ruosteen jo levittyä.',
      ],
    },
    moments: [
      { title: 'Kevät', text: 'Talven hiekoitus ja sorateiden kausi näkyvät keulassa – nyt vauriot on helppo huomata.' },
      { title: 'Ennen myyntiä', text: 'Korjatut iskut viimeistelevät myyntikuntoon laitetun auton.' },
      { title: 'Ennen kiillotusta tai pinnoitusta', text: 'Paikkamaalaus kannattaa tehdä ennen kuin pinta kiillotetaan tai suojataan.' },
    ],
    note: {
      title: 'Lähetä kuva',
      text: 'Kerro iskujen määrä ja sijainti. Voit myös lähettää kuvan sähköpostilla, niin vaurion arvioiminen on helpompaa.',
    },
    tellUs: ['Auton merkki, malli ja väri – värikoodi, jos tiedät sen', 'Kiveniskujen määrä ja sijainti', 'Haluatko samalla kiillotuksen tai pinnoitteen'],
    faq: [
      {
        question: 'Näkyykö korjattu kivenisku?',
        answer:
          'Paikkamaalaus suojaa vaurion ja tekee siitä huomaamattomamman. Lopputulos riippuu vaurion koosta ja sijainnista, joten kysy arvio etukäteen – kuva auttaa.',
      },
    ],
    formService: 'kiveniskut',
    related: ['kiillotus', 'pinnoitteet'],
  },
  {
    id: 'mainosteippaus',
    path: '/palvelut/mainosteippaus',
    name: 'Teippaukset ja tummennukset',
    eyebrow: 'Teippaus',
    title: 'Mainosteippaus, suojakalvot ja ikkunoiden tummennus Joensuussa',
    description:
      'Mainosteippaus yritysautoon, suojateippaukset ja ikkunoiden tummennus Joensuussa. Pyydä tarjous Havefix Autofiksaamosta, Wahlforssinkatu 1.',
    h1: 'Teippaukset ja ikkunoiden tummennus',
    lead: 'Havefixin hallissa teipataan yritysautoja, suojataan maalipintaa kalvoilla ja tummennetaan ikkunoita. Yrityksen auto liikkuu päivittäin Joensuun kaduilla – mainosteippauksella se kertoo samalla, kuka olet ja miten sinut tavoittaa.',
    summary: 'Mainosteippaus yritysautoon, suojakalvot ja ikkunoiden tummennus.',
    tags: ['Mainosteippaus', 'Suojakalvot', 'Tummennus'],
    image: 'tyo-teippaus-pakettiauto',
    imageAlt: 'Oranssi pakettiauto Havefixin hallissa, lattialla teippaustyön kalvoja ja kuumailmapuhallin',
    detailImage: 'tyo-juomakaappi',
    detailAlt: 'Havefixin juomakaappi teipattuna yrityksen omiin väreihin ja HAVEFIX Autofiksaamo -logoon',
    intro: {
      title: 'Auto, joka mainostaa',
      paragraphs: [
        'Teipattu yritysauto tekee yrityksestä tunnistettavan joka päivä, kun auto on liikkeellä tai parkissa asiakkaan pihassa. Yhteystiedot kyljessä madaltavat kynnystä ottaa yhteyttä.',
        'Havefix teippasi myös oman juomakaappinsa yrityksen väreihin – teipillä saa brändin näkyviin muuallekin kuin autoon. Kerro, millainen aineisto sinulla on ja mihin kohtiin teippejä toivot, niin sovitaan, miten edetään.',
      ],
    },
    parts: [
      { title: 'Mainosteippaus', text: 'Logo, yhteystiedot ja palvelut yritysauton kylkiin, oviin tai takaoviin.' },
      { title: 'Suojateippaukset', text: 'Kirkas tai musta suojakalvo kulumiselle alttiisiin kohtiin, esimerkiksi takapuskurin lastaussuoja.' },
      { title: 'Ikkunoiden tummennus', text: 'Tummennuskalvot auton ikkunoihin. Kerro tarjouspyynnössä, mitkä ikkunat tummennetaan.' },
    ],
    moments: [
      { title: 'Uusi yritys tai uusi auto', text: 'Ilme kuntoon heti alusta – auto kertoo, kuka liikkuu.' },
      { title: 'Yhteystiedot tai ilme muuttuneet', text: 'Vanhentuneet tiedot kyljessä eivät palvele ketään.' },
      { title: 'Useampi auto', text: 'Koko kalusto samaan ilmeeseen tunnistettavasti.' },
    ],
    note: {
      title: 'Samalla käynnillä',
      text: 'Puhdas pinta on teippaukselle hyvä pohja – kysy samalla pesusta tai muusta fiksauksesta.',
    },
    tellUs: ['Ajoneuvon merkki, malli ja vuosimalli', 'Mainosteippaus, suojakalvo vai ikkunoiden tummennus', 'Mainosteippauksessa: onko valmis logo tai painoaineisto ja mihin kohtiin teipit tulevat'],
    faq: [
      {
        question: 'Tarvitsenko valmiin logon tai aineiston?',
        answer: 'Kerro tarjouspyynnössä, millainen aineisto sinulla on, niin sovitaan, miten edetään.',
      },
      {
        question: 'Tummennatteko auton ikkunoita?',
        answer: 'Kyllä. Ikkunoiden tummennus kuuluu Havefixin teippaustöihin. Kerro tarjouspyynnössä auton malli ja tummennettavat ikkunat.',
      },
    ],
    prices: ['lastaussuoja'],
    formService: 'mainosteippaus',
    formVehicle: 'pakettiauto',
    related: ['puhdistus', 'kiillotus'],
  },
  {
    id: 'moottoripyorat',
    path: '/palvelut/moottoripyorat-ja-veneet',
    name: 'Moottoripyörät, kypärät ja veneet',
    eyebrow: 'Muut ajoneuvot',
    title: 'Moottoripyörien, kypärien ja veneiden fiksaus Joensuussa',
    description:
      'Moottoripyörien ja alle 6-metristen veneiden pesu ja fiksaus sekä takuupinnoitteet moottoripyöriin ja kypäriin – Havefix Autofiksaamo, Joensuu.',
    h1: 'Moottoripyörät, kypärät ja veneet',
    lead: 'Havefixillä fiksataan autojen lisäksi moottoripyöriä ja alle 6-metrisiä veneitä – ja pinnoitetaan myös kypäriä. Kauden alussa tai lopussa puhdas pyörä tai vene on mukavampi ottaa käyttöön ja helpompi säilyttää.',
    summary: 'Moottoripyörät, kypärät ja alle 6-metriset veneet – pesu, vahaus, kuomun käsittely ja pinnoitteet.',
    tags: ['Moottoripyörät', 'Kypärät', 'Veneet alle 6 m'],
    image: 'tyo-vene',
    imageAlt: 'Valkoinen moottorivene perävaunulla Havefixin hallissa',
    detailImage: 'moottoripyora',
    detailAlt: 'Moottoripyörän tankkia pyyhitään mikrokuituliinalla',
    intro: {
      title: 'Autofiksaamo myös kesän ajopeleille',
      paragraphs: ['Kerro, mitä fiksataan ja mitä toivot, niin saat tarjouksen juuri sinun pyörällesi, kypärällesi tai veneellesi.'],
    },
    parts: [
      { title: 'Moottoripyörät', text: 'Pesu, puhdistus ja fiksaus sekä takuupinnoite moottoripyörän maalipinnoille.' },
      { title: 'Kypärät', text: 'Takuupinnoite kypärään laadukkailla ammattilaistuotteilla.' },
      { title: 'Veneet alle 6 m', text: 'Veneiden perusteelliset pesut ja vahaukset sekä kuomun pesu ja suoja-ainekäsittely. Kysy samalla veneen talvisäilytyksestä.' },
    ],
    moments: [
      { title: 'Kauden alussa', text: 'Puhdas ja suojattu pinta heti, kun ajokausi tai veneily alkaa.' },
      { title: 'Ennen säilytystä', text: 'Lika ja kosteus kannattaa poistaa ennen kuin pyörä tai vene jää talveksi seisomaan.' },
    ],
    tellUs: ['Pyörän, kypärän tai veneen malli ja koko', 'Mitä toivot: pesu, kiillotus vai pinnoite', 'Toivottu ajankohta – esimerkiksi ennen kauden alkua'],
    faq: [
      {
        question: 'Minkä kokoisia veneitä fiksaatte?',
        answer: 'Alle 6-metrisiä veneitä. Kerro tarjouspyynnössä veneen malli ja pituus.',
      },
      {
        question: 'Pestäänkö myös veneen kuomu?',
        answer: 'Kyllä. Havefix pesee veneen kuomun ja tekee sille suoja-ainekäsittelyn. Sen voi teettää samalla kun vene pestään ja vahataan.',
      },
    ],
    formService: 'muu',
    formVehicle: 'moottoripyora',
    related: ['pinnoitteet', 'kiillotus'],
  },
]

export const serviceById = (id: string) => {
  const service = services.find((s) => s.id === id)
  if (!service) throw new Error(`Unknown service "${id}"`)
  return service
}

/** Quote-request URL with the form preselected (read on the contact page after hydration). */
export function quoteHref(service?: ServiceOption, vehicle?: VehicleOption): string {
  const params = new URLSearchParams()
  if (service) params.set('palvelu', service)
  if (vehicle) params.set('ajoneuvo', vehicle)
  const query = params.toString()
  return `/yhteystiedot${query ? `?${query}` : ''}#tarjouspyynto`
}
