/**
 * The situation chooser on the homepage (signature interaction): the visitor starts from their own
 * situation, not from the service names, and gets a recommendation with a pre-filled quote link.
 * Only services Havefix verifiably offers are recommended (services.ts).
 */
import type { ServiceOption, VehicleOption } from '../forms'

export interface Situation {
  id: string
  label: string
  title: string
  text: string
  /** Service ids (services.ts) to recommend, in order. */
  services: readonly string[]
  quote: { service: ServiceOption; vehicle?: VehicleOption }
}

export const situations: readonly Situation[] = [
  {
    id: 'myynti',
    label: 'Auto lähtee myyntiin',
    title: 'Ensivaikutelma ratkaisee kaupan',
    text: 'Kiillotettu pinta ja siisti sisätila näkyvät myynti-ilmoituksen kuvissa ja koeajolla. Moni teettää ennen myyntiä molemmat samalla käynnillä.',
    services: ['kiillotus', 'puhdistus'],
    quote: { service: 'kiillotus', vehicle: 'henkiloauto' },
  },
  {
    id: 'talvi',
    label: 'Talven jäljet näkyvät',
    title: 'Suola ja hiekka pois – ja pinta suojaan',
    text: 'Talven jälkeen helmoissa, matoissa ja maalipinnassa on suolaa ja hiekkaa. Pesu ja sisäpuhdistus palauttavat auton siistiksi, ja kovavahaus tai pinnoite suojaa sitä ennen seuraavaa talvea.',
    services: ['puhdistus', 'kiillotus'],
    quote: { service: 'pesu-ja-sisapuhdistus', vehicle: 'henkiloauto' },
  },
  {
    id: 'haju',
    label: 'Autossa on haju',
    title: 'Otsonointi poistaa sitkeät hajut',
    text: 'Tupakka, lemmikki tai kosteus jättävät verhoiluun hajun, jota pelkkä puhdistus ei poista. Otsonointi on tehty juuri tähän – yhdessä sisäpuhdistuksen kanssa tulos on paras.',
    services: ['puhdistus'],
    quote: { service: 'otsonointi', vehicle: 'henkiloauto' },
  },
  {
    id: 'uusi',
    label: 'Haluan suojata uuden auton',
    title: 'Suojaa maalipinta, kun se on vielä hyvä',
    text: 'Takuupinnoite pitää uudehkon auton kiiltävänä ja helppohoitoisena pitkään. Jos pinnassa on jo pesunaarmuja, kiillotus tehdään ensin.',
    services: ['pinnoitteet', 'kiillotus'],
    quote: { service: 'pinnoite', vehicle: 'henkiloauto' },
  },
  {
    id: 'kiveniskut',
    label: 'Keulassa on kiveniskuja',
    title: 'Paikkaa kiveniskut ennen ruostetta',
    text: 'Pienikin kivenisku avaa maaliin reiän, josta ruoste pääsee alkuun. Kiveniskumaalaus paikkaa vauriot, ja samalla kannattaa kiillottaa keula.',
    services: ['kiveniskut', 'kiillotus'],
    quote: { service: 'kiveniskut', vehicle: 'henkiloauto' },
  },
  {
    id: 'yritys',
    label: 'Yrityksen auto tarvitsee ilmeen',
    title: 'Mainos, joka liikkuu joka päivä',
    text: 'Mainosteippaus tekee yrityksen autosta näkyvän. Kerro yrityksesi ja ajoneuvo, niin teippauksen toteutus ja hinta sovitaan tarjouksella.',
    services: ['mainosteippaus'],
    quote: { service: 'mainosteippaus', vehicle: 'pakettiauto' },
  },
  {
    id: 'kausi',
    label: 'Pyörä, kypärä tai vene kauteen',
    title: 'Kiiltoa ja suojaa myös kauden ajoneuvoille',
    text: 'Havefix fiksaa myös moottoripyöriä, kypäriä ja alle kuuden metrin veneitä. Pinnoite suojaa moottoripyörän ja kypärän pintoja koko kauden.',
    services: ['moottoripyorat', 'pinnoitteet'],
    quote: { service: 'muu', vehicle: 'moottoripyora' },
  },
]
