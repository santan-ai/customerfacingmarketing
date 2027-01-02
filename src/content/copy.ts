/**
 * Locked marketing strings and the module catalogue.
 * Shared foundation: page agents import this file. Do not paraphrase claims.
 * Facts are copied from docs/requirements.md and docs/content.md.
 * Positioning options A and C–F stay in docs/content.md. Do not delete them.
 */

import {
  FALLBACK_TRIAL_WORDS,
  WORDS,
  demoButton,
  demoSentence,
} from "../scripts/pricing-model";

export const productName = "Santan" as const;
export const companyName = "santan.ai" as const;

export const cuiCanonical =
  "Commercial Santan is not FedRAMP authorized and is not FedRAMP Moderate equivalent. It is not for Controlled Unclassified Information (CUI) or covered defense information. A defense contractor who puts CUI into this service can break their own contract. A path for CUI would be a later, separate deployment. That deployment is not for sale now." as const;

export const cuiCheckbox =
  "I understand that commercial Santan is not for Controlled Unclassified Information or covered defense information, and is not FedRAMP authorized." as const;

/**
 * Q6. Option B, split so the title is one sentence.
 * Current homepage headline. Not a decided slogan. Do not label it as the brand line.
 */
export const homepageHeadline = "Santan is for the unclassified schedule." as const;

/** The coming-soon homepage, until launch. The homepage it replaced is in git. */
export const comingSoon = {
  headline: "Cloud Platform Project Controls Powered by AI",
  launch: [
    "We will be launching our first modules,",
    "the Light Scheduler and Viewer, in January 2027.",
  ],
  launchDate: "January 2027",
  news: {
    label: "Stay Informed",
    href: "mailto:news@santan.ai?subject=Sign%20me%20up%20for%20the%20santan.ai%20newsletter",
  },
  sales: {
    label: "Contact Sales",
    href: "mailto:sales@santan.ai?subject=Please%20have%20someone%20from%20sales%20contact%20me",
  },
  platformHeading: "One platform",
  platform: "Every module shares the same data and the same sign-in.",
  follow: "Follow us",
  linkedIn: {
    label: "Follow santan.ai on LinkedIn (opens in a new tab)",
    href: "https://www.linkedin.com/company/santan-ai/",
  },
  copyright: "© 2027 santan.ai, llc",
} as const;

export const homeLede =
  "Santan is santan.ai’s project-controls platform. Light Scheduler is the first module for sale. You buy named seats." as const;

/**
 * Self-serve sign-up, then subscribing on the Seats tab (register 33 D191
 * rows 19 and 20; KAN-285). The pricing page replaced /buying (D191 row 25).
 */
export const buyingOpen =
  "Named seats in Light Scheduler, by subscription or by quote." as const;

export const buyingLede =
  "There are no tiers. Choose the seats, sign up, and subscribe inside Santan. Accounts that pay by invoice or purchase order are quoted and made by santan.ai." as const;

export const homeBuying =
  "You buy named seats in Light Scheduler. There are no tiers. Choose the seats on the pricing page and subscribe inside Santan, or ask santan.ai for a quote to pay by invoice or purchase order." as const;

export const seatIncludes =
  "A Light Scheduler seat is a working account: Project Registry, Calendars, Admin Panels, Security, Import / Export / Reporting, and the Assistant. None of these is a separate line item." as const;

export const intentRoutes = [
  {
    href: "/product",
    label: "See what ships",
    detail: "Light Scheduler, and what a seat includes.",
  },
  {
    href: "/pricing",
    label: "Pricing",
    detail: "Named seats, by subscription or by quote.",
  },
  {
    href: "/security",
    label: "Security",
    detail: "Not for CUI. How customer data is kept apart.",
  },
] as const;

export const paymentIntent =
  "Card, when you subscribe inside Santan; payment is taken by Chargebee. Invoice and purchase order, net-30, for larger accounts, quoted by santan.ai. santan.ai does not hold card numbers. This site takes no payment." as const;

