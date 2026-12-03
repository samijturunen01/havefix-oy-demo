# Conversion measurement – Havefix Oy (for production)

**Demo status:** no analytics, pixels, cookies or storage. `site.config.ts →
integrations.analytics.selected` is `false`. The `track()` calls in the code do nothing until an
approved provider is configured for production and the visitor consents
(`src/core/analytics`).

## Primary conversion metric

**Qualified quote requests per month**: quote form submissions (`form_submit_success`) that
Havefix confirms are real, relevant enquiries. Phone calls cannot be counted from the website;
`phone_click` only measures intent.

## Secondary engagement metrics

- Phone link clicks (`phone_click`) by location (header, hero, mobile bar, contact page).
- Quote form starts (`form_start`) and the start → submit ratio.
- Service interest (`service_interest`): service index, services page and situation chooser
  clicks.
- Directions and map use (`directions_click`, `map_load`).
- E-mail clicks (`email_click`).

## Event definitions (already wired in the code)

| Event | Fired when | Parameters (no personal data) |
|---|---|---|
| `cta_click` | A "Pyydä tarjous" CTA is clicked | `location` (e.g. `hero`, `mobile_bar`, `service_kiillotus_header`), `label` |
| `phone_click` | A tel: link is clicked | `location` |
| `email_click` | A mailto: link is clicked | `location` |
| `form_start` | First input in the quote form | `form: tarjous` |
| `form_validation_error` | Submit with errors | `form`, `fields` (count) |
| `form_submit_success` | The backend accepted the request | `form` |
| `service_interest` | A service is opened from a list, or a situation is chosen | `service` or `situation`, `location` |
| `directions_click` | "Katso reittiohjeet" / "Avaa Google Mapsissa" | `location`, `label` |
| `map_load` | The visitor loads the embedded map | – |
| `page_view` | Route change (consented production only) | – |

A form start or a click is a **micro-conversion**, never a sale. Keep separate:
micro-conversions → qualified enquiries (confirmed by Havefix) → booked jobs → completed jobs
and revenue (Havefix's own records).

## Implementation requirements

1. Choose the tool: GA4 (prepared in `src/core/analytics/ga4.ts`) or a privacy-friendly
   alternative such as Plausible or Matomo without cookies.
2. Set `integrations.analytics.selected: true` and supply the measurement ID as a build secret.
3. Add a consent banner before activating any cookies; the privacy notice
   (`/tietosuojaseloste`) then lists the analytics automatically.
4. Connect the form to Google Apps Script (`apps-script/`) and Cloudflare Turnstile, so that
   `form_submit_success` reflects real deliveries.
5. Agree with Havefix on a simple monthly log of enquiries → jobs to measure lead quality.

## Baseline

There is no previous website, so there is no web baseline. Useful pre-launch baselines: Google
Business Profile insights (calls, direction requests, profile views) for the 3 months before
launch, and the number of quote enquiries Havefix currently receives by phone each month.

Speed (lab, not real users): `npm run speedtest` (Lighthouse 13.7.0, mobile preset: simulated
slow 4G, 4× CPU slowdown) on the live demo, 3.12.2026, median of three runs per page after a
warm-up run. Full output: `docs/SPEED_TEST.md`.

| Page | Performance | LCP | FCP | TBT | CLS | Weight | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 99 (98–100) | 0.91 s | 0.91 s | 137 ms | 0.000 | 493 KB | 100 | 100 | 63 (noindex) |
| `/palvelut` | 100 (99–100) | 0.90 s | 0.90 s | 44 ms | 0.000 | 492 KB | 100 | 100 | 63 (noindex) |
| `/palvelut/kiillotus-ja-vahaus` | 100 (98–100) | 1.75 s | 0.92 s | 63 ms | 0.000 | 324 KB | 100 | 100 | 63 (noindex) |
| `/yritys` | 99 (99–100) | 0.91 s | 0.91 s | 99 ms | 0.000 | 373 KB | 100 | 100 | 63 (noindex) |
| `/usein-kysyttya` | 99 (99–100) | 1.53 s | 1.53 s | 76 ms | 0.000 | 251 KB | 100 | 100 | 63 (noindex) |
| `/yhteystiedot` | 100 (99–100) | 0.91 s | 0.91 s | 56 ms | 0.000 | 250 KB | 100 | 100 | 63 (noindex) |

All pages meet the Prompt.md targets. SEO scores 63 only because the demo is `noindex` on purpose.
Field data (Core Web Vitals of real visitors) exists only after the production launch.

## Future optimisation opportunities

- Hero headline and CTA wording ("Pyydä tarjous" vs. "Kysy hinta").
- Form length: test making "Merkki ja malli" more prominent versus hiding it.
- Order of the services on the home page, based on `service_interest`.
- Situation chooser wording and order, based on which situations lead to submissions.
- Mobile bar: the share of calls vs. quote requests.
