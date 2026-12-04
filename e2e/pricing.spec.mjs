// KAN-285: the pricing card in a browser. Optional; not in CI or package.json.
//
//   PUBLIC_SANTAN_APP_ORIGIN=https://app.example.invalid npm run build
//   npx astro preview --port 4321 &
//   npm install --no-save @playwright/test@1.65.0   # once; GR1: a test tool, never shipped
//   npx playwright install chromium                 # once: the browser itself
//   npx playwright test e2e
//
// The application is never reached: its offer and billing-offer.js are routed
// to test/fixtures (billing-offer.cjs is the product's own file, pinned by
// test/pricing-model.test.mjs), and its sign-up page to a placeholder. The
// offer answers CORS as the product does: the request's own Origin, never *.
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

const ORIGIN = "https://app.example.invalid";
const BASE = process.env.PREVIEW_URL || "http://localhost:4321";
const offer = readFileSync(new URL("../test/fixtures/offer.json", import.meta.url), "utf8");
const stub = readFileSync(new URL("../test/fixtures/billing-offer.cjs", import.meta.url), "utf8");

async function stubApp(page, { offerStatus = 200 } = {}) {
  await page.route(`${ORIGIN}/api/public/offer`, (route) => {
    const origin = route.request().headers()["origin"];
    return offerStatus === 200
      ? route.fulfill({
          status: 200,
          contentType: "application/json",
          body: offer,
          headers: origin === new URL(BASE).origin ? { "access-control-allow-origin": origin, vary: "Origin" } : { vary: "Origin" },
        })
      : route.fulfill({ status: offerStatus, body: "" });
  });
  await page.route(`${ORIGIN}/billing-offer.js`, (route) =>
    route.fulfill({ status: 200, contentType: "text/javascript", body: stub }),
  );
  await page.route(`${ORIGIN}/signup.html**`, (route) =>
    route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>Sign up</title><h1>Sign up</h1>" }),
  );
}

test("amounts, saving and Chargebee's Demo length from the offer", async ({ page }) => {
  await stubApp(page);
  await page.goto(`${BASE}/pricing`);
  const card = page.locator(".subscription-card");
  await expect(card.locator("[data-card-submit]")).toHaveText("Start your 14-day Demo");
  await expect(card.locator("[data-card-total-amount]")).toContainText("$40.00 a month");
  await expect(card.locator("[data-card-demo]")).toHaveText(/^Starts with a 14-day Demo when you subscribe/);
  await expect(card.locator("[data-card-test]")).toBeVisible();
  await expect(card.locator("[data-card-prices]")).toBeHidden();

  await page.getByLabel("Light Scheduler seats").fill("3");
  await page.getByLabel("Yearly").check();
  await expect(card.locator("[data-card-total-amount]")).toContainText("$1,152.00 a year ($96.00 a month)");
  await expect(card.locator("[data-card-saving]")).toHaveText(" – save 20% ($288.00)");
  await expect(card.locator('[data-card-lines] tr[data-line="light-scheduler"]')).toContainText("3 seats × $384.00");
  await expect(card.locator("[data-card-status]")).toHaveText(/3 Light Scheduler seats, 0 extra Viewer seats, billed yearly/);

  await card.locator("[data-card-submit]").click();
  await expect(page).toHaveURL(`${ORIGIN}/signup.html?seats=3&viewers=0&term=yearly`);
});

test("a count out of range is marked and the form is not sent", async ({ page }) => {
  await stubApp(page);
  await page.goto(`${BASE}/pricing`);
  const seats = page.getByLabel("Light Scheduler seats");
  await expect(page.locator("[data-card-submit]")).toHaveText("Start your 14-day Demo");
  await seats.fill("0");
  await expect(seats).toHaveAttribute("aria-invalid", "true");
  await expect(page.locator("[data-card-error]")).toHaveText("Light Scheduler seats must be a whole number from 1 to 1000.");
  await page.locator("[data-card-submit]").click();
  await expect(page).toHaveURL(`${BASE}/pricing`);
});

