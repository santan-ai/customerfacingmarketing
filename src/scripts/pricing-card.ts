/**
 * The pricing card in the browser (KAN-285). The card's HTML works without
 * this: a GET form to {origin}/signup.html. This adds the lines, amounts,
 * total, yearly saving and the Demo's length, from the product only:
 *
 *   GET {origin}/api/public/offer   the offer, Chargebee's names and prices
 *   {origin}/billing-offer.js       window.SantanOffer, the arithmetic
 *
 * Both are asked at once, each given 5 seconds; either failing leaves the
 * card as it is, without amounts. No credentials are sent with the fetch.
 * The browser may keep the offer as long as the product says (Cache-Control:
 * five minutes, or one when Chargebee gave no prices), so a page view does
 * not always ask the application again.
 * Everything Chargebee wrote goes into the page as text (textContent), never
 * as HTML. No third-party script: both come from the Santan application.
 */
import {
  cardModel,
  choiceFromSearch,
  parseOffer,
  resolveArithmetic,
  WORDS,
  type CardModel,
  type Offer,
  type SantanOfferApi,
} from "./pricing-model";

const TIMEOUT_MS = 5000;
const STATUS_DELAY_MS = 400;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const el = document.createElement("script");
    const timer = window.setTimeout(() => reject(new Error("timed out")), TIMEOUT_MS);
    el.src = src;
    el.async = true;
    el.referrerPolicy = "no-referrer";
    el.onload = () => {
      window.clearTimeout(timer);
      resolve();
    };
    el.onerror = () => {
      window.clearTimeout(timer);
      reject(new Error("did not load"));
    };
    document.head.appendChild(el);
  });
}

