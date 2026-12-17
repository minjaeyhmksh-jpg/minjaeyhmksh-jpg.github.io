// 머리줄, 시간표, 화면별 패널, 아래 버튼 줄, 가게 카드, 큰 QR 판, 데이터 출처 창을 그린다.
// 상태는 바꾸지 않고 main.js가 준 함수(act)만 부른다. 화면이 같으면 바뀐 곳만 고쳐서 스크롤과 포커스를 지킨다.
(function (A) {
  const T = () => A.copy;
  const L = () => A.alley;
  const S = () => A.suggest;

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
  // 단추의 글이나 할 일이 바뀐 뒤, 또는 새 화면이 나온 뒤 350ms 동안은 같은 자리를 누른 포인터를 받지 않는다.
  // 키보드(detail 0)와 다른 단추는 그대로 바로 받는다
  const GUARD_MS = 350;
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
    return shop ? L().label(shop) : '';
  }
  const mineOf = (state) => state.shops.find((s) => s.mine);

  // ---------- 그림과 같은 수 ----------
  // 손님이 모이는 동안(view.counts)에는 그림에 간 수를 그대로 쓴다. 패널과 그림이 다르게 말하지 않게
  function countOf(st, view, id) {
    const c = view && view.counts;
    if (c && typeof c[id] === 'number') return c[id];
    return L().count(st, id);
  }
  // 약속은 찼는데 이웃이 모자란 가게: {id: 모자란 이웃 수}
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
  // 약속할 수 없는 휴대폰: 가게 화면의 상태가 아직 없거나, 16시 전이거나, 가게 화면이 닫혔다. 기다리는 카드만 둔다
  const roomWaiting = (room) => room.mode === 'guest' && (!roomReady(room) || roomEarly(room) || room.status === 'gone');
  function roomLineText(room) {
    const R = T().room;
    return { connecting: R.connecting, lost: R.lost, gone: R.gone }[room.status] || '';
  }

  // 연결이 끊겼거나 방금 누른 것이 가게에 닿지 않았을 때의 한 줄. 별일 없으면 빈 글
  const roomNews = (room) => roomLineText(room) || (room.missed ? T().room.missed : '');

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

  // ---------- 약속 막대 ----------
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

  // ---------- 화면: 처음 ----------
  function buildIntro(act) {
    const c = T().intro;
    const { title } = head('', c.title, true);
    const whyId = nid('why');
    // 제목과 짧은 문장 몇 줄 (무엇이 다른가요, 성수 가게에 물어봤어요)
    const words = (t, lines) => {
      const id = nid('words');
      return h('section', { class: 'words', 'aria-labelledby': id },
        h('h2', { class: 'h3', id, text: t }), lines.map((x) => ht('p', { class: 'fine' }, x)));
    };
    const asked = A.survey ? A.survey.lines() : [];
    const contacts = A.survey && A.survey.contactSummary ? A.survey.contactSummary() : null;
    const actual = h('button', { type: 'button', class: 'btn-text intro-real', on: { click: act.nights } },
      icon('doc'), h('span', { text: c.nights }), h('span', { 'aria-hidden': 'true', text: '→' }));
    const el = h('div', { class: 'screen screen-intro' },
      title,
      ht('p', { class: 'lead' }, c.body),
      ht('p', { class: 'fine' }, c.virtual),
      actual,
      h('section', { class: 'why', 'aria-labelledby': whyId },
        h('h2', { class: 'h2', id: whyId, text: c.whyTitle }),
        h('ul', { class: 'facts' }, c.why.map((w) => h('li', { class: 'fact' },
          h('p', { class: 'fact-big num', text: w.big }),
          ht('p', { class: 'fact-text' }, w.text)))),
        h('p', { class: 'source' }, tag(T().tag.real, 'real'), ' ', ht('span', {}, c.whySource))),
      asked.length ? words(T().survey.title, asked) : null,
      contacts ? words('성수 가게에 연락해 봤어요', [
        contacts.asOf + ' 기준, 전화 ' + contacts.tried + '곳 중 ' + contacts.answered +
        '곳이 응답했어요. 통화 응답만으로 참여 의향을 판단할 수 없어 상인회와 함께 모집하는 방식을 검토하고 있어요.'
      ]) : null,
      words(c.diffTitle, c.diff),
      h('button', { type: 'button', class: 'btn-text', on: { click: act.sources } }, icon('doc'), h('span', { text: T().header.sources })));
    // 두 체험 경로는 스크롤해도 보이게 둔다.
    return {
      el, title,
      update() {},
      bar() { return { side: { text: '현장 QR로 다 같이 켜기', run: act.live }, main: { text: c.start, run: act.start } }; }
    };
  }

  // ---------- 화면: 16시 조건 ----------
  function buildCondition(act, state) {
    const c = T().condition;
    const TR = S().TRADES;
    const { title } = head('', c.title);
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
    const rate = group('방문율 가정', [{ kind: 'seg seg-fill',
      options: S().VISIT_RATES.map((v, i) => ({ value: v, text: ['보수적', '기본', '목표'][i] + ' ' + Math.round(v * 100) + '%' })),
      onChange: (v) => act.setMy({ visitRate: v })
    }], 'choice-rate');
    const stay = group(c.stayer, [
      { options: [{ value: 'owner', text: c.owner }, { value: 'staff', text: c.employee }], onChange: (v) => act.setMy({ stayer: v }) },
      { label: c.peopleLabel, options: [1, 2].map((n) => ({ value: n, text: c.people(n) })), onChange: (v) => act.setMy({ people: v }) }
    ], 'choice-stay');

    // 소품점: 결제 1건 금액과 원가 비율을 직접 넣는다
    function field(labelText, unit, mode, hintText, read) {
      const id = nid('in');
      const input = h('input', { id, class: 'input num', type: 'text', inputmode: mode, required: true,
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
    const empty = ht('p', { class: 'calc-empty' }, c.goodsEmpty);

    const stepM = stepper({ label: c.pledges, lessText: c.less, moreText: c.more,
      onLess: () => act.setCondition({ m: mineOf(cur).m - 1 }), onMore: () => act.setCondition({ m: mineOf(cur).m + 1 }) });
    const stepK = stepper({ label: c.neighbors, lessText: c.less, moreText: c.more,
      onLess: () => act.setCondition({ k: mineOf(cur).k - 1 }), onMore: () => act.setCondition({ k: mineOf(cur).k + 1 }) });
    const sugMark = tag('', 'plain');
    const sugBtn = h('button', { type: 'button', class: 'btn-chip', on: { click: act.useSuggestion } }, c.toSuggested);
    stepM.slot.append(sugMark, sugBtn);
    const meMark = tag('', 'plain');
    stepK.slot.append(meMark);

    const basisList = h('ul', { class: 'basis-list' });
    const basis = h('details', { class: 'basis' }, h('summary', {}, h('span', { text: c.basisTitle }), icon('chevron')), basisList);

    // 고르기, 계산, 조건 순서. 노트북 한 화면에 조건(약속, 이웃)까지 들어가게 한다
    const steps = h('div', { class: 'steppers' }, stepM.el, stepK.el);
    const hadPledges = Object.keys(state.pledges).length > 0;
    const resetNote = h('p', { class: 'fine form-note' });
    const el = h('div', { class: 'screen screen-condition' },
      eyebrow, title, resetNote,
      h('div', { class: 'choices' }, trade.el, h('div', { class: 'choice-row' }, staff.el, stay.el), rate.el),
      goods, calc, empty,
      steps,
      basis);

    let cur = state;
    let lastBasis = '';
    function update(st) {
      cur = st;
      const my = st.my;
      const mine = mineOf(st);
      const r = S().calc(my);
      setText(eyebrowText, c.eyebrow(L().label(mine)));
      trade.rs[0].set(my.trade);
      staff.rs[0].set(my.big ? 'big' : 'small');
      stay.rs[0].set(my.stayer);
      stay.rs[1].set(my.people);
      rate.rs[0].set(my.visitRate);
      const isGoods = my.trade === 'goods';
      const allowed = r.ready && !r.over;
      show(resetNote, hadPledges);
      if (hadPledges) setText(resetNote, Object.keys(st.pledges).length
        ? '설정을 바꾸면 이전 약속을 지우고 새로 시작해요.'
        : '새 시연이에요. 이전 약속은 옮기지 않았어요.');
      show(steps, allowed);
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
          put(sug, '방문율 ' + Math.round(r.visitRate * 100) + '%라면 약속 ' + T().num(r.required) +
            '건이 필요해요. 시연 한도 ' + S().MAX_PLEDGES + '건으로는 인건비가 ' +
            T().won(r.shortfall) + ' 부족해요. 입력값을 확인하거나 다른 업종을 골라 주세요.');
        } else {
          put(sug, c.suggest(r.pledges, r.visitRate));
        }
        show(compare, r.visitRate !== S().DEFAULT_VISIT_RATE);
        if (r.visitRate !== S().DEFAULT_VISIT_RATE) put(compare, '인건비를 ' + T().won(r.wageMax) +
          '으로 보면 방문율 30%에서는 약속 ' + T().num(r.pledgesAt30) + '건이 필요해요.');
      }
      stepM.set(c.pledgesValue(mine.m), mine.m > L().M_MIN, mine.m < L().M_MAX);
      stepK.set(c.neighborsValue(mine.k), mine.k > L().K_MIN, mine.k < L().K_MAX);
      const same = allowed && mine.m === r.pledges;
      setText(sugMark, allowed ? c.suggested(r.pledges) : '');
      show(sugMark, same);
      show(sugBtn, allowed && !same);
      setText(meMark, typeof c.withMe === 'function' ? c.withMe(mine.k + 1) : '');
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
        const message = !r.ready ? '결제액과 원가를 확인해 주세요' : r.over ? '시연 한도를 넘었어요' : '';
        return { main: { text: message || c.submit, disabled: !!message, run: act.submit } };
      }
    };
  }

  // 지금 판정하면 어떻게 되는지 한 줄로. 손님이 모이는 동안에는 바뀌는 예상 대신 '모이는 중'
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
    const alone = h('button', { type: 'button', class: 'btn btn-soft' }, T().room.alone);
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

  // ---------- 화면: 17시 약속, 손님 ----------
  function buildGuest(act) {
    const g = T().guest;
    const R = T().room;
    const { eyebrow, title } = head(g.eyebrow, g.title);
    const SP = L().SPOTS;
    const TR = S().TRADES;
    const spotId = nid('lab');
    const wantId = nid('lab');
    const spot = radios({ kind: 'chips', labelledby: spotId, options: Object.keys(SP).map((k) => ({ value: k, text: SP[k].name })), onChange: act.setSpot });
    const want = radios({ kind: 'chips', labelledby: wantId, options: Object.keys(TR).map((t) => ({ value: t, text: TR[t].name })).concat([{ value: 'all', text: g.all }]), onChange: act.setWant });
    // 휴대폰 손님은 처음 화면을 보지 않았다. 가게가 가상이라는 것을 맨 위에서 한 번 말한다
    const roomNote = ht('p', { class: 'fine room-note', hidden: true }, R.note);
    // 제목 아래 한 줄: 어떤 순서로 보여 주는지. 고른 칩에 따라 바뀐다
    const recLine = h('p', { class: 'sub' });

    // 가게 화면에서 아직 상태가 오지 않았거나 16시 전이면 기다리는 카드만 둔다
    const waitTitle = h('h1', { class: 'title', tabindex: '-1', text: R.waitTitle });
    const waitText = h('p', { class: 'wait-text', role: 'status' });
    const waitAlone = h('button', { type: 'button', class: 'btn btn-soft' }, R.alone);
    waitAlone.addEventListener('click', (e) => { if (!blocked(waitAlone, e)) act.alone(); });
    const waitCard = h('section', { class: 'wait-card', hidden: true }, waitTitle, waitText, waitAlone);

    const list = h('ul', { class: 'rows' });
    const othersList = h('ul', { class: 'rows' });
    const others = h('details', { class: 'more' }, h('summary', {}, h('span', { text: g.others }), icon('chevron')), othersList);
    const dinnerList = h('ul', { class: 'dinner-list' });
    const dinnerId = nid('din');
    const soloNote = ht('p', { class: 'fine' }, R.note);
    const filters = h('div', { class: 'filters' },
      h('div', { class: 'filter' }, h('p', { class: 'filter-label', id: spotId, text: g.here }), spot.el),
      h('div', { class: 'filter' }, h('p', { class: 'filter-label', id: wantId, text: g.trade }), want.el));
    const dinner = h('section', { class: 'dinner', 'aria-labelledby': dinnerId },
      h('h2', { class: 'h3', id: dinnerId, text: g.dinner }), dinnerList, ht('p', { class: 'fine' }, g.dinnerNote));
    const rules = h('div', { class: 'rules' }, soloNote, ht('p', { class: 'fine' }, g.rules), ht('p', { class: 'fine' }, g.privacy));

    // 목록을 제목 바로 아래에 둔다. 작은 휴대폰에서도 첫 가게의 '갈게요'가 스크롤 없이 보이게
    const el = h('div', { class: 'screen screen-guest' },
      eyebrow, title, roomNote, recLine,
      list, filters, others, dinner, rules, waitCard);
    const parts = [eyebrow, title, recLine, list, filters, others, dinner, rules];

    const rows = new Map();
    function makeRow(id) {
      const name = h('span', { class: 'row-name' });
      const dist = h('span', { class: 'row-dist' });
      const count = h('span', { class: 'row-count num' });
      const miss = h('span', { class: 'row-miss' });
      const bar = meterBar();
      const slot = h('p', { class: 'row-slot', hidden: true });
      const btn = h('button', { type: 'button', class: 'btn btn-row' });
      // 누른 뒤 위의 줄이 줄거나 늘어도 이 단추가 손가락 아래에 남도록 목록을 맞춘다
      btn.addEventListener('click', (e) => {
        if (!r.run || blocked(btn, e)) return;
        const sc = btn.closest('.panel-scroll');
        const y0 = btn.getBoundingClientRect().top;
        r.run();
        if (sc && document.contains(btn)) {
          const dy = btn.getBoundingClientRect().top - y0;
          if (Math.abs(dy) >= 1) sc.scrollTop += dy;
        }
      });
      const r = { id, name, dist, count, miss, bar, slot, btn, run: null, slotKey: '',
        el: h('li', { class: 'row', 'data-shop': id },
          h('div', { class: 'row-main' },
            h('p', { class: 'row-head' }, name, dist),
            h('p', { class: 'row-meter' }, count, miss),
            bar.el,
            slot),
          h('div', { class: 'row-act' }, btn)) };
      return r;
    }
    function fillRow(r, d, anyMine, off) {
      setText(r.name, d.label);
      setText(r.dist, d.distance === null ? '' : g.distance(d.distance, d.minutes));
      show(r.dist, d.distance !== null);
      setText(r.count, g.count(d.count, d.m));
      setText(r.miss, stateText(d.count, d.m, d.short));
      flag(r.miss, 'is-short', d.count >= d.m && d.short > 0);
      r.bar.set(d.count, d.m);
      flag(r.el, 'is-mine', d.mine);
      // 표시가 있는 줄만 그 한 줄만큼 자리를 쓴다
      const slotKey = d.mine ? 'mine' : d.helps > 0 ? 'helps' + d.helps : '';
      if (slotKey !== r.slotKey) {
        r.slotKey = slotKey;
        r.slot.replaceChildren(...(d.mine ? [lightMark(g.going)] : d.helps > 0 ? [lightMark(g.lights(d.helps))] : []));
        show(r.slot, slotKey !== '');
      }
      const kind = d.mine ? 'cancel' : anyMine ? 'move' : 'go';
      setText(r.btn, { cancel: g.cancel, move: g.move, go: g.go }[kind]);
      setAttr(r.btn, 'aria-label', d.label + ' ' + { cancel: g.cancel, move: g.move, go: g.go }[kind]);
      // 연결이 끊긴 동안에는 눌러도 가게에 닿지 않는다. 단추를 흐리게 두고 받지 않는다
      setAttr(r.btn, 'aria-disabled', off ? 'true' : null);
      flag(r.btn, 'btn-go', kind === 'go');
      flag(r.btn, 'btn-soft', kind === 'move');
      flag(r.btn, 'btn-quiet', kind === 'cancel');
      arm(r.btn, kind);
      r.run = off ? null : kind === 'cancel' ? act.cancel : () => act.pledge(d.id);
    }
    function syncList(ul, data, anyMine, off) {
      data.forEach((d, i) => {
        let r = rows.get(d.id);
        if (!r) { r = makeRow(d.id); rows.set(d.id, r); }
        fillRow(r, d, anyMine, off);
        if (ul.children[i] !== r.el) ul.insertBefore(r.el, ul.children[i] || null);
      });
      while (ul.children.length > data.length) ul.removeChild(ul.lastChild);
    }
    let dinnerKey = '';
    let waiting = false;
    function update(st, view) {
      const room = roomOf(view);
      const guestRoom = room.mode === 'guest';
      waiting = roomWaiting(room);
      show(waitCard, waiting);
      parts.forEach((p) => show(p, !waiting));
      show(roomNote, guestRoom && !waiting);
      show(soloNote, !guestRoom);
      if (waiting) {
        const gone = room.status === 'gone';
        put(waitTitle, gone ? R.gone : R.waitTitle);
        put(waitText, gone ? R.goneBody : !roomReady(room) ? (roomLineText(room) || R.connecting) : R.early);
        show(waitAlone, gone);
        arm(waitAlone, room.status || '');
        return;
      }
      setText(eyebrow, guestRoom ? R.joined : g.eyebrow);
      const rec = recommendRows(st, view);
      const anyMine = rec.list.concat(rec.others).some((d) => d.mine);
      spot.set(st.spot);
      want.set(st.want);
      put(recLine, g.recommend(st.want === 'all' || !TR[st.want] ? '' : TR[st.want].name, st.spot !== 'sns'));
      // 다른 줄로 옮겨 가는 가게가 있으면 먼저 빼낸다
      const inList = new Set(rec.list.map((d) => d.id));
      Array.from(othersList.children).forEach((li) => { if (inList.has(li.getAttribute('data-shop'))) othersList.removeChild(li); });
      const off = guestRoom && room.status !== 'open';
      syncList(list, rec.list, anyMine, off);
      syncList(othersList, rec.others, anyMine, off);
      show(others, rec.others.length > 0);
      const dk = JSON.stringify(rec.dinner);
      if (dk !== dinnerKey) {
        dinnerKey = dk;
        dinnerList.replaceChildren(...rec.dinner.map((d) => h('li', { class: 'dinner-row' },
          h('span', { class: 'dinner-name', text: d.name }),
          d.here ? tag(g.hereNow, 'here') : d.distance === null ? null : h('span', { class: 'row-dist', text: g.distance(d.distance, d.minutes) }))));
      }
    }
    return {
      el, update,
      get title() { return waiting ? waitTitle : title; },
      bar(st, view) {
        if (waiting) return {};
        return Object.assign({ status: meterBarOf(st, view) }, judgeBar(act, view));
      }
    };
  }

  // 추천 목록. 수는 그림과 같은 view.counts에서, 이웃 부족은 neighborsShort에서 온다
  function recommendRows(st, view) {
    const c = view && view.counts ? view.counts : undefined;
    const rec = L().recommend(st, view.visitor, c);
    const sm = shortMap(st, view);
    const fix = (d) => {
      const o = Object.assign({}, d);
      if (c) {
        o.count = countOf(st, view, d.id);
        o.missing = Math.max(0, d.m - o.count);
        o.helps = 0;
      }
      o.short = typeof d.short === 'number' && !c ? d.short : (sm[d.id] || 0);
      return o;
    };
    return { list: rec.list.map(fix), others: rec.others.map(fix), dinner: rec.dinner };
  }

  // ---------- 화면: 17시 약속, 가게 ----------
  function buildShop(act) {
    const s = T().shop;
    const c = T().condition;
    const { eyebrow, title } = head('', '');
    const big = h('p', { class: 'mine-big num' });
    const bulbs = bulbRow('mine-bulbs');
    const mineCount = h('div', { class: 'mine-count', 'data-shop': 'A' },
      h('p', { class: 'mine-label', 'aria-hidden': 'true', text: c.pledges }), big, bulbs.el);

    // QR 카드는 휴대폰이 들어올 수 있을 때(가게가 방을 열었을 때)만 있다
    const qrId = nid('qr');
    const qrImg = h('div', { class: 'qr-img' });
    const qrLive = h('p', { class: 'qr-live', 'aria-live': 'polite' });
    const qrBig = h('button', { type: 'button', class: 'btn btn-soft qr-big' }, s.qrBig);
    qrBig.addEventListener('click', () => openBoard(qrBig));
    const qr = h('section', { class: 'card-box qr', 'aria-labelledby': qrId, hidden: true },
      h('h2', { class: 'h3', id: qrId, text: s.qrTitle }),
      h('div', { class: 'qr-row' }, qrImg, h('div', { class: 'qr-text' }, ht('p', { class: 'fine' }, s.qrBody), qrLive, qrBig)));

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

    const el = h('div', { class: 'screen screen-shop' }, eyebrow, title, mineCount, qr, lower, nb);
    const nbRows = new Map();
    let cur = null;
    let svgKey = '';
    function update(st, view) {
      cur = st;
      const mine = mineOf(st);
      const n = countOf(st, view, mine.id);
      const label = L().label(mine);
      setText(eyebrow, s.eyebrow(label));
      put(title, s.title(n, mine.m));
      setText(big, n + '/' + mine.m);
      setAttr(mineCount, 'aria-label', s.count(n, mine.m));
      setAttr(mineCount, 'role', 'group');
      bulbs.set(Math.min(n, mine.m), mine.m);
      const room = roomOf(view);
      const hosting = room.mode === 'host' && !!room.svg;
      show(qr, hosting);
      if (hosting && svgKey !== room.svg) {
        svgKey = room.svg;
        qrImg.replaceChildren(svgNode(room.svg));
      }
      // 발표하는 노트북의 연결이 끊기면 여기서 바로 알 수 있게 한다
      put(qrLive, !hosting ? '' : room.status === 'lost' ? T().room.lost : room.people > 0 ? s.qrLive(room.people) : '');
      stepM.set(c.pledgesValue(mine.m), mine.m > L().M_MIN, false);
      stepK.set(c.neighborsValue(mine.k), mine.k > L().K_MIN, false);
      const sm = shortMap(st, view);
      st.shops.filter((x) => !x.mine).forEach((x) => {
        let r = nbRows.get(x.id);
        if (!r) {
          const bar = meterBar();
          r = { name: h('span', { class: 'row-name' }), cond: h('span', { class: 'nb-cond' }), count: h('span', { class: 'row-count num' }), miss: h('span', { class: 'row-miss' }), bar };
          r.el = h('li', { class: 'nb', 'data-shop': x.id }, h('p', { class: 'nb-head' }, r.name, h('span', { class: 'nb-now' }, r.count, r.miss)), bar.el, r.cond);
          nbRows.set(x.id, r);
          nbList.appendChild(r.el);
        }
        const k = countOf(st, view, x.id);
        setText(r.name, L().label(x));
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

  // ---------- 20시 30분 판정 ----------
  function roundItem(state, r, lit) {
    const J = T().judge;
    const li = h('li', { class: 'round' },
      h('p', { class: 'round-head' }, h('span', { class: 'round-n', text: J.round(r.n) }), h('span', { class: 'round-what', text: J.checking(r.on.length) })));
    if (r.failed.length) {
      li.appendChild(h('ul', { class: 'round-fails' }, r.failed.map((f) => h('li', { class: 'round-fail' },
        h('span', { class: 'round-shop', text: labelOf(state, f.id) }),
        h('span', { class: 'round-why', text: L().shortReason(f) })))));
    } else {
      li.appendChild(h('p', { class: 'round-ok' + (lit ? ' is-lit' : '') }, lit ? bulb() : null, h('span', { text: J.allOk(r.on.length) })));
    }
    return li;
  }
  // 화면 읽기에 들려줄 한 줄: 몇 차, 빠지는 가게와 까닭
  function roundSpeech(state, r) {
    const J = T().judge;
    const what = r.failed.length
      ? r.failed.map((f) => labelOf(state, f.id) + ' ' + L().shortReason(f)).join(', ')
      : J.allOk(r.on.length);
    return J.round(r.n) + '. ' + what + '.';
  }
  function roundsEnd(j) {
    const last = j.rounds[j.rounds.length - 1];
    return !last || last.failed.length ? h('li', { class: 'round round-none' }, h('p', { class: 'round-ok', text: T().judge.none })) : null;
  }

  function buildPlay(act) {
    const r = T().result;
    const { title } = head('', r.eyebrow);
    const list = h('ol', { class: 'rounds rounds-live' });
    const el = h('div', { class: 'screen screen-play' }, title, list);
    let shown = 0;
    return {
      el, title,
      update(st, view) {
        const j = st.result || L().judge(st);
        const want = Math.min(j.rounds.length, view.play ? view.play.shown : j.rounds.length);
        const said = [];
        while (shown < want) {
          list.appendChild(roundItem(st, j.rounds[shown], j.lit));
          said.push(roundSpeech(st, j.rounds[shown]));
          shown += 1;
          if (shown === j.rounds.length) {
            const end = roundsEnd(j);
            if (end) {
              list.appendChild(end);
              said.push(T().judge.none);
            }
          }
        }
        if (said.length) announce(said.join(' '));
      },
      bar() { return { main: { text: T().judge.skip, run: act.skip } }; }
    };
  }

  function buildResult(act) {
    const r = T().result;
    const { eyebrow, title } = head(r.eyebrow, '');
    const body = h('p', { class: 'lead' });
    const status = roomStatus(act);
    const retry = h('button', { type: 'button', class: 'btn btn-soft', on: { click: act.retry } }, r.retry);
    const nTitle = h('p', { class: 'notice-title' });
    const nBody = h('p', { class: 'notice-body' });
    const appMark = h('span', { class: 'notice-app', 'aria-hidden': 'true' }, [0, 1, 2, 3, 4].map(() => bulb()));
    const notice = h('figure', { class: 'notice' },
      h('div', { class: 'notice-card' },
        h('p', { class: 'notice-top' }, appMark, h('span', { class: 'notice-name', text: A.brand ? A.brand.name : '' }), h('span', { class: 'notice-time', text: r.noticeTime })),
        nTitle, nBody),
      ht('figcaption', { class: 'fine' }, r.noticeNote));
    const whyId = nid('why');
    const rounds = h('ol', { class: 'rounds' });
    const why = h('section', { class: 'why-rounds', 'aria-labelledby': whyId },
      h('h2', { class: 'h3', id: whyId, text: r.why }), rounds, ht('p', { class: 'fine' }, r.rule));
    const offId = nid('off');
    const offList = h('ul', { class: 'off-list' });
    const off = h('section', { class: 'off', 'aria-labelledby': offId }, h('h2', { class: 'h3', id: offId, text: r.notOpen }), offList);
    const visitTitle = h('h2', { class: 'h3' });
    const visitStep = h('p', { class: 'visit-step', role: 'status' });
    const depart = h('button', { type: 'button', class: 'btn btn-go', on: { click: act.depart } }, '지금 출발해요');
    const check = h('button', { type: 'button', class: 'btn btn-go', on: { click: act.checkIn } }, '매장 도착 QR 체크인 체험');
    const visit = h('section', { class: 'visit-card', hidden: true },
      h('div', { class: 'visit-head' }, visitTitle, tag('체험', 'virtual')),
      visitStep, depart, check,
      h('p', { class: 'fine', text: '무료 약속 후 출발을 다시 묻고 도착하면 배지를 주는 방식이에요. 실제 위치 확인이나 알림 발송은 없어요.' }));
    const nearby = h('details', { class: 'nearby', hidden: true },
      h('summary', {}, h('span', { text: '지금 열려 있는 인근 심야 매장 보기 · 예시' }), icon('chevron')),
      h('p', { class: 'fine', text: '늦게까지 여는 가상의 가게예요. 실제 영업 정보는 따로 확인해 주세요.' }),
      h('ul', {}, ['골목 입구 커피점 · 도보 3분 · 자정까지', '역 앞 국숫집 · 도보 6분 · 새벽 1시까지'].map(t => h('li', { text: t }))));
    const el = h('div', { class: 'screen screen-result' }, eyebrow, title, body, status.el, notice, visit, nearby, h('div', { class: 'actions' }, retry), why, off);
    let key = '';
    return {
      el, title,
      update(st, view) {
        const j = st.result || L().judge(st);
        flag(el, 'is-lit', j.lit);
        flag(notice, 'is-lit', j.lit);
        const guestRoom = inGuestRoom(view);
        show(retry.parentNode, !guestRoom);
        status.set(view);
        put(title, j.lit ? r.litTitle(j.open.length) : r.offTitle);
        if (j.lit) put(body, r.litBody);
        else {
          const near = L().closest(st);
          const items = near && near.total > 0 ? near.adds.map((a) => r.closestItem(labelOf(st, a.id), a.n)).join(', ') : '';
          put(body, near && near.total > 0 ? r.closest(items, near.open) : r.closestFar);
        }
        const nt = L().notice(st, st.role, view.visitor);
        put(nTitle, nt.title);
        put(nBody, nt.body);
        const chosen = st.pledges[view.visitor];
        const going = st.role === 'guest' && j.open.includes(chosen);
        show(visit, going);
        show(nearby, !j.lit || (st.role === 'guest' && !!chosen && !going));
        if (going) {
          const done = view.visit === 'arrived';
          const moving = view.visit === 'departed';
          const active = document.activeElement;
          flag(visit, 'visit-done', done);
          setText(visitTitle, done ? '성수 골목 단골 배지 +1' : labelOf(st, chosen) + ' 방문 약속');
          setText(visitStep, done ? '도착 확인 완료 · 다음 방문 우선 알림 예시' :
            moving ? '출발을 확인했어요. 이제 매장에 도착했다고 가정해 보세요.' : '약속한 가게에 갈 수 있나요?');
          show(depart, !moving && !done);
          show(check, moving);
          if (active === depart && moving) check.focus({ preventScroll: true });
          if (active === check && done) { visitTitle.tabIndex = -1; visitTitle.focus({ preventScroll: true }); }
        }
        Array.from(appMark.children).forEach((b, i) => flag(b, 'is-lit', j.lit && i < Math.min(5, j.open.length)));
        const k = JSON.stringify(j) + st.role;
        if (k === key) return;
        key = k;
        rounds.replaceChildren(...j.rounds.map((x) => roundItem(st, x, j.lit)));
        const end = roundsEnd(j);
        if (end) rounds.appendChild(end);
        const closed = st.shops.filter((x) => j.open.indexOf(x.id) < 0);
        show(off, closed.length > 0);
        offList.replaceChildren(...closed.map((x) => h('li', { class: 'off-row' },
          h('span', { class: 'row-name', text: L().label(x) }),
          ht('span', { class: 'off-why' }, j.off[x.id] ? L().longReason(j.off[x.id]) : ''))));
      },
      // 방에 들어온 휴대폰은 보고서를 가게 화면이 열 때 함께 본다
      bar(st, view) {
        if (inGuestRoom(view)) return { wait: T().room.waitReport };
        return { main: { text: r.report, run: act.report } };
      }
    };
  }

  // ---------- 다음 날 보고서 ----------
  function buildReport(act) {
    const host = h('div', { class: 'report-host' });
    const status = roomStatus(act);
    const fallbackTitle = h('h1', { class: 'title', tabindex: '-1', text: T().report.title });
    const el = h('div', { class: 'screen screen-report' }, status.el, host);
    function unavailable(st, guestRoom) {
      // 기록 파일이 없을 때에도 체험한 밤의 결과와 성수 기록을 구분한다.
      const content = [fallbackTitle];
      if (st.result) {
        const n = L().night(st);
        content.push(h('p', { class: 'need', text: '가상 골목 · 점등 ' + n.openCount + '곳 · 약속 ' + n.pledgesTotal + '건' }));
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
        const guestRoom = inGuestRoom(view);
        if (st === last && guestRoom === lastRoom) return;
        last = st;
        lastRoom = guestRoom;
        drawn = false;
        if (A.nights && Array.isArray(A.nights.nights) && A.nights.nights.length &&
            A.report && typeof A.report.render === 'function') {
          try {
            // 실제 밤만 보러 왔으면 마지막 단추 대신 아래 버튼 줄의 '직접 켜 보기'가 다음 길이다
            const again = guestRoom ? act.alone : st.result ? act.again : null;
            const o = { state: st, owner: !guestRoom, onPayments: act.payments, onAgain: again, onSources: act.sources };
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
        if (drawn) return st.result || inGuestRoom(view) ? {} : { main: { text: T().intro.start, run: act.start } };
        return inGuestRoom(view) ? { main: { text: T().room.alone, run: act.alone } } : { main: { text: T().report.again, run: act.again } };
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
    if (state.phase === 'pledge' && view.live) return 'live';
    if (state.phase === 'pledge') return 'pledge-' + state.role;
    if (state.phase === 'result') return view.play ? 'play' : 'result';
    return state.phase;
  }
  const builders = {
    intro: buildIntro, condition: buildCondition, 'pledge-guest': buildGuest, 'pledge-shop': buildShop,
    live: (actions, st, v) => A.live.create(actions, st, v),
    play: buildPlay, result: buildResult, report: buildReport
  };

  function init(root, actions) {
    act = actions;
    const H = T().header;
    // 머리줄
    const mark = h('span', { class: 'mark', 'aria-hidden': 'true' }, [0, 1, 2, 3, 4].map(() => bulb()));
    // 가게에서 손님으로 넘어가면 흰 바탕이 옆 칸으로 미끄러져 바뀐 것이 보인다
    const role = radios({ kind: 'seg seg-night seg-even', label: H.roleLabel, options: [{ value: 'shop', text: H.shop }, { value: 'guest', text: H.guest }], onChange: (v) => act.role(v) });
    // 좁은 화면에서는 글을 숨기고 아이콘만 보인다. 이름은 aria-label이 지킨다
    const restart = h('button', { type: 'button', class: 'top-btn', 'aria-label': H.restart, on: { click: () => act.restart() } }, icon('restart'), h('span', { class: 'top-btn-text', 'aria-hidden': 'true', text: H.restart }));
    const sources = h('button', { type: 'button', class: 'top-btn', 'aria-label': H.sources, on: { click: () => act.sources() } }, icon('doc'), h('span', { class: 'top-btn-text', 'aria-hidden': 'true', text: H.sources }));
    const context = h('span', { class: 'context-tag', hidden: true });
    const header = h('header', { class: 'top' },
      h('p', { class: 'brand' }, mark, h('span', { class: 'brand-name', text: A.brand ? A.brand.name : '' })),
      h('div', { class: 'top-tools' }, context, role.el, restart, sources));

    // 그림 자리와 그 위의 알약 하나. 그림은 알약 아래부터 가게를 그린다(setInset)
    const sceneHost = h('div', { class: 'scene-host' });
    const I = T().intro;
    // 처음 화면: 평소 밤 | 약속이 모인 밤. 이미 고른 쪽을 눌러도 '만졌다'로 센다
    const swId = nid('sw');
    const introSwitch = radios({ kind: 'seg seg-night seg-even', labelledby: swId, always: true, options: [{ value: 'usual', text: I.before }, { value: 'promise', text: I.after }], onChange: (v) => act.introMode(v) });
    const introPill = h('div', { class: 'pill pill-switch' }, h('span', { class: 'pill-label', id: swId, text: I.caption }), introSwitch.el);
    // 다른 단계: 가상 + 시각 | 무엇을 보여 주는 그림인지 (판정 전에는 '22시 이후 예상', 판정 뒤에는 '22시 이후 골목')
    const capTag = tag(T().tag.virtual, 'night');
    const capText = h('span', { class: 'caption-text num' });
    const capDiv = h('span', { class: 'caption-div', 'aria-hidden': 'true' });
    const capNote = h('span', { class: 'caption-note' });
    const caption = h('p', { class: 'pill caption' }, capTag, capText, capDiv, capNote);
    const overlay = h('div', { class: 'stage-over' }, introPill, caption);
    const card = buildCard();
    // 알약을 그림보다 먼저 두어 Tab이 왼쪽 위의 알약부터 들른다 (겹침 순서는 css z-index가 정한다)
    const stage = h('section', { class: 'stage' }, overlay, sceneHost, card.el);

    // 패널
    const stops = T().timeline.map((t) => {
      const b = h('button', { type: 'button', class: 'stop', on: { click: () => act.phase(t.id) } },
        h('span', { class: 'stop-time', text: t.time }), h('span', { class: 'stop-name', text: t.name }));
      return { id: t.id, el: b };
    });
    const timeline = h('nav', { class: 'timeline' }, h('ol', { class: 'stops' }, stops.map((s) => h('li', {}, s.el))));
    const scroll = h('div', { class: 'panel-scroll' });
    const statusText = h('p', { class: 'status-text', 'aria-live': 'polite' });
    const statusDot = h('span', { class: 'status-dot', 'aria-hidden': 'true' });
    const ghosts = h('div', { class: 'status-ghosts', 'aria-hidden': 'true' });
    const status = h('div', { class: 'status' }, statusDot, h('div', { class: 'status-lines' }, statusText, ghosts));
    const mainBtn = h('button', { type: 'button', class: 'btn btn-main' });
    mainBtn.addEventListener('click', (e) => { if (mainRun && !blocked(mainBtn, e)) mainRun(); });
    const sideBtn = h('button', { type: 'button', class: 'btn btn-soft btn-side' });
    sideBtn.addEventListener('click', (e) => { if (sideRun && !blocked(sideBtn, e)) sideRun(); });
    const wait = h('p', { class: 'wait', role: 'status' });
    const bar = h('div', { class: 'bar' }, status, h('div', { class: 'bar-row' }, sideBtn, mainBtn, wait));
    const board = buildBoard();
    const panel = h('main', { class: 'panel' }, timeline, scroll, board.el, bar);

    const announcer = h('p', { class: 'sr-only', 'aria-live': 'polite' });
    const sheet = buildSheet();
    root.replaceChildren(header, stage, panel, announcer, sheet.el);

    dom = { root, header, context, mark, role, restart, sources, stage, sceneHost, caption, capTag, capText, capDiv, capNote, introSwitch, introPill, overlay, card, board, timeline, stops, scroll, status, statusText, statusDot, ghosts, mainBtn, sideBtn, wait, bar, panel, announcer, sheet, ghostKey: '' };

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
    show(d.bar, !!(b.main || b.wait || b.status));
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
    } else sideRun = null;
    show(d.mainBtn, !!b.main);
    if (b.main) {
      setText(d.mainBtn, b.main.text);
      d.mainBtn.disabled = !!b.main.disabled;
      mainRun = b.main.run;
      arm(d.mainBtn, b.main.text);
    } else mainRun = null;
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
    d.root.setAttribute('data-phase', state.phase);
    d.root.setAttribute('data-role', state.role);
    setAttr(d.root, 'data-room', guestRoom ? 'guest' : null);
    setAttr(d.root, 'data-live', view.live ? 'true' : null);

    // 머리줄. 방에 들어온 휴대폰에는 역할 바꾸기와 처음부터가 없다
    d.role.set(state.role);
    const incomplete = state.phase === 'condition' && !L().canAdvance(state);
    d.role.el.querySelectorAll('button').forEach((b, i) => { b.disabled = incomplete && i === 1; });
    const summary = state.phase === 'report';
    show(d.role.el, !guestRoom && !summary && !view.live);
    show(d.context, summary || !!view.live);
    setText(d.context, summary ? '결과 요약' : '현장 QR');
    show(d.restart, !guestRoom);
    const j = state.result;
    let lit = 0;
    if (state.phase === 'intro') lit = view.introMode === 'promise' ? 5 : 0;
    else if ((state.phase === 'result' && !view.play) || state.phase === 'report') lit = j && j.lit ? Math.min(5, j.open.length) : 0;
    Array.from(d.mark.children).forEach((b, i) => flag(b, 'is-lit', i < lit));

    // 그림 위의 알약. 그림은 언제나 22시 이후의 골목이다.
    // 처음 화면: 평소 밤 | 약속이 모인 밤. 판정 전과 판정 장면: 가상, 시각 | 22시 이후 예상.
    // 판정 뒤: 가상, 시각 | 22시 이후 골목. 보고서: 가상 22시 이후 골목. 실제 밤만 보는 보고서: 22시 이후 골목.
    // 방의 휴대폰이 기다리는 동안에는 시각도 예상도 없다: 가상 22시 이후 골목
    const intro = state.phase === 'intro';
    const report = state.phase === 'report';
    const realOnly = report && !state.result;
    const decided = report || (state.phase === 'result' && !view.play);
    show(d.introPill, intro);
    d.introSwitch.set(view.introMode);
    show(d.caption, !intro);
    show(d.capTag, !intro && !realOnly);
    const still = state.phase === 'pledge' && roomWaiting(roomOf(view));
    show(d.capText, !intro && !report && !still);
    show(d.capDiv, !intro && !report && !still);
    setText(d.capText, report ? '' : view.clock || '');
    setText(d.capNote, decided || still ? T().intro.caption : T().scene.forecast);

    // 시간표. 처음 화면과, 처음 화면에서 바로 온 '성수의 실제 밤'에는 아직 하룻밤의 단계가 없다
    show(d.timeline, !intro && !guestRoom && !realOnly && !view.live);
    const order = T().timeline.map((t) => t.id);
    const at = order.indexOf(state.phase);
    d.stops.forEach((s, i) => {
      s.el.disabled = incomplete && s.id !== 'condition';
      setAttr(s.el, 'aria-current', i === at ? 'step' : null);
      flag(s.el, 'is-past', i < at);
      flag(s.el, 'is-now', i === at);
    });

    // 화면
    const key = screenKeyOf(state, view);
    let fresh = false;
    if (key !== screenKey) {
      if (screen && screen.destroy) screen.destroy();
      screenKey = key;
      screen = builders[key](act, state, view);
      d.scroll.replaceChildren(screen.el);
      d.scroll.scrollTop = 0;
      // 아주 작은 창에서는 문서가 스크롤한다. 새 화면은 맨 위에서 연다
      if (window.scrollY > 0) window.scrollTo(0, 0);
      fresh = true;
    }
    screen.update(state, view);
    updateBar(state, view);

    // 큰 QR 판은 가게의 17시 화면에서 방을 열고 있을 때만
    const room = roomOf(view);
    if (d.board.isOpen() && !(['pledge-shop', 'live'].includes(key) && room.mode === 'host' && room.svg)) d.board.close(false);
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
    const tab = dom.scroll.querySelector('[data-report-tab="shop"]');
    if (tab && tab.getAttribute('aria-selected') !== 'true') tab.click();
    const latest = dom.scroll.querySelector('.rp-nights .rp-chip:last-child');
    if (latest && latest.getAttribute('aria-pressed') !== 'true') latest.click();
    const want = T().report.realTitle;
    const hit = dom.scroll.querySelector('[data-report-section="data"]') ||
      Array.from(dom.scroll.querySelectorAll('h1, h2, h3')).find((e) => e.textContent.indexOf(want) >= 0);
    if (!hit) return;
    const box = dom.scroll.getBoundingClientRect();
    const dy = hit.getBoundingClientRect().top - box.top - 16;
    // 가상 부분이 없어 실제 기록이 이미 첫 화면 위쪽에 있으면 굴리지 않는다. 보고서 제목이 가려지지 않게 한다
    if (dy < 0 || dy > box.height / 3) dom.scroll.scrollTop += dy;
    if (!hit.hasAttribute('tabindex')) hit.setAttribute('tabindex', '-1');
    hit.focus({ preventScroll: true });
  }

  // ---------- 큰 QR 판 ----------
  // 발표 때 방 전체가 보는 판. 넓은 화면에서는 패널 칸이 밤색 판이 되고, 휴대폰에서는 아래 버튼 줄 위를 다 덮는다
  function openBoard(back) {
    if (!dom || !lastView) return;
    const room = roomOf(lastView);
    if (!(['pledge-shop', 'live'].includes(screenKey) && room.mode === 'host' && room.svg)) return;
    if (screenKey === 'live' && screen.el.getAttribute('data-connection') === 'fallback') return;
    dom.board.open(back);
  }
  function buildBoard() {
    const s = T().shop;
    const titleId = nid('board');
    const title = h('h2', { class: 'board-title', id: titleId, tabindex: '-1', text: s.qrBigTitle });
    const close = h('button', { type: 'button', class: 'btn-text board-close' }, T().header.close);
    const img = h('div', { class: 'board-card' });
    const count = h('p', { class: 'board-count num' });
    const body = h('p', { class: 'board-body', role: 'status' });
    const el = h('section', { class: 'board', 'aria-labelledby': titleId, hidden: true },
      h('div', { class: 'board-head' }, h('div', { class: 'board-words' }, title, body), close),
      h('div', { class: 'board-qr' }, img),
      count);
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
        if (lastState) api.update(lastState, lastView);
        title.focus({ preventScroll: true });
      },
      close(restore) {
        if (el.hidden) return;
        el.hidden = true;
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
        const phones = Number.isInteger(room.phones) ? room.phones : 0;
        setText(count, s.qrCount(room.people > 0 ? room.people : 0, phones));
        put(body, room.status === 'lost' ? T().room.lost : view.live
          ? '카페 A ‘갈게요’를 눌러 보세요. ' + view.live.receipt +
            (view.live.demoCount ? ' · 시연용 1건 포함' : '') : s.qrBigBody);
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
      const label = L().label(shop);
      const short = shortMap(state, view)[id] || 0;
      setText(title, label);
      setText(cond, T().shop.condition(shop.k, shop.m));
      setText(count, g.count(n, shop.m));
      setText(miss, stateText(n, shop.m, short));
      flag(miss, 'is-short', n >= shop.m && short > 0);
      bar.set(n, shop.m);
      // 손님이 모이는 동안에는 위의 약속 수와 같은 순간의 가상 손님 수를 보인다 (약속 수에서 직접 누른 약속을 뺀 값)
      const real = Object.keys(state.pledges).filter((v) => state.pledges[v] === id).length;
      setText(crowdV, String(view && view.counts ? Math.max(0, n - real) : shop.crowd));
      setAttr(less, 'aria-disabled', shop.crowd <= 0 ? 'true' : null);
      setAttr(more, 'aria-disabled', shop.crowd >= L().CROWD_MAX ? 'true' : null);
      const guestRoom = inGuestRoom(view);
      show(crowd.parentNode, !guestRoom && !view.live);
      const guest = state.role === 'guest';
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
    init, update, tick, focusTitle, announce, announceTitle, setClock, scrollToReal, inset,
    toggleQR() {
      if (!dom) return;
      if (dom.board.isOpen()) dom.board.close(true);
      else openBoard(dom.scroll.querySelector('.live-qr-card') || document.activeElement);
    },
    closeQR() { if (dom && dom.board.isOpen()) dom.board.close(false); },
    openCard(id, back) {
      if (!dom) return;
      const rows = dom.scroll.querySelectorAll('[data-shop]');
      rows.forEach(row => {
        const hit = row.getAttribute('data-shop') === id;
        flag(row, 'scene-pick', hit);
        if (!hit) return;
        const more = row.closest('details');
        if (more) more.open = true;
        row.scrollIntoView({ block: 'center', inline: 'nearest' });
      });
      dom.card.open(id, back);
    },
    closeCard(restore) {
      if (!dom) return;
      dom.scroll.querySelectorAll('.scene-pick').forEach(row => flag(row, 'scene-pick', false));
      dom.card.close(restore);
    },
    cardId() { return dom ? dom.card.id : null; },
    openSources(opener) { if (dom) dom.sheet.open(opener); },
    screenKey: () => screenKey
  };
  if (typeof module !== 'undefined') module.exports = A.ui;
})(globalThis.Alley = globalThis.Alley || {});
