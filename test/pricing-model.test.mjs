// KAN-285: the pricing card's model, against the product's own
// billing-offer.js. Run with `npm test`.
//
// test/fixtures/billing-offer.cjs is a byte-identical copy of
// api/public/billing-offer.js in santan-ai/pima at BILLING_OFFER_COMMIT (PR
// #39), so these tests prove the card against the real contract, not a
// stand-in. When the product's file changes, copy it again with
//   git -C ../pima -c core.autocrlf=false show <commit>:api/public/billing-offer.js > test/fixtures/billing-offer.cjs
// and update both constants below.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { test } from "node:test";

import {
  cardModel,
  choiceFromSearch,
  clampCount,
  isValidCount,
  localTrialWords,
  money,
  parseOffer,
  resolveArithmetic,
  signupUrl,
} from "../src/scripts/pricing-model.ts";
import { parseAppOrigin } from "../src/lib/parse-app-origin.ts";

const BILLING_OFFER_COMMIT = "628fd80c51f08080677d98a8d183fb06a0f77dee";
const BILLING_OFFER_SHA256 = "dafcc911bb84856dddcca666cf977a09f15ffc913ba3e02a64ebc41a07947e17";
const billingOfferPath = new URL("./fixtures/billing-offer.cjs", import.meta.url);
globalThis.SantanOffer = createRequire(import.meta.url)("./fixtures/billing-offer.cjs");
const api = resolveArithmetic(globalThis);
const raw = JSON.parse(readFileSync(new URL("./fixtures/offer.json", import.meta.url), "utf8"));
const offer = parseOffer(raw);

test("the fixture is the product's billing-offer.js, unchanged", () => {
  const sum = createHash("sha256").update(readFileSync(billingOfferPath)).digest("hex");
  assert.equal(sum, BILLING_OFFER_SHA256, `re-copy it from santan-ai/pima ${BILLING_OFFER_COMMIT}`);
  assert.ok(api, "every member the card uses is there");
});

test("money matches admin.js", () => {
  assert.equal(money(0), "$0.00");
  assert.equal(money(4000), "$40.00");
  assert.equal(money(123456789), "$1,234,567.89");
  assert.equal(money(1999.6), "$20.00");
  assert.equal(money(null), "");
  assert.equal(money(undefined), "");
  assert.equal(money(Number.NaN), "");
  for (const c of [0, 5, 99, 100, 4000, 38400, 1234567, 100000000]) {
    assert.equal(money(c), api.money(c));
  }
});

test("clampCount and isValidCount", () => {
  assert.equal(clampCount("3", 1, 1000, 1), 3);
  assert.equal(clampCount(" 7 ", 1, 1000, 1), 7);
  assert.equal(clampCount("0", 1, 1000, 1), 1);
  assert.equal(clampCount("5000", 1, 1000, 1), 1000);
  assert.equal(clampCount("", 1, 1000, 2), 2);
  assert.equal(clampCount("2.5", 1, 1000, 1), 1);
  assert.equal(clampCount("-3", 0, 1000, 0), 0);
  assert.equal(clampCount("abc", 0, 1000, 4), 4);
  assert.equal(clampCount(undefined, 1, 1000, 1), 1);
  assert.equal(isValidCount("1", 1, 1000), true);
  assert.equal(isValidCount("0", 1, 1000), false);
  assert.equal(isValidCount("1001", 1, 1000), false);
  assert.equal(isValidCount("", 0, 1000), false);
  assert.equal(isValidCount("1e2", 0, 1000), false);
});

test("choiceFromSearch: the product's rule for the address", () => {
  assert.deepEqual(choiceFromSearch("?seats=7&viewers=2&term=yearly"), { seats: 7, viewers: 2, term: "yearly" });
  assert.deepEqual(choiceFromSearch("?seats=0&viewers=1001&term=weekly"), {});
  assert.deepEqual(choiceFromSearch("?seats=01000&viewers=1e3"), {});
  assert.deepEqual(choiceFromSearch(""), {});
  for (const q of [
    "?seats=7&viewers=2&term=yearly",
    "?seats=0&viewers=1001",
    "?seats=1000&viewers=0",
    "?seats=12345",
    "?seats=5&seats=7",
    "?seats=x&seats=7",
    "?seats=7&seats=x",
    "?term=weekly&term=yearly",
  ]) {
    const mine = choiceFromSearch(q);
    const theirs = Object.fromEntries(Object.entries(api.choice(q)).filter(([, v]) => v !== undefined));
    assert.deepEqual(mine, theirs, q);
  }
});

