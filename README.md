# ~~Pima~~ Santan marketing website

*Renamed 4 December 2026 (KAN-285; register 33 D137): the product is **Santan**, not Pima. The old name is kept only where it is struck or quoted.*

Public marketing site for **Santan**, a project-controls platform from [**santan.ai**](https://santan.ai).

This repository is the company-domain website. It is not the product, not a folder of the product repository, and not served by the product’s Cloud Run service.

**Status:** first version is implemented (Astro + TypeScript). ~~The contact form is closed until an inbox exists (Q2).~~ *(28 December 2026, KAN-346: Drew, “use info@santan.ai”; document 58 Q21, contact by an email link at launch)* Contact is an email link to info@santan.ai; the form stays off. `/.well-known/security.txt` names the same address, and `npm test` fails from 30 days before it expires; CI also runs every Monday, so that is seen without a push. Its contact and expiry are kept in step with Santan’s own by hand. ~~Sign in stays hidden.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Sign in, the header's Demo button and the pricing card's form appear when `PUBLIC_SANTAN_APP_ORIGIN` is set.

**Stack (decided):** Astro and TypeScript.

**Sign in:** ~~hidden. The product is in Beta and has no live URL (Q1).~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* a quiet link to `{origin}/` in the header and footer, shown only when `PUBLIC_SANTAN_APP_ORIGIN` is set (Drew: “Pricing + Sign in + CTA”).

## What this site is

Gate 1, owned by marketing. A stranger should be able to:

- Learn what Santan is
- See that the first thing for sale is **Light Scheduler**
- ~~See that price and a trial are **by request**~~ *(4 December 2026, KAN-285: register 33 D191 row 19, Drew, 26 November 2026: “Self-serve from day one”)* Choose named seats on `/pricing`, see Chargebee's prices there when the product can be read, and go on to sign-up in Santan, which starts a 30-day **Demo** when the account subscribes
- See that this service is **not for CUI** and is **not FedRAMP authorized**
- Ask santan.ai for a ~~**demo**~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* **walkthrough** or a **quote**

~~They must not be able to create an account, pay, or read a contract counsel has not written.~~ *(4 December 2026, KAN-285: register 33 D191 row 20, Drew, 27 November 2026: “Separating account creation and subscription is the correct answer”)* This site itself never creates an account or takes payment: sign-up and subscribing happen in Santan (D191 row 20). No one can read a contract counsel has not written.

## Pages in scope

| Path | Page |
| --- | --- |
| `/` | Home |
| `/product` | Product (Light Scheduler now; later modules named as later) |
| ~~`/buying`~~ | ~~How buying works (modules and named seats; no prices)~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25: “Merge into /pricing”; `/buying` redirects to `/pricing`: a meta-refresh page in the static build, a 301 once the host is set up, KAN-183)* |
| `/pricing` | Pricing: the subscription card (seats, term, Chargebee's prices, the Demo, a GET to `{origin}/signup.html`), the invoice and purchase-order route, and how buying works |
| `/security` | Security, including the CUI statement |
| `/contact` | ~~Demo or quote request~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Walkthrough or quote request |

No other pages until santan.ai asks. See [docs/information-architecture.md](docs/information-architecture.md).

## Documentation

| Document | Purpose |
| --- | --- |
| [docs/requirements.md](docs/requirements.md) | Locked product and commercial facts. Source of truth for the site. |
| [docs/content.md](docs/content.md) | Voice, claims matrix, positioning drafts, page copy. |
| [docs/information-architecture.md](docs/information-architecture.md) | Routes, navigation, CTAs, form, SEO. |
| [docs/implementation-plan.md](docs/implementation-plan.md) | Stack, structure, phases, launch checklist. |
| [docs/open-questions.md](docs/open-questions.md) | Decisions santan.ai still owes. |
| [brand/README.md](brand/README.md) | Temporary santan.ai marks and color tokens (Q11). |

Where an older product document disagrees with register 33, the register governs. Where this marketing documentation disagrees with documents 01, 08, or 53 §3, this documentation governs for the site.

## What this repo will never do

- Serve the application or restyle it
- ~~Offer self-serve signup, a free trial, or checkout~~ *(4 December 2026, KAN-285: register 33 D191 row 19, Drew, 26 November 2026: “Self-serve from day one”)*
- ~~Publish a price, a “from $X”, or a tier name~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)*
- Create an account, take payment, open Chargebee's checkout, write a price into its source, or say “free trial”. Sign-up and subscribing happen in Santan; amounts are read at run time from the product
- Publish a “from $X” or a tier name
- Publish Terms, Privacy, or a master subscription agreement written here
- Claim FedRAMP ready, FedRAMP compliant, government cloud, or authorized
- Invent SOC 2, a penetration test, a VPAT, a support SLA, or customer logos

