import { Accessibility, ArrowRight, ArrowUpRight, Clock, MapPin, MessageCircle, Navigation, Plus, Tag } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { track } from '../core/analytics'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { ctaClick, ExternalLink } from '../core/media/links'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { company, fi, fullAddress, googleRating, links, reviews } from '../data/company'
import { euro, priceById, priceList } from '../data/prices'
import { quoteHref, serviceById, services } from '../data/services'
import { situations } from '../data/situations'
import { Diamond } from './Diamond'
import { CallLink, Eyebrow, QuoteLink, SectionTitle, Stars } from './ui'

/* ------------------------------------------------------------------------------------------ */
/* Page header for every subpage: breadcrumbs, H1, lead and the actions.                      */
/* ------------------------------------------------------------------------------------------ */

export interface Crumb {
  label: string
  to?: string
}

export function PageHeader({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
  aside,
}: {
  crumbs: readonly Crumb[]
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
  aside?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <Diamond className="pointer-events-none absolute -top-40 -right-48 size-[34rem] text-white/[0.06] lg:-right-24 lg:size-[44rem]" />
      <div className={`container-x relative grid gap-10 pt-8 pb-14 md:pt-10 lg:pb-20 ${aside ? 'lg:grid-cols-12 lg:items-end' : ''}`}>
        <div className={aside ? 'lg:col-span-7' : 'max-w-4xl'}>
          <nav aria-label="Murupolku">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-steel">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-white/30">
                      /
                    </span>
                  )}
                  {c.to ? (
                    <Link to={c.to} className="hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-mist">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          {eyebrow && <Eyebrow className="mt-10 text-steel md:mt-14">{eyebrow}</Eyebrow>}
          <h1 className={`display text-[clamp(2.6rem,7vw,5.75rem)] ${eyebrow ? 'mt-4' : 'mt-10 md:mt-14'}`}>{title}</h1>
          {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist md:text-xl">{lead}</p>}
          {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Closing call to action (end of every page).                                                 */
/* ------------------------------------------------------------------------------------------ */

export function ClosingCta({
  title = 'Kerro, mitä fiksataan',
  text = 'Lähetä tarjouspyyntö – saat hinnan juuri sinun ajoneuvollesi ennen kuin mitään sovitaan. Kiireessä soita suoraan.',
  quoteTo,
  location,
}: {
  title?: ReactNode
  text?: ReactNode
  quoteTo?: string
  location: string
}) {
  return (
    <section className="on-light relative overflow-hidden bg-orange text-ink">
      <Diamond className="pointer-events-none absolute top-1/2 -right-32 size-[30rem] -translate-y-1/2 text-ink/15 md:size-[38rem]" />
      <div className="container-x relative py-16 md:py-24">
        <h2 className="display max-w-3xl text-[clamp(2.75rem,7vw,6rem)]">{title}</h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed">{text}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <QuoteLink to={quoteTo} location={location} variant="dark" />
          <CallLink location={location} tone="light" />
        </div>
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-medium">
          <span className="flex items-center gap-2">
            <Clock aria-hidden="true" className="size-4" /> {company.hoursShort}
          </span>
          <span className="flex items-center gap-2">
            <MapPin aria-hidden="true" className="size-4" /> {fullAddress}
          </span>
        </p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Google reviews – verbatim, positive only, with the true overall rating (Master Prompt §6).  */
/* ------------------------------------------------------------------------------------------ */

export function ReviewsSection({ title = 'Asiakkaiden sanoin', className = '' }: { title?: ReactNode; className?: string }) {
  return (
    <section aria-labelledby="arvostelut-otsikko" className={`on-light bg-fog py-20 md:py-28 ${className}`}>
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4" data-reveal>
          <Eyebrow className="text-muted">Google-arvostelut</Eyebrow>
          <h2 id="arvostelut-otsikko" className="display mt-4 text-[clamp(2.5rem,5.4vw,4.75rem)]">
            {title}
          </h2>
          <div className="mt-8 flex items-end gap-4">
            <p className="display text-[5.5rem] leading-[0.8] text-ink">{fi(googleRating.value)}</p>
            <div className="pb-1">
              <Stars value={googleRating.value} className="text-[1.35rem] text-orange-deep" />
              <p className="mt-1 text-sm font-medium text-muted">
                {googleRating.count} arvostelua Googlessa
                <span className="sr-only">, keskiarvo {fi(googleRating.value)} / 5</span>
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
            Arvostelut on lainattu sellaisinaan Havefixin Google-yritysprofiilista (tarkistettu {googleRating.checked}). Arvostelijoiden nimet on lyhennetty.
          </p>
          <ExternalLink href={links.googleReviews} className="link-line mt-5 inline-flex items-center gap-1.5 font-semibold">
            Lue arvostelut Googlessa <ArrowUpRight aria-hidden="true" className="size-4" />
          </ExternalLink>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:gap-5">
          {reviews.map((r, i) => (
            <li key={r.author} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
              <figure className="flex h-full flex-col border border-ink/10 bg-paper p-6 md:p-8">
                <Stars value={r.stars} className="text-base text-orange-deep" />
                <span className="sr-only">{r.stars} / 5 tähteä</span>
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-ink">
                  <p>”{r.text}”</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-ink/10 pt-4 text-sm">
                  <span className="font-semibold">{r.author}</span>
                  <span className="text-muted">Google-arvostelu</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* How a job proceeds – removes the uncertainty before the first contact.                      */
/* ------------------------------------------------------------------------------------------ */

const STEPS = [
  { title: 'Kerro, mitä fiksataan', text: 'Lähetä tarjouspyyntö tai soita. Kerro ajoneuvo ja mitä haluat teettää – kuva ei ole pakollinen.' },
  { title: 'Saat tarjouksen', text: 'Havefix arvioi työn ja kertoo hinnan ajoneuvollesi. Mitään ei sovita ennen kuin hinta on selvä.' },
  { title: 'Tuo ajoneuvo sovittuna päivänä', text: `Osoite on ${company.street}, ${company.city}. Fiksaamo on auki ${company.hoursShort.toLowerCase()}.` },
  { title: 'Hae fiksattu ajoneuvo', text: 'Tarkista lopputulos paikan päällä ja aja kotiin kiiltävällä, puhtaalla ajoneuvolla.' },
]

export function ProcessSteps({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const dark = tone === 'dark'
  return (
    <section aria-labelledby="prosessi-otsikko" className={dark ? 'bg-ink py-20 text-white md:py-28' : 'on-light bg-paper py-20 md:py-28'}>
      <div className="container-x">
        <SectionTitle id="prosessi-otsikko" eyebrow="Asiointi" title="Näin fiksaus etenee" tone={dark ? 'dark' : 'light'} />
        <ol className="mt-14 grid gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }} className={`relative p-6 md:p-8 ${dark ? 'bg-coal' : 'bg-fog'}`}>
              <span className="relative flex size-14 items-center justify-center">
                <Diamond className={`absolute inset-0 size-14 ${dark ? 'text-orange' : 'text-orange-deep'}`} dotGap={5} strokeWidth={1.4} />
                <span className="display relative text-2xl">{i + 1}</span>
              </span>
              <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
              <p className={`mt-3 leading-relaxed ${dark ? 'text-mist' : 'text-muted'}`}>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* FAQ – native <details>, works without JavaScript.                                          */
/* ------------------------------------------------------------------------------------------ */

export function FaqList({ items }: { items: readonly { question: string; answer: string; link?: { label: string; to: string } }[] }) {
  return (
    <div className="border-t border-ink/15">
      {items.map((item) => (
        <details key={item.question} className="group border-b border-ink/15">
          <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold md:text-xl [&::-webkit-details-marker]:hidden">
            {item.question}
            <span className="flex size-9 flex-none items-center justify-center rounded-full border border-ink/20 transition group-open:rotate-45 group-open:border-orange-deep group-open:bg-orange group-hover:border-ink">
              <Plus aria-hidden="true" className="size-4.5" />
            </span>
          </summary>
          <div className="max-w-3xl pb-7 text-lg leading-relaxed text-muted">
            <p>{item.answer}</p>
            {item.link && (
              <Link to={item.link.to} className="link-line mt-4 inline-flex items-center gap-1.5 font-semibold text-ink">
                {item.link.label} <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </div>
        </details>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Service index – editorial numbered list; on desktop the photo follows the hovered row.      */
/* ------------------------------------------------------------------------------------------ */

export function ServiceIndex({ headingLevel = 'h3' }: { headingLevel?: 'h2' | 'h3' }) {
  const [active, setActive] = useState(0)
  const Heading = headingLevel
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ul className="border-t border-ink/15 lg:col-span-7">
        {services.map((s, i) => (
          <li key={s.id} className="border-b border-ink/15">
            <Link
              to={s.path}
              className="group grid grid-cols-[2rem_1fr_auto] items-start gap-x-3 gap-y-2 py-6 md:grid-cols-[3rem_1fr_auto] md:gap-x-6 md:py-7"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => track('service_interest', { service: s.id, location: 'service_index' })}
            >
              <span className="pt-1 font-display text-lg font-bold text-orange-deep tabular-nums md:text-xl">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <Heading className="display text-[clamp(1.9rem,3.6vw,3rem)] transition-colors group-hover:text-orange-deep">{s.name}</Heading>
                <p className="mt-3 max-w-xl leading-relaxed text-muted">{s.summary}</p>
                <p className="mt-4 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="border border-ink/15 px-2.5 py-1 text-xs font-semibold tracking-wide text-ink/80 uppercase">
                      {t}
                    </span>
                  ))}
                </p>
              </div>
              <span className="mt-1 flex size-11 items-center justify-center rounded-full border border-ink/20 transition group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                <ArrowRight aria-hidden="true" className="size-5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden lg:col-span-5 lg:block" aria-hidden="true">
        <div className="sticky top-28">
          <div className="relative aspect-[4/5] overflow-hidden bg-ink">
            {services.map((s, i) => (
              <ResponsiveImage
                key={s.id}
                name={s.image}
                alt=""
                sizes="(min-width: 1408px) 560px, 40vw"
                className="absolute inset-0"
                imgClassName={`h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-gloss)] ${i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/85 to-transparent p-6 pt-20 text-white">
              <p className="eyebrow text-mist">{services[active].eyebrow}</p>
              <p className="display mt-2 text-3xl">{services[active].name}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Situation chooser – the signature interaction: start from your situation, get a plan.       */
/* ------------------------------------------------------------------------------------------ */

export function SituationChooser() {
  const [activeId, setActiveId] = useState(situations[0].id)
  const active = situations.find((s) => s.id === activeId) ?? situations[0]
  return (
    <section aria-labelledby="tilanne-otsikko" className="relative overflow-hidden bg-coal py-20 text-white md:py-28">
      <Diamond className="pointer-events-none absolute -bottom-56 -left-56 size-[36rem] text-white/[0.05]" />
      <div className="container-x relative">
        <SectionTitle
          id="tilanne-otsikko"
          eyebrow="Mistä aloittaa?"
          title="Valitse tilanteesi"
          lead="Et tarvitse palveluiden nimiä. Valitse, mikä kuvaa tilannettasi parhaiten, niin näet mitä Havefix suosittelee – ja tarjouspyyntö on valmiiksi täytetty."
          tone="dark"
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="sr-only">Valitse tilanne. Suositus päivittyy valintapainikkeiden jälkeen.</p>
            <ul className="flex flex-wrap gap-2.5 lg:flex-col lg:gap-0 lg:border-t lg:border-white/10">
              {situations.map((s) => {
                const on = s.id === active.id
                return (
                  <li key={s.id} className="lg:border-b lg:border-white/10">
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-controls="tilanne-suositus"
                      onClick={() => {
                        setActiveId(s.id)
                        track('service_interest', { situation: s.id, location: 'situation_chooser' })
                      }}
                      className={`flex min-h-11 w-full items-center gap-3 rounded-full border px-4 py-2.5 text-left text-[0.95rem] font-semibold transition lg:min-h-16 lg:rounded-none lg:border-0 lg:px-0 lg:py-4 lg:text-lg ${
                        on ? 'border-orange bg-orange text-ink lg:bg-transparent lg:text-orange' : 'border-white/20 text-white hover:border-white/50 lg:text-mist lg:hover:text-white'
                      }`}
                    >
                      <span className={`diamond-bullet hidden transition lg:inline-block ${on ? 'bg-orange text-orange' : 'text-white/40'}`} aria-hidden="true" />
                      {s.label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          <div id="tilanne-suositus" aria-live="polite" className="lg:col-span-7">
            <div key={active.id} className="situation-panel h-full border border-white/10 bg-ink p-6 md:p-10">
              <p className="eyebrow text-orange">Suositus</p>
              <h3 className="display mt-3 text-[clamp(2rem,4vw,3.25rem)]">{active.title}</h3>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">{active.text}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {active.services.map((id) => {
                  const s = serviceById(id)
                  return (
                    <li key={id}>
                      <Link to={s.path} className="group flex h-full items-center justify-between gap-4 border border-white/15 p-4 transition hover:border-orange">
                        <span>
                          <span className="block text-xs font-semibold tracking-[0.14em] text-steel uppercase">{s.eyebrow}</span>
                          <span className="mt-1 block font-semibold text-white">{s.name}</span>
                        </span>
                        <ArrowRight aria-hidden="true" className="size-5 flex-none text-orange transition group-hover:translate-x-1" />
                      </Link>
                    </li>
                  )
                })}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <QuoteLink to={quoteHref(active.quote.service, active.quote.vehicle)} location="situation_chooser">
                  Pyydä tarjous tähän
                </QuoteLink>
                <CallLink location="situation_chooser" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Location: facts, click-to-load map and the two Google Maps links (Master Prompt §14).       */
/* ------------------------------------------------------------------------------------------ */

export function LocationFacts({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const muted = tone === 'dark' ? 'text-mist' : 'text-muted'
  const icon = tone === 'dark' ? 'text-orange' : 'text-orange-deep'
  return (
    <ul className="space-y-5">
      <li className="flex gap-4">
        <MapPin aria-hidden="true" className={`mt-1 size-5 flex-none ${icon}`} />
        <div>
          <p className="font-semibold">{company.street}</p>
          <p className={muted}>
            {company.postalCode} {company.city}
          </p>
        </div>
      </li>
      <li className="flex gap-4">
        <Clock aria-hidden="true" className={`mt-1 size-5 flex-none ${icon}`} />
        <div>
          {company.hours.map((h) => (
            <p key={h.days}>
              <span className="font-semibold">{h.days}</span> <span className={muted}>{h.time}</span>
            </p>
          ))}
        </div>
      </li>
      {company.accessibleEntrance && (
        <li className="flex gap-4">
          <Accessibility aria-hidden="true" className={`mt-1 size-5 flex-none ${icon}`} />
          <p>Esteetön sisäänkäynti</p>
        </li>
      )}
    </ul>
  )
}

export function MapLinks({ location, tone = 'light' }: { location: string; tone?: 'light' | 'dark' }) {
  const cls = `btn ${tone === 'dark' ? 'btn-ghost' : 'btn-outline-dark'} min-h-12 px-4 text-[0.95rem]`
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <ExternalLink href={links.directions} className={cls} onClick={() => track('directions_click', { location })}>
        <Navigation aria-hidden="true" className="size-4.5" /> Katso reittiohjeet
      </ExternalLink>
      <ExternalLink href={links.googleMaps} className={cls} onClick={() => track('directions_click', { location, label: 'open_maps' })}>
        <MapPin aria-hidden="true" className="size-4.5" /> Avaa Google Mapsissa
      </ExternalLink>
    </div>
  )
}

export function MapEmbed() {
  return (
    <ClickToLoadEmbed
      title={`Kartta: Havefix Autofiksaamo, ${fullAddress}`}
      src={links.mapEmbed}
      buttonLabel="Näytä kartta"
      className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden bg-ink p-6 text-center text-white md:aspect-[16/10]"
      frameClassName="absolute inset-0 h-full w-full border-0"
      buttonClassName="btn btn-primary relative mt-6"
    >
      <Diamond className="pointer-events-none absolute top-1/2 left-1/2 size-[22rem] -translate-x-1/2 -translate-y-1/2 text-white/10 md:size-[30rem]" />
      <MapPin aria-hidden="true" className="relative size-9 text-orange" />
      <p className="display relative mt-4 text-3xl md:text-4xl">{company.street}</p>
      <p className="relative mt-1 text-mist">
        {company.postalCode} {company.city}
      </p>
      <p className="relative mt-5 max-w-sm text-sm text-steel">Kartta ladataan Google Mapsista vasta, kun avaat sen. Silloin Google voi käsitellä tietojasi.</p>
    </ClickToLoadEmbed>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Price list – Havefix's own published starting prices (src/data/prices.ts).                 */
/* ------------------------------------------------------------------------------------------ */

export function PriceTable({ tone = 'dark' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <div className="grid gap-px overflow-hidden md:grid-cols-3">
      {priceList.groups.map((g) => (
        <div key={g.title} className={`${dark ? 'bg-coal' : 'bg-paper'} p-6 md:p-8`} data-reveal>
          <h3 className="display text-2xl md:text-3xl">{g.title}</h3>
          <dl className="mt-5">
            {g.items.map((item) => (
              <div key={item.id} className={`flex items-baseline justify-between gap-4 border-t py-3 ${dark ? 'border-white/10' : 'border-ink/10'}`}>
                <dt>
                  <span className="font-semibold">{item.name}</span>
                  {item.detail && <span className={`block text-sm ${dark ? 'text-steel' : 'text-muted'}`}>{item.detail}</span>}
                </dt>
                <dd className="flex-none text-right tabular-nums">
                  <span className={`text-sm ${dark ? 'text-steel' : 'text-muted'}`}>alk. </span>
                  <span className={`font-display text-2xl font-bold ${dark ? 'text-orange' : 'text-orange-deep'}`}>{euro(item.from)}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  )
}

/** Compact "from" prices for one service page. */
export function ServicePrices({ ids }: { ids: readonly string[] }) {
  return (
    <div className="bg-paper p-7 md:p-9">
      <p className="flex items-center gap-2.5 font-bold">
        <Tag aria-hidden="true" className="size-5 text-orange-deep" /> Hinnat alkaen
      </p>
      <dl className="mt-4">
        {ids.map(priceById).map((item) => (
          <div key={item.id} className="flex items-baseline justify-between gap-4 border-t border-ink/10 py-2.5">
            <dt>
              {item.name}
              {item.detail && <span className="block text-sm text-muted">{item.detail}</span>}
            </dt>
            <dd className="flex-none font-display text-xl font-bold text-orange-deep tabular-nums">{euro(item.from)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-muted">{priceList.vatNote} Tarkka hinta tarjouksella.</p>
      <Link to="/palvelut#hinnasto" className="link-line mt-4 inline-flex items-center gap-1.5 font-semibold">
        Koko hinnasto <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Work gallery – Havefix's own photos from its Facebook page (plates blurred).                */
/* ------------------------------------------------------------------------------------------ */

const WORK: readonly { image: ImageName; alt: string; caption: string }[] = [
  { image: 'tyo-nissan', alt: 'Kiiltävä musta Nissan-sedan Havefixin pesuhallissa', caption: 'Pesu ja fiksaus' },
  { image: 'tyo-xc90-istuimet', alt: 'Volvo XC90:n puhdistetut vaaleat nahkaistuimet', caption: 'Sisäpuhdistus ja nahkojen hoito' },
  { image: 'tyo-camaro', alt: 'Punamusta Chevrolet Camaro Havefixin katoksen alla', caption: 'Klassikot ja harrasteautot' },
  { image: 'tyo-pakettiauto-sivu', alt: 'Oranssi pakettiauto tummennetuin ikkunoin Havefixin hallissa', caption: 'Teippaukset ja tummennukset' },
  { image: 'tyo-mercedes-konsoli', alt: 'Puhdistettu Mercedes-Benzin keskikonsoli ja nahkaistuimet', caption: 'Sisätilojen viimeistely' },
  { image: 'tyo-vene', alt: 'Valkoinen moottorivene perävaunulla Havefixin hallissa', caption: 'Veneiden pesut ja vahaukset' },
]

export function WorkGallery() {
  return (
    <section aria-labelledby="tyot-otsikko" className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <Diamond className="pointer-events-none absolute -top-48 -left-48 size-[34rem] text-white/[0.05]" />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle
            id="tyot-otsikko"
            eyebrow="Töitämme"
            title="Hallista asiakkaille"
            lead="Kuvia Havefixin omista töistä – julkaistu fiksaamon Facebook-sivulla. Rekisterikilvet on sumennettu."
            tone="dark"
          />
          <SocialLinks tone="dark" location="work_gallery" />
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:gap-4 lg:grid-cols-3">
          {WORK.map((w, i) => (
            <li key={w.image} data-reveal style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
              <figure className="group relative aspect-[4/5] overflow-hidden bg-coal md:aspect-[4/3]">
                <ResponsiveImage
                  name={w.image}
                  alt={w.alt}
                  sizes="(min-width: 1408px) 430px, (min-width: 1024px) 31vw, 46vw"
                  className="block h-full w-full"
                  imgClassName="h-full w-full object-cover transition duration-700 ease-[var(--ease-gloss)] group-hover:scale-[1.04]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-4 pt-12 text-sm font-semibold md:p-5 md:pt-16 md:text-base">
                  {w.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------ */
/* Social and messaging links (verified on Havefix's Facebook page).                           */
/* ------------------------------------------------------------------------------------------ */

export function SocialLinks({ tone = 'light', location }: { tone?: 'light' | 'dark'; location: string }) {
  const cls = `btn ${tone === 'dark' ? 'btn-ghost' : 'btn-outline-dark'} min-h-12 px-4 text-[0.95rem]`
  return (
    <div className="flex flex-wrap gap-3">
      <ExternalLink href={links.whatsapp} className={cls} onClick={ctaClick(location, 'whatsapp')}>
        <MessageCircle aria-hidden="true" className="size-4.5" /> WhatsApp
      </ExternalLink>
      <ExternalLink href={links.facebook} className={cls} onClick={ctaClick(location, 'facebook')}>
        Facebook
      </ExternalLink>
      <ExternalLink href={links.instagram} className={cls} onClick={ctaClick(location, 'instagram')}>
        Instagram
      </ExternalLink>
    </div>
  )
}
