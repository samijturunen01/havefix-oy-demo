import { ClosingCta, FaqList, PageHeader } from '../components/sections'
import { CallLink, QuoteLink } from '../components/ui'
import { SectionLink } from '../core/routing/links'
import { faqGroups } from '../data/faq'
import { services } from '../data/services'

export function FaqPage() {
  const serviceQuestions = services.flatMap((s) => s.faq.map((f) => ({ ...f, link: { label: `Lue lisää: ${s.name}`, to: s.path } })))
  const groups = [...faqGroups, { id: 'palvelukohtaiset', title: 'Palvelukohtaiset kysymykset', items: serviceQuestions }]
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Etusivu', to: '/' }, { label: 'Usein kysyttyä' }]}
        eyebrow="Usein kysyttyä"
        title="Kysymyksiä ja vastauksia"
        lead="Hinta, ajanvaraus, palvelut ja sijainti – tähän on koottu yleisimmät kysymykset. Jos vastausta ei löydy, soita tai kysy tarjouspyynnön lisätiedoissa."
      >
        <QuoteLink location="faq_header" />
        <CallLink location="faq_header" />
      </PageHeader>

      <section className="on-light bg-paper py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <nav aria-label="Kysymysten aiheet" className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-muted">Aiheet</p>
              <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-0">
                {groups.map((g) => (
                  <li key={g.id}>
                    <SectionLink
                      to={`/usein-kysyttya#${g.id}`}
                      className="block rounded-full border border-ink/15 px-4 py-2 text-[0.95rem] font-medium hover:border-ink lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-3"
                    >
                      {g.title}
                    </SectionLink>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="space-y-16 lg:col-span-9">
            {groups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-otsikko`}>
                <h2 id={`${g.id}-otsikko`} className="display mb-6 text-[clamp(2rem,4vw,3rem)]">
                  {g.title}
                </h2>
                <FaqList items={g.items} />
              </section>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta location="faq_closing" title="Etkö löytänyt vastausta?" text="Soita arkisin klo 8–16 tai kirjoita kysymyksesi tarjouspyynnön lisätietoihin." />
    </>
  )
}
