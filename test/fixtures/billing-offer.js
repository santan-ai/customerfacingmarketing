/*
 * A TEST STUB of the product's {origin}/billing-offer.js (KAN-285). Not served
 * by this site and not the product's file: it implements the contract fixed
 * on the product side (register 33 D191 row 25) with the formulas of
 * api/public/admin.js (billPick, billLines, billSaving, money) so the tests
 * can check the card against them. Used by test/pricing-model.test.mjs and,
 * as a route, by e2e/pricing.spec.mjs.
 */
(function (g) {
  var MAX_SEATS = 1000;
  function money(cents) {
    if (cents === null || cents === undefined || !isFinite(cents)) return '';
    var p = (Math.round(cents) / 100).toFixed(2).split('.');
    return '$' + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + p[1];
  }
  function pick(O, S, chosen) {
    var full = 0, otherFull = 0, vUsed = 0, per = (O && O.perSeat) || 3;
    var U = S && S.billing && S.billing.inUse;
    if (U) { full = U.full || 0; otherFull = U.otherFull || 0; vUsed = U.viewers || 0; per = U.perSeat || per; }
    var d = (O && O.defaults) || {};
    var start = { seats: d.seats || 1, viewers: d.viewers || 0 };
    var c = chosen || {};
    var seatsMin = Math.max(1, full);
    var seats = Math.min(MAX_SEATS, Math.max(seatsMin, c.seats === undefined ? start.seats : c.seats));
    var viewersMin = Math.max(0, vUsed - per * (seats + otherFull));
    var viewers = Math.min(MAX_SEATS, Math.max(viewersMin, c.viewers === undefined ? start.viewers : c.viewers));
    return { seats: seats, seatsMin: seatsMin, viewers: viewers, viewersMin: viewersMin, inUse: full, held: !U || U.held !== false, vUsed: vUsed, per: per };
  }
  function lines(T, P) {
    var out = [];
    T.lines.forEach(function (l) { if (l.kind === 'plan') out.push(l); });
    var U = T.units || {};
    [['light-scheduler', P.seats], ['viewer', P.viewers]].forEach(function (k) {
      var u = U[k[0]];
      if (!u || (k[0] === 'viewer' && !k[1])) return;
      out.push({ kind: k[0], name: u.name, description: u.description, quantity: k[1], unit: u.unit,
                 amount: u.unit === null ? null : u.unit * k[1] });
    });
    var known = out.every(function (l) { return l.amount !== null; });
    return { lines: out, total: known ? out.reduce(function (a, l) { return a + l.amount; }, 0) : null };
  }
  function saving(O, P) {
    var m = O.terms.monthly, y = O.terms.yearly;
    if (!m || !y || !m.period || !y.period || m.period.period !== 1 || m.period.unit !== 'month'
        || y.period.period !== 1 || y.period.unit !== 'year') return null;
    var mt = lines(m, P).total, yt = lines(y, P).total;
    if (mt === null || yt === null) return null;
    var twelve = 12 * mt, amount = twelve - yt;
    return amount > 0 && twelve > 0 ? { amount: amount, pct: Math.floor(amount * 100 / twelve) } : null;
  }
  function choice(search) {
    var q = new URLSearchParams(search || '');
    var out = {};
    ['seats', 'viewers'].forEach(function (k) {
      var v = q.get(k);
      if (v !== null && /^\d{1,7}$/.test(v)) out[k] = Number(v);
    });
    var t = q.get('term');
    if (t === 'monthly' || t === 'yearly') out.term = t;
    return out;
  }
  function trialWords(trial) {
    if (!trial || !(trial.period > 0)) return '30-day';
    return trial.period + '-' + (trial.unit === 'day' ? 'day' : trial.unit === 'month' ? 'month' : 'year');
  }
  g.SantanOffer = { MAX_SEATS: MAX_SEATS, money: money, pick: pick, lines: lines, saving: saving, choice: choice, trialWords: trialWords };
})(typeof window !== 'undefined' ? window : globalThis);