/** Static, so 30-day (KAN-76); the pricing card reads the length from Chargebee. */
export const trialNote =
  "A new account starts with a 30-day Demo when it subscribes. Nothing is charged until the Demo ends, and you can cancel before then." as const;

/** The subscription card on /pricing (KAN-285). Never “free trial” (A183). */
export const pricing = {
  heading: "Pricing",
  cardHeading: "Subscription",
  cardIntro: "A new Santan account has no subscription yet. You’ll subscribe to:",
  linesCaption: "What the subscription holds",
  columns: ["Item", "Seats", "Amount"],
  total: "Total",
  pricesAfterSignup: WORDS.pricesAfterSignup,
  seatsLabel: "Light Scheduler seats",
  viewersLabel: "Extra Viewer seats",
  termLegend: "Billed",
  monthly: "Monthly",
  yearly: "Yearly",
  demo: demoSentence(FALLBACK_TRIAL_WORDS),
  button: demoButton(FALLBACK_TRIAL_WORDS),
  nextStep:
    "After sign-up you subscribe on the Seats tab, where you can still change the number of seats. Payment is taken by Chargebee, not on this site.",
  signupClosed: WORDS.signupClosed,
  testSite: WORDS.testSite,
  invoice: "Paying by invoice or purchase order? santan.ai makes those accounts.",
  invoiceLink: "Request a quote",
} as const;

/** Closing line under the homepage walkthrough button. No response time. */
export const homeClose =
  "santan.ai will reply. This site does not create an account." as const;

/**
 * Labeled stand-in until santan.ai supplies a still.
 * Replacement rules: docs/content.md, “Light Scheduler still”.
 */
export const planFigure = {
  src: "/light-scheduler-placeholder.svg",
  width: 960,
  height: 540,
  alt: "Placeholder for a still of Light Scheduler",
  caption:
    "Placeholder for one unclassified plan in Light Scheduler: the grid and its outline, dates, durations, the Gantt, dependencies, and constraints.",
} as const;

export const securityLede =
  "How this commercial service keeps customer data apart." as const;

export const fedrampShapeNote =
  "A FedRAMP deployment shape is designed and is not this service." as const;

/** Q7 is unanswered. Do not add an authorization sentence, and do not transfer Google’s authorization onto Santan. */
export const signInHow =
  "People sign in with email and a password, two-factor authentication, and roles. Sign-in happens in the product, not on this site." as const;

export const signInFact = "Sign-in is Google Identity Platform." as const;

export const signInGoogleCaveat =
  "That is Google’s service. It does not authorize Santan." as const;

export const securityNotYet =
  "No SOC 2 report, no penetration-test letter, no VPAT, no standard security questionnaire pack. Buyers who need a questionnaire can use the contact page." as const;

/** “Demo” means only the 30-day Demo a subscription starts with (D191 row 25). */
export const contactIntro =
  "Tell santan.ai whether you want a walkthrough, a quote, or both." as const;

/**
 * Q3 (Drew, 28 December 2026: “use info@santan.ai”; KAN-346). At launch,
 * contact is an email link and the site collects nothing (document 58 Q21).
 * public/.well-known/security.txt names the same address.
 */
export const contactEmail = "info@santan.ai" as const;

export const contactEmailLead = "Email santan.ai at" as const;

/** The subject is filled in; the visitor writes the rest in their own mail. */
export const contactEmailLinks = [
  {
    label: "Email for a walkthrough",
    href: `mailto:${contactEmail}?subject=Walkthrough%20request`,
  },
  {
    label: "Email for a quote",
    href: `mailto:${contactEmail}?subject=Quote%20request`,
  },
] as const;

/** The form stays off: there is nothing to receive it. Do not POST it until there is. */
export const contactFormOpen = false as const;

export const thanksBody =
  "Thank you. santan.ai has the request. If you asked for a walkthrough or a quote, santan.ai will reply. This site cannot create an account or take payment." as const;

