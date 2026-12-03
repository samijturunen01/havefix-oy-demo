import { PageHeader } from '../components/sections'
import { PrivacyNotice, usePrivacyNotice } from '../core/privacy/PrivacyNotice'
import { forms } from '../forms'

const allForms = Object.values(forms)

/** The quote form's labels are questions, so the notice names the collected data plainly. */
const FIELD_NAMES = [
  'valitsemasi palvelu ja ajoneuvotyyppi',
  'merkki ja malli',
  'yrityksen nimi (mainosteippauksissa)',
  'toiveesi ja ajoneuvon kunto',
  'toivottu ajankohta',
  'nimi',
  'puhelinnumero',
  'sähköpostiosoite',
]

export function PrivacyPage() {
  const notice = usePrivacyNotice(allForms, FIELD_NAMES)
  return (
    <>
      <PageHeader crumbs={[{ label: 'Etusivu', to: '/' }, { label: notice.title }]} eyebrow="Henkilötiedot" title={notice.title} />
      <section className="on-light bg-paper py-16 md:py-24">
        <div className="container-x">
          <PrivacyNotice
            forms={allForms}
            fieldNames={FIELD_NAMES}
            className="max-w-3xl space-y-5 text-[1.0625rem] leading-relaxed [&>p:first-child]:text-xl [&>p:first-child]:leading-relaxed [&_li]:pl-1 [&_section]:space-y-4 [&_section]:pt-6"
            headingClassName="display text-[clamp(1.6rem,3vw,2.25rem)]"
            listClassName="list-disc space-y-2 pl-6 marker:text-orange"
            linkClassName="link-line font-medium"
          />
        </div>
      </section>
    </>
  )
}
