import { ArrowDown, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { Diamond } from '../components/Diamond'
import { QuoteForm } from '../components/QuoteForm'
import { LocationFacts, MapEmbed, MapLinks, PageHeader } from '../components/sections'
import { SectionTitle } from '../components/ui'
import type { FormValues } from '../core/forms/types'
import { ctaClick, EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { SectionLink } from '../core/routing/links'
import { company, links } from '../data/company'
import { SERVICE_OPTIONS, VEHICLE_OPTIONS } from '../forms'

/** ?palvelu=…&ajoneuvo=… from the service pages and the situation chooser – only known values. */
function readPrefill(search: string): Partial<FormValues> | null {
  const params = new URLSearchParams(search)
  const prefill: Partial<FormValues> = {}
  const palvelu = params.get('palvelu')
  const ajoneuvo = params.get('ajoneuvo')
  if (palvelu && SERVICE_OPTIONS.some((o) => o.value === palvelu)) prefill.palvelu = palvelu
  if (ajoneuvo && VEHICLE_OPTIONS.some((o) => o.value === ajoneuvo)) prefill.ajoneuvo = ajoneuvo
  return Object.keys(prefill).length ? prefill : null
}

const NEXT = ['Havefix käy pyyntösi läpi ja ottaa yhteyttä.', 'Saat hinnan ajoneuvollesi – mitään ei sovita ennen sitä.', 'Sovitaan päivä, jolloin tuot ajoneuvon fiksaamolle.']

export function ContactPage() {
  const { search } = useLocation()
  // Read after hydration (the prerendered page has no query string): the form remounts pre-filled.
  const [prefill, setPrefill] = useState<{ key: string; values: Partial<FormValues> } | null>(null)
  useEffect(() => {
    const values = readPrefill(search)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL after hydration
    setPrefill(values ? { key: search, values } : null)
  }, [search])
  const serviceLabel = prefill?.values.palvelu ? SERVICE_OPTIONS.find((o) => o.value === prefill.values.palvelu)?.label : undefined

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Etusivu', to: '/' }, { label: 'Yhteystiedot' }]}
        eyebrow="Yhteystiedot"
        title="Pyydä tarjous tai soita"
        lead="Kerro, mitä haluat teettää, niin saat hinnan juuri sinun ajoneuvollesi. Kiireessä soita suoraan – fiksaamo on auki arkisin klo 8–16."
      >
        <SectionLink to="/yhteystiedot#tarjouspyynto" className="btn btn-primary">
          Täytä tarjouspyyntö <ArrowDown aria-hidden="true" className="size-4.5" strokeWidth={2.4} />
        </SectionLink>
        <SectionLink to="/yhteystiedot#sijainti" className="btn btn-ghost">
          <MapPin aria-hidden="true" className="size-4.5" /> Sijainti ja kartta
        </SectionLink>
      </PageHeader>

      <section id="tarjouspyynto" aria-labelledby="tarjouspyynto-otsikko" className="on-light bg-fog py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="border border-ink/10 bg-paper p-5 sm:p-8 md:p-10">
              <h2 id="tarjouspyynto-otsikko" className="display text-[clamp(2.25rem,4.4vw,3.5rem)]">
                Tarjouspyyntö
              </h2>
              <p className="mt-3 text-lg text-muted">Vie noin minuutin. Tarjouspyyntö ei sido sinua mihinkään.</p>
              {serviceLabel && (
                <p className="mt-5 border-l-4 border-orange bg-fog px-4 py-3 text-[0.95rem]">
                  Valmiiksi valittu: <strong>{serviceLabel}</strong>. Voit muuttaa valintaa.
                </p>
              )}
              <div className="mt-8">
                <QuoteForm key={prefill?.key ?? 'tyhja'} initialValues={prefill?.values} />
              </div>
            </div>
          </div>

          <aside aria-label="Yhteystiedot" className="lg:col-span-5">
            <div className="space-y-4 lg:sticky lg:top-28">
              <div className="relative overflow-hidden bg-ink p-7 text-white md:p-9">
                <Diamond className="pointer-events-none absolute -top-16 -right-16 size-48 text-white/10" />
                <p className="eyebrow text-steel">Soita</p>
                <PhoneLink phone={company.phone} location="contact_aside" className="display mt-3 flex items-center gap-3 text-[clamp(2.2rem,4vw,3rem)] hover:text-orange">
                  <Phone aria-hidden="true" className="size-7 text-orange" strokeWidth={2} />
                  {company.phone}
                </PhoneLink>
                <p className="mt-2 text-mist">{company.hours.map((h) => `${h.days} ${h.time}`).join(' · ')}</p>
                <p className="eyebrow mt-8 text-steel">Sähköposti</p>
                <EmailLink email={company.email} location="contact_aside" className="mt-2 flex items-center gap-2.5 break-all text-lg font-semibold hover:text-orange">
                  <Mail aria-hidden="true" className="size-5 flex-none text-orange" />
                  {company.email}
                </EmailLink>
                <p className="eyebrow mt-8 text-steel">WhatsApp</p>
                <ExternalLink
                  href={links.whatsapp}
                  className="mt-2 flex items-center gap-2.5 text-lg font-semibold hover:text-orange"
                  onClick={ctaClick('contact_aside', 'whatsapp')}
                >
                  <MessageCircle aria-hidden="true" className="size-5 flex-none text-orange" />
                  Lähetä viesti WhatsAppissa
                </ExternalLink>
                <p className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-sm">
                  <ExternalLink href={links.facebook} className="link-line text-white" onClick={ctaClick('contact_aside', 'facebook')}>
                    Facebook
                  </ExternalLink>
                  <ExternalLink href={links.instagram} className="link-line text-white" onClick={ctaClick('contact_aside', 'instagram')}>
                    Instagram
                  </ExternalLink>
                </p>
              </div>
              <div className="bg-paper p-7 md:p-9">
                <h2 className="text-lg font-bold">Mitä tarjouspyynnön jälkeen?</h2>
                <ol className="mt-5 space-y-4">
                  {NEXT.map((n, i) => (
                    <li key={n} className="flex gap-4">
                      <span className="display flex size-8 flex-none items-center justify-center bg-ink text-lg text-orange">{i + 1}</span>
                      <span className="pt-0.5 leading-relaxed">{n}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="sijainti" aria-labelledby="sijainti-otsikko" className="on-light bg-paper py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle id="sijainti-otsikko" eyebrow="Sijainti" title="Näin löydät perille" />
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              Fiksaamon tunnistaa katoksen päällä olevasta oranssi-mustasta HAVEFIX-kyltistä. Tuo ajoneuvo sovittuna aikana.
            </p>
            <div className="mt-8">
              <LocationFacts />
            </div>
            <div className="mt-9">
              <MapLinks location="contact_location" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <MapEmbed />
          </div>
        </div>
      </section>
    </>
  )
}
