# Content and claims

*Renamed 4 December 2026 (KAN-285; register 33 D137): the product is **Santan**, not Pima. The old name is kept only where it is struck or quoted.*

Voice, allowed claims, forbidden language, positioning drafts, and page copy for v1. Facts come from [requirements.md](requirements.md). If copy and requirements disagree, requirements win.

## Voice

- Direct, specific, and calm. Defense-adjacent commercial software, not consumer SaaS
- Short sentences. Named things (Light Scheduler, named seats, CUI) rather than mood words (“powerful”, “seamless”, “next-gen”)
- First person plural is santan.ai (“we will send a quote”). The product is ~~Pima~~ *(4 December 2026, KAN-285)* Santan (register 33 D137)
- Do not hype unbuilt modules. Later is later
- Do not sound like a signed contract. Legal pages are counsel’s
- Do not sound like the signed-in application. No Ask bar, no “projects” chrome

### Names

| Use | Do not use |
| --- | --- |
| ~~Pima~~ Santan | ~~PIMA, Pima™, Pima®~~ *(4 December 2026, KAN-285: register 33 D137)* SANTAN, Santan™, Santan®, and the old name Pima |
| santan.ai | ~~Santan, Santana, Santan AI as the product name~~ *(4 December 2026, KAN-285)* Santana, Santan AI; santan.ai is the company, Santan the product |
| Light Scheduler | “our scheduling suite” as if Master Scheduler were shipping |
| named seats | “users”, “licenses” as the unit of sale (seat is the unit) |
| Security (included with Light Scheduler) | “Security so far” as a customer-facing label |
| request a ~~demo~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* walkthrough / request a quote; Start your N-day Demo | start free, free trial, ~~sign up,~~ *(4 December 2026, KAN-285: register 33 D191 row 19, Drew, 26 November 2026: “Self-serve from day one”)* buy now, get started (as a primary CTA) |
| commercial Santan / this service | government cloud, authorized Santan |

## Claims matrix

### Allowed now

- Santan is a project-controls platform from santan.ai
- The first release for sale is Light Scheduler
- Light Scheduler: grid and outline, dates, durations, Gantt, dependencies, constraints, forward pass
- With Light Scheduler the customer also gets Project Registry, Calendars, Admin Panels, current Security, Import / Export / Reporting (including print and the Graphic), and the Assistant
- Customers buy Project Modules by named seat. An administrator assigns each seat to one person. A seat is the licence to reach that module, reading included
- Enterprise Modules are not sold; they arrive because a Project Module needs them. Security is provided at no charge
- Functions are not sold. They appear where a seated person needs them
- Later modules are named as later releases, not as available products
- ~~Price is by quote from santan.ai. Small accounts: card intended. Larger: invoice and PO, net-30. santan.ai does not hold card numbers. No provider chosen — so **no pay flow**~~ *(4 December 2026, KAN-285: register 33 D191 row 19, Drew, 26 November 2026: “Self-serve from day one”)* Card subscriptions are priced by Chargebee and paid inside Santan; prices are shown on `/pricing` as Chargebee gives them. Larger accounts: invoice and PO, net-30, quoted by santan.ai. santan.ai does not hold card numbers. This site takes no payment
- ~~Accounts for first customers are created by santan.ai. This site does not offer Sign in while the product has no live URL (Q1)~~ *(4 December 2026, KAN-285: register 33 D191 row 20, Drew, 27 November 2026: “Separating account creation and subscription is the correct answer”)* Anyone can sign up in Santan; the account subscribes on the Seats tab and starts a Demo. Invoice accounts are made by santan.ai. Sign in shows when the application's origin is set
- Assistant proposes; the person keeps or discards; fully usable with AI off; AI calls are recorded
- Files attached to a prompt are sent to the model vendor as text and not kept. Do not attach CUI
- AI is the only metered capability; a hard stop can only stop the Assistant, never the schedule
- Customer data is kept apart by the database; row-level security is forced; no cross-customer read path, including for santan.ai's AI
- Organization is never in the sign-in token; no long-lived service-account keys; credentials in a secret store; audit logs 400 days
- Product build installs no packages from the internet
- Sign-in is Google Identity Platform (authorization sentence only with a dated re-check — see Q7)
- A FedRAMP deployment shape is designed and is not this service
- Who it is for: unclassified planning, internal projects, commercial work, proposals before award
- Audience cue: first conversations are with people who already buy Primavera, Microsoft Project, or Deltek — as **who we talk to**, not a bake-off

