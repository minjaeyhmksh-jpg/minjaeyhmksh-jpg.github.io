// 상태 저장소와 연결. 상태는 A.alley의 함수로만 바꾸고, 바뀔 때마다 패널(A.ui)과 그림(A.scene)을 맞춘다.
// 브라우저 뒤로 가기, 새로 고침(sessionStorage), 여러 휴대폰이 함께 쓰는 골목(A.room)도 여기서 묶는다.
(function (A) {
  const presenting = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('present') === '1';
  const KEY = presenting ? 'night-alley:present:v1' : 'night-alley:v1';
  const ARRIVE_MS = 2600;
  const INTRO_MS = 1300;
  const PLAY_LIMIT_MS = 15000;
  const PENDING_MS = 8000;

  let state = null;
  let ctl = null;
  const view = { visitor: '', introMode: 'promise', clock: '', play: null, card: null, counts: null, room: { mode: 'solo' }, live: null, visit: '' };
  let reduced = false;
  let introTouched = false;
  let introTimer = 0;
  let arrival = null;
  let play = null;
  let sent = {};
  let host = null;
  let roomCode = null;
  let conn = null;
  let guestRoom = null;
  let pendTimer = 0;
  // 가게 화면: 저녁 번호('처음부터'마다 바뀐다)와 휴대폰마다 마지막으로 바란 약속(판정 중에 온 것도 다음 약속 단계에 넣는다)
  let evening = 0;
  let wishes = {};

  // ---------- 저장 ----------
  function store() {
    try { return window.sessionStorage; } catch (e) { return null; }
  }
  function load() {
    const s = store();
    if (!s) return {};
    try { return JSON.parse(s.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function save() {
    const s = store();
    if (!s) return;
    try {
      const data = guestRoom ? { state: null, visitor: view.visitor, room: null,
        check: guestRoom.ready ? { code: guestRoom.code, ev: guestRoom.ev, id: state.pledges[view.visitor], step: view.visit } : guestRoom.check }
        : { state, visitor: view.visitor, room: roomCode, ev: evening, wishes, live: !!view.live, visit: view.visit };
      s.setItem(KEY, JSON.stringify(data));
    } catch (e) { /* 저장이 막혀 있어도 화면은 그대로 쓴다 */ }
  }
  function forget() {
    const s = store();
    if (!s) return;
    try { s.removeItem(KEY); } catch (e) { /* 지울 수 없으면 둔다 */ }
  }

  // 저장해 둔 상태는 A.alley.restore가 검사해서 되살린다. 맞지 않으면 null
  function revive(raw) {
    if (!raw || typeof A.alley.restore !== 'function') return null;
    try {
      const s = A.alley.restore(raw);
      // 예전 버전에서 저장한 입력 누락·한도 초과 결과를 판정으로 다시 보여 주지 않는다.
      if (s && !A.alley.canAdvance(s) && s.phase !== 'condition') {
        if (raw.my && raw.my.visitRate === undefined) return A.alley.setPhase(A.alley.setRole(s, 'shop'), 'condition');
        return null;
      }
      return s;
    } catch (e) { return null; }
  }

  function newVisitor() {
    const a = new Uint32Array(2);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(a);
    else { a[0] = Math.floor(Math.random() * 4294967295); a[1] = Math.floor(Math.random() * 4294967295); }
    return 'v' + a[0].toString(36) + a[1].toString(36);
  }

  // ---------- 그림 ----------
  function mountScene(hostEl) {
    if (!A.scene || typeof A.scene.mount !== 'function') return null;
    try { return A.scene.mount(hostEl, { onShop }); } catch (e) { return null; }
  }
  function sc(name, ...args) {
    if (!ctl || typeof ctl[name] !== 'function') return undefined;
    try { return ctl[name](...args); } catch (e) { return undefined; }
  }
  // 같은 값을 다시 보내지 않는다. 그림이 애니메이션을 처음부터 다시 하지 않게
  function send(name, arg) {
    const k = JSON.stringify(arg);
    if (sent[name] === k) return;
    sent[name] = k;
    sc(name, arg);
  }
  // 수를 보낼 때 이웃이 모자란 가게도 함께 알린다. 17시 약속에서만, 그 밖에는 빈 묶음
  function sendCounts(c, animate) {
    send('setShort', state && state.phase === 'pledge' ? A.alley.neighborsShort(state, c) : {});
    const k = JSON.stringify(c);
    if (sent.setCounts === k) return;
    sent.setCounts = k;
    sc('setCounts', c, { animate });
  }
  // 패널의 숫자만 다시 그린다 (A.ui.tick이 있을 때만)
  function tick() {
    if (!A.ui || typeof A.ui.tick !== 'function') return;
    try { A.ui.tick(state, view); } catch (e) { /* 다음 update가 맞춘다 */ }
  }
  // '내 가게'는 가게 역할에서만 표시한다. 손님으로 보면 어느 가게도 내 가게가 아니다.
  // 가상의 밤 없이 실제 밤만 보는 보고서에도 내 가게는 없다
  const ownsShop = () => state.role === 'shop' && !(view.room && view.room.mode === 'guest') && !(state.phase === 'report' && !state.result);
  const sceneShops = () => state.shops.map((s) => ({ id: s.id, trade: s.trade, label: A.alley.label(s), k: s.k, m: s.m, mine: ownsShop() && !!s.mine }));
  const mineId = () => (state.shops.find((s) => s.mine) || {}).id || null;

  // 그림 위 알약 아래부터 가게를 그리게 한다
  function syncInset() {
    if (ctl && A.ui && typeof A.ui.inset === 'function') send('setInset', A.ui.inset());
  }

  function syncScene() {
    if (!ctl) return;
    const p = state.phase;
    const guest = state.role === 'guest';
    const spot = A.alley.SPOTS[state.spot];
    if (p !== 'result' && p !== 'report') syncInset();
    // '지금 여기'는 손님이 고르는 동안(17시 약속)에만 보인다
    const waiting = view.room.mode === 'guest' && (!view.room.ready || view.room.early || view.room.status === 'gone');
    const here = p === 'pledge' && guest && !waiting && spot && Number.isFinite(spot.x) ? spot.x : null;
    if (p === 'result' || p === 'report') {
      send('setHere', null);
      // 내 가게 표시는 판정 장면이 도는 동안에도 역할을 따라 바로 옮긴다 (다시 그리지 않는다)
      send('setMine', ownsShop() ? mineId() : null);
      // 판정 장면이 도는 동안에는 그림을 다시 짓지 않는다
      if (play) return;
      syncInset();
      send('setShops', sceneShops());
      // 판정 뒤의 수도 늘 지금 상태에서 보낸다. 새로 고침, 뒤로 가기, 시간표로 바로 온 보고서에서도 맞게
      sendCounts(A.alley.counts(state), false);
      // 실제 밤만 보러 온 보고서: 판정하지 않은 평소의 밤을 둔다
      if (!state.result) {
        send('setFocus', null);
        send('setMode', 'usual');
      }
      return;
    }
    send('setShops', sceneShops());
    send('setMine', ownsShop() ? mineId() : null);
    // 한 명의 약속으로 켜질 가게들을 즉시 보여 주되, 판정 전까지 약속 변경은 계속 받는다.
    if (view.live && p === 'pledge') {
      const preview = A.alley.judge(state);
      if (preview.lit) {
        sendCounts(A.alley.counts(state), false);
        send('setHere', null);
        send('setFocus', null);
        send('showFinal', preview);
        delete sent.setMode;
        return;
      }
    }
    delete sent.showFinal;
    // 방의 휴대폰이 기다리는 동안에는 가게 화면의 수가 아직 없다. 수 없이 꺼진 전구 줄만 둔다
    send('setMode', p === 'intro' ? view.introMode : p === 'condition' || waiting ? 'prepare' : 'pledge');
    if (p === 'pledge' && !waiting) sendCounts(view.counts || A.alley.counts(state), !arrival);
    let focus = null;
    if (view.card) focus = view.card;
    else if (p === 'condition' || (p === 'pledge' && !guest)) focus = mineId();
    else if (p === 'pledge') focus = state.pledges[view.visitor] || null;
    send('setFocus', focus);
    send('setHere', here);
  }

  function finalScene(j) {
    send('setShops', sceneShops());
    send('setMine', ownsShop() ? mineId() : null);
    send('setHere', null);
    sendCounts(A.alley.counts(state), false);
    sc('showFinal', j);
    sent = {};
  }

  function onShop(id) {
    if (!state || state.phase !== 'pledge' || !A.alley.shopOf(state, id)) return;
    const active = document.activeElement;
    const back = active && active !== document.body ? active : null;
    view.card = id;
    A.ui.openCard(id, back);
    syncScene();
  }
  function closeCard(restore) {
    if (!view.card) return;
    view.card = null;
    A.ui.closeCard(restore);
    syncScene();
  }

  // ---------- 17시부터 20시 25분까지 손님이 모인다 ----------
  function clock(t) {
    const m = Math.round(t * 41) * 5;
    return (17 + Math.floor(m / 60)) + ':' + String(m % 60).padStart(2, '0');
  }
  function startArrival() {
    stopArrival();
    view.clock = clock(1);
    if (reduced || !ctl) return;
    const t0 = performance.now();
    const me = { t: 0, raf: 0 };
    arrival = me;
    view.clock = clock(0);
    view.counts = A.alley.crowdAt(state, 0);
    const step = (now) => {
      if (arrival !== me) return;
      me.t = Math.min(1, Math.max(0, (now - t0) / ARRIVE_MS));
      const c = clock(me.t);
      if (c !== view.clock) { view.clock = c; A.ui.setClock(c); }
      if (me.t < 1) {
        const next = A.alley.crowdAt(state, me.t);
        if (JSON.stringify(next) !== JSON.stringify(view.counts)) {
          view.counts = next;
          sendCounts(next, false);
          tick();
        }
        me.raf = window.requestAnimationFrame(step);
      } else {
        arrival = null;
        view.counts = null;
        syncScene();
        tick();
      }
    };
    me.raf = window.requestAnimationFrame(step);
  }
  function stopArrival() {
    view.counts = null;
    if (!arrival) return;
    window.cancelAnimationFrame(arrival.raf);
    arrival = null;
    view.clock = clock(1);
  }

  // ---------- 20시 30분 판정 ----------
  function startPlay(animate) {
    stopPlay();
    const j = state.result || A.alley.judge(state);
    if (!ctl || !animate) { finalScene(j); return; }
    // 판정 직전의 그림에서 시작한다
    send('setShops', sceneShops());
    send('setMine', ownsShop() ? mineId() : null);
    send('setHere', null);
    send('setMode', 'pledge');
    sendCounts(A.alley.counts(state), false);
    const ac = new AbortController();
    const me = { ac, safety: 0, done: null, opened: false };
    play = me;
    view.play = reduced ? null : { shown: 0 };
    // 셔터가 오르기 시작하면(어두운 밤이면 마지막 전구가 꺼지기 시작하면) 패널은 결과로 간다. 그림은 끝까지 돈다
    const open = () => {
      if (play !== me || me.opened) return;
      me.opened = true;
      if (view.play) {
        view.play = null;
        render({ focus: true });
      }
    };
    const done = () => {
      if (play !== me) return;
      window.clearTimeout(me.safety);
      open();
      play = null;
      sent = {};
      syncScene();
    };
    me.done = done;
    me.safety = window.setTimeout(() => { ac.abort(); done(); }, PLAY_LIMIT_MS);
    let p = null;
    try {
      p = ctl.playJudge(j, {
        reduced,
        signal: ac.signal,
        onRound(i) {
          if (play !== me || !view.play || !j.rounds[i]) return;
          view.play.shown = Math.max(view.play.shown, i + 1);
          render();
        },
        onOpen: open
      });
    } catch (e) { p = null; }
    Promise.resolve(p).then(done, done);
  }
  // 판정 장면을 멈추면 그림이 다시 지금 상태를 따르도록 보낸 기록을 지운다
  function stopPlay() {
    if (play) {
      window.clearTimeout(play.safety);
      const was = play;
      play = null;
      was.ac.abort();
      sent = {};
    }
    view.play = null;
  }
  function skip() {
    if (!play) return;
    const me = play;
    me.ac.abort();
    me.done();
  }

  // ---------- 처음 화면의 그림: 평소 밤에서 약속이 모인 밤으로 ----------
  function startIntroAuto() {
    window.clearTimeout(introTimer);
    if (reduced) { view.introMode = 'promise'; return; }
    view.introMode = 'usual';
    introTimer = window.setTimeout(() => {
      if (introTouched) return;
      view.introMode = 'promise';
      if (state.phase === 'intro') render();
    }, INTRO_MS);
  }

  // ---------- 단계 ----------
  function enter(from, to, initial) {
    if (to !== 'pledge') stopArrival();
    if (to !== 'result') stopPlay();
    closeCard(false);
    if (to === 'condition') view.clock = '16:00';
    if (to === 'pledge') {
      view.clock = clock(1);
      if (!initial && !view.live && (from === 'intro' || from === 'condition')) startArrival();
    }
    if (to === 'result') {
      view.clock = '20:30';
      startPlay(!initial);
    }
    if (to === 'report') {
      view.clock = '20:30';
      // 처음 화면에서 실제 밤만 보러 오면 판정이 없다. 그림은 syncScene이 평소의 밤으로 둔다
      if (state.result) finalScene(state.result);
    }
  }

  // 실제 밤만 보는 보고서(판정 없음)는 기록에도 그렇게 남긴다. 뒤로 가기로 돌아와도 판정하지 않는다
  const realOnly = (s) => s.phase === 'report' && !s.result;
  const hist = () => ({ phase: state.phase, role: state.role, real: realOnly(state), ev: evening, live: !!view.live });

  // 약속 화면의 그림은 느린 휴대폰에서 그리는 데 오래 걸린다. 새 화면을 먼저 보여 주고 다음 장면에서 그림을 그린다
  let sceneRaf = 0;
  function sceneLater() {
    window.cancelAnimationFrame(sceneRaf);
    sceneRaf = window.requestAnimationFrame(() => {
      sceneRaf = window.requestAnimationFrame(() => { sceneRaf = 0; syncScene(); });
    });
  }

  function render(o) {
    const opt = o || {};
    if (state.phase === 'pledge' && state.role === 'shop') ensureHost();
    // 손님이 모이는 동안 새 약속도 그 시점의 수에 더해 보인다
    if (arrival) view.counts = A.alley.crowdAt(state, arrival.t);
    if (view.room.mode === 'host') view.room.phones = Object.keys(state.pledges).filter((v) => v !== view.visitor).length;
    if (view.live) {
      const counts = A.alley.counts(state);
      const preview = A.alley.judge(state);
      view.live.receipt = '카페 A ' + counts.A + '/10건 · ' + (preview.lit
        ? preview.open.length + '곳 점등 예상' : '약속 한 건이 더 필요해요');
      if (preview.lit && view.card) closeCard(false);
    }
    const fresh = A.ui.update(state, view);
    if (opt.sceneLater) sceneLater();
    else syncScene();
    if (fresh && opt.focus) A.ui.focusTitle();
    else if (fresh && opt.roleChanged) A.ui.announceTitle();
  }

  // 새 상태를 받아들이고 화면, 그림, 저장, 기록, 방송을 맞춘다
  function commit(next, o) {
    const opt = o || {};
    if (!next || next === state) return false;
    const prev = state;
    // 16시 조건을 새로 정하면 지난 손님의 선택과 이전 저녁 번호를 함께 만료시킨다.
    const replaced = prev.phase === 'condition' && next.phase === 'condition' &&
      next.pledges !== prev.pledges && (Object.keys(prev.pledges).length || Object.keys(wishes).length);
    if (replaced) {
      evening = nextEvening();
      wishes = {};
      sent = {};
    }
    // 가게 화면이 약속 단계로 돌아오면 그사이 휴대폰이 바란 약속을 넣는다
    if (host && next.phase === 'pledge' && prev.phase !== 'pledge') next = applyWishes(next);
    if (next.phase !== 'pledge' || next.role !== 'shop') view.live = null;
    if (!next.result || next.pledges[view.visitor] !== prev.pledges[view.visitor]) view.visit = '';
    state = next;
    const moved = prev.phase !== next.phase;
    if (moved) enter(prev.phase, next.phase, false);
    else if (opt.newEvening && next.phase === 'result') startPlay(true);
    else if (opt.newEvening && next.phase === 'report' && next.result) finalScene(next.result);
    save();
    if (!opt.quiet && !guestRoom) {
      try {
        if (opt.push && moved) window.history.pushState(hist(), '');
        else window.history.replaceState(hist(), '');
      } catch (e) { /* 기록을 못 남겨도 계속한다 */ }
    }
    render({ focus: moved, roleChanged: prev.role !== next.role, sceneLater: !!arrival && moved && next.phase === 'pledge' });
    if (replaced) A.ui.announce('새 시연을 시작했어요. 이전 약속은 옮기지 않았어요.');
    publish();
    return true;
  }

  function go(phase) {
    if (guestRoom || !state || phase === state.phase) return;
    let s = state;
    // 16시 조건은 가게의 화면이다
    if (phase === 'condition') s = A.alley.setRole(s, 'shop');
    s = A.alley.setPhase(s, phase);
    commit(s, { push: true });
  }

  function onPop(e) {
    const h = e.state;
    if (!h || !h.phase || guestRoom) return;
    view.live = h.live && h.ev === evening && h.phase === 'pledge' ? liveView(state) : null;
    commit(A.alley.revisit(state, h, h.ev === evening), { quiet: true });
  }

  function pledgeTo(id) {
    if (guestRoom) {
      // 가게 화면과 이어져 있고 약속 단계일 때만 약속한다. 그 밖에는 아무것도 바뀌지 않는다
      if (!canPledge()) return;
      guestRoom.pending = { s: id || null, at: Date.now() };
      view.room.missed = false;
      watchPending();
      try { conn.pledge(id || null, guestRoom.ev); } catch (e) { /* 다음 상태에서 가게의 약속을 따른다 */ }
    }
    const s = id ? A.alley.pledge(state, view.visitor, id) : A.alley.cancel(state, view.visitor);
    if (commit(s) && id) A.ui.announce(A.alley.label(A.alley.shopOf(state, id)) + ' ' + A.copy.guest.going);
  }

  function restart() {
    if (guestRoom) { leaveRoom(); return; }
    stopArrival();
    stopPlay();
    closeCard(false);
    forget();
    const prevKey = A.ui.screenKey();
    view.live = null;
    view.visit = '';
    state = A.alley.create();
    // 같은 방에서 새 저녁을 연다. 코드와 QR, 이어진 휴대폰은 그대로이고 지난 저녁의 약속은 없다
    evening = nextEvening();
    wishes = {};
    introTouched = false;
    startIntroAuto();
    sent = {};
    try { window.history.pushState(hist(), ''); } catch (e) { /* 그대로 둔다 */ }
    render({ focus: true });
    if (prevKey === 'intro') A.ui.focusTitle();
    save();
    publish();
  }

  // ---------- 여러 휴대폰이 한 골목에 ----------
  function roomOk() {
    try { return !!(A.room && typeof A.room.available === 'function' && A.room.available()); } catch (e) { return false; }
  }
  function qrSvg(link) {
    if (!A.qr || typeof A.qr.svg !== 'function') return '';
    try { return A.qr.svg(link, { label: A.copy.shop.qrTitle }); } catch (e) { return ''; }
  }
  function ensureHost() {
    if (host || guestRoom || !roomOk()) return;
    try {
      roomCode = roomCode || A.room.newCode();
      const link = A.room.link(roomCode, 'r1');
      view.room = { mode: 'host', code: roomCode, link, svg: qrSvg(link), people: 0, status: 'connecting' };
      host = A.room.host(roomCode, {
        onPledge(v, shopId) {
          if (v === view.visitor) return;
          wishes[v] = shopId || null;
          if (state.phase === 'pledge') { if (!commit(applyWishes(state))) save(); } else save();
        },
        onPeople(n) {
          view.room.people = Number.isInteger(n) && n > 0 ? n : 0;
          render();
        },
        onStatus(st) {
          if (view.room.mode !== 'host' || view.room.status === st) return;
          view.room.status = st;
          render();
        }
      });
    } catch (e) {
      host = null;
      view.room = { mode: 'solo' };
      return;
    }
    save();
    publish();
  }
  function publish() {
    if (!host) return;
    // room.js는 실제 전송만 묶는다. 옛 저녁의 약속을 거절하도록 검증 기준은 즉시 갱신한다.
    try { host.publish(A.alley.pack(state, evening)); } catch (e) { /* 다음 변화 때 다시 보낸다 */ }
  }
  // 탭을 닫거나 떠날 때 휴대폰에 바로 알린다. 방 코드는 남겨 다시 열 때(새로 고침 포함) 같은 방을 연다
  function closeHost() {
    if (host) { try { host.close(); } catch (e) { /* 이미 닫혔다 */ } }
    host = null;
  }
  function nextEvening() {
    return Math.max(evening + 1, Math.floor(Date.now() / 1000));
  }
  // 휴대폰이 바란 약속을 지금 상태에 넣는다 (약속 단계에서만 바뀐다)
  function applyWishes(s) {
    let out = s;
    Object.keys(wishes).forEach((v) => {
      out = wishes[v] ? A.alley.pledge(out, v, wishes[v]) : A.alley.cancel(out, v);
    });
    return out;
  }

  function joinRoom(parsed, check) {
    // ready: 이어진 뒤 가게 화면의 상태를 받았는지, early: 가게 화면이 아직 처음이나 16시 조건에 있는지
    guestRoom = { code: parsed.code, ev: null, ready: false, early: false, pending: null, check };
    view.room = { mode: 'guest', status: 'connecting', ready: false, early: false };
    let s = A.alley.setRole(A.alley.create(), 'guest');
    if (parsed.spot) s = A.alley.setSpot(s, parsed.spot);
    state = s;
    try {
      conn = A.room.join(parsed.code, view.visitor, {
        onState: fromHost,
        onStatus(st) {
          if (!guestRoom) return;
          view.room.status = st;
          // 다시 이어지면 막 누른 약속이 가게에 닿을 시간을 새로 준다
          if (st === 'open' && guestRoom.pending) { guestRoom.pending.at = Date.now(); watchPending(); }
          render();
        }
      });
    } catch (e) {
      conn = null;
      view.room.status = 'gone';
    }
  }
  function canPledge() {
    return !!(guestRoom && conn && guestRoom.ready && !guestRoom.early && view.room.status === 'open' && state.phase === 'pledge');
  }
  // 조용한 방에서는 가게의 새 상태가 오지 않는다. 시간이 지나면 마지막으로 받은 상태로 다시 맞춘다
  function watchPending() {
    window.clearTimeout(pendTimer);
    pendTimer = window.setTimeout(() => {
      if (guestRoom && guestRoom.pending && guestRoom.last && view.room.status === 'open') fromHost(guestRoom.last);
    }, PENDING_MS + 100);
  }
  // 가게 화면이 보낸 상태를 받는다. 이 손님의 약속은 가게가 가진 것(표 mark)을 따른다.
  // 막 누른 약속은 가게에 닿을 때까지(최대 PENDING_MS) 먼저 보여 주고, 닿지 않으면 가게의 것으로 돌아간다
  function fromHost(packed) {
    if (!guestRoom) return;
    let s = A.alley.unpack(packed);
    if (!s) return;
    guestRoom.last = packed;
    const ev = Number.isSafeInteger(packed.ev) ? packed.ev : null;
    // 새 저녁: 지난 저녁의 약속은 잊는다
    const newEvening = ev !== guestRoom.ev;
    if (newEvening) { guestRoom.pending = null; view.room.missed = false; view.visit = ''; }
    guestRoom.ev = ev;
    guestRoom.ready = true;
    guestRoom.early = packed.phase === 'intro' || packed.phase === 'condition' || (packed.phase === 'report' && packed.judged === false);
    view.room.ready = true;
    view.room.early = guestRoom.early;
    // 가게 화면이 판정 전이거나 판정 없는 보고서에 있으면 약속 화면에서 기다린다
    s = A.alley.forGuest(s);
    s = A.alley.setSpot(s, state.spot);
    s = A.alley.setWant(s, state.want);
    const marks = packed.mark && typeof packed.mark === 'object' ? packed.mark : {};
    const me = A.alley.tag(view.visitor);
    const truth = me && Object.prototype.hasOwnProperty.call(marks, me) ? marks[me] : null;
    if (truth) s = A.alley.adopt(s, view.visitor, truth);
    const p = guestRoom.pending;
    if (p && p.s === truth) guestRoom.pending = null;
    else if (p && s.phase === 'pledge' && Date.now() - p.at > PENDING_MS) {
      // 닿지 않은 약속은 가게의 것으로 돌아간다. 왜 바뀌었는지 한 줄로 알린다
      guestRoom.pending = null;
      guestRoom.lostWish = p.s;
      view.room.missed = true;
    }
    // 늦게라도 닿았거나 판정이 끝났으면 그 알림은 지운다
    if (view.room.missed && (s.phase !== 'pledge' || truth === guestRoom.lostWish)) view.room.missed = false;
    if (guestRoom.pending) {
      if (s.phase === 'pledge') s = guestRoom.pending.s ? A.alley.pledge(s, view.visitor, guestRoom.pending.s) : A.alley.cancel(s, view.visitor);
    } else if (conn && typeof conn.align === 'function') {
      try { conn.align(truth, ev); } catch (e) { /* 다음 상태에서 다시 맞춘다 */ }
    }
    const check = guestRoom.check;
    guestRoom.check = null;
    if (!commit(s, { quiet: true, newEvening })) render();
    if (check && check.code === guestRoom.code && check.ev === ev && check.id === truth &&
        truth && s.result && s.result.open.includes(truth) && ['departed', 'arrived'].includes(check.step)) {
      view.visit = check.step;
      render();
      save();
    }
  }
  function leaveRoom() {
    if (conn) { try { conn.close(); } catch (e) { /* 이미 닫혔다 */ } }
    conn = null;
    guestRoom = null;
    view.room = { mode: 'solo' };
    try { window.history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) { /* 그대로 둔다 */ }
    restart();
  }

  // 주최 화면에서 더하는 시연용 한 건은 가상 손님에만 포함한다.
  function liveView(s) {
    return { demoCount: A.alley.shopOf(s, 'A').crowd > A.alley.DEMO[0].crowd ? 1 : 0 };
  }
  function freshEvening() {
    closeCard(false);
    stopPlay();
    stopArrival();
    evening = nextEvening();
    wishes = {};
    sent = {};
    view.visit = '';
    view.live = null;
    view.clock = clock(1);
    return A.alley.setPhase(A.alley.create(), 'pledge');
  }
  function live(reset) {
    if (guestRoom) return;
    const next = freshEvening();
    view.live = liveView(next);
    if (reset && host && view.room.status !== 'open') {
      closeHost();
      view.room = { mode: 'solo' };
    }
    commit(next, { push: !reset });
    if (reset) A.ui.announce('같은 골목에서 새 시연을 시작했어요.');
  }
  function liveDemo() {
    if (!view.live || view.live.demoCount || guestRoom) return;
    view.live.demoCount = 1;
    commit(A.alley.addCrowd(state, 'A', 1));
  }
  // 체험 상태는 이 화면에서만 쓴다. 방문이나 결제로 전송·집계하지 않는다.
  function visit(step) {
    const id = state.pledges[view.visitor];
    if (state.phase !== 'result' || state.role !== 'guest' || !state.result || !state.result.open.includes(id)) return;
    if (view.visit !== (step === 'departed' ? '' : 'departed')) return;
    view.visit = step;
    render();
    save();
  }
  function present(e) {
    if (!presenting || guestRoom || e.defaultPrevented || e.repeat || e.isComposing ||
        e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || !/^[1-5]$/.test(e.key)) return;
    if (e.target && e.target.closest && e.target.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"]),dialog')) return;
    if (document.querySelector && document.querySelector('dialog[open]')) return;
    e.preventDefault();
    if (e.key === '1') return restart();
    if (e.key === '4') {
      if (!view.live) live(false);
      if (view.room.mode !== 'host') return;
      A.ui.toggleQR();
      return;
    }
    if (e.key === '5') {
      if (state.phase === 'condition' && !A.alley.canAdvance(state)) restart();
      go('report');
      A.ui.scrollToReal();
      return;
    }
    let next = A.alley.setRole(freshEvening(), 'guest');
    if (e.key === '3') next = A.alley.pledge(next, view.visitor, 'A');
    // 연속으로 2/3을 눌러도 이전 결과가 그림에 남지 않는다.
    commit(A.alley.setPhase(next, 'result'), { push: true, newEvening: true });
  }

  // ---------- 패널이 부르는 일 ----------
  const act = {
    live: () => live(false),
    liveDemo,
    liveRetry: () => live(true),
    liveBack: restart,
    liveJudge: () => go('result'),
    expandQR: () => A.ui.toggleQR(),
    closeQR: () => A.ui.closeQR(),
    depart: () => visit('departed'),
    checkIn: () => visit('arrived'),
    start: () => go('condition'),
    nights() { go('report'); A.ui.scrollToReal(); },
    role(r) {
      if (guestRoom) return;
      const s = A.alley.setRole(state, r);
      commit(s, { push: s.phase !== state.phase });
    },
    phase: (p) => go(p),
    restart,
    setMy: (patch) => commit(A.alley.setMy(state, patch)),
    setCondition: (patch) => commit(A.alley.setCondition(state, patch)),
    useSuggestion: () => commit(A.alley.useSuggestion(state)),
    // 조건을 건 가게(A)의 업종을 손님 목록의 첫 묶음으로 보여 준다
    submit() {
      if (!A.alley.canAdvance(state)) return;
      const s = A.alley.setWant(A.alley.setRole(A.alley.setPhase(state, 'pledge'), 'guest'), state.my.trade);
      commit(s, { push: true });
    },
    setSpot: (v) => commit(A.alley.setSpot(state, v)),
    setWant: (v) => commit(A.alley.setWant(state, v)),
    pledge: (id) => pledgeTo(id),
    cancel: () => pledgeTo(null),
    crowd: (id, n) => { if (!guestRoom && !view.live) commit(A.alley.addCrowd(state, id, n)); },
    judge: () => go('result'),
    skip,
    report: () => go('report'),
    retry: () => go('pledge'),
    payments: (n) => commit(A.alley.setPayments(state, n)),
    again: restart,
    sources: () => A.ui.openSources(),
    introMode(m) {
      introTouched = true;
      window.clearTimeout(introTimer);
      if (view.introMode === m) return;
      view.introMode = m;
      render();
    },
    closeCard,
    alone: () => leaveRoom()
  };

  function start() {
    const root = document.getElementById('app');
    if (!root) return;
    if (!A.alley || !A.ui || !A.copy || !A.suggest || typeof globalThis.lightAlley !== 'function') {
      // 로드 실패를 실제 미점등으로 표시하면 가게의 판단 근거가 바뀐다.
      const box = document.createElement('main');
      box.className = 'screen';
      box.setAttribute('role', 'alert');
      const title = document.createElement('h1');
      title.className = 'title';
      title.textContent = '판정 도구를 불러오지 못했어요';
      const help = document.createElement('p');
      help.className = 'sub';
      help.textContent = '연결 상태를 확인해 주세요. 아직 판정하지 않았어요.';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'btn btn-main';
      retry.textContent = '다시 불러오기';
      retry.addEventListener('click', () => window.location.reload());
      box.append(title, help, retry);
      root.className = 'load-error';
      root.replaceChildren(box);
      return;
    }
    if (A.brand) document.title = A.brand.title;
    const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    reduced = !!(mq && mq.matches);
    if (mq && mq.addEventListener) mq.addEventListener('change', () => { reduced = mq.matches; });

    const saved = load();
    view.visitor = A.alley.isVisitor(saved.visitor) ? saved.visitor : newVisitor();
    roomCode = typeof saved.room === 'string' ? saved.room : null;
    let parsed = null;
    if (roomOk() && typeof A.room.parse === 'function') {
      try { parsed = A.room.parse(window.location.hash); } catch (e) { parsed = null; }
    }

    const ui = A.ui.init(root, act);
    ctl = mountScene(ui.sceneHost);
    // 화면 크기나 알약 크기가 바뀌면 그림 위의 빈 띠도 다시 맞춘다
    if (typeof ResizeObserver === 'function' && ui.stage && ui.overlay) {
      const ro = new ResizeObserver(() => { if (state && !play) syncInset(); });
      ro.observe(ui.stage);
      ro.observe(ui.overlay);
    }
    if (parsed && parsed.code) joinRoom(parsed, saved.check);
    else {
      state = revive(saved.state) || A.alley.create();
      if (saved.live && state.phase === 'pledge' && state.role === 'shop') view.live = liveView(state);
      if (state.result && state.result.open.includes(state.pledges[view.visitor]) &&
          ['departed', 'arrived'].includes(saved.visit)) view.visit = saved.visit;
      evening = Number.isSafeInteger(saved.ev) && saved.ev > 0 ? saved.ev : nextEvening();
      wishes = readWishes(saved.wishes);
    }

    if (state.phase === 'intro') startIntroAuto();
    enter(null, state.phase, true);
    if (!guestRoom) {
      try { window.history.replaceState(hist(), ''); } catch (e) { /* 그대로 둔다 */ }
    }
    window.addEventListener('popstate', onPop);
    if (presenting && !guestRoom) document.addEventListener('keydown', present);
    // 저장된 방이 있으면 어느 단계에서든 바로 다시 연다
    if (!guestRoom && roomCode) ensureHost();
    window.addEventListener('pagehide', () => { if (host) closeHost(); });
    window.addEventListener('pageshow', (e) => {
      if (e && e.persisted && !guestRoom && roomCode && !host) { ensureHost(); render(); }
    });
    render();
    save();
  }
  function readWishes(raw) {
    const out = {};
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    Object.keys(raw).slice(0, 1000).forEach((v) => {
      const id = raw[v];
      if (A.alley.isVisitor(v) && (id === null || (typeof id === 'string' && A.alley.DEMO.some((d) => d.id === id)))) out[v] = id;
    });
    return out;
  }

  A.main = { start };
  if (typeof module !== 'undefined') module.exports = A.main;
  if (typeof document !== 'undefined' && document.getElementById && typeof module === 'undefined') start();
})(globalThis.Alley = globalThis.Alley || {});
