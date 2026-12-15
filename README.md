# QuickAppraiser — public website

The public website of QuickAppraiser, bilingual in Canadian English and Canadian
French. Its one job is to let an appraisal firm **request access** to the
platform. The platform itself lives at
<https://web-production-bbad4.up.railway.app>; the site only links to it and
sends the request form to it.

- Static HTML, CSS and a little JavaScript. No framework, no npm packages.
- Every page exists at `/en/…` and `/fr/…`; `/` sends visitors to the language
  of their browser (or the one they chose before).
- Light and dark mode follow the visitor's system setting.
- No trackers, no cookies, no third-party fonts. The only outside script is
  Cloudflare Turnstile, on the two pages that have the form.

| Page | English | French |
|---|---|---|
| Home | `/en/` | `/fr/` |
| Features | `/en/features/` | `/fr/fonctionnalites/` |
| Pricing | `/en/pricing/` | `/fr/tarifs/` |
| Request access | `/en/request-access/` | `/fr/demande-acces/` |
| FAQ | `/en/faq/` | `/fr/faq/` |
| Contact | `/en/contact/` | `/fr/contact/` |
| Privacy | `/en/privacy/` | `/fr/confidentialite/` |
| Terms | `/en/terms/` | `/fr/conditions/` |
| Not found | `/404.html` (both languages) | |

## Run it on your computer