export const thanksNext =
  "The product page describes Light Scheduler. The security page states the boundary and how data is kept apart." as const;

export const laterModulesFollow =
  "Later modules follow in later releases." as const;

export const notOnFirstReleaseLabel = "Not on the first release." as const;

export const copyrightLine = "© santan.ai" as const;

/**
 * Was “Request a demo” (Drew, 3–4 December 2026: “Request a walkthrough”;
 * D191 row 25), so “Demo” only ever means the 30-day Demo.
 */
export const ctaWalkthrough = {
  label: "Request a walkthrough",
  href: "/contact?intent=walkthrough",
} as const;

export const ctaQuote = {
  label: "Request a quote",
  href: "/contact?intent=quote",
} as const;

/**
 * Sign in and the header's Demo button (Drew, 3–4 December 2026: “Pricing +
 * Sign in + CTA”; D191 row 25). Shown only when PUBLIC_SANTAN_APP_ORIGIN is
 * set. The button goes to /pricing, so the visitor picks seats first; the
 * pricing card's own button goes to sign-up. Static: the length is not read
 * from Chargebee here (the card reads it).
 */
export const signInLabel = "Sign in" as const;

export const headerDemo = {
  label: "Start your 30-day Demo",
  href: "/pricing",
} as const;

/** The header and footer nav. Sign in is added after it when PUBLIC_SANTAN_APP_ORIGIN is set (KAN-285); it was omitted while the product had no live URL (Q1). */
export const primaryNav = [
  { label: "Product", href: "/product" },
  { label: "Pricing", href: "/pricing" },
  { label: "Security", href: "/security" },
  { label: "Contact", href: "/contact" },
] as const;

export const seo = {
  home: {
    title: "santan.ai — Cloud Platform Project Controls Powered by AI",
    description:
      "santan.ai is a cloud platform for project controls, powered by AI. First modules, January 2027: Light Scheduler and Viewer. Not for CUI. Not FedRAMP authorized.",
  },
  product: {
    title: "Light Scheduler — Santan",
    description:
      "Plan unclassified work: grid, dates, Gantt, dependencies. Later modules are later. Not for CUI.",
  },
  pricing: {
    title: "Pricing — Santan",
    description:
      "Choose named seats in Light Scheduler, sign up, and subscribe inside Santan, or ask santan.ai for a quote. Not for CUI.",
  },
  security: {
    title: "Security — Santan",
    description:
      "Commercial Santan is not FedRAMP authorized and not for CUI. How data is kept apart, sign-in, and the Assistant.",
  },
  contact: {
    title: "Request a walkthrough or quote — Santan",
    description:
      "Ask santan.ai for a walkthrough or a quote. This service is not for CUI.",
  },
  thanks: {
    title: "Request received — Santan",
    description: thanksBody,
  },
  notFound: {
    title: "Page not found — Santan",
    description: "That address is not a page on this site.",
  },
} as const;

export const firstReleaseStatus = "first-release" as const;
export const laterReleaseStatus = "not-on-first-release" as const;

export interface FirstReleaseModule {
  readonly id: "light-scheduler";
  readonly name: "Light Scheduler";
  readonly summary: string;
  readonly status: typeof firstReleaseStatus;
}

export type LaterModuleId =
  | "master-scheduler"
  | "agile-scheduler"
  | "risk-management"
  | "project-finance"
  | "proposal-pricer"
  | "earned-value"
  | "portfolio"
  | "change-management";

/**
 * Later modules have one legal status. There is no "available" field.
 * Callers cannot construct one except through `laterModule()`.
 */
export interface LaterModule {
  readonly id: LaterModuleId;
  readonly name: string;
  readonly summary: string;
  readonly status: typeof laterReleaseStatus;
}

export function laterModule(
  id: LaterModuleId,
  name: string,
  summary: string,
): LaterModule {
  return {
    id,
    name,
    summary,
    status: laterReleaseStatus,
  };
}

