// 골목 그림(초안 1: 마주 선 두 줄의 벽돌 가게 앞면). SVG 한 장으로 그리고, 바뀌는 것은 투명도와 이동으로만 보여 준다.
// 상태는 클래스로 정하고, 바뀌는 순간의 움직임은 Web Animations로 그 요소에만 준다(CSS 전환은 쓰지 않는다).
(function (A) {
  const FONT = '"Alley Sans", "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", system-ui, sans-serif';
  // 시연 가게의 자리: 골목 입구에서 잰 m, 0 = 앞줄, 1 = 건너편 줄
  const SPOTS = { A: [20, 0], B: [45, 0], C: [70, 0], D: [95, 0], E: [33, 1], F: [52, 1], G: [81, 1], H: [108, 1] };
  const MODES = ['usual', 'promise', 'prepare', 'pledge'];
  const C = {
    sky0: '#0B1226', sky1: '#1A2549', n1: '#131D38', n2: '#1C2947',
    on: '#F2F5FC', on2: '#C9D2EA', on3: '#93A1C6',
    light: '#FFC65C', soft: '#FFE3A6', ink: '#7A4A00', tint: '#FFF4DC',
    brick: ['#3B2A38', '#4A323F', '#5C3A44'], brickFar: ['#33263A', '#3C2B40', '#463043'], lit: ['#8A4B3C', '#A65A43'],
    steel: '#0C1222', glass: '#18223E', concrete: '#29324E', roof: '#241D2E', wire: '#060A16'
  };
  // 줄마다 자리 순서대로 건물 모양을 정한다. 업종이 바뀌어도 건물은 그대로 두고 안쪽과 간판 그림만 바꾼다.
  const LOOKS = [
    [
      { roof: 'rail', up: 'grid', brick: 2, canopy: 'steel', sign: 'center', plate: 'board', door: 'right', f: 0.92, pipe: 1, sh: 0, board: 0 },
      { roof: 'saw', up: 'none', brick: 1, canopy: 'stripe', sign: 'left', plate: 'pill', door: 'left', f: 0.38, teeth: 2, awn: 0, sh: 1, board: 1 },
      { roof: 'gable', up: 'pair', brick: 2, canopy: 'steel', sign: 'right', plate: 'arch', door: 'right', f: 0.66, pipe: 0, sh: 2, board: 2 },
      { roof: 'stepped', up: 'small', brick: 1, canopy: 'plain', sign: 'center', plate: 'board', door: 'left', f: 1, ac: 1, awn: 1, sh: 0, board: 1 }
    ],
    [
      { roof: 'parapet', up: 'pair', brick: 1, canopy: 'stripe', sign: 'center', plate: 'pill', door: 'left', f: 0.86, ac: 1, awn: 1, sh: 2, board: 0 },
      { roof: 'eave', up: 'none', brick: 0, canopy: 'plain', awn: 1, sign: 'right', plate: 'board', door: 'right', f: 0.3, duct: 1, sh: 1, board: 2 },
      { roof: 'saw', up: 'ribbon', brick: 1, canopy: 'steel', sign: 'left', plate: 'arch', door: 'left', f: 0.6, teeth: 3, pipe: 1, sh: 0, board: 1 },
      { roof: 'tank', up: 'grid', brick: 0, canopy: 'plain', sign: 'center', plate: 'board', door: 'right', f: 1, awn: 0, sh: 2, board: 0 }
    ]
  ];
  const AWN = [['#26365E', '#33467A'], ['#4C2A35', '#5F3644']];
  const SHUTTER = ['#2B3553', '#2C3A47', '#353349'];
  const BOARD = ['#16203D', '#2E1A26', '#14282C'];
  const EASE = 'cubic-bezier(.23, 1, .32, 1)';
  const LIFT = 'cubic-bezier(.5, 0, .2, 1)';
  // 판정 시간표(ms): 한 차례 확인, 빛 띠가 골목을 지나는 시간, 마지막 차례에 머무는 시간, 켜진 뒤 장면, 전체 상한
  const ROUND = 850, SWEEP = 480, HOLD = 300, OPEN = 2300, LIMIT = 4880;
  const NONE = { str: false, lit: 0, up: false, out: false, tally: false, board: false, veil: 0 };
  let uid = 0;
  let measureCtx = null;

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const n = (v) => Math.round(v * 10) / 10;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function hash(str) { let h = 2166136261; for (const ch of String(str)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let s = seed >>> 0 || 7; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  // 글자 폭은 캔버스로 잰다
  // 같은 글자는 다시 재지 않는다(글꼴을 바꿔 다는 일이 느리다)
  const widths = new Map();
  function textW(text, size, weight) {
    const key = (weight || 600) + '|' + size + '|' + text;
    let v = widths.get(key);
    if (v === undefined) {
      if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
      const font = (weight || 600) + ' ' + size + 'px ' + FONT;
      if (measureCtx.font !== font) measureCtx.font = font;
      v = measureCtx.measureText(String(text)).width;
      if (widths.size > 400) widths.clear();
      widths.set(key, v);
    }
    return v;
  }
  const rect = (x, y, w, h, fill, extra) => `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" fill="${fill}"${extra || ''}/>`;
  const path = (d, attrs) => (d ? `<path d="${d}" ${attrs}/>` : '');
  const tradeOf = (t) => (['cafe', 'dessert', 'food', 'goods'].indexOf(t) >= 0 ? t : 'cafe');

  // ---------- 배치 ----------
  // 그림 크기에 맞춰 줄, 길, 가게 폭을 정한다. 먼저 꼭 필요한 높이를 잡고, 남는 높이는 1층, 앞줄 윗층, 길, 보도, 하늘(건너편 윗층 포함)에 나눈다.
  // inset: 위쪽 이만큼은 간판, 전구, 숫자, 패를 두지 않는다(페이지가 시계나 스위치를 올린다).
  function plan(W, H, shops, inset) {
    const narrow = W < 640;
    const G = { W, H, narrow, rows: [[], []], all: [] };
    G.inset = clamp(Math.round(Number(inset) || 0), 0, Math.round(H * 0.5));
    G.lw = narrow ? 1 : clamp(W / 900, 1, 1.5);
    shops.forEach((s, i) => {
      const spot = SPOTS[s.id];
      const side = s.side === 0 || s.side === 1 ? s.side : spot ? spot[1] : (i < shops.length / 2 ? 0 : 1);
      const x = Number.isFinite(s.x) ? s.x : spot ? spot[0] : 10 + i * 12;
      G.rows[side].push({ shop: s, id: s.id, x, side });
    });
    const span = narrow ? [[0.004 * W, 0.935 * W], [0.065 * W, 0.997 * W]] : [[0.006 * W, 0.905 * W], [0.094 * W, 0.996 * W]];
    const gap = narrow ? 3 : clamp(W * 0.007, 4, 10);
    const VAR = [1.04, 0.95, 1.03, 0.98];
    G.rows.forEach((row, side) => {
      row.sort((a, b) => a.x - b.x);
      const k = row.length;
      if (!k) return;
      const [a, b] = span[side];
      const total = b - a - gap * (k - 1);
      const step = k > 1 ? (row[k - 1].x - row[0].x) / (k - 1) : 20;
      const nat = row.map((it, i) => {
        const prev = i ? (row[i - 1].x + it.x) / 2 : it.x - step / 2;
        const next = i < k - 1 ? (row[i + 1].x + it.x) / 2 : it.x + step / 2;
        return Math.max(1, next - prev);
      });
      const avg = nat.reduce((p, v) => p + v, 0) / k;
      const mix = narrow ? 0.15 : 0.45;
      const wts = nat.map((v, i) => ((1 - mix) * avg + mix * v) * VAR[(i + side * 2) % 4]);
      const sum = wts.reduce((p, v) => p + v, 0);
      let x = a;
      row.forEach((it, i) => {
        it.slot = i;
        it.x0 = x;
        it.w = total * wts[i] / sum;
        it.look = LOOKS[side][i % 4];
        it.rand = rng(hash(it.id + ':' + side + ':' + i));
        it.m = clamp(Math.round(it.shop.m) || 1, 1, 20);
        x += it.w + gap;
        G.all.push(it);
      });
    });
    const minW = G.all.length ? Math.min(...G.all.map((b) => b.w)) : W / 4;
    const fs = minW < 125 || H < 300 ? 12 : minW < 190 || H < 470 ? 14 : minW < 270 || H < 760 ? 16 : 20;
    G.fs = fs;
    G.signH = fs + (narrow ? 6 : 8);
    G.lineH = fs + (narrow ? 2 : 3);
    G.platePad = narrow ? 4 : 6;
    G.gap = narrow ? 2 : 5;
    G.tallyH = fs + 6;
    G.tallyW = textW('20/20', fs, 600) + (narrow ? 10 : 14);
    // 사유 패가 한 줄에 드는지 가장 긴 문구로 미리 본다
    const J = A.copy && A.copy.judge;
    const worst = J ? Math.max(textW(J.shortPledges(20), fs, 600), textW(J.shortShops(7), fs, 600)) : 0;
    G.plateLines = worst + 12 <= minW - 8 ? 1 : 2;
    G.plateWorst = worst;
    // 두 줄일 때 가장 긴 줄(모든 패를 같은 폭으로 그린다)
    const split = (t) => { const c = t.lastIndexOf(' '); return c > 0 ? [t.slice(0, c), t.slice(c + 1)] : [t]; };
    G.plateWorst2 = J ? Math.max(...split(J.shortPledges(20)).concat(split(J.shortShops(7))).map((t) => textW(t, fs, 600))) : 0;
    // 숫자 옆에 '이웃 부족'을 붙인 패의 폭. 넓은 그림에서는 사유 패 자리를 이만큼 넓혀 둔다
    G.wordsW = !narrow && A.copy && A.copy.scene ? textW('20/20 ' + A.copy.scene.short, fs, 600) + 14 : 0;
    const info = Math.max(G.tallyH, G.plateLines * G.lineH + G.platePad);
    const below = narrow ? 5 : 12;
    const need = [0, 0];
    G.all.forEach((b) => {
      b.pier = narrow ? clamp(b.w * 0.06, 3, 6) : clamp(b.w * 0.07, 6, 22);
      b.opW = b.w - 2 * b.pier;
      b.lintH = narrow ? 4 : clamp(b.w * 0.035, 6, 12);
      b.awnH = narrow ? 6 : clamp(b.w * 0.075, 9, 24);
      b.sz = bulbGeo(b.x0, b.w, 0, b.m, G).bottom;
      // 좁은 그림에서는 간판을 차양 앞에 건다
      const head = narrow ? 1 : b.awnH + b.awnH * 0.4 + 5;
      b.need = b.sz + b.lintH + head + 3 + G.signH + G.gap + info + below;
      need[b.side] = Math.max(need[b.side], b.need);
    });
    const avgW = (side) => (G.rows[side].length ? G.rows[side].reduce((p, b) => p + b.w, 0) / G.rows[side].length : W / 4);
    const P = { kerb: narrow ? 6 : 10, gfF: need[0], upF: narrow ? 3 : 8, st: narrow ? 16 : 26, gfB: need[1], top: Math.max(G.inset + 3, narrow ? 10 : 24) };
    let rest = H - Object.values(P).reduce((p, v) => p + v, 0);
    if (rest < 0) {
      // 모자라면 길, 보도, 앞줄 윗층, 1층의 여유 순서로 줄인다. 위쪽 빈자리는 마지막에야 줄인다.
      let d = -rest;
      const cut = (k, lo) => { const c = Math.min(d, Math.max(0, P[k] - lo)); P[k] -= c; d -= c; };
      cut('st', 10); cut('kerb', 3); cut('upF', 0);
      cut('gfF', need[0] - below + 1); cut('gfB', need[1] - below + 1);
      cut('top', 4); cut('gfF', need[0] * 0.85); cut('gfB', need[1] * 0.85);
      G.short = d;
    } else {
      const storey = (gf) => clamp(gf * 0.58, narrow ? 22 : 38, 150);
      const capGf = (side) => Math.max(need[side], Math.min(need[side] * 1.2, avgW(side) * 0.95));
      const caps = { gfF: capGf(0), gfB: capGf(1), upF: 2.4 * storey(capGf(0)), st: Math.max(P.st, H * 0.13), kerb: Math.max(P.kerb, H * 0.065), top: Infinity };
      const wts = { gfF: 0.8, gfB: 0.8, upF: 1.2, st: 0.8, kerb: 0.35, top: 2.4 };
      for (let it = 0; it < 10 && rest > 0.5; it++) {
        const act = Object.keys(wts).filter((k) => P[k] < caps[k] - 0.01);
        const tw = act.reduce((p, k) => p + wts[k], 0);
        let used = 0;
        act.forEach((k) => { const add = Math.min((rest * wts[k]) / tw, caps[k] - P[k]); P[k] += add; used += add; });
        rest -= used;
      }
    }
    G.kerb = P.kerb;
    G.st = P.st;
    G.yF = H - P.kerb;
    G.yB = G.yF - P.gfF - P.upF - P.st;
    G.base = [G.yF, G.yB];
    G.gf = [P.gfF, P.gfB];
    const gfTopB = G.yB - P.gfB;
    const storeyB = clamp(P.gfB * 0.58, narrow ? 22 : 38, 150);
    // 건너편 줄 윗층은 위쪽의 60%까지. 나머지는 하늘과 철로
    G.up = [P.upF, Math.max(0, Math.min(gfTopB * 0.6, storeyB * 3.2))];
    G.all.forEach((b) => {
      b.base = G.base[b.side];
      b.gf = G.gf[b.side];
      b.gfTop = b.base - b.gf;
      b.upper = G.up[b.side] * b.look.f;
      b.top = b.gfTop - b.upper;
      // 지붕이 올라갈 수 있는 높이: 앞줄은 건너편 줄의 발치를 넘지 않는다
      b.room = b.side ? Math.max(0, b.top - 2) : Math.max(0, b.top - G.yB - 4);
    });
    // 미터를 그림의 가로 위치로 바꾸는 기준점(가게 가운데)
    G.anchors = G.all.map((b) => [b.x, b.x0 + b.w / 2]).sort((p, q) => p[0] - q[0]);
    return G;
  }

  function metreToPx(G, x) {
    const a = G.anchors;
    if (!a.length) return G.W * x / 110;
    if (a.length === 1) return a[0][1];
    let i = 0;
    while (i < a.length - 2 && x > a[i + 1][0]) i++;
    const [x1, p1] = a[i], [x2, p2] = a[i + 1];
    const t = x2 === x1 ? 0 : (x - x1) / (x2 - x1);
    return p1 + (p2 - p1) * t;
  }

  // 전구 줄: m개를 늘어진 전선에 단다. 폭이 모자라면 두 단으로 건다.
  function bulbGeo(x0, w, top, m, G) {
    const pad = Math.max(3, w * 0.07);
    const xa = x0 + pad, xb = x0 + w - pad, span = xb - xa;
    const minSp = G.narrow ? 6.4 : 10;
    const tiers = m > 1 && span / m < minSp ? 2 : 1;
    const per = Math.ceil(m / tiers);
    const sp = span / per;
    const r = clamp(sp * 0.3, 1.9, G.narrow ? 3 : G.fs >= 16 ? 5.6 : 4.6);
    const sag = clamp(w * 0.045, 2.5, 12);
    const drop = r * 0.6 + 1.2;
    const tierGap = r * 2 + drop + 3;
    const hook = top + 3;
    const wa = x0 + pad * 0.35, wb = x0 + w - pad * 0.35;
    const bulbs = [];
    let wire = '', drops = '';
    for (let t = 0; t < tiers; t++) {
      const y0 = hook + t * tierGap;
      wire += `M${n(wa)} ${n(y0)}Q${n((wa + wb) / 2)} ${n(y0 + 2 * sag)} ${n(wb)} ${n(y0)}`;
      for (let j = 0; j < per && t * per + j < m; j++) {
        const x = xa + sp * (j + 0.5);
        const u = (x - wa) / (wb - wa);
        const wy = y0 + 4 * sag * u * (1 - u);
        drops += `M${n(x)} ${n(wy)}v${n(drop)}`;
        bulbs.push({ x, y: wy + drop + r });
      }
    }
    return { r, bulbs, wire, drops, hook, wa, wb, bottom: hook + (tiers - 1) * tierGap + sag + drop + 2 * r + 3 - top };
  }

  // ---------- 그림 조각 ----------
  // 벽돌 줄눈을 몇 군데만 그어 벽돌 벽을 암시한다
  function brickHints(x, y, w, h, rand, course) {
    let d = '';
    if (w < 8 || h < 8) return d;
    const patches = clamp(Math.round((w * h) / 5200), 2, 7);
    for (let p = 0; p < patches; p++) {
      const pw = w * (0.22 + rand() * 0.3), rows = 2 + Math.floor(rand() * 3);
      const px = x + rand() * (w - pw), py = y + rand() * Math.max(1, h - rows * course);
      for (let r = 0; r <= rows; r++) {
        const yy = py + r * course;
        const len = pw * (0.55 + rand() * 0.45);
        const sx = px + (pw - len) * rand();
        d += `M${n(sx)} ${n(yy)}h${n(len)}`;
        if (r < rows) {
          const bl = course * 2.7;
          for (let xx = sx + (r % 2 ? bl * 0.5 : 0) + bl * 0.4; xx < sx + len - 1; xx += bl) d += `M${n(xx)} ${n(yy)}v${n(course)}`;
        }
      }
    }
    return d;
  }
  // 모서리의 엇갈린 벽돌(퀸 블록)
  function quoins(x, y, w, h, course, right) {
    let d = '';
    for (let yy = y + course, i = 0; yy < y + h - course; yy += course * 2, i++) {
      const len = course * (i % 2 ? 2.2 : 3.4);
      const xx = right ? x + w - len : x;
      d += `M${n(xx)} ${n(yy)}h${n(len)}v${n(course)}h${n(-len)}`;
    }
    return d;
  }
  // 세운 벽돌 띠(창 위 인방)
  function soldier(x, y, w, h, step) {
    let d = `M${n(x)} ${n(y)}h${n(w)}M${n(x)} ${n(y + h)}h${n(w)}`;
    for (let xx = x + step; xx < x + w - 0.5; xx += step) d += `M${n(xx)} ${n(y)}v${n(h)}`;
    return d;
  }
  // 강철 격자 창. 유리는 차갑게 어둡고 격자는 가늘다
  function steelWindow(x, y, w, h, cols, rows, G, glow) {
    const f = G.narrow ? 1.2 : clamp(w * 0.03, 1.6, 3.5);
    let s = rect(x, y, w, h, C.steel);
    s += rect(x + f, y + f, w - 2 * f, h - 2 * f, glow ? '#22305A' : C.glass);
    if (glow) s += rect(x + f, y + h * 0.55, w - 2 * f, h * 0.45 - f, 'rgba(110,140,210,.22)');
    const sk = Math.min(w, h) * 0.5;
    s += `<path d="M${n(x + w * 0.18)} ${n(y + h - f)}L${n(x + w * 0.18 + sk)} ${n(y + f)}h${n(sk * 0.35)}L${n(x + w * 0.18 + sk * 0.35)} ${n(y + h - f)}Z" fill="rgba(201,210,234,.07)"/>`;
    let d = '';
    for (let c = 1; c < cols; c++) d += `M${n(x + (w * c) / cols)} ${n(y)}v${n(h)}`;
    for (let r = 1; r < rows; r++) d += `M${n(x)} ${n(y + (h * r) / rows)}h${n(w)}`;
    s += path(d, `stroke="${C.steel}" stroke-width="${n(G.lw)}" fill="none"`);
    return s;
  }
  // 위층 창들
  function upperFloors(b, G, wallTop, wallBottom) {
    const look = b.look;
    const h = wallBottom - wallTop;
    if (look.up === 'none' || h < (G.narrow ? 20 : 34)) return '';
    const floorH = G.narrow ? clamp(b.gf * 0.5, 28, 60) : clamp(b.gf * 0.62, 46, 150);
    const floors = clamp(Math.floor(h / floorH), 1, 4);
    const fh = h / floors;
    const course = G.narrow ? 2.4 : clamp(b.w * 0.018, 3, 6);
    let s = '';
    for (let f = 0; f < floors; f++) {
      const fy = wallTop + f * fh;
      const wy = fy + fh * 0.2, wh = fh * 0.58;
      const glow = (hash(b.id + f) % 5) === 0;
      if (look.up === 'grid') {
        const ww = b.w * 0.7, wx = b.x0 + (b.w - ww) / 2;
        s += steelWindow(wx, wy, ww, wh, G.narrow ? 4 : 6, 3, G, glow);
        s += rect(wx - 2, wy + wh, ww + 4, Math.max(1.5, course * 0.7), C.concrete);
      } else if (look.up === 'pair') {
        const ww = b.w * 0.26;
        [0.22, 0.52].forEach((p, i) => {
          const wx = b.x0 + b.w * p;
          s += path(soldier(wx - 1, wy - course * 1.4, ww + 2, course * 1.2, course * 0.8), `stroke="rgba(214,190,200,.2)" stroke-width="${n(G.lw * 0.8)}" fill="none"`);
          s += steelWindow(wx, wy, ww, wh, 2, 4, G, glow && i === 1);
        });
      } else if (look.up === 'small') {
        const ww = b.w * 0.18;
        [0.12, 0.41, 0.70].forEach((p, i) => {
          const wx = b.x0 + b.w * p;
          s += steelWindow(wx, wy + wh * 0.1, ww, wh * 0.8, 2, 2, G, glow && i === 0);
          s += rect(wx - 1.5, wy + wh * 0.9, ww + 3, Math.max(1.5, course * 0.7), C.concrete);
        });
      } else if (look.up === 'ribbon') {
        const ww = b.w * 0.8, wx = b.x0 + b.w * 0.1;
        s += steelWindow(wx, wy + wh * 0.25, ww, wh * 0.5, G.narrow ? 5 : 8, 2, G, glow);
      }
    }
    return s;
  }

  // 지붕 모양
  function roof(b, G, tone) {
    const { x0, w, top, look } = b;
    const lw = G.lw;
    const edge = `stroke="rgba(201,210,234,.22)" stroke-width="${n(lw)}" fill="none"`;
    const room = b.room;
    let s = '';
    const cope = G.narrow ? 2 : clamp(w * 0.02, 3, 6);
    b.roofH = 0;
    if (look.roof === 'saw') {
      const teeth = look.teeth || 2;
      const th = Math.min(room, clamp(w * 0.13, 5, 40));
      const tw = w / teeth;
      let d = `M${n(x0)} ${n(top)}`;
      let gl = '';
      for (let i = 0; i < teeth; i++) {
        const xa = x0 + i * tw;
        d += `L${n(xa + tw)} ${n(top - th)}L${n(xa + tw)} ${n(top)}`;
        gl += `M${n(xa + tw * 0.62)} ${n(top - th * 0.62 + 1)}L${n(xa + tw - 1.5)} ${n(top - th + 2.2)}V${n(top - 1)}H${n(xa + tw * 0.62)}Z`;
      }
      d += 'Z';
      s += path(d, `fill="${C.roof}"`);
      s += path(gl, `fill="${C.glass}"`);
      let e = `M${n(x0)} ${n(top)}`;
      for (let i = 0; i < teeth; i++) e += `L${n(x0 + (i + 1) * tw)} ${n(top - th)}M${n(x0 + (i + 1) * tw)} ${n(top)}`;
      s += path(e, edge);
      b.roofH = th;
      b.peak = top - th;
    } else if (look.roof === 'gable') {
      const gh = Math.min(room, clamp(w * 0.2, 8, 56));
      const ov = G.narrow ? 2 : clamp(w * 0.03, 3, 8);
      s += path(`M${n(x0 - ov)} ${n(top + 1)}L${n(x0 + w / 2)} ${n(top - gh)}L${n(x0 + w + ov)} ${n(top + 1)}Z`, `fill="${tone}"`);
      s += path(`M${n(x0 - ov)} ${n(top + 1)}L${n(x0 + w / 2)} ${n(top - gh)}L${n(x0 + w + ov)} ${n(top + 1)}`, `stroke="${C.roof}" stroke-width="${n(Math.max(2, cope))}" fill="none" stroke-linejoin="round"`);
      const vr = gh * 0.2;
      if (vr > 2.2) s += `<circle cx="${n(x0 + w / 2)}" cy="${n(top - gh * 0.42)}" r="${n(vr)}" fill="${C.steel}" stroke="rgba(201,210,234,.25)" stroke-width="${n(lw)}"/>`;
      b.roofH = gh;
      b.peak = top - gh - Math.max(2, cope);
    } else if (look.roof === 'stepped') {
      const sh = Math.min(room, clamp(w * 0.07, 4, 22));
      const d = `M${n(x0)} ${n(top)}V${n(top - sh * 0.5)}H${n(x0 + w * 0.25)}V${n(top - sh)}H${n(x0 + w * 0.75)}V${n(top - sh * 0.5)}H${n(x0 + w)}V${n(top)}Z`;
      s += path(d, `fill="${tone}"`);
      s += path(`M${n(x0)} ${n(top - sh * 0.5)}H${n(x0 + w * 0.25)}V${n(top - sh)}H${n(x0 + w * 0.75)}V${n(top - sh * 0.5)}H${n(x0 + w)}`, edge);
      b.roofH = sh;
      b.peak = top - sh;
    } else if (look.roof === 'eave') {
      const eh = Math.min(room, clamp(w * 0.16, 6, 46));
      const ov = clamp(w * 0.05, 2, 14);
      s += path(`M${n(x0 - ov)} ${n(top + 1)}L${n(x0 + w * 0.14)} ${n(top - eh)}H${n(x0 + w * 0.86)}L${n(x0 + w + ov)} ${n(top + 1)}Z`, `fill="${C.roof}"`);
      let tiles = '';
      const rows = Math.max(2, Math.round(eh / (G.narrow ? 3 : 5)));
      for (let i = 1; i < rows; i++) {
        const yy = top + 1 - (eh + 1) * (i / rows);
        const t = i / rows;
        tiles += `M${n(x0 - ov + (w * 0.14 + ov) * t)} ${n(yy)}H${n(x0 + w + ov - (w * 0.14 + ov) * t)}`;
      }
      s += path(tiles, `stroke="rgba(201,210,234,.12)" stroke-width="${n(lw)}" fill="none"`);
      s += path(`M${n(x0 + w * 0.14)} ${n(top - eh)}H${n(x0 + w * 0.86)}`, edge);
      b.peak = top - eh;
      if (look.duct) {
        const dx = x0 + w * 0.7, dw = clamp(w * 0.07, 3, 14), dh = Math.min(room, eh * 1.4);
        s += rect(dx, top - dh, dw, dh - eh * 0.4, '#3A4462');
        s += rect(dx - dw * 0.25, top - dh - dw * 0.35, dw * 1.5, dw * 0.45, '#4A5574');
        b.peak = Math.min(b.peak, top - dh - dw * 0.35);
      }
      b.roofH = eh;
    } else {
      s += rect(x0 - 1, top - cope, w + 2, cope + 1, C.concrete);
      s += path(`M${n(x0 - 1)} ${n(top - cope)}h${n(w + 2)}`, edge);
      b.roofH = cope;
      b.peak = top - cope;
      if (look.roof === 'rail' && room > 6) {
        const rh = Math.min(room - 1, clamp(w * 0.06, 4, 16));
        let d = `M${n(x0 + 2)} ${n(top - cope - rh)}h${n(w - 4)}`;
        const step = G.narrow ? 6 : clamp(w * 0.05, 8, 16);
        for (let xx = x0 + 2; xx <= x0 + w - 2; xx += step) d += `M${n(xx)} ${n(top - cope - rh)}v${n(rh)}`;
        s += path(d, `stroke="#2E3858" stroke-width="${n(lw)}" fill="none"`);
        const pr = clamp(w * 0.04, 2.5, 12);
        const px = x0 + w * 0.78;
        s += path(`M${n(px - pr)} ${n(top - cope)}a${n(pr)} ${n(pr * 1.1)} 0 0 1 ${n(pr * 2)} 0Z`, `fill="#1D2B33"`);
        s += `<circle cx="${n(px - pr * 0.4)}" cy="${n(top - cope - pr * 1.25)}" r="${n(pr * 0.8)}" fill="#1D2B33"/>`;
        b.roofH = cope + rh;
        b.peak = Math.min(top - cope - rh, top - cope - pr * 2.1);
      }
      if (look.roof === 'tank' && room > 8) {
        const tw = clamp(w * 0.2, 8, 60), th = Math.min(room - 2, tw * 0.75);
        const tx = x0 + w * 0.62;
        const leg = th * 0.25;
        s += path(`M${n(tx + tw * 0.15)} ${n(top - cope)}v${n(-leg)}M${n(tx + tw * 0.85)} ${n(top - cope)}v${n(-leg)}`, `stroke="#2E3858" stroke-width="${n(Math.max(1, lw * 1.4))}"`);
        s += `<rect x="${n(tx)}" y="${n(top - cope - th)}" width="${n(tw)}" height="${n(th - leg)}" rx="${n(tw * 0.12)}" fill="#36405E"/>`;
        s += path(`M${n(tx)} ${n(top - cope - th + (th - leg) * 0.35)}h${n(tw)}M${n(tx)} ${n(top - cope - th + (th - leg) * 0.7)}h${n(tw)}`, `stroke="rgba(11,18,38,.5)" stroke-width="${n(lw)}" fill="none"`);
        b.peak = Math.min(b.peak, top - cope - th);
      }
      if (look.ac && room > 6) {
        const aw = clamp(w * 0.14, 6, 40), ah = Math.min(room - 1, aw * 0.6);
        const ax = x0 + w * 0.14;
        s += rect(ax, top - cope - ah, aw, ah, '#3A4462');
        s += `<circle cx="${n(ax + aw * 0.36)}" cy="${n(top - cope - ah / 2)}" r="${n(ah * 0.32)}" fill="none" stroke="rgba(11,18,38,.6)" stroke-width="${n(lw)}"/>`;
        b.peak = Math.min(b.peak, top - cope - ah);
      }
    }
    return s;
  }

  // 업종마다 유리 안쪽에 보이는 것
  function interior(trade, x, y, w, h, G, rand) {
    const ink = C.ink;
    const lw = G.lw;
    let s = rect(x, y, w, h, C.soft);
    s += rect(x, y + h * 0.8, w, h * 0.2, '#F4C886');
    if (trade === 'cafe') {
      const k = w > 90 ? 3 : 2;
      let cords = '', shades = '';
      for (let i = 0; i < k; i++) {
        const cx = x + (w * (i + 0.5)) / k, cy = y + h * (0.16 + (i % 2) * 0.06), sw = clamp(w * 0.07, 4, 16);
        cords += `M${n(cx)} ${n(y)}V${n(cy)}`;
        shades += `M${n(cx - sw / 2)} ${n(cy + sw * 0.55)}L${n(cx - sw * 0.18)} ${n(cy)}h${n(sw * 0.36)}L${n(cx + sw / 2)} ${n(cy + sw * 0.55)}Z`;
        s += `<circle cx="${n(cx)}" cy="${n(cy + sw * 0.62)}" r="${n(sw * 0.22)}" fill="#FFFFFF"/>`;
      }
      s += path(cords, `stroke="${ink}" stroke-width="${n(lw)}" fill="none"`);
      s += path(shades, `fill="${ink}"`);
      const ct = y + h * 0.62;
      s += rect(x, ct, w, h * 0.38, 'rgba(122,74,0,.62)');
      s += rect(x, ct, w, Math.max(1.5, h * 0.03), ink);
      let cups = '';
      const cw = clamp(w * 0.05, 3, 9);
      [0.18, 0.27, 0.62].forEach((p) => { const cx = x + w * p; cups += `M${n(cx)} ${n(ct)}l${n(cw * 0.12)} ${n(-cw)}h${n(cw * 0.76)}l${n(cw * 0.12)} ${n(cw)}Z`; });
      s += path(cups, `fill="${ink}"`);
      const mx = x + w * 0.74, mw = clamp(w * 0.14, 6, 30), mh = mw * 0.8;
      s += rect(mx, ct - mh, mw, mh, ink);
      s += rect(mx + mw * 0.15, ct - mh * 0.45, mw * 0.7, mh * 0.2, C.soft);
    } else if (trade === 'dessert') {
      const ct = y + h * 0.64;
      s += rect(x, ct, w, h * 0.36, 'rgba(122,74,0,.5)');
      s += rect(x + w * 0.04, ct + h * 0.06, w * 0.92, h * 0.16, 'rgba(255,244,220,.65)');
      let d = '';
      [[0.3, 0.26], [0.66, 0.18]].forEach(([p, size]) => {
        const cx = x + w * p, sw = clamp(w * size, 8, 52), stem = sw * 0.55;
        d += `M${n(cx - sw * 0.06)} ${n(ct)}v${n(-stem)}h${n(sw * 0.12)}v${n(stem)}Z`;
        d += `M${n(cx - sw / 2)} ${n(ct - stem)}h${n(sw)}v${n(-Math.max(1.2, sw * 0.05))}h${n(-sw)}Z`;
        d += `M${n(cx - sw * 0.36)} ${n(ct - stem - sw * 0.05)}v${n(-sw * 0.26)}q0 ${n(-sw * 0.12)} ${n(sw * 0.12)} ${n(-sw * 0.12)}h${n(sw * 0.48)}q${n(sw * 0.12)} 0 ${n(sw * 0.12)} ${n(sw * 0.12)}v${n(sw * 0.26)}Z`;
        d += `M${n(cx - sw * 0.04)} ${n(ct - stem - sw * 0.43)}a${n(sw * 0.05)} ${n(sw * 0.05)} 0 1 1 ${n(sw * 0.08)} 0Z`;
      });
      s += path(d, `fill="${ink}"`);
      let cakes = '';
      const cr = clamp(w * 0.03, 2, 7);
      for (let i = 0; i < 5; i++) cakes += `M${n(x + w * (0.12 + i * 0.18) - cr)} ${n(ct + h * 0.17)}a${n(cr)} ${n(cr)} 0 0 1 ${n(cr * 2)} 0Z`;
      s += path(cakes, `fill="rgba(122,74,0,.75)"`);
    } else if (trade === 'goods') {
      let shelves = '', things = '';
      [0.3, 0.52, 0.74].forEach((p) => {
        const sy = y + h * p;
        shelves += `M${n(x)} ${n(sy)}h${n(w)}`;
        let xx = x + 3 + rand() * 4;
        while (xx < x + w - 6) {
          const kind = Math.floor(rand() * 3);
          const sz = clamp(w * (0.04 + rand() * 0.04), 3, 14);
          if (kind === 0) things += `M${n(xx)} ${n(sy)}v${n(-sz * 1.3)}h${n(sz)}v${n(sz * 1.3)}Z`;
          else if (kind === 1) things += `M${n(xx)} ${n(sy)}a${n(sz / 2)} ${n(sz * 0.6)} 0 0 1 ${n(sz)} 0Z`;
          else things += `M${n(xx)} ${n(sy)}l${n(sz / 2)} ${n(-sz * 1.2)}l${n(sz / 2)} ${n(sz * 1.2)}Z`;
          xx += sz + 2 + rand() * sz * 1.4;
        }
      });
      s += path(shelves, `stroke="${ink}" stroke-width="${n(Math.max(1.2, lw * 1.4))}" fill="none"`);
      s += path(things, `fill="rgba(122,74,0,.85)"`);
    } else {
      const ty = y + h * 0.66;
      s += rect(x + w * 0.08, ty, w * 0.84, Math.max(2, h * 0.05), ink);
      const legs = `M${n(x + w * 0.14)} ${n(ty)}V${n(y + h)}M${n(x + w * 0.86)} ${n(ty)}V${n(y + h)}`;
      s += path(legs, `stroke="${ink}" stroke-width="${n(Math.max(1.2, lw * 1.4))}" fill="none"`);
      let bowls = '', steam = '';
      const br = clamp(w * 0.05, 3, 12);
      [0.3, 0.55, 0.75].forEach((p, i) => {
        const cx = x + w * p;
        bowls += `M${n(cx - br)} ${n(ty)}a${n(br)} ${n(br * 0.8)} 0 0 0 ${n(br * 2)} 0Z`;
        if (i !== 1) {
          const sh = br * 2.4;
          steam += `M${n(cx)} ${n(ty - 2)}c${n(-br * 0.5)} ${n(-sh * 0.25)} ${n(br * 0.5)} ${n(-sh * 0.5)} 0 ${n(-sh * 0.75)}c${n(-br * 0.4)} ${n(-sh * 0.12)} 0 ${n(-sh * 0.22)} 0 ${n(-sh * 0.25)}`;
        }
      });
      s += path(bowls, `fill="${ink}"`);
      s += path(steam, `stroke="rgba(122,74,0,.55)" stroke-width="${n(lw)}" fill="none" stroke-linecap="round"`);
      let stools = '';
      [0.24, 0.5, 0.76].forEach((p) => { const sx = x + w * p, sw = clamp(w * 0.06, 3, 12); stools += `M${n(sx - sw / 2)} ${n(y + h * 0.86)}h${n(sw)}v${n(-Math.max(1.5, h * 0.03))}h${n(-sw)}Z`; });
      s += path(stools, `fill="${ink}"`);
      // 짧은 천 가림막
      const ch = h * 0.2, panels = w > 70 ? 4 : 3, pw = (w - 2 * (panels - 1)) / panels;
      let cur = '';
      for (let i = 0; i < panels; i++) cur += `M${n(x + i * (pw + 2))} ${n(y)}h${n(pw)}v${n(ch)}h${n(-pw)}Z`;
      s += path(cur, `fill="#2B3A63"`);
    }
    return s;
  }

  // 간판 그림: 업종을 작은 그림으로 알려 준다
  function signIcon(trade, x, y, s, color, lw) {
    const st = `stroke="${color}" stroke-width="${n(Math.max(1.1, lw * 1.1))}" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
    if (trade === 'cafe') return path(`M${n(x + s * 0.12)} ${n(y + s * 0.35)}h${n(s * 0.58)}v${n(s * 0.3)}a${n(s * 0.26)} ${n(s * 0.22)} 0 0 1 ${n(-s * 0.58)} 0ZM${n(x + s * 0.7)} ${n(y + s * 0.42)}h${n(s * 0.1)}a${n(s * 0.1)} ${n(s * 0.1)} 0 0 1 0 ${n(s * 0.22)}h${n(-s * 0.1)}M${n(x + s * 0.3)} ${n(y + s * 0.08)}v${n(s * 0.15)}M${n(x + s * 0.5)} ${n(y + s * 0.08)}v${n(s * 0.15)}`, st);
    if (trade === 'dessert') return path(`M${n(x + s * 0.12)} ${n(y + s * 0.9)}h${n(s * 0.76)}M${n(x + s * 0.2)} ${n(y + s * 0.9)}v${n(-s * 0.34)}h${n(s * 0.6)}v${n(s * 0.34)}M${n(x + s * 0.28)} ${n(y + s * 0.56)}v${n(-s * 0.18)}h${n(s * 0.44)}v${n(s * 0.18)}M${n(x + s * 0.5)} ${n(y + s * 0.38)}v${n(-s * 0.2)}`, st);
    if (trade === 'food') return path(`M${n(x + s * 0.08)} ${n(y + s * 0.52)}h${n(s * 0.84)}a${n(s * 0.42)} ${n(s * 0.36)} 0 0 1 ${n(-s * 0.84)} 0ZM${n(x + s * 0.55)} ${n(y + s * 0.42)}l${n(s * 0.35)} ${n(-s * 0.36)}M${n(x + s * 0.68)} ${n(y + s * 0.44)}l${n(s * 0.28)} ${n(-s * 0.26)}M${n(x + s * 0.3)} ${n(y + s * 0.36)}q${n(-s * 0.08)} ${n(-s * 0.12)} 0 ${n(-s * 0.24)}`, st);
    return path(`M${n(x + s * 0.3)} ${n(y + s * 0.9)}h${n(s * 0.4)}l${n(s * 0.08)} ${n(-s * 0.42)}q${n(-s * 0.08)} ${n(-s * 0.16)} ${n(-s * 0.12)} ${n(-s * 0.28)}v${n(-s * 0.08)}h${n(-s * 0.32)}v${n(s * 0.08)}q${n(-s * 0.04)} ${n(s * 0.12)} ${n(-s * 0.12)} ${n(s * 0.28)}Z`, st);
  }

  // 사람은 단순한 실루엣으로 그린다
  function person(cx, foot, h, v) {
    const hr = h * 0.085, top = foot - h;
    const sw = h * 0.13, hw = h * 0.105, ys = top + hr * 2 + h * 0.03, yh = foot - h * (v === 2 ? 0.3 : 0.44);
    const lg = h * 0.018;
    let d = `M${n(cx)} ${n(top + hr)}m${n(-hr)} 0a${n(hr)} ${n(hr)} 0 1 0 ${n(hr * 2)} 0a${n(hr)} ${n(hr)} 0 1 0 ${n(-hr * 2)} 0Z`;
    d += `M${n(cx - sw)} ${n(ys + sw * 0.5)}Q${n(cx - sw)} ${n(ys)} ${n(cx)} ${n(ys)}Q${n(cx + sw)} ${n(ys)} ${n(cx + sw)} ${n(ys + sw * 0.5)}L${n(cx + hw)} ${n(yh)}L${n(cx + hw * 0.8)} ${n(foot)}H${n(cx + lg)}L${n(cx)} ${n(yh + h * 0.08)}L${n(cx - lg)} ${n(foot)}H${n(cx - hw * 0.8)}L${n(cx - hw)} ${n(yh)}Z`;
    if (v === 1) d += `M${n(cx + sw * 0.9)} ${n(ys + h * 0.18)}h${n(h * 0.11)}v${n(h * 0.14)}h${n(-h * 0.11)}Z`;
    if (v === 3) d += `M${n(cx - sw - h * 0.07)} ${n(ys + h * 0.12)}h${n(h * 0.07)}v${n(h * 0.06)}h${n(-h * 0.07)}Z`;
    return d;
  }

  // ---------- 가게 한 곳 ----------
  function drawShop(b, G, ids) {
    const s0 = b.shop, look = b.look, lw = G.lw, rand = b.rand;
    const { x0, w, base } = b;
    const tone = (b.side ? C.brickFar : C.brick)[look.brick % 3];
    const course = G.narrow ? 2.4 : clamp(w * 0.018, 3, 6);
    const trade = tradeOf(s0.trade);
    const bg = bulbGeo(x0, w, b.gfTop, b.m, G);
    const lintH = b.lintH;
    const lintY = b.gfTop + bg.bottom;
    const plinth = G.narrow ? 3 : clamp(b.gf * 0.04, 4, 10);
    const opX = x0 + b.pier, opW = b.opW, opY = lintY + lintH, opH = base - plinth - opY;
    b.lintBottom = lintY + lintH;
    const boxH = G.narrow ? 3.5 : clamp(opH * 0.06, 5, 12);
    b.op = { x: opX, y: opY, w: opW, h: opH };
    b.boxH = boxH;
    b.plinth = plinth;
    b.lift = -(opH - boxH);
    let s = '';
    // 벽
    s += rect(x0, b.top, w, base - b.top, tone);
    // 불 켜진 벽돌빛(문이 열리면 보인다)
    s += `<ellipse class="lw" cx="${n(opX + opW / 2)}" cy="${n(opY + opH * 0.45)}" rx="${n(w * 0.62)}" ry="${n(Math.min(base - b.top, opH * 1.6 + 30) * 0.5)}" fill="url(#${ids}-lb)"/>`;
    s += path(brickHints(x0 + 2, b.top + 3, w - 4, base - b.top - 6, rand, course) + quoins(x0, b.top, w, base - b.top, course, false) + quoins(x0, b.top, w, base - b.top, course, true), `stroke="rgba(226,200,210,.11)" stroke-width="${n(lw)}" fill="none"`);
    s += upperFloors(b, G, b.top + (G.narrow ? 4 : 10), b.gfTop - (G.narrow ? 2 : 6));
    s += roof(b, G, tone);
    // 넓은 벽에는 옛 창고의 철물(타이로드 고정판)과 작은 환기창을 둔다
    if (!G.narrow && (look.up === 'none' || look.up === 'ribbon') && b.upper > 30) {
      const ay = b.gfTop - clamp(b.upper * 0.28, 10, 36);
      const k = look.up === 'none' ? 4 : 3, ar = clamp(w * 0.012, 2.2, 5);
      let an = '';
      for (let i = 0; i < k; i++) { const ax = x0 + w * (0.14 + (0.72 * i) / (k - 1)); an += `M${n(ax - ar)} ${n(ay)}a${n(ar)} ${n(ar)} 0 1 0 ${n(ar * 2)} 0a${n(ar)} ${n(ar)} 0 1 0 ${n(-ar * 2)} 0Z`; }
      s += path(an, `fill="#1B1A2C" stroke="rgba(201,210,234,.14)" stroke-width="${n(lw)}"`);
      if (look.up === 'none' && b.upper > 60) {
        const vw = clamp(w * 0.16, 16, 52), vh = vw * 0.55;
        s += steelWindow(x0 + w * 0.22, b.top + (ay - b.top) * 0.42 - vh / 2, vw, vh, 3, 1, G, false);
        s += steelWindow(x0 + w * 0.78 - vw, b.top + (ay - b.top) * 0.42 - vh / 2, vw, vh, 3, 1, G, (hash(b.id) % 2) === 0);
      }
    }
    // 홈통, 실외기
    if (look.pipe !== undefined && !G.narrow) {
      const px = look.pipe ? x0 + w - b.pier * 0.5 : x0 + b.pier * 0.5;
      const pw = clamp(w * 0.016, 2, 5);
      s += rect(px - pw / 2, b.top, pw, base - b.top - plinth, '#2C3450');
      let br = '';
      for (let yy = b.top + 20; yy < base - 20; yy += clamp(b.gf * 0.4, 30, 80)) br += `M${n(px - pw)} ${n(yy)}h${n(pw * 2)}`;
      s += path(br, `stroke="#1A2036" stroke-width="${n(lw * 1.4)}"`);
    }
    if (look.ac && !G.narrow && b.upper > 40) {
      const aw = clamp(w * 0.18, 18, 54), ah = aw * 0.66;
      const ax = x0 + w - b.pier - aw - 4, ay = b.gfTop - ah - 8;
      s += rect(ax, ay, aw, ah, '#38425F');
      s += `<circle cx="${n(ax + aw * 0.34)}" cy="${n(ay + ah / 2)}" r="${n(ah * 0.34)}" fill="#252D47"/>`;
      s += path(`M${n(ax + aw * 0.68)} ${n(ay + ah * 0.25)}h${n(aw * 0.22)}M${n(ax + aw * 0.68)} ${n(ay + ah * 0.45)}h${n(aw * 0.22)}M${n(ax + aw * 0.68)} ${n(ay + ah * 0.65)}h${n(aw * 0.22)}M${n(ax + aw * 0.1)} ${n(ay + ah)}l${n(-aw * 0.06)} ${n(ah * 0.3)}M${n(ax + aw * 0.9)} ${n(ay + ah)}l${n(aw * 0.06)} ${n(ah * 0.3)}`, `stroke="#1A2036" stroke-width="${n(lw)}"`);
    }
    // 1층 인방
    if (look.canopy === 'steel') {
      s += rect(x0 + b.pier * 0.4, lintY, w - b.pier * 0.8, lintH, '#1B2238');
      let rv = '';
      for (let xx = x0 + b.pier; xx < x0 + w - b.pier; xx += clamp(w * 0.08, 8, 24)) rv += `M${n(xx)} ${n(lintY + lintH / 2)}h${n(Math.max(1, lw))}`;
      s += path(rv, `stroke="rgba(201,210,234,.25)" stroke-width="${n(lw)}"`);
    } else {
      s += path(soldier(opX - 1, lintY, opW + 2, lintH, Math.max(2.2, course * 0.9)), `stroke="rgba(226,200,210,.2)" stroke-width="${n(lw)}" fill="none"`);
    }
    // 유리 안쪽과 셔터: 셔터는 여닫이 상자 안으로 말려 올라간다
    const doorW = clamp(opW * 0.27, 12, 64);
    const doorX = look.door === 'left' ? opX + 2 : opX + opW - doorW - 2;
    const winX = look.door === 'left' ? doorX + doorW + 2 : opX + 2;
    const winW = opW - doorW - 6;
    s += `<g clip-path="url(#${ids}-op-${b.id})">`;
    s += rect(opX, opY, opW, opH, C.steel);
    // 유리 안쪽은 셔터가 처음 오를 때 채운다(평소에는 보이지 않으니 그릴 요소 수를 줄인다)
    b.innerSvg = () => {
      let t = interior(trade, winX, opY + boxH, winW, opH - boxH - 2, G, rng(hash(b.id + trade)));
      const gc = Math.max(2, Math.round(winW / (G.narrow ? 16 : 34)));
      let grid = '';
      for (let c = 1; c < gc; c++) grid += `M${n(winX + (winW * c) / gc)} ${n(opY)}v${n(opH)}`;
      grid += `M${n(winX)} ${n(opY + boxH + (opH - boxH) * 0.28)}h${n(winW)}`;
      t += path(grid, `stroke="${C.steel}" stroke-width="${n(Math.max(1, lw * 1.2))}" fill="none"`);
      t += `<path d="M${n(winX + winW * 0.55)} ${n(opY + opH)}L${n(winX + winW * 0.75)} ${n(opY + boxH)}h${n(winW * 0.08)}L${n(winX + winW * 0.63)} ${n(opY + opH)}Z" fill="rgba(255,255,255,.22)"/>`;
      t += rect(doorX, opY + boxH, doorW, opH - boxH, C.steel);
      t += rect(doorX + 2, opY + boxH + 2, doorW - 4, opH - boxH - 3, '#F7D08C');
      t += path(`M${n(look.door === 'left' ? doorX + doorW - 5 : doorX + 4)} ${n(opY + opH * 0.55)}v${n(opH * 0.14)}`, `stroke="${C.steel}" stroke-width="${n(Math.max(1.4, lw * 1.6))}" stroke-linecap="round"`);
      return t;
    };
    s += `<g class="inner"></g>`;
    const slat = G.narrow ? 3 : clamp(opH / 24, 3.5, 6.5);
    let sl = '';
    for (let yy = opY + slat; yy < opY + opH - 2; yy += slat) sl += `M${n(opX)} ${n(yy)}h${n(opW)}`;
    s += `<g class="shutter" style="--lift:${n(b.lift)}px">`;
    s += rect(opX, opY, opW, opH, SHUTTER[look.sh || 0]);
    s += path(sl, `stroke="rgba(6,10,22,.55)" stroke-width="${n(lw)}" fill="none"`);
    s += rect(opX, opY, opW, opH * 0.5, 'rgba(201,210,234,.035)');
    s += rect(opX, opY + opH - Math.max(2.5, slat * 0.7), opW, Math.max(2.5, slat * 0.7), '#1E2640');
    s += rect(opX + opW / 2 - Math.max(3, opW * 0.04), opY + opH - Math.max(2.5, slat * 0.7) - 2, Math.max(6, opW * 0.08), 2, '#3A4566');
    s += `</g></g>`;
    s += rect(opX - 1, opY, opW + 2, boxH, '#1A2136');
    s += rect(x0 + 1, base - plinth, w - 2, plinth, C.concrete);
    // 차양
    const awnY = opY - 1;
    if (look.canopy === 'stripe' || look.canopy === 'plain') {
      const ov = G.narrow ? 1.5 : clamp(w * 0.025, 3, 10);
      const ah = b.awnH;
      const [c1, c2] = AWN[look.awn || 0];
      const ax = opX - ov, aw = opW + 2 * ov;
      s += rect(ax, awnY, aw, ah, c1);
      if (look.canopy === 'stripe') {
        const sw = G.narrow ? 5 : clamp(aw / 14, 6, 16);
        let st = '';
        for (let xx = ax + sw; xx < ax + aw - 1; xx += sw * 2) st += `M${n(xx)} ${n(awnY)}h${n(Math.min(sw, ax + aw - xx))}v${n(ah)}h${n(-Math.min(sw, ax + aw - xx))}Z`;
        s += path(st, `fill="${c2}"`);
      }
      const sc = G.narrow ? 5 : clamp(aw / 12, 6, 18);
      let val = `M${n(ax)} ${n(awnY + ah)}`;
      const cnt = Math.max(2, Math.round(aw / sc));
      const step = aw / cnt;
      for (let i = 0; i < cnt; i++) val += `a${n(step / 2)} ${n(Math.min(step / 2, ah * 0.4))} 0 0 0 ${n(step)} 0`;
      val += `V${n(awnY + ah - 0.5)}H${n(ax)}Z`;
      s += path(val, `fill="${c1}"`);
      s += path(`M${n(ax)} ${n(awnY + 0.5)}h${n(aw)}`, `stroke="rgba(201,210,234,.2)" stroke-width="${n(lw)}"`);
      b.awnBottom = awnY + ah + Math.min(step / 2, ah * 0.4);
    } else if (look.canopy === 'steel') {
      const ov = G.narrow ? 2 : clamp(w * 0.03, 4, 12);
      const th = G.narrow ? 2 : clamp(opH * 0.025, 2.5, 5);
      s += rect(opX - ov, awnY, opW + 2 * ov, th, '#141A2D');
      s += path(`M${n(opX + opW * 0.1)} ${n(awnY)}L${n(opX + opW * 0.02)} ${n(lintY - Math.min(18, bg.bottom * 0.5))}M${n(opX + opW * 0.9)} ${n(awnY)}L${n(opX + opW * 0.98)} ${n(lintY - Math.min(18, bg.bottom * 0.5))}`, `stroke="#141A2D" stroke-width="${n(lw)}"`);
      b.awnBottom = awnY + th;
    } else {
      b.awnBottom = opY + boxH;
    }
    b.bulbs = bg;
    return s;
  }

  // 간판, 전구 줄, 숫자 패, 사유 패, 확인 띠(바뀌는 부분)
  function drawParts(b, G, ids) {
    const s0 = b.shop, lw = G.lw, fs = G.fs, bg = b.bulbs;
    const trade = tradeOf(s0.trade);
    let s = '';
    // 전구 줄: 꺼진 전구(어두운 유리)는 한 경로로, 켜진 전구는 하나씩(빛 번짐까지 한 원)
    s += `<g class="str">`;
    s += path(bg.wire + bg.drops, `stroke="rgba(201,210,234,.42)" stroke-width="${n(Math.max(0.8, lw * 0.9))}" fill="none"`);
    s += path(`M${n(bg.wa)} ${n(bg.hook - 1.5)}v3M${n(bg.wb)} ${n(bg.hook - 1.5)}v3`, `stroke="#141A2D" stroke-width="${n(lw * 2)}"`);
    let glass = '';
    bg.bulbs.forEach((p) => { glass += `M${n(p.x - bg.r)} ${n(p.y)}a${n(bg.r)} ${n(bg.r)} 0 1 0 ${n(bg.r * 2)} 0a${n(bg.r)} ${n(bg.r)} 0 1 0 ${n(-bg.r * 2)} 0Z`; });
    s += path(glass, `fill="#1E2844" stroke="rgba(201,210,234,.5)" stroke-width="${n(Math.max(0.7, lw * 0.7))}"`);
    s += `</g>`;
    bg.bulbs.forEach((p) => { s += `<circle class="bn" cx="${n(p.x)}" cy="${n(p.y)}" r="${n(bg.r * 3.4)}" fill="url(#${ids}-bulb)"/>`; });
    // 켜지는 순간 한 번 밝아지는 줄 전체의 빛
    const by = bg.bulbs.length ? bg.bulbs.reduce((p, q) => p + q.y, 0) / bg.bulbs.length : b.gfTop + bg.bottom / 2;
    s += `<ellipse class="halo" cx="${n((bg.wa + bg.wb) / 2)}" cy="${n(by)}" rx="${n((bg.wb - bg.wa) / 2 + bg.r * 5)}" ry="${n(bg.r * 6 + 4)}" fill="url(#${ids}-glow)"/>`;
    // 간판: 막대에 짧은 줄로 매단 판
    const label = String(s0.label || s0.id);
    const tw = textW(label, fs, 600);
    const icon = fs + 1;
    const padX = G.narrow ? 5 : 8;
    let pw = tw + padX * 2 + icon + 4;
    let useIcon = true;
    const maxW = b.w - 6;
    if (pw > maxW) { useIcon = false; pw = tw + padX * 2; }
    const ph = G.signH;
    const top = G.narrow ? b.lintBottom + 1 : b.awnBottom + 5;
    let cx = b.op.x + b.op.w / 2;
    if (!G.narrow && b.look.sign === 'left') cx = Math.max(b.op.x + pw / 2 + 2, b.x0 + b.w * 0.3);
    if (!G.narrow && b.look.sign === 'right') cx = Math.min(b.op.x + b.op.w - pw / 2 - 2, b.x0 + b.w * 0.7);
    cx = clamp(cx, b.x0 + pw / 2 + 3, b.x0 + b.w - pw / 2 - 3);
    const sx = cx - pw / 2, sy = top + 3;
    b.sign = { x: sx, y: sy, w: pw, h: ph, cx };
    // 간판 판 모양: 각진 판, 둥근 판, 윗변이 둥근 판
    const shape = b.look.plate;
    const plateD = (x, y, w, h) => {
      if (shape === 'pill') { const r = h / 2; return `M${n(x + r)} ${n(y)}H${n(x + w - r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + w - r)} ${n(y + h)}H${n(x + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + r)} ${n(y)}Z`; }
      if (shape === 'arch') { const r = Math.min(h * 0.7, w / 2); return `M${n(x)} ${n(y + h)}V${n(y + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + r)} ${n(y)}H${n(x + w - r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + w)} ${n(y + r)}V${n(y + h)}Z`; }
      return `M${n(x + 2)} ${n(y)}H${n(x + w - 2)}Q${n(x + w)} ${n(y)} ${n(x + w)} ${n(y + 2)}V${n(y + h - 2)}Q${n(x + w)} ${n(y + h)} ${n(x + w - 2)} ${n(y + h)}H${n(x + 2)}Q${n(x)} ${n(y + h)} ${n(x)} ${n(y + h - 2)}V${n(y + 2)}Q${n(x)} ${n(y)} ${n(x + 2)} ${n(y)}Z`;
    };
    const outer = plateD(sx, sy, pw, ph);
    const inner = plateD(sx + 2.5, sy + 2.5, pw - 5, ph - 5);
    s += `<g class="sign">`;
    s += path(`M${n(sx + pw * 0.18)} ${n(top - 1.5)}h${n(pw * 0.64)}`, `stroke="#141A2D" stroke-width="${n(Math.max(1.6, lw * 2))}" stroke-linecap="round"`);
    s += path(`M${n(sx + pw * 0.22)} ${n(top - 1)}V${n(sy + 1)}M${n(sx + pw * 0.78)} ${n(top - 1)}V${n(sy + 1)}`, `stroke="#2A3350" stroke-width="${n(Math.max(1, lw))}" stroke-dasharray="1.6 1"`);
    s += `<ellipse class="sg" cx="${n(cx)}" cy="${n(sy + ph / 2)}" rx="${n(pw * 0.85)}" ry="${n(ph * 1.4)}" fill="url(#${ids}-glow)"/>`;
    s += path(outer, `fill="${BOARD[b.look.board || 0]}" stroke="rgba(201,210,234,.4)" stroke-width="${n(lw)}"`);
    s += path(inner, `fill="none" stroke="rgba(201,210,234,.16)" stroke-width="${n(lw)}"`);
    const tx = useIcon ? sx + padX + icon + 4 + tw / 2 : cx;
    const ty = sy + ph / 2 + fs * 0.36;
    const iy = sy + (ph - icon) / 2;
    s += `${useIcon ? signIcon(trade, sx + padX, iy, icon, C.on2, lw) : ''}<text x="${n(tx)}" y="${n(ty)}" text-anchor="middle" font-size="${fs}" font-weight="600" fill="${C.on}">${esc(label)}</text>`;
    // 불이 켜진 간판은 위에 겹쳐 두고 투명도만 바꾼다
    b.slSvg = () => `${path(outer, `fill="${C.soft}"`)}${path(inner, `fill="none" stroke="rgba(122,74,0,.35)" stroke-width="${n(lw)}"`)}${useIcon ? signIcon(trade, sx + padX, iy, icon, C.ink, lw) : ''}<text x="${n(tx)}" y="${n(ty)}" text-anchor="middle" font-size="${fs}" font-weight="600" fill="${C.ink}">${esc(label)}</text>`;
    s += `<g class="sl"></g>`;
    s += `</g>`;
    // 숫자 패는 간판 아래에 고리로 매단다. 사유 패도 같은 자리에 붙인다.
    const iy0 = sy + ph + G.gap;
    const tW = G.tallyW, tH = G.tallyH;
    b.info = { y: iy0, cx, tallyBottom: iy0 + tH, tallyW: tW };
    const pill = `x="${n(cx - tW / 2)}" y="${n(iy0)}" width="${n(tW)}" height="${n(tH)}" rx="${n(tH / 2)}"`;
    s += `<g class="tally">${path(`M${n(cx - tW * 0.28)} ${n(sy + ph - 1)}V${n(iy0 + 2)}M${n(cx + tW * 0.28)} ${n(sy + ph - 1)}V${n(iy0 + 2)}`, `stroke="#2A3350" stroke-width="${n(Math.max(1, lw))}"`)}<rect ${pill} fill="rgba(8,12,26,.88)" stroke="rgba(201,210,234,.22)" stroke-width="${n(lw)}"/><text x="${n(cx)}" y="${n(iy0 + tH / 2 + fs * 0.36)}" text-anchor="middle" font-size="${fs}" font-weight="600" fill="${C.on}"></text></g>`;
    // 확인할 때 숫자 패 둘레가 잠깐 밝아진다
    s += `<rect class="tf" ${pill} fill="none" stroke="${C.on}" stroke-width="${n(Math.max(1.5, lw * 1.5))}"/>`;
    s += `<g class="plate"><rect rx="2" fill="#DCE3F1"/><path fill="rgba(255,255,255,.55)"/><text font-size="${fs}" font-weight="600" fill="${C.n1}" text-anchor="middle"></text></g>`;
    return s;
  }

  // 문을 연 가게 앞 보도에 세우는 입간판: 약속 수를 여기로 옮겨 유리 안쪽을 가리지 않는다
  function drawBoard(b, G) {
    const bw = G.tallyW, bh = G.tallyH, lw = G.lw;
    const ground = b.side ? G.yB + Math.min(G.st * 0.16, 10) : Math.min(G.H - 2, G.yF + Math.min(G.kerb * 0.4, 8));
    const legs = Math.max(4, bh * 0.38);
    const x = b.look.door === 'left' ? b.op.x + b.op.w - bw - 3 : b.op.x + 3;
    const y = ground - legs - bh;
    b.board = { x, y, w: bw, h: bh, ground };
    let s = `<g class="board" data-id="${esc(b.id)}">`;
    s += path(`M${n(x + bw * 0.22)} ${n(y + bh)}L${n(x + bw * 0.14)} ${n(ground)}M${n(x + bw * 0.78)} ${n(y + bh)}L${n(x + bw * 0.86)} ${n(ground)}`, `stroke="#070B18" stroke-width="${n(Math.max(1.6, lw * 2))}" stroke-linecap="round"`);
    s += `<rect x="${n(x)}" y="${n(y)}" width="${n(bw)}" height="${n(bh)}" rx="3" fill="rgba(8,12,26,.92)" stroke="rgba(255,227,166,.4)" stroke-width="${n(lw)}"/>`;
    s += `<text x="${n(x + bw / 2)}" y="${n(y + bh / 2 + G.fs * 0.36)}" text-anchor="middle" font-size="${G.fs}" font-weight="600" fill="${C.on}"></text>`;
    s += `</g>`;
    return s;
  }

  // ---------- 배경 ----------
  // 초승달 자리: 지붕, 물탱크, 빈 건물, 철로 기둥 어느 것도 달과 그 빛에 닿지 않는 곳. 그런 곳이 없으면 null(달을 그리지 않는다).
  // 먼 빌딩은 이 자리를 보고 그 아래에서 낮게 세운다.
  function moonSpot(G) {
    const { W, H } = G;
    const r = clamp(Math.min(W, H) * 0.016, 5, 12), R = r * 2.4;
    const obs = [];
    G.all.forEach((b) => { const m = clamp(b.w * 0.05, 2, 14); obs.push([b.x0 - m, b.x0 + b.w + m, Math.min(b.top, Number.isFinite(b.peak) ? b.peak : b.top) - 1]); });
    const back = G.rows[1], front = G.rows[0];
    if (back.length) obs.push([-4, back[0].x0, G.yB - (G.gf[1] + G.up[1] * 0.72) - 3]);
    if (front.length) { const l = front[front.length - 1]; obs.push([l.x0 + l.w, W + 4, G.yF - (G.gf[0] + G.up[0]) * 0.84 - 3]); }
    const cap = G.rail.y - G.rail.trainH * 1.5 - 2 - R;
    const yMin = r + 4;
    const limit = (cx) => obs.reduce((lo, [a, b, y]) => {
      const dx = cx < a ? a - cx : cx > b ? cx - b : 0;
      return dx >= R ? lo : Math.min(lo, y - Math.sqrt(R * R - dx * dx) - 1);
    }, cap);
    // 페이지가 왼쪽 위에 시계와 스위치를 올리므로 오른쪽에서 찾는다
    let best = null;
    for (let cx = W * 0.62; cx <= W - r - 6; cx += 2) {
      const lim = limit(cx);
      if (lim < yMin) continue;
      const d = Math.abs(cx - W * 0.86);
      if (!best || d < best.d) best = { cx, lim, d };
    }
    if (!best) return null;
    return { cx: best.cx, cy: yMin + (best.lim - yMin) * 0.35, r, R };
  }
  // 밝은 원에서 어두운 원이 덮는 부분을 뺀 모양을 경로 하나로 그린다
  function moon(mo, ids) {
    const { cx, cy, r, R } = mo;
    const r2 = r * 0.92, ux = 0.874, uy = -0.486, d = r * 0.515;
    const a = (r * r - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r * r - a * a));
    const bx = cx + ux * a, by = cy + uy * a;
    const p1 = [bx - uy * h, by + ux * h], p2 = [bx + uy * h, by - ux * h];
    return `<circle class="moon-g" cx="${n(cx)}" cy="${n(cy)}" r="${n(R)}" fill="url(#${ids}-cool)"/>` +
      `<path class="moon" d="M${n(p1[0])} ${n(p1[1])}A${n(r)} ${n(r)} 0 1 1 ${n(p2[0])} ${n(p2[1])}A${n(r2)} ${n(r2)} 0 0 0 ${n(p1[0])} ${n(p1[1])}Z" fill="#DCE3F3"/>`;
  }
  function drawBack(G, ids) {
    const { W, H, yB, lw } = G;
    const back = G.rows[1];
    const tops = back.length ? back.map((b) => b.top) : [yB - 40];
    const high = Math.min(...tops), low = Math.max(...tops);
    // 2호선 고가 철로: 지붕선 조금 아래에 두어 기차가 대부분의 지붕 위로 보이고 높은 건물 뒤로만 숨는다
    const trainH = clamp(Math.min(H, W * 0.8) * 0.04, 9, 30);
    const deckH = clamp(trainH * 0.6, 5, 18);
    const deckY = clamp(high + (low - high) * 0.2 + deckH * 0.5, trainH + 3, Math.max(trainH + 3, yB - deckH - 6));
    G.rail = { y: deckY, h: deckH, trainH };
    let s = rect(0, 0, W, H, C.sky0);
    s += rect(0, 0, W, yB + 2, `url(#${ids}-sky)`);
    // 먼 빌딩들
    const rand = rng(91);
    let towers = '', win = '';
    let x = -10;
    const wy = G.narrow ? 5 : 7;
    const mo = moonSpot(G);
    while (x < W) {
      const tw = clamp(W * (0.05 + rand() * 0.07), 18, 120);
      let ty = Math.max(2, deckY * (0.12 + rand() * 0.62) - (G.narrow ? 0 : 10));
      if (mo) {
        const dx = mo.cx < x ? x - mo.cx : mo.cx > x + tw ? mo.cx - x - tw : 0;
        if (dx < mo.R) ty = Math.max(ty, mo.cy + Math.sqrt(mo.R * mo.R - dx * dx) + 2);
      }
      towers += `M${n(x)} ${n(yB)}V${n(ty)}h${n(tw)}V${n(yB)}Z`;
      const cols = Math.max(2, Math.floor(tw / (G.narrow ? 5 : 9)));
      const rows = Math.min(14, Math.floor((deckY - ty) / wy));
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (rand() < 0.07) win += `M${n(x + 3 + c * (tw - 6) / cols)} ${n(ty + 4 + r * wy)}h${G.narrow ? 1.5 : 2.5}v${G.narrow ? 1.2 : 2}h${G.narrow ? -1.5 : -2.5}Z`;
      x += tw + rand() * W * 0.03;
    }
    if (mo) s += moon(mo, ids);
    s += path(towers, `fill="#0F1731"`);
    s += path(win, `fill="rgba(147,161,198,.3)"`);
    let piers = '';
    const ps = clamp(W / 4.5, 80, 300), pw = clamp(W * 0.022, 7, 28);
    for (let px = ps * 0.35; px < W; px += ps) piers += `M${n(px)} ${n(deckY + deckH)}h${n(pw)}l${n(-pw * 0.1)} ${n(deckH * 0.8)}V${n(yB)}h${n(-pw * 0.8)}V${n(deckY + deckH * 1.8)}Z`;
    s += path(piers, `fill="#18223F"`);
    s += `<g class="train"><g class="train-in">${train(G)}</g></g>`;
    s += rect(0, deckY, W, deckH, '#212C4E');
    s += rect(0, deckY + deckH * 0.62, W, deckH * 0.38, '#18213F');
    s += path(`M0 ${n(deckY + 0.5)}H${n(W)}`, `stroke="rgba(201,210,234,.28)" stroke-width="${n(lw)}"`);
    let masts = '';
    const ms = clamp(W / 3.2, 100, 360);
    for (let mx2 = ms * 0.55; mx2 < W; mx2 += ms) masts += `M${n(mx2)} ${n(deckY)}V${n(deckY - trainH * 1.5)}h${n(trainH * 0.7)}`;
    masts += `M0 ${n(deckY - trainH * 1.3)}H${n(W)}`;
    s += path(masts, `stroke="#26304F" stroke-width="${n(Math.max(0.8, lw * 0.8))}" fill="none"`);
    return s;
  }
  function train(G) {
    const { W } = G;
    const h = G.rail.trainH, y = G.rail.y - h;
    const carW = clamp(W * 0.3, 90, 420), gap = 3;
    let body = '', win = '', stripe = '';
    for (let c = 0; c < 4; c++) {
      const x = c * (carW + gap);
      body += `M${n(x + 2)} ${n(y)}h${n(carW - 4)}q2 0 2 2v${n(h - 3)}h${n(-carW)}v${n(-h + 3)}q0 -2 2 -2Z`;
      const ww = carW / 9;
      for (let i = 0; i < 7; i++) win += `M${n(x + ww * (i + 1.1))} ${n(y + h * 0.2)}h${n(ww * 0.62)}v${n(h * 0.36)}h${n(-ww * 0.62)}Z`;
      stripe += `M${n(x)} ${n(y + h * 0.66)}h${n(carW)}v${n(Math.max(1.2, h * 0.08))}h${n(-carW)}Z`;
    }
    G.trainLen = 4 * (carW + gap);
    return path(body, `fill="#2C3758"`) + path(win, `fill="${C.soft}"`) + path(stripe, `fill="#3E7D62"`);
  }

  // ---------- 가리면 안 되는 자리 ----------
  // 간판, 전구 줄, 숫자 패와 사유 패가 차지하는 칸 [x0, y0, x1, y1]. 선, 오토바이, 화분, 볼라드, 사람은 여기를 덮지 않는다.
  function guards(G) {
    const J = A.copy && A.copy.judge;
    const worst = J ? Math.max(textW(J.shortPledges(20), G.fs, 600), textW(J.shortShops(7), G.fs, 600)) : 0;
    const out = [];
    G.all.forEach((b) => {
      const bg = b.bulbs, sg = b.sign, inf = b.info;
      if (!bg || !sg || !inf) return;
      const low = bg.bulbs.reduce((p, q) => Math.max(p, q.y), bg.hook);
      out.push([bg.wa - 1, bg.hook - 2, bg.wb + 1, low + bg.r + 1, 'bulb', b.id]);
      out.push([sg.x - 1, sg.y - 5, sg.x + sg.w + 1, sg.y + sg.h + 1, 'sign', b.id]);
      out.push([inf.cx - G.tallyW / 2 - 1, inf.y - 1, inf.cx + G.tallyW / 2 + 1, inf.y + G.tallyH + 1, 'num', b.id]);
      // 사유 패는 문구에 따라 폭이 달라지므로 가장 긴 문구의 자리를 잡는다
      const pw = Math.min(b.w - 8, Math.max(worst + 12, G.wordsW));
      const px = clamp(inf.cx - pw / 2, b.x0 + 4, b.x0 + b.w - pw - 4);
      out.push([px - 1, inf.y - 3, px + pw + 1, inf.y + G.plateLines * G.lineH + G.platePad + 1, 'plate', b.id]);
    });
    return out;
  }
  const hitAny = (list, x0, y0, x1, y1) => list.some((g) => x0 < g[2] && x1 > g[0] && y0 < g[3] && y1 > g[1]);
  // 2차 베지어 곡선 위의 점들
  function quadPts(x0, y0, cx, cy, x1, y1) {
    const k = Math.max(4, Math.ceil(Math.abs(x1 - x0) / 2));
    const pts = [];
    for (let i = 0; i <= k; i++) { const t = i / k, u = 1 - t; pts.push([u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]); }
    return pts;
  }

  // 전봇대, 전선, 가로등 하나
  function drawPoles(G, ids) {
    const back = G.rows[1];
    const { W, yB, lw } = G;
    const street = G.st;
    if (back.length < 2) return '';
    const guard = G.guard || [];
    // 길가에 세운 것은 입간판 자리도 피한다
    const solid = guard.concat(back.filter((b) => b.board).map((b) => [b.board.x - 2, b.board.y - 2, b.board.x + b.board.w + 2, b.board.ground]));
    const spots = [];
    const pick = back.length >= 4 ? [0, 2] : [0];
    pick.forEach((i) => { const a = back[i], b2 = back[i + 1]; if (a && b2) spots.push((a.x0 + a.w + b2.x0) / 2); });
    const pw = G.narrow ? 3 : clamp(W * 0.006, 4, 9);
    const baseY = yB + street * 0.16;
    // 전봇대는 1층 두 배 남짓 높이. 하늘이 낮으면 철로 아래까지만.
    const gfB = G.gf[1];
    const topY = Math.max(3, Math.max(yB - gfB * 1.9 - (G.narrow ? 10 : 20), G.rail.y + G.rail.h + (G.narrow ? 2 : 8)));
    let s = '';
    let wires = '';
    const gapW = G.narrow ? 3 : clamp(G.H * 0.012, 5, 11);
    const wy = [0, 1, 2].map((k) => topY + (G.narrow ? 3 : 6) + k * gapW);
    const xs = [-20, ...spots, W + 20];
    const pad = Math.max(1, lw);
    const crosses = (pts) => pts.some(([x, y]) => hitAny(guard, x - pad, y - pad, x + pad, y + pad));
    // 전선은 간판, 숫자, 패, 전구를 지나지 않는다. 덜 늘어지게 해 보고, 그래도 닿으면 그 칸에서는 그 선과 그 아래 선을 긋지 않는다(낮은 그림에서는 전선이 없다).
    for (let i = 0; i < xs.length - 1; i++) {
      const xa = xs[i], xb = xs[i + 1];
      for (let k = 0; k < 3; k++) {
        const y = wy[k];
        const sag0 = clamp((xb - xa) * 0.05, 3, 34) * (1 + k * 0.18);
        const sag = [1, 0.6, 0.3].map((f) => sag0 * f).find((sg) => !crosses(quadPts(xa, y, (xa + xb) / 2, y + 2 * sg, xb, y)));
        if (sag === undefined) break;
        wires += `M${n(xa)} ${n(y)}Q${n((xa + xb) / 2)} ${n(y + 2 * sag)} ${n(xb)} ${n(y)}`;
      }
    }
    // 전봇대에서 건물로 들어가는 선 하나
    if (back[1]) {
      const tx = back[1].x0 + back[1].w * 0.18, ty = Math.max(back[1].top + (G.narrow ? 4 : 10), wy[2] + 4);
      const cy = Math.max(wy[2], ty) + (G.narrow ? 4 : 12), mid = (spots[0] + tx) / 2;
      if (!crosses(quadPts(spots[0], wy[2], mid, cy, tx, ty))) wires += `M${n(spots[0])} ${n(wy[2])}Q${n(mid)} ${n(cy)} ${n(tx)} ${n(ty)}`;
    }
    if (wires) s += path(wires, `stroke="${C.wire}" stroke-width="${n(Math.max(0.9, lw * 0.9))}" fill="none"`);
    spots.forEach((px, i) => {
      s += rect(px - pw / 2, topY, pw, baseY - topY, '#2A3350');
      s += rect(px - pw / 2, topY, pw * 0.35, baseY - topY, 'rgba(201,210,234,.12)');
      const arm = G.narrow ? 12 : clamp(W * 0.03, 16, 44);
      if (!hitAny(guard, px - arm / 2, wy[0] - 1, px + arm / 2, wy[0] + 1.5)) s += rect(px - arm / 2, wy[0] - 1, arm, Math.max(1.5, lw * 1.6), '#1E2640');
      if (i === 0) {
        const tr = clamp(W * 0.012, 4, 14);
        if (!hitAny(guard, px + pw / 2, wy[2] + 4, px + pw / 2 + tr * 1.4, wy[2] + 4 + tr * 2)) s += `<rect x="${n(px + pw / 2)}" y="${n(wy[2] + 4)}" width="${n(tr * 1.4)}" height="${n(tr * 2)}" rx="${n(tr * 0.3)}" fill="#323C5C"/>`;
      }
    });
    // 길가의 작은 것들: 볼라드, 배달 오토바이, 화분. 간판, 패, 입간판에 걸리면 낮추거나 다른 자리로 옮기고, 둘 곳이 없으면 두지 않는다.
    const sideY = yB + street * 0.2;
    const blocked = (x0, y0, x1, y1) => hitAny(solid, x0, y0, x1, y1);
    let dark = '';
    const bh = Math.max(4, Math.min(street * 0.16, 14)), bw = G.narrow ? 2.4 : clamp(W * 0.004, 3, 6);
    back.forEach((b, i) => {
      if (i % 2) return;
      const bx = b.x0 + b.w * 0.5 + (i ? b.w * 0.3 : -b.w * 0.36);
      let h = bh;
      while (h >= 3 && blocked(bx - 0.5, sideY - h - bw / 2 - 1, bx + bw + 0.5, sideY)) h -= 1;
      if (h >= 3) dark += `M${n(bx)} ${n(sideY)}v${n(-h)}q0 ${n(-bw / 2)} ${n(bw / 2)} ${n(-bw / 2)}t${n(bw / 2)} ${n(bw / 2)}v${n(h)}Z`;
    });
    if (back[1] && spots[0]) {
      const sz0 = clamp(Math.min(street * 0.62, G.gf[1] * 0.4), 14, 64), gy = sideY + Math.min(street * 0.04, 4);
      const off = G.narrow ? 5 : 12;
      const places = (sz) => [spots[0] + off, spots[1] ? spots[1] + off : -1, back[0].x0 - sz * 1.2 - 3];
      const fits = (gx, sz) => gx >= 1 && gx + sz * 1.2 <= W - 1 && !blocked(gx, gy - sz * 0.9 - 1, gx + sz * 1.2, gy);
      let put = null;
      [Math.max(12, sz0 * 0.7), 12].forEach((lo) => {
        for (let p = 0; p < 3 && !put; p++) for (let sz = sz0; sz >= lo && !put; sz -= 1) { const gx = places(sz)[p]; if (fits(gx, sz)) put = [gx, sz]; }
      });
      if (put) {
        const [gx, sz] = put, wr = sz * 0.17;
        dark += `M${n(gx + sz * 0.2 + wr)} ${n(gy - wr)}a${n(wr)} ${n(wr)} 0 1 1 ${n(-wr * 2)} 0a${n(wr)} ${n(wr)} 0 1 1 ${n(wr * 2)} 0Z`;
        dark += `M${n(gx + sz * 0.95 + wr)} ${n(gy - wr)}a${n(wr)} ${n(wr)} 0 1 1 ${n(-wr * 2)} 0a${n(wr)} ${n(wr)} 0 1 1 ${n(wr * 2)} 0Z`;
        dark += `M${n(gx + sz * 0.08)} ${n(gy - wr * 1.4)}L${n(gx + sz * 0.12)} ${n(gy - sz * 0.5)}H${n(gx + sz * 0.52)}L${n(gx + sz * 0.62)} ${n(gy - sz * 0.34)}H${n(gx + sz * 0.72)}L${n(gx + sz * 0.78)} ${n(gy - sz * 0.82)}H${n(gx + sz * 0.9)}L${n(gx + sz * 0.86)} ${n(gy - sz * 0.74)}L${n(gx + sz * 1.02)} ${n(gy - wr * 1.6)}L${n(gx + sz * 0.95)} ${n(gy - wr)}H${n(gx + sz * 0.2)}Z`;
        dark += `M${n(gx + sz * 0.04)} ${n(gy - sz * 0.53)}h${n(sz * 0.36)}v${n(-sz * 0.36)}h${n(-sz * 0.36)}Z`;
      }
    }
    const last = back[back.length - 1];
    if (last && !G.narrow) {
      const px = last.x0 + last.w * 0.08, pw2 = clamp(last.w * 0.16, 14, 50), ph2 = pw2 * 0.45;
      if (!blocked(px - 1, sideY - ph2 - pw2 * 0.62, px + pw2 + 1, sideY)) {
        dark += `M${n(px)} ${n(sideY)}v${n(-ph2)}h${n(pw2)}v${n(ph2)}Z`;
        dark += `M${n(px + pw2 * 0.1)} ${n(sideY - ph2)}q${n(pw2 * 0.05)} ${n(-pw2 * 0.6)} ${n(pw2 * 0.3)} ${n(-pw2 * 0.45)}q${n(pw2 * 0.15)} ${n(-pw2 * 0.4)} ${n(pw2 * 0.35)} ${n(-pw2 * 0.1)}q${n(pw2 * 0.3)} ${n(-pw2 * 0.05)} ${n(pw2 * 0.15)} ${n(pw2 * 0.55)}Z`;
      }
    }
    if (dark) s += path(dark, `fill="#090E1E"`);
    // 가로등: 차갑고 약한 빛. 등은 간판과 전구 줄보다 위에 단다.
    const lx = spots[0];
    const la = G.narrow ? 9 : clamp(W * 0.028, 14, 40);
    const hr = G.narrow ? 3.5 : clamp(W * 0.008, 5, 12);
    let ly = Math.max(topY + 8, Math.min(...back.map((b) => b.gfTop)) - (G.narrow ? 5 : 14));
    while (ly > topY + 2 && hitAny(guard, lx, ly - 6, lx + la + hr, ly + 4)) ly -= 1;
    s += `<ellipse cx="${n(lx + la)}" cy="${n(yB + street * 0.5)}" rx="${n(clamp(W * 0.12, 40, 200))}" ry="${n(street * 0.42)}" fill="url(#${ids}-cool)" opacity=".75"/>`;
    s += `<circle cx="${n(lx + la)}" cy="${n(ly + 3)}" r="${n(clamp(W * 0.05, 18, 80))}" fill="url(#${ids}-cool)"/>`;
    s += path(`M${n(lx)} ${n(ly - 4)}q${n(la * 0.6)} ${n(-4)} ${n(la)} 2`, `stroke="#2A3350" stroke-width="${n(Math.max(1.5, lw * 1.6))}" fill="none"`);
    s += `<ellipse cx="${n(lx + la)}" cy="${n(ly + 0.5)}" rx="${n(hr)}" ry="${n(G.narrow ? 1.8 : 3)}" fill="#DDE4F4"/>`;
    return s;
  }

  function drawStreet(G) {
    const { W, H, yB, yF, kerb, lw } = G;
    const street = G.st;
    const side = Math.min(street * 0.2, 16);
    let s = rect(0, yB, W, yF - yB, '#111930');
    s += rect(0, yB, W, side, '#19223E');
    s += rect(0, yB + side - 1, W, Math.max(1.5, lw * 1.5), '#2A3456');
    let j = '';
    const js = clamp(W / 26, 12, 40);
    for (let x = js * 0.5; x < W; x += js) j += `M${n(x)} ${n(yB)}v${n(side - 1)}`;
    s += path(j, `stroke="rgba(6,10,22,.5)" stroke-width="${n(lw)}"`);
    // 맨홀, 배수구, 덧댄 아스팔트
    const mh = Math.min(street * 0.14, 14);
    s += `<ellipse cx="${n(W * 0.6)}" cy="${n(yB + street * 0.62)}" rx="${n(mh * 2.2)}" ry="${n(mh * 0.55)}" fill="#0C1326" stroke="rgba(201,210,234,.1)" stroke-width="${n(lw)}"/>`;
    s += rect(W * 0.28, yB + side + 1, clamp(W * 0.05, 12, 60), Math.max(2, street * 0.04), '#0A1022');
    if (street > 50) s += path(`M${n(W * 0.08)} ${n(yB + street * 0.78)}l${n(W * 0.1)} ${n(-street * 0.04)}l${n(W * 0.06)} ${n(street * 0.07)}l${n(-W * 0.14)} ${n(street * 0.02)}Z`, `fill="#0F1629"`);
    s += rect(0, yF, W, H - yF, '#19223E');
    s += rect(0, yF, W, Math.max(1.5, lw * 1.5), '#2A3456');
    let k = '';
    for (let x = js * 0.3; x < W; x += js * 1.3) k += `M${n(x)} ${n(yF + 2)}v${n(kerb)}`;
    s += path(k, `stroke="rgba(6,10,22,.5)" stroke-width="${n(lw)}"`);
    if (kerb > 24) s += rect(0, yF + kerb * 0.62, W, Math.max(1.5, lw * 1.5), 'rgba(6,10,22,.4)');
    return s;
  }

  // 빈 건물(가게가 아닌 곳)
  function drawFiller(G, x0, x1, base, h, toneIdx, kind) {
    const w = x1 - x0;
    if (w < 6) return '';
    const top = base - h;
    let s = rect(x0, top, w, h, C.brick[toneIdx]);
    s += rect(x0, top, w, h, 'rgba(11,18,38,.35)');
    s += rect(x0 - 1, top - 2, w + 2, 3, C.concrete);
    const course = G.narrow ? 2.4 : clamp(w * 0.02, 3, 6);
    s += path(brickHints(x0 + 2, top + 4, w - 4, h - 8, rng(hash(kind)), course), `stroke="rgba(226,200,210,.08)" stroke-width="${n(G.lw)}" fill="none"`);
    if (w > 16) {
      const dw = Math.min(w * 0.5, G.narrow ? 14 : 40), dh = Math.min(h * 0.5, G.narrow ? 26 : 70);
      s += rect(x0 + (w - dw) / 2, base - dh, dw, dh, '#151C30');
      const fl = clamp(Math.floor((h - dh) / Math.max(30, dh)), 1, 3);
      for (let i = 0; i < fl; i++) s += steelWindow(x0 + (w - dw) / 2, top + h * 0.08 + i * (h - dh) / fl, dw, Math.min(h * 0.18, dh * 0.6), 2, 2, G, false);
    }
    return s;
  }

  // 문 연 가게 앞의 사람들. 간판과 입간판은 가리지 않는다. 한 사람이 한 경로다.
  function drawPeople(G, b) {
    const back = b.side === 1;
    const r = rng(hash('p' + b.id + b.slot));
    const foot = back ? G.yB + G.st * (0.5 + r() * 0.12) : G.yF + G.kerb * 0.5;
    // 머리가 간판에 닿지 않는 키까지만
    const signLow = b.sign ? b.sign.y + b.sign.h + 3 : -Infinity;
    const tall = Math.min(clamp(b.op.h * (back ? 0.66 : 0.62), 14, 150), (foot - signLow) / 1.03);
    const bd = b.board;
    const zones = [[b.x0 + 4, bd.x - 3], [bd.x + bd.w + 3, b.x0 + b.w - 4]].filter((z) => z[1] - z[0] > tall * 0.3);
    const casts = [[[-0.13, 1, 0], [0.13, 0.9, 1]], [[0, 1, 3]], [[-0.12, 0.95, 2], [0.12, 1.03, 0]], [[0, 0.97, 1]], [[-0.14, 1.02, 0], [0.14, 0.94, 3]]];
    const cast = casts[(hash(b.id) + b.slot) % casts.length];
    const zone = zones.sort((p, q) => (q[1] - q[0]) - (p[1] - p[0]))[0];
    let s = '';
    b.people = [];
    cast.forEach((c) => {
      const h = tall * c[1];
      let cx;
      if (zone) { const mid = (zone[0] + zone[1]) / 2; cx = clamp(mid + c[0] * tall * 1.4, zone[0] + h * 0.16, zone[1] - h * 0.16); }
      else cx = b.x0 + b.w * (0.3 + 0.4 * r());
      if (h < 12) return;
      b.people.push(cx);
      s += `<path class="p" d="${person(cx, foot, h, c[2])}" fill="${C.sky0}" opacity=".95"/>`;
    });
    return s;
  }

  // ---------- 그림 전체 ----------
  function mount(host, opts) {
    opts = opts || {};
    const ids = 'al' + (++uid);
    const st = { shops: [], counts: {}, mode: 'usual', focus: null, here: null, final: null, fx: {}, key: '', mine: null, inset: 0, play: null, short: {}, shortKey: '{}' };
    let svg = null, G = null, refs = {}, dead = false, ro = null, rafId = 0, buildRaf = 0, lastBuild = 0, resizeTimer = 0;
    // 여는 순간 뒤에 온 다시 그리기(크기, 글꼴)는 판정 장면이 끝난 뒤로 미룬다
    let pendingBuild = false;
    // '내 가게' 표지를 마지막으로 놓은 때의 모습(판정 또는 모드). 바뀌면 다시 놓는다.
    let mineKey = null;
    let play = null;
    const anims = new Set();
    const mq = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    const reducedNow = () => !!(mq && mq.matches);
    const now = () => (document.timeline && typeof document.timeline.currentTime === 'number' ? document.timeline.currentTime : performance.now());

    const wrap = document.createElement('div');
    wrap.className = 'al-wrap';
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'al-scene m-usual');
    svg.setAttribute('role', 'group');
    // 크기가 바뀌는 잠깐 동안에도 빈 띠가 보이지 않게 덮어 맞춘다
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    wrap.appendChild(svg);
    host.appendChild(wrap);

    // ---------- 움직임 ----------
    // 요소마다 건 움직임을 따로 적어 둔다. el.getAnimations()는 부를 때마다 스타일 계산을 강제해 느린 폰에서 오래 걸린다.
    const byEl = new Map();
    function run(el, frames, o, start) {
      if (!el || typeof el.animate !== 'function') return null;
      const fill = o.fill || 'backwards';
      const a = el.animate(frames, Object.assign({ easing: EASE }, o, { fill }));
      anims.add(a);
      let set = byEl.get(el);
      if (!set) { set = new Set(); byEl.set(el, set); }
      set.add(a);
      const drop = () => { anims.delete(a); set.delete(a); if (!set.size && byEl.get(el) === set) byEl.delete(el); };
      a.oncancel = drop;
      // 끝 모습을 붙들지 않는 움직임은 끝나면 목록에서 뺀다
      if (fill === 'backwards' || fill === 'none') a.onfinish = drop;
      if (typeof start === 'number') a.startTime = start;
      return a;
    }
    function stopEl(el) {
      const set = el ? byEl.get(el) : null;
      if (set) [...set].forEach((a) => a.cancel());
    }
    function cancelAll() {
      const list = [...anims];
      anims.clear();
      list.forEach((a) => a.cancel());
      byEl.clear();
    }

    function size() {
      const r = host.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return [0, 0];
      return [Math.max(200, Math.round(r.width)), Math.max(150, Math.round(r.height))];
    }

    function build() {
      if (dead) return;
      const [W, H] = size();
      if (!W) return;
      pendingBuild = false;
      if (buildRaf) { cancelAnimationFrame(buildRaf); buildRaf = 0; }
      const fo = document.activeElement && svg.contains(document.activeElement) ? document.activeElement.getAttribute('data-id') : null;
      cancelAll();
      lastBuild = performance.now();
      G = plan(W, H, st.shops, st.inset);
      G.font = fontReady();
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.setAttribute('width', W);
      svg.setAttribute('height', H);
      let defs = `<defs>`;
      defs += `<linearGradient id="${ids}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.sky0}"/><stop offset=".45" stop-color="#111A39"/><stop offset="1" stop-color="#22305C"/></linearGradient>`;
      defs += `<radialGradient id="${ids}-glow"><stop offset="0" stop-color="${C.light}" stop-opacity=".75"/><stop offset=".35" stop-color="${C.light}" stop-opacity=".28"/><stop offset="1" stop-color="${C.light}" stop-opacity="0"/></radialGradient>`;
      // 켜진 전구 하나: 가운데 단단한 알, 바깥은 번지는 빛
      defs += `<radialGradient id="${ids}-bulb"><stop offset="0" stop-color="#FFF3D2"/><stop offset=".16" stop-color="${C.light}"/><stop offset=".27" stop-color="${C.light}"/><stop offset=".31" stop-color="${C.light}" stop-opacity=".5"/><stop offset=".6" stop-color="${C.light}" stop-opacity=".16"/><stop offset="1" stop-color="${C.light}" stop-opacity="0"/></radialGradient>`;
      defs += `<radialGradient id="${ids}-pool"><stop offset="0" stop-color="${C.light}" stop-opacity=".5"/><stop offset=".5" stop-color="${C.light}" stop-opacity=".2"/><stop offset="1" stop-color="${C.light}" stop-opacity="0"/></radialGradient>`;
      defs += `<radialGradient id="${ids}-lb"><stop offset="0" stop-color="${C.lit[1]}" stop-opacity=".95"/><stop offset=".55" stop-color="${C.lit[0]}" stop-opacity=".55"/><stop offset="1" stop-color="${C.lit[0]}" stop-opacity="0"/></radialGradient>`;
      defs += `<radialGradient id="${ids}-cool"><stop offset="0" stop-color="${C.on2}" stop-opacity=".26"/><stop offset="1" stop-color="${C.on2}" stop-opacity="0"/></radialGradient>`;
      defs += `<radialGradient id="${ids}-wash" cy=".35"><stop offset="0" stop-color="${C.light}" stop-opacity=".22"/><stop offset="1" stop-color="${C.light}" stop-opacity="0"/></radialGradient>`;
      // 확인 띠: 차가운 흰빛이 가운데만 은은하게
      defs += `<linearGradient id="${ids}-band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.on}" stop-opacity="0"/><stop offset=".5" stop-color="${C.on}" stop-opacity=".2"/><stop offset="1" stop-color="${C.on}" stop-opacity="0"/></linearGradient>`;
      // 그림 조각을 먼저 만들어 가게 위치(op)를 얻는다
      const shopSvg = {};
      G.all.forEach((b) => { shopSvg[b.id] = drawShop(b, G, ids) + drawParts(b, G, ids); });
      G.guard = guards(G);
      G.all.forEach((b) => { defs += `<clipPath id="${ids}-op-${b.id}"><rect x="${n(b.op.x)}" y="${n(b.op.y)}" width="${n(b.op.w)}" height="${n(b.op.h)}"/></clipPath>`; });
      defs += `</defs>`;
      let s = defs;
      // 전구 하나가 약속 한 건이라는 설명은 화면 읽기 프로그램에 준다
      const bulbNote = A.copy && A.copy.scene ? A.copy.scene.bulb : '';
      if (bulbNote) { s += `<desc id="${ids}-d">${esc(bulbNote)}</desc>`; svg.setAttribute('aria-describedby', ids + '-d'); }
      s += `<g class="deco" aria-hidden="true">${drawBack(G, ids)}</g>`;
      const back = G.rows[1], front = G.rows[0];
      const fillB = back.length ? G.gf[1] + G.up[1] * 0.72 : 0;
      if (back.length) s += `<g class="deco" aria-hidden="true">${drawFiller(G, -4, back[0].x0 - (G.narrow ? 3 : 6), G.yB, fillB, 0, 'bl')}</g>`;
      // 그림은 칠하는 순서대로(건너편 줄, 길, 앞줄), 누를 수 있는 자리는 맨 위에 A부터 차례로 둔다
      back.forEach((b) => { s += visGroup(b, shopSvg[b.id]); });
      s += `<g class="deco" aria-hidden="true">${drawStreet(G)}`;
      s += `<ellipse class="wash" cx="${n(G.W / 2)}" cy="${n(G.yB + G.st * 0.5)}" rx="${n(G.W * 0.62)}" ry="${n(Math.max(G.st * 0.9, 20))}" fill="url(#${ids}-wash)"/>`;
      back.forEach((b) => { s += `<ellipse class="pool" data-id="${esc(b.id)}" cx="${n(b.op.x + b.op.w / 2)}" cy="${n(G.yB + G.st * 0.36)}" rx="${n(b.w * 0.7)}" ry="${n(Math.max(G.st * 0.42, 8))}" fill="url(#${ids}-pool)"/>`; });
      // 입간판 자리를 먼저 정해 두어야 길가의 물건이 그 자리를 피한다
      const boardsB = back.map((b) => drawBoard(b, G)).join('');
      s += drawPoles(G, ids);
      s += boardsB;
      back.forEach((b) => { s += `<g class="ppl" data-id="${esc(b.id)}">${drawPeople(G, b)}</g>`; });
      s += `</g>`;
      front.forEach((b) => { s += visGroup(b, shopSvg[b.id]); });
      if (front.length) { const last = front[front.length - 1]; s += `<g class="deco" aria-hidden="true">${drawFiller(G, last.x0 + last.w + (G.narrow ? 3 : 6), G.W + 4, G.yF, (G.gf[0] + G.up[0]) * 0.84, 1, 'fr')}</g>`; }
      s += `<g class="deco" aria-hidden="true">`;
      front.forEach((b) => { s += `<ellipse class="pool" data-id="${esc(b.id)}" cx="${n(b.op.x + b.op.w / 2)}" cy="${n(G.yF + G.kerb * 0.2)}" rx="${n(b.w * 0.66)}" ry="${n(Math.max(G.kerb * 1.6, 10))}" fill="url(#${ids}-pool)"/>`; });
      front.forEach((b) => { s += drawBoard(b, G); });
      front.forEach((b) => { s += `<g class="ppl" data-id="${esc(b.id)}">${drawPeople(G, b)}</g>`; });
      s += `</g>`;
      s += `<g class="mine-l" aria-hidden="true"></g>`;
      // '지금 여기'는 앞줄보다 위에 그려 가려지지 않게 한다
      s += `<g class="here" aria-hidden="true"></g>`;
      s += `<g class="hits">`;
      st.shops.forEach((s0) => { const b = G.all.find((x) => x.id === s0.id); if (b) s += hitGroup(b); });
      s += `</g>`;
      svg.innerHTML = s;
      svg.style.setProperty('--t0', n(-(G.trainLen || 0) - 10) + 'px');
      refs = {};
      const q = (sel) => svg.querySelector(sel);
      svg.querySelectorAll('.sv').forEach((g) => {
        const id = g.getAttribute('data-id');
        const k = cssEsc(id);
        const board = q(`.board[data-id="${k}"]`), ppl = q(`.ppl[data-id="${k}"]`);
        refs[id] = {
          v: g, f: q(`.shop[data-id="${k}"]`), b: G.all.find((x) => x.id === id),
          bulbs: [...g.querySelectorAll('.bn')], str: g.querySelector('.str'), halo: g.querySelector('.halo'),
          tally: g.querySelector('.tally'), tallyText: g.querySelector('.tally text'), tf: g.querySelector('.tf'), plate: g.querySelector('.plate'),
          shutter: g.querySelector('.shutter'), inner: g.querySelector('.inner'), lw: g.querySelector('.lw'), sl: g.querySelector('.sl'), sg: g.querySelector('.sg'),
          veil: g.querySelector('.veil'), band: g.querySelector('.band'),
          board, boardText: board ? board.querySelector('text') : null,
          pool: q(`.pool[data-id="${k}"]`), ppl, persons: ppl ? [...ppl.querySelectorAll('.p')] : [],
          vs: null, text: '', aria: ''
        };
      });
      refs.$wash = q('.wash');
      refs.$train = q('.train-in');
      placeHere();
      placeMine();
      apply('none');
      // 판정 중에 다시 그렸으면 같은 시작 시각으로 움직임을 다시 건다(이어서 보인다)
      if (play && !play.reduced && play.plan) {
        replayParts(play);
        // 그림 없이 시작한 판정이면 남은 조각을 이제 제때 만든다
        if (play.late) { play.late = false; runParts(play); }
      }
      if (fo && refs[fo] && refs[fo].f) refs[fo].f.focus();
    }
    function cssEsc(v) { return String(v).replace(/["\\]/g, '\\$&'); }

    function visGroup(b, inner) {
      return `<g class="sv" data-id="${esc(b.id)}" aria-hidden="true">` + inner +
        `<rect class="band" x="${n(b.x0)}" y="${n(b.gfTop - 2)}" width="${n(b.bandW = Math.max(16, b.w * 0.42))}" height="${n(b.base - b.gfTop + 2)}" fill="url(#${ids}-band)"/>` +
        `<rect class="veil" x="${n(b.x0 - 1)}" y="${n(b.top - 2)}" width="${n(b.w + 2)}" height="${n(b.base - b.top + 2)}" fill="${C.sky0}"/>` +
        `</g>`;
    }
    function hitGroup(b) {
      const badge = badgeBox(b, G.tallyW);
      return `<g class="shop" data-id="${esc(b.id)}">` +
        `<rect class="hit" x="${n(b.x0)}" y="${n(b.top)}" width="${n(b.w)}" height="${n(b.base - b.top)}" fill="transparent"/>` +
        // 간판과 약속 수 배지를 같은 버튼의 맨 위 누름 영역으로 둔다. 장식 그룹은 계속 읽기/클릭에서 제외한다.
        `<g class="shop-badge"><rect class="badge-hit" ${badge} rx="5" fill="transparent"/>` +
        `<rect class="badge-outline" ${badge} rx="5" fill="none" stroke="${C.on2}" stroke-width="1"/></g>` +
        `<rect class="ring" x="${n(b.x0 + 1)}" y="${n(b.top + 1)}" width="${n(b.w - 2)}" height="${n(b.base - b.top - 2)}" rx="6" fill="none" stroke="${C.light}" stroke-width="2"/>` +
        `</g>`;
    }
    function badgeBox(b, tallyW) {
      const x = Math.min(b.sign.x, b.info.cx - tallyW / 2) - 2;
      const right = Math.max(b.sign.x + b.sign.w, b.info.cx + tallyW / 2) + 2;
      const y = b.sign.y - 2;
      return `x="${n(x)}" y="${n(y)}" width="${n(right - x)}" height="${n(b.info.tallyBottom - y + 2)}"`;
    }

    function count(id) { const v = Number(st.counts[id]); return Number.isFinite(v) && v > 0 ? Math.floor(v) : 0; }
    function promiseSet() {
      const want = ['A', 'B', 'C', 'D', 'E'].filter((id) => st.shops.some((s) => s.id === id));
      if (want.length >= 5) return new Set(want);
      return new Set(st.shops.slice(0, 5).map((s) => s.id));
    }
    function shortReason(off) {
      const j = A.copy && A.copy.judge;
      if (!off || !j) return '';
      const miss = Math.max(1, (Number(off.need) || 0) - (Number(off.have) || 0));
      return off.reason === 'shops' ? j.shortShops(miss) : j.shortPledges(miss);
    }
    // 골목 입구에서 가까운 차례
    const byMetre = (p, q) => p.b.x - q.b.x || p.b.side - q.b.side;

    // 가게 하나가 지금 어떻게 보여야 하는지
    function want(s0, ps) {
      const r = refs[s0.id], m = r.b.m, c = count(s0.id), mode = st.mode;
      const v = Object.assign({}, NONE);
      if (st.play) { v.str = true; v.lit = Math.min(c, m); v.tally = true; }
      else if (st.final) {
        const fx = st.fx[s0.id] || {};
        v.str = true; v.up = !!fx.up; v.out = !!fx.out;
        v.lit = fx.out || fx.dark ? 0 : Math.min(c, m);
        v.tally = !v.out && !v.up;
        v.board = v.up;
      } else if (mode === 'promise') {
        v.str = true;
        if (ps && ps.has(s0.id)) { v.lit = m; v.up = true; }
      } else if (mode === 'prepare') v.str = true;
      else if (mode === 'pledge') { v.str = true; v.lit = Math.min(c, m); v.tally = true; }
      const dim = !!st.focus && st.focus !== s0.id && !st.final && !st.play && (mode === 'prepare' || mode === 'pledge');
      v.veil = v.out ? 0.2 : dim ? (mode === 'prepare' ? 0.5 : 0.3) : 0;
      return v;
    }
    // 문을 연 모습(유리 안쪽, 불 켜진 간판)은 처음 필요할 때 만든다
    function fillLit(r) {
      if (!r || r.filled) return;
      r.filled = true;
      if (r.inner && r.b.innerSvg) r.inner.innerHTML = r.b.innerSvg();
      if (r.sl && r.b.slSvg) r.sl.innerHTML = r.b.slSvg();
    }
    function setClasses(r, v) {
      const g = r.v;
      if (v.up) fillLit(r);
      g.classList.toggle('strings', v.str);
      g.classList.toggle('up', v.up);
      g.classList.toggle('out', v.out);
      g.classList.toggle('show-tally', v.tally);
      g.classList.toggle('dim3', v.veil === 0.3);
      g.classList.toggle('dim5', v.veil === 0.5);
      r.bulbs.forEach((el, i) => el.classList.toggle('on', i < v.lit));
      if (r.board) r.board.classList.toggle('on', v.board);
      if (r.pool) r.pool.classList.toggle('on', v.up);
      if (r.ppl) r.ppl.classList.toggle('on', v.up);
    }
    // 바뀐 부분만 그 요소에서 움직인다. ci: 약속이 모인 밤 미리보기에서의 차례(-1 = 차례 없음)
    function animShop(r, o, v, rm, ci) {
      const b = r.b;
      const base = ci >= 0 ? 120 + ci * 190 : 0;
      const F = (el, a, z, dur, delay) => {
        if (!el) return;
        stopEl(el);
        run(el, [{ opacity: a }, { opacity: z }], { duration: rm ? 200 : dur, delay: rm ? 0 : delay || 0, easing: rm ? 'linear' : EASE });
      };
      if (o.str !== v.str) F(r.str, +o.str, +v.str, 260);
      if (o.lit !== v.lit) {
        const lo = Math.min(o.lit, v.lit), hi = Math.max(o.lit, v.lit);
        for (let i = lo; i < hi && i < r.bulbs.length; i++) {
          const on = i < v.lit;
          const d = ci >= 0 ? base + (520 * i) / Math.max(1, r.bulbs.length) : on ? (i - lo) * 35 : (hi - 1 - i) * 25;
          F(r.bulbs[i], on ? 0 : 1, on ? 1 : 0, on ? 240 : 180, d);
        }
      }
      if (o.up !== v.up) {
        const d0 = ci >= 0 ? base + 520 : 0;
        if (v.up) {
          if (!rm) { stopEl(r.shutter); run(r.shutter, [{ transform: 'translateY(0px)' }, { transform: `translateY(${n(b.lift)}px)` }], { duration: 700, delay: d0, easing: LIFT }); }
          F(r.inner, 0, 1, 300, d0); F(r.lw, 0, 1, 700, d0 + 120); F(r.sg, 0, 1, 600, d0 + 120); F(r.sl, 0, 1, 280, d0 + 260);
          F(r.pool, 0, 1, 800, d0 + 200); F(r.ppl, 0, 1, 500, d0 + 420);
        } else {
          if (!rm) { stopEl(r.shutter); run(r.shutter, [{ transform: `translateY(${n(b.lift)}px)` }, { transform: 'translateY(0px)' }], { duration: 520, easing: 'cubic-bezier(.55, 0, .25, 1)' }); }
          F(r.inner, 1, 0, 160, 380); F(r.lw, 1, 0, 260); F(r.sg, 1, 0, 260); F(r.sl, 1, 0, 200); F(r.pool, 1, 0, 260); F(r.ppl, 1, 0, 200);
        }
      }
      if (o.tally !== v.tally) F(r.tally, +o.tally, +v.tally, 200, v.tally && o.up ? 300 : 0);
      if (o.board !== v.board) F(r.board, +o.board, +v.board, 220);
      if (o.out !== v.out) F(r.plate, +o.out, +v.out, 220);
      if (o.veil !== v.veil) F(r.veil, o.veil, v.veil, 260);
    }

    // 지금 상태를 그림에 옮긴다. kind: 'none' 바로, 'soft' 바뀐 곳만 짧게, 'cascade' 미리보기 차례, 'fade' 움직임 없이 200ms
    function apply(kind) {
      if (!svg || !G) return;
      const ps = st.mode === 'promise' && !st.final && !st.play ? promiseSet() : null;
      const anim = !!kind && kind !== 'none';
      const rm = kind === 'fade' || (anim && reducedNow());
      const order = kind === 'cascade' && ps && !rm ? st.shops.filter((s) => refs[s.id] && ps.has(s.id)).map((s) => refs[s.id]).sort(byMetre) : [];
      const sc = A.copy && A.copy.scene;
      const inter = st.mode === 'pledge' && !st.final && !st.play;
      let openCount = 0;
      st.shops.forEach((s0) => {
        const r = refs[s0.id];
        if (!r) return;
        const v = want(s0, ps);
        if (v.up) openCount++;
        setClasses(r, v);
        if (anim) animShop(r, r.vs || NONE, v, rm, order.indexOf(r));
        r.vs = v;
        const c = count(s0.id), m = r.b.m, text = c + '/' + m;
        // 약속은 찼어도 이웃이 모자란 가게, 약속이 덜 모인 가게의 숫자는 조용한 모습(점선 테, 흐린 글자)으로 둔다
        const short = inter ? st.short[s0.id] || 0 : 0;
        const quiet = v.tally && (c < m || short > 0);
        r.v.classList.toggle('quiet', quiet);
        r.v.classList.toggle('full', v.tally && !quiet);
        setTally(r, text, short && sc ? sc.short : '');
        if (r.text !== text) {
          r.text = text;
          if (r.boardText) r.boardText.textContent = text;
        }
        const fx = st.fx[s0.id] || {};
        if (v.out) setPlate(r, shortReason(fx.off));
        if (r.f) {
          // 가게는 약속을 받는 동안에만 누를 수 있다. 그 밖에는 탭으로 가지 않는 그림이다.
          const role = inter ? 'button' : 'img';
          if (r.role !== role) {
            r.role = role;
            r.f.setAttribute('role', role);
            if (inter) r.f.setAttribute('tabindex', '0');
            else r.f.removeAttribute('tabindex');
          }
          r.f.classList.toggle('is-selected', inter && st.focus === s0.id);
        }
        if (sc && r.f) {
          const fin = st.final && !st.play;
          const state = fin ? (v.up ? sc.open : (v.out || fx.dark ? sc.closed + (v.out ? ', ' + shortReason(fx.off) : '') : '')) : (v.up ? sc.open : short ? sc.short : '');
          const name = String(s0.label || s0.id) + (st.mine === s0.id ? ', ' + sc.mine : '');
          // 숫자가 보이지 않는 그림(평소 밤, 약속이 모인 밤 미리보기, 16시 조건)에서는 이름과 상태만 읽는다
          const label = inter || st.final || st.play ? sc.shop(name, c, m, state) : (sc.plain ? sc.plain(name, state) : name);
          if (r.aria !== label) { r.aria = label; r.f.setAttribute('aria-label', label); }
        }
      });
      const lit = !!((st.final && !st.play && st.fx.$lit) || (ps && openCount));
      const wasLit = svg.classList.contains('lit');
      if (anim && lit !== wasLit && refs.$wash) {
        stopEl(refs.$wash);
        run(refs.$wash, [{ opacity: +wasLit }, { opacity: +lit }], { duration: rm ? 200 : lit ? 900 : 300, delay: rm ? 0 : order.length ? 120 + order.length * 190 + 500 : lit ? 260 : 0, easing: rm ? 'linear' : EASE });
      }
      const cls = 'al-scene m-' + st.mode + (st.final && !st.play ? ' final' : '') + (lit ? ' lit' : '');
      if (svg.getAttribute('class') !== cls) svg.setAttribute('class', cls);
      if (sc) {
        const label = sc.label(openCount, st.shops.length);
        if (svg.getAttribute('aria-label') !== label) svg.setAttribute('aria-label', label);
      }
      if (st.mine && (st.final || st.mode) !== mineKey) placeMine();
    }

    // 숫자 패. 이웃이 모자란 가게는 자리가 넉넉하면(사유 패 자리 안) 숫자 옆에 그 말을 붙인다.
    function setTally(r, text, words) {
      const t = r.tallyText, b = r.b;
      if (!t || !b.info) return;
      const key = text + '|' + words;
      if (r.tkey === key) return;
      r.tkey = key;
      const cx = b.info.cx;
      let w = G.tallyW, s = text;
      if (words) {
        const zw = Math.min(b.w - 8, Math.max(G.plateWorst + 12, G.wordsW));
        const zx = clamp(cx - zw / 2, b.x0 + 4, b.x0 + b.w - zw - 4);
        const ww = textW(text + ' ' + words, G.fs, 600) + (G.narrow ? 10 : 14);
        if (ww > G.tallyW && cx - ww / 2 >= zx && cx + ww / 2 <= zx + zw) { w = ww; s = text + ' ' + words; }
      }
      const rc = r.tally.querySelector('rect');
      if (rc) { rc.setAttribute('x', n(cx - w / 2)); rc.setAttribute('width', n(w)); }
      // '이웃 부족'으로 숫자 패가 넓어져도 배지 끝까지 같은 가게를 누를 수 있다.
      if (r.f) {
        const x = Math.min(b.sign.x, cx - w / 2) - 2;
        const width = Math.max(b.sign.x + b.sign.w, cx + w / 2) + 2 - x;
        r.f.querySelectorAll('.badge-hit, .badge-outline').forEach((el) => {
          el.setAttribute('x', n(x));
          el.setAttribute('width', n(width));
        });
      }
      t.textContent = s;
    }

    // 사유 패는 한 그림 안에서 모두 같은 모양이다: 한 줄이 모자란 가게가 하나라도 있으면 모두 두 줄, 폭과 높이도 같다
    function setPlate(r, text) {
      const p = r.plate, b = r.b;
      if (!p || p.getAttribute('data-t') === text) return;
      p.setAttribute('data-t', text);
      const fs = G.fs;
      let lines = [text];
      const cut = text.lastIndexOf(' ');
      if (G.plateLines > 1 && cut > 0) lines = [text.slice(0, cut), text.slice(cut + 1)];
      const lh = G.lineH;
      const pw = Math.min(b.w - 8, Math.max(G.plateLines > 1 ? G.plateWorst2 : G.plateWorst, ...lines.map((l) => textW(l, fs, 600))) + 12);
      const ph = Math.max(lines.length, G.plateLines) * lh + G.platePad;
      const y0 = (Math.max(lines.length, G.plateLines) - lines.length) * lh / 2;
      const x = clamp(b.info.cx - pw / 2, b.x0 + 4, b.x0 + b.w - pw - 4), y = b.info.y;
      const rc = p.querySelector('rect');
      rc.setAttribute('x', n(x)); rc.setAttribute('y', n(y)); rc.setAttribute('width', n(pw)); rc.setAttribute('height', n(ph));
      const tape = Math.min(10, pw * 0.2);
      p.querySelector('path').setAttribute('d', `M${n(x + 3)} ${n(y - 2)}h${n(tape)}v4h${n(-tape)}ZM${n(x + pw - 3 - tape)} ${n(y - 2)}h${n(tape)}v4h${n(-tape)}Z`);
      const t = p.querySelector('text');
      t.textContent = '';
      lines.forEach((l, i) => {
        const ts = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
        ts.setAttribute('x', n(x + pw / 2));
        ts.setAttribute('y', n(y + y0 + G.platePad / 2 + lh * i + lh / 2 + fs * 0.36));
        ts.textContent = l;
        t.appendChild(ts);
      });
    }

    function placeHere() {
      const g = svg.querySelector('.here');
      if (!g || !G) return;
      if (st.here === null || !Number.isFinite(st.here)) { g.innerHTML = ''; return; }
      const label = A.copy && A.copy.scene ? A.copy.scene.here : '';
      // 낮은 그림에서는 표지를 조금 낮게(글자는 그대로 12px) 만들어 두 줄 사이에 들어가게 한다
      const tw = textW(label, 12, 600) + 14, th = G.H < 260 ? 16 : 20;
      const fx = clamp(metreToPx(G, clamp(st.here, 0, 110)), tw / 2 + 4, G.W - tw / 2 - 4);
      const foot = G.yB + G.st * (G.narrow ? 0.8 : 0.74);
      const ideal = Math.max(G.yB + 2, foot - th - (G.narrow ? 5 : 12));
      // 표지는 앞줄 위에 그린다. 전구, 간판, 숫자 패, 사유 패 자리는 덮지 않도록 길 가까이에서 위아래로, 그래도 없으면 옆으로 옮긴다.
      // 사유 패는 약속을 받는 동안에는 없으니 그 자리는 써도 된다
      const guard = (G.guard || []).filter((q) => q[4] !== 'plate');
      const lo = Math.max(2, G.inset + 2), hi = G.H - th - 2;
      const free = (x, y) => y >= lo && y <= hi && !hitAny(guard, x - tw / 2 - 1, y - 1, x + tw / 2 + 1, y + th + 1);
      let x = fx, py = null;
      [0, -0.7, 0.7, -1.4, 1.4].some((k) => {
        const cx = clamp(fx + k * tw, tw / 2 + 4, G.W - tw / 2 - 4);
        for (let d = 0; d <= G.H; d++) {
          if (free(cx, ideal + d)) { py = ideal + d; break; }
          if (d && free(cx, ideal - d)) { py = ideal - d; break; }
        }
        if (py !== null) x = cx;
        return py !== null;
      });
      if (py === null) py = clamp(ideal, lo, hi);
      // 기둥은 표지에서 발자리까지. 다른 것을 지나면 긋지 않는다.
      const y1 = py + th <= foot ? py + th : py, y2 = foot;
      const stem = Math.abs(x - fx) < 1 && !hitAny(guard, x - 1, Math.min(y1, y2), x + 1, Math.max(y1, y2)) ? path(`M${n(x)} ${n(y1)}V${n(y2)}`, `stroke="${C.on}" stroke-width="1.5"`) : '';
      g.innerHTML = `<ellipse cx="${n(fx)}" cy="${n(foot)}" rx="${G.narrow ? 7 : 11}" ry="${G.narrow ? 2.5 : 4}" fill="none" stroke="${C.on}" stroke-width="1.5"/>` + stem +
        `<rect x="${n(x - tw / 2)}" y="${n(py)}" width="${n(tw)}" height="${th}" rx="${th / 2}" fill="${C.on}"/>` +
        `<text x="${n(x)}" y="${n(py + th / 2 + 4.3)}" text-anchor="middle" font-size="12" font-weight="600" fill="${C.n1}">${esc(label)}</text>`;
    }

    // 내 가게 표시: 위층 벽, 자리가 없으면 지붕 위 간판, 그것도 위쪽 빈자리에 걸리면 셔터 아래쪽에 단다. 다시 그리지 않고 이 판만 바꾼다.
    function placeMine() {
      const g = svg.querySelector('.mine-l');
      if (!g || !G) return;
      Object.values(refs).forEach((r) => { if (r && r.b) setHit(r, r.b.top); });
      const r = st.mine ? refs[st.mine] : null;
      const label = A.copy && A.copy.scene ? A.copy.scene.mine : '';
      if (!r || !label) { g.innerHTML = ''; return; }
      const b = r.b, lw = G.lw;
      const mfs = G.narrow ? 12 : Math.min(14, G.fs);
      // 낮은 그림에서는 표지를 조금 낮게(글자는 그대로) 만든다
      const mw = textW(label, mfs, 600) + 14, mh = mfs + (G.H < 260 ? 4 : G.narrow ? 6 : 8);
      const lim = G.inset + 2;
      const roofTop = b.top - Math.max(2, b.look.roof === 'rail' || b.look.roof === 'tank' || b.look.roof === 'stepped' || b.look.roof === 'parapet' ? b.roofH + 2 : 2);
      const wallX = b.x0 + Math.max(b.pier + 2, b.w * 0.08);
      // 자리 후보: 위층 벽, 전구 줄 바로 위 벽, 지붕 위 기둥 간판, 셔터 아래쪽. 간판, 전구, 숫자, 사유 패, 입간판 어느 것도 가리지 않는 첫 자리를 쓴다.
      const cands = [];
      if (b.upper >= mh + 2) {
        let wy = b.top + (b.upper - mh) * (G.narrow ? 0.5 : 0.62);
        if (b.look.up === 'grid' && !G.narrow) wy = b.gfTop - mh - 6;
        cands.push({ x: wallX, y: Math.max(wy, b.top + 1) });
      }
      cands.push({ x: wallX, y: b.gfTop - mh - 2 });
      cands.push({ x: wallX, y: b.gfTop - mh });
      for (let x = b.x0 + b.w - mw - Math.max(4, b.pier); x >= b.x0 + 2; x -= 4) cands.push({ x, y: roofTop - mh - (G.narrow ? 2 : 4), posts: true });
      const sy = b.base - b.plinth - mh - 3;
      const right = b.op.x + b.op.w - mw - 3, left = b.op.x + 3;
      const near = b.board && b.board.x < b.op.x + b.op.w / 2 ? [right, left] : [left, right];
      near.forEach((x) => cands.push({ x, y: sy }));
      const stands = G.all.filter((o) => o.board).map((o) => [o.board.x - 2, o.board.y - 2, o.board.x + o.board.w + 2, o.board.ground, 'stand', o.id]);
      const fits = (block) => (c) => c.y >= lim && c.x >= 1 && c.x + mw <= G.W - 1 && c.y + mh <= G.H - 1 && !hitAny(block, c.x - 1, c.y - 1, c.x + mw + 1, c.y + mh + 1);
      // 자리가 없는 낮은 그림은 지금 보이는 것만 피한다: 약속을 받는 동안에는 숫자 패, 판정이 있으면 그 판정의 사유 패와 입간판까지
      // (판정 장면이 시작할 때 끝 그림까지 보고 정하므로 장면 중에는 옮기지 않는다). 그래도 없으면 셔터 아래쪽에 둔다.
      const all = (G.guard || []).concat(stands);
      const jf = st.final;
      const out = new Set(Object.keys((jf && jf.off) || {})), up = new Set((jf && jf.lit && Array.isArray(jf.open) && jf.open) || []);
      const seen = (q) => q[4] === 'bulb' || q[4] === 'sign' || (q[4] === 'num' && (!!jf || st.mode === 'pledge')) ||
        (q[4] === 'plate' && out.has(q[5])) || (q[4] === 'stand' && up.has(q[5]));
      mineKey = jf || st.mode;
      // 판정 뒤 꺼진 전구 줄은 글자보다 덜 중요하다: 다른 자리가 없으면 그 위에 둔다
      const darkBulbs = (q) => q[4] === 'bulb' && !!jf && (!jf.lit || out.has(q[5]));
      const c = cands.find(fits(all)) || cands.find(fits(all.filter(seen))) || cands.find(fits(all.filter((q) => seen(q) && !darkBulbs(q)))) ||
        cands.find(fits(all.filter((q) => q[4] === 'bulb' || q[4] === 'sign'))) || cands[cands.length - 2];
      const mx = c.x, my = c.y;
      let posts = '', top = b.top;
      if (c.posts) {
        posts = path(`M${n(mx + mw * 0.2)} ${n(my + mh)}V${n(roofTop)}M${n(mx + mw * 0.8)} ${n(my + mh)}V${n(roofTop)}M${n(mx + mw * 0.2)} ${n(my + mh)}L${n(mx + mw * 0.8)} ${n(roofTop)}`, `stroke="#2E3858" stroke-width="${n(Math.max(1.2, lw * 1.2))}"`);
      }
      if (my < b.gfTop) top = Math.min(top, my);
      g.innerHTML = `<g class="mine">${posts}<rect x="${n(mx)}" y="${n(my)}" width="${n(mw)}" height="${mh}" rx="2" fill="${C.on2}"/><rect x="${n(mx + 2)}" y="${n(my + 2)}" width="${n(mw - 4)}" height="${mh - 4}" rx="1" fill="none" stroke="rgba(19,29,56,.35)" stroke-width="1"/><text x="${n(mx + mw / 2)}" y="${n(my + mh / 2 + mfs * 0.36)}" text-anchor="middle" font-size="${mfs}" font-weight="600" fill="${C.n1}">${esc(label)}</text></g>`;
      setHit(r, top);
    }
    function setHit(r, top) {
      if (!r.f) return;
      const b = r.b;
      const hit = r.f.querySelector('.hit'), ring = r.f.querySelector('.ring');
      hit.setAttribute('y', n(top)); hit.setAttribute('height', n(b.base - top));
      ring.setAttribute('y', n(top + 1)); ring.setAttribute('height', n(b.base - top - 2));
    }

    // ---------- 판정 장면 ----------
    function fxFromJudgement(j) {
      const fx = {};
      const off = (j && j.off) || {};
      Object.keys(off).forEach((id) => { fx[id] = { out: true, off: off[id] }; });
      const open = new Set((j && j.lit && j.open) || []);
      st.shops.forEach((s) => {
        if (fx[s.id]) return;
        fx[s.id] = j && j.lit ? (open.has(s.id) ? { up: true } : { dark: true }) : { dark: true };
      });
      fx.$lit = !!(j && j.lit);
      return fx;
    }
    // 차례마다 시작 시각. 차례가 많으면 전체가 5초를 넘지 않게 한 차례를 줄인다(최소 560ms).
    function timeline(j) {
      const rounds = Array.isArray(j.rounds) ? j.rounds : [];
      const failedOf = (r) => (r && Array.isArray(r.failed) ? r.failed : []);
      const fails = rounds.filter((r) => failedOf(r).length).length;
      const last = rounds[rounds.length - 1];
      const holds = !!last && !failedOf(last).length && Array.isArray(last.on) && last.on.length > 0;
      const tail = j.lit ? OPEN : holds ? 700 : 340;
      const lastLen = holds ? SWEEP + HOLD : 0;
      let R = ROUND;
      const fixed = 20 + lastLen + tail;
      if (fails && fixed + fails * R > LIMIT) R = Math.max(560, (LIMIT - fixed) / fails);
      const start = [];
      let t = 20;
      rounds.forEach((r) => { start.push(t); t += failedOf(r).length ? R : lastLen; });
      return { start, R, open: t, end: t + tail, holds };
    }
    // 빠진 가게의 시각(t0 기준 ms): 전구와 숫자 패가 꺼지기 시작하는 때, 전구가 차례로 꺼지는 폭, 숫자 패가 사라지는 시간,
    // 사유 패가 붙는 때(숫자 패가 다 사라진 뒤), 그 차례를 바깥에 알리는 때(빠진 가게가 어두워지고 사유 패가 보일 때)
    function failTimes(t, R) {
      const k = Math.min(1, R / ROUND);
      const out = t + (SWEEP + 50) * k, spread = 170 * k, fade = Math.max(100, 150 * k);
      const plate = out + fade + 20;
      return { out, spread, fade, plate, cue: Math.max(plate + 40, Math.min(out + spread + 130, t + R - 20)) };
    }
    // 바깥에 알리는 때: 차례마다 하나(조건이 다 맞은 마지막 차례는 확인 띠가 지나간 뒤), 그리고 여는 순간 하나.
    // 켜지면 셔터가 오르기 시작할 때, 켜지지 않으면 남은 전구가 꺼지기 시작할 때, 남은 가게가 없으면 마지막 차례 바로 뒤
    function cues(j, T) {
      const rounds = Array.isArray(j.rounds) ? j.rounds : [];
      const k = Math.min(1, T.R / ROUND);
      const round = rounds.map((r, i) => (r && Array.isArray(r.failed) && r.failed.length ? failTimes(T.start[i], T.R).cue : T.start[i] + SWEEP * k + 60));
      const last = round.length ? round[round.length - 1] : 0;
      return { round, open: j.lit || T.holds ? Math.max(T.open, last) : last };
    }
    // 알림은 차례대로 한 번씩만 보낸다. 바깥 함수가 실패해도 그림은 계속한다.
    function cueRound(P, i) {
      while (P.sent <= i && P.sent < P.n) {
        const k = P.sent++;
        try { P.onRound(k); } catch (e) { /* 바깥 오류는 그림을 멈추지 않는다 */ }
      }
    }
    function cueOpen(P) {
      cueRound(P, P.n - 1);
      if (P.opened) return;
      P.opened = true;
      try { P.onOpen(); } catch (e) { /* 바깥 오류는 그림을 멈추지 않는다 */ }
    }
    // 판정 장면의 움직임을 조각(차례마다, 여는 순간)으로 나누어 그 조각이 시작하기 조금 전에 만든다.
    // 처음 한 프레임에 백 개 넘는 움직임을 한꺼번에 만들면 느린 폰에서 그 프레임이 길어진다. 시작 시각은 모두 t0 기준이라 늦게 만들어도 제때 움직인다.
    function playParts(P) {
      const j = P.j, T = P.plan, W = G.W, k = T.R / ROUND;
      const sweep = SWEEP * Math.min(1, k);
      const go = (el, frames, delay, duration, extra) => run(el, frames, Object.assign({ delay, duration, fill: 'forwards' }, extra), P.t0);
      const offMap = j.off || {};
      const parts = [];
      (Array.isArray(j.rounds) ? j.rounds : []).forEach((r, i) => {
        const t = T.start[i];
        parts.push({ at: t, fn: () => {
          const on = (Array.isArray(r.on) ? r.on : []).map((id) => refs[id]).filter(Boolean);
          // 차가운 빛 띠가 두 줄을 왼쪽에서 오른쪽으로 같은 빠르기로 지나간다. 남은 가게 위에서만 보인다.
          on.forEach((rr) => {
            const b = rr.b;
            const d = t + sweep * (b.x0 / W), dur = Math.max(100, sweep * (b.w / W) * 1.15);
            go(rr.band, [{ opacity: 0, transform: 'translateX(0px)' }, { opacity: 1, offset: 0.25 }, { opacity: 1, offset: 0.75 }, { opacity: 0, transform: `translateX(${n(b.w - b.bandW)}px)` }], d, dur, { easing: 'linear', fill: 'none' });
            go(rr.tf, [{ opacity: 0 }, { opacity: 0.9, offset: 0.45 }, { opacity: 0 }], d + dur * 0.2, dur + 160, { easing: 'ease-in-out', fill: 'none' });
          });
          // 조건이 안 맞은 가게: 전구가 오른쪽부터 하나씩 꺼지고, 숫자 패가 다 사라진 뒤에 사유 패가 붙는다(두 패가 겹치는 순간이 없다)
          const ft = failTimes(t, T.R);
          (Array.isArray(r.failed) ? r.failed : []).forEach((f) => {
            const rr = refs[f.id];
            if (!rr) return;
            if (offMap[f.id]) setPlate(rr, shortReason(offMap[f.id]));
            const lit = Math.min(count(f.id), rr.b.m);
            const stg = lit > 1 ? Math.min(32, ft.spread / (lit - 1)) : 0;
            for (let q = lit - 1, c = 0; q >= 0; q--, c++) go(rr.bulbs[q], [{ opacity: 1 }, { opacity: 0 }], ft.out + c * stg, 130);
            go(rr.tally, [{ opacity: 1 }, { opacity: 0 }], ft.out, ft.fade);
            go(rr.plate, [{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'translateY(0px)' }], ft.plate, 260);
            go(rr.veil, [{ opacity: 0 }, { opacity: 0.2 }], ft.plate, 320);
          });
        } });
      });
      const O = T.open;
      const openList = () => (Array.isArray(j.open) ? j.open : []).map((id) => refs[id]).filter(Boolean).sort(byMetre);
      if (j.lit) {
        // 마지막 차례에 머무는 동안 문을 연 모습을 미리 만들어 둔다(아직 보이지 않는다)
        parts.push({ at: O - 200, fn: () => openList().forEach(fillLit) });
        // 열리는 순간: 셔터가 한꺼번에 오르고, 빛이 벽돌과 보도로 번지고, 전구가 한 번 밝아지고, 기차가 한 번 지나간다
        parts.push({ at: O, fn: () => {
          openList().forEach((rr, c) => {
            const b = rr.b;
            fillLit(rr);
            go(rr.shutter, [{ transform: 'translateY(0px)' }, { transform: `translateY(${n(b.lift)}px)` }], O, 700, { easing: LIFT });
            go(rr.inner, [{ opacity: 0 }, { opacity: 1 }], O, 220);
            go(rr.lw, [{ opacity: 0, transform: 'scale(.5)' }, { opacity: 1, transform: 'scale(1)' }], O + 120, 1100, { easing: 'cubic-bezier(.2, .7, .3, 1)' });
            go(rr.sg, [{ opacity: 0 }, { opacity: 1 }], O + 260, 600);
            go(rr.sl, [{ opacity: 0 }, { opacity: 1 }], O + 320, 170);
            go(rr.tally, [{ opacity: 1 }, { opacity: 0 }], O + 40, 200);
            go(rr.board, [{ opacity: 0 }, { opacity: 1 }], O + 760, 320);
            if (rr.pool) go(rr.pool, [{ opacity: 0, transform: 'scale(.25, .5)' }, { opacity: 1, transform: 'scale(1, 1)' }], O + 200, 1300, { easing: 'cubic-bezier(.2, .7, .3, 1)' });
            go(rr.halo, [{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }], O + 460 + c * 50, 900, { fill: 'none' });
            if (rr.ppl) go(rr.ppl, [{ opacity: 1 }, { opacity: 1 }], O + 300, 1);
            rr.persons.forEach((p, i) => { if (!P.walkers.has(p)) go(p, [{ opacity: 0 }, { opacity: 0.95 }], O + 640 + i * 90 + c * 40, 520, { fill: 'both' }); });
          });
          // 두 사람이 어두운 길에서 불빛 쪽으로 걸어 들어온다
          P.walkers.forEach((dir, p) => {
            const dx = clamp(W * 0.16, 50, 220) * dir;
            const frames = [];
            const steps = 12;
            for (let i = 0; i <= steps; i++) {
              const u = i / steps, e = 1 - Math.pow(1 - u, 2.2);
              frames.push({ offset: u, opacity: Math.min(0.95, u * 5), transform: `translate(${n(dx * (1 - e))}px, ${i % 2 && i < steps ? '-1.2' : '0'}px)` });
            }
            go(p, frames, O + 320, 1700, { easing: 'linear', fill: 'both' });
          });
          if (refs.$wash) go(refs.$wash, [{ opacity: 0 }, { opacity: 1 }], O + 300, 1400);
          if (refs.$train) go(refs.$train, [{ transform: `translateX(${n(-(G.trainLen || 0) - 10)}px)` }, { transform: `translateX(${n(W + 10)}px)` }], O + 60, 2200, { easing: 'cubic-bezier(.4, .05, .6, .95)', fill: 'none' });
        } });
      } else if (T.holds) {
        // 켜지지 않으면 남은 전구가 조용히 꺼지고 가로등만 남는다
        parts.push({ at: O, fn: () => {
          const last = j.rounds[j.rounds.length - 1];
          last.on.map((id) => refs[id]).filter(Boolean).forEach((rr) => {
            const lit = Math.min(count(rr.b.id), rr.b.m);
            for (let q = 0; q < lit; q++) go(rr.bulbs[q], [{ opacity: 1 }, { opacity: 0 }], O, 600);
          });
        } });
      }
      return parts;
    }
    // 시작 시각이 가까운 조각을 만들고, 나머지는 그때 만들도록 맡긴다
    const LEAD = 140;
    function runParts(P) {
      const el = now() - P.t0;
      P.parts.forEach((p, i) => {
        if (P.made.has(i)) return;
        const wait = p.at - LEAD - el;
        const make = () => { if (P.made.has(i)) return; P.made.add(i); P.parts[i].fn(); };
        if (wait <= 0) make();
        else later(P, make, wait);
      });
    }
    // 판정 중에 다시 그렸으면 이미 만든 조각을 같은 시작 시각으로 다시 건다(이어서 보인다)
    function replayParts(P) {
      P.walkers = pickWalkers(P.j);
      P.parts = playParts(P);
      P.parts.forEach((p, i) => { if (P.made.has(i)) p.fn(); });
    }
    function pickWalkers(j) {
      const m = new Map();
      if (!j.lit) return m;
      const open = (Array.isArray(j.open) ? j.open : []).map((id) => refs[id]).filter((r) => r && r.persons.length);
      const front = open.filter((r) => r.b.side === 0).sort(byMetre), back = open.filter((r) => r.b.side === 1).sort(byMetre);
      if (front.length) m.set(front[0].persons[0], -1);
      if (back.length) { const r = back[back.length - 1]; m.set(r.persons[r.persons.length - 1], 1); }
      return m;
    }
    function later(P, fn, ms) {
      const t = setTimeout(() => { P.timers.delete(t); if (!dead && play === P) fn(); }, ms);
      P.timers.add(t);
    }
    function stopTimers(P) {
      P.timers.forEach((t) => clearTimeout(t));
      P.timers.clear();
      if (P.raf) { cancelAnimationFrame(P.raf); P.raf = 0; }
    }
    // 판정 장면을 끝 그림으로 마무리한다
    // 끝까지 갔거나 중간에 멈췄으면 아직 보내지 않은 알림을 차례대로 보낸 뒤 끝낸다
    function finishPlay(result) {
      const P = play;
      if (!P) return;
      play = null;
      stopTimers(P);
      st.play = null;
      st.final = P.j;
      st.fx = fxFromJudgement(P.j);
      apply('none');
      cancelAll();
      if (pendingBuild) build();
      cueOpen(P);
      P.resolve(result);
    }
    function endPlay(result) {
      const P = play;
      if (!P) return;
      play = null;
      stopTimers(P);
      st.play = null;
      cancelAll();
      if (pendingBuild) build();
      P.resolve(result);
    }
    function showFinal(j) {
      if (dead || !j || typeof j !== 'object') return;
      endPlay('replaced');
      cancelAll();
      st.final = j;
      st.fx = fxFromJudgement(j);
      apply('none');
    }
    function playJudge(j, o) {
      o = o || {};
      if (dead || !j || typeof j !== 'object') return Promise.resolve('skipped');
      endPlay('replaced');
      return new Promise((resolve) => {
        const rounds = Array.isArray(j.rounds) ? j.rounds : [];
        const sig = o.signal;
        const P = {
          j, resolve, timers: new Set(), reduced: !!o.reduced || reducedNow(), walkers: new Map(), made: new Set(), parts: [], raf: 0,
          onRound: typeof o.onRound === 'function' ? o.onRound : () => {}, onOpen: typeof o.onOpen === 'function' ? o.onOpen : () => {},
          n: rounds.length, sent: 0, opened: false, late: false
        };
        if (sig && sig.aborted) { showFinal(j); cueOpen(P); resolve('aborted'); return; }
        play = P;
        if (sig) sig.addEventListener('abort', () => { if (play === P) finishPlay('aborted'); }, { once: true });
        cancelAll();
        if (P.reduced) {
          // 움직임 없이 끝 그림으로 바꾸고, 200ms 동안 투명도만 바뀐다. 알림은 모두 바로 보낸다.
          st.final = j;
          st.fx = fxFromJudgement(j);
          apply('fade');
          later(P, () => finishPlay('done'), 230);
          cueOpen(P);
          return;
        }
        // 판정 직전 모습(셔터 내림, 약속대로 켜진 전구)을 바로 보이고, 움직임은 다음 프레임에 시작한다.
        // 페이지가 같은 순간에 그림 칸의 크기를 바꾸면 그 크기로 한 번만 다시 그린 뒤 시작한다(움직임을 두 번 만들지 않는다).
        // 그림이 아직 없으면(그림 칸이 숨어 있으면) 이때 처음 그린다. 그래도 크기가 없으면 그림 없이 알림만 제때 보낸다.
        st.final = j;
        st.fx = {};
        st.play = P;
        apply('none');
        P.raf = requestAnimationFrame(() => {
          P.raf = 0;
          if (dead || play !== P) return;
          const [W, H] = size();
          if (W && (!G || W !== G.W || H !== G.H)) build();
          P.plan = timeline(j);
          P.t0 = now();
          if (G) {
            P.walkers = pickWalkers(j);
            P.parts = playParts(P);
            runParts(P);
          } else P.late = true;
          const cu = cues(j, P.plan);
          cu.round.forEach((t, i) => later(P, () => cueRound(P, i), t));
          later(P, () => cueOpen(P), cu.open);
          later(P, () => finishPlay('done'), Math.max(P.plan.end, cu.open + 1));
        });
      });
    }

    // ---------- 바깥에 내놓는 조작 ----------
    function onKey(e) {
      const g = e.target && e.target.closest ? e.target.closest('.shop') : null;
      if (!g || g.getAttribute('role') !== 'button') return;
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        if (!e.repeat) fire(g);
      }
    }
    function onClick(e) {
      const g = e.target && e.target.closest ? e.target.closest('.shop') : null;
      if (g) fire(g);
    }
    function fire(g) {
      if (g.getAttribute('role') !== 'button') return;
      const id = g.getAttribute('data-id');
      if (typeof opts.onShop === 'function') opts.onShop(id);
    }
    svg.addEventListener('keydown', onKey);
    svg.addEventListener('click', onClick);

    // 크기가 바뀌면 다시 그린다. 이어서 바뀌는 동안에는 잠시 모았다가 한 번만 그린다(그동안은 slice로 덮인다).
    function resized() {
      rafId = 0;
      const [W, H] = size();
      if (!W) return;
      if (G && W === G.W && H === G.H) return;
      if (!G || performance.now() - lastBuild > 300) { requestBuild(false); return; }
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { resizeTimer = 0; if (!dead) requestBuild(false); }, 160);
    }
    // 다시 그리기를 청한다. 판정 장면에서는 여는 순간부터(always면 처음부터) 끝날 때까지 미룬다.
    function requestBuild(always) {
      if (play && (always || play.opened)) { pendingBuild = true; return; }
      build();
    }
    // 글꼴 파일이 그림보다 늦게 오면 글자 폭을 다시 재고 한 번 더 그린다
    const fonts = typeof document !== 'undefined' ? document.fonts : null;
    const fontReady = () => { try { return !fonts || typeof fonts.check !== 'function' || fonts.check('600 12px "Alley Sans"'); } catch (e) { return true; } };
    function onFonts() {
      if (dead || !G || G.font || !fontReady()) return;
      widths.clear();
      requestBuild(true);
    }
    if (fonts && typeof fonts.addEventListener === 'function') fonts.addEventListener('loadingdone', onFonts);
    if (fonts && fonts.ready && typeof fonts.ready.then === 'function') fonts.ready.then(onFonts, () => {});
    if (typeof ResizeObserver === 'function') {
      ro = new ResizeObserver(() => { if (!rafId && !dead) rafId = requestAnimationFrame(resized); });
      ro.observe(host);
    }

    const ctl = {
      setShops(list) {
        if (dead || !Array.isArray(list)) return;
        const clean = list.filter((s) => s && s.id !== undefined && s.id !== null).map((s) => ({
          id: String(s.id), trade: s.trade, label: s.label, k: s.k, m: clamp(Math.round(Number(s.m)) || 1, 1, 20),
          x: Number.isFinite(s.x) ? s.x : undefined, side: s.side
        }));
        const mine = list.find((s) => s && s.mine);
        const key = JSON.stringify(clean);
        const mineId = mine ? String(mine.id) : null;
        if (key === st.key) { if (mineId !== st.mine) ctl.setMine(mineId); return; }
        st.key = key;
        st.shops = clean;
        st.mine = mineId;
        build();
      },
      setCounts(map, o) {
        if (dead || !map || typeof map !== 'object') return;
        st.counts = Object.assign({}, map);
        apply(o && o.animate ? 'soft' : 'none');
      },
      setMode(mode) {
        if (dead || MODES.indexOf(mode) < 0) return;
        if (mode === st.mode && !st.final && !st.play) return;
        endPlay('replaced');
        const was = st.mode;
        st.mode = mode;
        st.final = null;
        st.fx = {};
        apply(mode === 'promise' && was !== 'promise' ? 'cascade' : 'soft');
      },
      setFocus(id) {
        if (dead) return;
        st.focus = id === null || id === undefined ? null : String(id);
        apply('soft');
      },
      setHere(x) {
        if (dead) return;
        const v = x === null || x === undefined ? null : Number(x);
        st.here = Number.isFinite(v) ? v : null;
        if (G) placeHere();
      },
      // 내 가게 표시만 바꾼다(다시 그리지 않는다)
      setMine(id) {
        if (dead) return;
        const v = id === null || id === undefined ? null : String(id);
        if (v === st.mine) return;
        st.mine = v;
        if (G) { placeMine(); apply('none'); }
      },
      // 위쪽 topPx만큼은 간판, 전구, 숫자, 패를 두지 않는다. 줄을 아래로 모으고 하늘과 철로가 그 자리를 채운다.
      setInset(px) {
        if (dead) return;
        const v = Math.max(0, Math.round(Number(px) || 0));
        if (v === st.inset) return;
        st.inset = v;
        if (G) requestBuild(true);
      },
      // 약속은 찼지만 같이 여는 이웃이 모자란 가게와 그 수({ id: n }). 숫자 패를 아직 준비되지 않은 모습으로 둔다.
      setShort(map) {
        if (dead) return;
        const clean = {};
        if (map && typeof map === 'object') Object.keys(map).forEach((id) => { const v = Math.floor(Number(map[id])); if (Number.isFinite(v) && v > 0) clean[id] = v; });
        const key = JSON.stringify(clean);
        if (key === st.shortKey) return;
        st.shortKey = key;
        st.short = clean;
        apply('none');
      },
      playJudge,
      showFinal,
      destroy() {
        if (dead) return;
        endPlay('destroyed');
        cancelAll();
        dead = true;
        if (rafId) cancelAnimationFrame(rafId);
        if (buildRaf) cancelAnimationFrame(buildRaf);
        clearTimeout(resizeTimer);
        if (ro) ro.disconnect();
        svg.removeEventListener('keydown', onKey);
        svg.removeEventListener('click', onClick);
        if (fonts && typeof fonts.removeEventListener === 'function') fonts.removeEventListener('loadingdone', onFonts);
        wrap.remove();
        svg = null; refs = {};
      }
    };

    // 가게 목록이 바로 오지 않으면 다음 화면에서 빈 골목을 그린다
    buildRaf = requestAnimationFrame(() => { buildRaf = 0; if (!G) build(); });
    return ctl;
  }

  A.scene = { mount };
  if (typeof module !== 'undefined') module.exports = A.scene;
})(globalThis.Alley = globalThis.Alley || {});
