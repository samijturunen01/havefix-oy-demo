import { Clock, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { LogoLockup, Wordmark } from '../components/Brand'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { track } from '../core/analytics'
import { DemoNotice } from '../core/demo/DemoNotice'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { ctaClick, EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { company, fullAddress, links } from '../data/company'
import { services } from '../data/services'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative flex h-full items-center px-3 text-[0.95rem] font-medium transition-colors xl:px-4 ${
    isActive ? 'text-white after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:bg-orange xl:after:inset-x-4' : 'text-mist hover:text-white'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex items-center justify-between border-b border-white/10 py-4 font-display text-[2rem] leading-none font-extrabold uppercase ${
    isActive ? 'text-orange' : 'text-white'
  }`

/**
 * Scroll reveals for [data-reveal] blocks. Only blocks that start below the fold are hidden
 * (data-reveal-pending) and glide in when scrolled to; anything visible at load is never hidden or
 * animated, so the first view never waits for JavaScript and nothing is mid-fade when read.
 */
function useScrollReveal(pathname: string) {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed])'))
    if (!items.length) return
    const fold = window.innerHeight * 0.92
    const below = items.filter((el) => el.getBoundingClientRect().top > fold)
    items.forEach((el) => {
      if (!below.includes(el)) el.setAttribute('data-revealed', '')
    })
    if (!below.length || !('IntersectionObserver' in window)) return
    const reveal = (el: Element) => {
      el.removeAttribute('data-reveal-pending')
      el.setAttribute('data-revealed', 'scroll')
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          reveal(entry.target)
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    below.forEach((el) => {
      el.setAttribute('data-reveal-pending', '')
      observer.observe(el)
    })
    return () => observer.disconnect()
  }, [pathname])
}

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  const { pathname } = useLocation()
  useScrollReveal(pathname)

  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink />
      <header ref={header} className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 text-white backdrop-blur-md">
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6">
          <HomeLink className="flex h-full shrink-0 items-center py-3">
            <Wordmark className="h-[2.65rem] sm:h-11" />
          </HomeLink>
          <nav aria-label="Päävalikko" data-nav="main" className="hidden h-full lg:block">
            <ul className="flex h-full items-stretch">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={desktopLink} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <PhoneLink
              phone={company.phone}
              location="header"
              className="hidden items-center gap-2 px-2 py-2 text-sm font-semibold text-white hover:text-orange xl:flex"
            >
              <Phone aria-hidden="true" className="size-4 text-orange" />
              {company.phone}
            </PhoneLink>
            <Link to="/yhteystiedot#tarjouspyynto" className="btn btn-primary hidden min-h-11 px-4 py-2 text-[0.95rem] sm:inline-flex" onClick={ctaClick('header', 'pyyda_tarjous')}>
              Pyydä tarjous
            </Link>
            <button
              {...menu.buttonProps}
              className="flex min-h-11 items-center gap-2 rounded-sm border border-white/25 px-3.5 text-sm font-semibold lg:hidden"
            >
              {menu.open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
              {menu.open ? 'Sulje' : 'Valikko'}
            </button>
          </div>
        </div>
        <nav
          {...menu.panelProps}
          aria-label="Mobiilivalikko"
          data-nav="mobile"
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 bg-ink lg:hidden"
        >
          <div className="container-x pt-2 pb-8">
            <ul>
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={mobileLink}>
                    {item.label}
                    <span className="diamond-bullet text-base text-orange" aria-hidden="true" />
                  </NavItemLink>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <Link to="/yhteystiedot#tarjouspyynto" className="btn btn-primary w-full" onClick={ctaClick('mobile_menu', 'pyyda_tarjous')}>
                Pyydä tarjous
              </Link>
              <PhoneLink phone={company.phone} location="mobile_menu" className="btn btn-ghost w-full">
                <Phone aria-hidden="true" className="size-4.5" /> Soita {company.phone}
              </PhoneLink>
            </div>
            <p className="mt-6 text-sm text-steel">
              {fullAddress} · {company.hoursShort}
            </p>
          </div>
        </nav>
      </header>

      <Main className="flex-1 focus:outline-none">
        <Outlet />
      </Main>

      <Footer />

      {/* Mobile action bar: the two most valuable actions within thumb reach. */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-white/10 bg-white/10 pb-[env(safe-area-inset-bottom)] md:hidden">
        <PhoneLink phone={company.phone} location="mobile_bar" className="flex min-h-[4.25rem] items-center justify-center gap-2 bg-ink font-semibold text-white">
          <Phone aria-hidden="true" className="size-5 text-orange" /> Soita
        </PhoneLink>
        <Link
          to="/yhteystiedot#tarjouspyynto"
          className="flex min-h-[4.25rem] items-center justify-center gap-2 bg-orange font-bold text-ink"
          onClick={ctaClick('mobile_bar', 'pyyda_tarjous')}
        >
          Pyydä tarjous
        </Link>
      </div>
    </div>
  )
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-mist">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <HomeLink className="inline-block">
            <LogoLockup className="h-auto w-48" />
          </HomeLink>
          <p className="mt-6 max-w-xs leading-relaxed text-steel">Perinteikäs autofiksaamo keskeisellä sijainnilla Joensuussa.</p>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <ExternalLink href={links.facebook} className="link-line text-white">
              Facebook
            </ExternalLink>
            <ExternalLink href={links.instagram} className="link-line text-white">
              Instagram
            </ExternalLink>
            <ExternalLink href={links.whatsapp} className="link-line text-white" onClick={ctaClick('footer', 'whatsapp')}>
              WhatsApp
            </ExternalLink>
            <ExternalLink href={links.googleReviews} className="link-line text-white">
              Google-arvostelut
            </ExternalLink>
          </p>
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-steel">Yhteystiedot</h2>
          <ul className="mt-5 space-y-4">
            <li>
              <PhoneLink phone={company.phone} location="footer" className="flex items-center gap-3 text-lg font-semibold text-white hover:text-orange">
                <Phone aria-hidden="true" className="size-4.5 text-orange" />
                {company.phone}
              </PhoneLink>
            </li>
            <li>
              <EmailLink email={company.email} location="footer" className="flex items-center gap-3 break-all text-white hover:text-orange">
                <Mail aria-hidden="true" className="size-4.5 shrink-0 text-orange" />
                {company.email}
              </EmailLink>
            </li>
            <li>
              <ExternalLink href={links.directions} className="flex items-start gap-3 text-white hover:text-orange" onClick={() => track('directions_click', { location: 'footer' })}>
                <MapPin aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-orange" />
                <span>
                  {company.street}
                  <br />
                  {company.postalCode} {company.city}
                </span>
              </ExternalLink>
            </li>
            <li className="flex items-start gap-3">
              <Clock aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-orange" />
              <span>
                {company.hours.map((h) => (
                  <span key={h.days} className="block">
                    {h.days} {h.time}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>

        <nav aria-label="Palvelut" className="lg:col-span-3">
          <h2 className="eyebrow text-steel">Palvelut</h2>
          <ul className="mt-5 space-y-2.5">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={s.path} className="text-white hover:text-orange">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Sivut" className="lg:col-span-2">
          <h2 className="eyebrow text-steel">Sivut</h2>
          <ul className="mt-5 space-y-2.5">
            {[
              ['/', 'Etusivu'],
              ['/palvelut', 'Palvelut'],
              ['/yritys', 'Yritys'],
              ['/usein-kysyttya', 'Usein kysyttyä'],
              ['/yhteystiedot', 'Yhteystiedot'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-white hover:text-orange">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-steel md:flex-row md:items-start md:justify-between">
          <p>
            © {company.legalName} · Y-tunnus {company.businessId} ·{' '}
            <PrivacyLink className="link-line text-white">Tietosuojaseloste</PrivacyLink>
          </p>
          <DemoNotice className="max-w-2xl text-steel md:text-right [&_strong]:font-semibold [&_strong]:text-white">
            – Hades Designin ehdotus Havefixin uusiksi verkkosivuiksi, ei yrityksen virallinen sivusto. Osa kuvista on havainnollistavia kuvapankkikuvia.
          </DemoNotice>
        </div>
      </div>
    </footer>
  )
}