export const lightScheduler: FirstReleaseModule = {
  id: "light-scheduler",
  name: "Light Scheduler",
  summary:
    "Plan unclassified work without the formal apparatus: the grid and its outline, dates, durations, the Gantt, dependencies, constraints, and the forward pass.",
  status: firstReleaseStatus,
};

export const lightSchedulerIntro =
  "Plan the work without the formal apparatus." as const;

export const unclassifiedPlanLead =
  "One unclassified plan moves through Light Scheduler in this order." as const;

export const notLightScheduler =
  "Baseline, float, the critical path, and an EVMS-compliant foundation belong to Master Scheduler — the formal apparatus, when the work needs it. That module is not on the first release." as const;

/** Scan list and product walkthrough. Same facts as `lightScheduler.summary`. */
export const lightSchedulerCapabilities = [
  {
    name: "Grid and outline",
    detail: "Put the work in a grid and an outline you can indent and scan.",
  },
  {
    name: "Dates and durations",
    detail: "Each line has when it sits, and how long it runs.",
  },
  {
    name: "Dependencies and constraints",
    detail: "Logic between lines, and limits on when work can sit.",
  },
  {
    name: "Gantt",
    detail: "The same plan in time.",
  },
  {
    name: "Forward pass",
    detail:
      "Dates calculate from those durations, dependencies, and constraints.",
  },
] as const;

export const notSeparateLineItems =
  "Resources, Rates, Burdens, Organizations, Assignment, Rollup, and the Pricing Engine are not line items. They are not sold. They appear because a seated module or a seated person needs them." as const;

export const laterModules: readonly LaterModule[] = [
  laterModule(
    "master-scheduler",
    "Master Scheduler",
    "Formal integrated master schedule: the whole WBS, the baseline, float and the critical path, the EVMS-compliant schedule foundation.",
  ),
  laterModule("agile-scheduler", "Agile Planner", "Sprints and backlogs."),
  laterModule(
    "risk-management",
    "Risk Management",
    "Risk register, 5×5, handling, issues and opportunities, schedule risk simulation (DoD RIO Guide).",
  ),
  laterModule(
    "project-finance",
    "Project Finance (Plan vs. Actuals)",
    "Budget against actuals without the EIA-748 apparatus. The budget is calculated, never typed.",
  ),
  laterModule(
    "proposal-pricer",
    "Proposal Pricer",
    "A priced proposal. Its own estimating. No schedule required.",
  ),
  laterModule(
    "earned-value",
    "Earned Value",
    "PV, EV, AC, variances, formats, work authorization.",
  ),
  laterModule(
    "portfolio",
    "Portfolio",
    "A seat that can read across the account’s data. Project access and roles still limit what that person sees. Cross-project time uses one master calendar; cross-project money uses one display currency.",
  ),
  laterModule(
    "change-management",
    "Change Management",
    "Bought and seated, one project at a time.",
  ),
];

export const includedLead =
  "These arrive with Light Scheduler. They are not sold separately." as const;

/** Included with Light Scheduler. Not extra SKUs. Customer-facing label is Security, not “Security so far”. */
export const includedWithLightScheduler = [
  {
    name: "Project Registry",
    summary:
      "Projects, people, access, change log, currency. A person with no Project Module seat cannot see the register.",
  },
  {
    name: "Calendars",
    summary: "Working time. Santan does not fetch holidays from the web.",
  },
  {
    name: "Admin Panels",
    summary:
      "The customer’s administrator invites people, assigns seats, suspends and removes. Accounts that pay by invoice are made by santan.ai.",
  },
  {
    name: "Security",
    summary:
      "Email/password, two-factor authentication, roles. Sign-in happens in the product, not on this site.",
  },
  {
    name: "Import, Export, and Reporting",
    summary: "Including printing and the Gantt graphic.",
  },
  {
    name: "The Assistant",
    summary:
      "Proposes only; the person keeps or discards; every AI call is recorded; works with AI off. A file attached to a sentence is sent to the model vendor as text and is not kept. Do not attach CUI.",
  },
] as const;

