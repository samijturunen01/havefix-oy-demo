/**
 * PROJECT WIRING: which layout and page component render each route of src/routes.ts.
 * Havefix design "Timanttikiilto": src/layout, src/pages, src/components.
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import { CompanyPage } from '../pages/Company'
import { ContactPage } from '../pages/Contact'
import { FaqPage } from '../pages/Faq'
import { HomePage } from '../pages/Home'
import { NotFoundPage as NotFound } from '../pages/NotFound'
import { PrivacyPage } from '../pages/Privacy'
import { servicePages } from '../pages/ServicePage'
import { ServicesPage } from '../pages/Services'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound
/** Route id → page component (every page route needs one). */
export const pages: Record<string, ComponentType> = {
  home: HomePage,
  services: ServicesPage,
  ...servicePages,
  company: CompanyPage,
  faq: FaqPage,
  contact: ContactPage,
  privacy: PrivacyPage,
}