### Allowed only with the exact caveat

| Claim | Required caveat |
| --- | --- |
| Identity Platform FedRAMP High | Dated check of Google’s scope list. **Does not authorize Santan** |
| Account shapes 1–4 | No infrastructure prices. Shape 3–4 only if asked / if a contract demands it |
| Shapes 5–6 | Not the first release. Shape 5 is not authorized and not for sale |
| AI credits | ~~Both payment ways stand; quantities and price unset; credits not built; Beta uses the customer’s key~~ *(4 December 2026, KAN-285)* Not sold at launch; the customer brings their own AI account and key (register 33 D197) |
| How santan.ai ~~intends to take~~ *(4 December 2026, KAN-285)* takes payment | ~~Intent only. No checkout exists~~ *(4 December 2026, KAN-285: register 33 D191 row 20, Drew, 27 November 2026: “Separating account creation and subscription is the correct answer”)* Chargebee inside Santan; never on this site |
| “Capable” FedRAMP shape | Capable, **not authorized**. Not this service |

### Forbidden

- ~~Any price,~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* A price written into this site, “from $X”, seat total, or tier name (Starter, Advanced, Professional, Enterprise as SKUs)
- “Start free”, “free trial”, ~~“sign up”, public registration,~~ *(4 December 2026, KAN-285: register 33 D191 row 19, Drew, 26 November 2026: “Self-serve from day one”)* demo login, “Request a demo” (it is a walkthrough; the Demo is the subscription's)
- Cart, “buy now”, card form, payment provider logos
- Unbuilt modules described as available
- Functions or Enterprise Modules listed as add-ons you buy
- Document 01 / 08 / 53 prices and the old “Registry is a free Project Module” line
- Document 48 as Proposal Pricer launch copy
- Competitor comparison tables or “vs Primavera” as the spine of the site
- “FedRAMP ready”, “FedRAMP compliant”, “FedRAMP authorized” (about Santan), “government cloud”
- SOC 2, ISO, penetration test, VPAT, unless they later exist
- Support SLA, hours, “we respond in 4 hours”
- Customer logos, testimonials, “trusted by”, Beta testers as references
- “Trademark pending” or ® on Santan
- A second Terms, Privacy, or MSA authored in this repo
- Transferring Google’s Identity Platform authorization onto Santan
- santan.ai's internal infrastructure costs as customer prices
- Credit prices, token allowances, or a model vendor named as santan.ai's
- Chatbot or CRM marketing widgets unless santan.ai asks

## Positioning

Document 27 still needs a final one sentence. **Q6 (16 October 2026):** Option A was the build placeholder. **Q6 (21 October 2026):** the homepage uses **Option B**, split, so the title is a buyer sentence and Light Scheduler sits in the lede. Options A and C–F stay documented. This is the current headline, not a decided campaign slogan. Do not delete A or C–F. Do not present B as “the brand line.”

### Option A — conservative factual

> Santan is santan.ai's project-controls platform. The first thing for sale is Light Scheduler: plan unclassified work by named seat. This service is not for CUI and is not FedRAMP authorized.

**Why:** Three facts the Gate 1 site must teach. No slogan. CUI is in the first screen, not a footnote.

**Risk:** Long for a hero. Split across headline + lede if needed.

### Option B — buyer conversation, no bake-off (**current homepage headline**)

> Santan is for the unclassified schedule: internal projects, commercial work, and proposals before award.

**Why:** Matches “who it is for.” Leaves product mechanics to the next block.

**Risk:** Does not name Light Scheduler. Needs an immediate second line that the first release is Light Scheduler.

### Option C — purchase shape

> Buy seats in the modules you need. Santan’s first module is Light Scheduler.

**Why:** Tiers are gone; this is the commercial model in one breath.

**Risk:** “Modules you need” can sound as if the later catalogue is for sale now. Must be paired with “later modules follow in later releases.”

### Option D — Assistant discipline

> Santan plans the work. The Assistant proposes; the person keeps or discards. The schedule still runs with AI off.

**Why:** Answers a real buyer fear about AI writing the program.

**Risk:** Makes AI the headline. The first sale is Light Scheduler, not the Assistant. Assistant is a function, never sold.

### Option E — CUI-forward

> Commercial Santan is project controls for work you can keep on an ordinary cloud — and must not use for CUI.

**Why:** The mandatory line, in the sentence.

**Risk:** Leads with a negative. Accurate, but cold as the only sentence.

### Option F — named-seat analogue (use with care)

> Named seats, by module — the same purchase shape as the tools schedule teams already buy. First release: Light Scheduler.

**Why:** Speaks to Primavera / Deltek / Autodesk buyers without a comparison page.

**Risk:** “The tools you already buy” invites a bake-off. Keep competitors off the homepage headline.

*(2 January 2027)* **Until launch** the homepage is a coming-soon page with the headline “Cloud Platform Project Controls Powered by AI”; Option B returns with the full homepage.

**Current build:** Option B is split across the homepage title and lede. The title is “Santan is for the unclassified schedule.” The lede carries the platform, that Light Scheduler is the first module for sale, and named seats. The four uses are expanded in “Who it is for,” not restated in the headline. Still not a decided slogan. To change later, replace those two strings. Do not pick D as the only sentence. Do not pick F without stripping competitor echo if it reads as C7.

**Frame Light Scheduler as a fit.** The missing Master Scheduler features (baseline, float, critical path, EVMS foundation) are the formal apparatus this module is without. Say that as scope. Do not lead with “first module” or “not on the first release” as if the product were a stub.

## Shared copy

### CUI notice (canonical)

Use this text, or a strict shortening that keeps every clause, on ~~**product, security,** and **contact confirmation**~~ *(28 December 2026, KAN-346: contact is an email link at launch, document 58 Q21)* **product, pricing, security, contact** (while the form is off) and **contact confirmation**. Do not put it in the header, footer, or homepage hero.

> Commercial Santan is not FedRAMP authorized and is not FedRAMP Moderate equivalent. It is not for Controlled Unclassified Information (CUI) or covered defense information. A defense contractor who puts CUI into this service can break their own contract. A path for CUI would be a later, separate deployment. That deployment is not for sale now.

Do not use the short line “This service is not for CUI and is not FedRAMP authorized.” Not as a banner, not in the footer, not in the homepage lede.

### Primary CTAs

| CTA | Goes to | Notes |
| --- | --- | --- |
| ~~Request a demo~~ | ~~`/contact?intent=demo`~~ | *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25: “Request a walkthrough”)* |
| Request a walkthrough | `/contact?intent=walkthrough` | Default primary. Filled button on home, product, and security. |
| Request a quote | `/contact?intent=quote` | Text link beside that button. Equal-weight button on ~~`/buying`~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* `/pricing`. |
| Sign in | ~~Application URL, when one exists~~ *(4 December 2026, KAN-285)* `{origin}/` | ~~**Hidden (Q1, 16 October 2026).** Beta has no live URL. Do not guess `app.santan.ai`. Revisit when a production host exists.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Quiet text link in the header and footer, only when `PUBLIC_SANTAN_APP_ORIGIN` is set. |
| Start your 30-day Demo | `/pricing` | Header button, only when the origin is set. On the pricing card the button reads Chargebee's length (“Start your 14-day Demo”) and goes to `{origin}/signup.html`. |

