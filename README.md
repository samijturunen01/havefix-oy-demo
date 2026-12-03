# Havefix Oy

Hades Design **Apollo** concept demo for Havefix Oy (Autofiksaamo Havefix, Wahlforssinkatu 1,
Joensuu), built on the Hades Design Technical Starter v1.2.0.

- Live demo (noindex): <https://samijturunen01.github.io/havefix-oy-demo/>
- Status, decisions and next steps: `docs/PROJECT_STATUS.md`
- Research and sources: `docs/CONTENT_SOURCES.md`; customer report: `docs/REDESIGN_IMPROVEMENTS.md`
- Strategy and measurement: `docs/CONVERSION_STRATEGY.md`, `docs/CONVERSION_MEASUREMENT.md`
- Images: `docs/ASSET_PROVENANCE.md`, `docs/IMAGE_REPLACEMENT_LIST.md`

Code map: `src/routes.ts` (all URLs), `src/data/*` (company facts, services, FAQ, situations),
`src/layout/Layout.tsx`, `src/pages/*`, `src/components/*`, `src/forms.ts` (quote form spec,
mirrored in `apps-script/Site.js`). Technical reference: `docs/TECHNICAL_ARCHITECTURE.md` and
`docs/DEPLOYMENT.md`.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Type check + production build + prerendering |
| `npm run preview` | Serve the build like GitHub Pages |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | Browser tests (Playwright, after `npm run build`) |
| `npm run check` / `npm run check:secrets` | Static checks of the build / secret scan |
| `npm run verify:deploy` | Deployment gate (also run by the deploy workflow) |
| `npm run validate` | Everything above in order |
| `node scripts/fetch-stock.mjs && npm run images` | Re-download stock originals and rebuild the images |
| `node scripts/qa-screenshots.mjs <dir>` | Full-page screenshots for visual QA (serve `dist` on port 4400 first) |
