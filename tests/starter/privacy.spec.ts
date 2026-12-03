import { expect, test } from '@playwright/test'
import { build, fillValid, findFormRoute, pages, ready, url } from './helpers'

test.describe('demo mode and privacy', () => {
  test('no third-party requests, cookies or storage on any page (all integrations off by default)', async ({ page, baseURL }) => {
    const origin = new URL(baseURL!).origin
    const external: string[] = []
    page.on('request', (r) => {
      const u = new URL(r.url())
      if (['http:', 'https:'].includes(u.protocol) && u.origin !== origin) external.push(u.href)
    })
    for (const route of pages) {
      await page.goto(url(route.path))
      await ready(page)
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
      await page.waitForTimeout(150)
    }
    expect(external).toEqual([])
    expect(await page.context().cookies()).toEqual([])
    expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0)
    expect(await page.evaluate(() => typeof (window as unknown as { gtag?: unknown }).gtag)).toBe('undefined')
    expect(await page.evaluate(() => typeof (window as unknown as { dataLayer?: unknown }).dataLayer)).toBe('undefined')
  })

  test('reCAPTCHA is never loaded in demo mode, even while a form is being filled in', async ({ page, request }) => {
    test.skip(build.mode !== 'demo', 'demo builds only')
    const route = await findFormRoute(request)
    test.skip(!route, 'no page renders a form')
    const loaded: string[] = []
    page.on('request', (r) => {
      if (/recaptcha|gstatic|google\.com/.test(r.url())) loaded.push(r.url())
    })
    await page.goto(url(route!.path))
    await ready(page)
    await fillValid(page.locator('form[data-form]').first())
    await page.waitForTimeout(300)
    expect(loaded).toEqual([])
  })

  test('"Konseptidemo" appears in the footer only, and nothing sits above the header', async ({ page }) => {
    test.skip(build.mode !== 'demo', 'demo builds only')
    for (const route of pages) {
      await page.goto(url(route.path))
      await ready(page)
      await expect(page.locator('footer [data-demo-notice]'), route.path).toContainText('Konseptidemo')
      const outside = await page.evaluate(() => {
        const clone = document.body.cloneNode(true) as HTMLElement
        clone.querySelectorAll('footer').forEach((f) => f.remove())
        return clone.textContent ?? ''
      })
      expect(outside, route.path).not.toMatch(/konseptidemo/i)
      expect(await page.locator('[data-demo-notice]').count(), route.path).toBe(1)
      // No announcement bar above the header.
      expect(await page.evaluate(() => Math.round(document.querySelector('header')!.getBoundingClientRect().top)), route.path).toBe(0)
    }
  })
})