test("signupUrl", () => {
  assert.equal(
    signupUrl("https://app.example.invalid", { seats: 3, viewers: 2, term: "yearly" }),
    "https://app.example.invalid/signup.html?seats=3&viewers=2&term=yearly",
  );
  assert.equal(
    signupUrl("https://app.example.invalid/", { seats: 1, viewers: 0, term: "monthly" }),
    "https://app.example.invalid/signup.html?seats=1&viewers=0&term=monthly",
  );
});

test("parseAppOrigin", () => {
  assert.equal(parseAppOrigin(undefined), null);
  assert.equal(parseAppOrigin(""), null);
  assert.equal(parseAppOrigin("  "), null);
  assert.equal(parseAppOrigin("https://app.example.invalid"), "https://app.example.invalid");
  assert.equal(parseAppOrigin("https://app.example.invalid/"), "https://app.example.invalid");
  assert.equal(parseAppOrigin("HTTPS://App.Example.Invalid:443"), "https://app.example.invalid");
  assert.equal(parseAppOrigin("https://localhost.example.invalid"), "https://localhost.example.invalid");
  assert.equal(parseAppOrigin("https://pima-api-993730841831.us-central1.run.app"), "https://pima-api-993730841831.us-central1.run.app");
  assert.equal(parseAppOrigin("http://localhost:8080", { allowLocal: true }), "http://localhost:8080");
  for (const bad of [
    "http://localhost:8080",
    "https://localhost",
    "https://127.0.0.1",
    "https://0x7f.1",
    "https://[::1]",
    "https://app",
    "https://app.example.invalid.",
    "https://*.example.invalid",
    "https://app.localhost",
    "https://localhost.localdomain",
    "https://app.local",
    "https://foo.internal",
    "https://router.home.arpa",
    'https://a"b.example.invalid',
    "app.example.invalid",
    "http://app.example.invalid",
    "https://app.example.invalid/path",
    "https://app.example.invalid/?x=1",
    "https://app.example.invalid/#x",
    "https://user:pw@app.example.invalid",
    "ftp://app.example.invalid",
    "javascript:alert(1)",
  ]) {
    assert.throws(() => parseAppOrigin(bad), /PUBLIC_SANTAN_APP_ORIGIN/, bad);
  }
});

test("parseOffer accepts the product's offer and refuses anything else", () => {
  assert.ok(offer);
  assert.equal(offer.pricesKnown, true);
  assert.equal(offer.testSite, true);
  assert.equal(offer.signupOpen, true);
  assert.deepEqual(offer.defaults, { seats: 1, viewers: 0, term: "monthly" });
  assert.equal(offer.terms.yearly.trial.period, 14);
  assert.equal(parseOffer(null), null);
  assert.equal(parseOffer("x"), null);
  assert.equal(parseOffer({}), null);
  assert.equal(parseOffer({ terms: { monthly: { lines: [] } } }), null);
  assert.equal(parseOffer({ terms: { monthly: { lines: "x" }, yearly: { lines: [] } } }), null);
  const bare = parseOffer({ terms: { monthly: { lines: [] }, yearly: { lines: [] } } });
  assert.equal(bare.pricesKnown, false);
  assert.equal(bare.signupOpen, true);
  assert.equal(parseOffer({ ...raw, signupOpen: false }).signupOpen, false);
  assert.deepEqual(bare.defaults, { seats: 1, viewers: 0, term: "monthly" });
});

test("resolveArithmetic needs every member", () => {
  assert.ok(api);
  assert.equal(resolveArithmetic({}), null);
  assert.equal(resolveArithmetic(null), null);
  const { trialWords: _drop, ...partial } = globalThis.SantanOffer;
  assert.equal(resolveArithmetic({ SantanOffer: partial }), null);
  assert.equal(resolveArithmetic({ SantanOffer: { ...globalThis.SantanOffer, MAX_SEATS: "1000" } }), null);
});

test("cardModel with the offer: 1 seat, monthly", () => {
  const m = cardModel({ offer, api, originSet: true, chosen: { seats: "1", viewers: "0", term: "monthly" } });
  assert.deepEqual(
    m.rows.map((r) => [r.kind, r.quantity, r.amount]),
    // The $0.00 plan line is not shown.
    [["light-scheduler", "1 seat × $40.00", "$40.00"]],
  );
  assert.equal(m.total, "$40.00 a month");
  assert.equal(m.totalNote, "plus any tax");
  assert.equal(m.saving, "– save 20% ($96.00)");
  assert.equal(m.pricesNote, null);
  assert.equal(m.demo, "Starts with a 14-day Demo when you subscribe: nothing is charged until it ends, and you can cancel before then.");
  assert.equal(m.button, "Start your 14-day Demo");
  assert.equal(m.pickNote, "Each full seat brings 3 Viewer seats at no charge.");
  assert.equal(m.signupClosed, false);
  assert.equal(m.testSite, true);
  assert.equal(m.error, null);
  assert.equal(m.status, "1 Light Scheduler seat, 0 extra Viewer seats, billed monthly: $40.00 a month, plus any tax.");
});

