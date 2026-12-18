
/* js/room.js */
// 여러 휴대폰이 한 골목에 같이 들어온다. Supabase Realtime의 브로드캐스트를 라이브러리 없이 직접 말한다.
// 프로토콜은 Phoenix 1.0.0 (글 한 건이 JSON 객체 하나)이다.
// 방 하나에 주제가 둘 있다.
//   <code>-down : 가게(호스트)가 골목 상태를 보내고 손님 모두가 웹소켓으로 듣는다.
//   <code>-up   : 손님이 HTTP 브로드캐스트로 보내고 가게 하나만 웹소켓으로 듣는다.
//                 손님은 이 주제에 들어오지 않으므로 다른 손님의 신청을 받지 않는다.
// 결정은 가게만 한다. 손님은 {v: 방문자 id, s: 가게 id|null, q: 신청 순번, e: 저녁 번호}만 보낸다.
// 가게가 '처음부터'로 새 저녁을 열면 저녁 번호가 바뀌고, 지난 저녁의 신청은 받지 않는다.
(function (A) {
  const ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  const CODE_RE = /^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{6}$/;
  const VISITOR_RE = /^[A-Za-z0-9_-]{1,64}$/;
  const SHOP_RE = /^[A-Za-z0-9]{1,8}$/;
  const HOST_RE = /^[A-Za-z0-9]{12}$/;
  const Entry = A.entryLinks || (typeof require==='function' && require('./entry-links.js'));
  const UP_EVENTS = ['hello', 'ping', 'pledge'];
  const MAX_FRAME = 65536;   // 받는 글 한 건의 최대 길이 (글자)
  const MAX_STATE = 32768;   // 보내는 골목 상태의 최대 길이 (글자)
  const MAX_PEOPLE = 1000;   // 가게가 기억하는 손님 수의 상한

  // 시간 값(ms). 시험에서만 줄여 쓴다.
  const timing = {
    publish: 400,      // 상태를 보내는 가장 짧은 간격
    maxPublish: 5000,  // 사람이 많아도 이보다 늦게 보내지는 않는다 (새 손님이 8초 안에 받도록)
    budget: 29,        // 신청과 접속 확인 신호가 몰릴 때를 감안한 방별 초당 예산
    life: 20000,       // 살아 있다는 신호 간격 (손님 ping, 가게의 상태 다시 보내기)
    away: 45000,       // 이 시간 동안 소식이 없으면 떠난 것으로 본다
    answer: 8000,      // 손님이 hello 뒤에 가게 답을 기다리는 시간
    heartbeat: 25000,  // Phoenix heartbeat 간격
    connect: 10000,    // 연결과 입장을 기다리는 시간
    probe: 4000,       // 깨어난 뒤 heartbeat 답을 기다리는 시간
    backoffMin: 500,   // 다시 잇기 첫 쉼
    backoffMax: 8000,  // 다시 잇기 가장 긴 쉼
    spread: 2000,      // 다시 이은 손님들이 hello를 한꺼번에 보내지 않도록 흩는 폭
    recount: 4000,     // 가게 화면이 새로 열리면 손님들이 이 폭 안에 흩어서 hello를 다시 보낸다
    sweep: 5000        // 떠난 손님을 정리하는 간격
  };

  const isObj = (o) => o !== null && typeof o === 'object' && !Array.isArray(o);
  const isVisitor = (v) => typeof v === 'string' && VISITOR_RE.test(v) && v !== '__proto__';
  const isShop = (s) => s === null || (typeof s === 'string' && SHOP_RE.test(s));
  const isSeq = (n) => Number.isSafeInteger(n) && n >= 0;
  const isEve = (n) => n === null || isSeq(n);
  const now = () => Date.now();
  const keysAre = (o, list) => { const k = Object.keys(o); return k.length === list.length && list.every((x) => k.includes(x)); };

  function randomBytes(n) {
    const buf = new Uint8Array(n);
    globalThis.crypto.getRandomValues(buf);
    return buf;
  }

  // 31자 중에서 고르되 치우치지 않게 248 이상은 버린다
  function randomFrom(alphabet, length) {
    const limit = 256 - (256 % alphabet.length);
    let out = '';
    while (out.length < length) {
      for (const b of randomBytes(length * 2)) {
        if (b < limit && out.length < length) out += alphabet[b % alphabet.length];
      }
    }
    return out;
  }

  // 화면 코드가 던진 오류가 연결 처리를 멈추지 않게 따로 던진다
  function call(fn, ...args) {
    if (typeof fn !== 'function') return;
    try { fn(...args); } catch (e) { setTimeout(() => { throw e; }, 0); }
  }

  function config() {
    const c = A.roomConfig;
    if (!isObj(c)) return null;
    const url = typeof c.url === 'string' ? c.url.trim().replace(/\/+$/, '') : '';
    const key = typeof c.key === 'string' ? c.key.trim() : '';
    if (!/^https?:\/\/[^\s/?#]+$/i.test(url) || !/^[\x21-\x7e]{1,4096}$/.test(key)) return null;
    return {
      ws: url.replace(/^http/i, 'ws') + '/realtime/v1/websocket?apikey=' + encodeURIComponent(key) + '&vsn=1.0.0',
      rest: url + '/realtime/v1/api/broadcast',
      key,
      // 예전 anon 키(JWT)만 토큰으로도 보낸다. sb_ 키는 apikey로만 쓴다
      token: /^[\w-]+\.[\w-]+\.[\w-]+$/.test(key) ? key : null
    };
  }

  function available() {
    const loc = globalThis.location;
    return !!(config() && loc && /^https?:$/.test(String(loc.protocol)) &&
      typeof globalThis.WebSocket === 'function' && typeof globalThis.fetch === 'function' && globalThis.crypto);
  }

  function newCode() {
    return randomFrom(ALPHABET, 6);
  }

  function spotIds() {
    return Object.keys(Entry.choices);
  }

  function link(code, spot) {
    const loc = globalThis.location;
    const base = loc ? String(loc.href).split('#')[0].split('?')[0] : '';
    const at = spotIds().includes(spot) ? spot : 'r1';
    return base + '#r=' + (CODE_RE.test(code) ? code : '') + '&at=' + at;
  }

  function parse(hash) {
    if (typeof hash !== 'string' || hash.length > 200) return null;
    let params;
    try { params = new URLSearchParams(hash.replace(/^#/, '')); } catch (e) { return null; }
    const code = String(params.get('r') || '').toUpperCase();
    if (!CODE_RE.test(code)) return null;
    const at = params.get('at');
    return { code, spot: spotIds().includes(at) ? at : 'r1' };
  }

  // 시간표 하나. 닫을 때 남은 타이머를 한 번에 지운다
  function clock() {
    const ids = new Set();
    return {
      later(fn, ms) {
        const id = setTimeout(() => { ids.delete(id); fn(); }, Math.max(0, ms));
        ids.add(id);
        return id;
      },
      cancel(id) { if (id != null && ids.has(id)) { clearTimeout(id); ids.delete(id); } return null; },
      clear() { ids.forEach((id) => clearTimeout(id)); ids.clear(); },
      size() { return ids.size; }
    };
  }

  // 휴대폰이 깨어나거나 망이 돌아오면 알린다
  function wakeWatch(onWake) {
    const doc = typeof document !== 'undefined' && document.addEventListener ? document : null;
    const win = typeof globalThis.addEventListener === 'function' ? globalThis : null;
    let hiddenAt = 0;
    const onVisible = () => {
      if (!doc) return;
      if (doc.visibilityState === 'hidden') { hiddenAt = now(); return; }
      const slept = hiddenAt ? now() - hiddenAt : 0;
      hiddenAt = 0;
      onWake(slept);
    };
    const onOnline = () => onWake(Infinity);
    const onShow = (e) => { if (e && e.persisted) onWake(Infinity); };
    if (doc) doc.addEventListener('visibilitychange', onVisible);
    if (win) { win.addEventListener('online', onOnline); win.addEventListener('pageshow', onShow); }
    return () => {
      if (doc) doc.removeEventListener('visibilitychange', onVisible);
      if (win) { win.removeEventListener('online', onOnline); win.removeEventListener('pageshow', onShow); }
    };
  }

  // 웹소켓 하나로 주제 여러 개에 들어가 있는다. 끊기면 쉬었다가 스스로 다시 잇는다.
  // on: { open() 모든 주제에 들어감, lost() 끊김, message(name, event, payload) }
  function channelSocket(cfg, names, on) {
    const t = clock();
    let ws = null, ref = 0, tries = 0, stopped = false, up = false;
    let joinRefs = {}, joined = new Set(), beatRef = null;
    let beatTimer = null, connectTimer = null, retryTimer = null, probeTimer = null;
    const nextRef = () => String(++ref);

    function send(msg) {
      if (!ws || ws.readyState !== 1) return false;
      try { ws.send(JSON.stringify(msg)); return true; } catch (e) { return false; }
    }

    function teardown() {
      beatTimer = t.cancel(beatTimer);
      connectTimer = t.cancel(connectTimer);
      probeTimer = t.cancel(probeTimer);
      retryTimer = t.cancel(retryTimer);
      const old = ws;
      ws = null; up = false; joined = new Set(); joinRefs = {}; beatRef = null;
      if (old) {
        old.onopen = old.onmessage = old.onclose = old.onerror = null;
        try { if (old.readyState < 2) old.close(1000); } catch (e) { /* 이미 닫힘 */ }
      }
    }

    function open() {
      if (stopped) return;
      teardown();
      let sock;
      try { sock = new WebSocket(cfg.ws); } catch (e) { lost(); return; }
      ws = sock;
      connectTimer = t.later(() => { if (!up) lost(); }, timing.connect);
      sock.onopen = () => {
        names.forEach(join);
        beatTimer = t.later(beat, timing.heartbeat);
      };
      sock.onmessage = (ev) => receive(ev.data);
      sock.onclose = () => { if (ws === sock) lost(); };
      sock.onerror = () => { if (ws === sock) lost(); };
    }

    function join(name) {
      const r = nextRef();
      joinRefs[name] = r;
      const payload = {
        config: { broadcast: { ack: false, self: false }, presence: { enabled: false, key: '' }, postgres_changes: [], private: false }
      };
      if (cfg.token) payload.access_token = cfg.token;
      send({ topic: 'realtime:' + name, event: 'phx_join', payload, ref: r, join_ref: r });
    }

    // 지난 heartbeat에 답이 없었으면 끊긴 것으로 본다
    function beat() {
      if (beatRef) { lost(); return; }
      beatRef = nextRef();
      send({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: beatRef });
      beatTimer = t.later(beat, timing.heartbeat);
    }

    function receive(data) {
      if (typeof data !== 'string' || data.length > MAX_FRAME) return;
      let m;
      try { m = JSON.parse(data); } catch (e) { return; }
      if (!isObj(m) || typeof m.topic !== 'string' || typeof m.event !== 'string' || !isObj(m.payload)) return;
      if (m.topic === 'phoenix') {
        if (m.event === 'phx_reply' && beatRef && m.ref === beatRef) { beatRef = null; probeTimer = t.cancel(probeTimer); }
        return;
      }
      if (m.topic.indexOf('realtime:') !== 0) return;
      const name = m.topic.slice(9);
      if (!Object.prototype.hasOwnProperty.call(joinRefs, name)) return;
      if (m.event === 'phx_reply') {
        if (m.ref !== joinRefs[name] || joined.has(name)) return;
        if (m.payload.status !== 'ok') { lost(); return; }
        joined.add(name);
        if (joined.size === names.length) {
          up = true; tries = 0;
          connectTimer = t.cancel(connectTimer);
          on.open();
        }
        return;
      }
      if (m.event === 'phx_error' || m.event === 'phx_close') {
        if (m.join_ref == null || m.join_ref === joinRefs[name]) lost();
        return;
      }
      const p = m.payload;
      if (m.event === 'broadcast' && joined.has(name) && p.type === 'broadcast' &&
          typeof p.event === 'string' && p.event.length <= 32 && isObj(p.payload)) {
        on.message(name, p.event, p.payload);
      }
    }

    // 0.5초에서 시작해 두 배씩, 8초까지 쉬었다가 다시 잇는다. 여럿이 한꺼번에 몰리지 않게 조금 흩는다
    function lost() {
      if (stopped) return;
      teardown();
      on.lost();
      const base = Math.min(timing.backoffMax, timing.backoffMin * Math.pow(2, Math.min(tries, 10)));
      tries += 1;
      retryTimer = t.later(open, Math.min(timing.backoffMax, Math.round(base * (1 + Math.random() * 0.25))));
    }

    return {
      start() { open(); },
      ready() { return up && !!ws && ws.readyState === 1; },
      push(name, event, payload) {
        if (!up || !joined.has(name)) return false;
        return send({ topic: 'realtime:' + name, event: 'broadcast', payload: { type: 'broadcast', event, payload }, ref: nextRef(), join_ref: joinRefs[name] });
      },
      // 깨어났을 때: 끊겨 있으면 바로 다시 잇고, 이어져 있으면 heartbeat로 확인한다
      probe() {
        if (stopped) return;
        if (!ws || ws.readyState > 1 || (!up && retryTimer)) { tries = 0; open(); return; }
        if (!up || probeTimer) return;
        beatRef = nextRef();
        send({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: beatRef });
        probeTimer = t.later(() => { probeTimer = null; if (beatRef) lost(); }, timing.probe);
      },
      stop(last) {
        if (stopped) return;
        if (up) {
          (last || []).forEach((x) => this.push(x[0], x[1], x[2]));
          Object.keys(joinRefs).forEach((name) => {
            send({ topic: 'realtime:' + name, event: 'phx_leave', payload: {}, ref: nextRef(), join_ref: joinRefs[name] });
          });
        }
        stopped = true;
        teardown();
        t.clear();
      }
    };
  }

  // 손님이 가게에게 보내는 글. 웹소켓 대신 HTTP 브로드캐스트로 보내 -up 주제에 들어가지 않는다
  function restSender(cfg, t) {
    const aborts = new Set();
    let closed = false;
    return {
      send(name, event, payload) {
        if (closed) return Promise.resolve(false);
        const ctl = typeof AbortController === 'function' ? new AbortController() : null;
        if (ctl) aborts.add(ctl);
        const stop = t.later(() => { if (ctl) ctl.abort(); }, timing.connect);
        const headers = { 'Content-Type': 'application/json', apikey: cfg.key };
        if (cfg.token) headers.Authorization = 'Bearer ' + cfg.token;
        const body = JSON.stringify({ messages: [{ topic: name, event, payload, private: false }] });
        let req;
        try {
          req = fetch(cfg.rest, { method: 'POST', headers, body, mode: 'cors', credentials: 'omit', cache: 'no-store', signal: ctl ? ctl.signal : undefined });
        } catch (e) {
          req = Promise.reject(e);
        }
        return req
          .then((res) => { const ok = res.ok; return res.text().then(() => ok, () => ok); }, () => false)
          .then((ok) => { t.cancel(stop); if (ctl) aborts.delete(ctl); return ok && !closed; });
      },
      close() { closed = true; aborts.forEach((c) => c.abort()); aborts.clear(); }
    };
  }

  // 가게(호스트). 상태를 보내고, 손님의 hello에 답하고, 손님 수를 센다
  function host(code, cb) {
    cb = isObj(cb) ? cb : {};
    const inert = { publish() {}, close() {} };
    const cfg = config();
    if (!available() || !cfg || !CODE_RE.test(code)) return inert;

    const t = clock();
    const hostId = randomFrom('ABCDEFGHJKMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789', 12);
    const up = code + '-up', down = code + '-down';
    const people = new Map();   // 방문자 id -> { seen, q }
    let tokens = timing.budget, tokensAt = now();
    let latest = null, latestJson = '', seq = 0, lastSent = 0, need = false, closed = false, status = '';
    let flushTimer = null, lifeTimer = null;

    const setStatus = (s) => { if (s !== status && !closed) { status = s; call(cb.onStatus, s); } };

    // 메시지 예산: 초당 budget건씩 차오른다. 손님 글 하나는 2건(보냄과 받음),
    // 상태 한 번은 (사람 수 + 1)건이 세어지므로 그만큼 쓴다. 사람이 많을수록 저절로 드물게 보낸다
    function refill() {
      const at = now();
      tokens = Math.min(Math.max(people.size + 1, timing.budget), tokens + (at - tokensAt) * timing.budget / 1000);
      tokensAt = at;
    }
    function spend(n) {
      refill();
      tokens = Math.max(-2 * Math.max(people.size + 1, timing.budget), tokens - n);
    }
    // 0.4초보다 자주 보내지 않고, 예산이 모자라면 기다리되 5초보다 오래 미루지는 않는다
    function wait() {
      refill();
      const cost = people.size + 1;
      const since = now() - lastSent;
      const byBudget = tokens >= cost ? 0 : (cost - tokens) * 1000 / timing.budget;
      return Math.max(timing.publish - since, Math.min(byBudget, timing.maxPublish - since));
    }

    // 가장 새 상태를 기다린 끝에 한 번 보낸다
    function schedule() {
      if (closed || !need || !latest || flushTimer || !sock.ready()) return;
      flushTimer = t.later(flush, wait());
    }

    function flush() {
      flushTimer = null;
      if (closed || !need || !latest || !sock.ready()) return;
      // 타이머를 잡은 뒤 새 손님이나 신청이 들어오면 발송 비용이 바뀐다.
      // 이전 발송으로부터 maxPublish가 지나면 wait()가 더 기다리지 않는다.
      const remaining = wait();
      if (remaining > 0) {
        flushTimer = t.later(flush, Math.ceil(remaining));
        return;
      }
      if (sock.push(down, 'state', { h: hostId, n: ++seq, s: latest })) {
        spend(people.size + 1);
        need = false;
        lastSent = now();
        lifeTimer = t.cancel(lifeTimer);
        lifeTimer = t.later(() => { lifeTimer = null; need = true; schedule(); }, timing.life);
      }
    }

    function sweep() {
      const cut = now() - timing.away;
      let changed = false;
      people.forEach((rec, v) => { if (rec.seen < cut) { people.delete(v); changed = true; } });
      if (changed) call(cb.onPeople, people.size);
      t.later(sweep, timing.sweep);
    }

    function onMessage(name, event, p) {
      if (closed || name !== up || !UP_EVENTS.includes(event)) return;
      const marked = keysAre(p,['v','s','q','e','via']);
      if(marked && (!Entry.valid(p.via)||!p.s))return;
      const tagged = marked || keysAre(p, ['v', 's', 'q', 'e']);
      if (!(tagged || keysAre(p, ['v', 's', 'q'])) || !isVisitor(p.v) || !isShop(p.s) || !isSeq(p.q) || (tagged && !isEve(p.e))) return;
      spend(2);
      // 다른 저녁의 신청은 사람 수에만 넣고 신청으로는 넘기지 않는다
      const eve = latest && isSeq(latest.ev) ? latest.ev : null;
      const sameEve = eve === null || (tagged && p.e === eve);
      let rec = people.get(p.v);
      const isNew = !rec;
      if (isNew) {
        if (people.size >= MAX_PEOPLE) return;
        rec = { seen: 0, q: 0 };
        people.set(p.v, rec);
      }
      rec.seen = now();
      if (isNew) call(cb.onPeople, people.size);
      // 같은 신청이 두 번 와도 한 번만 넘긴다. 순번이 더 큰 것만 새 신청이다
      if (sameEve && p.q > rec.q) {
        rec.q = p.q;
        if (!(isNew && p.s === null)) call(cb.onPledge, p.v, p.s, marked?p.via:null);
      }
      if (event === 'hello' || isNew) { need = true; schedule(); }
    }

    const sock = channelSocket(cfg, [up, down], {
      open() { setStatus('open'); need = true; schedule(); },
      lost() { flushTimer = t.cancel(flushTimer); setStatus('lost'); },
      message: onMessage
    });
    const unwatch = wakeWatch(() => sock.probe());

    setStatus('connecting');
    sock.start();
    t.later(sweep, timing.sweep);

    return {
      publish(packed) {
        if (closed || !isObj(packed)) return;
        let json;
        try { json = JSON.stringify(packed); } catch (e) { return; }
        if (!json || json.length > MAX_STATE) return;
        if (json !== latestJson) { latestJson = json; latest = JSON.parse(json); need = true; }
        schedule();
      },
      close() {
        if (closed) return;
        closed = true;
        unwatch();
        sock.stop([[down, 'bye', { h: hostId }]]);
        t.clear();
        people.clear();
      }
    };
  }

  // 손님. 가게의 상태를 듣고 자기 신청만 가게에게 보낸다
  function join(code, visitorId, cb, via) {
    cb = isObj(cb) ? cb : {};
    const inert = { pledge() {}, close() {} };
    const cfg = config();
    if (!available() || !cfg || !CODE_RE.test(code) || !isVisitor(visitorId)) return inert;

    const t = clock();
    const up = code + '-up', down = code + '-down';
    const rest = restSender(cfg, t);
    let mine = { s: null, q: 0, e: null };
    let hostH = '', hostN = 0, lastJson = '';
    let connected = false, everLost = false, hostOk = false, gone = false, closed = false, everOpen = false, status = '';
    let answerTimer = null, awayTimer = null, lifeTimer = null, helloTimer = null, pledgeTimer = null;
    let helloTries = 0, pledgeTries = 0;

    function update() {
      if (closed) return;
      const s = !connected ? (everLost ? 'lost' : 'connecting') : hostOk ? 'open' : gone ? 'gone' : 'connecting';
      if (s !== status) { status = s; call(cb.onStatus, s); }
    }

    const backoff = (n) => Math.min(timing.backoffMax, timing.backoffMin * Math.pow(2, Math.min(n, 10)));
    const mineNow = () => {
      const data={v:visitorId,s:mine.s,q:mine.q,e:mine.e};
      if(mine.s && Entry.valid(via))data.via=via;
      return data;
    };

    // hello가 가게에 닿아야 손님으로 세어진다. 보내기에 실패하면 쉬었다가 다시 보낸다
    function hello(delay) {
      helloTimer = t.cancel(helloTimer);
      helloTimer = t.later(() => {
        helloTimer = null;
        if (closed || !connected) return;
        rest.send(up, 'hello', mineNow()).then((ok) => {
          if (closed) return;
          if (ok) { helloTries = 0; return; }
          helloTries += 1;
          if (!helloTimer) hello(backoff(helloTries));
        });
      }, delay || 0);
    }

    function waitAnswer() {
      answerTimer = t.cancel(answerTimer);
      answerTimer = t.later(() => { answerTimer = null; if (!hostOk) { gone = true; update(); } }, timing.answer);
    }

    // 가게 소식이 오래 없으면 hello로 물어보고 8초 기다린다
    function watchHost() {
      awayTimer = t.cancel(awayTimer);
      awayTimer = t.later(() => {
        awayTimer = null;
        hostOk = false;
        update();
        hello(0);
        waitAnswer();
      }, timing.away);
    }

    // 같이 들어온 손님들의 신호가 한꺼번에 몰리지 않게 간격을 0.7~1배로 흩는다
    function lifeLoop() {
      lifeTimer = t.later(() => {
        lifeTimer = null;
        if (connected) {
          if (hostOk) rest.send(up, 'ping', mineNow());
          else hello(0);
        }
        lifeLoop();
      }, Math.round(timing.life * (0.7 + Math.random() * 0.3)));
    }

    // 신청은 가게에 닿을 때까지 다시 보낸다. 더 새 신청이 생기면 옛것은 그만 보낸다
    function sendPledge() {
      pledgeTimer = t.cancel(pledgeTimer);
      const q = mine.q;
      rest.send(up, 'pledge', mineNow()).then((ok) => {
        if (closed || q !== mine.q || ok) { if (ok) pledgeTries = 0; return; }
        pledgeTries += 1;
        pledgeTimer = t.later(() => { pledgeTimer = null; if (q === mine.q) sendPledge(); }, backoff(pledgeTries));
      });
    }

    function onState(p) {
      if (!keysAre(p, ['h', 'n', 's']) || typeof p.h !== 'string' || !HOST_RE.test(p.h) ||
          !Number.isSafeInteger(p.n) || p.n < 1 || !isObj(p.s)) return;
      if (p.h === hostH && p.n <= hostN) return;
      let json;
      try { json = JSON.stringify(p.s); } catch (e) { return; }
      if (json.length > MAX_STATE) return;
      if (A.alley && typeof A.alley.unpack === 'function' && !A.alley.unpack(p.s)) return;
      // 가게 화면이 새로 열렸다(새로 고침 등). 가게가 손님 수를 바로 다시 셀 수 있게 흩어서 인사한다
      if (hostH && p.h !== hostH && connected) hello(Math.round(Math.random() * timing.recount));
      hostH = p.h; hostN = p.n;
      hostOk = true; gone = false;
      answerTimer = t.cancel(answerTimer);
      watchHost();
      update();
      if (json !== lastJson) { lastJson = json; call(cb.onState, p.s); }
    }

    function onBye(p) {
      if (!keysAre(p, ['h']) || p.h !== hostH || !hostH) return;
      hostOk = false; gone = true;
      awayTimer = t.cancel(awayTimer);
      update();
    }

    const sock = channelSocket(cfg, [down], {
      open() {
        connected = true;
        // 처음은 바로, 다시 이었을 때는 여럿이 몰리지 않게 조금 흩어서 hello를 보낸다
        hello(everOpen ? Math.round(Math.random() * timing.spread) : 0);
        everOpen = true;
        if (!hostOk) waitAnswer();
        update();
      },
      lost() {
        connected = false; everLost = true;
        helloTimer = t.cancel(helloTimer);
        update();
      },
      message(name, event, p) {
        if (closed || name !== down) return;
        if (event === 'state') onState(p);
        else if (event === 'bye') onBye(p);
      }
    });
    const unwatch = wakeWatch((slept) => {
      sock.probe();
      if (connected && slept > timing.spread) hello(0);
    });

    update();
    sock.start();
    waitAnswer();
    lifeLoop();

    return {
      // eve: 이 신청이 속한 저녁 번호 (가게 상태의 ev). 주지 않으면 앞의 것을 쓴다
      pledge(shopId, eve) {
        if (closed || !isShop(shopId)) return;
        const e = eve === undefined ? mine.e : eve;
        if (!isEve(e)) return;
        if (shopId === mine.s && e === mine.e) return;
        // 순번은 시각으로 매겨 새로 고친 뒤에도 앞의 신청보다 커진다
        mine = { s: shopId, q: Math.max(mine.q + 1, Date.now()), e };
        pledgeTries = 0;
        sendPledge();
      },
      // 가게가 가진 이 손님의 신청에 맞춘다. 보내지 않고, 다시 보내던 신청도 멈춘다 (순번은 그대로)
      align(shopId, eve) {
        if (closed || !isShop(shopId)) return;
        const e = eve === undefined ? mine.e : eve;
        if (!isEve(e)) return;
        pledgeTimer = t.cancel(pledgeTimer);
        mine = { s: shopId, q: mine.q + (shopId === mine.s ? 0 : 1), e };
      },
      close() {
        if (closed) return;
        closed = true;
        unwatch();
        rest.close();
        sock.stop();
        t.clear();
      }
    };
  }

  A.room = { available, newCode, link, parse, host, join, timing };
  if (typeof module !== 'undefined') module.exports = A.room;
})(globalThis.Alley = globalThis.Alley || {});

;

/* js/ui.js */
// 머리줄, 시간표, 화면별 패널, 아래 버튼 줄, 가게 카드, 큰 QR 판, 데이터 출처 창을 그린다.
// 상태는 바꾸지 않고 main.js가 준 함수(act)만 부른다. 화면이 같으면 바뀐 곳만 고쳐서 스크롤과 포커스를 지킨다.
(function (A) {
  const T = () => A.copy;
  const L = () => A.alley;
  const S = () => A.suggest;
  const EN=()=>!!A.language?.english;
  const word=(ko,en)=>EN()?en:ko;
  const guestRoomText=()=>EN()?A.language.room:T().room;
  const judgeText=()=>EN()?A.language.judge:T().judge;
  const whyShort=f=>EN()?A.language.short(f):L().shortReason(f);

  // ---------- 작은 DOM 도구 ----------
  let uid = 0;
  const nid = (p) => 'ui-' + p + '-' + (uid += 1);
  const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

  function add(el, kids) {
    kids.forEach((k) => {
      if (k === null || k === undefined || k === false) return;
      if (Array.isArray(k)) add(el, k);
      else el.appendChild(typeof k === 'string' || typeof k === 'number' ? document.createTextNode(String(k)) : k);
    });
    return el;
  }

  // 글은 언제나 textContent로 넣는다
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach((k) => {
        const v = props[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'on') Object.keys(v).forEach((e) => el.addEventListener(e, v[e]));
        else el.setAttribute(k, v === true ? '' : String(v));
      });
    }
    return add(el, kids);
  }

  function sv(tag, attrs, ...kids) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs || {}).forEach((k) => el.setAttribute(k, String(attrs[k])));
    kids.forEach((k) => el.appendChild(k));
    return el;
  }

  function setText(el, t) {
    const v = t === null || t === undefined ? '' : String(t);
    if (el.textContent !== v) el.textContent = v;
  }

  // 문장과 제목: 'N시 N분', 'N%로', '낱말(괄호' 묶음은 줄을 바꾸지 않는 칸에 넣는다. 글자는 그대로라 찾기도 된다
  const KEEP = /\d+시 \d+분\S*|[\d.]+%[가-힣]\S*|[^\s(]+\([^\s)]*\)?\S*/g;
  function put(el, t) {
    const v = t === null || t === undefined ? '' : String(t);
    if (el.__put === v && el.textContent === v) return;
    el.__put = v;
    const kids = [];
    let at = 0;
    KEEP.lastIndex = 0;
    let m = KEEP.exec(v);
    while (m) {
      if (m.index > at) kids.push(document.createTextNode(v.slice(at, m.index)));
      kids.push(h('span', { class: 'keep', text: m[0] }));
      at = m.index + m[0].length;
      m = KEEP.exec(v);
    }
    if (!kids.length) { el.textContent = v; return; }
    if (at < v.length) kids.push(document.createTextNode(v.slice(at)));
    el.replaceChildren(...kids);
  }
  const ht = (tag, props, t) => { const el = h(tag, props); put(el, t); return el; };

  function setAttr(el, name, v) {
    if (v === null || v === undefined || v === false) {
      if (el.hasAttribute(name)) el.removeAttribute(name);
      return;
    }
    const s = v === true ? '' : String(v);
    if (el.getAttribute(name) !== s) el.setAttribute(name, s);
  }
  const show = (el, on) => { if (el.hidden === !!on) el.hidden = !on; };
  const flag = (el, name, on) => { if (el.classList.contains(name) !== !!on) el.classList.toggle(name, !!on); };

  // ---------- 두 번 누름 막기 ----------
  // 단추의 글이나 할 일이 바뀐 뒤, 또는 새 화면이 나온 뒤 220ms 동안은 같은 자리를 누른 포인터를 받지 않는다.
  // 키보드(detail 0)와 다른 단추는 그대로 바로 받는다
  const GUARD_MS = 220;
  const guards = new WeakMap();
  // 처음 보이는 단추는 바뀐 것으로 세지 않는다. 같은 자리의 단추가 다른 일을 맡게 된 때만 막는다
  function arm(el, key) {
    const g = guards.get(el);
    if (!g) guards.set(el, { key, at: -1e9 });
    else if (g.key !== key) guards.set(el, { key, at: now() });
  }
  function blocked(el, e) {
    if (!e || !e.detail) return false;
    const g = guards.get(el);
    return !!g && now() - g.at < GUARD_MS;
  }

  // 아이콘은 꼭 필요한 곳에만 선으로 그린다
  function icon(kind) {
    const paths = {
      minus: 'M5 10h10',
      plus: 'M5 10h10M10 5v10',
      restart: 'M4.5 9.5a5.5 5.5 0 1 1 1.6 4.4M4.5 14.5v-5h5',
      doc: 'M6 3.5h5.5l3 3V16.5H6zM11.5 3.5v3h3M8.5 10h4M8.5 13h4',
      chevron: 'M7.5 5l5 5-5 5'
    };
    return sv('svg', { class: 'icon', viewBox: '0 0 20 20', width: 20, height: 20, 'aria-hidden': 'true', focusable: 'false' },
      sv('path', { d: paths[kind], fill: 'none', stroke: 'currentColor', 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
  }

  const tag = (t, kind) => h('span', { class: 'tag' + (kind ? ' tag-' + kind : ''), text: t });
  const bulb = () => h('span', { class: 'bulb', 'aria-hidden': 'true' });
  const lightMark = (t) => h('span', { class: 'mark-light' }, bulb(), h('span', { text: t }));

  function labelOf(state, id) {
    const shop = L().shopOf(state, id);
    if (!shop) return '';
    return EN()?A.language.shop(shop,A.finder.zoneName()):L().label(shop,A.finder.zoneName());
  }
  const mineOf = (state) => state.shops.find((s) => s.mine);

  // ---------- 그림과 같은 수 ----------
  // 손님이 모이는 동안(view.counts)에는 그림에 간 수를 그대로 쓴다. 패널과 그림이 다르게 말하지 않게
  function countOf(st, view, id) {
    const c = view && view.counts;
    if (c && typeof c[id] === 'number') return c[id];
    return L().count(st, id);
  }
  // 신청은 찼는데 이웃이 모자란 가게: {id: 모자란 이웃 수}
  function shortMap(st, view) {
    if (typeof L().neighborsShort !== 'function') return {};
    try { return L().neighborsShort(st, view && view.counts ? view.counts : undefined) || {}; } catch (e) { return {}; }
  }
  // 손님 목록, 이웃 목록, 가게 카드가 함께 쓰는 한 줄 규칙
  function stateText(n, m, short) {
    const g = T().guest;
    if (n < m) return g.missing(m - n);
    return short > 0 ? g.short(short) : g.full;
  }

  const roomOf = (view) => (view && view.room) || { mode: 'solo' };
  const inGuestRoom = (view) => roomOf(view).mode === 'guest';
  // 아직 없는 값은 해가 없는 값으로 읽는다 (ready true, early false)
  const roomReady = (room) => room.ready !== false;
  const roomEarly = (room) => room.early === true;
  // 신청할 수 없는 휴대폰: 가게 화면의 상태가 아직 없거나, 16시 전이거나, 가게 화면이 닫혔다. 기다리는 카드만 둔다
  const roomWaiting = (room) => room.mode === 'guest' && (!roomReady(room) || roomEarly(room) || room.status === 'gone');
  function roomLineText(room) {
    const R = guestRoomText();
    return { connecting: R.connecting, lost: R.lost, gone: R.gone }[room.status] || '';
  }

  // 연결이 끊겼거나 방금 누른 것이 가게에 닿지 않았을 때의 한 줄. 별일 없으면 빈 글
  const roomNews = (room) => roomLineText(room) || (room.missed ? guestRoomText().missed : '');

  // ---------- 고르는 단추 묶음 (radiogroup) ----------
  // 화살표로 옮기면 바로 고른다. 고른 단추만 Tab으로 들어간다
  // 칸 너비가 같은 묶음(seg-even)은 고른 칸 뒤의 바탕이 미끄러져 옮겨 간다. 위치는 --at으로 css에 넘긴다
  // always: 이미 고른 단추를 눌러도 알린다 (처음 화면의 그림 바꾸기)
  function radios(o) {
    const el = h('div', { role: 'radiogroup', class: o.kind, 'aria-labelledby': o.labelledby, 'aria-label': o.label });
    let value = null;
    const btns = o.options.map((opt) => h('button', {
      type: 'button', role: 'radio', class: 'opt', 'aria-checked': 'false', tabindex: '-1',
      on: { click: () => { if (o.always || opt.value !== value) o.onChange(opt.value); } }
    }, opt.text));
    el.addEventListener('keydown', (e) => {
      const i = btns.indexOf(document.activeElement);
      if (i < 0) return;
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      let j = null;
      if (step) j = (i + step + btns.length) % btns.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = btns.length - 1;
      if (j === null) return;
      e.preventDefault();
      btns[j].focus();
      if (o.options[j].value !== value) o.onChange(o.options[j].value);
    });
    add(el, btns);
    el.style.setProperty('--n', String(btns.length));
    function set(v) {
      value = v;
      let at = -1;
      btns.forEach((b, i) => {
        const on = o.options[i].value === v;
        if (on) at = i;
        setAttr(b, 'aria-checked', on ? 'true' : 'false');
        setAttr(b, 'tabindex', on ? '0' : '-1');
      });
      if (at < 0 && btns[0]) setAttr(btns[0], 'tabindex', '0');
      if (el.style.getPropertyValue('--at') !== String(Math.max(0, at))) el.style.setProperty('--at', String(Math.max(0, at)));
      setAttr(el, 'data-none', at < 0 ? 'true' : null);
    }
    return { el, set };
  }

  // ---------- 늘리고 줄이는 칸 ----------
  // 위 줄: 이름과 바로 뒤의 작은 표시. 아래 줄: [-] 값 [+]. 두 칸을 나란히 놓아도 한 화면에 들어가게 작게 만든다
  function stepper(o) {
    const lid = nid('step');
    const value = h('output', { class: 'step-value num', 'aria-live': 'polite' });
    const press = (fn, btn) => () => { if (fn && btn.getAttribute('aria-disabled') !== 'true') fn(); };
    const less = h('button', { type: 'button', class: 'step-btn', 'aria-label': o.label + ' ' + o.lessText }, icon('minus'));
    less.addEventListener('click', press(o.onLess, less));
    const more = h('button', { type: 'button', class: 'step-btn', 'aria-label': o.label + ' ' + o.moreText }, icon('plus'));
    more.addEventListener('click', press(o.onMore, more));
    const slot = h('span', { class: 'step-slot' });
    const el = h('div', { class: 'stepper', role: 'group', 'aria-labelledby': lid },
      h('div', { class: 'step-top' }, h('span', { class: 'step-label', id: lid, text: o.label }), slot),
      h('div', { class: 'step-ctl' }, less, value, more));
    function set(text, canLess, canMore) {
      setText(value, text);
      setAttr(less, 'aria-disabled', canLess ? null : 'true');
      setAttr(more, 'aria-disabled', canMore && o.onMore ? null : 'true');
    }
    return { el, slot, set };
  }

  // ---------- 신청 막대 ----------
  function meterBar() {
    const fill = h('span', { class: 'meter-fill' });
    const el = h('span', { class: 'meter', 'aria-hidden': 'true' }, fill);
    return { el, set(n, m) { fill.style.transform = 'scaleX(' + Math.max(0, Math.min(1, m > 0 ? n / m : 0)).toFixed(3) + ')'; } };
  }

  // 전구 m개 중 n개를 켠다
  function bulbRow(cls) {
    const el = h('span', { class: cls, 'aria-hidden': 'true' });
    return {
      el,
      set(n, m) {
        while (el.children.length < m) el.appendChild(bulb());
        while (el.children.length > m) el.removeChild(el.lastChild);
        Array.from(el.children).forEach((b, i) => flag(b, 'is-lit', i < n));
      }
    };
  }

  function head(eyebrowText, titleText, big) {
    const eyebrow = h('p', { class: 'eyebrow', text: eyebrowText || '' });
    const title = h('h1', { class: 'title' + (big ? ' title-hero' : ''), tabindex: '-1' });
    put(title, titleText || '');
    return { eyebrow, title };
  }

  // ---------- 공통 펼침 영역 ----------
  function foldV2(text, cls, ...children) {
    return h('details',{class:'fold-v2 '+cls},h('summary',{},h('span',{text}),icon('chevron')),...children);
  }

  function buildFinder(act){
    const title=h('h1',{class:'browse-title',tabindex:'-1'});
    const rows=h('ol',{class:'place-list','aria-label':word('거리순 가게','Shops by distance')});
    const el=h('div',{class:'screen browse-map'},title,rows);
    return {el,title,update(st,v){A.finder.list(el,title,rows,st,v);},bar(st,v){
      const chosen=st.pledges[v.visitor];
      if(inGuestRoom(v)){
        const news=roomNews(roomOf(v));
        if(news||v.sending)return {wait:news||(v.canceling?word('취소를 요청하고 있어요','Canceling…'):word('신청하고 있어요','Sending your request…')),alert:!!news};
        if(chosen)return {main:{text:word('내 신청 보기','My request'),run:A.finder.showMine},side:{text:word('취소','Cancel'),run:act.cancel},hint:word('진행자가 결과를 열면 여기에 표시돼요.','Results will appear here when the host is ready.')};
        return {};
      }
      if(chosen&&EN())return {hint:'You chose '+labelOf(st,chosen),side:{text:'My request',run:A.finder.showMine},main:{text:'See 8:30 pm result',run:act.judge}};
      if(chosen)return {hint:v.zone+' · '+labelOf(st,chosen)+'에 신청했어요',side:{text:'내 신청',run:A.finder.showMine},main:{text:'저녁 8시 30분 결과 보기',run:act.judge}};
      return {};
    }};
  }

  function buildWaiting(act){
    const {title}=head('','');
    const p=h('p',{class:'lead'});
    const el=h('div',{class:'screen waiting-map'},title,p);
    return {el,title,update(st,v){
      const room=roomOf(v),r=guestRoomText();
      put(title,room.status==='gone'?r.gone:r.waitTitle);
      put(p,room.status==='gone'?r.goneBody:room.early?r.early:roomLineText(room)||r.connecting);
    },bar(st,v){return roomOf(v).status==='gone'?{main:{text:guestRoomText().alone,run:act.alone}}:{};}};
  }

  function buildCondition(act, state) {
    const c = T().condition;
    const TR = S().TRADES;
    const { title } = head('', '늦게 열 조건을 정해요');
    // 휴대폰에서는 그림에 알약이 없으므로 머리글 앞에 작은 '가상'을 둔다 (넓은 화면에서는 css가 숨긴다)
    const eyebrowText = h('p', { class: 'eyebrow' });
    const eyebrow = h('div', { class: 'eyebrow-row' }, tag(T().tag.virtual, 'virtual'), eyebrowText);

    // 작은 이름을 위에 두고 그 아래에 고르는 단추 묶음을 둔다
    function group(labelText, groups, cls) {
      const id = nid('lab');
      const rs = groups.map((g) => radios(Object.assign({ kind: 'seg', labelledby: g.label ? null : id }, g)));
      return { el: h('div', { class: 'choice' + (cls ? ' ' + cls : '') }, h('span', { class: 'choice-label', id, text: labelText }), h('div', { class: 'choice-ctl' }, rs.map((r) => r.el))), rs };
    }
    const trade = group(c.trade, [{ kind: 'seg seg-fill', options: Object.keys(TR).map((t) => ({ value: t, text: TR[t].name })), onChange: (v) => act.setMy({ trade: v }) }], 'choice-trade');
    const staff = group(c.staff, [{ options: [{ value: 'small', text: c.small }, { value: 'big', text: c.big }], onChange: (v) => act.setMy({ big: v === 'big' }) }], 'choice-staff');
    const stay = group(c.stayer, [
      { options: [{ value: 'owner', text: c.owner }, { value: 'staff', text: c.employee }], onChange: (v) => act.setMy({ stayer: v }) },
      { label: c.peopleLabel, options: [1, 2].map((n) => ({ value: n, text: c.people(n) })), onChange: (v) => act.setMy({ people: v }) }
    ], 'choice-stay');

    // 소품점: 결제 1건 금액과 원가 비율을 직접 넣는다
    function field(labelText, unit, mode, hintText, read) {
      const id = nid('in');
      const input = h('input', { id, name: mode === 'numeric' ? 'ticket' : 'costRate', class: 'input num', type: 'text', inputmode: mode, required: true,
        autocomplete: 'off', spellcheck: 'false', 'aria-describedby': id + '-hint' });
      const hint = h('p', { id: id + '-hint', class: 'fine', text: hintText, 'aria-live': 'polite' });
      const check = (done) => {
        const ok = read(input, done);
        const invalid = !ok && (done || !!input.value.trim());
        setAttr(input, 'aria-invalid', invalid ? 'true' : null);
        flag(hint, 'form-warning', invalid);
        setText(hint, invalid ? hintText + ' 범위로 입력해 주세요.' : hintText);
      };
      input.addEventListener('input', () => check(false));
      input.addEventListener('blur', () => check(true));
      return { input, el: h('div', { class: 'field' },
        h('label', { for: id, class: 'field-label', text: labelText }),
        h('div', { class: 'field-box' }, input, h('span', { class: 'field-unit', 'aria-hidden': 'true', text: unit })), hint) };
    }
    const parse = (s) => {
      const t = String(s).trim();
      if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(t)) return null;
      return Number(t.replace(/,/g, ''));
    };
    const ticket = field(c.ticket, c.ticketUnit, 'numeric', '1,000~1,000,000원', (input, done) => {
      const n = parse(input.value);
      const ok = Number.isInteger(n) && S().validTicket(n);
      act.setMy({ ticket: ok ? n : null });
      if (done && ok) input.value = T().num(n);
      return ok;
    });
    const cost = field(c.cost, c.costUnit, 'decimal', '0~95%', (input) => {
      const n = parse(input.value);
      const ok = n !== null && S().validCost(n / 100);
      act.setMy({ costRate: ok ? n / 100 : null });
      return ok;
    });
    if (state.my.ticket !== null) ticket.input.value = T().num(state.my.ticket);
    if (state.my.costRate !== null) cost.input.value = String(Number((state.my.costRate * 100).toFixed(6)));
    const goods = h('div', { class: 'goods' }, ht('p', { class: 'fine' }, c.goods), h('div', { class: 'fields' }, ticket.el, cost.el));

    const wageV = h('dd', { class: 'num' });
    const wageT = h('dt', {});
    const leftV = h('dd', { class: 'num' });
    const leftT = h('dt', {});
    const need = h('p', { class: 'need' });
    const sug = h('p', { class: 'suggest', 'aria-live': 'polite' });
    const compare = h('p', { class: 'fine form-note' });
    const calc = h('div', { class: 'calc' },
      h('dl', { class: 'calc-lines' },
        h('div', {}, wageT, wageV),
        h('div', {}, leftT, leftV)),
      need, sug, compare);
    const empty = ht('p', { class: 'calc-empty', role: 'status' }, '소품점은 아래에서 결제 금액과 원가 비율을 입력해 주세요.');

    const stepM = stepper({ label: '필요한 신청', lessText: c.less, moreText: c.more,
      onLess: () => act.setCondition({ m: mineOf(cur).m - 1 }), onMore: () => act.setCondition({ m: mineOf(cur).m + 1 }) });
    const stepK = stepper({ label: '함께 열 이웃', lessText: c.less, moreText: c.more,
      onLess: () => act.setCondition({ k: mineOf(cur).k - 1 }), onMore: () => act.setCondition({ k: mineOf(cur).k + 1 }) });
    const sugMark = h('span', { class: 'condition-caption' });
    const sugBtn = h('button', { type: 'button', class: 'condition-restore', on: { click: act.useSuggestion } }, c.toSuggested);
    stepM.slot.append(sugMark);
    const meMark = h('span', { class: 'condition-caption' });
    stepK.slot.append(meMark);

    const basisList = h('ul', { class: 'basis-list' });
    const details = (label, block, ...content) => h('details', { class: 'basis ' + block },
      h('summary', {}, h('span', { text: label }), icon('chevron')), ...content);
    const settings = details('업종·근무 조건 바꾸기', 'condition-options',
      h('div', { class: 'choices' }, trade.el, h('div', { class: 'choice-row' }, staff.el, stay.el)),
      goods);
    const compareBox=h('div');
    let scenario=30;
    const applyRate=h('button',{type:'button',class:'rate-apply',on:{click:()=>{
      // 미리 보기는 상태를 바꾸지 않는다. 누른 시점의 가게 조건으로 다시 검산한다.
      const r=S().calc(cur.my), mine=mineOf(cur);
      const f=A.pilot.forecast(r,mine.m,scenario);
      if(!f||r.over||f.needed<L().M_MIN||f.needed>L().M_MAX||mine.m===f.needed)return;
      if(scenario===Math.round(r.visitRate*100))act.useSuggestion();
      else act.setCondition({m:f.needed});
      announce('필요한 신청을 '+f.needed+'건으로 설정했어요. 아래에서 조건을 저장해 주세요.');
    }}});
    const rates=details('신청한 사람 중 몇 명이 결제할까요?','condition-rates',compareBox,applyRate);
    const basis = details(c.basisTitle, 'condition-basis', calc, basisList);
    const depositTitle=h('summary',{}), depositDetail=h('p',{class:'deposit-basis'});
    const pilotNote=h('p',{class:'deposit-basis'},
      ht('strong',{},'다음 시범안 · 지금은 무료 체험이에요.'),h('br'),
      '카페 세트에 3,000원을 미리 내고 방문해 결제하면 1,000원을 할인해요. 19,000원 세트는 총 18,000원이고, 미리 낸 돈을 빼면 매장에서 15,000원을 내요. 위 예약금 예시와 합산하지 않아요.');
    const depositBox=h('details',{class:'deposit-policy'},depositTitle,depositDetail,pilotNote);
    const impact = h('p', { class: 'condition-impact' });
    const estimate = h('p', { class: 'condition-assumption' });
    const message = h('div', { class: 'condition-money', 'aria-live': 'polite', 'aria-atomic': 'true' },
      impact, estimate, sugBtn);
    const steps = h('div', { class: 'steppers' }, stepM.el, stepK.el);
    const hadPledges = Object.keys(state.pledges).length > 0;
    const resetNote = h('p', { class: 'fine form-note' });
    const el = h('div', { class: 'screen screen-condition condition-v2' },
      eyebrow, title, resetNote,
      ht('p', { class: 'condition-instruction' }, '두 조건을 모두 채우면 밤 11시 반까지 열어요. 준비와 마감에 드는 시간도 따져 보세요.'),
      steps, message, empty, depositBox, settings, rates, details('어느 밤을 먼저 제안할까요?', 'candidate', A.schedule.details(A.candidates)), basis);

    let cur = state;
    let lastBasis = '';
    function update(st) {
      cur = st;
      const my = st.my;
      const mine = mineOf(st);
      const r = S().calc(my);
      setText(eyebrowText, A.finder.zoneName()+' · '+c.eyebrow(L().label(mine,A.finder.zoneName())));
      trade.rs[0].set(my.trade);
      staff.rs[0].set(my.big ? 'big' : 'small');
      stay.rs[0].set(my.stayer);
      stay.rs[1].set(my.people);
      const isGoods = my.trade === 'goods';
      const allowed = r.ready && !r.over;
      show(resetNote, hadPledges);
      if (hadPledges) setText(resetNote, Object.keys(st.pledges).length
        ? '설정을 바꾸면 이전 신청을 지우고 새로 시작해요.'
        : '새 시연이에요. 이전 신청은 옮기지 않았어요.');
      show(steps, allowed);
      show(message, r.ready);
      show(basis, r.ready);
      show(rates,r.ready);
      if(r.ready) compareBox.replaceChildren(A.pilot.rates(r,mine.m,scenario,false,(p,f)=>{
        scenario=p;
        const ok=allowed&&f.needed>=L().M_MIN&&f.needed<=L().M_MAX;
        show(applyRate,ok);
        const applied=mine.m===f.needed;
        setText(applyRate,applied?'지금 목표는 신청 '+mine.m+'건':'필요한 신청 '+f.needed+'건으로 설정');
        setAttr(applyRate,'aria-disabled',ok&&!applied?null:'true');
      }));
      if (isGoods && !r.ready) settings.open = true;
      show(goods, isGoods);
      show(calc, r.ready);
      show(empty, isGoods && !r.ready);
      if (r.ready) {
        put(wageT, c.wage(my.stayer === 'owner', my.people));
        setText(wageV, T().range(r.wageMin, r.wageMax, '원'));
        setText(leftV, T().won(r.left));
        put(leftT, typeof c.left === 'function' ? c.left(T().won(r.ticket)) : c.left);
        put(need, c.need(r.needMin, r.needMax));
        flag(sug, 'form-warning', r.over);
        if (r.over) {
          put(sug, '신청한 사람 중 ' + Math.round(r.visitRate * 100) + '%가 결제하면 신청 ' + T().num(r.required) +
            '건이 필요해요. 시연 한도 ' + S().MAX_PLEDGES + '건으로는 인건비가 ' +
            T().won(r.shortfall) + ' 부족해요. 입력값을 확인하거나 다른 업종을 골라 주세요.');
        } else {
          put(sug, c.suggest(r.pledges, r.visitRate));
        }
        show(compare, r.pledgesAt50 !== null);
        if (r.pledgesAt50 !== null) put(compare, c.compare(r.pledgesAt50));
      }
      const reserve=A.economics.deposit(mine,my);
      show(depositBox,!!reserve);
      if(reserve){
        const cafePilot = my.trade === 'cafe';
        show(pilotNote,cafePilot);
        setText(depositTitle,A.depositView.line(reserve)+(cafePilot?' · 계산과 다음 시범안':' · 산정 기준'));
        setText(depositDetail,A.depositView.explanation(reserve)+' '+A.depositView.terms(reserve)+' 손익에는 더하지 않아요.');
      }
      stepM.set(mine.m + '건', mine.m > L().M_MIN, mine.m < L().M_MAX);
      stepK.set(mine.k + '곳', mine.k > L().K_MIN, mine.k < L().K_MAX);
      setText(meMark, '나까지 ' + (mine.k + 1) + '곳');
      const custom = allowed && mine.m !== r.pledges;
      setText(sugMark, custom ? '추천 ' + r.pledges + '건' : '추천 조건');
      show(sugBtn, custom);
      flag(message, 'is-warning', r.over || (custom && mine.m < r.pledges));
      if (r.ready) {
        const limit = T().range(r.wageMin, r.wageMax, '원');
        const costName = my.stayer === 'owner' ? (my.people === 1 ? '사장님 시간값' : '두 사람의 시간값') : '직원 ' + my.people + '명의 인건비';
        const rate = Math.round(r.visitRate * 100);
        if (r.over) {
          setText(impact, '신청 ' + T().num(r.required) + '건이 필요해요');
          setText(estimate, '신청한 사람 중 ' + rate + '%가 결제해도 한도 ' + S().MAX_PLEDGES + '건으로는 ' +
            T().won(r.shortfall) + '이 부족해요. 업종이나 근무 조건을 바꿔 보세요.');
        } else {
          const short = mine.m < r.pledges;
          // The payment margin and the 90-minute cost are the same as in the report.
          const fixed=r.wageMin===r.wageMax;
          const balance=r.needMax*r.left-r.wageMax;
          const deficit=r.wageMax-(r.needMax-1)*r.left;
          const sentence = fixed
            ? r.needMax+'건 더 팔면 '+costName+' '+limit+'을 빼고 '+(balance?T().won(balance)+'이 남아요.':'손익이 맞아요.')
            : T().topic(costName) + ' ' + limit + '이에요. ' + T().range(r.needMin, r.needMax, '명') + '이 한 번씩 결제해야 해요.';
          const notice = short ? '지금은 추천보다 ' + (r.pledges - mine.m) + '건 적어요. ' : '';
          setText(impact, sentence);
          const risk=fixed?(r.needMax-1)+'건이면 '+T().won(deficit)+' 부족 · ':'';
          setText(estimate, notice + risk + '90분 연장 · 결제율 ' + rate + '% 가정 · 전기료·수수료 등 제외');
          setText(sugBtn, '추천 ' + r.pledges + '건으로 되돌리기');
        }
      }
      const b = c.basis;
      const lines = [
        isGoods ? null : b.ticket(T().won(TR[my.trade].ticket), TR[my.trade].stat),
        isGoods ? b.leftGoods : b.left,
        b.wage, b.premium, b.rate, b.loss
      ].filter(Boolean);
      const key = lines.join('|');
      if (key !== lastBasis) {
        lastBasis = key;
        basisList.replaceChildren(...lines.map((t) => ht('li', {}, t)));
      }
    }
    // 조건은 바로 위 두 칸에 보이므로 아래 줄에 다시 쓰지 않는다
    return {
      el, title, update,
      bar() {
        const r = S().calc(cur.my);
        const message = !r.ready ? '결제액과 원가를 확인해 주세요' : r.over ? '시연 한도 ' + S().MAX_PLEDGES + '건을 넘었어요' : '';
        return { main: { text: message || '조건 저장하고 손님으로 보기', disabled: !!message, run: act.submit } };
      }
    };
  }

  function meterText(state, view) {
    const g = T().guest;
    if (view && view.counts) return { text: g.gathering, on: false };
    const j = L().judge(state);
    if (j.lit) return { text: g.meterOn(j.open.length), on: true };
    const near = L().closest(state);
    if (near && near.total > 0) return { text: g.meterOff(near.total, near.open), on: false };
    return { text: g.meterFar, on: false };
  }
  const meterVariants = () => [T().guest.meterOff(88, 8), T().guest.meterFar, T().guest.meterOn(8), T().guest.gathering];
  function meterBarOf(state, view) {
    const m = meterText(state, view);
    return { text: m.text, on: m.on, variants: meterVariants() };
  }

  function judgeBar(act, view) {
    if (inGuestRoom(view)) {
      const room = roomOf(view);
      const news = roomNews(room);
      return { wait: news || T().room.waiting, alert: !!news };
    }
    return { main: { text: T().guest.judge, run: act.judge } };
  }

  // 휴대폰 손님의 연결 상태 한 줄과 '혼자 해 보기'. 연결되어 있으면 숨는다
  function roomStatus(act) {
    const line = h('p', { class: 'room-line', role: 'status' });
    const alone = h('button', { type: 'button', class: 'btn btn-soft' }, guestRoomText().alone);
    alone.addEventListener('click', (e) => { if (!blocked(alone, e)) act.alone(); });
    const el = h('div', { class: 'room-status', hidden: true }, line, alone);
    return {
      el,
      set(view) {
        const room = roomOf(view);
        const t = room.mode === 'guest' ? roomNews(room) : '';
        show(el, !!t);
        put(line, t);
        show(alone, room.mode === 'guest' && room.status === 'gone');
        arm(alone, room.status || '');
      }
    };
  }

  // ---------- 화면: 17시 신청, 손님 ----------
  // 하나를 권하되 손님은 다른 모든 가게를 선택할 수 있다.
  // 사장님과 현장 진행자
  // 초대 주소마다 방문자의 위치 대신 네 가지 고정된 표식 중 하나만 붙인다.
  function entryPicker(actions) {
    const source=h('select',{class:'entry-select'},Object.entries(A.entryLinks.choices).map(
      ([value,text])=>h('option',{value,text})));
    const share=h('button',{class:'entry-copy',type:'button',text:'주소 복사'});
    const fallback=h('input',{class:'entry-url',readonly:true,hidden:true,type:'text','aria-label':'같은 네트워크 안에서 쓰는 참여 주소'});
    const note=h('p',{class:'entry-hint',role:'status'});
    const el=h('div',{class:'entry-picker'},
      h('div',{class:'entry-controls'},h('label',{},'초대 경로',source),share),fallback,note);
    let link='';
    const hint='경로를 바꿔도 같은 방이에요. 이전 QR도 쓸 수 있어요.';
    source.addEventListener('change',()=>{
      if(actions.setEntry(source.value))setText(note,'새 QR을 만들었어요. '+hint);
      else{source.value=lastView.room.source;setText(note,'QR을 바꾸지 못했어요. 연결을 확인하세요.');}
    });
    share.addEventListener('click',async()=>{
      const current=link;
      try{
        await navigator.clipboard.writeText(current);
        if(link===current)setText(note,'주소를 복사했어요. 같은 네트워크에서 열어 주세요.');
      }catch{
        if(link!==current)return;
        fallback.hidden=false;
        fallback.value=link;
        fallback.focus();fallback.select();
        setText(note,'선택된 주소를 복사하세요. 같은 네트워크에서만 열려요.');
      }
    });
    fallback.addEventListener('click',()=>fallback.select());
    return {el, update(room) {
      if(link===room.link)return;
      source.value=room.source;
      link=room.link;
      fallback.hidden=true;
      fallback.value='';
      setText(note,hint);
    }};
  }
  // 진행자만 보는 익명 합계다. 가게별 집계와 별개로 경로별 합계만 내려받는다.
  function entryBreakdown(final) {
    const title=h('summary');
    const header=['초대 경로','신청',...(final?['대상','확인']:[])].map(text=>h('th',{scope:'col',text}));
    const body=h('tbody'),foot=h('tfoot');
    const table=h('table',{'aria-label':'초대 경로별 현장 신청 합계'},
      h('thead',{},h('tr',{},header)),body,foot);
    const note=h('p',{class:'entry-hint',text:final?
      '대상은 연장한 가게에 남은 현장 신청, 확인은 진행자가 번호를 대조한 건수예요. 방문과 결제는 따로 확인해야 해요.':
      '처음 신청한 경로로 세요. 가게를 바꿔도 한 건이고, 취소하면 빠져요.'});
    const more=h('p',{class:'entry-hint',text:'예시와 진행자는 빼고 세요. 초대 경로로 손님 위치는 알 수 없어요.'});
    const save=h('button',{class:'entry-save',type:'button',text:'초대 경로별 합계 저장'});
    const msg=h('p',{class:'entry-hint',role:'status'});
    const el=h('details',{class:'entry-review'},title,table,note,more,final?[save,msg]:null);
    let last=null,signature='';
    const cells=row=>h('tr',{},h('th',{scope:'row',text:row.label||'합계'}),
      [row.plans,...(final?[row.eligible,row.confirmed]:[])].map(v=>h('td',{text:String(v)})));
    save.addEventListener('click',()=>{
      try{
        downloadCounts(A.entryLinks.csv(last),'골목점등_초대경로_합계.csv');
        setText(msg,'경로별 합계만 저장했어요.');
      }catch{setText(msg,'파일을 만들지 못했어요. 표에서 수치를 확인하세요.');}
    });
    return {el,update(entries){
      show(el,!!entries);
      if(!entries)return;
      const serialized=JSON.stringify(entries);
      if(serialized===signature)return;
      signature=serialized;
      last=entries;
      setText(title,'경로별 신청 보기 · '+entries.total.plans+'건');
      body.replaceChildren(...entries.rows.filter(r=>r.id!=='other'||r.plans>0).map(cells));
      foot.replaceChildren(cells(entries.total));
      setText(msg,'');
    }};
  }
  function downloadCounts(content,filename,mime='text/csv') {
    if(!content)throw Error('현장 합계 없음');
    const url=URL.createObjectURL(new Blob([content],{type:mime+';charset=utf-8'}));
    const a=h('a',{href:url,download:filename});
    document.body.append(a);
    try {a.click();} finally {a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),30000);}
  }

  function buildShop(act) {
    const s = T().shop;
    const c = T().condition;
    const { eyebrow, title } = head('', '');
    const big = h('p', { class: 'mine-big num' });
    const bulbs = bulbRow('mine-bulbs');
    const mineCount = h('div', { class: 'mine-count' },
      h('p', { class: 'mine-label', 'aria-hidden': 'true', text: c.pledges }), big, bulbs.el);

    // QR 카드는 휴대폰이 들어올 수 있을 때(가게가 방을 열었을 때)만 있다
    const qrId = nid('qr');
    const qrImg = h('div', { class: 'qr-img' });
    const qrLive = h('p', { class: 'qr-live', 'aria-live': 'polite' });
    const qrBig = h('button', { type: 'button', class: 'btn btn-soft qr-big' }, s.qrBig);
    qrBig.addEventListener('click', () => openBoard(qrBig));
    const picker=entryPicker(act),entries=entryBreakdown(false);
    const qr = h('section', { class: 'card-box qr', 'aria-labelledby': qrId, hidden: true },
      h('h2', { class: 'h3', id: qrId, text: s.qrTitle }),
      h('div', { class: 'qr-row' }, qrImg, h('div', { class: 'qr-text' }, ht('p', { class: 'fine' }, s.qrBody), qrLive, qrBig)),picker.el,entries.el);

    const lowId = nid('low');
    // 16시가 지나면 낮추기만 된다. [+]는 꺼진 채로 두어 두 칸의 모양을 16시 화면과 같게 한다
    const stepM = stepper({ label: c.pledges, lessText: c.less, moreText: c.more, onLess: () => act.setCondition({ m: mineOf(cur).m - 1 }) });
    const stepK = stepper({ label: c.neighbors, lessText: c.less, moreText: c.more, onLess: () => act.setCondition({ k: mineOf(cur).k - 1 }) });
    const lower = h('section', { class: 'lower', 'aria-labelledby': lowId },
      h('h2', { class: 'h3', id: lowId, text: s.lower }),
      ht('p', { class: 'fine' }, s.lowerNote),
      h('div', { class: 'steppers' }, stepM.el, stepK.el));

    const nbId = nid('nb');
    const nbList = h('ul', { class: 'nb-list' });
    const nb = h('section', { class: 'neighbors', 'aria-labelledby': nbId }, h('h2', { class: 'h3', id: nbId, text: s.neighbors }), nbList);

    const edit=h('button',{type:'button',class:'data-v2',text:'처음 정한 조건 다시 설정',on:{click:act.start}});
    const el = h('div', { class: 'screen screen-shop' }, eyebrow, title, mineCount, qr, foldV2('가게 조건 바꾸기','shop-more',lower,edit),foldV2('이웃 가게 보기','shop-more',nb));
    const nbRows = new Map();
    let cur = null;
    let svgKey = '';
    function update(st, view) {
      cur = st;
      const mine = mineOf(st);
      const n = countOf(st, view, mine.id);
      const label = L().label(mine,A.finder.zoneName());
      setText(eyebrow, view.zone+' · '+s.eyebrow(label));
      put(title, s.title(n, mine.m));
      setText(big, n + '/' + mine.m);
      setAttr(mineCount, 'aria-label', s.count(n, mine.m));
      setAttr(mineCount, 'role', 'group');
      bulbs.set(Math.min(n, mine.m), mine.m);
      const room = roomOf(view);
      const hosting = room.mode === 'host' && !!room.svg;
      show(qr, hosting);
      if(hosting){picker.update(room);entries.update(room.entries);}
      show(edit,view.owner&&!hosting);
      if (hosting && svgKey !== room.svg) {
        svgKey = room.svg;
        qrImg.replaceChildren(svgNode(room.svg));
      }
      // 발표하는 노트북의 연결이 끊기면 여기서 바로 알 수 있게 한다
      put(qrLive, !hosting ? '' : room.status === 'lost' ? T().room.lost : room.status!=='open'?'연결 중…':s.qrCount(room.people||0, room.phones||0)+(st.shops.some(x=>x.crowd)?' · 예시 신청 포함':' · 현장 신청만'));
      stepM.set(c.pledgesValue(mine.m), mine.m > L().M_MIN, false);
      stepK.set(c.neighborsValue(mine.k), mine.k > L().K_MIN, false);
      const sm = shortMap(st, view);
      st.shops.filter((x) => !x.mine).forEach((x) => {
        let r = nbRows.get(x.id);
        if (!r) {
          const bar = meterBar();
          r = { name: h('span', { class: 'row-name' }), cond: h('span', { class: 'nb-cond' }), count: h('span', { class: 'row-count num' }), miss: h('span', { class: 'row-miss' }), bar };
          r.el = h('li', { class: 'nb' }, h('p', { class: 'nb-head' }, r.name, h('span', { class: 'nb-now' }, r.count, r.miss)), bar.el, r.cond);
          nbRows.set(x.id, r);
          nbList.appendChild(r.el);
        }
        const k = countOf(st, view, x.id);
        setText(r.name, L().label(x,A.finder.zoneName()));
        setText(r.count, T().guest.count(k, x.m));
        setText(r.miss, stateText(k, x.m, sm[x.id] || 0));
        flag(r.miss, 'is-short', k >= x.m && (sm[x.id] || 0) > 0);
        setText(r.cond, s.condition(x.k, x.m));
        r.bar.set(k, x.m);
      });
    }
    return {
      el, title, update, qrBig,
      bar(st, view) { return Object.assign({ status: meterBarOf(st, view) }, judgeBar(act, view)); }
    };
  }

  // QR 그림(svg 글)을 노드로 만든다
  function svgNode(text) {
    const tpl = document.createElement('template');
    tpl.innerHTML = text;
    return tpl.content;
  }

  // ---------- 저녁 8시 30분 영업 결과 ----------
  function roundItem(state, r, lit) {
    const J = judgeText();
    const li = h('li', { class: 'round' },
      h('p', { class: 'round-head' }, h('span', { class: 'round-n', text: J.round(r.n) }), h('span', { class: 'round-what', text: J.checking(r.on.length) })));
    if (r.failed.length) {
      li.appendChild(h('ul', { class: 'round-fails' }, r.failed.map((f) => h('li', { class: 'round-fail' },
        h('span', { class: 'round-shop', text: labelOf(state, f.id) }),
        h('span', { class: 'round-why', text: whyShort(f) })))));
    } else {
      li.appendChild(h('p', { class: 'round-ok' + (lit ? ' is-lit' : '') }, lit ? bulb() : null, h('span', { text: J.allOk(r.on.length) })));
    }
    return li;
  }
  // 화면 읽기에 들려줄 한 줄: 몇 차, 빠지는 가게와 까닭
  function roundSpeech(state, r) {
    const J = judgeText();
    const what = r.failed.length
      ? r.failed.map((f) => labelOf(state, f.id) + ' ' + whyShort(f)).join(', ')
      : J.allOk(r.on.length);
    return J.round(r.n) + '. ' + what + '.';
  }
  function roundsEnd(j) {
    const last = j.rounds[j.rounds.length - 1];
    return !last || last.failed.length ? h('li', { class: 'round round-none' }, h('p', { class: 'round-ok', text: judgeText().none })) : null;
  }

  function buildPlay(act) {
    const r = T().result;
    const { title } = head('', word('어느 가게가 열까요?','Who can stay open late?'));
    const list = h('ol', { class: 'rounds rounds-live' });
    const check = h('p',{class:'checking',role:'status',text:word('1차 확인 중 · 신청 인원을 세고 있어요','Round 1 · Counting guests…')});
    const el = h('div', { class: 'screen screen-play' }, title, check, list);
    let shown = 0;
    return {
      el, title,
      update(st, view) {
        const j = st.result || L().judge(st);
        const want = Math.min(j.rounds.length, view.play ? view.play.shown : j.rounds.length);
        show(check,!want);
        const said = [];
        while (shown < want) {
          list.appendChild(roundItem(st, j.rounds[shown], j.lit));
          said.push(roundSpeech(st, j.rounds[shown]));
          shown += 1;
          if (shown === j.rounds.length) {
            const end = roundsEnd(j);
            if (end) {
              list.appendChild(end);
              said.push(judgeText().none);
            }
          }
        }
        if (said.length) announce(said.join(' '));
      },
      bar() { return { skipping:true }; }
    };
  }

  // 현장 진행자와 손님에게 같은 결정의 서로 다른 조작만 노출한다.
  function exportControl(act) {
    const paper=h('button',{type:'button',class:'room-paper',text:'한 장 요약 저장'});
    const save=h('button',{type:'button',class:'room-export',text:'가게별 표 저장'});
    const result=h('span',{class:'room-file',role:'status'});
    const table=entryBreakdown(true);
    const el=h('div',{class:'room-export-box',hidden:true},paper,save,result,table.el);
    paper.addEventListener('click',()=>{
      try{
        downloadCounts(act.paper(),'골목점등_현장체험_요약.html','text/html');
        setText(result,'저장한 파일에서 가게별·경로별 합계를 한 장에 볼 수 있어요.');
      }catch{
        setText(result,'집계를 확인할 수 없어요. 화면에서 건수를 확인해 주세요.');
      }
    });
    save.addEventListener('click',()=>{
      try {
        downloadCounts(act.attendance(),'골목점등_현장체험_집계.csv');
        setText(result,'시연 가게 8곳의 합계만 저장해요.');
      }catch{
        setText(result,'파일을 저장할 수 없어요. 화면에서 건수를 확인해 주세요.');
      }
    });
    return {el,update(st,view){
      const host=!!st.result&&roomOf(view).mode==='host';
      show(el,host);
      if(host)table.update(roomOf(view).entries);
    }};
  }
  // 신청을 다시 받으면 도착 번호도 바뀐다. 확인 내역이 있으면 한 번 더 묻는다.
  function retryResult() {
    if (lastView?.room?.mode==='host' && lastView.room.door?.count) dom.askReset(true);
    else act.retry();
  }
  function buildDoor(act) {
    const heading=h('h2',{class:'door-head',id:nid('door')});
    const total=h('strong',{class:'door-total','aria-live':'polite'});
    const stamp=h('p',{class:'door-done',role:'status',tabindex:'-1'});
    const showCode=h('button',{type:'button',class:'door-show',text:word('도착 번호 보기','Show check-in code')});
    const code=h('strong',{class:'door-code num',tabindex:'-1',id:nid('code')});
    const slip=h('div',{class:'door-slip'},code,h('p',{text:word('진행자에게 이 번호를 보여 주세요.','Show this code to the host.')}));
    const input=h('input',{class:'door-input',type:'text',inputmode:'numeric',
      autocomplete:'off',enterkeyhint:'done','aria-label':'손님 도착 번호 6자리',placeholder:'숫자 6자리'});
    const submit=h('button',{type:'submit',class:'door-confirm',text:'확인'});
    const form=h('form',{class:'door-entry',autocomplete:'off'},input,submit);
    const status=h('span',{class:'door-message',id:nid('door-message'),role:'status'});
    const undo=h('button',{type:'button',class:'door-undo',text:'방금 확인 취소'});
    const bottom=h('div',{class:'door-bottom'},status,undo);
    const caption=h('p',{class:'door-caption'});
    const el=h('section',{class:'door',hidden:true,'aria-labelledby':heading.id},
      h('div',{class:'door-row'},heading,total),showCode,slip,stamp,form,bottom,caption);
    let info=null, current=null, name='', revealed=false;
    input.setAttribute('aria-describedby',status.id);
    showCode.setAttribute('aria-controls',code.id);
    showCode.addEventListener('click',()=>{
      if (!info || !info.code || info.done) return;
      revealed=true;
      show(slip,true);show(showCode,false);
      setText(code,info.code.slice(0,3)+' '+info.code.slice(3));
      code.focus();
    });
    const clearStatus=()=>{
      input.removeAttribute('aria-invalid');flag(bottom,'door-error',false);setText(status,'');
    };
    input.addEventListener('input',()=>{
      const value=A.door.codeDigits(input.value);
      if(value!==input.value)input.value=value;
      clearStatus();
    });
    form.addEventListener('submit',e=>{
      e.preventDefault();
      if(submit.disabled || !current) return;
      const answer=act.checkIn(A.door.codeDigits(input.value));
      const place=answer.shop && labelOf(current,answer.shop);
      const ok=answer.status==='ok';
      flag(bottom,'door-error',!ok);
      setAttr(input,'aria-invalid',ok?null:'true');
      setText(status,ok ? place+' 도착을 확인했어요.' :
        answer.status==='used' ? '이미 확인한 번호예요.' :
        answer.status==='invalid' ? '숫자 6자리를 입력해 주세요.' :
        answer.status==='closed' ? '연결 후 다시 시도해 주세요.' : '이번에 발급한 번호인지 확인해 주세요.');
      if(ok) input.value='';
      input.focus({preventScroll:true});
      if(!ok) input.select();
    });
    undo.addEventListener('click',()=>{
      if(undo.disabled || !info?.last || !current) return;
      const place=labelOf(current,info.last);
      const answer=act.undoCheckIn();
      clearStatus();
      setText(status,answer.status==='undo'?place+' 확인을 취소했어요.':'잠시 후 다시 시도해 주세요.');
      input.value='';
      input.focus({preventScroll:true});
    });
    function update(st,view) {
      current=st;
      const room=roomOf(view);
      const before=info;
      info=room.door||null;
      const isHost=room.mode==='host';
      const isGuest=room.mode==='guest';
      show(el,!!info);
      if(!info) return;
      flag(el,'door-guest',isGuest);
      const online=room.status==='open';
      show(form,isHost);show(bottom,isHost);show(total,isHost);
      show(undo,isHost && info.count>0);
      show(stamp,isGuest && info.done);
      input.disabled=submit.disabled=undo.disabled=!online;
      if(isHost){
        setText(heading,'도착 번호 확인');
        setText(total,info.count+' / '+info.total+'건');
        setText(caption,online ? '문을 연 가게의 현장 신청만 세요. 가상 결제와 별개예요.' :
          '다시 연결되면 번호를 확인할 수 있어요.');
        if(info.last) undo.setAttribute('aria-label',labelOf(st,info.last)+' 방금 확인 취소');
      }else{
        const newCode=info.code!==before?.code;
        if(newCode || info.done) {revealed=false;setText(code,'');}
        name=labelOf(st,info.shop);
        setText(heading,name+word(' · 현장 체험',' · Live demo'));
        setText(stamp,info.done?word('도착 확인 완료','Checked in'):'');
        if(EN())setText(caption,online ? (info.done?'Demo only. No real visit or payment is recorded.':'This is a demo. Ask the host to check your code.'):'Reconnecting to the host…');
        else setText(caption,online ? (info.done?'실제 방문이나 결제로 기록되지 않아요.':
          '가상 가게예요. 현장에서 진행자와 함께 해보세요.') : '진행자와의 연결을 확인하고 있어요.');
        if(info.done && before && !before.done && document.activeElement===code)stamp.focus({preventScroll:true});
      }
      show(slip,isGuest && !info.done && revealed);
      show(showCode,isGuest && !info.done && !revealed);
    }
    return {el,update};
  }

  function buildResult(act) {
    const door=buildDoor(act), files=exportControl(act);
    const r=T().result;
    const {eyebrow,title}=head(word('저녁 8시 30분 · 가상 결과','8:30 pm · Demo result'),'');
    const body=h('p',{class:'lead'});
    const names=h('p',{class:'open-names'});
    const areaText=h('p',{class:'result-scope',hidden:true});
    const otherNames=h('p',{class:'open-names'});
    const otherLabel=h('summary',{});
    const others=h('details',{class:'more-shops',hidden:true},otherLabel,otherNames);
    function listOpen(st,ids,personal){
      const here=[],away=[];
      for(const id of ids){
        const group=personal&&A.finder.beyond(id,true)?away:here;
        group.push(h('span',{text:labelOf(st,id)}));
      }
      names.replaceChildren(...here);
      otherNames.replaceChildren(...away);
      others.open=false;
      show(names,here.length>0);
      show(others,away.length>0);
      show(areaText,away.length>0);
      if(!away.length)return;
      put(areaText,word('반경 안 '+here.length+'곳 · 밖 '+away.length+'곳',here.length+' within your radius · '+away.length+' outside'));
      setText(otherLabel,word('반경 밖에서 함께 여는 '+away.length+'곳',away.length+(away.length===1?' shop':' shops')+' outside your radius'));
    }
    const impact=h('p',{class:'outcome-impact'}),neighbor=h('p',{class:'outcome-reason'});
    const status=roomStatus(act);
    const nTitle=h('p',{class:'notice-title'});
    const nBody=h('p',{class:'notice-body'});
    const notice=h('figure',{class:'notice'},h('div',{class:'notice-card'},
      h('p',{class:'notice-top'},bulb(),h('span',{class:'notice-name',text:word('알림 예시','Example alert')}),h('span',{class:'notice-time',text:word('오후 8:30','8:30 pm')})),
      nTitle,nBody));
    const visit=h('div',{class:'visit-demo'});
    const rounds=h('ol',{class:'rounds'});
    const scaleInfo=h('p',{class:'fine scale-info',text:word('참여한 가게는 같은 역에 속한 8곳이에요. 반경은 지도에 보이는 가게만 바꿔요.','We check all 8 shops in the same station group. Your radius only changes what you see on the map.')});
    const why=h('section',{class:'why-rounds'},scaleInfo,rounds,ht('p',{class:'fine'},word(r.rule,'Each shop needs enough guests and enough other shops staying open. We check again whenever a shop drops out.')));
    const offList=h('ul',{class:'off-list'});
    const off=h('section',{class:'off'},h('h2',{class:'h3',text:word(r.notOpen,'Regular hours')}),offList);
    const detail=foldV2(word('8곳을 어떻게 확인했나요?','How did we check all 8 shops?'),'why-v2',why,off);
    const report=h('button',{type:'button',class:'data-v2 owner-report',on:{click:act.report}},
      h('span',{text:'사장님 손익 보기'}),icon('chevron'));

    const centerLink=h('button',{class:'result-center',type:'button',hidden:true});
    const summary=h('h2',{class:'case-summary',id:nid()});
    const choices=h('div',{class:'case-switch',role:'group','aria-labelledby':summary.id});
    const explanation=h('p',{class:'case-explanation','aria-live':'polite','aria-atomic':'true'});
    const path=h('ol',{class:'case-path','aria-label':word('단계별로 남은 가게','Shops left at each step')});
    const countBasis=h('p',{class:'count-basis'});
    const cases=h('section',{class:'cases'},summary,countBasis,choices,explanation,path);
    const refund=h('p',{class:'result-refund',role:'status',hidden:true});
    const change=h('button',{class:'reselect-shop',type:'button',text:word('목록에서 다시 고르기','Return to the shop list'),on:{click:retryResult}});
    let alternative=null,chosenName='',otherName='';
    let restoreChoice=()=>{};
    const el=h('div',{class:'screen screen-result'},eyebrow,title,body,areaText,centerLink,impact,cases,door.el,visit,refund,names,others,neighbor,status.el,notice,detail,files.el,report);
    el.append(change);
    let key='', alt=false;

    function outcomes(st,view,pair,guestRoom){
      const first=pair?.current, second=pair?.other;
      alternative=null;
      if(second){
        chosenName=labelOf(st,first.choice);
        otherName=labelOf(st,second.choice);
        alternative=()=>{paint(true,true);dom.scroll.scrollTop=0;buttons[1].focus({preventScroll:true});};
      }
      show(cases,!!second);
      let buttons=[];
      if(second){
        put(summary,word('같은 '+first.total+'건, 가게만 바꾸면?',first.total+' guests. What if you switch?'));
        buttons=[first,second].map((item,i)=>{
          const text=labelOf(st,item.choice);
          const b=h('button',{type:'button',class:'case-option','data-id':item.choice,
            on:{click:()=>paint(!!i,true)}},
            h('span',{class:'case-who',text:i?word('다른 선택','What if'):word('내 신청','Your request')}),
            h('strong',{text}),h('span',{class:'case-number',text:item.open.length+word('곳',' stay open')}));
          if(i===0)restoreChoice=()=>{paint(false,true);dom.scroll.scrollTop=0;b.focus({preventScroll:true});};
          return b;
        });
        choices.replaceChildren(...buttons);
      }
      function paint(compare,manual){
        alt=compare;
        const item=compare?second:first;
        const base=st.result||L().judge(st);
        const j=compare?{...item,lit:item.open.length>0}:base;
        const spot=item?.choice||st.pledges[view.visitor];
        const outside=!!spot&&!view.owner&&!guestRoom&&A.finder.beyond(spot);
        show(centerLink,outside);
        if(outside){
          const place=labelOf(st,spot);
          const focusLabel=word('반경 밖 '+place+' 위치 보기','Show '+place+' outside this area');
          setText(centerLink,focusLabel);
          centerLink.onclick=()=>{
            const moved=A.finder.viewChoice(spot);
            listOpen(st,j.open,true);
            setText(centerLink,moved?word('원래 지도 위치로','Back to original area'):focusLabel);
            announce(moved?word(place+' 주변을 보고 있어요.','Centered on '+place+'.'):word('원래 위치로 돌아왔어요.','Original area restored.'));
          };
        }
        const total=Object.values(L().counts(st)).reduce((sum,n)=>sum+n,0);
        const direct=Object.keys(st.pledges).length;
        put(countBasis,word('예시 신청 '+(total-direct)+'건 + '+(direct===1?'내 신청 1건':'직접 신청 '+direct+'건'),
          (total-direct)+' sample + '+direct+' direct requests'));
        show(refund,!!spot&&!compare&&!view.owner);
        const count=id=>compare?item.counts[id]:L().count(st,id);
        flag(el,'is-comparing',compare);flag(el,'is-lit',j.lit);flag(notice,'is-lit',j.lit);
        put(eyebrow,view.zone+' · '+(compare?'다른 가게와 비교 중':'저녁 8시 30분 가상 결과'));
        put(title,j.lit?j.open.length+'곳이 함께 열어요':'오늘은 평소대로 닫아요');
        if(j.lit){
          const closes=spot&&!j.open.includes(spot);
          const plan=closes?T().topic(labelOf(st,spot))+' 평소대로 닫아요. 아래 가게는 밤 11시 30분까지 열어요.':
            compare?'이 경우 밤 11시 30분까지 열어요.':'오늘 밤 11시 30분까지 열어요.';
          put(body,(compare?'내 신청은 그대로예요. ':'')+plan);
        }else if(compare){
          put(body,'비교만 하고 있어요. 내 신청은 그대로예요.');
        }else{
          const near=L().closest(st);
          const items=near&&near.total>0?near.adds.map(a=>r.closestItem(labelOf(st,a.id),a.n)).join(', '):'';
          put(body,items?r.closest(items,near.open):r.closestFar);
        }
        if(EN()){
          put(eyebrow,A.language.station(view.zone)+' · '+(compare?'What if?':'8:30 pm demo result'));
          put(title,j.lit?j.open.length+' shops stay open late':'Regular hours tonight');
          const leftOut=spot&&!j.open.includes(spot);
          const plans=j.lit?(leftOut?labelOf(st,spot)+' closes as usual. The shops below stay open until 11:30 pm.':'Open until 11:30 pm.'):'Too few shops met both conditions.';
          put(body,plans+(compare?' Your request is unchanged.':''));
        }
        if(manual)A.finder.compare(compare?second:null);
        listOpen(st,j.open,!!spot&&!view.owner&&!guestRoom);
        if(second){
          buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(compare))));
          const best=first.open.length>second.open.length?first:second;
          const pivot=best.choice, name=labelOf(st,pivot);
          const shop=L().shopOf(st,pivot);
          const missing=shop.m-item.counts[pivot];
          // 마지막에 함께 빠진 가게의 이웃 조건이 같을 때만 그 실제 수를 보여 준다.
          const finalFails=item.rounds.at(-1)?.failed||[];
          const ref=finalFails[0];
          const commonEnd=!item.open.length&&ref?.reason==='shops'&&finalFails.every(f=>f.reason==='shops'&&f.need===ref.need&&f.have===ref.have);
          const words=missing>0?
            name+'에 '+missing+'명이 부족해요. '+(commonEnd?'각 가게에 이웃 '+ref.need+'곳이 필요한데 '+ref.have+'곳만 남아요.':'함께 열 이웃도 줄어들어요.'): 
            name+'에 '+item.counts[pivot]+'명이 모여 이웃과 함께 열 수 있어요.';
          const english=missing>0?name+' needs '+missing+' more '+(missing===1?'guest':'guests')+(commonEnd?'. Each remaining shop needs '+ref.need+' neighbors but has '+ref.have+'.':'. The others lose a neighbor too.'): name+' reaches '+item.counts[pivot]+' guests. Enough shops can now stay open together.';
          put(explanation,word(words,english));
          path.replaceChildren(...item.path.map((n,i)=>h('li',{},
            h('span',{text:word(i===0?'참여':i===1?'인원 충족':i>2?'다시 확인':'이웃 확인',['Start','Guests','Neighbors'][i]||'Recheck')}),h('strong',{text:n+word('곳','')}))));
        }
        put(impact,pair?.delta&&!compare?'내 신청 한 건으로 '+pair.without.open.length+'곳 → '+j.open.length+'곳 연장':
          '신청 '+total+'건 · 예시 '+(total-direct)+'건과 직접 한 신청 '+direct+'건');
        if(EN())put(impact,pair?.delta&&!compare?'With your choice, '+pair.without.open.length+' → '+j.open.length+' stay open late':total+' plans · '+(total-direct)+' examples + '+direct+' from guests');
        show(impact,!second);
        const gap=st.shops.find(x=>!j.open.includes(x.id)&&j.off[x.id]&&count(x.id)>=x.m);
        put(neighbor,gap?labelOf(st,gap.id)+'에 '+count(gap.id)+'명이 신청했어요. '+L().longReason(j.off[gap.id])+'.':'');
        if(EN()&&gap)put(neighbor,labelOf(st,gap.id)+' has enough guests, but needs more shops nearby to stay open.');
        show(neighbor,!!gap&&j.lit);
        show(visit,!compare&&(roomOf(view).mode==='solo'&&!!spot&&j.open.includes(spot)||!j.lit));
        show(notice,!compare);show(report,!guestRoom&&!compare&&!EN());
        show(change,!!second&&!compare);
        rounds.replaceChildren(...j.rounds.map(x=>roundItem(st,x,j.lit)));
        const end=roundsEnd(j);
        if(end)rounds.appendChild(end);
        const closed=st.shops.filter(x=>!j.open.includes(x.id));
        show(off,closed.length>0);
        offList.replaceChildren(...closed.map(x=>h('li',{class:'off-row'},
          h('span',{class:'row-name',text:labelOf(st,x.id)}),
          ht('span',{class:'off-why'},EN()?A.language.short(j.off[x.id])||'Too few shops':j.off[x.id]?L().longReason(j.off[x.id]):'함께 열 가게가 부족해요'))));
        if(manual){
          updateBar(st,view);
          announce(EN()?labelOf(st,spot)+', '+j.open.length+' open late. Your request is unchanged.':labelOf(st,spot)+'에 신청한 경우, '+j.open.length+'곳 연장. 내 신청은 그대로예요.');
        }
      }
      paint(false,false);
    }
    return {el,title,
      update(st,view){
        status.set(view);
        door.update(st,view);files.update(st,view);
        const j=st.result||L().judge(st);
        const spot=st.pledges[view.visitor];
        const mayVisit=!!spot&&j.open.includes(spot);
        const amount=spot?A.economics.deposit(L().shopOf(st,spot),st.my):null;
        const checked=!!view.room.door?.done||A.pilot.stamped(j);
        const outcome=()=>setText(refund,amount?A.depositView.status(amount,
          !mayVisit?'closed':view.room.door?.done||A.pilot.stamped(j)?'arrived':'open'):'');
        const k=JSON.stringify([view.zone,j,st.role,spot,view.room.mode,L().counts(st),checked]);
        outcome();
        if(k===key)return;
        key=k;
        const pair=spot&&!view.owner&&view.room.mode==='solo'&&st.role==='guest'?A.impact.trace(st,view.visitor):null;
        const nt=L().notice(st,st.role,view.visitor,view.zone);
        put(nTitle,nt.title.replace('23시 30분','밤 11시 30분'));
        put(nBody,nt.body.replace('22시 이후','밤 10시 이후'));
        if(EN()){
          put(nTitle,spot?labelOf(st,spot):A.language.station(view.zone));
          put(nBody,(spot?mayVisit:j.lit)?'Open until 11:30 pm. Demo only.':'Regular closing time tonight. Demo only.');
        }
        if((mayVisit&&view.room.mode==='solo')||!j.lit)A.pilot.visit(visit,spot?labelOf(st,spot):'',view.zone,mayVisit,j,spot,outcome);
        outcomes(st,view,pair,inGuestRoom(view));
      },
      compareChoice(){if(alternative)alternative();},
      bar(st,view){
        if(inGuestRoom(view))return {wait:guestRoomText().waitReport};
        if(alt)return {main:{text:word(chosenName+' 결과로 돌아가기','Back to my result'),run:restoreChoice,restorePreview:true}};
        if(alternative)return {side:EN()?null:{text:'사장님 손익',run:act.report},main:{text:word(otherName+' 비교하기','Compare both choices'),run:alternative}};
        if(EN())return {main:{text:'Try another shop',run:retryResult}};
        return {side:{text:'사장님 손익',run:act.report},main:{text:st.role==='shop'?'신청 다시 받기':'신청 바꿔 보기',run:retryResult}};
      }
    };
  }

  function buildReport(act) {
    const door=buildDoor(act), files=exportControl(act);
    const host = h('div', { class: 'report-host' });
    const status = roomStatus(act);
    const fallbackTitle = h('h1', { class: 'title', tabindex: '-1', text: T().report.title });
    const el = h('div', { class: 'screen screen-report' }, status.el, door.el, files.el, host);
    function unavailable(st, guestRoom) {
      // 기록 파일이 없을 때에도 체험한 밤의 결과와 성수 기록을 구분한다.
      const content = [fallbackTitle];
      if (st.result) {
        const n = L().night(st,A.finder.zoneName());
        content.push(h('p', { class: 'need', text: '가상 골목 · 점등 ' + n.openCount + '곳 · 신청 ' + n.pledgesTotal + '건' }));
        if (!guestRoom && n.mine.open && n.mine.profit !== null) {
          const m = n.mine;
          content.push(h('p', { class: 'sub', text: m.label + ' · 결제 ' + m.payments + '건 · 매출 ' + T().won(m.sales) }),
            h('p', { class: 'fine', text: '인건비까지 빼면 ' + T().won(Math.abs(m.profit)) +
              (m.profit < 0 ? ' 부족해요.' : ' 남아요.') + ' 전기·난방비는 따로 계산해요.' }));
        }
      }
      content.push(h('p', { class: 'calc-empty form-warning', role: 'alert', text: '성수 기록을 불러오지 못했어요. 연결을 확인하고 다시 시도해 주세요.' }),
        h('button', { type: 'button', class: 'btn btn-soft', on: { click: () => window.location.reload() } }, '다시 불러오기'));
      host.replaceChildren(...content);
    }
    let last = null;
    let lastRoom = null;
    let drawn = false;
    const api = {
      el, title: fallbackTitle,
      update(st, view) {
        status.set(view);
        door.update(st,view);files.update(st,view);
        const guestRoom = inGuestRoom(view);
        if (st === last && guestRoom === lastRoom) return;
        last = st;
        lastRoom = guestRoom;
        drawn = false;
        if(EN()&&guestRoom){
          const name=labelOf(st,st.pledges[view.visitor]);
          put(fallbackTitle,'Thanks for joining!');
          host.replaceChildren(fallbackTitle,h('p',{class:'lead',text:(name?'You chose '+name+'. ':'')+'This was a demo. No booking or payment was made.'}));
          return;
        }
        if (A.nights && Array.isArray(A.nights.nights) && A.nights.nights.length &&
            A.report && typeof A.report.render === 'function') {
          try {
            // 실제 밤만 보러 왔으면 마지막 단추 대신 아래 버튼 줄의 '직접 켜 보기'가 다음 길이다
            const again = guestRoom ? act.alone : st.result ? () => dom.restart.click() : null;
            const o = { state: st, zone:view.zone, owner: !guestRoom, onPayments: act.payments, onRetry: guestRoom ? null : retryResult, onAgain: again, onSources: act.sources };
            if (guestRoom) o.againText = T().room.alone;
            A.report.render(host, o);
            drawn = !!host.firstChild;
          } catch (e) { drawn = false; }
        }
        if (!drawn) unavailable(st, guestRoom);
        const t = host.querySelector('h1') || host.querySelector('h2');
        if (t) {
          if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
          api.title = t;
        }
      },
      bar(st, view) {
        if (drawn) return st.result || inGuestRoom(view) ? {} : { main: { text: '지도로 돌아가기', run: act.returnFromRecords } };
        return inGuestRoom(view) ? { main: { text: guestRoomText().alone, run: act.alone } } : { main: { text: T().report.again, run: act.again } };
      },
      destroy() { if (drawn && A.report && typeof A.report.destroy === 'function') { try { A.report.destroy(host); } catch (e) { drawn = false; } } }
    };
    return api;
  }

  // ---------- 바깥 틀 ----------
  let act = null;
  let dom = null;
  let screen = null;
  let screenKey = '';
  let mainRun = null;
  let sideRun = null;
  let lastState = null;
  let lastView = null;

  function screenKeyOf(state, view) {
    if (state.phase==='intro') return 'browse';
    if (state.phase==='pledge' && inGuestRoom(view) && roomWaiting(roomOf(view))) return 'waiting';
    if (state.phase==='pledge') return state.role==='guest'?'browse':'pledge-shop';
    if (state.phase==='result') return view.play?'play':'result';
    return state.phase;
  }
  const builders = {
    browse:buildFinder, waiting:buildWaiting, condition:buildCondition, 'pledge-shop':buildShop,
    play:buildPlay, result:buildResult, report:buildReport
  };

  // 아래쪽에서 연 설명도 제목과 첫 선택지가 같이 보이도록 필요한 만큼만 이동한다.
  // 사용자가 연 항목에만 적용한다. 화면 복원이나 실시간 건수 변경이 읽는 위치를 빼앗지 않는다.
  function revealDetails(event) {
    const summary = event.target.closest?.('summary');
    const item = summary?.parentElement;
    const scroller = event.currentTarget;
    if (item?.tagName !== 'DETAILS' || item.open) return;
    requestAnimationFrame(() => {
      if (event.defaultPrevented || !item.open || !item.isConnected || !scroller.contains(item)) return;
      const area = scroller.getBoundingClientRect();
      const panel = item.getBoundingClientRect();
      const bar = dom.bar.getBoundingClientRect();
      const top = Math.max(0, area.top) + 10;
      const bottom = Math.min(window.innerHeight, area.bottom, bar.height ? bar.top : Infinity) - 10;
      if (!panel.height || bottom <= top) return;
      if (panel.top >= top && panel.bottom <= bottom) return;
      const shift = Math.min(panel.top - top, Math.max(0, panel.bottom - bottom));
      if (Math.abs(shift) < 1) return;
      if (getComputedStyle(scroller).overflowY === 'visible') window.scrollBy(0, shift);
      else scroller.scrollTop += shift;
    });
  }

  function init(root, actions) {
    act = actions;
    const H = T().header;
    // 머리줄
    const mark = h('span', { class: 'mark', 'aria-hidden': 'true' }, [0, 1, 2, 3, 4].map(() => bulb()));
    // 가게에서 손님으로 넘어가면 흰 바탕이 옆 칸으로 미끄러져 바뀐 것이 보인다
    const role = radios({ kind: 'seg seg-night seg-even', label: H.roleLabel, options: [{ value: 'shop', text: H.shop }, { value: 'guest', text: H.guest }], onChange: (v) => act.role(v) });
    // 좁은 화면에서는 글을 숨기고 아이콘만 보인다. 이름은 aria-label이 지킨다
    let retryOnly=false;
    const keep = h('button',{type:'button',class:'btn btn-main keep-v2',text:'계속 체험하기',autofocus:true,on:{click:()=>confirmReset.close()}});
    const question=h('h2',{id:'reset-head'});
    const warning=h('p',{id:'reset-body'});
    const approve=h('button',{type:'button',class:'btn btn-soft',on:{click:()=>{
      confirmReset.close();
      if(retryOnly)act.retry();else act.restart();
    }}});
    const confirmReset = h('dialog',{class:'reset-dialog','aria-labelledby':'reset-head','aria-describedby':'reset-body'},
      question,warning,h('div',{class:'reset-actions'},approve,keep));
    function askReset(retry) {
      retryOnly=!!retry;
      setText(question,retry?'신청을 다시 받을까요?':'처음부터 다시 해볼까요?');
      setText(warning,retry?'받은 신청은 유지돼요. 도착 번호와 확인 기록은 사라져요.':
        roomOf(lastView).mode==='host'?'현장 신청과 도착 확인이 모두 사라져요. 참여 중인 손님은 대기 화면으로 돌아가요.':'지금 정한 조건과 예시 신청이 사라져요.');
      setText(approve,retry?'다시 받기':'처음부터');
      setText(keep,retry?'지금 결과 유지':'계속 체험하기');
      if(EN()){
        setText(question,'Start over?');
        setText(warning,'This clears your choice and the demo settings.');
        setText(approve,'Start over');setText(keep,'Keep exploring');
      }
      if(typeof confirmReset.showModal === 'function')confirmReset.showModal();
      else if(window.confirm(warning.textContent)) {
        if(retry)act.retry();else act.restart();
      }
    }
    const restart = h('button', { type: 'button', class: 'top-btn restart-v2', 'aria-label': H.restart, on: { click: () => {
      if(lastState.phase==='report'&&!lastState.result){act.returnFromRecords();return;}
      askReset(false);
    } } }, icon('restart'), h('span', { class: 'top-btn-text', 'aria-hidden': 'true', text: H.restart }));
    const sources = h('button', { type: 'button', class: 'top-btn', 'aria-label': H.sources, on: { click: () => act.sources() } }, icon('doc'), h('span', { class: 'top-btn-text', 'aria-hidden': 'true', text: H.sources }));
    const ownerStart = h('button',{type:'button',class:'easy-start easy-owner',text:'사장님',on:{click:()=>A.finder.forZone(act.startOwner)}});
    const more = h('button',{type:'button',class:'easy-start role-switch',text:'사장님 보기',on:{click:act.ownerView}});
    const hostSteps=h('details',{class:'host-steps'},
      h('summary',{text:'진행자가 PC에서 방 여는 법'}),
      h('ol',{},
        h('li',{},'PC와 휴대폰을 같은 와이파이에 연결해요.'),
        h('li',{},'Node.js 18 이상이 있는 Windows PC에서 코드공유.zip을 풀고 ',h('strong',{text:'현장QR_시작.cmd'}),'를 열어요.'),
        h('li',{},'새로 열린 화면에서 ‘현장 QR’을 눌러 코드를 보여 주세요.')));
    const roomHelp=h('dialog',{class:'reset-dialog easy-help','aria-labelledby':'qr-help-title'},
      h('div',{class:'help-heading'},
        h('h2',{id:'qr-help-title',text:'현장 QR로 함께하기',tabindex:-1,autofocus:true}),
        h('button',{class:'help-x',type:'button','aria-label':'닫기',on:{click:()=>roomHelp.close()}},
          sv('svg',{viewBox:'0 0 24 24',width:21,height:21,fill:'none',stroke:'currentColor','stroke-width':1.9,'stroke-linecap':'round','aria-hidden':true},
          sv('path',{d:'M6 6l12 12M6 18 18 6'})))),
      h('p',{},'진행자 화면의 QR을 휴대폰 카메라로 찍어요. 같은 방에 있는 사람들의 신청이 함께 모여요.'),
      hostSteps,
      h('p',{class:'solo-caption',text:'이 창은 개인 체험용이에요. 한 명이 더 신청하면 어떻게 될까요?'}),
      h('button',{type:'button',class:'btn btn-main local-demo',text:'성수역 예시 결과 보기',on:{click:()=>{roomHelp.close();act.localDemo();}}}));
    roomHelp.addEventListener('close',()=>{hostSteps.open=false;roomHelp.scrollTop=0;});
    const language=h('button',{type:'button',class:'guest-language',on:{click:()=>{
      A.language.choose(!EN());A.finder.compare(null);
      // 번역으로 버튼 이름만 바뀌면 다음 포인터 입력도 바로 받는다.
      guards.delete(dom.mainBtn);guards.delete(dom.sideBtn);
      update(lastState,lastView);
    }}});
    const liveStart = h('button',{type:'button',class:'easy-start easy-live','aria-label':'현장 QR',on:{click:()=>{
      A.finder.forZone(zone=>{
        if(!act.live(zone)){roomHelp.showModal();return;}
        openBoard(screen.qrBig);
      });
    }}},sv('svg',{viewBox:'0 0 20 20',width:17,height:17,fill:'none',stroke:'currentColor','stroke-width':1.8,'aria-hidden':true},
      sv('path',{d:'M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 11v4h3v3m-4 0h1m3-6h3v4m0 1v2'})),h('span',{class:'live-label'},h('span',{class:'live-word',text:'현장 '}),'QR'));
    const header = h('header', { class: 'top' },
      h('p', { class: 'brand' }, sv('svg',{viewBox:'0 0 32 32',width:30,height:30,class:'brand-icon','aria-hidden':'true'},
        sv('rect',{x:1,y:1,width:30,height:30,rx:9,fill:'#10293F'}),
        sv('path',{d:'M7.5 17.5V25h17v-7.5M12 25v-5h4v5',stroke:'#EDF6FD','stroke-width':1.8,fill:'none','stroke-linejoin':'round','stroke-linecap':'round'}),
        sv('path',{d:'M8.5 8.5h15l3 6c0 3.4-5.25 3.4-5.25 0 0 3.4-5.25 3.4-5.25 0 0 3.4-5.25 3.4-5.25 0 0 3.4-5.25 3.4-5.25 0Z',fill:'#FFCA5F'}),
        sv('path',{d:'M18.9 19.6h3v2.8h-3z',fill:'#FFCA5F'}),
        sv('path',{d:'M24 3.2q.3 2.6 2.8 2.8-2.4.3-2.8 2.8-.3-2.5-2.8-2.8 2.5-.2 2.8-2.8Z',fill:'#fff'})), mark, h('span', { class: 'brand-name', text: A.brand ? A.brand.name : '' })),
      h('div', { class: 'top-tools' }, ownerStart, liveStart, language, more, role.el, restart, sources));

    // 그림 자리와 그 위의 알약 하나. 그림은 알약 아래부터 가게를 그린다(setInset)
    const sceneHost = h('div', { class: 'scene-host' });
    // 영역 안에 현재 시점과 가상 상태를 표시한다.
    const capTag = tag(T().tag.virtual, 'night');
    const capText = h('span', { class: 'caption-text num' });
    const capDiv = h('span', { class: 'caption-div', 'aria-hidden': 'true' });
    const capNote = h('span', { class: 'caption-note' });
    const caption = h('p', { class: 'pill caption' }, capTag, capText, capDiv, capNote);
    const overlay = h('div', { class: 'stage-over' }, caption);
    const card = buildCard();
    // 알약을 그림보다 먼저 두어 Tab이 왼쪽 위의 알약부터 들른다 (겹침 순서는 css z-index가 정한다)
    const stage = h('section', { class: 'stage' }, overlay, sceneHost, card.el);

    // 패널
    const stops = T().timeline.map((t) => {
      const b = h('button', { type: 'button', class: 'stop', on: { click: () => act.phase(t.id) } },
        h('span', { class: 'stop-time', text: t.time }), h('span', { class: 'stop-name', text: t.name }));
      return { id: t.id, el: b };
    });
    const timeline = h('nav', { class: 'timeline','aria-label':'체험 순서' }, h('ol', { class: 'stops' }, stops.map((s) => h('li', {}, s.el))));
    const scroll = h('div', { class: 'panel-scroll', tabindex:'0', role:'region', 'aria-label':'체험 내용' });
    scroll.addEventListener('click', revealDetails);
    const statusText = h('p', { class: 'status-text', 'aria-live': 'polite' });
    const statusDot = h('span', { class: 'status-dot', 'aria-hidden': 'true' });
    const ghosts = h('div', { class: 'status-ghosts', 'aria-hidden': 'true' });
    const status = h('div', { class: 'status' }, statusDot, h('div', { class: 'status-lines' }, statusText, ghosts));
    const mainBtn = h('button', { type: 'button', class: 'btn btn-main' });
    // 누를 때와 클릭 시의 화면이 다르면 다음 화면의 행동으로 넘기지 않는다.
    let pressed = '';
    mainBtn.addEventListener('pointerdown',()=>{pressed=screenKey+mainBtn.textContent;});
    mainBtn.addEventListener('click', (e) => {
      if (e.detail && pressed!==screenKey+mainBtn.textContent) return;
      // 비교를 닫는 동작은 신청을 바꾸지 않는다. 위치가 다른 두 버튼을 빠르게 누를 수 있다.
      if (screenKey==='result' && dom.restorePreview && mainRun) { mainRun(); return; }
      if (screenKey==='result' && e.detail && (e.detail>1 || now()-dom.resultAt<550)) return;
      if (mainRun && !blocked(mainBtn, e)) mainRun();
    });
    const sideBtn = h('button', { type: 'button', class: 'btn btn-soft btn-side' });
    sideBtn.addEventListener('click', (e) => { if (sideRun && !blocked(sideBtn, e)) sideRun(); });
    const wait = h('p', { class: 'wait', role: 'status' });
    const hint=h('p',{class:'easy-hint',tabindex:'-1'});
    const skipBtn=h('button',{type:'button',class:'btn play-skip',text:T().judge.skip,on:{click:()=>{if(lastView.play)act.skip();}}});
    const bar = h('div', { class: 'bar' }, status, hint, h('div', { class: 'bar-row' }, sideBtn, mainBtn, skipBtn, wait));
    const board = buildBoard();
    const panel = h('main', { class: 'panel', id:'task',tabindex:'-1' }, timeline, scroll, board.el, bar);

    const announcer = h('p', { class: 'sr-only', 'aria-live': 'polite' });
    const sheet = buildSheet();
    const jump=h('a',{class:'jump-v2',href:'#task',text:'체험으로 건너뛰기',on:{click:e=>{e.preventDefault();panel.focus({preventScroll:true});}}});
    root.replaceChildren(jump, header, stage, panel, announcer, sheet.el,confirmReset,roomHelp);

    dom = { root, header, mark, askReset, language, jump, ownerStart, liveStart, more, hint, skipBtn, role, restart, sources, stage, sceneHost, caption, capTag, capText, capDiv, capNote, overlay, card, board, timeline, stops, scroll, status, statusText, statusDot, ghosts, mainBtn, sideBtn, wait, bar, panel, announcer, sheet, ghostKey: '' };

    A.finder.init(root,stage,act);
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (card.isOpen()) { e.preventDefault(); act.closeCard(true); }
      else if (board.isOpen()) { e.preventDefault(); board.close(true); }
    });
    // 카드 밖을 누르면 닫는다. 아래쪽 판(휴대폰)일 때는 그 누름이 다른 일을 하지 않는다
    let swallow = false;
    document.addEventListener('pointerdown', (e) => {
      swallow = false;
      if (card.isOpen() && !card.el.contains(e.target)) {
        swallow = card.isSheet();
        act.closeCard(false);
      }
    }, true);
    document.addEventListener('click', (e) => {
      if (!swallow) return;
      swallow = false;
      if (card.el.contains(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
    }, true);
    return { sceneHost, stage, overlay };
  }

  // 그림 위 알약의 아래 끝(그림 위쪽에서 잰 px)과 여유 8px. 그림은 이만큼 위를 비우고 가게를 그린다
  // 그림이 보이지 않거나 알약이 그림 밖에 있으면 0
  function inset() {
    if (!dom) return 0;
    try {
      const box = dom.sceneHost.getBoundingClientRect();
      if (!box.height || !box.width) return 0;
      let bottom = 0;
      Array.from(dom.overlay.children).forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.bottom > box.top) bottom = Math.max(bottom, r.bottom - box.top);
      });
      return bottom > 0 ? Math.ceil(bottom + 8) : 0;
    } catch (e) { return 0; }
  }

  // 아래 버튼 줄: 한 줄 상태, 큰 단추(처음 화면에는 옆에 둘째 단추) 또는 기다림 글
  function updateBar(state, view) {
    const d = dom;
    const b = screen.bar(state, view) || {};
    show(d.skipBtn, !!b.skipping);
    show(d.hint, !!b.hint);
    setText(d.hint,b.hint||'');
    show(d.bar, !!(b.main || b.wait || b.status || b.skipping));
    show(d.status, !!b.status);
    if (b.status) {
      put(d.statusText, b.status.text);
      flag(d.status, 'is-on', !!b.status.on);
      const gk = (b.status.variants || []).join('|');
      if (gk !== d.ghostKey) {
        d.ghostKey = gk;
        d.ghosts.replaceChildren(...(b.status.variants || []).map((v) => ht('span', {}, v)));
      }
    }
    show(d.sideBtn, !!b.side);
    if (b.side) {
      setText(d.sideBtn, b.side.text);
      sideRun = b.side.run;
      arm(d.sideBtn, b.side.text);
    } else { sideRun=null; guards.delete(d.sideBtn); }
    d.restorePreview=!!b.main?.restorePreview;
    show(d.mainBtn, !!b.main);
    if (b.main) {
      setText(d.mainBtn, b.main.text);
      d.mainBtn.disabled = !!b.main.disabled;
      mainRun = b.main.run;
      arm(d.mainBtn, b.main.text);
    } else { mainRun=null; guards.delete(d.mainBtn); }
    show(d.wait, !!b.wait);
    put(d.wait, b.wait || '');
    flag(d.wait, 'is-alert', !!b.alert);
  }

  function update(state, view) {
    if (!dom) return false;
    lastState = state;
    lastView = view;
    const d = dom;
    const guestRoom = inGuestRoom(view);
    const key=screenKeyOf(state,view), previousLanguage=EN();
    const visitor=A.language.sync(key,view);
    document.documentElement.lang=visitor?'en':'ko';
    setText(d.language,word('EN','한국어'));
    d.language.lang=visitor?'ko':'en';
    setAttr(d.language,'aria-label',word('EN · English for guests','한국어 보기'));
    show(d.language,A.language.switchable);
    setText(d.header.querySelector('.brand-name'),word(A.brand?.name||'', 'Alley Lights'));
    setAttr(d.scroll,'aria-label',word('체험 내용','Demo'));
    setText(d.jump,word('체험으로 건너뛰기','Skip to shops and results'));
    setAttr(d.restart,'aria-label',word(T().header.restart,'Start over'));
    setText(d.restart.querySelector('.top-btn-text'),word(T().header.restart,'Start over'));
    setText(d.skipBtn,word(T().judge.skip,'Skip to result'));
    d.root.setAttribute('data-phase', state.phase);
    d.root.setAttribute('data-role', state.phase==='report' && !guestRoom ? 'shop' : state.role);
    setAttr(d.root, 'data-room', guestRoom ? 'guest' : null);

    // 머리줄. 방에 들어온 휴대폰에는 역할 바꾸기와 처음부터가 없다
    d.role.set(state.role);
    const incomplete = state.phase === 'condition' && !L().canAdvance(state);
    d.role.el.querySelectorAll('button').forEach((b, i) => { b.disabled = incomplete && i === 1; });
    const home = !guestRoom && state.phase==='intro';
    show(d.ownerStart, home&&!visitor);
    show(d.liveStart, home&&!visitor);
    show(d.sources,false);
    setText(d.more,state.role==='shop'?'손님 보기':'사장님 보기');
    show(d.more,view.owner && !guestRoom && state.phase==='pledge');
    show(d.role.el, false);
    show(d.restart, !guestRoom && state.phase!=='intro' && !(state.phase==='report' && !state.result));
    const j = state.result;
    let lit = 0;
    if (state.phase === 'intro') lit = view.introMode === 'promise' ? 5 : 0;
    else if ((state.phase === 'result' && !view.play) || state.phase === 'report') lit = j && j.lit ? Math.min(5, j.open.length) : 0;
    Array.from(d.mark.children).forEach((b, i) => flag(b, 'is-lit', i < lit));

    // 그림 위의 알약. 그림은 언제나 22시 이후의 골목이다.
    // 처음 화면: 평소 밤 | 신청이 모인 밤. 결정 전과 결정 장면: 가상, 시각 | 22시 이후 예상.
    // 결정 뒤: 가상, 시각 | 22시 이후 골목. 보고서: 가상 22시 이후 골목. 실제 밤만 보는 보고서: 22시 이후 골목.
    // 방의 휴대폰이 기다리는 동안에는 시각도 예상도 없다: 가상 22시 이후 골목
    const intro = state.phase === 'intro';
    const report = state.phase === 'report';
    const realOnly = report && !state.result;
    const decided = report || (state.phase === 'result' && !view.play);
    
    setAttr(d.stage,'aria-hidden',report?'true':null);
    show(d.caption, !intro&&!realOnly);
    show(d.capTag, !intro && !realOnly);
    const still = state.phase === 'pledge' && roomWaiting(roomOf(view));
    show(d.capText, !intro && !report && !still);
    show(d.capDiv, !intro && !report && !still);
    setText(d.capText, report ? '' : view.clock || '');
    setText(d.capNote, intro?'조건을 채운 가게가 늦게까지 열어요':decided || still ? T().intro.caption : state.phase==='condition'?'가게가 조건을 정할 시간':'가게를 눌러 보세요');

    // 시간표. 처음 화면과, 처음 화면에서 바로 온 '성수의 실제 밤'에는 아직 하룻밤의 단계가 없다
    show(d.timeline, false);
    const order = T().timeline.map((t) => t.id);
    const at = order.indexOf(state.phase);
    d.stops.forEach((s, i) => {
      s.el.disabled = i === at || (i > at && !(at === 0 && i === 1 && !incomplete)) || !!view.play;
      setAttr(s.el,'aria-label',T().timeline[i].time+' '+T().timeline[i].name+(i < at ? ' 단계로 돌아가기' : ''));
      setAttr(s.el, 'aria-current', i === at ? 'step' : null);
      flag(s.el, 'is-past', i < at);
      flag(s.el, 'is-now', i === at);
    });

    // 화면
    A.finder.prepare(state,view,key);
    let fresh = false;
    if (key !== screenKey || previousLanguage!==visitor) {
      if (screen && screen.destroy) screen.destroy();
      screenKey = key;
      if(key==='result')d.resultAt=now();
      screen = builders[key](act, state, view);
      d.scroll.replaceChildren(screen.el);
      d.scroll.scrollTop = 0;
      // 아주 작은 창에서는 문서가 스크롤한다. 새 화면은 맨 위에서 연다
      if (window.scrollY > 0) window.scrollTo(0, 0);
      fresh = true;
    }
    screen.update(state, view);
    updateBar(state, view);
    if(key!=='browse')A.finder.refresh();

    // 큰 QR 판은 가게의 17시 화면에서 방을 열고 있을 때만
    const room = roomOf(view);
    if (d.board.isOpen() && !(key === 'pledge-shop' && room.mode === 'host' && room.svg)) d.board.close(false);
    d.board.update(state, view);

    d.card.update(state, view);
    return fresh;
  }

  // 손님이 모이는 동안 수만 고친다. 포커스, 스크롤, 머리줄, 시간표, 시계는 건드리지 않는다
  function tick(state, view) {
    if (!dom || !screen || !state) return;
    lastState = state;
    lastView = view;
    if (screenKeyOf(state, view) !== screenKey) return;
    screen.update(state, view);
    updateBar(state, view);
    dom.board.update(state, view);
    dom.card.update(state, view);
  }

  // 화면이 바뀐 뒤 새 제목으로 포커스를 옮긴다
  function focusTitle() {
    if (!screen || !screen.title) return;
    const t = screen.title;
    if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
    t.focus({ preventScroll: true });
  }

  function announce(t) {
    if (!dom) return;
    dom.announcer.textContent = '';
    window.setTimeout(() => { dom.announcer.textContent = t; }, 60);
  }

  // 역할만 바뀌면 포커스는 두고 새 제목을 읽어 준다
  function announceTitle() {
    if (screen && screen.title) announce(screen.title.textContent);
  }

  function setClock(t) { if (dom) setText(dom.capText, t); }

  // 보고서 안의 '실제 기록' 부분으로 내려간다
  function scrollToReal() {
    if (!dom) return;
    if (lastState?.phase==='report'&&!lastState.result) { focusTitle();return; }
    const want = T().report.realTitle;
    const hit = Array.from(dom.scroll.querySelectorAll('h1, h2, h3')).find((e) => e.textContent.indexOf(want) >= 0);
    if (!hit) return;
    const box = dom.scroll.getBoundingClientRect();
    const dy = hit.getBoundingClientRect().top - box.top - 16;
    // 가상 부분이 없어 실제 기록이 이미 첫 화면 위쪽에 있으면 굴리지 않는다. 보고서 제목이 가려지지 않게 한다
    if (dy > box.height / 3) dom.scroll.scrollTop += dy;
    if (!hit.hasAttribute('tabindex')) hit.setAttribute('tabindex', '-1');
    hit.focus({ preventScroll: true });
  }

  // ---------- 큰 QR 판 ----------
  // 발표 때 방 전체가 보는 판. 넓은 화면에서는 패널 칸이 밤색 판이 되고, 휴대폰에서는 아래 버튼 줄 위를 다 덮는다
  function openBoard(back) {
    if (!dom || !lastView) return;
    const room = roomOf(lastView);
    if (!(screenKey === 'pledge-shop' && room.mode === 'host' && room.svg)) return;
    dom.board.open(back);
  }
  function buildBoard() {
    const s = T().shop;
    const titleId = nid('board');
    const title = h('h2', { class: 'board-title', id: titleId, tabindex: '-1', text: s.qrBigTitle });
    const close = h('button', { type: 'button', class: 'btn-text board-close' }, T().header.close);
    const img = h('div', { class: 'board-card' });
    const count = h('p', { class: 'board-count num',role:'status' });
    const caption=h('p',{class:'board-caption'});
    const body = h('p', { class: 'board-body', role: 'status' });
    const fallback=h('button',{type:'button',class:'board-demo',hidden:true,text:'연결 종료 · 혼자 체험',
      on:{click:()=>{api.close(false);act.localDemo();}}});
    const samples=h('button',{class:'room-samples',type:'button',on:{click:()=>act.samples(!lastState.shops.some(x=>x.crowd))}});
    const options=h('div',{class:'board-options'},samples,fallback);
    let timer=0;
    const el = h('section', { class: 'board', 'aria-labelledby': titleId, hidden: true },
      h('div', { class: 'board-head' }, h('div', { class: 'board-words' }, title, body), close),
      h('div', { class: 'board-qr' }, img),
      h('div',{class:'board-stat'},count,caption,options));
    let back = null;
    let svgKey = '';
    let openAt = -1e9;
    const api = {
      el,
      isOpen: () => !el.hidden,
      open(from) {
        back = from || null;
        el.hidden = false;
        openAt = now();
        setAttr(dom.root, 'data-board', 'open');
        fallback.hidden=true;
        timer=window.setTimeout(()=>{if(!el.hidden && lastState)api.update(lastState,lastView);},3000);
        if (lastState) api.update(lastState, lastView);
        title.focus({ preventScroll: true });
      },
      close(restore) {
        if (el.hidden) return;
        el.hidden = true;
        window.clearTimeout(timer);
        setAttr(dom.root, 'data-board', null);
        const to = back;
        back = null;
        if (restore && to && document.contains(to)) to.focus({ preventScroll: true });
        else if (restore && screen && screen.qrBig) screen.qrBig.focus({ preventScroll: true });
      },
      update(st, view) {
        if (el.hidden) return;
        const room = roomOf(view);
        if (room.svg && room.svg !== svgKey) {
          svgKey = room.svg;
          img.replaceChildren(svgNode(room.svg));
        }
        setText(title,room.source&&room.source!=='hall'?A.entryLinks.choices[room.source]+' 초대':s.qrBigTitle);
        const phones = Number.isInteger(room.phones) ? room.phones : 0;
        setText(count, s.qrCount(room.people > 0 ? room.people : 0, phones));
        const sample=st.shops.reduce((a,x)=>a+x.crowd,0);
        const expected=L().judge(st).open.length;
        const nearest=expected ? null : L().closest(st);
        const nowText=expected ? '지금대로라면 '+expected+'곳 연장' :
          nearest?.total===1 ? labelOf(st,nearest.adds[0].id)+'에 한 명 더 신청하면 '+nearest.open+'곳 연장' :
          nearest ? '최소 '+nearest.total+'건 더 필요해요' : '아직 조건을 채우지 못했어요';
        setText(caption,(sample?'예시 '+sample+'건 포함':'현장 신청만')+' · '+nowText);
        show(samples,!room.started&&!room.people&&!phones);
        setText(samples,sample?'예시 빼고 시작':'예시 70건 넣기');
        samples.setAttribute('aria-label',sample?'예시 빼고 시작 · 신청 0건으로 변경':'예시 70건 넣기 · 신청 추가');
        fallback.hidden=!!(room.people||phones||room.started) || (room.status!=='lost' && now()-openAt<2950);
        show(options,!samples.hidden || !fallback.hidden);
        put(body, room.status === 'lost' ? T().room.lost : room.status!=='open'?'참여 방에 연결하고 있어요…':s.qrBigBody);
      }
    };
    close.addEventListener('click', (e) => { if (e.detail && now() - openAt < GUARD_MS) return; api.close(true); });
    return api;
  }

  // ---------- 가게 카드 ----------
  function buildCard() {
    const c = T().card;
    const g = T().guest;
    const titleId = nid('card');
    const title = h('h2', { class: 'card-title', id: titleId, tabindex: '-1' });
    const close = h('button', { type: 'button', class: 'btn-text' }, T().header.close);
    close.addEventListener('click', (e) => { if (!blocked(close, e)) act.closeCard(true); });
    const cond = h('p', { class: 'card-cond' });
    const count = h('span', { class: 'row-count num' });
    const miss = h('span', { class: 'row-miss' });
    const bar = meterBar();
    const crowdV = h('output', { class: 'crowd-value num', 'aria-live': 'polite' });
    const less = h('button', { type: 'button', class: 'step-btn', 'aria-label': c.crowd + ' ' + c.less, on: { click: () => act.crowd(id, -1) } }, icon('minus'));
    const more = h('button', { type: 'button', class: 'step-btn', 'aria-label': c.crowd + ' ' + c.more, on: { click: () => act.crowd(id, 1) } }, icon('plus'));
    const crowdLab = nid('crowd');
    const crowd = h('div', { class: 'card-crowd', role: 'group', 'aria-labelledby': crowdLab },
      h('span', { class: 'crowd-label', id: crowdLab, text: c.crowd }),
      h('div', { class: 'step-btns' }, less, crowdV, more));
    const note = ht('p', { class: 'fine card-note' }, c.crowdNote);
    const going = h('span', { class: 'card-going' });
    const go = h('button', { type: 'button', class: 'btn btn-row' });
    go.addEventListener('click', (e) => { if (goRun && !blocked(go, e)) goRun(); });
    const el = h('div', { class: 'card', role: 'dialog', 'aria-labelledby': titleId, hidden: true },
      h('div', { class: 'card-head' }, h('div', { class: 'card-name' }, title, going), close),
      cond,
      h('p', { class: 'row-meter' }, count, miss), bar.el,
      h('div', { class: 'card-act' }, crowd, note),
      go);
    // 키보드 포커스가 카드 밖으로 나가면 닫는다 (카드 밑에 가려진 곳에 포커스가 숨지 않게)
    el.addEventListener('focusout', (e) => {
      const to = e.relatedTarget;
      if (!el.hidden && to && !el.contains(to)) act.closeCard(false);
    });
    let id = null;
    let back = null;
    let goRun = null;
    let goingKey = '';

    // 넓은 화면(그림 옆에 패널): 가게에서 가장 먼 그림의 모서리. 좁은 화면: 그림 바로 아래부터 끝까지 덮는 판
    function place() {
      if (!dom) return;
      const sr = dom.stage.getBoundingClientRect();
      const pr = dom.panel.getBoundingClientRect();
      const side = sr.width > 0 && pr.width > 0 && pr.left >= sr.right - 2;
      if (!side) {
        setAttr(el, 'data-place', 'sheet');
        el.style.setProperty('--sheet-top', Math.max(0, Math.round(sr.bottom)) + 'px');
        el.style.setProperty('--sheet-left', '0px');
        return;
      }
      // 그림이 좁아 카드가 가게를 가리게 되면(가로로 든 휴대폰, 1024 폭) 카드가 패널 칸을 덮는다. 그림은 비워 둔다
      if (sr.width < 760) {
        setAttr(el, 'data-place', 'sheet');
        el.style.setProperty('--sheet-top', Math.max(0, Math.round(pr.top)) + 'px');
        el.style.setProperty('--sheet-left', Math.max(0, Math.round(pr.left)) + 'px');
        return;
      }
      let cx = sr.width / 2;
      let cy = sr.height;
      const shop = id ? dom.sceneHost.querySelector('.shop[data-id="' + id + '"]') : null;
      if (shop) {
        const r = shop.getBoundingClientRect();
        if (r.width > 0) { cx = r.left + r.width / 2 - sr.left; cy = r.top + r.height / 2 - sr.top; }
      }
      const corner = (cy < sr.height / 2 ? 'b' : 't') + (cx < sr.width / 2 ? 'r' : 'l');
      setAttr(el, 'data-place', corner);
      el.style.setProperty('--card-top', Math.max(16, inset()) + 'px');
    }

    function fill(state, view) {
      const shop = L().shopOf(state, id);
      if (!shop) return;
      const n = countOf(state, view, id);
      const label = L().label(shop,A.finder.zoneName());
      const short = shortMap(state, view)[id] || 0;
      setText(title, label);
      setText(cond, T().shop.condition(shop.k, shop.m));
      setText(count, g.count(n, shop.m));
      setText(miss, stateText(n, shop.m, short));
      flag(miss, 'is-short', n >= shop.m && short > 0);
      bar.set(n, shop.m);
      // 손님이 모이는 동안에는 위의 신청 수와 같은 순간의 가상 손님 수를 보인다 (신청 수에서 직접 누른 신청을 뺀 값)
      const real = Object.keys(state.pledges).filter((v) => state.pledges[v] === id).length;
      setText(crowdV, String(view && view.counts ? Math.max(0, n - real) : shop.crowd));
      setAttr(less, 'aria-disabled', shop.crowd <= 0 ? 'true' : null);
      setAttr(more, 'aria-disabled', shop.crowd >= L().CROWD_MAX ? 'true' : null);
      const guestRoom = inGuestRoom(view);
      const taking = state.phase==='pledge';
      show(crowd.parentNode, taking && !guestRoom && state.role==='shop');
      if (!taking && state.result) {
        const j=state.result;
        const reason=j.off[id]?L().longReason(j.off[id]):'함께 여는 가게 수가 부족해요';
        setText(miss,j.open.includes(id)?'밤 11시 30분까지 열어요':reason);
      }
      const guest = taking && state.role === 'guest' && !view.sending;
      show(go, guest);
      if (!guest && goingKey) { goingKey = ''; going.replaceChildren(); }
      if (guest) {
        const mineAt = state.pledges[view.visitor];
        const kind = mineAt === id ? 'cancel' : mineAt ? 'move' : 'go';
        setText(go, { cancel: g.cancel, move: g.move, go: g.go }[kind]);
        flag(go, 'btn-go', kind === 'go');
        flag(go, 'btn-soft', kind === 'move');
        flag(go, 'btn-quiet', kind === 'cancel');
        setAttr(go, 'aria-label', label + ' ' + { cancel: g.cancel, move: g.move, go: g.go }[kind]);
        arm(go, id + kind);
        const off = guestRoom && roomOf(view).status !== 'open';
        setAttr(go, 'aria-disabled', off ? 'true' : null);
        goRun = off ? null : kind === 'cancel' ? act.cancel : () => act.pledge(id);
        if (kind !== goingKey) {
          goingKey = kind;
          going.replaceChildren(...(kind === 'cancel' ? [lightMark(g.going)] : []));
        }
      }
    }
    return {
      el,
      isOpen: () => !el.hidden,
      isSheet: () => !el.hidden && el.getAttribute('data-place') === 'sheet',
      open(shopId, returnTo) {
        id = shopId;
        back = returnTo || null;
        el.hidden = false;
        arm(close, 'open' + shopId);
        if (lastState) fill(lastState, lastView);
        place();
        title.focus({ preventScroll: true });
      },
      close(restore) {
        if (el.hidden) return;
        el.hidden = true;
        if (restore && back && document.contains(back)) back.focus({ preventScroll: true });
        back = null;
        id = null;
      },
      update(state, view) {
        if (el.hidden) return;
        fill(state, view);
        place();
      },
      get id() { return id; }
    };
  }

  // ---------- 데이터 출처 창 ----------
  function buildSheet() {
    const titleId = nid('sheet');
    const body = h('div', { class: 'sheet-body' });
    const close = h('button', { type: 'button', class: 'btn-text' }, T().header.close);
    const el = h('dialog', { class: 'sheet', 'aria-labelledby': titleId },
      h('div', { class: 'sheet-head' }, h('h2', { class: 'h2', id: titleId, text: T().sources.title }), close),
      body);
    // 열자마자 같은 자리를 한 번 더 누른 포인터(두 번 누름)로는 닫지 않는다
    let openAt = -1e9;
    const early = (e) => e && e.detail && now() - openAt < GUARD_MS;
    close.addEventListener('click', (e) => { if (!early(e)) el.close(); });
    // 바깥(배경)을 누르면 닫는다
    el.addEventListener('click', (e) => { if (e.target === el && !early(e)) el.close(); });
    let drawn = false;
    function fallback() {
      const s = A.sources;
      if (!s) return [];
      return [h('p', { class: 'fine', text: T().sources.intro }),
        h('ul', { class: 'src-list' }, s.open.map((x) => h('li', { class: 'src' },
          h('p', { class: 'src-name', text: x.name + ' (' + x.id + ')' }),
          x.period ? h('p', { class: 'fine', text: T().sources.period + ' · ' + x.period }) : null,
          h('p', { class: 'fine', text: T().sources.used + ' · ' + x.used })))),
        h('h3', { class: 'h3', text: T().sources.otherTitle }),
        h('ul', { class: 'src-list' }, s.other.map((x) => h('li', { class: 'src' }, h('p', { class: 'src-name', text: x.name }), h('p', { class: 'fine', text: T().sources.used + ' · ' + x.used }))))];
    }
    return {
      el,
      open(opener) {
        if (!drawn) {
          drawn = true;
          let ok = false;
          if (A.sourcesView && typeof A.sourcesView.render === 'function') {
            try { A.sourcesView.render(body); ok = true; } catch (e) { ok = false; }
          }
          if (!ok) body.replaceChildren(...fallback());
        }
        if (el.open) return;
        const back = opener || document.activeElement;
        el.addEventListener('close', () => { if (back && document.contains(back)) back.focus({ preventScroll: true }); }, { once: true });
        openAt = now();
        if (typeof el.showModal === 'function') el.showModal();
        else el.setAttribute('open', '');
        body.scrollTop = 0;
      }
    };
  }

  A.ui = {
    previewOther(){if(screenKey==='result')screen?.compareChoice?.();},
    init, update, tick, focusTitle, announce, announceTitle, setClock, scrollToReal, inset,
    openCard(id, back) { if (dom) { dom.card.open(id, back); } },
    closeCard(restore) { if (dom) dom.card.close(restore); },
    cardId() { return dom ? dom.card.id : null; },
    openSources(opener) { if (dom) dom.sheet.open(opener); },
    presenterQR(){
      if(dom.board.isOpen())dom.board.close(true);
      else if(screenKey==='pledge-shop'&&screen.qrBig)openBoard(screen.qrBig);
      else if(!dom.liveStart.hidden)dom.liveStart.click();
    },
    screenKey: () => screenKey
  };
  if (typeof module !== 'undefined') module.exports = A.ui;
})(globalThis.Alley = globalThis.Alley || {});

