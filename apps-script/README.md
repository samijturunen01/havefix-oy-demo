# Contact form backend – Google Apps Script

**Production only.** Demo builds never contact this backend (the demo transport sends nothing).
Set it up only after the customer has authorised the production website.

The site posts the form to a Google Apps Script web app. `Code.js` validates the message again,
verifies the reCAPTCHA v3 token with Google **server-side**, applies spam limits and emails the
message to the customer (Reply-To = the visitor).

| File | Purpose |
|---|---|
| `Code.js` | Shared Hades Design backend – identical for every site (unit tested: `Code.test.ts`) |
| `Site.js` | Site settings: form fields and limits, allowed hostnames, reCAPTCHA action |
| `appsscript.json` | Manifest: *Execute as: Me*, *Anyone* may call it, minimal OAuth scopes |
| `.claspignore` | Only the script files and the manifest are pushed with clasp |

**No secrets in this repository or in the website.** The reCAPTCHA *secret key* and the
*recipient address* live only in the Apps Script project's **Script properties**
(`RECAPTCHA_SECRET`, `TO_EMAIL`). Never commit `.clasprc.json` (clasp login tokens);
`npm run check:secrets` fails if one appears.

## 1. Match the fields

`Site.js → fields` must mirror the frontend form registered under `SITE.formId` in
`src/forms.ts` (same keys, required flags and length limits; `textarea` → `type: 'long'`,
`tel` → `type: 'phone'`, radio/select → `options`). `npm test` fails when they drift
(`site-sync.test.ts`). One Apps Script deployment serves one form.

## 2. Create the backend

1. **reCAPTCHA key** – <https://www.google.com/recaptcha/admin/create>: type **Score based (v3)**,
   domains = the customer's production domain (+ the GitHub Pages host and `localhost` while
   testing). Note the *site key* (public) and the *secret key* (secret).
2. **Apps Script project** – <https://script.google.com> → *New project*, preferably in the
   customer's or the agreed Google account. Create `Code.gs` and `Site.gs` with the contents of
   `Code.js` and `Site.js`. Enable *Project Settings → Show "appsscript.json"* and replace it
   with this folder's file. (Or push the folder with clasp.)
3. **Script properties** (*Project Settings → Script properties*): `RECAPTCHA_SECRET` = secret
   key, `TO_EMAIL` = the verified recipient address. Optional: `SHEET_ID` (message log in a
   Google Sheet – also add the `https://www.googleapis.com/auth/spreadsheets` scope) and
   `MIN_SCORE` (default 0.5).
4. Set `Site.js → allowedHostnames` to the same domains as the reCAPTCHA key.
5. **Deploy → New deployment → Web app**: *Execute as* **Me**, *Who has access* **Anyone**.
   Authorise, copy the web app URL.
6. Open the URL in a browser: it must answer `{"ok":true,"service":"… – contact form"}`.

After a code change, deploy a **new version of the same deployment** (Deploy → Manage
deployments → Edit → New version) so the URL stays the same.

## 3. Connect the website

The values are public, but they are production-only build variables (a demo ignores them):

| Variable | Value |
|---|---|
| `FORM_ENDPOINT` | the web app URL |
| `RECAPTCHA_SITE_KEY` | the reCAPTCHA v3 site key |

Set them as GitHub repository **variables** (Settings → Secrets and variables → Actions →
Variables) – the deploy workflow passes them to the build – or in a local `.env`.
`site.config.ts → forms.recaptchaAction` must equal `Site.js → recaptchaAction`.

Then send one real message from the production site (a genuine token needs a real browser)
and confirm it arrives. Production builds with a visible but unconnected form are blocked by
`npm run verify:deploy`.

## How the website talks to it

`POST` with `Content-Type: text/plain;charset=utf-8` and a JSON body is a CORS *simple request*:
the browser sends no preflight (which Apps Script cannot answer) and can read the JSON reply that
Apps Script returns through a redirect. `mode: "no-cors"` is never used. Apps Script always
answers HTTP 200, so the JSON decides: **only `{ "ok": true }` counts as delivered**; every other
reply (`validation`, `recaptcha`, `recaptcha-score`, `rate-limit`, `server`, `bad-request`), a
network error or a timeout shows an error with the alternative contact methods.

Payload: the form fields + `token` (reCAPTCHA), `website` (honeypot), `elapsed` (ms since the
form was shown), `page` (path) and `form` (form id).

## Spam protection

- reCAPTCHA v3, verified server-side (score ≥ 0.5, expected action, allowed hostname)
- hidden honeypot field – bots that fill it get a silent fake success
- minimum fill-in time 2.5 s
- one message per email address per 60 s, at most 40 messages per hour in total
- length/format validation of every field; HTML-escaped email body; spreadsheet formula guard

## Permissions and quotas

The script asks to *send email as you* (`script.send_mail`) and to *connect to an external
service* (`script.external_request`, for reCAPTCHA). A consumer Gmail account can send about
100 emails per day from Apps Script; reCAPTCHA allows 10 000 free assessments per month.
