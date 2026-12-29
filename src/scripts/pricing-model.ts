/**
 * The pricing card's model (KAN-285; register 33 D191 rows 19, 20 and 25).
 *
 * Pure and written in erasable TypeScript, so `node --test` imports it as it
 * is. No DOM, no fetch: src/scripts/pricing-card.ts does those.
 *
 * Every amount comes from the product: the offer from {origin}/api/public/offer
 * (Chargebee's names and prices, read by the server) and the arithmetic from
 * {origin}/billing-offer.js (window.SantanOffer). This file never writes a
 * price and keeps no copy of that arithmetic. What the site owns is the
 * fallback formatting, the clamping of what a visitor types, the sign-up URL,
 * and the card's words.
 */

export type TermName = "monthly" | "yearly";

export interface Trial {
  period: number;
  unit: string;
  ends?: string | null;
}

export interface OfferLine {
  kind: string;
  name: string;
  description: string | null;
  quantity: number | null;
  unit: number | null;
  amount: number | null;
}

export interface OfferUnit {
  name: string;
  description: string | null;
  unit: number | null;
}

export interface OfferTerm {
  lines: OfferLine[];
  units: Record<string, OfferUnit> | null;
  total: number | null;
  period: { period: number; unit: string } | null;
  trial: Trial | null;
}

export interface Saving {
  amount: number;
  pct: number;
}

export interface Offer {
  currency: string;
  pricesKnown: boolean;
  returning: boolean;
  demoUnknown: boolean;
  testSite: boolean;
  perSeat: number;
  maxSeats: number;
  defaults: { seats: number; viewers: number; term: TermName };
  pricesAt: string | null;
  signupOpen: boolean;
  terms: { monthly: OfferTerm; yearly: OfferTerm };
  saving: Saving | null;
}

export interface Pick {
  seats: number;
  viewers: number;
  seatsMin: number;
  viewersMin: number;
  per: number;
}

export interface Chosen {
  seats?: number;
  viewers?: number;
  term?: TermName;
}

/** The product's window.SantanOffer, as fixed by the product side (D191 row 25). */
export interface SantanOfferApi {
  MAX_SEATS: number;
  money(cents: number | null | undefined): string;
  pick(offer: Offer, account: null, chosen: { seats: number; viewers: number }): Pick;
  lines(term: OfferTerm, pick: Pick): { lines: OfferLine[]; total: number | null };
  saving(offer: Offer, pick: Pick): Saving | null;
  choice(search: string): Chosen;
  trialWords(trial: Trial | null): string;
}

export const FALLBACK_MAX_SEATS = 1000;
export const FALLBACK_PER_SEAT = 3;
/** KAN-76: the Demo's length when the offer cannot be read. */
export const FALLBACK_TRIAL_WORDS = "30-day";
export const DEFAULT_CHOICE = { seats: 1, viewers: 0, term: "monthly" as TermName };

/** The card's words. The page's static HTML uses the same strings (copy.ts). */
export const WORDS = {
  pricesAfterSignup: "Prices are shown after sign-up.",
  signupClosed: "Sign-up is not open yet.",
  testSite: "Chargebee test site: no real charge. Prices are placeholders.",
  demoUnknown: "Whether the subscription starts with a Demo is shown after sign-up.",
  returning: "Billing starts when you subscribe: there is no Demo.",
  createAccount: "Create your account",
} as const;

export function demoSentence(len: string): string {
  return `Starts with a ${len} Demo when you subscribe: nothing is charged until it ends, and you can cancel before then.`;
}

export function demoButton(len: string): string {
  return `Start your ${len} Demo`;
}

export function pickNote(per: number): string {
  return `Each full seat brings ${per} Viewer seats at no charge.`;
}

/** The same as the product's money() in admin.js: whole cents to "$1,234.50"; "" for nothing. */
export function money(cents: number | null | undefined): string {
  if (cents === null || cents === undefined || !Number.isFinite(cents)) return "";
  const parts = (Math.round(cents) / 100).toFixed(2).split(".");
  return "$" + parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "." + parts[1];
}