Do not use: Get started, Start free, Try Santan, Create account, Buy~~, See pricing (as if a price list)~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)*.

### Navigation labels

| Label | Target |
| --- | --- |
| Product | `/product` |
| ~~Buying~~ Pricing | ~~`/buying`~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* `/pricing` |
| Security | `/security` |
| Contact | `/contact` |
| Sign in | ~~**Omit** until Q1 has a live URL~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* `{origin}/`, when the origin is set |

### Footer

- santan.ai lockup from [`brand/`](../brand/README.md) (navy on light, white on Dark Blue)
~~- Product name **Pima** typeset nearby; there is no Pima logo yet~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25: “Drop typeset name”)*
- Nav repeated
- Terms / Privacy: only when Q8 / Q9 exist
- ~~Optional printed email: only when Q3 exists~~ *(28 December 2026, KAN-346: Drew, “use info@santan.ai”; document 58 Q21, contact by an email link at launch)* Printed email: info@santan.ai
- Copyright: © santan.ai. No trademark claim on Santan

## Page copy

Headlines below are drafts. Body is the substance that must appear.

### Home `/`

**Purpose.** What Santan is for, what is for sale now, CUI, how to ask santan.ai.

**Hero**

- Headline: **Santan is for the unclassified schedule.** Option B split into one sentence (Q6, 21 October 2026). Not a decided slogan.
- Lede: Santan is santan.ai's project-controls platform. Light Scheduler is the first module for sale. You buy named seats~~; santan.ai quotes.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* .
- CTAs: Request a ~~demo~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* walkthrough is the filled button. Request a quote is a text link. ~~No Sign in (Q1).~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Sign in is in the header when the origin is set. Repeat the walkthrough button at the end of the page, then one line: santan.ai will reply. This site does not create an account. No response time.
- Three routes under the hero, in this order: what ships (`/product`), ~~how a quote works (`/buying`)~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Pricing (`/pricing`), security (`/security`). Do not label the security tile “What this service is not.”

