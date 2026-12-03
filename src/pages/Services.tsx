import { ArrowRight, Bike, Car, HardHat, Ruler, Sailboat, Sparkles, Wrench } from 'lucide-react'
import { Link } from 'react-router'
import { Diamond } from '../components/Diamond'
import { ClosingCta, PageHeader, ProcessSteps } from '../components/sections'
import { CallLink, Eyebrow, QuoteLink, SectionTitle } from '../components/ui'
import { track } from '../core/analytics'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { services } from '../data/services'

const PRICE_FACTORS = [
  { icon: Ruler, title: 'Ajoneuvon koko', text: 'Pakettiauton tai veneen pinta-ala on eri kuin pienen henkilöauton.' },
  { icon: Sparkles, title: 'Lähtökunto', text: 'Himmeä, naarmuinen tai likainen pinta vaatii enemmän työtä kuin hyväkuntoinen.' },
  { icon: Wrench, title: 'Työn laajuus', text: 'Pelkkä pesu, kiillotus ja vahaus vai kokonainen paketti pinnoitteineen.' },
  { icon: Car, title: 'Lisätoiveet', text: 'Esimerkiksi otsonointi, kiveniskut tai yksittäiset tahrat sovitaan erikseen.' },
]

const VEHICLES = [
  { icon: Car, label: 'Autot' },
  { icon: Bike, label: 'Moottoripyörät' },
  { icon: HardHat, label: 'Kypärät' },
  { icon: Sailboat, label: 'Veneet alle 6 m' },
]

export function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Etusivu', to: '/' }, { label: 'Palvelut' }]}
        eyebrow="Palvelut"
        title="Palvelut autolle, pyörälle ja veneelle"
        lead="Havefix kiillottaa, pinnoittaa ja puhdistaa – ja korjaa kiveniskut sekä teippaa yritysten autot. Valitse palvelu ja lue, mitä siihen kuuluu."
      >
        <QuoteLink location="services_header" />
        <CallLink location="services_header" />
      </PageHeader>

      <section aria-label="Kaikki palvelut" className="on-light bg-paper py-16 md:py-24">
        <ul className="container-x grid gap-x-8 gap-y-14 md:grid-cols-2">
          {services.map((s, i) => (
            <li key={s.id} data-reveal style={{ transitionDelay: `${(i % 2) * 80}ms` }}>
              <article className="group relative flex h-full flex-col">
                <div className="relative aspect-[3/2] overflow-hidden bg-ink">
                  <ResponsiveImage
                    name={s.image}
                    alt={s.imageAlt}
                    sizes="(min-width: 1408px) 660px, (min-width: 768px) 46vw, 92vw"
                    className="block h-full w-full"
                    imgClassName="h-full w-full object-cover transition duration-700 ease-[var(--ease-gloss)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 left-4 bg-ink px-3 py-1.5 font-display text-lg font-bold text-orange tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <Eyebrow className="mt-6 text-muted">{s.eyebrow}</Eyebrow>
                <h2 className="display mt-3 text-[clamp(2rem,3.6vw,3rem)]">
                  <Link
                    to={s.path}
                    className="after:absolute after:inset-0 group-hover:text-orange-deep"
                    onClick={() => track('service_interest', { service: s.id, location: 'services_page' })}
                  >
                    {s.name}
                  </Link>
                </h2>
                <p className="mt-3 max-w-xl flex-1 text-lg leading-relaxed text-muted">{s.summary}</p>
                <p className="mt-5 inline-flex items-center gap-2 font-semibold text-ink">
                  Lue lisää <ArrowRight aria-hidden="true" className="size-4.5 transition group-hover:translate-x-1" />
                </p>
              </article>
            </li>
          ))}
        </ul>
      </section>

      {/* HOW THE PRICE IS FORMED – answers the first question before it is asked. */}
      <section aria-labelledby="hinta-otsikko" className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
        <Diamond className="pointer-events-none absolute -top-48 -right-48 size-[34rem] text-white/[0.05]" />
        <div className="container-x relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle
              id="hinta-otsikko"
              eyebrow="Hinnoittelu"
              title="Näin hinta muodostuu"
              lead="Jokainen ajoneuvo on erilainen, joten Havefixillä ei ole kiinteää verkkohinnastoa. Saat hinnan omalle ajoneuvollesi tarjouksena ennen kuin mitään sovitaan."
              tone="dark"
            />
            <div className="mt-9">
              <QuoteLink location="services_price">Pyydä hinta ajoneuvollesi</QuoteLink>
            </div>
          </div>
          <ul className="grid gap-px self-start overflow-hidden sm:grid-cols-2 lg:col-span-7">
            {PRICE_FACTORS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-coal p-6 md:p-8" data-reveal>
                <Icon aria-hidden="true" className="size-7 text-orange" strokeWidth={1.7} />
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-mist">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="ajoneuvot-otsikko" className="on-light bg-fog py-16 md:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12">
          <h2 id="ajoneuvot-otsikko" className="display text-[clamp(2.25rem,4.6vw,3.75rem)] lg:col-span-4">
            Fiksataan muutakin kuin autoja
          </h2>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:col-span-8">
            {VEHICLES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col items-start gap-4 border border-ink/10 bg-paper p-5">
                <Icon aria-hidden="true" className="size-7 text-orange-deep" strokeWidth={1.7} />
                <span className="font-semibold">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps />

      <ClosingCta location="services_closing" />
    </>
  )
}
