/**
 * Site-specific settings for the contact form backend (Code.js).
 * Nothing secret here: RECAPTCHA_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * STARTER DEFAULT: mirrors the Hermes simple contact form (src/core/forms/presets.ts →
 * contactForm). The unit test apps-script/site-sync.test.ts fails if these fields drift from
 * the frontend form registered under `formId` in src/forms.ts.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'contact',
  name: 'Asiakkaan verkkosivut',
  senderName: 'Verkkosivujen yhteydenottolomake',
  subjectPrefix: 'Uusi yhteydenotto verkkosivuilta',
  /** Must match site.config.ts → forms.recaptchaAction. */
  recaptchaAction: 'contact',
  minScore: 0.5,
  /**
   * Hostnames a reCAPTCHA token may come from (subdomains included). Add the customer's
   * production domain and, while testing, the GitHub Pages host – keep the list identical to
   * the reCAPTCHA key's domains. An empty list would accept any hostname: never deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email. */
  accentColor: '#888888',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   */
  fields: [
    { key: 'name', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'email', label: 'Sähköposti', required: true, max: 120, type: 'email' },
    { key: 'phone', label: 'Puhelinnumero', max: 30, type: 'phone' },
    { key: 'message', label: 'Viesti', required: true, min: 10, max: 2000, type: 'long' },
  ],
}
