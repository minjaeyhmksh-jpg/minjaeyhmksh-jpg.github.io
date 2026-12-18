// Run the published single-file app's non-DOM modules, independent of the classic app.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, '../seongsu/index.html'), 'utf8');
const ctx = vm.createContext({ TextEncoder, URLSearchParams });
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
for (const body of blocks) {
  if (/A\.(brand|copy|quarter|suggest|alley|impact|economics|survey|qr|entryLinks)\s*=/.test(body)
      || body.includes('function lightAlley(')) vm.runInContext(body, ctx);
}
const { alley: L, impact, economics, survey, qr } = ctx.Alley;
const visitor = 'guest123456';
const start = () => L.setRole(L.create(), 'guest');
const pledges = () => L.pledge(start(), visitor, 'A');

test('성수 지도판에서 같은 약속 71건의 두 경로를 비교해도 원래 결과는 유지된다', () => {
  const state = L.setPhase(pledges(), 'result');
  const before = JSON.stringify(state);
  const { without, current, other } = impact.trace(state, visitor);
  assert.equal(without.total, 70);
  assert.equal(without.open.length, 0);
  assert.equal(current.total, 71);
  assert.equal(other.total, 71);
  assert.deepEqual([...current.path], [8, 6, 5]);
  assert.deepEqual([...other.path], [8, 5, 4, 0]);
  assert.equal(JSON.stringify(state), before);
});
test('결제 2건과 3건의 손익이 다르고 수동 입력을 복원한다', () => {
  const result = L.setPhase(pledges(), 'result');
  const report = L.setPhase(result, 'report');
  assert.equal(L.night(report).mine.profit, 6954);
  const two = L.setPayments(report, 2);
  assert.equal(L.night(two).mine.profit, -714);
  assert.equal(L.night(L.restore(JSON.parse(JSON.stringify(two)))).mine.profit, -714);
});
test('도착률이 낮으면 유료 제안을 보류하고, 민원이 있으면 운영을 쉰다', () => {
  const plan = { values: [[8,16], [120,400], [14,20], [12,20]], resident:'clear', costs:'full', budget:'allowed' };
  assert.equal(economics.decide(plan).choice, 'improve');
  plan.values[1][0] = 200;
  assert.equal(economics.decide(plan).choice, 'review');
  assert.equal(economics.decide({ ...plan, resident:'complaint' }).choice, 'rest');
});
test('팀의 예비 반응은 응답 원본이나 수치로 검증된 희망 약속 수에 합산하지 않는다', () => {
  assert.equal(survey.lines().length, 0);
  assert.match(survey.fieldSummary().join(' '), /확답 0곳.*질문 1곳.*어려움 2곳/);
});
test('고정 QR과 현장 방 설정이 분리되어 있다', () => {
  const url = 'https://minjaeyhmksh-jpg.github.io/seongsu/';
  assert.ok(html.includes("const publicApp='" + url + "'"));
  assert.ok(qr.svg(url).startsWith('<svg'));
  assert.ok(html.includes('<script src="../js/room-config.js"></script>'));
  assert.ok(!html.includes('같은 와이파이'));
});
