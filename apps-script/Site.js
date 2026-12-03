/**
 * Site-specific settings for the contact form backend (Code.js) – Havefix quote request.
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * Mirrors the frontend form registered under `formId` in src/forms.ts. The unit test
 * apps-script/site-sync.test.ts fails if these fields drift from it.
 * NOT ACTIVE in the concept demo – prepared for production only.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'tarjous',
  name: 'Autofiksaamo Havefix',
  senderName: 'Havefix – tarjouspyyntölomake',
  subjectPrefix: 'Uusi tarjouspyyntö verkkosivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'tarjous',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Add the production domain
   * when it is known – keep the list identical to the Turnstile widget's domains
   * (`npm run turnstile -- show` compares them).
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email (brand orange). */
  accentColor: '#e8590c',
  fields: [
    {
      key: 'palvelu',
      label: 'Palvelu',
      required: true,
      max: 200,
      options: {
        kiillotus: 'Kiillotus tai kovavahaus',
        pinnoite: 'Pinnoite',
        'pesu-ja-sisapuhdistus': 'Pesu ja sisäpuhdistus',
        otsonointi: 'Otsonointi (hajunpoisto)',
        kiveniskut: 'Kiveniskujen korjaus',
        mainosteippaus: 'Mainosteippaus, suojakalvo tai tummennus',
        muu: 'Muu tai en ole varma',
      },
    },
    {
      key: 'ajoneuvo',
      label: 'Fiksattava',
      required: true,
      max: 200,
      options: {
        henkiloauto: 'Henkilöauto',
        pakettiauto: 'Pakettiauto tai muu iso auto',
        moottoripyora: 'Moottoripyörä',
        kypara: 'Kypärä',
        vene: 'Vene (alle 6 m)',
        muu: 'Muu',
      },
    },
    { key: 'malli', label: 'Merkki ja malli', max: 80 },
    { key: 'yritys', label: 'Yrityksen nimi', max: 100 },
    { key: 'lisatiedot', label: 'Lisätiedot', max: 2000, type: 'long' },
    { key: 'ajankohta', label: 'Toivottu ajankohta', max: 120 },
    { key: 'nimi', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'puhelin', label: 'Puhelinnumero', required: true, max: 30, type: 'phone' },
    { key: 'email', label: 'Sähköposti', max: 120, type: 'email' },
  ],
}