function wholeNumber(raw: unknown): number | null {
  if (typeof raw === "number") return Number.isInteger(raw) ? raw : null;
  if (typeof raw === "string" && /^\s*\d{1,7}\s*$/.test(raw)) return Number(raw.trim());
  return null;
}

/** Whether what was typed is a whole number within [min, max]. */
export function isValidCount(raw: unknown, min: number, max: number): boolean {
  const n = wholeNumber(raw);
  return n !== null && n >= min && n <= max;
}

/** What was typed, as a whole number within [min, max]; the fallback when it is not a number. */
export function clampCount(raw: unknown, min: number, max: number, fallback: number): number {
  const n = wholeNumber(raw);
  const value = n === null ? fallback : n;
  return Math.min(max, Math.max(min, value));
}

export function asTerm(raw: unknown): TermName | null {
  return raw === "monthly" || raw === "yearly" ? raw : null;
}

/** {origin}/signup.html?seats=&viewers=&term= -- what the card's native GET form submits. */
export function signupUrl(
  origin: string,
  choice: { seats: number; viewers: number; term: TermName },
): string {
  const query = new URLSearchParams({
    seats: String(choice.seats),
    viewers: String(choice.viewers),
    term: choice.term,
  });
  return `${origin.replace(/\/+$/, "")}/signup.html?${query.toString()}`;
}

/**
 * ?seats=&viewers=&term= from the page's address, by the product's own rule
 * (billing-offer.js choice(): 1 to 4 digits, seats 1 to 1000, Viewer seats 0
 * to 1000, monthly or yearly; anything else dropped). Read here, at once, so
 * a choice in the address does not wait on, or depend on, the product's file.
 */
export function choiceFromSearch(search: string): Chosen {
  const out: Chosen = {};
  const count = (v: string, min: number): number | undefined =>
    /^\d{1,4}$/.test(v) && +v >= min && +v <= FALLBACK_MAX_SEATS ? +v : undefined;
  // Every pair in order, the last valid value winning, as choice() does.
  for (const [k, v] of new URLSearchParams(search)) {
    if (k === "seats" && count(v, 1) !== undefined) out.seats = count(v, 1);
    if (k === "viewers" && count(v, 0) !== undefined) out.viewers = count(v, 0);
    if (k === "term" && asTerm(v)) out.term = asTerm(v) as TermName;
  }
  return out;
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function cents(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) ? Math.round(v) : null;
}

function text(v: unknown, max: number): string | null {
  return typeof v === "string" && v !== "" ? v.slice(0, max) : null;
}

function positiveInt(v: unknown, fallback: number): number {
  return typeof v === "number" && Number.isInteger(v) && v > 0 ? v : fallback;
}

function parseTrial(v: unknown): Trial | null {
  if (!isRecord(v)) return null;
  if (typeof v.period !== "number" || !Number.isFinite(v.period) || v.period <= 0) return null;
  if (typeof v.unit !== "string") return null;
  return { period: v.period, unit: v.unit, ends: typeof v.ends === "string" ? v.ends : null };
}

function parseTerm(v: unknown): OfferTerm | null {
  if (!isRecord(v) || !Array.isArray(v.lines)) return null;
  const lines: OfferLine[] = [];
  for (const l of v.lines) {
    if (!isRecord(l) || typeof l.kind !== "string") return null;
    lines.push({
      kind: l.kind,
      name: text(l.name, 120) ?? l.kind,
      description: text(l.description, 400),
      quantity: typeof l.quantity === "number" && Number.isInteger(l.quantity) ? l.quantity : null,
      unit: cents(l.unit),
      amount: cents(l.amount),
    });
  }
  let units: Record<string, OfferUnit> | null = null;
  if (isRecord(v.units)) {
    units = {};
    for (const [kind, u] of Object.entries(v.units)) {
      if (!isRecord(u)) continue;
      units[kind] = {
        name: text(u.name, 120) ?? kind,
        description: text(u.description, 400),
        unit: cents(u.unit),
      };
    }
  }
  const period =
    isRecord(v.period) && typeof v.period.period === "number" && typeof v.period.unit === "string"
      ? { period: v.period.period, unit: v.period.unit }
      : null;
  return { lines, units, total: cents(v.total), period, trial: parseTrial(v.trial) };
}

