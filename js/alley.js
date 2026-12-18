// 하루 저녁 골목의 상태. 모든 함수는 새 상태를 돌려주고 받은 상태는 바꾸지 않는다.
// 잘못된 값이 들어오면 받은 상태를 그대로 돌려준다.
(function (A) {
  const MIN_OPEN = 5, K_MIN = 4, K_MAX = 7, M_MIN = 1, M_MAX = 20, CROWD_MAX = 30, REAL_MAX = 999;
  const WALK_SPEED = 67;
  const PHASES = ['intro', 'condition', 'pledge', 'result', 'report'];
  const ROLES = ['shop', 'guest'];
  const WANTS = ['cafe', 'dessert', 'food', 'goods', 'all'];
  const STAYERS = ['owner', 'staff'];
  const SPOTS = Object.freeze({
    r1: Object.freeze({ name: '이웃 식당 Y', x: 0 }),
    r2: Object.freeze({ name: '이웃 식당 Z', x: 62 }),
    sns: Object.freeze({ name: 'SNS', x: null })
  });
  // x는 골목 입구에서 잰 거리(m), crowd는 20시 30분까지 모이는 가상 손님의 약속이다
  const DEMO = Object.freeze([
    { id: 'A', trade: 'cafe', x: 20, side: 0, k: 4, m: 10, crowd: 9, mine: true },
    { id: 'B', trade: 'dessert', x: 45, side: 0, k: 4, m: 10, crowd: 11, mine: false },
    { id: 'C', trade: 'goods', x: 70, side: 0, k: 4, m: 8, crowd: 8, mine: false },
    { id: 'D', trade: 'cafe', x: 95, side: 0, k: 4, m: 10, crowd: 12, mine: false },
    { id: 'E', trade: 'dessert', x: 33, side: 1, k: 4, m: 10, crowd: 10, mine: false },
    { id: 'F', trade: 'food', x: 52, side: 1, k: 4, m: 6, crowd: 3, mine: false },
    { id: 'G', trade: 'goods', x: 81, side: 1, k: 4, m: 10, crowd: 6, mine: false },
    { id: 'H', trade: 'cafe', x: 108, side: 1, k: 6, m: 10, crowd: 11, mine: false }
  ].map((s) => Object.freeze(s)));
  // 가상 손님이 모이는 빠르기. 가게마다 다르게 차오르도록 지수를 다르게 둔다
  const SPEEDS = [0.8, 1.3, 0.6, 1.0, 1.5, 0.7, 1.2, 0.9];

  // ---------- 작은 도구 ----------
  const has = (o, k) => o !== null && typeof o === 'object' && Object.prototype.hasOwnProperty.call(o, k);
  const isInt = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi;
  const isObj = (o) => o !== null && typeof o === 'object' && !Array.isArray(o);
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const isVisitor = (v) => typeof v === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(v) && v !== '__proto__';

  // 다른 파일은 불러온 뒤에 함수 안에서만 찾는다. 노드 테스트에서는 직접 불러온다
  function lib(name, file) {
    if (A[name]) return A[name];
    if (typeof require === 'function') return require('./' + file);
    return null;
  }
  const suggest = () => lib('suggest', 'suggest.js');
  const copy = () => lib('copy', 'copy.js');
  function engine() {
    if (typeof globalThis.lightAlley === 'function') return globalThis.lightAlley;
    if (typeof require === 'function') return require('./engine.js').lightAlley;
    return null;
  }

  function valid(state) {
    return isObj(state) && isObj(state.pledges) && isObj(state.my) && Array.isArray(state.shops) &&
      state.shops.every(isObj) && state.shops.some((s) => s.mine === true);
  }
  const shopOf = (state, id) => (valid(state) && state.shops.find((s) => s.id === id)) || null;
  const mineShop = (state) => state.shops.find((s) => s.mine) || null;
  const pledgeOf = (state, visitorId) => (has(state.pledges, visitorId) ? state.pledges[visitorId] : null);
  const isOn = (phase, list) => list.indexOf(phase) >= 0;

  function withShop(state, id, patch) {
    return Object.assign({}, state, { shops: state.shops.map((s) => (s.id === id ? Object.assign({}, s, patch) : s)) });
  }

  function label(shop) {
    const trades = suggest().TRADES;
    if (!isObj(shop) || !has(trades, shop.trade) || typeof shop.id !== 'string') return '';
    return trades[shop.trade].name + ' ' + shop.id;
  }

  // ---------- 만들기와 단계 ----------
  function create() {
    const state = {
      v: 1, phase: 'intro', role: 'shop', spot: 'r1', want: 'cafe',
      my: { trade: 'cafe', big: false, stayer: 'owner', people: 1, ticket: null, costRate: null, visitRate: suggest().DEFAULT_VISIT_RATE, mTouched: false },
      shops: DEMO.map((s) => Object.assign({}, s)),
      pledges: {}, result: null, payments: null
    };
    return syncMine(state);
  }

  // 내 가게(A)의 업종, 가상 손님, 약속 조건을 제안값에 맞춘다
  function syncMine(state) {
    const mine = mineShop(state);
    const s = suggest().calc(state.my);
    const patch = { trade: state.my.trade, crowd: 0 };
    if (s.ready && !s.over) {
      patch.crowd = Math.max(0, s.pledges - 1);
      if (!state.my.mTouched) patch.m = s.pledges;
    }
    return withShop(state, mine.id, patch);
  }

  // 입력이 덜 됐거나 손익 기준이 한도 밖이면 시간표, 역할 전환, 뒤로 가기에도 같은 규칙을 적용한다.
  function canAdvance(state) {
    const r = suggest().calc(state.my);
    return r.ready && !r.over;
  }

  // 소개에서 바로 보고서로 가면 판정하지 않는다. 가상의 밤 없이 실제 기록만 본다
  function setPhase(state, phase) {
    if (!valid(state) || !isOn(phase, PHASES) || phase === state.phase) return state;
    if (state.phase === 'condition' && !canAdvance(state)) return phase === 'intro' ? create() : state;
    const judged = phase === 'result' || phase === 'report';
    const next = Object.assign({}, state, { phase, result: null, payments: judged ? state.payments : null });
    if (judged && !(phase === 'report' && state.phase === 'intro')) next.result = judge(next);
    return next;
  }

  // 브라우저의 뒤로, 앞으로 가기. same: 이 기록이 지금 저녁의 것이다
  // '처음부터' 앞의 저녁이 남긴 기록이면 판정하지 않는다: 판정 자리에는 약속 화면을, 보고서 자리에는 실제 기록만 보여 준다
  function revisit(state, entry, same) {
    if (!valid(state) || !isObj(entry) || !isOn(entry.phase, PHASES)) return state;
    let s = state;
    const to = !same && entry.phase === 'result' ? 'pledge' : entry.phase;
    if (to !== s.phase) {
      if (to === 'condition') s = setRole(s, 'shop');
      if (to === 'report' && (entry.real || !same)) s = setPhase(s, 'intro');
      s = setPhase(s, to);
    }
    const early = isOn(s.phase, ['intro', 'condition']);
    if (isOn(entry.role, ROLES) && !(entry.role === 'guest' && early)) s = setRole(s, entry.role);
    return s;
  }

  function setRole(state, role) {
    if (!valid(state) || !isOn(role, ROLES) || role === state.role) return state;
    if (state.phase === 'condition' && role === 'guest' && !canAdvance(state)) return state;
    const next = Object.assign({}, state, { role });
    // 손님은 17시부터 오므로 손님이 되면 약속 단계로 간다
    if (role === 'guest' && isOn(state.phase, ['intro', 'condition'])) return setPhase(next, 'pledge');
    return next;
  }

  function setSpot(state, spot) {
    if (!valid(state) || !has(SPOTS, spot) || spot === state.spot) return state;
    return Object.assign({}, state, { spot });
  }

  function setWant(state, want) {
    if (!valid(state) || !isOn(want, WANTS) || want === state.want) return state;
    return Object.assign({}, state, { want });
  }

  // ---------- 16시 조건 ----------
  function readMy(my, patch) {
    const S = suggest();
    const next = Object.assign({}, my);
    if (S.isTrade(patch.trade) && patch.trade !== my.trade) {
      next.trade = patch.trade;
      next.people = S.TRADES[patch.trade].people;
    }
    if (typeof patch.big === 'boolean') next.big = patch.big;
    if (isOn(patch.stayer, STAYERS)) next.stayer = patch.stayer;
    if (patch.people === 1 || patch.people === 2) next.people = patch.people;
    if (S.validVisitRate(patch.visitRate)) next.visitRate = patch.visitRate;
    // 빈 칸이나 범위 밖의 값은 '아직 없음'(null)으로 둔다
    if (patch.ticket === null || typeof patch.ticket === 'number') next.ticket = S.validTicket(patch.ticket) ? patch.ticket : null;
    if (patch.costRate === null || typeof patch.costRate === 'number') next.costRate = S.validCost(patch.costRate) ? patch.costRate : null;
    return next;
  }

  const sameMy = (a, b) => Object.keys(a).every((k) => a[k] === b[k]);

  // 같은 화면을 다시 보는 것과 16시 설정을 바꿔 다른 가게·조건으로 체험하는 것을 구분한다.
  function newTerms(state) {
    return Object.assign({}, state, { pledges: {}, result: null, payments: null });
  }

  function setMy(state, patch) {
    if (!valid(state) || !isObj(patch) || !isOn(state.phase, ['intro', 'condition'])) return state;
    const my = readMy(state.my, patch);
    if (sameMy(my, state.my)) return state;
    return syncMine(Object.assign(newTerms(state), { my }));
  }

  function setCondition(state, cond) {
    if (!valid(state) || !isObj(cond)) return state;
    const free = isOn(state.phase, ['intro', 'condition']);
    if (!free && state.phase !== 'pledge') return state;
    const mine = mineShop(state);
    const allowed = (v, lo, hi, now) => isInt(v, lo, hi) && v !== now && (free || v < now);
    const patch = {};
    if (allowed(cond.k, K_MIN, K_MAX, mine.k)) patch.k = cond.k;
    if (allowed(cond.m, M_MIN, M_MAX, mine.m)) patch.m = cond.m;
    if (!Object.keys(patch).length) return state;
    const next = withShop(free ? newTerms(state) : state, mine.id, patch);
    if (patch.m === undefined) return next;
    return Object.assign(next, { my: Object.assign({}, state.my, { mTouched: true }) });
  }

  function useSuggestion(state) {
    if (!valid(state) || state.phase !== 'condition') return state;
    const s = suggest().calc(state.my);
    const mine = mineShop(state);
    if (!s.ready || s.over || (!state.my.mTouched && mine.m === s.pledges)) return state;
    const next = mine.m === s.pledges ? state : newTerms(state);
    return syncMine(Object.assign({}, next, { my: Object.assign({}, state.my, { mTouched: false }) }));
  }

  // ---------- 17시 약속 ----------
  function pledge(state, visitorId, shopId) {
    if (shopId === null) return cancel(state, visitorId);
    if (!valid(state) || state.phase !== 'pledge' || !isVisitor(visitorId) || !shopOf(state, shopId)) return state;
    if (pledgeOf(state, visitorId) === shopId) return state;
    const pledges = Object.assign({}, state.pledges, { [visitorId]: shopId });
    return Object.assign({}, state, { pledges });
  }

  function cancel(state, visitorId) {
    if (!valid(state) || state.phase !== 'pledge' || !has(state.pledges, visitorId)) return state;
    const pledges = Object.assign({}, state.pledges);
    delete pledges[visitorId];
    return Object.assign({}, state, { pledges });
  }

  function addCrowd(state, shopId, n) {
    const shop = shopOf(state, shopId);
    if (!shop || state.phase !== 'pledge' || !Number.isInteger(n)) return state;
    const crowd = clamp(shop.crowd + n, 0, CROWD_MAX);
    return crowd === shop.crowd ? state : withShop(state, shopId, { crowd });
  }

  const crowdOf = (s) => (isInt(s.crowd, 0, CROWD_MAX) ? s.crowd : 0);

  // 손님이 실제로 누른 약속 수
  function realCounts(state) {
    const out = {};
    state.shops.forEach((s) => { out[s.id] = 0; });
    Object.keys(state.pledges).forEach((v) => {
      const id = state.pledges[v];
      if (has(out, id)) out[id] += 1;
    });
    return out;
  }

  function counts(state) {
    if (!valid(state)) return {};
    const real = realCounts(state);
    const out = {};
    state.shops.forEach((s) => { out[s.id] = crowdOf(s) + real[s.id]; });
    return out;
  }

  function count(state, shopId) {
    const c = counts(state);
    return has(c, shopId) ? c[shopId] : 0;
  }

  // t(0~1) 시점의 약속 수. 가상 손님은 17시부터 20시 25분까지 가게마다 다른 빠르기로 모인다
  function crowdAt(state, t) {
    if (!valid(state)) return {};
    const time = typeof t === 'number' && !Number.isNaN(t) ? clamp(t, 0, 1) : 1;
    const real = realCounts(state);
    const out = {};
    state.shops.forEach((s, i) => {
      out[s.id] = Math.round(crowdOf(s) * Math.pow(time, SPEEDS[i % SPEEDS.length])) + real[s.id];
    });
    return out;
  }

  // ---------- 20시 30분 판정 ----------
  function emptyJudgement() {
    return { lit: false, open: [], rounds: [], off: {} };
  }

  // 약속 수(cnt)로 engine.js의 lightAlley를 돌리고 차수별 기록을 만든다
  function judgeCounts(shops, cnt) {
    const run = engine();
    if (!run) return emptyJudgement();
    const pledges = [];
    shops.forEach((s) => { for (let i = 0; i < cnt[s.id]; i += 1) pledges.push({ visitor: i, shop: s.id }); });
    const out = run(shops.map((s) => ({ id: s.id, k: s.k, m: s.m })), pledges, MIN_OPEN);
    const rounds = [];
    const off = {};
    let on = shops;
    for (let n = 1; n <= out.rounds; n += 1) {
      const failed = out.off.filter((o) => o.round === n).map((o) => failure(shops, cnt, on, o));
      rounds.push({ n, on: on.map((s) => s.id), failed });
      failed.forEach((f) => { off[f.id] = { round: n, reason: f.reason, have: f.have, need: f.need }; });
      on = on.filter((s) => !has(off, s.id));
    }
    if (on.length) rounds.push({ n: out.rounds + 1, on: on.map((s) => s.id), failed: [] });
    return { lit: out.lit, open: out.open.slice(), rounds, off };
  }

  function failure(shops, cnt, on, o) {
    const shop = shops.find((s) => s.id === o.id);
    if (o.reason === 'pledges') return { id: o.id, reason: 'pledges', have: cnt[o.id], need: shop.m };
    return { id: o.id, reason: 'shops', have: on.length - 1, need: shop.k };
  }

  function judge(state) {
    if (!valid(state)) return emptyJudgement();
    return judgeCounts(state.shops, counts(state));
  }

  // 5곳 이상이 열리게 하는 가장 적은 추가 약속. 크기 t마다 이웃 조건이 맞는 가게 중 모자람이 가장 적은 t곳을 고른다
  function cheapest(shops, cnt) {
    let best = null;
    for (let t = MIN_OPEN; t <= shops.length; t += 1) {
      const pool = shops.filter((s) => s.k <= t - 1)
        .map((s, i) => ({ id: s.id, n: Math.max(0, s.m - cnt[s.id]), i }))
        .sort((a, b) => a.n - b.n || a.i - b.i);
      if (pool.length < t) continue;
      const pick = pool.slice(0, t);
      const total = pick.reduce((sum, p) => sum + p.n, 0);
      if (!best || total <= best.total) best = { total, pick };
    }
    return best;
  }

  function closest(state) {
    if (!valid(state)) return null;
    const now = judge(state);
    if (now.lit) return { total: 0, adds: [], open: now.open.length };
    const cnt = counts(state);
    const best = cheapest(state.shops, cnt);
    if (!best) return null;
    const order = state.shops.map((s) => s.id);
    const adds = best.pick.filter((p) => p.n > 0)
      .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
      .map((p) => ({ id: p.id, n: p.n }));
    const after = Object.assign({}, cnt);
    adds.forEach((a) => { after[a.id] += a.n; });
    return { total: best.total, adds, open: judgeCounts(state.shops, after).open.length };
  }

  // 이 손님의 약속을 이 가게로 옮겼을 때 지금보다 많이 열리면 그 수를, 아니면 0을 돌려준다
  function helpsFrom(state, now, shopId, visitorId) {
    const from = isVisitor(visitorId) ? pledgeOf(state, visitorId) : null;
    if (from === shopId) return 0;
    const cnt = counts(state);
    if (has(cnt, from)) cnt[from] -= 1;
    cnt[shopId] += 1;
    const after = judgeCounts(state.shops, cnt).open.length;
    return after > now ? after : 0;
  }

  function helps(state, shopId, visitorId) {
    if (!shopOf(state, shopId)) return 0;
    return helpsFrom(state, judge(state).open.length, shopId, visitorId);
  }

  // ---------- 손님에게 보여 줄 목록 ----------
  // 걸어서 가는 거리는 5m 단위로, 최소 5m. 분당 67m로 본다
  function walk(x, spot) {
    if (spot.x === null) return { distance: null, minutes: null };
    const distance = Math.max(5, Math.round(Math.abs(x - spot.x) / 5) * 5);
    return { distance, minutes: Math.max(1, Math.ceil(distance / WALK_SPEED)) };
  }

  // 받은 수(given)가 가게마다 0 이상의 정수이면 그것을, 아니면 지금 상태의 수를 쓴다
  function countsGiven(state, given) {
    const cnt = counts(state);
    if (!isObj(given)) return { cnt, given: false };
    const ok = state.shops.every((s) => Number.isInteger(given[s.id]) && given[s.id] >= 0);
    if (!ok) return { cnt, given: false };
    const out = {};
    state.shops.forEach((s) => { out[s.id] = given[s.id]; });
    return { cnt: out, given: true };
  }

  // 약속은 찼는데 약속이 찬 가게 수(F)가 이웃 조건에 모자라는 가게와 모자라는 이웃 수(k - (F - 1))
  function neighborsShort(state, given) {
    if (!valid(state)) return {};
    const cnt = countsGiven(state, given).cnt;
    const full = state.shops.filter((s) => cnt[s.id] >= s.m);
    const out = {};
    full.forEach((s) => { if (full.length - 1 < s.k) out[s.id] = s.k - (full.length - 1); });
    return out;
  }

  function recommend(state, visitorId, given) {
    if (!valid(state)) return { list: [], others: [], dinner: [] };
    const spot = has(SPOTS, state.spot) ? SPOTS[state.spot] : SPOTS.r1;
    const g = countsGiven(state, given);
    const cnt = g.cnt;
    const short = neighborsShort(state, cnt);
    const now = g.given ? 0 : judge(state).open.length;
    const mineId = isVisitor(visitorId) ? pledgeOf(state, visitorId) : null;
    const far = (s) => (spot.x === null ? 0 : Math.abs(s.x - spot.x));
    const rows = state.shops.slice()
      .sort((a, b) => far(a) - far(b) || a.x - b.x)
      .map((s) => Object.assign({ id: s.id, label: label(s), trade: s.trade }, walk(s.x, spot), {
        count: cnt[s.id], m: s.m, missing: Math.max(0, s.m - cnt[s.id]), short: short[s.id] || 0,
        helps: g.given ? 0 : helpsFrom(state, now, s.id, visitorId), mine: mineId === s.id
      }));
    const all = state.want === 'all';
    const dinner = ['r1', 'r2'].map((id) => Object.assign({ id, name: SPOTS[id].name }, walk(SPOTS[id].x, spot), { here: state.spot === id }));
    return {
      list: rows.filter((r) => all || r.trade === state.want),
      others: rows.filter((r) => !all && r.trade !== state.want),
      dinner
    };
  }

  // ---------- 판정 결과를 글로 ----------
  function reasonOf(off) {
    if (!isObj(off) || !isOn(off.reason, ['pledges', 'shops']) || !Number.isFinite(off.have) || !Number.isFinite(off.need)) return null;
    return off;
  }

  function shortReason(off) {
    const o = reasonOf(off);
    if (!o) return '';
    const miss = Math.max(0, o.need - o.have);
    return o.reason === 'pledges' ? copy().judge.shortPledges(miss) : copy().judge.shortShops(miss);
  }

  function longReason(off) {
    const o = reasonOf(off);
    if (!o) return '';
    return o.reason === 'pledges' ? copy().judge.longPledges(o.need, o.have) : copy().judge.longShops(o.need, o.have);
  }

  const judgementOf = (state) => state.result || judge(state);
  const labelsOf = (state, ids) => ids.map((id) => label(shopOf(state, id)));

  // 가게가 받는 20시 30분 판정 알림을 만든다
  function shopNotice(state, j) {
    const N = copy().notice;
    const mine = mineShop(state);
    if (j.open.indexOf(mine.id) >= 0) return { title: N.shopOpen.title, body: N.shopOpen.body(count(state, mine.id), j.open.length - 1) };
    const off = j.off[mine.id];
    if (off && off.reason === 'shops') return { title: N.shopShops.title, body: N.shopShops.body };
    const miss = off ? off.need - off.have : Math.max(0, mine.m - count(state, mine.id));
    return { title: N.shopPledges.title, body: N.shopPledges.body(miss) };
  }

  // 손님이 받는 알림을 만든다. 약속한 가게가 못 열면 늦게 여는 다른 곳도 함께 알린다
  function guestNotice(state, j, visitorId) {
    const N = copy().notice;
    const list = j.lit ? N.openList(labelsOf(state, j.open).join(', ')) : N.openNone;
    const shop = isVisitor(visitorId) ? shopOf(state, pledgeOf(state, visitorId)) : null;
    if (!shop) return { title: N.guestNone.title, body: list };
    if (j.open.indexOf(shop.id) >= 0) return { title: N.guestOpen.title(label(shop)), body: N.guestOpen.body };
    const off = j.off[shop.id];
    const why = off && off.reason === 'shops' ? N.guestClosed.shops : N.guestClosed.pledges(off ? off.need - off.have : Math.max(0, shop.m - count(state, shop.id)));
    return { title: N.guestClosed.title(label(shop)), body: why + ' ' + list };
  }

  function notice(state, role, visitorId) {
    if (!valid(state)) return { title: '', body: '' };
    const who = isOn(role, ROLES) ? role : state.role;
    const j = judgementOf(state);
    return who === 'shop' ? shopNotice(state, j) : guestNotice(state, j, visitorId);
  }

  // ---------- 다음 날 보고서 ----------
  // 다녀간 손님의 기본값은 조건 화면에서 고른 방문율(기본 30%)과 같다.
  // 제안값이 '필요한 결제 수 / 방문율'의 올림이라 제안값대로 열면 기본값이 인건비 밑으로 내려가지 않는다.
  // 소수 오차를 피하려고 방문율을 백분율 정수로 바꿔 계산한다
  function money(state, open, n) {
    const s = suggest().calc(state.my);
    const none = { payments: null, rate: null, sales: null, afterCost: null, wage: null, profit: null };
    if (!s.ready) return none;
    if (!open) return { payments: 0, rate: 0, sales: 0, afterCost: 0, wage: 0, profit: 0 };
    const pct = Math.round(s.visitRate * 100);
    const payments = state.payments === null || state.payments === undefined ? Math.round((n * pct) / 100) : Math.min(state.payments, n);
    const afterCost = payments * s.left;
    return {
      payments, rate: n > 0 ? Math.round((payments * 100) / n) : 0,
      sales: payments * s.ticket, afterCost, wage: s.wageMax, profit: afterCost - s.wageMax
    };
  }

  function night(state) {
    if (!valid(state)) return null;
    const j = judgementOf(state);
    const cnt = counts(state);
    const mine = mineShop(state);
    const isOpen = j.open.indexOf(mine.id) >= 0;
    return {
      open: labelsOf(state, j.open),
      openCount: j.open.length,
      pledgesTotal: state.shops.reduce((sum, s) => sum + cnt[s.id], 0),
      pledgesOpen: j.open.reduce((sum, id) => sum + cnt[id], 0),
      closed: state.shops.filter((s) => j.open.indexOf(s.id) < 0)
        .map((s) => ({ label: label(s), reason: shortReason(j.off[s.id]) })),
      mine: Object.assign({ open: isOpen, label: label(mine), count: cnt[mine.id] }, money(state, isOpen, cnt[mine.id]))
    };
  }

  function setPayments(state, n) {
    if (!valid(state)) return state;
    if (n !== null && !isInt(n, 0, count(state, mineShop(state).id))) return state;
    return n === state.payments ? state : Object.assign({}, state, { payments: n });
  }

  // ---------- 다른 휴대폰과 나누기 ----------
  // 손님 id에서 되돌릴 수 없는 짧은 표(FNV-1a 32비트, 36진수). 휴대폰은 이 표로 가게가 자기 약속을 가졌는지 안다
  function tag(visitorId) {
    if (!isVisitor(visitorId)) return '';
    let h = 0x811c9dc5;
    for (let i = 0; i < visitorId.length; i += 1) {
      h ^= visitorId.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(36);
  }

  // 손님 id는 보내지 않고 가게별 약속 수와 약속마다 짧은 표(mark)만 보낸다.
  // judged는 판정을 했는지다(실제 밤만 보는 보고서는 false). ev는 저녁 번호(가게 화면이 '처음부터'를 누를 때마다 바뀐다)
  function pack(state, ev) {
    if (!valid(state)) return null;
    const real = realCounts(state);
    const mark = {};
    Object.keys(state.pledges).forEach((v) => { if (isVisitor(v)) mark[tag(v)] = state.pledges[v]; });
    const out = {
      v: 1, phase: state.phase, judged: state.result !== null && state.result !== undefined,
      my: Object.assign({}, state.my), payments: state.payments,
      shops: state.shops.map((s) => ({ id: s.id, trade: s.trade, k: s.k, m: s.m, crowd: s.crowd, real: real[s.id] })),
      mark
    };
    if (Number.isSafeInteger(ev) && ev >= 0) out.ev = ev;
    return out;
  }

  // 표 묶음은 가게 id만 값으로 갖고, 가게마다 그 가게의 약속 수를 넘지 않는다
  function validMark(mark, shops) {
    if (!isObj(mark)) return false;
    const keys = Object.keys(mark);
    if (keys.length > REAL_MAX) return false;
    const per = {};
    shops.forEach((s) => { per[s.id] = s.real; });
    return keys.every((k) => {
      if (!/^[0-9a-z]{1,7}$/.test(k) || !has(per, mark[k])) return false;
      per[mark[k]] -= 1;
      return per[mark[k]] >= 0;
    });
  }

  function validMy(my) {
    const S = suggest();
    return isObj(my) && S.isTrade(my.trade) && typeof my.big === 'boolean' && isOn(my.stayer, STAYERS) &&
      (my.people === 1 || my.people === 2) && typeof my.mTouched === 'boolean' &&
      (!has(my, 'visitRate') || S.validVisitRate(my.visitRate)) &&
      (my.ticket === null || S.validTicket(my.ticket)) && (my.costRate === null || S.validCost(my.costRate));
  }

  // 가게 목록은 시연 가게 8곳과 순서, 업종이 같아야 하고 숫자는 한도 안이어야 한다
  function validShops(list, my, withReal) {
    if (!Array.isArray(list) || list.length !== DEMO.length) return false;
    return DEMO.every((d, i) => {
      const s = list[i];
      return isObj(s) && s.id === d.id && s.trade === (d.mine ? my.trade : d.trade) &&
        isInt(s.k, K_MIN, K_MAX) && isInt(s.m, M_MIN, M_MAX) && isInt(s.crowd, 0, CROWD_MAX) &&
        (!withReal || isInt(s.real, 0, REAL_MAX));
    });
  }

  const MY_KEYS = ['trade', 'big', 'stayer', 'people', 'ticket', 'costRate', 'visitRate', 'mTouched'];
  const pick = (o, keys) => keys.reduce((out, k) => Object.assign(out, { [k]: o[k] }), {});

  // 검사를 마친 값으로 새 상태를 만든다. 결제 수가 틀리면 null.
  // 판정 없이 들어간 보고서(소개에서 바로 온 경우, result가 null)는 그대로 둔다
  function build(src) {
    // 방문율이 없던 저장본도 읽되, 이미 걸었던 조건·약속은 다시 계산해 바꾸지 않는다.
    const my = pick(src.my, MY_KEYS);
    if (!has(src.my, 'visitRate')) my.visitRate = suggest().DEFAULT_VISIT_RATE;
    const state = Object.assign(create(), {
      phase: src.phase, role: src.role, spot: src.spot, want: src.want, my, pledges: src.pledges,
      shops: DEMO.map((d, i) => Object.assign({}, d, pick(src.shops[i], ['trade', 'k', 'm', 'crowd'])))
    });
    const payments = src.payments === undefined ? null : src.payments;
    if (payments !== null && !isInt(payments, 0, count(state, mineShop(state).id))) return null;
    state.payments = payments;
    const unjudged = state.phase === 'report' && src.result === null;
    state.result = isOn(state.phase, ['result', 'report']) && !unjudged ? judge(state) : null;
    return state;
  }

  // 받은 약속 수는 이름 없는 약속('가게:번호')으로 되살린다. 받는 쪽은 손님이다.
  // judged가 false인 보고서는 판정 없이 되살린다. 판정 단계(result)는 언제나 판정한 것이다
  function unpack(obj) {
    if (!isObj(obj) || obj.v !== 1 || !isOn(obj.phase, PHASES) || !validMy(obj.my) || !validShops(obj.shops, obj.my, true)) return null;
    if (has(obj, 'judged') && typeof obj.judged !== 'boolean') return null;
    if (obj.judged === false && obj.phase === 'result') return null;
    if (has(obj, 'ev') && !(Number.isSafeInteger(obj.ev) && obj.ev >= 0)) return null;
    if (has(obj, 'mark') && !validMark(obj.mark, obj.shops)) return null;
    const pledges = {};
    obj.shops.forEach((s) => { for (let i = 0; i < s.real; i += 1) pledges[s.id + ':' + i] = s.id; });
    const result = obj.judged === false ? null : undefined;
    return build(Object.assign({}, obj, { role: 'guest', spot: 'r1', want: 'cafe', pledges, result }));
  }

  // 휴대폰(손님)이 볼 단계. 가게 화면이 판정 전(처음, 16시 조건)이거나 판정 없는 보고서에 있으면
  // 손님은 약속 화면에서 판정을 기다린다. 판정한 저녁만 결과와 보고서로 보여 준다
  function forGuest(state) {
    if (!valid(state)) return state;
    const waiting = isOn(state.phase, ['intro', 'condition']) || (state.phase === 'report' && !state.result);
    return waiting ? setPhase(state, 'pledge') : state;
  }

  // 저장해 둔 상태 전체(sessionStorage 등)를 검사해서 되살린다. 손님 id도 그대로 둔다
  function restore(raw) {
    if (!isObj(raw) || raw.v !== 1 || !isOn(raw.phase, PHASES) || !isOn(raw.role, ROLES) || !has(SPOTS, raw.spot) ||
      !isOn(raw.want, WANTS) || !validMy(raw.my) || !validShops(raw.shops, raw.my, false) || !isObj(raw.pledges)) return null;
    const ids = DEMO.map((d) => d.id);
    const keys = Object.keys(raw.pledges);
    const fine = keys.every((v) => (isVisitor(v) || /^[A-Z]:\d{1,3}$/.test(v)) && ids.indexOf(raw.pledges[v]) >= 0);
    if (!fine) return null;
    const pledges = {};
    keys.forEach((v) => { pledges[v] = raw.pledges[v]; });
    return build(Object.assign({}, raw, { pledges }));
  }

  // 되살린 이름 없는 약속 하나를 이 손님의 약속으로 바꾼다 (수는 그대로)
  function adopt(state, visitorId, shopId) {
    if (!valid(state) || !isVisitor(visitorId) || has(state.pledges, visitorId)) return state;
    const key = Object.keys(state.pledges).find((v) => v.indexOf(':') > 0 && state.pledges[v] === shopId);
    if (!key) return state;
    const pledges = Object.assign({}, state.pledges);
    delete pledges[key];
    pledges[visitorId] = shopId;
    return Object.assign({}, state, { pledges });
  }

  A.alley = {
    MIN_OPEN, K_MIN, K_MAX, M_MIN, M_MAX, CROWD_MAX, PHASES, ROLES, WANTS, SPOTS, DEMO,
    create, label, shopOf, setPhase, revisit, setRole, setSpot, setWant, setMy, setCondition, useSuggestion, canAdvance,
    pledge, cancel, addCrowd, count, counts, crowdAt, judge, closest, helps, neighborsShort, recommend,
    shortReason, longReason, notice, night, setPayments, pack, unpack, restore, adopt, forGuest, isVisitor, tag
  };
  if (typeof module !== 'undefined') module.exports = A.alley;
})(globalThis.Alley = globalThis.Alley || {});