**CUI.** No short banner and no short line in the lede. The Security tile and `/security` carry the boundary. Full canonical text is on ~~`/product`, `/security`, and `/contact/thanks`~~ *(28 December 2026, KAN-346: contact is an email link at launch, document 58 Q21)* `/product`, `/pricing`, `/security`, `/contact` (while the form is off), and `/contact/thanks`.

**Who.** Directly after the three routes. Lead: defense contractors and commercial teams, on an ordinary cloud service. Then four uses, each with one sentence, in this order:

- Unclassified planning — the schedule you can keep on an ordinary cloud
- Internal projects — work that is not a contract IMS
- Commercial work — not CUI, and not covered defense information
- Proposals before award — a plan for a bid, before there is a program to baseline

The next paragraph stays the audience cue, not a bake-off: first conversations are often with people who already buy Primavera, Microsoft Project, or Deltek. This is for the unclassified work they also run.

**What Light Scheduler is.** One clause that this is planning without the formal apparatus, then the Light Scheduler still, then a scan list of five names only: grid and outline, dates and durations, dependencies and constraints, the Gantt, and the forward pass. Do not repeat a sentence under each name on the home page. Those sentences stay on `/product`.

**The Assistant.** After the Light Scheduler scan list, not as a peer of the hero. It proposes. You keep or discard. Usable with AI off. Do not attach CUI to a prompt.

**What a seat includes.** One benefit sentence: a Light Scheduler seat is a working account — Project Registry, Calendars, Admin Panels, Security, Import / Export / Reporting, and the Assistant. None of these is a separate line item. Link to `/product`. Later modules are one sentence and a link to the product page, not the eight-name list. Customer-facing label is **Security**, not “Security so far.”

