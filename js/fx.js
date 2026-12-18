// fx: a small moving picture for every shop kind (FACTS_ADD A17).
// The picture also tells the state of the shop: off (grey, still), warm (reservations from half of
// the shop's own number: a low fire or one thin steam curl), on (the 20:30 result says it opens).
// Only transform and opacity move (css/fx.css). Words for screen readers live in A.copy.fx.
(function (A) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const KINDS = ['food', 'cafe', 'dessert', 'goods'];
  const STATES = ['off', 'warm', 'on'];

  // ---------- pure logic (tested in tests/fx.test.js) ----------
  // Before the result: warm (a small living fire) from half of the number the shop asks for, else off.
  // After the result: on when the result opens the shop, off when it does not.
  function stateOf(n, m, result, id) {
    if (result && Array.isArray(result.open)) return result.open.map(String).indexOf(String(id)) >= 0 ? 'on' : 'off';
    const need = Math.max(1, m | 0);
    return (n | 0) * 2 >= need ? 'warm' : 'off';
  }
  // Share of the bar the ember sits on: 0..1
  const shareOf = (n, m) => (m > 0 ? Math.max(0, Math.min(1, n / m)) : 0);
  // Staggered start of the ignite moment: 60 ms apart
  const igniteDelay = (i) => Math.max(0, i | 0) * 60;

  // ---------- drawing ----------
  // Every moving part gets its own period (1.1 to 2.3 s) and phase, so that nothing moves in step
  const P = {
    flame: [[1.3, -0.2], [1.7, -0.9], [1.1, -0.5]],
    steam: [[2.1, 0], [1.8, -0.7], [2.3, -1.4]],
    spark: [[1.6, -0.3], [2.2, -1.1]],
    ember: [[1.9, 0], [1.4, -0.6], [2.0, -1.2]]
  };
  function el(tag, attrs) {
    const n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach((k) => n.setAttribute(k, attrs[k]));
    return n;
  }
  function moving(cls, d, kind, i) {
    const n = el('path', { class: cls, d });
    const t = P[kind][i % P[kind].length];
    n.setAttribute('style', '--fx-d:' + t[0] + 's;--fx-p:' + t[1] + 's');
    return n;
  }
  const line = (d) => el('path', { class: 'fx-ink', d });
  const r1 = (v) => Math.round(v * 100) / 100;
  // A flame tongue with its base at (x, y) and height h
  // The tip leans a little to the right and comes to a point, so it reads as fire, not as a drop
  function tongue(x, y, h) {
    const w = h * 0.34;
    const tx = r1(x + w * 0.22);
    const ty = r1(y - h);
    return 'M' + x + ' ' + y +
      'C' + r1(x - w * 1.15) + ' ' + r1(y - h * 0.3) + ' ' + r1(x - w * 0.75) + ' ' + r1(y - h * 0.7) + ' ' + tx + ' ' + ty +
      'C' + r1(x + w * 0.75) + ' ' + r1(y - h * 0.62) + ' ' + r1(x + w * 1.15) + ' ' + r1(y - h * 0.28) + ' ' + x + ' ' + y + 'z';
  }
  // A four-point sparkle around (x, y) with radius r
  const sparkle = (x, y, r) => 'M' + x + ' ' + (y - r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y +
    'Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'z';

  const DRAW = {
    // A charcoal grill house: brazier with charcoal, a grill across the top, three pieces of meat,
    // three flame tongues rising between them
    food(g) {
      // meat: a flat slice with a softly waved top, lying on the grill
      const meat = (x) => 'M' + (x + 1.25) + ' 20.75h6.5a1.25 1.25 0 0 1 1.25 1.25v2.5h-9v-2.5a1.25 1.25 0 0 1 1.25-1.25z';
      g.append(
        moving('fx-fire fx-flame', tongue(24, 22, 19), 'flame', 1),
        moving('fx-fire fx-flame', tongue(17.5, 24.5, 13), 'flame', 0),
        moving('fx-fire fx-flame', tongue(30.5, 24.5, 14), 'flame', 2),
        el('path', { class: 'fx-meat', d: meat(6.5) }),
        el('path', { class: 'fx-meat', d: meat(19.5) }),
        el('path', { class: 'fx-meat', d: meat(32.5) }),
        line('M4.5 24.5h39'),
        moving('fx-coal', 'M15.5 32h4', 'ember', 0),
        moving('fx-coal', 'M22 32h4', 'ember', 1),
        moving('fx-coal', 'M28.5 32h4', 'ember', 2),
        line('M8.5 28h31l-2.4 7.6a4 4 0 0 1-3.8 2.8H14.7a4 4 0 0 1-3.8-2.8z'),
        line('M15.5 38.4l-1.8 4.6M32.5 38.4l1.8 4.6')
      );
    },
    // A cup on a saucer with three steam curls
    cafe(g) {
      const curl = (x) => 'M' + x + ' 19.5c-2.2-2.2 2.2-3.8 0-6.5c-1.8-1.8 0-3.2 0-4.5';
      g.append(
        moving('fx-steam', curl(17.5), 'steam', 0),
        moving('fx-steam fx-keep', curl(23), 'steam', 1),
        moving('fx-steam', curl(28.5), 'steam', 2),
        line('M10.5 23.5h25v6a9 9 0 0 1-9 9h-7a9 9 0 0 1-9-9z'),
        line('M35.5 26h1.25a4.25 4.25 0 0 1 0 8.5H34.2'),
        line('M7 42h32')
      );
    },
    // A slice of cake with one candle
    dessert(g) {
      g.append(
        moving('fx-fire fx-flame fx-keep', tongue(28, 13, 8.5), 'flame', 0),
        line('M8 39V31.5L40 22v17z'),
        line('M8 34.75h32'),
        line('M26.5 24.55V15.5h3v8.15'),
        line('M28 15.5V14'),
        line('M5 42h38')
      );
    },
    // A small table lamp with two four-point sparkles
    goods(g) {
      g.append(
        moving('fx-glow fx-keep', 'M15.5 28h17l3.5 9h-24z', 'ember', 0),
        moving('fx-fire fx-spark', sparkle(9.5, 13, 4), 'spark', 0),
        moving('fx-fire fx-spark', sparkle(39, 9.5, 3), 'spark', 1),
        line('M17.5 13.5h13L35 27.5H13z'),
        line('M24 27.5V39'),
        line('M17.5 40.5h13')
      );
    }
  };

  function picture(kind, state) {
    const k = KINDS.indexOf(kind) >= 0 ? kind : 'cafe';
    const s = STATES.indexOf(state) >= 0 ? state : 'off';
    const svg = el('svg', { class: 'icon fx fx-' + k + ' is-' + s, viewBox: '0 0 48 48', 'aria-hidden': 'true', focusable: 'false', 'data-kind': k });
    const g = el('g', { fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    DRAW[k](g);
    svg.appendChild(g);
    return svg;
  }

  function setState(svg, state, delay) {
    if (!svg || !svg.classList) return;
    const was = STATES.find((s) => svg.classList.contains('is-' + s)) || 'off';
    if (was === state) return;
    STATES.forEach((s) => svg.classList.toggle('is-' + s, s === state));
    // The moment of the result: a shop that catches fire now plays the ignite once
    if (state === 'on' && typeof delay === 'number') {
      svg.style.setProperty('--fx-in', delay + 'ms');
      svg.classList.add('is-igniting');
      setTimeout(() => svg.classList.remove('is-igniting'), delay + 700);
    }
  }

  // ---------- on the screen ----------
  const L = () => A.alley;
  function info(st, view) {
    const counts = (view && view.counts) || L().counts(st);
    // While the lights play, the pictures wait; they catch fire when the result stands
    const res = st.result && !(view && view.play) && (st.phase === 'result' || st.phase === 'report') ? st.result : null;
    return { counts, res };
  }
  function byLabel(st) {
    const m = {};
    st.shops.forEach((s) => { m[L().label(s)] = s; });
    return m;
  }

  // (c) Ember at the tip of a row's meter: grows with the share, a flame once the number is reached
  function ember(meter, n, m) {
    if (!meter) return;
    let e = meter.querySelector('.fx-ember');
    const tips = meter.querySelectorAll('.sq.is-on');
    const at = tips.length ? tips[tips.length - 1] : null;
    if (!at) { if (e) e.remove(); return; }
    if (!e) {
      e = document.createElement('span');
      e.className = 'fx-ember';
      e.setAttribute('aria-hidden', 'true');
      const s = el('svg', { viewBox: '0 0 12 16', focusable: 'false' });
      s.appendChild(el('path', { class: 'fx-ember-flame', d: tongue(6, 15, 13) }));
      s.appendChild(el('circle', { class: 'fx-ember-dot', cx: 6, cy: 12, r: 3 }));
      e.appendChild(s);
    }
    if (e.parentNode !== at) at.appendChild(e);
    e.style.setProperty('--fx-share', shareOf(n, m).toFixed(2));
    e.classList.toggle('is-full', n >= m);
  }

  let lastOpenKey = '';
  function sync(st, view) {
    if (!st || !st.shops || typeof document === 'undefined' || !L()) return;
    let x;
    try { x = info(st, view); } catch (e) { return; }
    const shopOf = (id) => st.shops.find((s) => String(s.id) === String(id));
    const order = x.res ? x.res.open.map(String) : [];
    const openKey = order.join(',');
    const ignite = !!openKey && openKey !== lastOpenKey;
    lastOpenKey = openKey;
    const delayOf = (id) => (ignite ? igniteDelay(order.indexOf(String(id))) : undefined);

    // (a) the list rows and their meters
    document.querySelectorAll('.row[data-shop]').forEach((row) => {
      const shop = shopOf(row.getAttribute('data-shop'));
      if (!shop) return;
      const n = x.counts[shop.id] || 0;
      setState(row.querySelector('.row-icon .fx'), stateOf(n, shop.m, x.res, shop.id), delayOf(shop.id));
      ember(row.querySelector('.meter'), n, shop.m);
    });

    // (b) the shop card, larger
    const card = document.querySelector('.card');
    if (card) {
      const shop = view && view.card != null ? shopOf(view.card) : null;
      let box = card.querySelector('.fx-card');
      if (!shop) { if (box) box.remove(); } else {
        if (!box || box.getAttribute('data-kind') !== shop.trade) {
          if (box) box.remove();
          box = document.createElement('span');
          box.className = 'fx-card';
          box.setAttribute('data-kind', shop.trade);
          box.setAttribute('role', 'img');
          box.setAttribute('aria-label', (A.copy.fx && A.copy.fx[shop.trade]) || '');
          box.appendChild(picture(shop.trade, 'off'));
          const head = card.querySelector('.card-head');
          if (head) head.insertBefore(box, head.firstChild);
        }
        setState(box.firstChild, stateOf(x.counts[shop.id] || 0, shop.m, x.res, shop.id), delayOf(shop.id));
      }
    }

    // (d) the result: opening shops catch fire one after the other; closed shops stay grey
    if (x.res) {
      const names = byLabel(st);
      const mark = (li, shop, state) => {
        let pic = li.querySelector(':scope > .fx-mark');
        const fresh = !pic;
        if (!pic) {
          pic = document.createElement('span');
          pic.className = 'fx-mark';
          pic.setAttribute('aria-hidden', 'true');
          pic.appendChild(picture(shop.trade, 'off'));
          li.insertBefore(pic, li.firstChild);
        }
        setState(pic.firstChild, state, state === 'on' && fresh ? igniteDelay(order.indexOf(String(shop.id))) : undefined);
      };
      document.querySelectorAll('.open-list > li').forEach((li) => {
        const shop = names[(li.textContent || '').trim()];
        if (shop) mark(li, shop, 'on');
      });
      document.querySelectorAll('.off-list > li').forEach((li) => {
        const nm = li.querySelector('.row-name');
        const shop = nm ? names[(nm.textContent || '').trim()] : null;
        if (shop) mark(li, shop, 'off');
      });
    }
  }

  A.fx = { picture, setState, sync, stateOf, shareOf, igniteDelay, KINDS, STATES };
  if (typeof module !== 'undefined') module.exports = A.fx;
})(globalThis.Alley = globalThis.Alley || {});