async function fetchOffer(origin: string): Promise<Offer | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${origin}/api/public/offer`, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!res.ok) return null;
    return parseOffer(await res.json());
  } finally {
    window.clearTimeout(timer);
  }
}

function q<T extends Element>(root: ParentNode, selector: string): T | null {
  return root.querySelector<T>(selector);
}

function cell(text: string): HTMLTableCellElement {
  const td = document.createElement("td");
  td.textContent = text;
  return td;
}

function render(card: HTMLElement, form: HTMLFormElement, m: CardModel): void {
  const body = q<HTMLTableSectionElement>(card, "[data-card-lines]");
  if (body) {
    const rows = m.rows.map((r) => {
      const tr = document.createElement("tr");
      tr.dataset.line = r.kind;
      const name = document.createElement("td");
      const b = document.createElement("b");
      b.textContent = r.name;
      name.appendChild(b);
      if (r.description) {
        const desc = document.createElement("div");
        desc.className = "subscription-desc";
        desc.textContent = r.description;
        name.appendChild(desc);
      }
      tr.append(name, cell(r.quantity), cell(r.amount));
      return tr;
    });
    body.replaceChildren(...rows);
  }

  const foot = q<HTMLElement>(card, "[data-card-total]");
  const totalCell = q<HTMLElement>(card, "[data-card-total-amount]");
  if (foot && totalCell) {
    foot.hidden = m.total === null;
    totalCell.textContent = m.total ?? "";
    if (m.total && m.totalNote) {
      const tax = document.createElement("span");
      tax.className = "subscription-tax";
      tax.textContent = m.totalNote;
      totalCell.appendChild(tax);
    }
  }

  const prices = q<HTMLElement>(card, "[data-card-prices]");
  if (prices) {
    prices.hidden = m.pricesNote === null;
    prices.textContent = m.pricesNote ?? "";
  }

  const seats = form.elements.namedItem("seats");
  const viewers = form.elements.namedItem("viewers");
  if (seats instanceof HTMLInputElement) {
    seats.min = String(m.seatsMin);
    seats.max = String(m.maxSeats);
    seats.setAttribute("aria-invalid", String(m.invalid.seats));
  }
  if (viewers instanceof HTMLInputElement) {
    viewers.min = String(m.viewersMin);
    viewers.max = String(m.maxSeats);
    viewers.setAttribute("aria-invalid", String(m.invalid.viewers));
  }

  const set = (selector: string, text: string | null): void => {
    const el = q<HTMLElement>(card, selector);
    if (!el) return;
    el.textContent = text ?? "";
    el.hidden = text === null;
  };
  set("[data-card-pick-note]", m.pickNote);
  set("[data-card-error]", m.error);
  set("[data-card-demo]", m.demo);
  set("[data-card-closed]", m.signupClosed ? WORDS.signupClosed : null);
  set("[data-card-test]", m.testSite ? WORDS.testSite : null);
  const saving = q<HTMLElement>(card, "[data-card-saving]");
  if (saving) saving.textContent = m.saving ? ` ${m.saving}` : "";

  const submit = q<HTMLButtonElement>(card, "[data-card-submit]");
  if (submit) {
    submit.textContent = m.button;
    submit.disabled = m.signupClosed;
  }

  // The rest of /pricing says the same about the Demo as the card: the
  // header's button and "The Demo" (hidden when the offer says there is none).
  for (const a of Array.from(document.querySelectorAll<HTMLElement>("[data-header-demo]"))) {
    a.textContent = m.button;
  }
  const note = document.querySelector<HTMLElement>("[data-demo-note]");
  const section = document.querySelector<HTMLElement>("[data-demo-section]");
  if (note) note.textContent = m.demo ?? "";
  if (section) section.hidden = m.demo === null;
}

function chosenFrom(form: HTMLFormElement): { seats: string; viewers: string; term: string } {
  const data = new FormData(form);
  return {
    seats: String(data.get("seats") ?? ""),
    viewers: String(data.get("viewers") ?? ""),
    term: String(data.get("term") ?? ""),
  };
}

function setChoice(
  form: HTMLFormElement,
  choice: { seats?: number; viewers?: number; term?: string },
): void {
  const seats = form.elements.namedItem("seats");
  const viewers = form.elements.namedItem("viewers");
  if (seats instanceof HTMLInputElement && typeof choice.seats === "number") {
    seats.value = String(choice.seats);
  }
  if (viewers instanceof HTMLInputElement && typeof choice.viewers === "number") {
    viewers.value = String(choice.viewers);
  }
  if (choice.term === "monthly" || choice.term === "yearly") {
    const radio = form.querySelector<HTMLInputElement>(`input[name="term"][value="${choice.term}"]`);
    if (radio) radio.checked = true;
  }
}

/**
 * Whether the inputs already hold something other than the page's defaults:
 * a choice the browser restored on Back or reload, which the offer's defaults
 * must not overwrite.
 */
function restored(form: HTMLFormElement): boolean {
  for (const el of Array.from(form.elements)) {
    if (!(el instanceof HTMLInputElement)) continue;
    if (el.type === "radio" ? el.checked !== el.defaultChecked : el.value !== el.defaultValue) return true;
  }
  return false;
}

export function start(): void {
  const card = document.querySelector<HTMLElement>(".subscription-card[data-origin]");
  const form = card ? q<HTMLFormElement>(card, "form[data-card-form]") : null;
  const origin = card?.dataset.origin;
  if (!card || !form || !origin) return;

  let offer: Offer | null = null;
  let api: SantanOfferApi | null = null;
  let touched = restored(form);
  let statusTimer: number | undefined;
  const status = q<HTMLElement>(card, "[data-card-status]");

  const update = (announce: boolean): void => {
    const m = cardModel({ offer, api, originSet: true, chosen: chosenFrom(form) });
    render(card, form, m);
    if (announce && status) {
      window.clearTimeout(statusTimer);
      statusTimer = window.setTimeout(() => {
        status.textContent = m.status;
      }, STATUS_DELAY_MS);
    }
  };

  const onEdit = (): void => {
    touched = true;
    update(true);
  };
  form.addEventListener("input", onEdit);
  form.addEventListener("change", onEdit);

  // Sign-up reads only what the product's choice() accepts (1 to 4 digits, in
  // range). The browser lets "1e3" through and sends "01000" as typed, so a
  // count the card marks invalid stops the form, and a valid one goes as the
  // number the card priced.
  form.addEventListener("submit", (event) => {
    const m = cardModel({ offer, api, originSet: true, chosen: chosenFrom(form) });
    if (m.error) {
      event.preventDefault();
      render(card, form, m);
      if (status) status.textContent = m.error;
      const bad = form.elements.namedItem(m.invalid.seats ? "seats" : "viewers");
      if (bad instanceof HTMLInputElement) bad.focus();
      return;
    }
    setChoice(form, { seats: m.seats, viewers: m.viewers });
  });

  // A choice in the address (?seats=&viewers=&term=) at once, before the
  // offer: what it names is kept when the offer's defaults arrive.
  const fromAddress = touched ? {} : choiceFromSearch(window.location.search);
  setChoice(form, fromAddress);

  // The static rows follow the inputs at once (a restored choice included),
  // before the offer arrives.
  update(false);

  void Promise.allSettled([fetchOffer(origin), loadScript(`${origin}/billing-offer.js`)]).then(
    ([offerResult]) => {
      offer = offerResult.status === "fulfilled" ? offerResult.value : null;
      api = resolveArithmetic(window);
      if (!touched && offer) {
        // The offer's defaults, except where the address chose.
        setChoice(form, { ...offer.defaults, ...fromAddress });
      }
      update(false);
    },
  );
}
