import { ArrowRight, Bike, Clock, MapPin, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router'
import { Diamond } from '../components/Diamond'
import { ClosingCta, LocationFacts, MapLinks, ProcessSteps, ReviewsSection, ServiceIndex, SituationChooser, WorkGallery } from '../components/sections'
import { CallLink, Eyebrow, QuoteLink, SectionTitle, Stars } from '../components/ui'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { company, fi, googleRating } from '../data/company'
import { euro, priceById } from '../data/prices'

const FACTS = [
  { icon: Sparkles, title: 'Kiilto ja puhtaus', text: 'Kiillotus, kovavahaus, pesu, sisäpuhdistus ja otsonointi.' },
  { icon: ShieldCheck, title: 'Takuupinnoitteet', text: 'Laadukkaat ammattilaistuotteet autoihin, pyöriin ja kypäriin.' },
  { icon: Bike, title: 'Muutkin kuin autot', text: 'Moottoripyörät, kypärät ja veneet alle 6 metriä.' },
  { icon: MapPin, title: 'Keskeinen sijainti', text: `${company.street}, ${company.city} – esteetön sisäänkäynti.` },
]

export function HomePage() {
  return (
    <>
      {/* HERO – the signature intro draws the logo's diamond around the real Havefix yard. */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="container-x relative grid items-center gap-12 pt-10 pb-14 md:pt-14 lg:grid-cols-12 lg:gap-6 lg:pt-14 lg:pb-20">
          <div className="relative z-10 lg:col-span-6 xl:pr-6">
            <Eyebrow className="text-steel">Havefix Autofiksaamo · Joensuu</Eyebrow>
            <h1 className="display mt-5 text-[clamp(2.9rem,7.2vw,6.1rem)]">
              Kiillotus, pinnoitteet ja sisäpuhdistus <span className="text-orange">Joensuussa</span>
            </h1>
            <p className="hero-rise mt-6 max-w-xl text-lg leading-relaxed text-mist md:text-xl">
              Perinteikäs autofiksaamo Wahlforssinkadulla. Autosi saa kiiltonsa ja suojansa takaisin – samoin moottoripyörät, kypärät ja pienet veneet. Lisäksi
              teippaukset ja ikkunoiden tummennukset.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <QuoteLink location="hero" />
              <CallLink location="hero" />
            </div>
            <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-[0.95rem] text-mist">
              <li className="flex items-center gap-2.5">
                <Stars value={googleRating.value} className="text-base text-orange" />
                <span>
                  <strong className="font-semibold text-white">{fi(googleRating.value)}</strong> Google ({googleRating.count} arvostelua)
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Clock aria-hidden="true" className="size-4 text-orange" /> {company.hoursShort}
              </li>
              <li className="flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4 text-orange" /> {company.street}
              </li>
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[30rem] sm:max-w-[34rem] lg:col-span-6 lg:max-w-none">
            <div className="relative aspect-square">
              <div className="hero-photo-clip absolute inset-[7.5%] overflow-hidden bg-graphite">
                <ResponsiveImage
                  name="havefix-piha"
                  priority
                  alt="Kiiltävä valkoinen auto Havefixin pihalla Wahlforssinkadulla"
                  sizes="(min-width: 1024px) 46vw, 92vw"
                  className="block h-full w-full"
                  imgClassName="hero-photo-img h-full w-full object-cover object-[50%_78%]"
                />
                <span aria-hidden="true" className="hero-gloss pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-white/50 to-transparent" />
              </div>
              <Diamond animated className="absolute inset-0 h-full w-full text-orange" strokeWidth={1.6} />
            </div>
            <p className="mt-3 text-center text-xs tracking-[0.14em] text-steel uppercase">Havefixin piha · {company.street}</p>
          </div>
        </div>

        <div className="border-t border-white/10 bg-coal">
          <ul className="container-x grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {FACTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 py-6 sm:pr-6 lg:py-8">
                <Icon aria-hidden="true" className="mt-0.5 size-6 flex-none text-orange" strokeWidth={1.8} />
                <div>
                  <p className="font-semibold text-white">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-steel">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      <section aria-labelledby="palvelut-otsikko" className="on-light bg-paper py-20 md:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              id="palvelut-otsikko"
              eyebrow="Palvelut"
              title="Mitä fiksataan?"
              lead="Kuusi palveluryhmää, yksi osoite. Valitse palvelu ja lue, mitä siihen kuuluu – tai pyydä tarjous suoraan."
            />
            <div className="flex flex-none flex-wrap gap-x-8 gap-y-3">
              <Link to="/palvelut" className="link-line inline-flex items-center gap-2 font-semibold">
                Kaikki palvelut <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link to="/palvelut#hinnasto" className="link-line inline-flex items-center gap-2 font-semibold">
                Hinnasto – pesu alk. {euro(priceById('ulkopesu-ha').from)} <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
          <div className="mt-12 md:mt-16">
            <ServiceIndex />
          </div>
        </div>
      </section>

      <SituationChooser />

      <ReviewsSection />

      <WorkGallery />

      {/* PREMISES – the authentic photo of the sign makes the place easy to recognise. */}
      <section aria-labelledby="sijainti-otsikko" className="relative overflow-hidden bg-ink text-white">
        <div className="relative">
          <ResponsiveImage
            name="havefix-toimitila"
            alt="Havefixin toimitila Wahlforssinkatu 1:ssä: valkoinen avolava-auto pihalla ja HAVEFIX Autofiksaamo -kyltti katoksen päällä"
            sizes="100vw"
            className="block"
            imgClassName="h-[clamp(16rem,42vw,34rem)] w-full object-cover object-top"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-ink via-ink/10 to-transparent" />
        </div>
        <div className="container-x relative -mt-20 grid gap-12 pb-20 md:-mt-28 md:pb-28 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal>
            <SectionTitle id="sijainti-otsikko" eyebrow="Sijainti" title={<>Wahlforssinkatu&nbsp;1 – helppo löytää</>} tone="dark" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
              Havefix sijaitsee keskeisellä paikalla Joensuussa. Fiksaamon tunnistaa katoksen päällä olevasta oranssi-mustasta HAVEFIX-kyltistä.
            </p>
            <div className="mt-8">
              <MapLinks location="home_location" tone="dark" />
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-36" data-reveal>
            <div className="relative border border-white/10 bg-coal p-7 md:p-9">
              <LocationFacts tone="dark" />
              <p className="mt-7 border-t border-white/10 pt-6 text-sm text-steel">
                Tule sovittuna aikana – näin työ pääsee alkamaan heti.{' '}
                <Link to="/yhteystiedot#sijainti" className="link-line font-semibold text-white">
                  Kartta ja yhteystiedot
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps tone="light" />

      <ClosingCta location="home_closing" />
    </>
  )
}