export const unsold = false as const;

export interface UnsoldItem {
  readonly name: string;
  readonly sold: typeof unsold;
}

function unsoldItem(name: string): UnsoldItem {
  return { name, sold: unsold };
}

export const enterpriseModulesNote =
  "Enterprise Modules are not on the order form. They arrive because a Project Module needs them. They are not sold and not seated. Security is provided at no charge." as const;

export const enterpriseModules: readonly UnsoldItem[] = [
  unsoldItem("Project Registry"),
  unsoldItem("Calendars"),
  unsoldItem("Resources"),
  unsoldItem("Rates"),
  unsoldItem("Burdens"),
  unsoldItem("Organizations"),
  unsoldItem("Security"),
  unsoldItem("Admin Panels"),
];

export const functionsNote =
  "Functions are not sold. They appear where a seated person needs them." as const;

export const functions: readonly UnsoldItem[] = [
  unsoldItem("Import / Export / Reporting"),
  unsoldItem("Assignment"),
  unsoldItem("Rollup"),
  unsoldItem("Pricing Engine"),
  unsoldItem("The Assistant"),
];

export const assistantSummary =
  "The Assistant proposes a change. The person keeps it or discards it. Santan is usable with AI switched off. Do not attach CUI to a prompt." as const;

export const whoLead =
  "Defense contractors and commercial teams, on an ordinary cloud service:" as const;

export const whoUses = [
  {
    name: "Unclassified planning",
    detail: "The schedule you can keep on an ordinary cloud.",
  },
  {
    name: "Internal projects",
    detail: "Work that is not a contract IMS.",
  },
  {
    name: "Commercial work",
    detail: "Not CUI, and not covered defense information.",
  },
  {
    name: "Proposals before award",
    detail: "A plan for a bid, before there is a program to baseline.",
  },
] as const;

export const audienceCue =
  "First conversations are often with people who already buy Primavera, Microsoft Project, or Deltek. This is for the unclassified work they also run." as const;

export const dataIsolation =
  "Each customer’s data is kept apart by the database itself. Row-level security is forced. There is no cross-customer read path, including for santan.ai’s own AI." as const;

export const credentialsAndAudit =
  "The organization is never carried in the sign-in token. No long-lived service-account keys. Credentials sit in a secret store. Audit logs are kept 400 days." as const;

export const productBuild =
  "The product build installs no packages from the internet." as const;

export const whatYouBuy =
  "Project Modules, by the named seat. A customer buys a quantity of seats in a module. An administrator assigns each seat to one person. A seat is the licence to reach that module, reading included. Losing the seat removes the module, reading included." as const;

/** D145: three Viewer seats come with each full seat; more can be bought. */
export const viewerSeatsNote =
  "Each full seat brings three Viewer seats at no charge. A Viewer seat reads, arranges its own view and prints. More Viewer seats can be added to a subscription." as const;

export const forSaleNowLead =
  "Only Light Scheduler seats are for sale now." as const;

export const accountShapeLead =
  "Chosen at sale, separately from modules." as const;

export const accountShapes = [
  "Shared tenancy with row-level security.",
  "A dedicated database is not sold yet.",
  "A FedRAMP deployment inside an Assured Workloads boundary is designed, not authorized, not this service, not for sale now.",
  "Customer-operated on the customer’s infrastructure is not the first release.",
] as const;

/** D197: AI Credits deferred until after launch; the customer brings their own AI account. */
export const aiCommercials =
  "AI Credits are not sold at launch. The Assistant uses the customer’s own AI account and key, and the customer’s contract with that vendor governs." as const;

export const aiMetering =
  "AI is the only thing ever metered. A hard stop can only stop the Assistant, never the schedule." as const;