**Buying, one paragraph.** ~~santan.ai quotes named seats in Light Scheduler. No published price list, no tiers, no self-serve signup. There is no self-serve trial. Ask for a demo.~~ *(4 December 2026, KAN-285: register 33 D191 row 19, Drew, 26 November 2026: “Self-serve from day one”)* You buy named seats in Light Scheduler; no tiers. Choose the seats on the pricing page and subscribe inside Santan, or ask santan.ai for a quote to pay by invoice or purchase order. A new account starts with a 30-day Demo when it subscribes; nothing is charged until it ends. Write it as how this buyer already buys, not as a list of things the site lacks. Link to `/pricing`.

Do not: logo row, testimonial, pricing table, “trusted by”, competitor matrix.

### Product `/product`

**Purpose.** Light Scheduler in enough detail to know what is shipping. Later modules named as later.

**CUI.** Canonical notice.

**Light Scheduler.** Repeat the definition. Be concrete: grid, outline, dates, durations, Gantt, dependencies, constraints, forward pass. Frame it as planning without the formal apparatus, not as an incomplete Master Scheduler.

**An unclassified plan.** The Light Scheduler still, then the same capabilities as an ordered walkthrough of one plan with no CUI in it. Each step keeps a sentence that states the job, not only the name:

- Grid and outline: put the work in a grid and an outline you can indent and scan
- Dates and durations: each line has when it sits, and how long it runs
- Dependencies and constraints: logic between lines, and limits on when work can sit
- Gantt: the same plan in time
- Forward pass: dates calculate from those durations, dependencies, and constraints

Then state that baseline, float, the critical path, and an EVMS-compliant foundation belong to Master Scheduler — the formal apparatus, when the work needs it — and that module is not on the first release. Do not describe those features as if they were Light Scheduler. Do not apologize for their absence.

### Light Scheduler still

One image, used on the home scan list and at the start of “An unclassified plan.” File: `public/light-scheduler-placeholder.svg`. It is a labeled placeholder, not a product screenshot.

Replace that file with a still santan.ai supplies. The still shows one unclassified plan in Light Scheduler: the grid and its outline, dates, durations, the Gantt, dependencies, and constraints. It does not show baseline, float, the critical path, or an EVMS-compliant foundation. Those are Master Scheduler and are not on the first release. Do not put CUI in the sample plan. Do not draw a fake schedule and present it as the product. Until the still exists, keep the placeholder. Caption what the picture is (one unclassified plan, those elements). Do not use the caption to disclaim Master Scheduler; that sentence stays after the walkthrough.

**Included with it** (not sold separately):

- Project Registry: projects, people, access, change log, currency. A person with no Project Module seat cannot see the register
- Calendars: working time. Santan does not fetch holidays from the web
- Admin Panels: the customer’s administrator invites people, assigns seats, suspends and removes. First accounts may be created by santan.ai
- Security: email/password, two-factor authentication, roles. Sign-in happens in the product, not on this site. (Register phrase is “Security so far”; do not use that label on the site.)
- Import, Export, Reporting: including printing and the Gantt graphic
- Assistant: proposes only; keep or discard; recorded; works off; attachments become text at the model vendor and are not kept; no CUI

**Later modules.** A table or list using the definitions in requirements.md, shortened for public copy. Column or label: **Not on the first release.** One line: later modules follow in later releases. Do not print “nothing else about it is decided” on Change Management. Do not print that Proposal Pricer is meant to compete with Deltek ProPricer (C7; document 48 is not launch copy). End the page on what a seat includes / not on the quote and the demo CTA. AI metering belongs on ~~`/buying`~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* `/pricing`, not as the last section here.

**Not on the quote.** Do not list Project Registry, Calendars, Admin Panels, Security, Import / Export / Reporting, or the Assistant again as unsold; the included section already names them. One note for the names that are not in that set: Resources, Rates, Burdens, Organizations, Assignment, Rollup, and the Pricing Engine. They are not line items and not sold. They appear because a seated module or a seated person needs them. Do not put them in a buy grid.

**AI metering.** ~~Credits are planned and not built. Beta uses the customer’s own key. No quantities.~~ *(4 December 2026, KAN-285)* AI Credits are not sold at launch; the customer brings their own AI account and key (D197). A hard stop cannot stop the schedule.

