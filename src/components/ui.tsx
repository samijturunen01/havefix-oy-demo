import { ArrowRight, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ctaClick, PhoneLink } from '../core/media/links'
import { company } from '../data/company'

/** Section label with the logo's diamond. */
export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span className="diamond-bullet text-orange" aria-hidden="true" />
      {children}
    </p>
  )
}

/** Primary CTA – always the quote request (one consistent conversion goal). */
export function QuoteLink({
  to = '/yhteystiedot#tarjouspyynto',
  location,
  children = 'Pyydä tarjous',
  className = '',
  variant = 'primary',
}: {
  to?: string
  location: string
  children?: ReactNode
  className?: string
  variant?: 'primary' | 'dark'
}) {
  return (
    <Link to={to} className={`btn ${variant === 'primary' ? 'btn-primary' : 'btn-dark'} ${className}`} onClick={ctaClick(location, 'pyyda_tarjous')}>
      {children}
      <ArrowRight aria-hidden="true" className="size-4.5" strokeWidth={2.4} />
    </Link>
  )
}

/** Secondary CTA – call. */
export function CallLink({ location, tone = 'dark', className = '' }: { location: string; tone?: 'dark' | 'light'; className?: string }) {
  return (
    <PhoneLink phone={company.phone} location={location} className={`btn ${tone === 'dark' ? 'btn-ghost' : 'btn-outline-dark'} ${className}`}>
      <Phone aria-hidden="true" className="size-4.5" strokeWidth={2.2} />
      Soita {company.phone}
    </PhoneLink>
  )
}

const STAR = 'M10 1.5l2.6 5.5 6 .7-4.4 4.1 1.2 6-5.4-3-5.4 3 1.2-6L1.4 7.7l6-.7z'
function StarRow({ className = '' }: { className?: string }) {
  return (
    <span className={`flex gap-[0.12em] ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="size-[1em] flex-none" fill="currentColor">
          <path d={STAR} />
        </svg>
      ))}
    </span>
  )
}

/** Star row (decorative); the numeric rating is always given as text next to it. */
export function Stars({ value, className = '' }: { value: number; className?: string }) {
  return (
    <span className={`relative inline-block ${className}`} aria-hidden="true">
      <StarRow className="opacity-25" />
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(value / 5) * 100}%` }}>
        <StarRow />
      </span>
    </span>
  )
}

export function SectionTitle({ eyebrow, title, lead, tone = 'light', id, className = '' }: { eyebrow?: string; title: ReactNode; lead?: ReactNode; tone?: 'light' | 'dark'; id?: string; className?: string }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow className={tone === 'dark' ? 'text-steel' : 'text-muted'}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={`display mt-4 text-[clamp(2.5rem,5.4vw,4.75rem)] ${tone === 'dark' ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {lead && <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${tone === 'dark' ? 'text-mist' : 'text-muted'}`}>{lead}</p>}
    </div>
  )
}
