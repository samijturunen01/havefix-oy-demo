import { expect, test } from '@playwright/test'
import { googleRating, reviews } from '../../src/data/company'
import { priceList } from '../../src/data/prices'
import { services } from '../../src/data/services'
import { openNav, pages, ready, trackErrors, url } from '../starter/helpers'

/**
 * Havefix-specific checks: verified facts, the conversion paths (quote request pre-filled from
 * the service pages and the situation chooser), the Google reviews block and the click-to-load map.
 */

test('the homepage states what, where and how to act', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  await expect(page.locator('h1')).toContainText('Joensuussa')
  const hero = page.locator('main section').first()
  await expect(hero.getByRole('link', { name: 'Pyydä tarjous' })).toHaveAttribute('href', /\/yhteystiedot#tarjouspyynto$/)
  await expect(hero.getByRole('link', { name: /Soita 050 369 4790/ })).toHaveAttribute('href', 'tel:+358503694790')
})

test('"Etusivu" is the first main navigation item', async ({ page }) => {
  await page.goto(url('/palvelut'))
  await ready(page)
  const nav = await openNav(page)
  await expect(nav.locator('[data-nav-link]').first()).toHaveText(/Etusivu/)
})

test('Google reviews are shown verbatim with the true overall rating and a source link', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const section = page.locator('section[aria-labelledby="arvostelut-otsikko"]')
  await expect(section.locator('figure')).toHaveCount(reviews.length)
  for (const r of reviews) await expect(section).toContainText(r.text)
  await expect(section).toContainText(`${googleRating.count} arvostelua`)
  await expect(section).toContainText(googleRating.checked)
  await expect(section.getByRole('link', { name: /Lue arvostelut Googlessa/ })).toHaveAttribute('href', /search\.google\.com\/local\/reviews\?placeid=/)
  // No review/rating markup in structured data (Master Prompt §6).
  const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents()
  expect(jsonLd.join('\n')).not.toMatch(/aggregateRating|"Review"/)
})

test('the situation chooser recommends services and pre-fills the quote request', async ({ page }) => {
  const errors = trackErrors(page)
  await page.goto(url('/'))
  await ready(page)
  const odour = page.getByRole('button', { name: 'Autossa on haju' })
  await odour.click()
  await expect(odour).toHaveAttribute('aria-pressed', 'true')
  const panel = page.locator('#tilanne-suositus')
  await expect(panel).toContainText('Otsonointi')
  await panel.getByRole('link', { name: 'Pyydä tarjous tähän' }).click()
  await expect(page).toHaveURL(/\/yhteystiedot\?palvelu=otsonointi&ajoneuvo=henkiloauto#tarjouspyynto$/)
  await expect(page.locator('#tarjous-palvelu-otsonointi')).toBeChecked()
  await expect(page.locator('#tarjous-ajoneuvo-henkiloauto')).toBeChecked()
  expect(errors).toEqual([])
})

test('a direct pre-filled link selects the options and shows the company field for vehicle wraps', async ({ page }) => {
  await page.goto(url('/yhteystiedot?palvelu=mainosteippaus&ajoneuvo=pakettiauto'))
  await ready(page)
  await expect(page.locator('#tarjous-palvelu-mainosteippaus')).toBeChecked()
  await expect(page.locator('#tarjous-ajoneuvo-pakettiauto')).toBeChecked()
  await expect(page.locator('#tarjous-yritys')).toBeVisible()
  await expect(page.getByText('Valmiiksi valittu:')).toContainText('Mainosteippaus')
})

test('unknown query values are ignored', async ({ page }) => {
  await page.goto(url('/yhteystiedot?palvelu=%3Cscript%3E'))
  await ready(page)
  await expect(page.locator('input[name="palvelu"]:checked')).toHaveCount(0)
  await expect(page.getByText('Valmiiksi valittu:')).toHaveCount(0)
})

test('every service page has one H1 and a quote link pre-filled for that service', async ({ page }) => {
  for (const s of services) {
    await page.goto(url(s.path))
    await ready(page)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('h1')).toHaveText(s.h1)
    const quote = page.locator('main a[href*="/yhteystiedot?palvelu="]').first()
    await expect(quote).toHaveAttribute('href', new RegExp(`palvelu=${s.formService}`))
  }
})

