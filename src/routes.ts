/**
 * PROJECT ROUTE REGISTRY – the single source of truth for every URL (see RouteDef in
 * src/core/routing/routes.ts). Router, prerendering, <head> metadata, sitemap, main navigation and
 * the generic tests all read it. Keep it pure data: no React imports and nothing that uses build
 * constants (core/runtime) – Playwright and Node load this file too.
 *
 * Havefix information architecture (docs/CONVERSION_STRATEGY.md): home, service overview + six
 * service pages, company, FAQ, contact (quote request), the privacy notice and the 404 page.
 */
import { site } from '../site.config'
import { defineRoutes, type RouteDef } from './core/routing/routes'
import { businessId, faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import { absoluteUrl } from './core/urls'
import { company, links } from './data/company'
import { allFaqItems } from './data/faq'
import { services } from './data/services'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

const serviceRoutes: RouteDef[] = services.map((s) => ({
  id: `service-${s.id}`,
  path: s.path,
  title: s.title,
  description: s.description,
  breadcrumbLabel: s.name,
  jsonLd: ({ url, siteUrl }) => [
    serviceJsonLd({ name: s.name, description: s.description, url, siteUrl, areaServed: site.business.areaServed }),
    ...(s.faq.length ? [faqJsonLd(s.faq)] : []),
  ],
}))

export const routes = defineRoutes(
  [
    {
      id: 'home',
      path: '/',
      title: 'Autofiksaamo Joensuussa – kiillotus, pinnoitteet ja sisäpuhdistus',
      description:
        'Havefix on perinteikäs autofiksaamo Joensuussa: kiillotus, kovavahaus, pinnoitteet, sisäpuhdistus, otsonointi, kiveniskut ja mainosteippaus. Ma–pe 8–16.',
      nav: { label: 'Etusivu', order: 0 },
      // Verified extras for the LocalBusiness node built by the starter (same @id → one entity).
      jsonLd: ({ siteUrl }) => [
        {
          '@context': 'https://schema.org',
          '@type': site.business.schemaType,
          '@id': businessId(siteUrl),
          geo: { '@type': 'GeoCoordinates', latitude: company.geo.lat, longitude: company.geo.lng },
          hasMap: links.googleMaps,
          foundingDate: String(company.founded),
          openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: '08:00', closes: '16:00' }],
          logo: absoluteUrl('brand/havefix-logo.svg', siteUrl),
        },
      ],
      preload: [
        {
          as: 'image',
          imagesrcset: 'images/havefix-piha-480.webp 480w, images/havefix-piha-720.webp 720w, images/havefix-piha-960.webp 960w, images/havefix-piha-1280.webp 1280w',
          imagesizes: '(min-width: 1024px) 46vw, 92vw',
          type: 'image/webp',
        },
      ],
    },
    {
      id: 'services',
      path: '/palvelut',
      title: 'Palvelut – kiillotus, pinnoitteet, sisäpuhdistus ja teippaus',
      description:
        'Havefixin palvelut Joensuussa: kiillotus ja kovavahaus, pinnoitteet, pesu ja sisäpuhdistus, otsonointi, kiveniskut, mainosteippaus sekä moottoripyörät ja veneet.',
      nav: { label: 'Palvelut', order: 10 },
    },
    ...serviceRoutes,
    {
      id: 'company',
      path: '/yritys',
      title: 'Yritys – perinteikäs autofiksaamo Wahlforssinkadulla',
      description:
        'Havefix Oy on vuonna 2024 perustettu joensuulainen autofiksaamo osoitteessa Wahlforssinkatu 1. Tutustu fiksaamoon, asiakkaiden arvioihin ja asioinnin kulkuun.',
      nav: { label: 'Yritys', order: 20 },
    },
    {
      id: 'faq',
      path: '/usein-kysyttya',
      title: 'Usein kysyttyä – hinnat, ajanvaraus ja palvelut',
      description:
        'Vastaukset yleisimpiin kysymyksiin: mistä fiksauksen hinta muodostuu, miten ajan varaa, mitä palveluihin kuuluu ja milloin Havefix on auki.',
      nav: { label: 'Usein kysyttyä', order: 30 },
      jsonLd: () => [faqJsonLd(allFaqItems)],
    },
    {
      id: 'contact',
      path: '/yhteystiedot',
      title: 'Yhteystiedot ja tarjouspyyntö',
      description:
        'Pyydä tarjous tai soita 050 369 4790. Havefix Autofiksaamo, Wahlforssinkatu 1, 80100 Joensuu – avoinna ma–pe 8–16. Kartta ja reittiohjeet.',
      nav: { label: 'Yhteystiedot', order: 40 },
      sections: [
        { id: 'tarjouspyynto', label: 'Tarjouspyyntö' },
        { id: 'sijainti', label: 'Sijainti' },
      ],
    },
    {
      id: 'privacy',
      path: '/tietosuojaseloste',
      title: 'Tietosuojaseloste',
      description:
        'Miten Havefix Oy käsittelee henkilötietoja verkkosivuillaan: rekisterinpitäjä, tarjouspyynnön tiedot, palveluntarjoajat, säilytys ja oikeutesi.',
    },
    {
      id: 'notFound',
      path: '/404',
      kind: 'notFound',
      title: 'Sivua ei löytynyt',
      description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle, katso palvelut tai pyydä tarjous Havefix Autofiksaamosta.',
    },
  ],
  site,
)