## Hostnames

| Host | Role |
| --- | --- |
| `santan.ai` | This marketing site (canonical) |
| Application host | ~~Product. **No live URL in Beta.** Sign in stays hidden. Do not guess `app.santan.ai`.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Set at build time by `PUBLIC_SANTAN_APP_ORIGIN` (see **Build settings**). The platform's domain is `santanpc.com` (register 33 D134); it is never written into this repository. |
| ~~`santanaipima.com`~~ | ~~Older user-alias domain. Do not choose it as the marketing host~~ *(4 December 2026, KAN-285: the platform's domain is `santanpc.com`, register 33 D134)* |

Do not pick a final application hostname in this repo.

## Brand

- Product: ~~**Pima** (not PIMA), typeset until a Pima mark exists~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* **Santan** (register 33 D137). Not typeset beside the santan.ai lockup (Drew: “Drop typeset name”); the copy still says Santan
- Company: **santan.ai**, using the temporary kit in [brand/](brand/README.md)
- Colors: Dark Blue `#0E2841`, White Smoke `#F5F5F5`. Navy mark fill in SVG is `#0F264F` — do not recolor it
- Marks: SVG first (icon, wordmark, lockup; navy and white). PNG is fallback. See [brand/](brand/README.md)
- Homepage headline is Option B (split): “Santan is for the unclassified schedule.” Other positioning drafts stay in [docs/content.md](docs/content.md)
- *(2 January 2027)* Until launch the homepage is a coming-soon page, with its own headline, no header or footer nav, and its own font and colors. Its text is `comingSoon` in `src/content/copy.ts`. To bring the full homepage back, restore `src/pages/index.astro` and `seo.home` from commit `384978b`

## Hosting and publishing

*Added 31 December 2026 (KAN-183).* [infra/](infra/README.md) is the hosting; `.github/workflows/publish.yml` publishes `main`, once it is switched on. **A new page needs a route in `infra/main.tf`** (`npm test` says so). `./tools/prove-site.sh` checks the live site.

## Build settings

*Added 4 December 2026 (KAN-285).*

| Variable | Value | Effect |
| --- | --- | --- |
| `PUBLIC_SANTAN_APP_ORIGIN` | The Santan application's origin, e.g. `https://app.example.invalid`: https to a DNS name (http://localhost only under `astro dev`), no path, query or fragment | Unset or empty: no Sign in, no header Demo button, and `/pricing` shows the card without amounts, “Sign-up is not open yet.” and the walkthrough and quote buttons. Set: Sign in to `{origin}/`, “Start your 30-day Demo” to `/pricing`, and the card's form to `{origin}/signup.html`; the card reads `{origin}/api/public/offer` and `{origin}/billing-offer.js` in the browser. **Invalid: the build fails** |

```sh
npm ci
npm run check
npm test                       # test/*.test.mjs: the card's model against the product's billing-offer.js (a pinned copy); security.txt
npm run build                  # origin unset
PUBLIC_SANTAN_APP_ORIGIN=https://app.example.invalid npm run build
```

CI builds it both ways and once with an invalid value, which must fail. `e2e/pricing.spec.mjs` is an optional browser check, not in CI; its header says how to run it. The content security policy, wherever the site is hosted, needs `script-src 'self' {origin}`, `connect-src 'self' {origin}` and `form-action 'self' {origin}` (the full policy and what `billing-offer.js` can do are in docs/implementation-plan.md).