test('the map loads only on request, and both Google Maps links are always there', async ({ page }) => {
  const mapRequests: string[] = []
  page.on('request', (r) => {
    if (/google\.[a-z.]+\/maps/.test(r.url())) mapRequests.push(r.url())
  })
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const location = page.locator('#sijainti')
  await expect(location.getByRole('link', { name: 'Avaa Google Mapsissa' })).toHaveAttribute('href', /google\.com\/maps\/search\//)
  await expect(location.getByRole('link', { name: 'Katso reittiohjeet' })).toHaveAttribute('href', /google\.com\/maps\/dir\//)
  await expect(location.locator('iframe')).toHaveCount(0)
  expect(mapRequests).toEqual([])
  await location.getByRole('button', { name: 'Näytä kartta' }).click()
  await expect(location.locator('iframe')).toHaveAttribute('src', /google\.com\/maps\?.*output=embed/)
})

test('the footer carries the business ID, opening hours and the demo notice', async ({ page }) => {
  await page.goto(url('/yritys'))
  await ready(page)
  const footer = page.locator('footer')
  await expect(footer).toContainText('Y-tunnus 3449832-9')
  await expect(footer).toContainText('Ma–pe 8–16')
  await expect(footer.locator('[data-demo-notice]')).toContainText('Konseptidemo')
})

test('every page is reachable from the footer or the main navigation', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const hrefs = await page.locator('header a[href], footer a[href]').evaluateAll((as) => as.map((a) => new URL((a as HTMLAnchorElement).href).pathname))
  for (const route of pages) {
    expect(hrefs.some((h) => h.replace(/\/$/, '').endsWith(route.path.replace(/\/$/, '')))).toBe(true)
  }
})

test('the published price list is shown with its date and VAT note, and service pages link to it', async ({ page }) => {
  await page.goto(url('/palvelut'))
  await ready(page)
  const prices = page.locator('#hinnasto')
  for (const group of priceList.groups) {
    for (const item of group.items) await expect(prices).toContainText(item.name)
  }
  await expect(prices).toContainText(priceList.published)
  await expect(prices).toContainText('25,5 %')

  for (const s of services.filter((x) => x.prices?.length)) {
    await page.goto(url(s.path))
    await ready(page)
    await expect(page.getByText('Hinnat alkaen')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Koko hinnasto' })).toHaveAttribute('href', /\/palvelut#hinnasto$/)
  }
})

test('WhatsApp, Facebook and Instagram are linked on the contact page', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const aside = page.locator('aside[aria-label="Yhteystiedot"]')
  await expect(aside.getByRole('link', { name: /WhatsApp/ })).toHaveAttribute('href', 'https://wa.me/358503694790')
  await expect(aside.getByRole('link', { name: /Facebook/ })).toHaveAttribute('href', /facebook\.com/)
  await expect(aside.getByRole('link', { name: /Instagram/ })).toHaveAttribute('href', /instagram\.com\/autofiksaamohavefix/)
})

test('the home page shows Havefix work photos', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const gallery = page.locator('section[aria-labelledby="tyot-otsikko"]')
  await expect(gallery.locator('figure')).toHaveCount(6)
  await expect(gallery).toContainText('Rekisterikilvet on sumennettu')
})

test('the 404 page offers a way forward', async ({ page }) => {
  await page.goto(url('/ei-tallaista-sivua'))
  await ready(page)
  await expect(page.locator('h1')).toHaveText('Tätä sivua ei löytynyt')
  await expect(page.getByRole('link', { name: 'Etusivulle', exact: true })).toBeVisible()
  await expect(page.locator('main').getByRole('link', { name: 'Pyydä tarjous' })).toBeVisible()
})

test.describe('mobile action bar', () => {
  test.use({ viewport: { width: 390, height: 844 } })
  test('call and quote are always within reach', async ({ page }) => {
    await page.goto(url('/palvelut'))
    await ready(page)
    await page.mouse.wheel(0, 1500)
    const bar = page.locator('div.fixed.bottom-0')
    await expect(bar.getByRole('link', { name: 'Soita' })).toBeInViewport()
    await expect(bar.getByRole('link', { name: 'Pyydä tarjous' })).toBeInViewport()
  })
})