### ~~Buying `/buying`~~ Pricing `/pricing`

*(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25: “Merge into /pricing”. The buying page's sections follow the subscription card; `/buying` redirects here.)*

~~This page **is** the Gate 1 “pricing” page. It explains the model. It has no numbers.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* The one page for buying: the CUI notice, the subscription card, the invoice route, then the model.

**Title:** ~~How buying works~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Pricing

**Open.** ~~Named seats in Light Scheduler. santan.ai quotes. There are no tiers and no public price list. First accounts are created by santan.ai.~~ *(4 December 2026, KAN-285: register 33 D191 row 19, Drew, 26 November 2026: “Self-serve from day one”)* Named seats in Light Scheduler, by subscription or by quote. There are no tiers. Choose the seats, sign up, and subscribe inside Santan. Accounts that pay by invoice or purchase order are quoted and made by santan.ai. Write the purchase shape as a match for how this buyer already buys, not as “this page has no prices.” ~~Request a quote and a demo at equal weight, under the title and again at the end of the page.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Request a walkthrough and a quote at equal weight at the end of the page, and after the card when the origin is unset.

**The subscription card** (KAN-285). Heading “Subscription”. “A new Santan account has no subscription yet. You’ll subscribe to:” A table of lines: item, seats, amount, each from Chargebee through the product (`{origin}/api/public/offer`, the arithmetic from `{origin}/billing-offer.js`); then Total, “$X a month” or “$X a year ($Y a month)”, “plus any tax”. Without them: no amounts and “Prices are shown after sign-up.” Inputs “Light Scheduler seats” (1 to 1000; default 1) and “Extra Viewer seats” (0 to 1000; default 0), with “Each full seat brings 3 Viewer seats at no charge.” “Billed”: Monthly (default) or Yearly, with “– save N% ($X)” beside Yearly when there is a saving. The Demo: “Starts with a 14-day Demo when you subscribe: nothing is charged until it ends, and you can cancel before then.” — the length is Chargebee's (Drew: “Use Chargebee's length”), “30-day” when the offer cannot be read (KAN-76); no date is printed. Next step: “After sign-up you subscribe on the Seats tab, where you can still change the number of seats. Payment is taken by Chargebee, not on this site.” Button: “Start your 14-day Demo” (GET `{origin}/signup.html?seats=&viewers=&term=`). “Sign-up is not open yet.” when the origin is unset or the offer says sign-up is closed. On Chargebee's test site: “Chargebee test site: no real charge. Prices are placeholders.” Then: “Paying by invoice or purchase order? santan.ai makes those accounts. Request a quote”.

**What you buy.** Project Modules, by the named seat. Quantity of seats in a module; administrator assigns each seat to one person; seat is the licence to reach that module, reading included; losing the seat removes the module, reading included. Each full seat brings three Viewer seats at no charge; more can be added (D145).

**What you do not buy.**

- Enterprise Modules (not on the order form; they arrive with a Project Module; Security at no charge)
- Functions (never sold)
- Later Project Modules that are not in the first release

**What is for sale now.** Light Scheduler seats. Later modules later.

~~**How santan.ai intends to charge** (intent, not a checkout): card for small accounts; invoice and purchase order, net-30, for larger ones. santan.ai does not hold card numbers. There is no checkout on this site. Do not add that a provider is unchosen.~~ *(4 December 2026, KAN-285: register 33 D191 row 20, Drew, 27 November 2026: “Separating account creation and subscription is the correct answer”)* **How you pay.** Card, when you subscribe inside Santan; payment is taken by Chargebee. Invoice and purchase order, net-30, for larger accounts, quoted by santan.ai. santan.ai does not hold card numbers. This site takes no payment.

**Account shape.** Chosen at sale, separately from modules. Lead with the shapes a buyer can use now. v1 may say:

