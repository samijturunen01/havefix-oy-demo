# PROJECT STATUS – Havefix Oy

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Havefix Oy (trading as Autofiksaamo Havefix), Wahlforssinkatu 1, 80100 Joensuu |
| Original website | None |
| Package | apollo |
| Languages | fi |
| Mode | demo (noindex) |
| Repository | <https://github.com/samijturunen01/havefix-oy-demo> |
| Live demo | <https://samijturunen01.github.io/havefix-oy-demo/> |
| Starter | Hades Design Technical Starter v1.2.0, initialised 2026-12-03 |

## Project-specific requirements and user instructions

- Build the Apollo package; the company has no website (Master Prompt §2, "Companies without an
  existing website").
- Always mine the Google Business Profile (photos, description, hours, reviews). Reviews may be
  used on the site, but **only positive, genuine reviews**, quoted verbatim. If a company had only
  negative reviews, none would be shown. (The user added these rules to Prompt.md §2/§6 on 3.12.2026.)
- The Facebook page is login-walled for plain fetching, but it can be read in the user's logged-in
  Chrome through Claude in Chrome (done 3.12.2026: contact info, price list, posts, 105 photos).
  The user approved all resulting changes to the demo.

## Conversion strategy

Primary goal: **quote request** (pre-filled from service pages and the situation chooser).
Secondary: phone call, directions, service pages. Details: `docs/CONVERSION_STRATEGY.md`.

## Creative direction – "Timanttikiilto" (diamond gloss)

- Built from the authentic logo: ink black `#0b0b0c`, logo orange `#FA8F50` (text on light grounds
  `#b4490f`), white; the logo's 45° diamond with a dotted inner line as the core motif.
- Type: Big Shoulders Display (heavy, condensed, uppercase headings, like "HAVEFIX") and
  Schibsted Grotesk (body). Self-hosted.
- **Signature intro** (pure CSS, `html.intro`): the diamond (solid and dotted lines) draws itself
  clockwise around the real Havefix yard photo via an animated conic mask (`@property --hf-sweep`).
  The photo then opens from the centre, de-saturated to full colour, and a gloss streak sweeps
  the photo and the header wordmark. It plays on every fresh home load, never on internal
  navigation, never with reduced motion, and never hides the H1 or CTAs.
- Signature interaction: the **situation chooser** ("Valitse tilanteesi") on the home page.

## Current phase

Phase 13–14 – deployment and handover.

## Completed

- Research (`docs/CONTENT_SOURCES.md`), brand assets (logo trace, favicon, OG image), image
  pipeline (2 Google + 13 Facebook authentic photos, 3 stock).
- Facebook update (3.12.2026): published price list (Palvelut → `#hinnasto`, "Hinnat alkaen" on
  service pages, FAQ), work gallery on the home page, authentic photos on five service pages,
  window tinting and protective films added to the wrap page ("Teippaukset ja tummennukset"),
  verified boat services (washes, waxing, canopy), gift cards and the opening on the company page,
  WhatsApp/Facebook/Instagram links, confirmed e-mail, Instagram in `sameAs`.
- Pages: home, `/palvelut`, six service pages, `/yritys`, `/usein-kysyttya`, `/yhteystiedot`
  (quote form with `?palvelu=&ajoneuvo=` pre-fill, click-to-load map, Maps links), privacy notice
  (`/tietosuojaseloste`, linked from every footer), 404.
- Starter 2.0 changes ported (2026-12-03): invisible Cloudflare Turnstile instead of reCAPTCHA v3,
  the generated privacy notice (`src/core/privacy`), `npm run turnstile` (Cloudflare API).
- Speed test (starter 2.1 `npm run speedtest`): Lighthouse on the live demo, results in
  `docs/SPEED_TEST.md`, baseline in `docs/CONVERSION_MEASUREMENT.md`, quoted in the customer report.
- Layout: sticky header, mobile menu, footer with the demo notice, mobile action bar, scroll
  reveals.
- Customer tests in `tests/site/havefix.spec.ts`; all docs written.

## Remaining

- Customer confirmation items (see "Known issues").
- Production steps if the site is bought: domain, Turnstile widget (`npm run turnstile -- create`)
  + Apps Script, Havefix's retention decision for the privacy notice (`privacy.retention`) and its
  approval of the notice text, analytics with consent, `mode: 'production'`.

## Design decisions

- Header shows the wordmark without the diamond (it reads better at 44 px); the footer and 404
  page use the full lockup.
- Prices: Havefix's own Facebook price list (7.3.2025) is shown as starting prices with the date
  and VAT note; the exact price still comes by quote ("Näin hinta tarkentuu"). The unfinished
  SumUp shop is not linked, and its differing polishing price is listed for confirmation.
- No people are named (directory data conflicts; Facebook posts are signed by first names only).
- Authentic photos wherever one exists; captions name the type of work only. Number plates and the
  boat's registration code are blurred in the source files. Three stock photos remain (stone
  chips, motorcycle, water beading); the footer states that some photos are illustrative.
- Rally reports on the Facebook page are not used (sponsorship or hobby is not stated).
- The wrap form option keeps its value `mainosteippaus` (Apps Script mirror) but is labelled
  "Mainosteippaus, suojakalvo tai tummennus".
- The quote form remounts with `initialValues` after hydration when the URL has a known
  `palvelu`/`ajoneuvo`; unknown values are ignored.
- `.display` line-height is 1.0, so Finnish Ä/Ö dots never touch the line above.
- The Diamond component uses screen-pixel dot spacing (`dotGap`). `pathLength` does not work with
  `vector-effect: non-scaling-stroke` in Chrome.
- Scroll reveals hide only blocks that start below the fold, and unveil them with a clip-path wipe
  and a rise, never with opacity. axe scrolls elements into view while checking, and a fade would
  then read as low contrast (this made CI flaky once).

## Known issues / to confirm

- The price list is from 7.3.2025; confirm it is current (the SumUp shop says myllytys 70 €).
- The boat length limit (< 6 m) and boat winter storage come from Facebook search snippets only;
  boat washing, waxing and canopy treatment are verified.
- Logo traced from a 960 px image; ask for the vector original.
- Kiveniskut still uses a stock photo that shows polishing; replace it first
  (`docs/IMAGE_REPLACEMENT_LIST.md`). Facebook photos are at most about 2048 px; ask for originals.
- Refresh the Google rating and reviews before production (checked 3.12.2026).

## Asset permissions

Company logo and the company's own Google Business Profile and Facebook photos are covered by the
user's authorisation for the demo. Stock: Pexels licence. The reviewer's photo is excluded. See
`docs/ASSET_PROVENANCE.md`.

## Testing status

`npm run validate` is green (3.12.2026, after the Facebook update): lint, typecheck, 82 unit
tests, build (11 routes + 404), dist check, secret scan, and 147 Playwright tests (1 skipped) – axe WCAG 2.2 AA on every page, 360/390/768/
1024/1440 overflow, routing, forms, privacy, SEO, intro, production preview and the customer tests.
Visual QA was done at 360/390/1440 with `scripts/qa-screenshots.mjs`.

## Deployment status

See the table at the top. `DEPLOY_ENABLED=true` is set on `samijturunen01/havefix-oy-demo` only.

## Next recommended action

Present the demo to Havefix. Collect the confirmation items and photos listed above.
