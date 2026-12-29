# Open questions for santan.ai

*Renamed 4 December 2026 (KAN-285; register 33 D137): the product is **Santan**, not Pima. The old name is kept only where it is struck or quoted.*

Items this site cannot honestly invent. Split into **launch blockers** and **can ship with a placeholder**.

Owner on every row is santan.ai unless noted. Update this file when a decision lands, then update [requirements.md](requirements.md) and [content.md](content.md).

## Launch blockers still open

*(28 December 2026, KAN-346: contact is an email link at launch, document 58 Q21)* **Only Q4 is still open.** Q2 no longer blocks the launch, and Q3 is resolved.

| ID | Question | Why it matters | Placeholder if unanswered |
| --- | --- | --- | --- |
| Q2 | Which inbox receives demo and quote requests? | Form delivery. C5 support address does not exist yet | ~~Block form go-live; page can still explain “email us” only if Q3 is answered~~ *(28 December 2026, KAN-346: Drew, “use info@santan.ai”; document 58 Q21, contact by an email link at launch)* **Not a launch blocker:** the form stays off at launch, and requests come by email |
| Q3 | What public email, if any, is printed on the site? | Contact path without inventing a support SLA | ~~Omit a printed address; form-only~~ *(28 December 2026, KAN-346: Drew, “use info@santan.ai”; document 58 Q21, contact by an email link at launch)* **Resolved:** info@santan.ai |
| Q4 | Confirm `santan.ai` apex as canonical marketing host, and `www` behavior | DNS, canonical tags, certificates | Assume apex canonical, `www` → apex, until told otherwise |

## Should answer before quoting on the page

Not structural, but copy is wrong if we guess.

| ID | Question | Why it matters | Placeholder |
| --- | --- | --- | --- |
| Q7 | Re-confirm Google Identity Platform is still listed in FedRAMP High scope on the **live** Google compliance page, and the date of that check | Security page may say Identity Platform was FedRAMP High when checked; must not transfer that onto Santan | Omit the Identity Platform authorization sentence until dated |
| Q8 | Product public **Terms** URL | Footer | Omit the link |
| Q9 | Product public **Privacy** URL | Footer | Omit the link |
| Q10 | May v1 publish the account-lifecycle states (Active / Dormant / Dark / Archived)? Counsel has not written L1 | Reads like contract terms | **Omit from v1** (recommended) |
| Q12 | Dedicated Open Graph / social image (favicon can use the Q11 icon for now) | Link previews | Navy lockup on White Smoke; icon as favicon. See [brand/README.md](../brand/README.md) |
| Q13 | Analytics: none, Plausible, GA4, or other? | Marketing-only; never the product | **None at launch** |
| Q14 | Form spam protection: Cloudflare Turnstile, reCAPTCHA, or honeypot only? | Contact form | Honeypot + server-side rate limit until chosen |
| Q15 | Hosting preference: Firebase Hosting, Cloud Storage + CDN, Cloud Run, Cloudflare Pages, other? | Ops next to GCP vs specialist static host | See recommendation in [implementation-plan.md](implementation-plan.md) |

Type (font family) was not in the Q11 drop. Until supplied, self-host a grotesque sans. Do not treat a runtime Google Fonts fetch as required.

## Nice to have; do not block Gate 1