- Shared tenancy with row-level security
- ~~Dedicated database if a customer needs it~~ *(4 December 2026, KAN-285)* A dedicated database is not sold yet (02 §3.1o q32)
- A FedRAMP deployment inside an Assured Workloads boundary is designed, **not authorized, not this service, not for sale now**
- Customer-operated on the customer’s infrastructure is not the first release

Do not print that the Beta is joint tenancy, multiple logins, one santan.ai account. No dollar figures.

~~**Trial.** There is no self-serve trial. Ask for a demo. Do not print that a trial is undecided; that is Q17, not public copy.~~ *(4 December 2026, KAN-285: register 33 D191 row 19, Drew, 26 November 2026: “Self-serve from day one”)* **The Demo.** A new account starts with a 30-day Demo when it subscribes. Nothing is charged until the Demo ends. Never “free trial”.

**AI commercials.** ~~Both credit and bring-your-own-key will stand; credits first when they exist. Quantities unset.~~ *(4 December 2026, KAN-285)* AI Credits are not sold at launch. The Assistant uses the customer’s own AI account and key, and the customer’s contract with that vendor governs (D197). Do not quote a credit price.

**Lifecycle.** Omit on v1 pending Q10.

### Security `/security`

**Purpose.** Document 54 S1 overview plus the mandatory CUI line. Not a questionnaire pack.

**Hero.** How this commercial service keeps customer data apart. Do not open the dark band with another CUI restatement or with the FedRAMP-shape negative.

**Lead with CUI in the body.** Canonical notice, full text, not a banner-only treatment. The next sentence is the designed FedRAMP shape: designed, and not this service.

**Then the controls, in this order.** How customer data is kept apart — these isolation facts are the argument for using commercial Santan on unclassified work. Credentials and the 400-day audit. Sign-in. The Assistant. Product build. The “not yet” list (no SOC 2, no penetration-test letter, no VPAT) comes after those controls.

**How customer data is kept apart.** Database isolation; forced row-level security; no cross-customer read path, including santan.ai's AI.

**Credentials and audit.** Organization not in the sign-in token; no long-lived service-account keys; credentials in a secret store; audit logs kept 400 days.

**Build.** Product build installs no packages from the internet. Do not add a sentence that this does not describe the marketing site.

**Sign-in.** Open with how people get in: email and password, two-factor authentication, and roles, in the product. Then Google Identity Platform. Dated FedRAMP High sentence only after Q7. Explicit: that is Google’s service; it does not authorize Santan. Do not explain that the marketing site has no sign-in because the product has no live URL.

**Assistant.** Proposes; person decides; every AI call recorded; works with AI off; attachments to the vendor as text, not kept; no CUI in prompts.

**Not yet.** No SOC 2 report, no penetration-test letter, no VPAT, no standard security questionnaire pack. Buyers who need a questionnaire can use `/contact`. Do not pretend S3 or the VPAT are done.

**security.txt.** ~~Product task S4. Do not publish a marketing `security.txt` as if it were the product’s.~~ *(28 December 2026, KAN-347: superseded by document 58 Q22, answered 28 October 2026)* The site serves its own `/.well-known/security.txt`, with the same contact as the product’s (register 33 D126).

### Contact `/contact`

**Purpose.** ~~Demo or quote request. The only conversion.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Walkthrough or quote request.

**Intro.** Tell santan.ai whether you want a ~~demo~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* walkthrough, a quote, or both. Do not stack “no public signup, no checkout, no sign-in URL, Beta” on this page. Those facts live on Buying and `/security`.

**While ~~Q2 is unanswered~~ the form is off.** ~~The page states that the request form is not open yet.~~ *(28 December 2026, KAN-346: Drew, “use info@santan.ai”; document 58 Q21, contact by an email link at launch)* The page gives info@santan.ai, an email link for a walkthrough and one for a quote, and the full CUI notice, because an email has no confirmation page to carry it. It does not show a disabled copy of the form. ~~Do not invent an inbox.~~

