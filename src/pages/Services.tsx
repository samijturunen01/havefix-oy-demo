import { ArrowRight, Bike, Car, HardHat, Ruler, Sailboat, Sparkles, Wrench } from 'lucide-react'
import { Link } from 'react-router'
import { Diamond } from '../components/Diamond'
import { ClosingCta, PageHeader, PriceTable, ProcessSteps } from '../components/sections'
import { CallLink, Eyebrow, QuoteLink, SectionTitle } from '../components/ui'
import { track } from '../core/analytics'
import { SectionLink } from '../core/routing/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { priceList } from '../data/prices'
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
        lead="Havefix kiillottaa, pinnoittaa ja puhdistaa – ja korjaa kiveniskut, teippaa ja tummentaa ikkunat. Valitse palvelu ja lue, mitä siihen kuuluu, tai katso hinnasto."
      >
        <QuoteLink location="services_header" />
        <CallLink location="services_header" />
        <SectionLink to="/palvelut#hinnasto" className="btn btn-ghost">
          Hinnasto
        </SectionLink>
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

      {/* PRICE LIST – Havefix's own published starting prices, plus what moves the final price. */}
      <section id="hinnasto" aria-labelledby="hinta-otsikko" className="relative scroll-mt-24 overflow-hidden bg-ink py-20 text-white md:py-28">
        <Diamond className="pointer-events-none absolute -top-48 -right-48 size-[34rem] text-white/[0.05]" />
        <div className="container-x relative">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionTitle
              id="hinta-otsikko"
              eyebrow="Hinnasto"
              title="Hinnat alkaen"
              lead={`Havefixin julkaisema hinnasto (${priceList.published}). ${priceList.vatNote} Lopullinen hinta riippuu ajoneuvosta ja työn laajuudesta – saat sen tarjouksena ennen kuin mitään sovitaan.`}
              tone="dark"
            />
            <div className="flex-none">
              <QuoteLink location="services_price">Pyydä hinta ajoneuvollesi</QuoteLink>
            </div>
          </div>
          <div className="mt-12 md:mt-16">
            <PriceTable />
          </div>
          <p className="mt-6 text-sm text-steel">Lahjakortin saa haluamallesi summalle – kysy fiksaamolta.</p>

          <h3 className="display mt-16 text-3xl md:mt-20 md:text-4xl">Näin hinta tarkentuu</h3>
          <ul className="mt-8 grid gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
            {PRICE_FACTORS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-coal p-6 md:p-8" data-reveal>
                <Icon aria-hidden="true" className="size-7 text-orange" strokeWidth={1.7} />
                <h4 className="mt-5 text-xl font-bold">{title}</h4>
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
