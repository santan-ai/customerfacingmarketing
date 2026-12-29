# Information architecture

*Renamed 4 December 2026 (KAN-285; register 33 D137): the product is **Santan**, not Pima. The old name is kept only where it is struck or quoted.*

Five public pages. No more until santan.ai asks.

## Site map

```text
santan.ai
├── /                  Home
├── /product           Product — Light Scheduler now; later modules named as later
├── /pricing           Pricing — subscription card, invoice route, how buying works (KAN-285)
│                      (was: Redirect 301 → /buying)
├── /buying            Redirect → /pricing (merged 4 December 2026, D191 row 25;
│                      meta-refresh in the static build, 301 at the host, KAN-183)
│                      (was: How buying works — Gate 1 “pricing” page, no prices)
├── /security          Security + mandatory CUI statement
├── /contact           Walkthrough / quote request (was: Demo / quote request)
│   └── /thanks        Confirmation (CUI restated; noindex)
└── 404                Not found → home + contact
```

`/signin`, `/login`, `/app`: **do not redirect** ~~while Q1 is “no live URL.” 404 is correct. Add a 302 to the application host only when a production URL is confirmed.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* 404 is correct; Sign in is a link to `{origin}/` when `PUBLIC_SANTAN_APP_ORIGIN` is set.

Footer may add Terms and Privacy as **external** links to the product’s public pages once those URLs exist. They are not routes in this site.

## Navigation

### Header (all pages)

Left: santan.ai navy lockup (`brand/santan-ai-logo-navy.svg`) → `/`~~, with **Pima** typeset as the product name. There is no Pima logo yet.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* , nothing beside it (Drew: “Drop typeset name”). See [brand/README.md](../brand/README.md).  
Right, in order:

1. Product
2. ~~Buying~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Pricing
3. Security
4. Contact (text or quiet button)
5. Sign in — a quiet text link to `{origin}/`, only when `PUBLIC_SANTAN_APP_ORIGIN` is set
6. **Start your 30-day Demo** — a button to `/pricing`, so the visitor picks seats first; only when the origin is set. Static, so 30-day; the pricing card's own button reads the length from Chargebee

~~**Sign in is omitted** (Q1, 16 October 2026). Do not add it until a live application URL exists.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25: “Pricing + Sign in + CTA”)*

Mobile: same items in a simple disclosure. Do not invent extra items (“Resources”, “Customers”, “Blog”).

### CUI chrome

Do not put a short CUI banner in the header or footer. Do not print “This service is not for CUI and is not FedRAMP authorized.” Full canonical text is on ~~`/product`, `/security`, and `/contact/thanks`~~ *(28 December 2026, KAN-346: contact is an email link at launch, document 58 Q21)* `/product`, `/pricing`, `/security`, `/contact` (while the form is off), and `/contact/thanks`. The Security nav item and `/security` are how other pages reach the boundary.

### Footer

- santan.ai lockup (navy on White Smoke, white if the footer is Dark Blue)
- Product, ~~Buying~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Pricing, Security, Contact
- ~~No Sign in (Q1)~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Sign in, when the origin is set
- Terms, Privacy (if Q8 / Q9)
- Email ~~(if Q3)~~ *(28 December 2026, KAN-346: Drew, “use info@santan.ai”; document 58 Q21, contact by an email link at launch)*: info@santan.ai
- © santan.ai

## Page intents and primary actions

| Page | Visitor should leave knowing | Primary action |
| --- | --- | --- |
| Home | What Santan is for (unclassified schedule); first sale is Light Scheduler; not for CUI; ~~price/trial by request~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* seats and the Demo on `/pricing` | Request a ~~demo~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* walkthrough |
| Product | What Light Scheduler does; what is included; what is later | Request a ~~demo~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* walkthrough |
| ~~Buying~~ | ~~Named seats, quote from santan.ai, no public price list, no checkout~~ | ~~Request a quote~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* |
| Pricing | Named seats and a term, Chargebee's prices, the Demo, that sign-up and payment happen in Santan; invoice accounts by quote | Start your N-day Demo (to `{origin}/signup.html`); Request a quote |
| Security | Not authorized, not for CUI; isolation facts first after CUI; no fake certs | Contact santan.ai |
| Contact | How to ask; ~~acknowledgement of CUI~~ *(28 December 2026, KAN-346: contact is an email link at launch, document 58 Q21)* the full CUI notice | ~~Submit form~~ Email info@santan.ai |
| Thanks | Request received; CUI again; no account was created; santan.ai will reply | Done |

## Conversion

~~One conversion: **talk to santan.ai**.~~ *(4 December 2026, KAN-285: register 33 D191 row 19, Drew, 26 November 2026: “Self-serve from day one”)* Two conversions: **talk to santan.ai**, and **sign up in Santan**.

