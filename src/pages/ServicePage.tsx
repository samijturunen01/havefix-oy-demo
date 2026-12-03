import { ArrowRight, Check, Info } from 'lucide-react'
import type { ComponentType } from 'react'
import { Link } from 'react-router'
import { Diamond } from '../components/Diamond'
import { ClosingCta, FaqList, PageHeader, ServicePrices } from '../components/sections'
import { CallLink, Eyebrow, QuoteLink, SectionTitle } from '../components/ui'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { company } from '../data/company'
import { quoteHref, serviceById, services, type Service } from '../data/services'

function ServicePage({ service: s }: { service: Service }) {
  const quoteTo = quoteHref(s.formService, s.formVehicle)
  const related = s.related.map(serviceById)
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Etusivu', to: '/' }, { label: 'Palvelut', to: '/palvelut' }, { label: s.name }]}
        eyebrow={s.eyebrow}
        title={s.h1}
        lead={s.lead}
        aside={
          <div className="relative">
            <ResponsiveImage
              name={s.image}
              alt={s.imageAlt}
              priority
              sizes="(min-width: 1408px) 560px, (min-width: 1024px) 38vw, 92vw"
              className="block aspect-[4/3] overflow-hidden"
              imgClassName="h-full w-full object-cover"
            />
            <Diamond className="absolute -bottom-7 -left-7 size-14 text-orange" dotGap={5} />
          </div>
        }
      >
        <QuoteLink to={quoteTo} location={`service_${s.id}_header`} />
        <CallLink location={`service_${s.id}_header`} />
      </PageHeader>

      {/* WHAT IT IS */}
      <section aria-labelledby="mita-otsikko" className="on-light bg-paper py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className={s.detailImage ? 'lg:col-span-7' : 'lg:col-span-8'}>
            <SectionTitle id="mita-otsikko" eyebrow={s.name} title={s.intro.title} />
            <div className="prose-hf mt-7 max-w-2xl text-lg leading-relaxed text-ink/85">
              {s.intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          {s.detailImage && (
            <div className="lg:col-span-5" data-reveal>
              <ResponsiveImage
                name={s.detailImage}
                alt={s.detailAlt ?? ''}
                sizes="(min-width: 1408px) 520px, (min-width: 1024px) 36vw, 92vw"
                className="block aspect-[4/3] overflow-hidden bg-fog"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          )}
        </div>

        {s.parts && (
          <div className="container-x mt-16 md:mt-20">
            <ul className="grid gap-px overflow-hidden md:grid-cols-3">
              {s.parts.map((part, i) => (
                <li key={part.title} className="bg-fog p-7 md:p-9" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="relative flex size-12 items-center justify-center">
                    <Diamond className="absolute inset-0 size-12 text-orange-deep" dotGap={5} strokeWidth={1.4} />
                    <span className="display relative text-xl">{i + 1}</span>
                  </span>
                  <h3 className="display mt-6 text-3xl">{part.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted">{part.text}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* WHEN IT MAKES SENSE */}
      <section aria-labelledby="milloin-otsikko" className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
        <Diamond className="pointer-events-none absolute -right-56 -bottom-56 size-[36rem] text-white/[0.05]" />
        <div className="container-x relative">
          <SectionTitle id="milloin-otsikko" eyebrow="Milloin?" title="Milloin kannattaa?" tone="dark" />
          <ul className={`mt-12 grid gap-px overflow-hidden sm:grid-cols-2 ${s.moments.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
            {s.moments.map((m, i) => (
              <li key={m.title} className="bg-coal p-6 md:p-8" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="diamond-bullet text-orange" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold">{m.title}</h3>
                <p className="mt-2 leading-relaxed text-mist">{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GOOD TO KNOW + WHAT TO TELL – the quote request made easy. */}
      <section aria-labelledby="tarjous-otsikko" className="on-light bg-fog py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionTitle
              id="tarjous-otsikko"
              eyebrow="Tarjouspyyntö"
              title="Kerro nämä, niin saat tarkan tarjouksen"
              lead="Mitä enemmän tiedät kertoa, sitä tarkemmin hinta osuu. Tarjouspyyntö on valmiiksi täytetty tälle palvelulle."
            />
            <ul className="mt-8 space-y-3">
              {s.tellUs.map((t) => (
                <li key={t} className="flex items-start gap-3 text-lg">
                  <span className="mt-1 flex size-6 flex-none items-center justify-center rounded-full bg-ink text-orange">
                    <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <QuoteLink to={quoteTo} location={`service_${s.id}_tellus`} />
              <CallLink location={`service_${s.id}_tellus`} tone="light" />
            </div>
          </div>

          <aside className="lg:col-span-5" aria-label="Hyvä tietää">
            {s.note && (
              <div className="border-l-4 border-orange bg-paper p-7 md:p-9">
                <p className="flex items-center gap-2.5 font-bold">
                  <Info aria-hidden="true" className="size-5 text-orange-deep" /> {s.note.title}
                </p>
                <p className="mt-3 text-lg leading-relaxed text-ink/85">{s.note.text}</p>
                {s.note.link && (
                  <Link to={s.note.link.to} className="link-line mt-4 inline-flex items-center gap-1.5 font-semibold">
                    {s.note.link.label} <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                )}
              </div>
            )}
            {s.prices && (
              <div className={s.note ? 'mt-4' : ''}>
                <ServicePrices ids={s.prices} />
              </div>
            )}
            <div className={`bg-ink p-7 text-white md:p-9 ${s.note || s.prices ? 'mt-4' : ''}`}>
              <p className="eyebrow text-steel">Havefix Autofiksaamo</p>
              <p className="mt-3 text-lg">
                {company.street}, {company.city}
                <br />
                <span className="text-mist">{company.hoursShort}</span>
              </p>
            </div>
          </aside>
        </div>
      </section>

      {s.faq.length > 0 && (
        <section aria-labelledby="kysyttya-otsikko" className="on-light bg-paper py-20 md:py-28">
          <div className="container-x grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionTitle id="kysyttya-otsikko" eyebrow="Kysyttyä" title="Usein kysyttyä" />
              <Link to="/usein-kysyttya" className="link-line mt-6 inline-flex items-center gap-1.5 font-semibold">
                Kaikki kysymykset <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <FaqList items={s.faq} />
            </div>
          </div>
        </section>
      )}

      {/* RELATED */}
      <section aria-labelledby="myos-otsikko" className="on-light border-t border-ink/10 bg-paper py-16 md:py-20">
        <div className="container-x">
          <Eyebrow className="text-muted">Katso myös</Eyebrow>
          <h2 id="myos-otsikko" className="sr-only">
            Muut palvelut
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {related.map((r) => (
              <li key={r.id}>
                <Link to={r.path} className="group flex items-center gap-5 border border-ink/10 bg-fog p-4 transition hover:border-ink md:p-5">
                  <ResponsiveImage name={r.image} alt="" sizes="128px" className="block size-20 flex-none overflow-hidden md:size-24" imgClassName="h-full w-full object-cover" />
                  <span className="flex-1">
                    <span className="block text-xs font-semibold tracking-[0.14em] text-muted uppercase">{r.eyebrow}</span>
                    <span className="display mt-1 block text-2xl md:text-3xl">{r.name}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="size-5 flex-none transition group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta location={`service_${s.id}_closing`} quoteTo={quoteTo} />
    </>
  )
}

/** Route id (`service-<id>`, src/routes.ts) → page component. */
export const servicePages: Record<string, ComponentType> = Object.fromEntries(
  services.map((service) => {
    const Page = () => <ServicePage service={service} />
    Page.displayName = `ServicePage(${service.id})`
    return [`service-${service.id}`, Page]
  }),
)