/**
 * GET {origin}/api/public/offer's body, checked. null for anything that is not
 * the product's offer, so the card falls back to having no amounts.
 */
export function parseOffer(raw: unknown): Offer | null {
  if (!isRecord(raw) || !isRecord(raw.terms)) return null;
  const monthly = parseTerm(raw.terms.monthly);
  const yearly = parseTerm(raw.terms.yearly);
  if (!monthly || !yearly) return null;
  const d = isRecord(raw.defaults) ? raw.defaults : {};
  const saving =
    isRecord(raw.saving) && cents(raw.saving.amount) !== null && typeof raw.saving.pct === "number"
      ? { amount: cents(raw.saving.amount) as number, pct: raw.saving.pct }
      : null;
  const maxSeats = positiveInt(raw.maxSeats, FALLBACK_MAX_SEATS);
  return {
    currency: typeof raw.currency === "string" ? raw.currency : "USD",
    pricesKnown: raw.pricesKnown === true,
    returning: raw.returning === true,
    demoUnknown: raw.demoUnknown === true,
    testSite: raw.testSite === true,
    perSeat: positiveInt(raw.perSeat, FALLBACK_PER_SEAT),
    maxSeats,
    defaults: {
      seats: clampCount(d.seats, 1, maxSeats, DEFAULT_CHOICE.seats),
      viewers: clampCount(d.viewers, 0, maxSeats, DEFAULT_CHOICE.viewers),
      term: asTerm(d.term) ?? DEFAULT_CHOICE.term,
    },
    pricesAt: typeof raw.pricesAt === "string" ? raw.pricesAt : null,
    // Only an explicit false closes sign-up; a missing field does not.
    signupOpen: raw.signupOpen !== false,
    terms: { monthly, yearly },
    saving,
  };
}

/**
 * window.SantanOffer when every member the card uses is there; otherwise null,
 * and the card shows no amounts.
 */
export function resolveArithmetic(scope: unknown): SantanOfferApi | null {
  if (typeof scope !== "object" || scope === null) return null;
  const api = (scope as { SantanOffer?: unknown }).SantanOffer;
  if (!isRecord(api)) return null;
  if (typeof api.MAX_SEATS !== "number" || !Number.isFinite(api.MAX_SEATS) || api.MAX_SEATS < 1) {
    return null;
  }
  for (const name of ["money", "pick", "lines", "saving", "choice", "trialWords"]) {
    if (typeof api[name] !== "function") return null;
  }
  return api as unknown as SantanOfferApi;
}

export interface CardRow {
  kind: string;
  name: string;
  description: string | null;
  quantity: string;
  amount: string;
}

export interface CardModel {
  term: TermName;
  seats: number;
  viewers: number;
  seatsMin: number;
  viewersMin: number;
  maxSeats: number;
  invalid: { seats: boolean; viewers: boolean };
  error: string | null;
  rows: CardRow[];
  total: string | null;
  totalNote: string | null;
  saving: string | null;
  pricesNote: string | null;
  pickNote: string;
  /** null: no Demo sentence (the offer says there is none). */
  demo: string | null;
  button: string;
  signupClosed: boolean;
  testSite: boolean;
  status: string;
}

export interface CardInput {
  offer: Offer | null;
  api: SantanOfferApi | null;
  originSet: boolean;
  /** What the visitor typed and chose; strings straight from the inputs are fine. */
  chosen: { seats?: unknown; viewers?: unknown; term?: unknown };
}

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

function safe<T>(fn: () => T): T | null {
  try {
    return fn();
  } catch {
    return null;
  }
}

const TRIAL_WORDS = /^\d{1,3}-(day|week|month|year)$/;

/** Chargebee's length in the card's words ("14-day"); "" for a unit it does not know. */
export function localTrialWords(trial: Trial | null): string {
  if (!trial || !Number.isInteger(trial.period) || trial.period < 1 || trial.period > 999) return "";
  const unit = /^(day|week|month|year)s?$/i.exec(trial.unit);
  return unit ? `${trial.period}-${unit[1].toLowerCase()}` : "";
}

