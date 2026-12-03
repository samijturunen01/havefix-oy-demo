import { Bike, Gift, ShieldCheck, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { Diamond } from '../components/Diamond'
import { ClosingCta, PageHeader, ProcessSteps, ReviewsSection, SocialLinks } from '../components/sections'
import { CallLink, QuoteLink, SectionTitle } from '../components/ui'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { company, links } from '../data/company'

const FOCUS = [
  {
    icon: ShieldCheck,
    title: 'Ammattilaistuotteet',
    text: 'Pinnoitteet tehdään laadukkailla ammattilaistuotteilla, ja niille annetaan takuu. Takuun ehdot kerrotaan tarjouksessa.',
  },
  {
    icon: Sparkles,
    title: 'Kaikki saman katon alta',
    text: 'Pesu, sisäpuhdistus, otsonointi, kiillotus, vahaus, pinnoitus, kiveniskut, teippaukset ja ikkunoiden tummennus – yksi osoite ja yksi tarjous.',
  },
  {
    icon: Bike,
    title: 'Myös kauden ajoneuvot',
    text: 'Autojen lisäksi Havefix fiksaa moottoripyöriä ja kypäriä sekä pesee ja vahaa alle kuuden metrin veneitä kuomuineen.',
  },
]

export function CompanyPage() {
  const facts: [string, ReactNode][] = [
    ['Yritys', company.legalName],
    ['Y-tunnus', company.businessId],
    ['Perustettu', String(company.founded)],
    ['Avajaiset', company.openingParty],
    [
      'Osoite',
      <>
        {company.street}, {company.postalCode} {company.city}
      </>,
    ],
    ['Aukioloajat', company.hours.map((h) => `${h.days} ${h.time}`).join(', ')],
    [
      'Puhelin',
      <PhoneLink phone={company.phone} location="company_facts" className="link-line font-semibold">
        {company.phone}
      </PhoneLink>,
    ],
    [
      'Sähköposti',
      <EmailLink email={company.email} location="company_facts" className="link-line break-all font-semibold">
        {company.email}
      </EmailLink>,
    ],
    [
      'WhatsApp',
      <ExternalLink href={links.whatsapp} className="link-line font-semibold">
        {company.phone}
      </ExternalLink>,
    ],
    [
      'Somessa',
      <span className="flex flex-wrap gap-x-4">
        <ExternalLink href={links.facebook} className="link-line font-semibold">
          Facebook
        </ExternalLink>
        <ExternalLink href={links.instagram} className="link-line font-semibold">
          Instagram
        </ExternalLink>
      </span>,
    ],
  ]

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Etusivu', to: '/' }, { label: 'Yritys' }]}
        eyebrow="Yritys"
        title="Perinteistä autofiksaamo­palvelua Joensuussa"
        lead={`Havefix Oy on vuonna ${company.founded} perustettu joensuulainen autofiksaamo. Fiksaamo sijaitsee keskeisellä paikalla Wahlforssinkadulla, ja täällä autot, moottoripyörät, kypärät ja pienet veneet saavat kiiltonsa ja suojansa takaisin.`}
      >
        <QuoteLink location="company_header" />
        <CallLink location="company_header" />
      </PageHeader>

      <section aria-labelledby="fiksaamo-otsikko" className="on-light bg-paper py-20 md:py-28">
        <div className="container-x">
          <div className="relative">
            <ResponsiveImage
              name="havefix-toimitila"
              alt="Havefixin toimitila Wahlforssinkatu 1:ssä: valkoinen avolava-auto pihalla ja HAVEFIX Autofiksaamo -kyltti katoksen päällä"
              sizes="(min-width: 1408px) 1312px, 92vw"
              className="block"
              imgClassName="aspect-[16/8] w-full object-cover object-top md:aspect-[16/7]"
            />
            <Diamond className="absolute -right-3 -bottom-8 size-16 text-orange-deep md:-right-5 md:size-20" dotGap={5} />
          </div>
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionTitle id="fiksaamo-otsikko" eyebrow="Fiksaamo" title="Tunnistat meidät oranssista kyltistä" />
              <div className="prose-hf mt-7 max-w-2xl text-lg leading-relaxed text-ink/85">
                <p>
                  Havefixin fiksaamo on osoitteessa {company.street}. Katoksen päällä oleva oranssi-musta HAVEFIX-kyltti näkyy jo kadulle, ja pihassa on tilaa
                  jättää ajoneuvo.
                </p>
                <p>
                  Fiksaamo keskittyy siihen, että ajoneuvo näyttää hyvältä ja pysyy kunnossa: maalipinnan kiillotukseen ja suojaukseen, puhtaisiin sisätiloihin,
                  kiveniskujen korjaukseen, teippauksiin ja ikkunoiden tummennukseen. Hallista lähtee autoja sekä yksityisille asiakkaille että autoliikkeille.
                </p>
                <p>Fiksaamo aloitti kesällä 2024, ja avajaisia vietettiin {company.openingParty}.</p>
                <p>Asiakkaat kiittävät Googlessa erityisesti palvelua ja työn jälkeä – lue arvostelut alempaa.</p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <h2 className="eyebrow text-muted">Havefix lyhyesti</h2>
              <dl className="mt-5 border-t border-ink/15">
                {facts.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-ink/15 py-3.5">
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="painopisteet-otsikko" className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
        <Diamond className="pointer-events-none absolute -top-48 -left-48 size-[34rem] text-white/[0.05]" />
        <div className="container-x relative">
          <SectionTitle id="painopisteet-otsikko" eyebrow="Mihin Havefix keskittyy" title="Kiiltoa, suojaa ja puhdasta jälkeä" tone="dark" />
          <ul className="mt-12 grid gap-px overflow-hidden md:grid-cols-3">
            {FOCUS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="bg-coal p-7 md:p-9" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <Icon aria-hidden="true" className="size-8 text-orange" strokeWidth={1.6} />
                <h3 className="mt-6 text-2xl font-bold">{title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-mist">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GIFT CARDS – Havefix sells gift cards for any amount (Facebook posts 3.12. and 15.12.2024). */}
      <section aria-labelledby="lahjakortti-otsikko" className="on-light bg-paper py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ResponsiveImage
              name="lahjakortti"
              alt="Havefixin oranssi lahjakortti: Lahjakortti, Autofiksaamo Havefix Oy"
              sizes="(min-width: 1024px) 34vw, 92vw"
              className="block aspect-[4/3] overflow-hidden bg-ink"
              imgClassName="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Gift aria-hidden="true" className="size-9 text-orange-deep" strokeWidth={1.6} />
            <SectionTitle id="lahjakortti-otsikko" eyebrow="Lahjakortti" title="Lahjaksi puhdas auto" className="mt-2" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/85">
              Havefixin lahjakortin saa haluamallesi summalle, ja sen voi noutaa fiksaamolta. Sopivan paketin voi myös räätälöidä yhdessä – esimerkiksi pesun ja
              sisäpuhdistuksen tai kiillotuksen.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CallLink location="company_giftcard" tone="light" />
            </div>
            <div className="mt-8">
              <p className="eyebrow text-muted">Seuraa fiksaamon töitä</p>
              <div className="mt-4">
                <SocialLinks location="company_giftcard" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReviewsSection title="Mitä asiakkaat sanovat" />

      <ProcessSteps />

      <ClosingCta location="company_closing" />
    </>
  )
}
