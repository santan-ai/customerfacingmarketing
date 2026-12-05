'use strict';
/* ====================================== THE SUBSCRIPTION CARD'S ARITHMETIC
   4 December 2026 -- 02 s3.1o s10 and s3.1r (register 33 D191 row 25;
   KAN-308, KAN-309). Moved, unchanged, out of admin.js (money, billPick,
   billLines, billSaving), so the Seats card and santan.ai's pricing work out
   the same lines, the same total and the same yearly saving from the same
   Chargebee unit prices. Drew, 3 December 2026: "Live prices"; and the
   website's call is to this file and to /api/public/offer.

   ONE FILE, TWO WAYS IN, NO BUILD STEP. A classic <script> on any origin
   defines one global, SantanOffer, and nothing else; require() in Node gets
   the same object (billing-offer.test.js proves both, and that the totals
   equal billing.js offerFrom's). It touches neither document nor fetch, and
   reads nothing but its arguments.

     window.SantanOffer = { MAX_SEATS, money, pick(O, S, chosen), lines(T, P),
                            saving(O, P), choice(search), trialWords(trial) }

   The names are the website's contract (Drew, 4 December 2026): do not
   rename them. */
(function (root, make) {
  var api = make();
  if (typeof module === 'object' && module && module.exports) module.exports = api;
  else root.SantanOffer = api;
}(typeof self !== 'undefined' ? self : this, function () {
  var MAX_SEATS = 1000;

  /* Cents as dollars, with thousands separators: 2499 -> "$24.99". */
  function money(cents) {
    if (cents === null || cents === undefined || !isFinite(cents)) return '';
    var p = (Math.round(cents) / 100).toFixed(2).split('.');
    return '$' + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + p[1];
  }

  /* THE ADMINISTRATOR PICKS THE SEATS -- 02 s3.1o s10 (register 33 D191 row
     16; KAN-278). 23 November 2026. Drew: "The user(admin) should be able to
     pick the number of seats they are subscribing to." Two number boxes on
     the card: Light Scheduler's full seats, from the seats in use (at least
     1), and Viewer seats bought on top of the 3 each full seat brings, from
     what the Viewer seats in use need. They start at what the account holds.
     The lines, the total and the yearly saving are worked out here from
     Chargebee's unit prices (offer.terms[t].units), asking nothing; the
     server checks the same limits (billing.js chooseSeats).
     4 December 2026 (KAN-308): what the boxes hold now comes in as `chosen`
     ({ seats, viewers }, either undefined), where admin.js read st.billSeats
     and st.billViewers; S may be null (santan.ai has no account). */
  function pick(O, S, chosen) {
    var C = chosen || {};
    var full = 0, otherFull = 0;
    ((S && S.holdings) || []).forEach(function (m) {
      if (m.module === 'light-scheduler') full = m.allocated; else otherFull += m.bought;
    });
    var V = (S && S.viewer) || {};
    var per = V.perSeat || 3, vUsed = V.used || 0;
    /* The server's own counts when it sent them (the fifth code review of
       PR #24, finding 1): Light Scheduler's seats are counted even while
       the module is not held -- a Demo ended unpaid keeps them -- as
       chooseSeats counts them, so the box never offers what is refused. */
    var U = S && S.billing && S.billing.inUse;
    if (U) { full = U.full || 0; otherFull = U.otherFull || 0; vUsed = U.viewers || 0; per = U.perSeat || per; }
    var start = { seats: 1, viewers: 0 };
    var T0 = O && O.terms && O.terms.monthly;
    ((T0 && T0.lines) || []).forEach(function (l) {
      if (l.kind === 'light-scheduler') start.seats = l.quantity;
      if (l.kind === 'viewer') start.viewers = l.quantity;
    });
    var seatsMin = Math.max(1, full);
    var seats = Math.min(MAX_SEATS, Math.max(seatsMin, C.seats === undefined ? start.seats : C.seats));
    var viewersMin = Math.max(0, vUsed - per * (seats + otherFull));
    var viewers = Math.min(MAX_SEATS, Math.max(viewersMin, C.viewers === undefined ? start.viewers : C.viewers));
    return { seats: seats, seatsMin: seatsMin, viewers: viewers, viewersMin: viewersMin, inUse: full, held: !U || U.held !== false, vUsed: vUsed, per: per };
  }

  /* A term's lines at the counts picked: the plan as Chargebee priced it,
     Light Scheduler at its seats, Viewer only when some are bought. */
  function lines(T, P) {
    var out = [];
    ((T && T.lines) || []).forEach(function (l) { if (l.kind === 'plan') out.push(l); });
    var U = (T && T.units) || {};
    [['light-scheduler', P.seats], ['viewer', P.viewers]].forEach(function (k) {
      var u = U[k[0]];
      if (!u || (k[0] === 'viewer' && !k[1])) return;
      out.push({ kind: k[0], name: u.name, description: u.description, quantity: k[1], unit: u.unit,
                 amount: u.unit === null ? null : u.unit * k[1] });
    });
    var known = out.every(function (l) { return l.amount !== null; });
    return { lines: out, total: known ? out.reduce(function (a, l) { return a + l.amount; }, 0) : null };
  }

  /* q30's saving, at the counts picked: 12 x the monthly total less the
     yearly, as a share of 12 x monthly rounded down (billing.js offerFrom). */
  function saving(O, P) {
    var m = O.terms.monthly, y = O.terms.yearly;
    if (!m || !y || !m.period || !y.period || m.period.period !== 1 || m.period.unit !== 'month'
        || y.period.period !== 1 || y.period.unit !== 'year') return null;
    var mt = lines(m, P).total, yt = lines(y, P).total;
    if (mt === null || yt === null) return null;
    var twelve = 12 * mt, amount = twelve - yt;
    return amount > 0 && twelve > 0 ? { amount: amount, pct: Math.floor(amount * 100 / twelve) } : null;
  }

  /* THE CHOICE MADE ON SANTAN.AI (KAN-309): ?seats=&viewers=&term= read from
     a query string, without URLSearchParams, so it runs on any page. Seats a
     whole number 1 to 1000, Viewer seats 0 to 1000, the term monthly or
     yearly; anything else is dropped (undefined), never guessed at. */
  function choice(search) {
    var out = { seats: undefined, viewers: undefined, term: undefined };
    var s = String(search || '');
    if (s.charAt(0) === '?') s = s.slice(1);
    s.split('&').forEach(function (kv) {
      if (!kv) return;
      var i = kv.indexOf('=');
      var k = i < 0 ? kv : kv.slice(0, i), v = i < 0 ? '' : kv.slice(i + 1);
      try { k = decodeURIComponent(k.replace(/\+/g, ' ')); v = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) { return; }
      if (k === 'seats' && /^\d{1,4}$/.test(v) && +v >= 1 && +v <= MAX_SEATS) out.seats = +v;
      if (k === 'viewers' && /^\d{1,4}$/.test(v) && +v <= MAX_SEATS) out.viewers = +v;
      if (k === 'term' && (v === 'monthly' || v === 'yearly')) out.term = v;
    });
    return out;
  }

  /* The Demo's length in the words the Seats card uses: "30-day",
     "1-month", "1-year". Chargebee's own length (Drew, 3 December 2026:
     "Use Chargebee's length"); empty when there is none. */
  function trialWords(trial) {
    /* A unit it does not know, or a length that is not a whole number, is
       left unsaid rather than misnamed (the review of PR #39). */
    var units = { day: 'day', month: 'month', year: 'year' };
    if (!trial || !Number.isInteger(trial.period) || trial.period < 1 || !units[trial.unit]) return '';
    return trial.period + '-' + units[trial.unit];
  }

  return { MAX_SEATS: MAX_SEATS, money: money, pick: pick, lines: lines, saving: saving, choice: choice, trialWords: trialWords };
}));
