/**
 * reCAPTCHA v3, loaded on demand – only in production builds with a configured site key, and only
 * when a visitor starts filling in a form. Uses the PUBLIC site key only.
 */
import type { LocaleCode } from '../i18n/locales'

interface Grecaptcha {
  ready(callback: () => void): void
  execute(siteKey: string, options: { action: string }): Promise<string>
}

declare global {
  interface Window {
    grecaptcha?: Grecaptcha
  }
}

let loading: Promise<Grecaptcha> | null = null

export function loadRecaptcha(siteKey: string, locale: LocaleCode): Promise<Grecaptcha> {
  if (!siteKey) return Promise.reject(new Error('missing-site-key'))
  if (loading) return loading
  loading = new Promise<Grecaptcha>((resolve, reject) => {
    if (window.grecaptcha) {
      window.grecaptcha.ready(() => resolve(window.grecaptcha as Grecaptcha))
      return
    }
    const script = document.createElement('script')
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}&hl=${locale}`
    script.async = true
    script.onload = () => {
      const g = window.grecaptcha
      if (g) g.ready(() => resolve(g))
      else reject(new Error('recaptcha-missing'))
    }
    script.onerror = () => reject(new Error('recaptcha-blocked'))
    document.head.appendChild(script)
  }).catch((error: unknown) => {
    loading = null
    throw error
  })
  return loading
}

/** A fresh token right before sending (tokens expire after two minutes). */
export async function getRecaptchaToken(siteKey: string, action: string, locale: LocaleCode): Promise<string> {
  const grecaptcha = await loadRecaptcha(siteKey, locale)
  return grecaptcha.execute(siteKey, { action })
}
