// fx (FACTS_ADD A17): the shop picture tells the state of the shop. Only shops that open tonight burn.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

for (const f of ['brand', 'copy', 'engine', 'suggest', 'place', 'alley', 'fx']) require('../js/' + f + '.js');
const A = globalThis.Alley;
const F = A.fx;
const L = A.alley;
const ROOT = path.join(__dirname, '..');

test('before the result: warm from half of the number, else off', () => {
  assert.equal(F.stateOf(0, 10, null, 'a'), 'off');
  assert.equal(F.stateOf(4, 10, null, 'a'), 'off');
  assert.equal(F.stateOf(5, 10, null, 'a'), 'warm');
  assert.equal(F.stateOf(10, 10, null, 'a'), 'warm');
  assert.equal(F.stateOf(2, 5, null, 'a'), 'off');
  assert.equal(F.stateOf(3, 6, null, 'a'), 'warm');
});

test('after the result: on only when the result opens the shop', () => {
  const res = { open: ['a', 'b'], off: { c: {} } };
  assert.equal(F.stateOf(0, 10, res, 'a'), 'on');
  assert.equal(F.stateOf(10, 10, res, 'c'), 'off');
  assert.equal(F.stateOf(10, 10, { open: [], off: {} }, 'a'), 'off');
});

test('the demo: one more at 카페 A lights five pictures, at another shop none', () => {
  const st = L.create();
  const res = L.judge(st);
  assert.equal(st.shops.filter((s) => F.stateOf(0, s.m, res, s.id) === 'on').length, res.open.length);
  assert.equal(res.open.length, 0);
});

test('every trade key of the app has a picture and a spoken name', () => {
  const trades = new Set(L.create().shops.map((s) => s.trade));
  trades.forEach((t) => assert.ok(F.KINDS.includes(t), t));
  F.KINDS.forEach((k) => assert.ok(typeof A.copy.fx[k] === 'string' && A.copy.fx[k].length > 0, k));
});

test('share and ignite timing', () => {
  assert.equal(F.shareOf(9, 10), 0.9);
  assert.equal(F.shareOf(12, 10), 1);
  assert.equal(F.shareOf(1, 0), 0);
  assert.deepEqual([0, 1, 4].map(F.igniteDelay), [0, 60, 240]);
});

test('css moves only transform and opacity and has a reduced-motion rule', () => {
  const css = fs.readFileSync(path.join(ROOT, 'css', 'fx.css'), 'utf8');
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  const frames = css.match(/@keyframes[^{]+\{([\s\S]*?\}\s*)\}/g) || [];
  assert.ok(frames.length >= 4);
  frames.forEach((f) => {
    const props = [...f.replace(/@keyframes[^{]+\{/, '').matchAll(/([a-z-]+)\s*:/g)].map((m) => m[1]);
    props.forEach((p) => assert.ok(p === 'transform' || p === 'opacity', p));
  });
  assert.doesNotMatch(css, /#[0-9a-fA-F]{3,6}\b|gradient|rgba?\(/);
});