;

/* js/main.js */
// 상태 저장소와 연결. 상태는 A.alley의 함수로만 바꾸고, 바뀔 때마다 패널(A.ui)과 그림(A.scene)을 맞춘다.
// 브라우저 뒤로 가기, 새로 고침(sessionStorage), 여러 휴대폰이 함께 쓰는 골목(A.room)도 여기서 묶는다.
(function (A) {
  const presenting = typeof URLSearchParams !== 'undefined' && typeof window !== 'undefined' &&
    new URLSearchParams(window.location?.search || '').get('present') === '1';
  const KEY = 'night-alley:seongsu-night:1' + (presenting ? ':stage' : '');
  const ARRIVE_MS = 780;
  const PUBLISH_MS = 400;
  const PLAY_LIMIT_MS = 15000;
  const PENDING_MS = 8000;

  let state = null;
  let ctl = null;
  const view = { zone: '성수역', owner: false, browse: false, visitor: '', introMode: 'promise', clock: '', play: null, card: null, counts: null, room: { mode: 'solo' } };
  let reduced = false;
  let arrival = null;
  let play = null;
  let sent = {};
  let host = null;
  let roomCode = null;
  let pubTimer = 0;
  let pubAgain = false;
  let conn = null;
  let guestRoom = null;
  let pendTimer = 0;
  // 가게 화면: 저녁 번호('처음부터'마다 바뀐다)와 휴대폰마다 마지막으로 바란 신청(결정 중에 온 것도 다음 신청 단계에 넣는다)
  let evening = 0;
  let wishes = {};
  let doorPage = null;
  let entrySource = 'hall';
  let entryBook = {};        // 진행자 전용, 남아 있는 필요한 신청의 초대 경로
  let judgedEntries = null;  // 결과를 본 뒤 늦게 온 요청과 구분해 결과를 유지한다
  function clearWishes(){
    wishes = {};
    entryBook = {};
    judgedEntries = null;
  }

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
      const data = guestRoom ? { state: null, visitor: view.visitor, room: null }
        : { state, zone:view.zone, visitor: view.visitor, room: roomCode, ev: evening, wishes, door: doorPage,
            ...(roomCode ? {entrySource,entryBook,judgedEntries} : {}), started:!!view.room.started, owner: view.owner, soloOwner: view.soloOwner };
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
      // 예전 버전에서 저장한 입력 누락·한도 초과 결과를 결정으로 다시 보여 주지 않는다.
      if (s && !A.alley.canAdvance(s) && s.phase !== 'condition') return null;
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
  // 수를 보낼 때 이웃이 모자란 가게도 함께 알린다. 17시 신청에서만, 그 밖에는 빈 묶음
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
  const ownsShop = () => state.phase !== 'intro' && (state.role === 'shop' || state.phase==='report') && !(view.room && view.room.mode === 'guest') && !(state.phase === 'report' && !state.result);
  const sceneShops = () => state.shops.map((s) => ({ id: s.id, trade: s.trade, label: A.alley.label(s,view.zone), k: s.k, m: s.m, mine: ownsShop() && !!s.mine }));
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
    // '지금 여기'는 손님이 고르는 동안(17시 신청)에만 보인다
    const waiting = view.room.mode === 'guest' && (!view.room.ready || view.room.early || view.room.status === 'gone');
    const here = p === 'pledge' && guest && !waiting && spot && Number.isFinite(spot.x) ? spot.x : null;
    if (p === 'result' || p === 'report') {
      send('setHere', null);
      // 내 가게 표시는 결정 장면이 도는 동안에도 역할을 따라 바로 옮긴다 (다시 그리지 않는다)
      send('setMine', ownsShop() ? mineId() : null);
      // 결정 장면이 도는 동안에는 그림을 다시 짓지 않는다
      if (play) return;
      syncInset();
      send('setShops', sceneShops());
      // 결정 뒤의 수도 늘 지금 상태에서 보낸다. 새로 고침, 뒤로 가기, 시간표로 바로 온 보고서에서도 맞게
      sendCounts(A.alley.counts(state), false);
      // 실제 밤만 보러 온 보고서: 결정하지 않은 평소의 밤을 둔다
      if (!state.result) {
        send('setFocus', null);
        send('setMode', 'usual');
      }
      return;
    }
    send('setShops', sceneShops());
    send('setMine', ownsShop() ? mineId() : null);
    // 방의 휴대폰이 기다리는 동안에는 가게 화면의 수가 아직 없다. 수 없이 꺼진 전구 줄만 둔다
    send('setMode', p === 'intro' ? view.introMode : p === 'condition' || waiting ? 'prepare' : 'pledge');
    if (p === 'pledge' && !waiting) sendCounts(view.counts || A.alley.counts(state), !arrival);
    let focus = null;
    if (view.card) focus = view.card;
    else if (p === 'condition' || (p === 'pledge' && !guest)) focus = mineId();
    else if (p === 'pledge') focus = state.pledges[view.visitor] || (!guestRoom ? mineId() : null);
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
    if (!state || !A.alley.shopOf(state, id)) return;
    const final = (state.phase === 'result' || state.phase === 'report') && state.result && !view.play;
    if (!final && state.phase !== 'pledge' && state.phase !== 'condition') return;
    if (guestRoom && !final && !canPledge()) return;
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

  // ---------- 저녁 8시 30분 영업 결과 ----------
  function startPlay(animate) {
    stopPlay();
    const j = state.result || A.alley.judge(state);
    if (!ctl || !animate) { finalScene(j); return; }
    // 결정 직전의 그림에서 시작한다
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
  // 결정 장면을 멈추면 그림이 다시 지금 상태를 따르도록 보낸 기록을 지운다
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

  // ---------- 처음 화면의 그림: 평소 밤에서 신청이 모인 밤으로 ----------
  function startIntroAuto() { view.introMode = 'promise'; }

  // ---------- 단계 ----------
  function enter(from, to, initial) {
    if (to !== 'pledge') stopArrival();
    if (to !== 'result') stopPlay();
    closeCard(false);
    if (to === 'condition') view.clock = '16:00';
    if (to === 'pledge') {
      view.clock = clock(1);
      // 지도와 목록은 같은 스냅샷으로 즉시 보여 준다.
    }
    if (to === 'result') {
      view.clock = '20:30';
      startPlay(!initial);
    }
    if (to === 'report') {
      view.clock = '20:30';
      // 처음 화면에서 실제 밤만 보러 오면 결정이 없다. 그림은 syncScene이 평소의 밤으로 둔다
      if (state.result) finalScene(state.result);
    }
  }

  // 실제 밤만 보는 보고서(결정 없음)는 기록에도 그렇게 남긴다. 뒤로 가기로 돌아와도 결정하지 않는다
  const realOnly = (s) => s.phase === 'report' && !s.result;
  const hist = () => ({ phase: state.phase, role: state.role, real: realOnly(state), ev: evening });

  // 신청 화면의 그림은 느린 휴대폰에서 그리는 데 오래 걸린다. 새 화면을 먼저 보여 주고 다음 장면에서 그림을 그린다
  let sceneRaf = 0;
  function sceneLater() {
    window.cancelAnimationFrame(sceneRaf);
    sceneRaf = window.requestAnimationFrame(() => {
      sceneRaf = window.requestAnimationFrame(() => { sceneRaf = 0; syncScene(); });
    });
  }

  function render(o) {
    const opt = o || {};
    if (state.phase === 'pledge' && state.role === 'shop' && (!view.soloOwner || roomCode)) ensureHost();
    view.sending = !!(guestRoom && guestRoom.pending);
    view.canceling = view.sending && guestRoom.pending.s === null;
    // 손님이 모이는 동안 새 신청도 그 시점의 수에 더해 보인다
    if (arrival) view.counts = A.alley.crowdAt(state, arrival.t);
    if (view.room.mode === 'host') view.room.phones = Object.keys(state.pledges).filter((v) => v !== view.visitor).length;
    if (view.room.mode === 'host') {
      view.room.door = A.door.overview(state, evening, view.visitor, doorPage);
      view.room.entries = A.entryLinks.summary(state,evening,view.visitor,doorPage,judgedEntries||entryBook);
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
      clearWishes();
      sent = {};
    }
    // 가게 화면이 신청 단계로 돌아오면 그사이 휴대폰이 바란 신청을 넣는다
    if (host && next.phase === 'pledge' && prev.phase !== 'pledge') next = applyWishes(next);
    if (host) {
      if (!next.result) {doorPage = null; judgedEntries = null;}
      else if (!prev.result) {
        doorPage = A.door.issue(next, evening, view.visitor);
        judgedEntries = A.entryLinks.restore(entryBook,next.pledges);
      }
    }
    state = next;
    const moved = prev.phase !== next.phase;
    if (moved) enter(prev.phase, next.phase, false);
    save();
    if (!opt.quiet && !guestRoom) {
      try {
        if (opt.push && moved) window.history.pushState({ ...hist(), fromMap:prev.phase==='intro' && realOnly(next) }, '');
        else window.history.replaceState(hist(), '');
      } catch (e) { /* 기록을 못 남겨도 계속한다 */ }
    }
    render({ focus: moved, roleChanged: prev.role !== next.role, sceneLater: !!arrival && moved && next.phase === 'pledge' });
    if (replaced) A.ui.announce('새로 시작했어요. 이전 신청은 지웠어요.');
    publish();
    return true;
  }

  function go(phase) {
    if (guestRoom || !state || phase === state.phase) return;
    if(phase==='pledge' && state.phase==='condition')return act.submit();
    let s = state;
    // 16시 조건은 가게의 화면이다
    if (phase === 'condition') s = A.alley.setRole(s, 'shop');
    s = A.alley.setPhase(s, phase);
    commit(s, { push: true });
  }

  // 지도에서 바로 연 기록은 돌아올 때 같은 탐색 세션을 쓴다.
  function returnFromRecords() {
    if (!realOnly(state) || guestRoom) return;
    try {
      if (window.history.state?.fromMap) {
        window.history.back();
        return;
      }
    } catch { /* 로컬 파일에서 기록 접근이 막힌 경우 */ }
    commit(A.alley.create());
  }

  function onPop(e) {
    const h = e.state;
    if (!h || !h.phase || guestRoom) return;
    if(h.phase==='intro' && realOnly(state) && !host){commit(A.alley.create(),{quiet:true});return;}
    if(h.phase==='intro'&&!host){resetForEntry();save();render({focus:true});return;}
    commit(A.alley.revisit(state, h, h.ev === evening), { quiet: true });
  }

  function pledgeTo(id) {
    if (view.card) closeCard(true);
    if (guestRoom) {
      // 가게 화면과 이어져 있고 신청 단계일 때만 신청한다. 그 밖에는 아무것도 바뀌지 않는다
      if (!canPledge() || guestRoom.pending) return;
      guestRoom.pending = { s: id || null, at: Date.now() };
      view.room.missed = false;
      watchPending();
      render();
      try { conn.pledge(id || null, guestRoom.ev); } catch (e) { /* 기한이 지나면 마지막 수신 상태로 복원 */ }
      return;
    }
    const s = id ? A.alley.pledge(state, view.visitor, id) : A.alley.cancel(state, view.visitor);
    const changed=commit(s);
    if(changed&&!id) A.discovery.activity.cancel();
    if (changed && id) A.ui.announce(A.language.english?'You chose '+A.language.shop(A.alley.shopOf(state,id),view.zone):A.alley.label(A.alley.shopOf(state, id),view.zone) + ' ' + A.copy.guest.going);
  }

  function restart() {
    A.discovery.activity.reset();
    if (guestRoom) { leaveRoom(); return; }
    stopArrival();
    stopPlay();
    closeCard(false);
    forget();
    const prevKey = A.ui.screenKey();
    view.owner = false; view.browse = false;
    state = A.alley.create();
    // 같은 방에서 새 저녁을 연다. 코드와 QR, 이어진 휴대폰은 그대로이고 지난 저녁의 신청은 없다
    evening = nextEvening();
    clearWishes();
    doorPage = null;
    if(host)view.room.started=!!view.room.people;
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
  function ensureHost(waitForPledge = false, started = false) {
    if (host || guestRoom || !roomOk()) return;
    try {
      roomCode = roomCode || A.room.newCode();
      const link = A.room.link(roomCode, entrySource);
      view.room = { mode: 'host', code: roomCode, source:entrySource, link, svg: qrSvg(link), people: 0, started:!!started, status: 'connecting' };
      host = A.room.host(roomCode, {
        onPledge(v, shopId, via) {
          if (v === view.visitor) return;
          A.entryLinks.note(entryBook,v,shopId,via);
          wishes[v] = shopId || null;
          if (state.phase === 'pledge') { if (!commit(applyWishes(state))) save(); } else save();
        },
        onPeople(n) {
          view.room.people = Number.isInteger(n) && n > 0 ? n : 0;
          if(n>0 && !view.room.started){ view.room.started=true; save(); }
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
    // 홈에서 바로 여는 현장 방은 접수 상태를 첫 묶음으로 보낸다.
    if (!waitForPledge) publish();
  }
  // 결정 때만 번호를 발급한다. 보고서의 가상 결제 수를 바꿔도 확인 내역은 유지한다.
  function editDoor(code, undo = false) {
    if (!host || !doorPage || view.room.status !== 'open') return {status:'closed'};
    const next = undo ? {status:'undo', page:A.door.undo(state, evening, view.visitor, doorPage)}
      : A.door.confirm(state, evening, view.visitor, doorPage, code);
    if (next.page && next.page !== doorPage) {
      doorPage = next.page;
      save();
      render();
      publish();
    }
    return {status:next.status, shop:next.shop};
  }
  function publish() {
    if (!host) return;
    if (pubTimer) { pubAgain = true; return; }
    try { host.publish(Object.assign(A.alley.pack(state, evening),{zone:view.zone,door:doorPage})); } catch (e) { /* 다음 변화 때 다시 보낸다 */ }
    pubTimer = window.setTimeout(() => {
      pubTimer = 0;
      if (pubAgain) { pubAgain = false; publish(); }
    }, PUBLISH_MS);
  }
  // 탭을 닫거나 떠날 때 휴대폰에 바로 알린다. 방 코드는 남겨 다시 열 때(새로 고침 포함) 같은 방을 연다
  function closeHost() {
    if (host) { try { host.close(); } catch (e) { /* 이미 닫혔다 */ } }
    host = null;
    window.clearTimeout(pubTimer);
    pubTimer = 0;
    pubAgain = false;
  }
  function nextEvening() {
    return Math.max(evening + 1, Math.floor(Date.now() / 1000));
  }
  // 휴대폰이 바란 신청을 지금 상태에 넣는다 (신청 단계에서만 바뀐다)
  function applyWishes(s) {
    let out = s;
    Object.keys(wishes).forEach((v) => {
      out = wishes[v] ? A.alley.pledge(out, v, wishes[v]) : A.alley.cancel(out, v);
    });
    return out;
  }

  function joinRoom(parsed) {
    // ready: 이어진 뒤 가게 화면의 상태를 받았는지, early: 가게 화면이 아직 처음이나 16시 조건에 있는지
    guestRoom = { code: parsed.code, ev: null, ready: false, early: false, pending: null };
    view.room = { mode: 'guest', status: 'connecting', ready: false, early: false, entryVia:A.entryLinks.fromHash(window.location.hash) };
    let s = A.alley.setRole(A.alley.create(), 'guest');
    if (parsed.spot) s = A.alley.setSpot(s, parsed.spot);
    state = s;
    try {
      conn = A.room.join(parsed.code, view.visitor, {
        onState: fromHost,
        onStatus(st) {
          if (!guestRoom) return;
          view.room.status = st;
          // 다시 이어지면 막 누른 신청이 가게에 닿을 시간을 새로 준다
          if (st === 'open' && guestRoom.pending) { guestRoom.pending.at = Date.now(); watchPending(); }
          render();
        }
      },view.room.entryVia);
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
  // 가게 화면이 보낸 상태를 받는다. 이 손님의 신청은 가게가 가진 것(표 mark)을 따른다.
  // 전송 중에는 진행자가 확인한 신청만 센다. 대기 중 연타도 결정을 앞당길 수 없다.
  function fromHost(packed) {
    if (!guestRoom) return;
    let s = A.alley.unpack(packed);
    if (!s) return;
    if (packed.zone && !validZone(packed.zone)) return;
    if (packed.zone) view.zone=packed.zone;
    guestRoom.last = packed;
    const ev = Number.isSafeInteger(packed.ev) ? packed.ev : null;
    // 새 저녁: 지난 저녁의 신청은 잊는다
    if (ev !== guestRoom.ev) { guestRoom.pending = null; view.room.missed = false; }
    guestRoom.ev = ev;
    guestRoom.ready = true;
    guestRoom.early = packed.phase === 'intro' || packed.phase === 'condition' || (packed.phase === 'report' && packed.judged === false);
    view.room.ready = true;
    view.room.early = guestRoom.early;
    // 가게 화면이 결정 전이거나 결정 없는 보고서에 있으면 신청 화면에서 기다린다
    s = A.alley.forGuest(s);
    s = A.alley.setSpot(s, state.spot);
    s = A.alley.setWant(s, state.want);
    const marks = packed.mark && typeof packed.mark === 'object' ? packed.mark : {};
    const me = A.alley.tag(view.visitor);
    const truth = me && Object.prototype.hasOwnProperty.call(marks, me) ? marks[me] : null;
    if (truth) s = A.alley.adopt(s, view.visitor, truth);
    const p = guestRoom.pending;
    const done = p && p.s === truth;
    if (done || s.phase !== 'pledge' || guestRoom.early) guestRoom.pending = null;
    else if (p && s.phase === 'pledge' && Date.now() - p.at > PENDING_MS) {
      // 닿지 않은 신청은 가게의 것으로 돌아간다. 왜 바뀌었는지 한 줄로 알린다
      guestRoom.pending = null;
      guestRoom.lostWish = p.s;
      view.room.missed = true;
    }
    // 늦게라도 닿았거나 결정이 끝났으면 그 알림은 지운다
    if (view.room.missed && (s.phase !== 'pledge' || truth === guestRoom.lostWish)) view.room.missed = false;
    if (!guestRoom.pending) window.clearTimeout(pendTimer);
    if (!guestRoom.pending && conn && typeof conn.align === 'function') {
      try { conn.align(truth, ev); } catch (e) { /* 다음 상태에서 다시 맞춘다 */ }
    }
    view.room.door = A.door.forGuest(s, ev, view.visitor, packed.door);
    if (!commit(s, { quiet: true })) render();
    if (done && s.phase === 'pledge' && !guestRoom.early) {
      A.ui.announce(A.language.english?(truth?'Choice confirmed.':'Canceled.'):truth ? A.alley.label(A.alley.shopOf(s, truth),view.zone)+' 신청을 받았어요.' : '신청을 취소했어요.');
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

  // ---------- 패널이 부르는 일 ----------
  // 홈에서는 언제나 새 예시를 연다. 앞선 현장 참여자가 개인 체험으로 넘어오지 않는다.
  function resetForEntry() {
    if (host) closeHost();
    roomCode = null;
    entrySource = 'hall';
    doorPage = null;
    view.room = { mode: 'solo' };
    view.owner = false;
    view.browse = false;
    evening = nextEvening();
    clearWishes();
    sent = {};
    state = A.alley.create();
  }

  function validZone(zone) {
    return typeof zone==='string' && (A.places ? Object.hasOwn(A.places, zone) : zone==='성수역');
  }
  function areaOf(zone) {return validZone(zone)?zone:'성수역';}

  // 별도 예시로 전환할 때는 현장 방과의 연결을 먼저 끊는다. 예시가 방에 섞이지 않는다.
  function demoScene(key) {
    if(guestRoom)return;
    stopPlay(); stopArrival(); closeCard(false);
    resetForEntry();
    view.soloOwner=true;
    view.zone='성수역';
    sent={};
    startIntroAuto();
    render();
    A.finder.home();
    if(key==='1'){
      save();
      try{window.history.replaceState(hist(),'');}catch{}
      A.ui.focusTitle();
      return;
    }
    if(key==='4'){A.ui.presenterQR();return;}
    let next=A.alley.setRole(state,'guest');
    if(key!=='2')next=A.alley.pledge(next,view.visitor,'A');
    next=A.alley.setPhase(next,'result');
    if(key==='5')next=A.alley.setPhase(next,'report');
    commit(next);
    skip();
    if(key==='6')A.ui.previewOther();
    A.ui.announce(key==='6'?'성수역의 다른 선택을 비교해요. 내 신청은 그대로예요.':'성수역 개인 시연 예시입니다.');
  }

  function stageKey(e) {
    if(guestRoom||e.defaultPrevented||e.repeat||e.isComposing||e.ctrlKey||e.metaKey||
       e.altKey||e.shiftKey||!['1','2','3','4','5','6'].includes(e.key))return;
    if(e.target?.closest?.('input,textarea,select,[contenteditable]'))return;
    if(document.querySelector('dialog[open]')){
      if(e.key==='4')document.querySelector('.easy-help[open]')?.close();
      return;
    }
    e.preventDefault();
    if(host){
      if(e.key==='4')A.ui.presenterQR();
      else A.ui.announce('현장 방을 유지하고 있어요. 개인 예시는 별도 창에서 열어 주세요.');
      return;
    }
    demoScene(e.key);
  }

  const act = {
    localDemo:()=>demoScene('3'),
    choose(id,zone){
      if(!validZone(zone)||!A.alley.shopOf(state,id))return;
      if(state.phase==='intro'){view.zone=zone;act.quick(id);return;}
      if(state.phase!=='pledge'||state.role!=='guest')return;
      if(view.zone!==zone){
        if(guestRoom||host||view.owner)return;
        view.zone=zone;
        const next=A.alley.setRole(A.alley.create(),'guest');
        commit(A.alley.pledge(next,view.visitor,id));
        return;
      }
      pledgeTo(id);
    },
    startOwner(zone) {
      if (guestRoom || state.phase !== 'intro') return;
      A.discovery.activity.reset();
      resetForEntry();
      view.zone=areaOf(zone);
      act.start();
    },
    start() {
      view.owner = true;
      go('condition');
    },
    quick(id) {
      if (guestRoom || state.phase !== 'intro') return;
      resetForEntry();
      view.browse = !id;
      const s = A.alley.setRole(A.alley.create(), 'guest');
      commit(id ? A.alley.pledge(s, view.visitor, id) : s, { push: true });
      view.browse = false;
    },
    setEntry(source) {
      if(!host||guestRoom||state.phase!=='pledge'||!A.entryLinks.valid(source))return false;
      const link=A.room.link(roomCode,source),svg=qrSvg(link);
      if(!svg)return false;
      entrySource=source;
      Object.assign(view.room,{source,link,svg});
      render();
      save();
      return true;
    },
    live(zone) {
      if (guestRoom || state.phase !== 'intro' || !roomOk()) return false;
      view.owner = false;
      view.soloOwner = false;
      view.zone=areaOf(zone);
      state = A.alley.create();
      evening = nextEvening();
      clearWishes();
      doorPage = null;
      entrySource = 'hall';
      ensureHost(true);
      if (!host || !view.room.svg) { resetForEntry(); return false; }
      commit(A.alley.setPhase(A.alley.create(), 'pledge'), { push: true });
      return true;
    },
    nights() { if(state.phase==='intro'){go('report'); A.ui.scrollToReal();} },
    ownerView() {
      if (guestRoom || !view.owner || state.phase !== 'pledge') return;
      view.soloOwner = !roomCode;
      commit(A.alley.setRole(state,state.role === 'guest' ? 'shop':'guest'));
      A.ui.focusTitle();
    },
    role(r) {
      if (guestRoom) return;
      const s = A.alley.setRole(state, r);
      commit(s, { push: s.phase !== state.phase });
    },
    phase: (p) => go(p),
    restart, returnFromRecords,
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
    crowd: (id, n) => { if (!guestRoom) commit(A.alley.addCrowd(state, id, n)); },
    samples(enabled) {
      if(!host || guestRoom || state.phase!=='pledge' || view.room.started ||
          view.room.people || Object.keys(state.pledges).length || typeof enabled!=='boolean') return false;
      stopArrival();
      const target=enabled ? A.alley.create().shops : null;
      let next=state;
      state.shops.forEach((shop,i)=>{
        const goal=enabled ? target[i].crowd : 0;
        if(goal!==shop.crowd)next=A.alley.addCrowd(next,shop.id,goal-shop.crowd);
      });
      commit(next);
      return true;
    },
    paper: () => {
      if(!host||guestRoom||!state.result)return null;
      const shops=A.door.table(state,evening,view.visitor,doorPage,view.zone);
      const entries=A.entryLinks.summary(state,evening,view.visitor,doorPage,judgedEntries||entryBook);
      return A.roomPaper.html(shops,entries);
    },
    attendance: () => host && !guestRoom ? A.door.csv(state,evening,view.visitor,doorPage,view.zone) : null,
    checkIn: code => editDoor(code),
    undoCheckIn: () => editDoor(null,true),
    judge: () => go('result'),
    skip,
    report: () => go('report'),
    retry: () => go('pledge'),
    payments: (n) => commit(A.alley.setPayments(state, n)),
    again: restart,
    sources: () => A.ui.openSources(),
    inspect:onShop,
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
      title.textContent = '영업 조건을 확인할 수 없어요';
      const help = document.createElement('p');
      help.className = 'sub';
      help.textContent = '연결 상태를 확인해 주세요. 아직 영업을 결정하지 않았어요.';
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
    if (validZone(saved.zone)) view.zone=saved.zone;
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
      let frame = 0;
      const ro = new ResizeObserver(() => {
        if (frame) return;
        frame = window.requestAnimationFrame(() => { frame = 0; if (state && !play) syncInset(); });
      });
      window.addEventListener('pagehide', () => {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
      });
      ro.observe(ui.stage);
      ro.observe(ui.overlay);
    }
    if (parsed && parsed.code) joinRoom(parsed);
    else {
      state = revive(saved.state) || A.alley.create();
      evening = Number.isSafeInteger(saved.ev) && saved.ev > 0 ? saved.ev : nextEvening();
      wishes = readWishes(saved.wishes);
      if(roomCode){
        if(A.entryLinks.valid(saved.entrySource))entrySource=saved.entrySource;
        entryBook=A.entryLinks.restore(saved.entryBook,wishes);
        if(state.result)judgedEntries=A.entryLinks.restore(saved.judgedEntries||entryBook,state.pledges);
      }
      if (roomCode && state.result) doorPage = A.door.restore(state,evening,view.visitor,saved.door) || A.door.issue(state,evening,view.visitor);
      view.owner = !!saved.owner;
      view.soloOwner = !!saved.soloOwner;
    }

    if (state.phase === 'intro') startIntroAuto();
    enter(null, state.phase, true);
    if (!guestRoom) {
      try {
        const fromMap=realOnly(state) && window.history.state?.fromMap===true;
        window.history.replaceState({...hist(),fromMap}, '');
      } catch (e) { /* 그대로 둔다 */ }
    }
    window.addEventListener('popstate', onPop);
    if(presenting&&!guestRoom)window.addEventListener('keydown',stageKey);
    // 저장된 방이 있으면 어느 단계에서든 바로 다시 연다
    if (!guestRoom && roomCode) ensureHost(false,saved.started);
    window.addEventListener('pagehide', () => { if (host) closeHost(); });
    window.addEventListener('pageshow', (e) => {
      if (e && e.persisted && !guestRoom && roomCode && !host) { ensureHost(false,view.room.started); render(); }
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