/**
 * The Demo's length for a trial the offer gave: the product's trialWords when
 * it answers in the card's words and agrees on the number, else the site's own
 * formatting of the same length (so a missing or failed billing-offer.js never
 * turns Chargebee's 14 days into "30-day"), else the KAN-76 fallback.
 */
function trialWordsOf(api: SantanOfferApi | null, trial: Trial): string {
  const local = localTrialWords(trial);
  const words = api ? safe(() => api.trialWords(trial)) : null;
  if (typeof words === "string" && TRIAL_WORDS.test(words) && (!local || words === local)) return words;
  return local || FALLBACK_TRIAL_WORDS;
}

function isPick(p: unknown): p is Pick {
  return (
    isRecord(p) &&
    ["seats", "viewers", "seatsMin", "viewersMin", "per"].every(
      (k) => typeof p[k] === "number" && Number.isFinite(p[k] as number),
    )
  );
}

/** Everything the card shows, from the offer, the product's arithmetic and what was chosen. */
export function cardModel(input: CardInput): CardModel {
  const { offer, originSet } = input;
  const api = offer ? input.api : null;
  const format = (c: number | null): string => {
    if (c === null) return "";
    const s = api ? safe(() => api.money(c)) : null;
    return typeof s === "string" && s !== "" ? s : money(c);
  };

  const maxSeats = Math.min(
    api ? Math.floor(api.MAX_SEATS) : FALLBACK_MAX_SEATS,
    offer ? offer.maxSeats : FALLBACK_MAX_SEATS,
  );
  const defaults = offer ? offer.defaults : DEFAULT_CHOICE;
  const term = asTerm(input.chosen.term) ?? defaults.term;

  let seatsMin = 1;
  let viewersMin = 0;
  let seats = clampCount(input.chosen.seats, seatsMin, maxSeats, defaults.seats);
  let viewers = clampCount(input.chosen.viewers, viewersMin, maxSeats, defaults.viewers);
  let per = offer ? offer.perSeat : FALLBACK_PER_SEAT;

  let pick: Pick | null = null;
  if (api && offer) {
    const p = safe(() => api.pick(offer, null, { seats, viewers }));
    if (isPick(p)) {
      pick = p;
      seatsMin = p.seatsMin;
      viewersMin = p.viewersMin;
      seats = p.seats;
      viewers = p.viewers;
      // Not p.per: with no account the product's pick() always says 3; the
      // offer's perSeat is the server's VIEWERS_PER_SEAT (as signup.js uses).
    }
  }

  const invalid = {
    seats: !isValidCount(input.chosen.seats ?? seats, seatsMin, maxSeats),
    viewers: !isValidCount(input.chosen.viewers ?? viewers, viewersMin, maxSeats),
  };
  const error = invalid.seats
    ? `Light Scheduler seats must be a whole number from ${seatsMin} to ${maxSeats}.`
    : invalid.viewers
      ? `Extra Viewer seats must be a whole number from ${viewersMin} to ${maxSeats}.`
      : null;

  const T = offer ? offer.terms[term] : null;
  let rows: CardRow[] = [];
  let total: string | null = null;
  let totalNote: string | null = null;
  let saving: string | null = null;
  let priced = false;

  // No amounts for a count out of range: never a price for a number the
  // visitor did not choose.
  const countsValid = !invalid.seats && !invalid.viewers;
  const hasUnits = !!(T && T.units && T.units["light-scheduler"]);
  // Without per-seat units, the offer's own lines (admin.js's fallback) fit
  // only the offer's default counts; once a count changes, no amounts.
  const atDefaults = seats === defaults.seats && viewers === defaults.viewers;
  // money() writes "$": no amounts in any other currency rather than a wrong symbol.
  const dollars = !!offer && offer.currency === "USD";
  if (api && offer && T && pick && offer.pricesKnown && dollars && countsValid && (hasUnits || atDefaults)) {
    const L = hasUnits
      ? safe(() => api.lines(T, pick as Pick))
      : { lines: T.lines, total: T.total };
    if (L && Array.isArray(L.lines) && L.lines.length > 0) {
      priced = L.lines.every((l) => l.amount !== null);
      // The plan line Chargebee prices at $0.00 says nothing to a buyer: not shown.
      const shown = L.lines.filter((l) => !(l.kind === "plan" && l.amount === 0));
      rows = (shown.length > 0 ? shown : L.lines).map((l) => ({
        kind: String(l.kind),
        name: String(l.name),
        description: l.description ? String(l.description) : null,
        quantity:
          l.quantity === null
            ? ""
            : plural(l.quantity, "seat", "seats") + (l.unit !== null ? ` × ${format(l.unit)}` : ""),
        amount: format(l.amount),
      }));
      if (priced && typeof L.total === "number" && Number.isFinite(L.total)) {
        total =
          term === "yearly"
            ? `${format(L.total)} a year (${format(Math.round(L.total / 12))} a month)`
            : `${format(L.total)} a month`;
        totalNote = "plus any tax";
      } else {
        priced = false;
      }
    }
    const s = hasUnits ? safe(() => api.saving(offer, pick as Pick)) : offer.saving;
    if (priced && s && typeof s.amount === "number" && typeof s.pct === "number" && s.amount > 0) {
      // The product rounds the share down, so under 1% it is 0: say the amount alone.
      saving = s.pct >= 1 ? `– save ${s.pct}% (${format(s.amount)})` : `– save ${format(s.amount)}`;
    }
  }

  if (!priced) {
    // No amounts: the names Chargebee gave, else the site's own, and the counts
    // (names only when a count is out of range).
    const unitName = (kind: string, fallback: string): { name: string; description: string | null } => {
      const u = T && T.units ? T.units[kind] : undefined;
      return u ? { name: u.name, description: u.description } : { name: fallback, description: null };
    };
    rows = [{ kind: "light-scheduler", ...unitName("light-scheduler", "Light Scheduler"), quantity: countsValid ? plural(seats, "seat", "seats") : "", amount: "" }];
    if (viewers > 0) {
      rows.push({ kind: "viewer", ...unitName("viewer", "Viewer seats"), quantity: countsValid ? plural(viewers, "seat", "seats") : "", amount: "" });
    }
    total = null;
    totalNote = null;
    saving = null;
  }

  // The Demo comes from the offer alone; billing-offer.js only words it.
  // The 30-day fallback (KAN-76) when the offer could not be read, or when it
  // was read but Chargebee's catalog was not (pricesKnown false: the server
  // then sends no trial, which does not mean there is none -- sign-up still
  // starts a Demo). Known to have no Demo (no trial with prices known, or a
  // returning account): no Demo promised, and the button says so.
  let demo: string | null;
  let button: string;
  if (offer && offer.returning) {
    demo = WORDS.returning;
    button = WORDS.createAccount;
  } else if (offer && offer.demoUnknown) {
    demo = WORDS.demoUnknown;
    button = WORDS.createAccount;
  } else if (offer && offer.pricesKnown && T && !T.trial) {
    demo = null;
    button = WORDS.createAccount;
  } else {
    // Chargebee's length whenever the offer carries one.
    const len = offer && T && T.trial ? trialWordsOf(input.api, T.trial) : FALLBACK_TRIAL_WORDS;
    demo = demoSentence(len);
    button = demoButton(len);
  }

  const signupClosed = !originSet || (offer !== null && !offer.signupOpen);
  const billed = term === "yearly" ? "billed yearly" : "billed monthly";
  const status = error
    ? error
    : `${plural(seats, "Light Scheduler seat", "Light Scheduler seats")}, ${plural(viewers, "extra Viewer seat", "extra Viewer seats")}, ${billed}` +
      (total ? `: ${total}, plus any tax.` : ".");

  return {
    term,
    seats,
    viewers,
    seatsMin,
    viewersMin,
    maxSeats,
    invalid,
    error,
    rows,
    total,
    totalNote,
    saving,
    pricesNote: priced ? null : WORDS.pricesAfterSignup,
    pickNote: pickNote(per),
    demo,
    button,
    signupClosed,
    testSite: offer ? offer.testSite : false,
    status,
  };
}