test("cardModel with the offer: 3 seats, 2 Viewers, yearly", () => {
  const m = cardModel({ offer, api, originSet: true, chosen: { seats: "3", viewers: "2", term: "yearly" } });
  assert.deepEqual(
    m.rows.map((r) => [r.kind, r.quantity, r.amount]),
    [
      ["light-scheduler", "3 seats × $384.00", "$1,152.00"],
      ["viewer", "2 seats × $90.00", "$180.00"],
    ],
  );
  assert.equal(m.total, "$1,332.00 a year ($111.00 a month)");
  // 12 x (3 x 40 + 2 x 10) = 1,680; less 1,332 = 348; 348 / 1680 = 20.7% -> 20.
  assert.equal(m.saving, "– save 20% ($348.00)");
});

test("cardModel marks a count out of range and shows no amounts for it", () => {
  const m = cardModel({ offer, api, originSet: true, chosen: { seats: "0", viewers: "", term: "monthly" } });
  assert.equal(m.invalid.seats, true);
  assert.equal(m.invalid.viewers, true);
  assert.equal(m.seats, 1);
  assert.match(m.error, /from 1 to 1000/);
  assert.equal(m.status, m.error);
  const big = cardModel({ offer, api, originSet: true, chosen: { seats: "1001", viewers: "0" } });
  assert.equal(big.invalid.seats, true);
  assert.equal(big.seats, 1000);
  for (const chosen of [
    { seats: "0", viewers: "", term: "monthly" },
    { seats: "5000", viewers: "0", term: "yearly" },
    { seats: "", viewers: "0" },
    { seats: "2.5", viewers: "0" },
    { seats: "2", viewers: "-2" },
  ]) {
    const bad = cardModel({ offer, api, originSet: true, chosen });
    assert.ok(bad.invalid.seats || bad.invalid.viewers, JSON.stringify(chosen));
    assert.equal(bad.total, null, JSON.stringify(chosen));
    assert.equal(bad.saving, null, JSON.stringify(chosen));
    assert.ok(bad.rows.every((r) => r.amount === "" && r.quantity === ""), JSON.stringify(chosen));
  }
});

test("cardModel without the offer: no amounts, 30-day", () => {
  for (const input of [
    { offer: null, api, originSet: true, chosen: {} },
    { offer: null, api: null, originSet: true, chosen: {} },
  ]) {
    const m = cardModel(input);
    assert.ok(m.rows.every((r) => r.amount === ""));
    assert.equal(m.total, null);
    assert.equal(m.saving, null);
    assert.equal(m.pricesNote, "Prices are shown after sign-up.");
    assert.equal(m.button, "Start your 30-day Demo");
    assert.equal(m.demo, "Starts with a 30-day Demo when you subscribe: nothing is charged until it ends, and you can cancel before then.");
  }
});

test("cardModel with the offer but not billing-offer.js: no amounts, Chargebee's Demo", () => {
  const m = cardModel({ offer, api: null, originSet: true, chosen: { seats: "2", viewers: "1" } });
  assert.ok(m.rows.every((r) => r.amount === ""));
  assert.equal(m.total, null);
  assert.deepEqual(m.rows.map((r) => [r.name, r.quantity]), [["Light Scheduler", "2 seats"], ["Viewer seat", "1 seat"]]);
  assert.equal(m.button, "Start your 14-day Demo");
  const noTrial = cardModel({
    offer: { ...offer, terms: { ...offer.terms, monthly: { ...offer.terms.monthly, trial: null } } },
    api: null,
    originSet: true,
    chosen: {},
  });
  assert.equal(noTrial.demo, null);
  assert.equal(noTrial.button, "Create your account");
});

test("cardModel: Chargebee not read (pricesKnown false, no trials) still promises the Demo", () => {
  const unread = {
    ...offer,
    pricesKnown: false,
    terms: {
      monthly: { ...offer.terms.monthly, trial: null },
      yearly: { ...offer.terms.yearly, trial: null },
    },
  };
  for (const a of [api, null]) {
    const m = cardModel({ offer: unread, api: a, originSet: true, chosen: {} });
    assert.equal(m.button, "Start your 30-day Demo");
    assert.equal(m.total, null);
  }
});

