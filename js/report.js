// 다음 날 보고서(A.report)와 데이터 출처 화면(A.sourcesView).
// 앞쪽은 시연 골목의 가상 결과, 뒤쪽은 성수카페거리의 실제 기록이다. 둘을 한 그래프에 섞지 않는다.
(function (A) {
  const store = new WeakMap();
  let serial = 0;

  // ---------- 숫자 (노드 테스트에서도 쓴다) ----------
  // data/build_nights.py의 round()처럼 딱 반이면 짝수 쪽으로 반올림한다
  function round(x) {
    const r = Math.round(x);
    return Math.abs(x - Math.trunc(x)) === 0.5 && r % 2 !== 0 ? r - 1 : r;
  }

  // 그래프의 빈 점. 시각 자체가 없는 경우는 표와 읽기용 문구에서 따로 분리한다.
  function unpublished(w, foods) {
    return w[1] === null || (w[1] === 0 && w[2] >= foods);
  }

  const sum = (list, f) => list.reduce((s, x) => s + f(x), 0);

  // 저녁과 밤의 평균. 인구는 범위의 가운데 값, 결제는 10분당 건수다
  function means(n) {
    const mid = (part) => sum(part, (p) => (p[1] + p[2]) / 2) / part.length;
    const eve = n.pay.filter((w) => w[0] < 240);
    const late = n.pay.filter((w) => w[0] >= 240 && w[1] !== null);
    return {
      popEve: mid(n.pop.filter((p) => p[0] < 240)),
      popNight: mid(n.pop.filter((p) => p[0] >= 240)),
      payEve10: sum(eve, (w) => w[1] || 0) / eve.length,
      payNight10: late.length ? sum(late, (w) => w[1]) / late.length : 0
    };
  }

  // 30분마다 인구: 그 시각의 값, 없으면 그 30분 안의 첫 값
  function popRows(n) {
    const rows = [];
    for (let t = 0; t < 420; t += 30) {
      const p = n.pop.find((q) => q[0] === t) || n.pop.find((q) => q[0] >= t && q[0] < t + 30);
      rows.push({ min: t, lo: p ? p[1] : null, hi: p ? p[2] : null, mid: p ? (p[1] + p[2]) / 2 : null });
    }
    const m = means(n);
    return { rows, eve: round(m.popEve), night: round(m.popNight) };
  }

  // 저녁 대비 연장영업 예정 시간(22:00~23:30 미만)의 관측 평균.
  function extension(n) {
    const base = means(n);
    const people = n.pop.filter(([t]) => t >= 300 && t < 390);
    const pay = n.pay.filter(([t,v]) => t >= 300 && t < 390 && v !== null);
    const ratio = (total, count, ref) => count && ref ? (100 * total / count / ref).toFixed(1) : '—';
    return {
      pop: ratio(sum(people, p => (p[1] + p[2]) / 2), people.length, base.popEve),
      pay: ratio(sum(pay, p => p[1]), pay.length, base.payEve10),
      observed: pay.length
    };
  }

  // 표 본문은 공개 합계, 요약 행은 관측된 10분당 평균을 시간당으로 환산한다.
  // missing은 통째로 빠진 시각, hidden은 남은 시각의 비공개 업종 수다.
  function payRows(n) {
    const rows = [];
    for (let t = 0; t < 420; t += 60) {
      const ws = n.pay.filter((w) => w[0] >= t && w[0] < t + 60);
      const seen = ws.filter((w) => w[1] !== null);
      rows.push({ min: t, sum: sum(seen, (w) => w[1]), hidden: sum(seen, (w) => w[2]), missing: ws.length - seen.length });
    }
    const avg = means(n);

    return { rows, eve: round(avg.payEve10 * 6), night: round(avg.payNight10 * 6) };
  }

  const data = { round, unpublished, means, extension, popRows, payRows, indexTop, keep, dataName };

  // ---------- 화면 도구 ----------
  const C = () => A.copy;
  const R = () => A.copy.report;
  const X = () => A.copy.reportMore;

  function h(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }
  function add(parent, ...kids) {
    kids.forEach((k) => { if (k) parent.appendChild(k); });
    return parent;
  }
  function button(cls, text, onClick) {
    const b = h('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  }
  function tag(text) {
    return h('span', 'rp-tag', text);
  }

  // 화면에 넣을 때만 줄바꿈을 고친다(A.copy는 그대로 둔다).
  // 제목과 문장: 'N시 N분', '저녁(17~21시)', '53%였고'는 한 덩어리로 둔다
  const WJ = '\u2060';
  function keep(str) {
    return String(str)
      .replace(/(\d+시) (\d+분)/g, '$1 $2')
      .replace(/([^\s(])\(/g, '$1' + WJ + '(')
      .replace(/~/g, WJ + '~' + WJ)
      .replace(/%(?=[가-힣])/g, '%' + WJ);
  }
  // 자료 이름: 붙임표에서는 끊지 않고, 넘치면 괄호 앞에서 끊는다
  function dataName(str) {
    return String(str).replace(/-/g, '-' + WJ).replace(/([^\s(])\(/g, '$1\u200b(');
  }
  const owns = (s) => s.opts.owner !== false;

  // ---------- 1. 시연 골목의 오늘 밤 (가상) ----------
  // 제안서가 약속한 것만 이름 그대로 보인다: 문 연 가게 수와 닫은 시각, 약속 수, 내 가게의 방문율과 22시 이후 매출.
  // 못 연 가게와 그 까닭은 바로 앞의 판정 화면과 그림에 있으므로 여기서는 되풀이하지 않는다
  function tonight(s) {
    const st = s.opts.state;
    if (!st || !st.result || !A.alley || typeof A.alley.night !== 'function') return null;
    const nt = A.alley.night(st);
    if (!nt) return null;
    const r = R();
    const lit = nt.openCount > 0;
    const sec = h('section', 'rp-card rp-tonight');
    const hid = s.id + '-tonight';
    sec.setAttribute('aria-labelledby', hid);

    const title = h('h2', 'rp-h3', r.tonight);
    title.id = hid;
    add(sec, add(h('div', 'rp-card-head'), tag(C().tag.virtual), title));

    const figs = h('dl', 'rp-figs');
    // 모인 약속은 골목 전체의 수라서, 문 연 가게에 모인 수를 바로 아래에 함께 적는다
    [[r.opened, r.openedValue(nt.openCount)], [r.until, lit ? r.untilValue : r.untilNone], [r.pledges, r.pledgesValue(nt.pledgesTotal), lit ? r.pledgesOpen(nt.pledgesOpen) : '']]
      .forEach(([k, v, sub]) => add(figs, add(h('div', 'rp-fig-item'), h('dt', null, k), h('dd', null, v), sub ? h('dd', 'rp-fig-sub', sub) : null)));
    add(sec, add(h('div', 'rp-figs-box'), figs));
    if (!lit) add(sec, h('p', 'rp-muted', r.openedNone));
    // 방에 들어온 손님의 휴대폰에는 가게 주인의 돈을 보이지 않는다
    return owns(s) ? add(sec, money(s, nt.mine, st)) : sec;
  }

  // 왼쪽(좁으면 위)은 바꿔 볼 수 있는 다녀간 손님, 오른쪽(좁으면 아래)은 그 수로 계산한 돈이다
  function money(s, m, st) {
    const r = R();
    const box = h('div', 'rp-money');
    add(box, h('h3', 'rp-h4', r.mineOpen(m.label)));
    if (!m.open) return add(box, h('p', 'rp-text', r.mineClosed(m.label)));
    if (m.payments === null || m.payments === undefined || m.sales === null) return add(box, h('p', 'rp-text', X().moneyNone));

    const n = m.payments;
    const max = m.count;
    const step = h('div', 'rp-step');
    step.setAttribute('role', 'group');
    const lid = s.id + '-pay';
    const label = h('span', 'rp-step-label', r.visits);
    label.id = lid;
    step.setAttribute('aria-labelledby', lid);
    const less = stepButton(s, 'M5 10h10', r.visits + ' ' + C().condition.less, n <= 0, n - 1, 'pay-less');
    const more = stepButton(s, 'M5 10h10M10 5v10', r.visits + ' ' + C().condition.more, n >= max, n + 1, 'pay-more');
    const out = h('output', 'rp-step-value', r.visitsValue(n));
    // 다시 그린 뒤 버튼에 초점이 돌아오면 바뀐 값도 함께 읽힌다
    out.id = s.id + '-payv';
    less.setAttribute('aria-describedby', out.id);
    more.setAttribute('aria-describedby', out.id);
    const given = add(h('div', 'rp-money-in'), add(step, label, add(h('div', 'rp-stepper'), less, out, more)), h('p', 'rp-muted', r.visitsNote));

    const calc = h('dl', 'rp-calc');
    const goods = st.my && st.my.trade === 'goods';
    [[r.rate(m.count), r.rateValue(m.rate)], [r.sales, C().won(m.sales)], [goods ? r.afterCostGoods : r.afterCost, C().won(m.afterCost)], [r.wage, C().won(m.wage)]]
      .forEach(([k, v]) => add(calc, add(h('div', 'rp-calc-row'), h('dt', null, k), h('dd', null, v))));
    const sum = add(h('div', 'rp-money-out'), calc,
      h('p', 'rp-result ' + (m.profit < 0 ? 'is-loss' : 'is-gain'), m.profit >= 0 ? r.plus(C().won(m.profit)) : r.minus(C().won(-m.profit))),
      h('p', 'rp-muted', r.profitNote));
    sum.querySelector('.rp-result').setAttribute('role', 'status');
    return add(box, given, sum);
  }

  // 조건 화면의 단추와 같은 모양: 둥근 회색 바탕에 선으로 그린 −, +
  function stepButton(s, path, label, off, next, key) {
    const b = button('rp-step-btn', null, () => {
      if (b.getAttribute('aria-disabled') === 'true') return;
      if (typeof s.opts.onPayments === 'function') s.opts.onPayments(next);
    });
    const NS = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(NS, 'svg');
    [['viewBox', '0 0 20 20'], ['width', '20'], ['height', '20'], ['aria-hidden', 'true'], ['focusable', 'false']].forEach(([k, v]) => icon.setAttribute(k, v));
    const p = document.createElementNS(NS, 'path');
    [['d', path], ['fill', 'none'], ['stroke', 'currentColor'], ['stroke-width', '1.6'], ['stroke-linecap', 'round']].forEach(([k, v]) => p.setAttribute(k, v));
    icon.appendChild(p);
    b.appendChild(icon);
    b.setAttribute('aria-label', label);
    b.dataset.k = key;
    if (off) b.setAttribute('aria-disabled', 'true');
    return b;
  }

  // 다시 그릴 때 앞쪽만 새로 만들고, 누르던 버튼에 초점을 돌려준다
  function updateTonight(s) {
    const st = s.opts.state;
    let sig = 'none';
    if (st && st.result && A.alley && typeof A.alley.night === 'function') {
      sig = JSON.stringify([A.alley.night(st), st.my && st.my.trade, owns(s)]);
    }
    if (sig === s.sig) return;
    s.sig = sig;
    const focusKey = s.tonight && s.tonight.contains(document.activeElement) ? document.activeElement.dataset.k : null;
    const next = tonight(s);
    if (s.tonight) s.tonight.remove();
    s.tonight = next;
    if (next) s.root.insertBefore(next, s.real);
    if (next && focusKey) {
      const f = next.querySelector('[data-k="' + focusKey + '"]');
      if (f) f.focus();
    }
  }

  // ---------- 2. 실제 기록 ----------
  // 세로축은 밤마다 그 밤의 가장 큰 값에 맞춘다. 한 밤의 튀는 값이 다른 밤의 그래프를 납작하게 만들지 않게 한다.
  // 밤끼리 견주는 숫자는 위의 '저녁을 100으로 보면' 막대가 맡는다
  const popScale = (q) => A.charts.niceScale(Math.max(...q.pop.map((p) => p[2])));
  const payScale = (q) => A.charts.niceScale(Math.max(...q.pay.map((w) => w[1] || 0)));

  // 세로축 숫자 칸의 폭은 모든 밤의 눈금 가운데 가장 긴 것에 맞춘다. 밤을 바꿔도 시간축이 옆으로 움직이지 않는다
  function gutterOf(s) {
    const num = C().num;
    const ticks = new Set();
    A.nights.nights.forEach((q) => [popScale(q), payScale(q)].forEach((sc) => {
      for (let v = 0; v <= sc.max; v += sc.step) ticks.add(num(v));
    }));
    return A.charts.gutter([...ticks], s.root);
  }

  function chartSpecs(s, n) {
    const r = R(), x = X(), num = C().num;
    const foods = A.nights.food.length;
    const pop = popScale(n);
    const pay = payScale(n);
    const gutter = gutterOf(s);
    const mn = means(n);
    const text = (unit) => ({ unit, eve: r.evening, late: r.night, hidden: r.hiddenMark, tick: num, clock: x.clock, mean: (v) => x.mean + ' ' + num(v) + unit });
    const label = (title) => title + ', ' + r.nightLabel(n);
    return {
      pop: {
        kind: 'band', label: label(r.popTitle), gutter, yMax: pop.max, step: pop.step,
        items: n.pop.map((p) => ({ m: p[0], lo: p[1], hi: p[2] })),
        means: { eve: mn.popEve, late: mn.popNight }, text: text(r.popUnit),
        read: (it) => x.clock(it.m) + ' ' + num((it.lo + it.hi) / 2) + r.popUnit
      },
      pay: {
        kind: 'bars', label: label(r.payTitle), gutter, yMax: pay.max, step: pay.step,
        items: n.pay.map((w) => ({ m: w[0], v: w[1], gap: unpublished(w, foods) })),
        means: { eve: mn.payEve10, late: mn.payNight10 }, text: text(r.payUnit),
        read: (it) => x.clock(it.m) + ' ' + (it.v === null ? '기록 없음' : it.gap ? '업종별 비공개' : num(it.v) + r.payUnit)
      }
    };
  }

  // 막대 한 줄. 가려진 값 구간(zone)은 채운 막대 뒤에 깔고, 표시선(mark)은 옆으로 옮겨 그린다
  function indexRow(label, extra) {
    const row = h('div', 'rp-ix-row');
    const num = h('span', 'rp-ix-num');
    const track = h('div', 'rp-ix-track');
    track.setAttribute('aria-hidden', 'true');
    const fill = h('span', 'rp-ix-fill');
    const out = { row, num, track, fill };
    if (extra) {
      out.zone = h('span', 'rp-ix-zone');
      out.mark = add(h('span', 'rp-ix-mark'), h('span', 'rp-ix-mark-line'));
      add(track, out.zone, fill, add(h('span', 'rp-ix-markbox'), out.mark));
      out.note = h('span', 'rp-ix-note');
    } else {
      add(track, fill);
    }
    add(row, h('span', 'rp-ix-label', label), num, track, out.note);
    return out;
  }

  // 저녁을 100으로 본 막대의 끝값. 밤이 저녁보다 큰 날이 생기면 50 단위로 늘려 막대가 잘리지 않게 한다
  function indexTop(all) {
    const big = Math.max(100, ...all.map((q) => Math.max(q.popRatio, q.payRatio, q.payRatioMax)));
    return Math.ceil(big / 50) * 50;
  }

  // 눈금: 0, 저녁(100), 끝값. 끝값이 100이면 가운데에 50을 둔다
  function indexScale(top) {
    const marks = top === 100 ? [0, 50, 100] : [0, 100, top];
    const scale = h('div', 'rp-ix-scale');
    scale.setAttribute('aria-hidden', 'true');
    marks.forEach((v) => {
      const t = h('span', null, String(v));
      t.style.setProperty('--at', (v / top) * 100 + '%');
      add(scale, t);
    });
    return scale;
  }

  function buildReal(s) {
    const r = R();
    const sec = h('section', 'rp-card rp-real');
    const hid = s.id + '-real';
    sec.setAttribute('aria-labelledby', hid);
    // '실제 기록' 표시는 제목 안에 둔다. 이 제목으로 바로 내려와도 표시가 함께 보인다.
    // 제목 바로 아래에 고른 밤의 두 숫자와 모든 밤의 범위를 두어 한 문장이 몇 초 안에 읽히게 한다
    const top = h('div', 'rp-real-top');
    const words = h('div', 'rp-real-words');
    const headline = add(h('h2', 'rp-headline'), tag(C().tag.real), h('span', 'rp-headline-text', keep(r.realTitle)));
    headline.id = hid;
    s.body = h('p', 'rp-lead');
    s.range = h('p', 'rp-line');
    s.extend = h('p', 'rp-extend');
    add(top, add(words, headline, s.body, s.range, s.extend));

    const fig = h('figure', 'rp-index');
    add(fig, h('figcaption', 'rp-index-title', keep(r.indexTitle)));
    s.ixPop = indexRow(r.indexPop, false);
    s.ixPay = indexRow(r.indexPay, true);
    s.ixTop = indexTop(A.nights.nights);
    s.ix = add(h('div', 'rp-ix'), s.ixPop.row, s.ixPay.row, indexScale(s.ixTop));
    s.ix.style.setProperty('--base', (100 / s.ixTop) * 100 + '%');
    add(fig, s.ix);
    // 가려진 업종마다 3건을 넣은 가정으로, 실제 상한은 아니다.
    s.hidden = h('p', 'rp-note');
    add(fig, s.hidden);
    const src = A.sources && A.sources.open && A.sources.open[0];
    if (src) add(fig, h('p', 'rp-src', dataName(src.name) + ' (' + src.id + ')'));
    // 처음 화면의 45.2%는 다른 자료와 기간의 값이라고 밝힌다
    add(fig, h('p', 'rp-src rp-other', keep(r.otherRatio)));
    add(top, fig);
    add(sec, top);

    // 밤 고르기
    s.chips = h('div', 'rp-nights');
    A.nights.nights.forEach((n, i) => {
      const b = button('rp-chip', null, () => {
        if (s.night === i) return;
        s.night = i;
        updateNight(s);
      });
      add(b, h('span', 'rp-chip-day', C().day(n.date)), h('span', 'rp-chip-dow', n.dow + (n.rain ? ' · ' + r.rain : '')));
      b.setAttribute('aria-label', r.nightLabel(n) + ', ' + (n.rain ? r.rain : r.dry));
      add(s.chips, b);
    });
    add(sec, s.chips);

    // 그래프 두 개와 표. 고른 밤은 바로 위의 단추가 보여 준다
    const charts = h('div', 'rp-charts');
    const bar = h('div', 'rp-charts-bar');
    s.switch = button('rp-switch', null, () => {
      s.table = !s.table;
      showTable(s);
    });
    s.switch.setAttribute('role', 'switch');
    add(s.switch, add(h('span', 'rp-switch-track'), h('span', 'rp-switch-knob')), h('span', 'rp-switch-text', r.table));
    s.switch.querySelector('.rp-switch-track').setAttribute('aria-hidden', 'true');
    add(charts, add(bar, s.switch));

    const figure = (title, note) => {
      const f = h('figure', 'rp-fig');
      const cap = h('figcaption', 'rp-fig-title', title);
      const host = h('div', 'rp-chart');
      const table = h('div', 'rp-table-wrap');
      add(f, cap, host, table, h('p', 'rp-note', note));
      return { f, host, table };
    };
    s.popFig = figure(r.popTitle, r.popNote);
    s.payFig = figure(r.payTitle, r.payNote);
    add(charts, add(h('div', 'rp-figs-grid'), s.popFig.f, s.payFig.f));
    add(sec, charts);

    s.lines = h('div', 'rp-lines');
    add(sec, s.lines);
    return sec;
  }

  function showTable(s) {
    s.switch.setAttribute('aria-checked', s.table ? 'true' : 'false');
    s.root.classList.toggle('rp-is-table', s.table);
    // 그래프를 볼 때도 표는 화면 읽기 프로그램에 남겨 둔다
    [s.popFig, s.payFig].forEach((f) => {
      f.host.hidden = s.table;
      f.table.classList.toggle('sr-only', !s.table);
    });
  }

  function popTable(n) {
    const r = R(), x = X(), num = C().num;
    const t = popRows(n);
    return table(r.popTitle, r.nightLabel(n) + (n.rain ? ' · ' + r.rain : ''), [r.tableTime, r.tablePop], [
      { part: 'eve', title: r.evening, rows: t.rows.filter((q) => q.min < 240), mean: t.eve },
      { part: 'late', title: r.night, rows: t.rows.filter((q) => q.min >= 240), mean: t.night }
    ], (q) => [x.clock(q.min), q.mid === null ? '' : num(q.mid)], (v) => [x.tableMean, num(v)]);
  }

  function payTable(n) {
    const r = R(), x = X(), num = C().num;
    const t = payRows(n);
    // 표는 한 시간씩 묶어 더한다. 그래서 제목도 그래프(10분마다)와 다르다
    return table(r.payTableTitle, r.nightLabel(n) + (n.rain ? ' · ' + r.rain : ''), [r.tableTime, r.tablePay, '기록 칸', x.tableHidden], [
      { part: 'eve', title: r.evening, rows: t.rows.filter((q) => q.min < 240), mean: t.eve },
      { part: 'late', title: r.night, rows: t.rows.filter((q) => q.min >= 240), mean: t.night }
    ], (q) => [x.clock(q.min), q.missing === 6 ? '—' : num(q.sum), (6 - q.missing) + '/6', String(q.hidden)], (v) => [r.average, num(v), '', '']);
  }

  // 표 제목은 그래프 제목과 고른 밤이다. 표를 볼 때는 그래프 제목을 숨긴다
  function table(title, night, heads, groups, cells, meanCells) {
    const t = h('table', 'rp-table');
    add(t, add(h('caption'), h('span', 'rp-t-title', title), h('span', 'rp-t-night', night)));
    const tr = h('tr');
    heads.forEach((x) => { const th = h('th', null, x); th.scope = 'col'; add(tr, th); });
    add(t, add(h('thead'), tr));
    groups.forEach((g) => {
      const body = h('tbody');
      const gh = h('th', 'rp-t-group');
      gh.scope = 'colgroup';
      gh.colSpan = heads.length;
      add(gh, h('span', 'rp-key rp-key-' + g.part), document.createTextNode(g.title));
      add(body, add(h('tr'), gh));
      g.rows.forEach((q) => add(body, row(cells(q), '')));
      add(body, row(meanCells(g.mean), 'rp-t-mean'));
      add(t, body);
    });
    return t;

    function row(vals, cls) {
      const tr2 = h('tr', cls || null);
      vals.forEach((v, i) => {
        const c = h(i === 0 ? 'th' : 'td', null, v);
        if (i === 0) c.scope = 'row';
        add(tr2, c);
      });
      return tr2;
    }
  }

  function updateNight(s) {
    const r = R();
    const all = A.nights.nights;
    if (!(s.night >= 0 && s.night < all.length)) s.night = all.length - 1;
    const n = all[s.night];
    s.body.textContent = keep(r.realBody(n));
    // 모든 밤에 맞을 때만 '모두 그랬어요'라고 쓴다
    const every = all.every((q) => q.payRatio < q.popRatio && q.payRatioMax < q.popRatio);
    s.range.textContent = every ? keep(r.realRange(all.length, A.nights.range)) : '';
    s.range.hidden = !every;
    const ext = extension(n);
    s.extend.textContent = '연장 시간대 22:00~23:30 · 저녁 대비' + '\n' +
      '인구 ' + ext.pop + '%  /  공개 결제 ' + ext.pay + '%' + '\n' +
      '기록 시각 기준 · 결제 9칸 중 ' + ext.observed + '칸 관측';

    // 저녁을 100으로 본 막대. 막대 폭은 끝값(보통 100)에 대한 비율이다
    const at = (v) => (Math.max(0, Math.min(s.ixTop, v)) / s.ixTop) * 100;
    s.ixPop.num.textContent = String(n.popRatio);
    s.ixPop.fill.style.transform = 'scaleX(' + at(n.popRatio) / 100 + ')';
    s.ixPay.num.textContent = String(n.payRatio);
    s.ixPay.fill.style.transform = 'scaleX(' + at(n.payRatio) / 100 + ')';
    s.ixPay.zone.style.transform = 'scaleX(' + at(n.payRatioMax) / 100 + ')';
    s.ixPay.mark.style.transform = 'translateX(' + at(n.payRatioMax) + '%)';
    s.ixPay.note.textContent = r.indexMax(n.payRatioMax);
    s.ixPay.note.classList.toggle('rp-ix-note-end', at(n.payRatioMax) > 55);
    s.ixPay.note.style.setProperty('--at', at(n.payRatioMax) + '%');
    s.hidden.textContent = keep(r.hidden(n.payRatioMax, n, all));

    [...s.chips.children].forEach((b, i) => b.setAttribute('aria-pressed', i === s.night ? 'true' : 'false'));

    const spec = chartSpecs(s, n);
    if (s.popChart) s.popChart.update(spec.pop); else s.popChart = A.charts.mount(s.popFig.host, spec.pop);
    if (s.payChart) s.payChart.update(spec.pay); else s.payChart = A.charts.mount(s.payFig.host, spec.pay);
    s.popFig.table.replaceChildren(popTable(n));
    s.payFig.table.replaceChildren(payTable(n));

    // 아래 문장들: 이날의 혼잡도, 그래서
    s.lines.textContent = '';
    add(s.lines, h('p', 'rp-line', r.crowd(n.crowd)));
    add(s.lines, h('p', 'rp-so', r.realSo));
  }

  // ---------- 3. 실제 골목에서는 (계획과 물어본 답), 기록 기간, 출처, 처음부터 ----------
  function buildPlan(s) {
    const r = R();
    const sec = h('section', 'rp-card rp-plan');
    const asked = A.survey ? A.survey.lines() : [];
    [[r.planTitle, r.plan]].concat(asked.length ? [[C().survey.title, asked]] : []).forEach(([t, lines], i) => {
      const title = h('h2', 'rp-h3', t);
      if (i === 0) { title.id = s.id + '-plan'; sec.setAttribute('aria-labelledby', title.id); }
      const list = h('ul', 'rp-plan-list');
      lines.forEach((x) => add(list, h('li', null, keep(x))));
      add(sec, title, list);
    });
    return sec;
  }

  function buildEnd(s) {
    const end = h('div', 'rp-end');
    add(end, h('p', 'rp-muted', R().collected(A.nights)));
    const row = h('div', 'rp-end-actions');
    add(row, button('rp-btn rp-btn-quiet', C().header.sources, () => { if (typeof s.opts.onSources === 'function') s.opts.onSources(); }));
    s.again = button('rp-btn rp-btn-main', R().again, () => { if (typeof s.opts.onAgain === 'function') s.opts.onAgain(); });
    add(row, s.again);
    return add(end, row);
  }

  // 마지막 버튼: onAgain이 없으면 빼고, againText가 있으면 그 글자를 쓴다
  function updateEnd(s) {
    const on = typeof s.opts.onAgain === 'function';
    const text = typeof s.opts.againText === 'string' && s.opts.againText ? s.opts.againText : R().again;
    if (s.again.textContent !== text) s.again.textContent = text;
    if (s.again.hidden === on) s.again.hidden = !on;
  }

  function build(host) {
    serial += 1;
    const s = { host, id: 'rp' + serial, opts: {}, night: A.nights.nights.length - 1, table: false, sig: null, tonight: null };
    s.root = h('div', 'rp');
    // 보고서 화면에는 다른 제목이 없으므로 이것이 h1이다
    s.title = h('h1', 'rp-title', R().title);
    add(s.root, add(h('header', 'rp-head'), s.title));
    s.real = buildReal(s);
    add(s.root, s.real, buildPlan(s), buildEnd(s));
    host.replaceChildren(s.root);
    showTable(s);
    updateNight(s);
    store.set(host, s);
    return s;
  }

  function render(host, opts) {
    if (!host || !A.nights || !A.nights.nights || !A.nights.nights.length) return;
    let s = store.get(host);
    if (!s || !host.contains(s.root)) s = build(host);
    s.opts = opts || {};
    // 판정 없이 실제 밤만 보는 보고서에는 그 이름을 쓴다
    const title = s.opts.state && s.opts.state.result ? R().title : R().titleReal;
    if (s.title.textContent !== title) s.title.textContent = title;
    updateTonight(s);
    updateEnd(s);
  }

  function destroy(host) {
    const s = host && store.get(host);
    if (!s) return;
    if (s.popChart) s.popChart.destroy();
    if (s.payChart) s.payChart.destroy();
    s.root.remove();
    store.delete(host);
  }

  // ---------- 데이터 출처 ----------
  // 제목 '데이터 출처'는 이 화면을 여는 창이 단다. 여기서는 목록만 그린다
  function renderSources(host) {
    if (!host) return;
    const t = C().sources;
    const root = h('div', 'sv');
    add(root, h('p', 'sv-intro', t.intro));
    const list = h('ul', 'sv-list');
    A.sources.open.forEach((o) => {
      const li = h('li', 'sv-item');
      add(li, add(h('h3', 'sv-name', dataName(o.name) + ' '), h('span', 'sv-id', o.id)));
      const dl = h('dl', 'sv-meta');
      // 기간이 비어 있으면 js/nights.js의 기록 기간을 쓴다
      const period = o.period || R().collected(A.nights);
      add(dl, add(h('div'), h('dt', null, t.period), h('dd', null, period)));
      add(dl, add(h('div'), h('dt', null, t.used), h('dd', null, o.used)));
      const a = h('a', 'sv-link', t.open);
      a.href = o.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      add(list, add(li, dl, a));
    });
    add(root, list);
    if (A.sources.other && A.sources.other.length) {
      add(root, h('h3', 'sv-sub', t.otherTitle));
      const other = h('ul', 'sv-other');
      A.sources.other.forEach((o) => add(other, add(h('li'), h('span', 'sv-other-name', dataName(o.name)), add(h('span', 'sv-other-used'), h('span', null, t.used + ' · '), document.createTextNode(o.used)))));
      add(root, other);
    }
    host.replaceChildren(root);
  }

  A.report = { render, destroy, data };
  A.sourcesView = { render: renderSources };
  if (typeof module !== 'undefined') module.exports = A.report;
})(globalThis.Alley = globalThis.Alley || {});