```text
any page  →  /contact?intent=walkthrough|quote|both  →  an email to info@santan.ai
(when the form is open: → POST → /contact/thanks; was the only route until 28 December 2026, KAN-346)
existing customer  →  Sign in → {origin}/ (when PUBLIC_SANTAN_APP_ORIGIN is set)
                       (was: not offered on this site until Q1 has a live URL)
header button  →  /pricing  →  card (seats, viewers, term)  →  GET {origin}/signup.html  →  account made  →  Seats tab  →  Subscribe (Chargebee)
```

~~There is no second funnel (trial, signup, pay).~~ *(4 December 2026, KAN-285: register 33 D191 row 20, Drew, 27 November 2026: “Separating account creation and subscription is the correct answer”)* The second funnel ends on this site at the GET to `{origin}/signup.html`; sign-up, the Demo and payment are Santan's and Chargebee's. Do not add calendar widgets, chat, or “book a time” unless santan.ai asks.

Query `intent` prefills the form radio, when the form is open; while it is off, `intent` changes nothing *(28 December 2026, KAN-346: contact is an email link at launch, document 58 Q21)*. Direct `/contact` defaults to **Both** or unselected-required, implementer’s choice; recommended default ~~**Demo**~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* **Walkthrough** (`?intent=demo` still selects it).

## Redirects and aliases

| From | To | Reason |
| --- | --- | --- |
| ~~`/pricing`~~ | ~~`/buying`~~ | ~~Buyers look for “pricing”; the page has no prices~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* |
| `/buying` | `/pricing` | The page merged into `/pricing` (Drew: “Merge into /pricing”) |
| `/demo` | ~~`/contact?intent=demo`~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* `/contact?intent=walkthrough` | Common guess |
| `/quote` | `/contact?intent=quote` | Common guess |
| `/signin`, `/login`, `/app` | 404 | ~~Q1: no live URL.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Sign in is a header link when the origin is set. Do not guess a host |
| `/www` host | apex `santan.ai` | Q4 default |

Do not create `/blog`, `/careers`, `/customers`, `/legal`, `/terms`, `/privacy`, `/trial`, `/signup`. If someone guesses them, 404 is correct (except Terms/Privacy **external** when they exist).

## SEO and robots

- Index: `/`, `/product`, ~~`/buying`~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* `/pricing`, `/security`, `/contact`
- `noindex`: `/contact/thanks`
- Canonical host: `https://santan.ai` (Q4)
- `sitemap.xml` of the five indexable URLs
- `robots.txt` allow all except thanks if you prefer; thanks with `noindex` is enough
- Open Graph on each indexable page from [content.md](content.md) titles/descriptions
- ~~Do not publish a marketing `security.txt` pretending to be the product’s (S4 is a product task)~~ *(28 December 2026, KAN-347: superseded by document 58 Q22, answered 28 October 2026)* `/.well-known/security.txt` is served for this origin, with the product’s contact

## Accessibility and reading order

- One `h1` per page
- Form labels are visible, not placeholder-only
- CUI checkbox is a real label, keyboard reachable, not pre-checked
- ~~No Sign in control until Q1 is reopened with a live URL~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Sign in only when the origin is set
- The pricing card: a table with a hidden caption and `scope=col` headers; labelled number inputs with min and max, marked `aria-invalid` when out of range, with the reason in text; the term as a fieldset with the legend “Billed”; a `role=status` line, debounced, that reads the choice and total; it works as a plain GET form without JavaScript
- Target sizes and contrast suitable for a professional site; no animation that hides the canonical CUI notice

## What a stranger must see without hunting

Gate 1 “done when” mapped to IA:

| Criterion | Where it is unavoidable |
| --- | --- |
| What Santan is | Home hero (unclassified schedule) |
| First thing for sale is Light Scheduler | Home lede + Product `h1` |
| ~~Price and trial by request~~ Seats, prices and the Demo | ~~Home + Buying + Contact (no other path)~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Home + Pricing |
| Not for CUI; not FedRAMP authorized | Full canonical text on product, ~~security, thanks~~ *(28 December 2026, KAN-346: contact is an email link at launch, document 58 Q21)* pricing, security, contact, thanks; Security nav from every page |
| Ask for ~~demo~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* walkthrough or quote | Header Contact + page CTAs + `/contact` |
| ~~Cannot create an account~~ Cannot create an account on this site | ~~No signup route; Sign in omitted~~ *(4 December 2026, KAN-285: register 33 D191 row 19, Drew, 26 November 2026: “Self-serve from day one”)* No signup route here; sign-up is Santan's `{origin}/signup.html` |
| ~~Cannot pay~~ Cannot pay on this site | ~~No checkout route~~ *(4 December 2026, KAN-285: register 33 D191 row 20, Drew, 27 November 2026: “Separating account creation and subscription is the correct answer”)* No checkout route; payment is Chargebee's, inside Santan |
| Cannot read an unwritten contract | No Terms/Privacy pages in this repo |

## Content types we will not add

No CMS, blog engine, or case-study type. Copy lives in the site as reviewed text (implementation may use Markdown files in-repo). Changing a claim should be a pull request against [content.md](content.md) and the page, not an unreviewed CMS field.