**CUI, when the form is open.** *(28 December 2026, KAN-346: contact is an email link at launch, document 58 Q21)* No short banner on the form page. **Full canonical notice on the confirmation page** (required).

**Form fields** when the form is open (keep short). Order: intent, name, organization, work email, CUI acknowledgement, then the optional fields, then submit.

| Field | Required | Notes |
| --- | --- | --- |
| Name | Yes | |
| Organization | Yes | |
| Work email | Yes | |
| Intent | Yes | ~~Demo~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Walkthrough / Quote / Both. Prefill from query string (`demo` still selects Walkthrough) |
| Role | No | |
| Approximate seats (Light Scheduler) | No | Do not imply a price |
| Notes | No | |
| CUI acknowledgement | Yes | Checkbox. Cannot submit unchecked |

**Checkbox copy:**

> I understand that commercial Santan is not for Controlled Unclassified Information or covered defense information, and is not FedRAMP authorized.

**Submit:** Send request

**Do not collect:** password, card, CUI, file uploads of program data.

**No SLA.** After submit, do not promise a response time.

### Contact confirmation `/contact/thanks`

Required CUI restatement (canonical).

> Thank you. santan.ai has the request. If you asked for a walkthrough or a quote, santan.ai will reply. *(“demo” struck 4 December 2026, D191 row 25)* This site cannot create an account or take payment.

> [Canonical CUI notice]

Do not name a person (Q5). ~~If Q3 has an email, print it as a fallback.~~ *(28 December 2026, KAN-346: contact is an email link at launch, document 58 Q21)* The footer prints info@santan.ai on this page too. No “your trial is ready.” No calendar embed unless santan.ai later asks.

After the canonical notice, link to `/product` and `/security` so a colleague can read what was requested and what the boundary is. Do not promise a response time.

## SEO drafts

Titles ≤ ~60 characters where possible. Every public page includes CUI in the description or on-page, not only in metadata.

| Page | Title | Meta description |
| --- | --- | --- |
| Home | Santan by santan.ai — the unclassified schedule | Santan is for unclassified planning, internal projects, commercial work, and proposals before award. First release: Light Scheduler~~. Price and demo by request.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* , by the named seat. Not for CUI. Not FedRAMP authorized. |
| Product | Light Scheduler — Santan | Plan unclassified work: grid, dates, Gantt, dependencies. Later modules are later. Not for CUI. |
| ~~Buying~~ | ~~How buying works — Pima~~ | ~~Named seats in Project Modules. No public price list. santan.ai quotes. No self-serve checkout.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* |
| Pricing | Pricing — Santan | Choose named seats in Light Scheduler, sign up, and subscribe inside Santan, or ask santan.ai for a quote. Not for CUI. |
| Security | Security — Santan | Commercial Santan is not FedRAMP authorized and not for CUI. How data is kept apart, sign-in, and the Assistant. |
| Contact | ~~Request a demo or quote — Pima~~ Request a walkthrough or quote — Santan | ~~Ask santan.ai for a demo or a quote. No public signup. This service is not for CUI.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* Ask santan.ai for a walkthrough or a quote. This service is not for CUI. |
| Thanks | Request received — Santan | `noindex` recommended |

## Tone examples

**Use**

> Santan is for the unclassified schedule. Light Scheduler is the first module for sale. You buy named seats~~. santan.ai sends a quote.~~ *(4 December 2026, KAN-285: Drew's answers of 3–4 December 2026, register 33 D191 row 25)* , by subscription or by quote.

> The Assistant proposes a change. The person keeps it or discards it. Santan is usable with AI switched off.

> Commercial Santan is not FedRAMP authorized and is not for CUI. The full canonical notice belongs on ~~product, security, and thanks~~ *(28 December 2026, KAN-346: contact is an email link at launch, document 58 Q21)* product, pricing, security, contact, and thanks.

**Do not use**

> Start your free trial of Santan Professional from $X/user.

> FedRAMP-ready project controls trusted by defense.

> AI that updates your IMS automatically.