| ID | Question | Note |
| --- | --- | --- |
| Q16 | Founder price list (document 54, F1) | ~~Until it exists, the buying page has **no numbers**~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* **Resolved:** prices are Chargebee's, read in the browser on `/pricing`; none is written here |
| Q17 | What a trial is (register 33, E6) | ~~Until decided, do not offer one. Demo/quote request is the path~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* **Resolved:** a new account starts a Demo when it subscribes; its length is Chargebee's (Drew: “Use Chargebee's length”), 30-day where it cannot be read (KAN-76). Never “free trial” |
| Q18 | Demo account / public demo login (C2) | Do not add a demo login |
| Q19 | Support hours and response times (C5) | Do not invent. Form + email only |
| Q20 | Competitive one-pager vs Primavera / MS Project / ProPricer (C7, Gate 3) | Out of scope for this site |
| Q21 | CRM or marketing automation | Do not add unless asked. Form → inbox is enough |
| Q22 | Chatbot | Do not add unless asked |
| Q23 | Payment provider | ~~Do not add. There is no checkout~~ *(4 December 2026, KAN-285)* **Resolved:** Chargebee, Stripe the gateway (register 33 D191, D192), inside Santan. Not on this site |
| Q24 | Trademark claim on “Santan” (L9) | Do not claim ® or ™ |
| Q25 | Whether nav should say **Buying** or **Pricing** | ~~Recommendation: label **Buying**, path `/buying`, redirect `/pricing` → `/buying`~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* **Resolved:** **Pricing**, `/pricing`; `/buying` redirects to `/pricing` (a meta-refresh page in the static build, a 301 once the host is set up, KAN-183) (Drew: “Merge into /pricing”) |

## Decisions already made (do not reopen in copy)

Recorded so a later draft does not “clarify” them back into old documents.

- ~~Product name is Pima, not PIMA~~ *(4 December 2026, KAN-285)* Product name is Santan (register 33 D137)
- Company is santan.ai
- Tiers are abolished
- ~~No public prices on this site~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Prices are shown only as Chargebee gives them, on `/pricing`; none is written into this site
- Light Scheduler is the only Project Module in the first release
- Project Registry is an Enterprise Module (D88, D92), not a sold Project Module
- Functions are never sold
- Enterprise Modules are not on the order form
- Assistant proposes; the person keeps or discards; product works with AI off
- Commercial Santan is not for CUI and is not FedRAMP authorized
- ~~No self-serve signup, no free trial button, no checkout~~ *(4 December 2026, KAN-285: register 33 D191 row 19, Drew, 26 November 2026: “Self-serve from day one”; 4 December 2026, KAN-285: register 33 D191 row 20, Drew, 27 November 2026: “Separating account creation and subscription is the correct answer”)* Self-serve sign-up in Santan from day one; subscribing is a separate step on the Seats tab. No “free trial” wording and no checkout on this site
- Beta testers are not public references
- This site is not the product and is not bound by the product’s “no third-party fetches / no web fonts” rule
- Framework is **Astro** and **TypeScript** (confirmed 16 October 2026). Do not substitute another framework
- ~~**Q1 (16 October 2026):** The product is in Beta and has **no live URL**. **Sign in stays hidden.** Do not link `app.santan.ai` or any guessed host. Revisit when a production application URL exists.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25: “Pricing + Sign in + CTA”)* **Q1 (4 December 2026):** Sign in links to `{origin}/` and the header's “Start your 30-day Demo” button to `/pricing`, both only when `PUBLIC_SANTAN_APP_ORIGIN` is set. Never a guessed host.
- **D191 row 25 (3–4 December 2026, Drew):** “Merge into /pricing”; “Pricing + Sign in + CTA”; “Drop typeset name”; “Request a walkthrough” (so “Demo” only means the 30-day Demo); “Use Chargebee's length”; defaults “1 seat, Monthly”.
- **Q5 (16 October 2026):** Confirmation and contact copy name **santan.ai**, not a person. “santan.ai will reply.”
- **Q6 (16 October 2026):** Use **Option A** as the homepage headline so implementation can start. Options B–F stay documented in [content.md](content.md). Option A is a **placeholder**, not a decided campaign slogan. Expect it to change; swapping the hero sentence must not require an IA change.
- **Q6 (21 October 2026):** Homepage uses **Option B**, split. Title: “Santan is for the unclassified schedule.” Lede: platform, Light Scheduler first for sale, named seats, short CUI. Still not a decided campaign slogan. Options A and C–F remain in [content.md](content.md). Swapping the hero sentence must not require an IA change.
- **Q11 (16 October 2026):** Temporary brand is in [`brand/`](../brand/README.md). Tokens: Dark Blue `#0E2841`, White Smoke `#F5F5F5`. Marks: icon, `santan.ai` wordmark, and lockup, each in navy (`#0F264F`) and white, **SVG preferred** (PNG fallback). No Santan logotype. No type files. Treat as replaceable.