test("offer switched off: no amounts, 30-day, the form still goes to sign-up", async ({ page }) => {
  await stubApp(page, { offerStatus: 404 });
  await page.goto(`${BASE}/pricing`);
  const card = page.locator(".subscription-card");
  await expect(card.locator("[data-card-prices]")).toHaveText("Prices are shown after sign-up.");
  await expect(card.locator("[data-card-submit]")).toHaveText("Start your 30-day Demo");
  await expect(card.locator("[data-card-total]")).toBeHidden();
  await card.locator("[data-card-submit]").click();
  await expect(page).toHaveURL(`${ORIGIN}/signup.html?seats=1&viewers=0&term=monthly`);
});

test("the header: Sign in and the Demo button to /pricing", async ({ page }) => {
  await stubApp(page);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${BASE}/`);
  const nav = page.locator(".nav-desktop");
  await expect(nav.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", `${ORIGIN}/`);
  await expect(nav.getByRole("link", { name: "Start your 30-day Demo" })).toHaveAttribute("href", "/pricing");
  await expect(nav.getByRole("link", { name: "Pricing" })).toHaveAttribute("href", "/pricing");
});

test("on /pricing the header's button and The Demo say what the card says", async ({ page }) => {
  await stubApp(page);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${BASE}/pricing`);
  const cta = page.locator(".nav-desktop [data-header-demo]");
  await expect(cta).toHaveText("Start your 14-day Demo");
  await expect(cta).toHaveAttribute("href", "#subscription-heading");
  await expect(page.locator("[data-demo-note]")).toHaveText(/^Starts with a 14-day Demo/);
});

test("a count typed with leading zeros goes to sign-up as the number priced; 1e3 is stopped", async ({ page }) => {
  await stubApp(page);
  await page.goto(`${BASE}/pricing`);
  const card = page.locator(".subscription-card");
  await expect(card.locator("[data-card-submit]")).toHaveText("Start your 14-day Demo");
  const seats = page.getByLabel("Light Scheduler seats");
  await seats.fill("1e3");
  await card.locator("[data-card-submit]").click();
  await expect(page).toHaveURL(`${BASE}/pricing`);
  await expect(card.locator("[data-card-error]")).toBeVisible();
  await seats.fill("002");
  await card.locator("[data-card-submit]").click();
  await expect(page).toHaveURL(`${ORIGIN}/signup.html?seats=2&viewers=0&term=monthly`);
});

test("phones: no sideways scroll once prices load; the menu opens full width", async ({ page }) => {
  await stubApp(page);
  for (const width of [320, 375]) {
    await page.setViewportSize({ width, height: 700 });
    await page.goto(`${BASE}/pricing`);
    const card = page.locator(".subscription-card");
    await page.getByLabel("Light Scheduler seats").fill("3");
    await page.getByLabel("Extra Viewer seats").fill("2");
    await page.getByLabel("Yearly").check();
    await expect(card.locator("[data-card-total-amount]")).toContainText("a year");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, `width ${width}`).toBeLessThanOrEqual(0);
    await page.locator(".nav-disclosure summary").click();
    const nav = page.locator(".nav-disclosure nav");
    const box = await nav.boundingBox();
    expect(box.width, `menu width at ${width}`).toBeGreaterThanOrEqual(width - 1);
    const header = await page.locator(".site-header").boundingBox();
    expect(header.height, `header height at ${width}`).toBeLessThan(80);
  }
});

test("tablet widths use the menu; the desktop nav sits on one line from 64rem", async ({ page }) => {
  await stubApp(page);
  for (const width of [768, 900]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(`${BASE}/`);
    await expect(page.locator(".nav-disclosure")).toBeVisible();
  }
  await page.setViewportSize({ width: 1024, height: 800 });
  await page.goto(`${BASE}/`);
  const header = await page.locator(".site-header").boundingBox();
  expect(header.height).toBeLessThan(90);
});