test("localTrialWords and the product's trialWords", () => {
  assert.equal(localTrialWords({ period: 14, unit: "day" }), "14-day");
  assert.equal(localTrialWords({ period: 1, unit: "month" }), "1-month");
  assert.equal(localTrialWords({ period: 2, unit: "week" }), "2-week");
  assert.equal(localTrialWords({ period: 2, unit: "fortnight" }), "");
  assert.equal(localTrialWords(null), "");
  // The product words a week as "year"; the card keeps Chargebee's length.
  const weeks = { ...offer, terms: { ...offer.terms, monthly: { ...offer.terms.monthly, trial: { period: 2, unit: "week" } } } };
  assert.equal(cardModel({ offer: weeks, api, originSet: true, chosen: {} }).button, "Start your 2-week Demo");
});

test("cardModel: Viewer seats per full seat from the offer, a saving under 1%, another currency", () => {
  assert.equal(cardModel({ offer: { ...offer, perSeat: 5 }, api, originSet: true, chosen: {} }).pickNote,
    "Each full seat brings 5 Viewer seats at no charge.");
  const unit = (t, c) => ({ ...t, units: { ...t.units, "light-scheduler": { ...t.units["light-scheduler"], unit: c } } });
  const thin = { ...offer, terms: { monthly: unit(offer.terms.monthly, 4000), yearly: unit(offer.terms.yearly, 47900) } };
  // 12 x 40 = 480; less 479 = 1; 1 / 480 = 0.2% -> 0.
  assert.equal(cardModel({ offer: thin, api, originSet: true, chosen: { term: "yearly" } }).saving, "– save $1.00");
  const euros = cardModel({ offer: { ...offer, currency: "EUR" }, api, originSet: true, chosen: {} });
  assert.equal(euros.total, null);
  assert.ok(euros.rows.every((r) => r.amount === ""));
});

test("cardModel: prices not known, a returning or unknown Demo, sign-up closed, origin unset", () => {
  const unknown = cardModel({ offer: { ...offer, pricesKnown: false }, api, originSet: true, chosen: {} });
  assert.equal(unknown.total, null);
  assert.equal(unknown.pricesNote, "Prices are shown after sign-up.");
  assert.ok(unknown.rows.every((r) => r.amount === ""));
  const demoUnknown = cardModel({ offer: { ...offer, demoUnknown: true }, api, originSet: true, chosen: {} });
  assert.equal(demoUnknown.demo, "Whether the subscription starts with a Demo is shown after sign-up.");
  assert.equal(demoUnknown.button, "Create your account");
  const returning = cardModel({ offer: { ...offer, returning: true }, api, originSet: true, chosen: {} });
  assert.equal(returning.demo, "Billing starts when you subscribe: there is no Demo.");
  assert.equal(returning.button, "Create your account");
  const noTrial = cardModel({
    offer: { ...offer, terms: { ...offer.terms, monthly: { ...offer.terms.monthly, trial: null } } },
    api,
    originSet: true,
    chosen: {},
  });
  assert.equal(noTrial.demo, null);
  assert.equal(noTrial.button, "Create your account");
  const closed = cardModel({ offer: { ...offer, signupOpen: false }, api, originSet: true, chosen: {} });
  assert.equal(closed.signupClosed, true);
  const unset = cardModel({ offer: null, api: null, originSet: false, chosen: {} });
  assert.equal(unset.signupClosed, true);
  assert.equal(unset.testSite, false);
});

test("cardModel survives an arithmetic that throws or returns nonsense", () => {
  const broken = { ...api, pick: () => { throw new Error("x"); }, trialWords: () => "<b>soon</b>" };
  const m = cardModel({ offer, api: broken, originSet: true, chosen: { seats: "2" } });
  assert.equal(m.total, null);
  // The product's words refused: Chargebee's length, worded by the site.
  assert.equal(m.button, "Start your 14-day Demo");
  assert.equal(m.seats, 2);
});

test("cardModel without per-seat units: the offer's own lines at the defaults only", () => {
  const noUnits = {
    ...offer,
    terms: {
      monthly: { ...offer.terms.monthly, units: null },
      yearly: { ...offer.terms.yearly, units: null },
    },
  };
  const atDefaults = cardModel({ offer: noUnits, api, originSet: true, chosen: { seats: "1", viewers: "0", term: "monthly" } });
  assert.equal(atDefaults.total, "$40.00 a month");
  assert.deepEqual(atDefaults.rows.map((r) => r.amount), ["$40.00"]);
  assert.equal(atDefaults.saving, "– save 20% ($96.00)");
  const changed = cardModel({ offer: noUnits, api, originSet: true, chosen: { seats: "3", viewers: "0", term: "monthly" } });
  assert.equal(changed.total, null);
  assert.equal(changed.saving, null);
  assert.ok(changed.rows.every((r) => r.amount === ""));
  assert.equal(changed.pricesNote, "Prices are shown after sign-up.");
});
