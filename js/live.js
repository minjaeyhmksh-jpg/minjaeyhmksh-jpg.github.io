// 진행자 화면. 연결과 약속의 판정은 main.js/room.js가 맡고, 이 화면은 받은 상태만 표시한다.
(function (A) {
  const FALLBACK_MS = 3000;
  const count = (n) => Number.isSafeInteger(n) && n >= 0 ? n : 0;

  function statusModel(room, elapsed) {
    const r = room || {};
    if (r.mode === 'host' && r.status === 'open') {
      return { kind: 'open', title: '연결됨', detail: '휴대폰의 약속이 이 골목에 함께 모여요.', fallback: false };
    }
    if (r.mode === 'host' && r.status === 'connecting' && elapsed < FALLBACK_MS) {
      return { kind: 'connecting', title: '골목을 연결하고 있어요', detail: '잠시만 기다려 주세요. 아래 버튼으로 먼저 시연할 수도 있어요.', fallback: false };
    }
    return {
      kind: 'fallback', title: '로컬 데모 사용 가능', fallback: true,
      detail: r.mode === 'host' ? '연결을 기다리는 동안, 데모 약속 +1로 계속 시연하세요.' : '이 화면에서 데모 약속 +1로 골목이 켜지는 과정을 볼 수 있어요.'
    };
  }

  function create(act, initialState, initialView) {
    act = act || {};
    const doc = document;
    function el(tag, cls, text) {
      const n = doc.createElement(tag);
      if (cls) n.className = cls;
      if (text !== undefined) n.textContent = text;
      return n;
    }
    function button(label, cls, callback) {
      const b = el('button', cls, label);
      b.type = 'button';
      b.disabled = typeof callback !== 'function';
      b.addEventListener('click', () => { if (!destroyed && !b.disabled) callback(); });
      return b;
    }
    function text(n, value) { if (n.textContent !== String(value)) n.textContent = String(value); }
    function metric(label, unit) {
      const wrap = el('div', 'live-metric');
      const value = el('strong', 'live-number num', '0');
      const line = el('p', 'live-metric-value');
      line.append(value, el('span', 'live-unit', unit));
      wrap.append(el('dt', 'live-metric-label', label), el('dd', 'live-metric-data'));
      wrap.lastChild.append(line);
      return { el: wrap, value };
    }
    const root = el('section', 'screen screen-live');
    const eyebrow = el('p', 'live-eyebrow', '현장 라이브 · 가상 골목 시연');
    const title = el('h1', 'title live-title', '당신의 약속으로\n골목을 켜 보세요');
    title.tabIndex = -1;
    const sub = el('p', 'live-sub', 'QR을 찍고 카페 A의 ‘갈게요’를 눌러 보세요.');
    const qrCard = button('', 'live-qr-card', act.expandQR);
    qrCard.setAttribute('aria-label', '참여 QR 크게 보기');
    const qrImage = el('img', 'live-qr-image');
    qrImage.alt = '이 골목에 함께 참여하는 QR 코드';
    qrImage.width = qrImage.height = 320;
    const qrEmpty = el('p', 'live-qr-empty', 'QR 연결을 준비하고 있어요');
    qrCard.append(qrImage, qrEmpty);
    const code = el('p', 'live-room-code num');
    const qrCaption = el('p', 'live-qr-caption', 'QR을 누르면 커져요');
    const joinLink = el('a', 'live-join-link', '참여 링크 열기 ↗');
    joinLink.setAttribute('target', '_blank');
    joinLink.setAttribute('rel', 'noopener noreferrer');
    joinLink.hidden = true;
    const qrBlock = el('div', 'live-qr-block');
    qrBlock.append(qrCard, qrCaption, code, joinLink);
    const status = el('div', 'live-status');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    const statusTitle = el('p', 'live-status-title');
    const statusDetail = el('p', 'live-status-detail');
    status.append(statusTitle, statusDetail);
    // room.people는 방문자 세션 수이며 실제 사람 수나 기기 수를 보증하지 않는다.
    const phones = metric('접속한 화면', '개');
    const promises = metric('휴대폰 약속', '건');
    const metrics = el('dl', 'live-metrics');
    metrics.append(phones.el, promises.el);
    const receipt = el('p', 'live-receipt');
    receipt.setAttribute('role', 'status');
    receipt.setAttribute('aria-live', 'polite');
    const demoCount = el('span', 'live-demo-count num', '시연으로 추가한 약속 0건');
    const demo = button('데모 약속 +1', 'live-demo-button', act.liveDemo);
    const demoNote = el('p', 'live-demo-note', '가상 약속 1건을 더해요. 실제 받은 약속과 별도입니다.');
    const demoBox = el('div', 'live-demo');
    demoBox.append(demo, demoCount, demoNote);
    const back = button('처음 화면으로', 'btn-text live-back', act.liveBack);
    const foot = el('div', 'live-foot');
    foot.append(back, el('span', 'live-foot-note', '실제 매장 예약은 아니에요'));
    root.append(eyebrow, title, sub, qrBlock, metrics, receipt, status, demoBox, foot);

    let destroyed = false, timer = null, connectionKey = null, connectionAt = 0;
    let currentRoom = {}, svgKey = '', previousPromises = null, latest = initialView || {};
    function updateStatus() {
      if (destroyed) return;
      const s = statusModel(currentRoom, Date.now() - connectionAt);
      if (s.fallback && act.closeQR) act.closeQR();
      status.setAttribute('data-state', s.kind);
      root.setAttribute('data-connection', s.kind);
      text(statusTitle, s.title);
      text(statusDetail, s.detail);
      text(sub, s.fallback ? '연결 없이도 데모 약속 한 건으로 골목을 켤 수 있어요.' : 'QR을 찍고 카페 A의 ‘갈게요’를 눌러 보세요.');
      demoBox.setAttribute('data-fallback', s.fallback ? 'true' : 'false');
    }
    function update(state, view) {
      if (destroyed) return;
      latest = view || {};
      const r = latest.room || {};
      const live = latest.live || {};
      currentRoom = r;
      const key = [r.mode, r.code, r.status].join(':');
      if (key !== connectionKey) {
        connectionKey = key;
        connectionAt = Date.now();
        if (timer !== null) clearTimeout(timer);
        timer = null;
        if (r.mode === 'host' && r.status === 'connecting') {
          timer = setTimeout(() => { timer = null; updateStatus(); }, FALLBACK_MS);
        }
      }
      updateStatus();
      const svg = r.mode === 'host' && typeof r.svg === 'string' ? r.svg : '';
      if (svg !== svgKey) {
        svgKey = svg;
        if (svg) qrImage.setAttribute('src', 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
        else qrImage.removeAttribute('src');
      }
      qrImage.hidden = !svg;
      qrEmpty.hidden = !!svg;
      text(qrEmpty, r.mode === 'host' ? 'QR 연결을 준비하고 있어요' : '아래 버튼으로 로컬 시연을 시작하세요');
      code.hidden = !r.code;
      text(code, r.code ? '우리 골목 ' + r.code : '');
      let safeLink = '';
      try {
        const u = new URL(r.link);
        if (u.protocol === 'https:' || u.protocol === 'http:') safeLink = u.href;
      } catch (e) { /* 링크가 없으면 로컬 시연만 제공한다. */ }
      joinLink.hidden = !safeLink;
      if (safeLink) joinLink.setAttribute('href', safeLink);
      else joinLink.removeAttribute('href');
      const real = count(live.realCount === undefined ? r.phones : live.realCount);
      text(phones.value, count(r.people));
      text(promises.value, real);
      text(demoCount, '시연으로 추가한 약속 ' + count(live.demoCount) + '건');
      demo.disabled = typeof act.liveDemo !== 'function' || count(live.demoCount) >= 1;
      text(demo, count(live.demoCount) >= 1 ? '데모 약속 1건 반영됨' : '데모 약속 +1');
      const supplied = typeof live.receipt === 'string' ? live.receipt : live.receipt && live.receipt.text;
      if (typeof supplied === 'string' && supplied) text(receipt, supplied);
      else if (previousPromises !== null && real > previousPromises) text(receipt, '새 휴대폰 약속이 골목에 반영됐어요.');
      else if (real === 0) text(receipt, '첫 번째 손님의 약속을 기다리고 있어요.');
      else if (real < previousPromises) text(receipt, '손님의 선택에 맞춰 약속 수를 다시 반영했어요.');
      else if (!receipt.textContent) text(receipt, '휴대폰에서 보낸 약속이 골목에 모였어요.');
      receipt.setAttribute('data-received', real > 0 ? 'true' : 'false');
      previousPromises = real;
    }
    const api = {
      el: root, title, update,
      bar() {
        return {
          main: typeof act.liveJudge === 'function' ? { text: '모인 약속으로 판정하기', run: act.liveJudge } : null,
          side: typeof act.liveRetry === 'function' ? { text: '시연 초기화', run: act.liveRetry } : null
        };
      },
      destroy() { destroyed = true; if (timer !== null) clearTimeout(timer); timer = null; }
    };
    update(initialState, initialView);
    return api;
  }

  A.live = { create, statusModel, FALLBACK_MS };
  if (typeof module !== 'undefined') module.exports = A.live;
})(globalThis.Alley = globalThis.Alley || {});