You need [Node.js](https://nodejs.org) 18 or newer. Nothing to install.

```bash
node scripts/build.mjs     # builds the site into dist/
node scripts/check.mjs     # checks dist/ against the rules below
node scripts/serve.mjs     # preview at http://localhost:4321/…
```

`npm run dev` does the build and starts the preview in one step.

The preview server applies the same security headers as Cloudflare Pages
(from `dist/_headers`), so what works there works in production.

## Change the copy

All the text of the site, in both languages, is in two files:

- `src/i18n/en.json`: English
- `src/i18n/fr.json`: French

Edit the value, keep the key. Both files must have exactly the same keys and
the same number of items in each list (FAQ questions, features, steps): the
build stops and names the key if one is missing or empty. This prevents a
French page from showing a missing sentence.

A few strings contain a token in braces that the site fills in. Keep the token:

| Token | Where | Replaced by |
|---|---|---|
| `{terms}` `{privacy}` | `form.consent` | the links to the Terms and Privacy pages (their text is `form.termsLink` and `form.consentLink`) |
| `{email}` | `form.server.unavailable`, `form.noscript` | the contact email, as a link |
| `{count}` `{max}` | `form.charCount` | the message length counter |

Other things you may want to change:

- **Page addresses**: `slugs` in each file (`fonctionnalites`, `demande-acces`…).
- **Titles and descriptions for search engines**: `meta.pages`.
- **FAQ**: `faq.items`. **Features**: `features.groups`.
- **Pricing**: `pricing`. The figures are written as they are shown
  (`CAD 3,990`, `3 990 $`), once per plan and period.
- **Province names**: `form.provinces`. The codes (AB, BC…) are what the
  platform receives and must not change. The home page lists them too, under
  "Across Canada" (`home.canada`).
- **Pricing badge**: `pricing.badge` sits on the last plan (Team). "Best value
  from 4 people" holds while 4 people on Solo cost more than Team: check it
  when the prices change.
- **Legal pages**: `legal` holds the line under each title and the words
  around the document (contents, print, questions). The documents themselves
  are in `src/legal/` (see below).

After editing, run the build and check again.

The site is in English and French only: copy, comments, file names, alt text
and metadata.

### Pricing and the day payments open

The monthly / yearly switch on the Pricing page is two radio buttons and CSS,
with no JavaScript.

Three sentences exist once, under `pricing`, and are shown in more than one
place: `pricing.demo` (the Pricing page and the FAQ) and
`pricing.paymentsNotice` (next to the plans and in the FAQ answer "Can I pay
by card now?"). A FAQ item with `"ref"` instead of `"a"` takes its answer
from there.

On launch day, set `pricing.paymentsNotice` to `""` in both translation
files: the notice next to the plans and its FAQ question disappear. It is the
only key allowed to be empty. "(at launch)" in the Features copy
(`features.groups`, Billing, Card payments) is separate.

## Search engines

Every page has its own title and description (`meta.pages`), written with
the words firms search for ("appraisal software", "logiciel d’évaluation",
AIC0124, Canada), plus:

- canonical and `hreflang` links between English and French, Open Graph and
  `robots` meta tags;
- Schema.org data (JSON-LD) on every page: the organization, the site, the
  page and its breadcrumb; the software with its four prices in CAD on Home,
  Features and Pricing; the questions and answers on the FAQ;
- `sitemap.xml` with both languages and the date of the build,
  `robots.txt`, and `site.webmanifest` (name and icons for phones).

After publishing, add the site to Google Search Console and Bing Webmaster
Tools (verification with a DNS TXT record at Namecheap) and submit
`https://www.quickappraisercanada.com/sitemap.xml` in both.

## Movement

All in CSS, no library. Pages fade into each other (View Transitions), the
first screen comes in line by line, sections appear as the page scrolls, the
product illustration moves gently, FAQ answers open smoothly and the legal
pages show a reading bar. Browsers without these features show the page
still, and visitors who ask their system for less motion get no movement
at all (`prefers-reduced-motion`).

## Settings and keys

`site.config.json` holds everything that is not copy:

| Setting | Meaning |
|---|---|
| `siteUrl` | The site's address, without a trailing slash. Used for canonical links, hreflang, the sitemap and social cards. |
| `basePath` | The folder the site is served from: `/` on its own domain. |
| `appUrl` | The platform. "Sign in" goes to `appUrl` + `signInPath`, the form posts to `appUrl` + `intakePath`. |
| `contactEmail` | Shown on the Contact page and in error messages. |
| `turnstileSiteKey` | The Turnstile **site** key (public). |
| `termsVersion` | Sent with each request as `terms_version`: the version of the legal text on the site (`1.1`: Privacy Policy 1.1, Terms 1.0). |

The build also reads these environment variables, which win over the file.
This is the easiest way to set them on Cloudflare Pages:

| Variable | Example |
|---|---|
| `SITE_URL` | `https://www.quickappraiser.ca` |
| `BASE_PATH` | `/` |
| `TURNSTILE_SITE_KEY` | `0x4AAAAAAA…` |
| `APP_URL` | `https://app.quickappraiser.ca` (when the platform gets its own domain) |
| `REDIRECT_HOSTS` | `quickappraiser.pages.dev`: other host names of the site, sent with a 301 to the same page on `SITE_URL` (Cloudflare Pages only) |

The Content-Security-Policy is generated from `appUrl`, so a new platform
address is allowed automatically.

### Current values

`site.config.json` holds the values of the real site
(`https://www.quickappraisercanada.com`, `basePath` `/`, the real Turnstile
site key). There is no second public copy: the GitHub Pages preview was
switched off on 15 December 2026, so search engines see one site only. To try
something without publishing it, upload it to a preview branch of the same
Cloudflare project (`--branch revision-x` gives
`https://revision-x.quickappraiser.pages.dev`, which search engines are told
not to index; Turnstile does not work there).

Cloudflare's **test** Turnstile key `1x00000000000000000000AA` always passes
and shows a "for testing only" notice; the platform refuses its tokens. The
check only allows it on `localhost`.

The site itself is on Cloudflare Pages since 20 November 2026:

- Project `quickappraiser`, first address `https://quickappraiser.pages.dev`.
- Main address: `https://www.quickappraisercanada.com`, the only custom
  domain of the project. The domain's DNS is at Namecheap: a CNAME `www` to
  `quickappraiser.pages.dev`, and a URL redirect from the address without
  `www`. `quickappraiser.pages.dev` goes to the same page on the main
  address with a 301 (`REDIRECT_HOSTS`, see above).
- Turnstile widget "QuickAppraiser website", site key
  `0x4AAAAAAGKmTyskjkA4kMYR`, for `www.quickappraisercanada.com`. Its secret
  key is in the Cloudflare dashboard under **Turnstile**.
- It is uploaded from a computer, so a push to `main` does not publish it.
  To publish again, in PowerShell:

```powershell
$env:SITE_URL='https://www.quickappraisercanada.com'; $env:BASE_PATH='/'; $env:TURNSTILE_SITE_KEY='0x4AAAAAAGKmTyskjkA4kMYR'
$env:REDIRECT_HOSTS='quickappraiser.pages.dev'
node scripts/build.mjs; node scripts/check.mjs
npx wrangler pages deploy dist --project-name quickappraiser --branch main --no-bundle
```

`--no-bundle` uploads `dist/_worker.js` (the redirects) as it is.

## Cloudflare Turnstile

1. In the Cloudflare dashboard, open **Turnstile → Add widget**.
2. Name it "QuickAppraiser website", widget mode **Managed**.
3. Hostnames: the site's domain (for example `quickappraiser.ca` and
   `www.quickappraiser.ca`) and, while testing, the `*.pages.dev` address.
4. Copy the **site key** into `turnstileSiteKey` (or the `TURNSTILE_SITE_KEY`
   variable on Cloudflare Pages).
5. The **secret key** goes to the platform only, never into this repository or
   the site. Hand it over privately (a password manager share or a secrets
   tool), not by plain email or chat. The platform stores it on its side.

The widget loads the first time a visitor touches the form, in the page's
language and in light or dark to match the page. If someone presses "Send"
before the check has finished, the request waits for it and then goes out.

## Publish on Cloudflare Pages

1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**,
   and pick this repository.
2. Build settings:
   - Framework preset: **None**
   - Build command: `node scripts/build.mjs && node scripts/check.mjs`
   - Build output directory: `dist`
3. Environment variables (Production):
   - `SITE_URL` = the final address, for example `https://quickappraiser.pages.dev`
     or your own domain
   - `BASE_PATH` = `/`
   - `TURNSTILE_SITE_KEY` = the real site key
   - `NODE_VERSION` = `20`
4. Save and deploy. Every push to `main` deploys again.
5. Optional: **Custom domains → Set up a domain**.

`dist/_headers` is applied automatically by Cloudflare Pages: the
Content-Security-Policy (only the site itself, `challenges.cloudflare.com` for
Turnstile, and `connect-src` to the platform), `X-Content-Type-Options: nosniff`,
`Referrer-Policy: strict-origin-when-cross-origin`, a restrictive
`Permissions-Policy`, `X-Frame-Options: DENY` and long caching for the
fingerprinted files in `/assets/`.

To upload from your computer instead of connecting Git:

```bash
SITE_URL=https://quickappraiser.pages.dev BASE_PATH=/ TURNSTILE_SITE_KEY=0x… node scripts/build.mjs
npx wrangler pages deploy dist --project-name quickappraiser-site
```

On Windows, Git Bash rewrites `BASE_PATH=/` into the path of its own folder.
Put `MSYS_NO_PATHCONV=1` before the command, or use PowerShell
(`$env:BASE_PATH='/'`). The build stops if the value is not a folder of the
site, and the check stops if a site that is not the preview still has the
Turnstile test key.

### Register the site on the platform

The platform only accepts the form from addresses it knows (CORS). Until the
exact address is registered there, every request is refused and visitors see
"The form is not available right now". Register the **origin** — scheme and
host, no path, no trailing slash:

- Cloudflare Pages: `https://<project>.pages.dev`
- own domain: `https://www.quickappraiser.ca` (and the bare domain if it serves
  the site too)

## The request form

The form posts JSON with `fetch` to `appUrl` + `intakePath` with exactly these
fields: `firm_name`, `province`, `city`, `contact_first_name`,
`contact_last_name`, `contact_email`, `contact_phone`, `team_size` (a number),
`message`, `language` (`en`/`fr`, from the page), `consent` (`true`),
`terms_version`, `client_reference`, `turnstile_token` and the trap field
`website`.

- `client_reference` is a UUID made once when the page loads and reused on
  every retry, so a retry never creates a second application.
- The button is disabled while a request is on its way.
- Each answer of the platform (201/200, 400 `invalid` with field errors, 400
  `consent_required`, 403 `challenge_failed`, 403/404 `origin_not_allowed` /
  `unknown_source`, 429, 503 and network errors) shows its own message in the
  page's language. After a failure the Turnstile widget is reset and nothing
  the visitor typed is lost.
- The code is in `src/assets/js/form.js`; the messages are under `form` in the
  translation files.

## Images

- `src/assets/img/logo-on-light.webp` and `logo-on-dark.webp`: the logo, from
  the two PNG files of the brand.
- `src/static/og-en.png`, `og-fr.png`: social cards (1200 × 630).
- `src/static/favicon.ico`, `icon-192.png`, `icon-512.png`,
  `apple-touch-icon.png`: icons.

Replace a file with one of the same name and size, then build.

## Privacy and Terms

The Terms and the Privacy Policy are the platform's own text, published word
for word. Each is one HTML fragment per language in `src/legal/`:
`terms.en.html`, `terms.fr.html`, `privacy.en.html`, `privacy.fr.html`.

The page places the parts of a fragment without changing a word: the lines
before its `<nav>` (version, date) go under the title, the `<nav>` (the
contents) goes beside the text on wide screens, where it marks the section
being read, and the rest is the document.

To publish a new version, replace the file and build. Do not edit the wording
here: it has to match what the platform shows. If the version changes, change
`termsVersion` in `site.config.json` too. The fragments use the platform's
class names (`table-responsive`, `text-muted`…); they are styled under
`.legal` in `site.css`, and wide tables scroll sideways on a phone.

## What `check.mjs` verifies

On every page of `dist/`: `lang="en"`/`lang="fr"`, a title and description,
canonical and hreflang links, the language switch, Open Graph image, labels on
every field, alt text and size on every image, no inline scripts, styles or
event handlers (they would break the security policy), no broken internal
links, no payment card field, and none of the copy the brief rules out (the
`FORBIDDEN` list: "Buy" or "Subscribe" buttons, placeholder text, "made with" mentions, data-residency claims, certifications,
testimonials and the other words listed there).

## Files

```
site.config.json         settings and keys
src/i18n/en.json, fr.json all the copy
src/templates/           page templates (HTML in JavaScript template strings)
src/assets/css/site.css  the design system: colours, type, layout
src/assets/js/           site.js (menu, language), form.js (the form), lang-redirect.js (/)
src/assets/fonts/        Inter, served by the site (SIL Open Font License)
src/static/              copied as is to the root of the site
scripts/                 build, check and local preview
```
