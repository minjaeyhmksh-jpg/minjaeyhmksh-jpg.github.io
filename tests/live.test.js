'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// 화면과 시계만 대체한다. 네트워크나 실제 Supabase에는 연결하지 않는다.
function fixture() {
  class Element {
    constructor(tag) { this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this._text = ''; this.hidden = false; }
    append(...children) { this.children.push(...children); }
    get lastChild() { return this.children[this.children.length - 1]; }
    get textContent() { return this._text + this.children.map((x) => x.textContent || '').join(''); }
    set textContent(s) { this._text = String(s); this.children = []; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return this.attrs[k]; }
    removeAttribute(k) { delete this.attrs[k]; }
    addEventListener(k, fn) { this.listeners[k] = fn; }
    click() { if (this.listeners.click) this.listeners.click(); }
  }
  let at = 0, seq = 0;
  const timers = new Map();
  const context = {
    document: { createElement: (t) => new Element(t) },
    Date: { now: () => at },
    setTimeout: (fn, delay) => { const id = ++seq; timers.set(id, { fn, when: at + delay }); return id; },
    clearTimeout: (id) => timers.delete(id),
    encodeURIComponent, URL
  };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../js/live.js'), 'utf8'), context);
  return {
    live: context.Alley.live, timers,
    advance(ms) { at += ms; for (const [id, t] of timers) if (t.when <= at) { timers.delete(id); t.fn(); } },
    find(root, cls) {
      if ((root.className || '').split(' ').includes(cls)) return root;
      for (const c of root.children) { const found = this.find(c, cls); if (found) return found; }
      return null;
    }
  };
}
const view = (patch, live) => ({ room: Object.assign({ mode: 'host', status: 'connecting', code: 'ABC234', svg: '<svg></svg>', people: 2, phones: 1 }, patch), live: live || {} });

test('a delayed connection offers a manual fallback, then clears it on recovery', () => {
  const f = fixture();
  const screen = f.live.create({ liveDemo() {} }, {}, view());
  const status = f.find(screen.el, 'live-status');
  const demo = f.find(screen.el, 'live-demo-button');
  assert.equal(status.getAttribute('data-state'), 'connecting');
  assert.equal(demo.disabled, false, 'manual demo is available while connecting');
  f.advance(2999);
  assert.equal(status.getAttribute('data-state'), 'connecting');
  f.advance(1);
  assert.equal(status.getAttribute('data-state'), 'fallback');
  assert.match(status.textContent, /로컬 데모/);
  screen.update({}, view({ status: 'open' }));
  assert.equal(status.getAttribute('data-state'), 'open');
  assert.equal(f.find(screen.el, 'live-demo').getAttribute('data-fallback'), 'false');
  screen.update({}, view({ status: 'lost' }));
  assert.equal(status.getAttribute('data-state'), 'fallback', 'network failure offers fallback immediately');
  screen.destroy();
});

test('received promises, connected sessions, and artificial demo counts stay separate', () => {
  const f = fixture();
  const screen = f.live.create({}, {}, view({ people: 3, phones: 7 }, { realCount: 2, demoCount: 5 }));
  const metrics = f.find(screen.el, 'live-metrics');
  assert.match(metrics.children[0].textContent, /접속한 화면3개/);
  assert.match(metrics.children[1].textContent, /휴대폰 약속2건/);
  assert.match(f.find(screen.el, 'live-demo-count').textContent, /5건/);
  screen.update({}, view({ people: 3, phones: 8 }, { realCount: 3, demoCount: 5 }));
  assert.match(f.find(screen.el, 'live-receipt').textContent, /새 휴대폰 약속/);
  screen.update({}, view({ phones: 5 }, { realCount: 0, demoCount: 5 }));
  assert.match(f.find(screen.el, 'live-receipt').textContent, /기다리고/);
  assert.equal(f.find(screen.el, 'live-receipt').getAttribute('data-received'), 'false');
  screen.destroy();
});

test('QR and status update without replacing controls; actions forward to the owner', () => {
  const f = fixture();
  const called = [];
  const screen = f.live.create({ liveDemo: () => called.push('demo'), liveJudge: () => called.push('judge'), liveRetry: () => called.push('retry'), liveBack: () => called.push('back') }, {}, view());
  const demo = f.find(screen.el, 'live-demo-button');
  const qr = f.find(screen.el, 'live-qr-image');
  const svg = '<svg viewBox="0 0 10 10"><path d="M1 1"/></svg>';
  screen.update({}, view({ status: 'open', svg }, { receipt: { text: '<b>카페 A 약속</b>' } }));
  assert.equal(f.find(screen.el, 'live-demo-button'), demo);
  assert.equal(qr.getAttribute('src'), 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
  assert.equal(f.find(screen.el, 'live-receipt').textContent, '<b>카페 A 약속</b>', 'receipt text never becomes markup');
  demo.click();
  screen.bar().main.run();
  screen.bar().side.run();
  f.find(screen.el, 'live-back').click();
  assert.deepEqual(called, ['demo', 'judge', 'retry', 'back']);
  screen.destroy();
  demo.click();
  assert.equal(called.length, 4, 'detached controls cannot trigger actions after destroy');
});

test('destroy removes the pending fallback timer and unavailable rooms retain local demo', () => {
  const f = fixture();
  const screen = f.live.create({ liveDemo() {} }, {}, view());
  assert.equal(f.timers.size, 1);
  screen.destroy();
  assert.equal(f.timers.size, 0);
  const local = f.live.create({ liveDemo() {} }, {}, { room: { mode: 'solo' } });
  assert.equal(f.find(local.el, 'live-status').getAttribute('data-state'), 'fallback');
  assert.equal(f.find(local.el, 'live-demo-button').disabled, false);
  assert.equal(f.find(local.el, 'live-qr-image').hidden, true);
  assert.equal(f.timers.size, 0);
  local.destroy();
});

test('demo is limited to one labeled promise and only HTTP links are offered', () => {
  const f = fixture();
  let calls = 0;
  const screen = f.live.create({ liveDemo: () => calls++ }, {}, view({ link: 'https://example.test/#r=ABC234' }));
  const link = f.find(screen.el, 'live-join-link');
  assert.equal(link.hidden, false);
  assert.equal(link.getAttribute('href'), 'https://example.test/#r=ABC234');
  const demo = f.find(screen.el, 'live-demo-button');
  demo.click();
  screen.update({}, view({ link: 'javascript:alert(1)' }, { demoCount: 1 }));
  demo.click();
  assert.equal(calls, 1);
  assert.equal(demo.disabled, true);
  assert.equal(link.hidden, true);
  assert.equal(link.getAttribute('href'), undefined);
  screen.update({}, view({ link: 'file:///demo.html' }, { demoCount: 0 }));
  assert.equal(demo.disabled, false);
  assert.equal(link.hidden, true);
  screen.destroy();
});
