const test = require('node:test');
const assert = require('node:assert/strict');
require('../js/brand.js');
require('../js/copy.js');
const report = require('../js/report.js');
const survey = require('../js/survey.js');

const cafe = { count: 10, ticket: 14224, left: 7668, wage: 16050, rate: 30 };

test('방문율 민감도는 평균 손익과 설명용 손실 확률을 분리한다', () => {
  const q = report.data.sensitivity(cafe);
  assert.equal(q.expectedPayments, 3);
  assert.equal(q.expectedSales, 42672);
  assert.equal(q.expectedProfit, 6954);
  assert.equal(q.recommended, 10);
  assert.equal(q.needed, 3);
  // 10회, 30% 이항모형에서 0·1·2회 성공의 독립 계산.
  const expectedRisk = 0.7 ** 10 + 10 * 0.3 * 0.7 ** 9 + 45 * 0.3 ** 2 * 0.7 ** 8;
  assert.ok(Math.abs(q.lossRisk - expectedRisk) < 1e-12);
  assert.ok(q.lossRisk > 0.38 && q.lossRisk < 0.39);
});

test('방문율 10~60%를 바꾸면 손익과 다음 약속 수가 반대 방향으로 바뀐다', () => {
  let previous = null;
  for (let rate = 10; rate <= 60; rate += 5) {
    const q = report.data.sensitivity({ ...cafe, rate });
    if (previous) {
      assert.ok(q.expectedProfit > previous.expectedProfit);
      assert.ok(q.recommended <= previous.recommended);
      assert.ok(q.lossRisk < previous.lossRisk);
    }
    previous = q;
  }
  assert.equal(report.data.sensitivity({ ...cafe, rate: 20 }).expectedProfit, -714);
  assert.equal(report.data.sensitivity({ ...cafe, wage: 32100 }).recommended, 17);
});

test('결제 없는 밤, 비용 없는 밤과 잘못된 입력을 안전하게 다룬다', () => {
  assert.equal(report.data.sensitivity({ ...cafe, count: 0 }).lossRisk, 1);
  assert.equal(report.data.sensitivity({ ...cafe, wage: 0 }).lossRisk, 0);
  assert.equal(report.data.sensitivity({ ...cafe, count: 1 }).lossRisk, 1);
  for (const invalid of [{ rate: 5 }, { rate: 70 }, { count: -1 }, { count: 1.5 }, { left: 0 }, { ticket: NaN }]) {
    assert.equal(report.data.sensitivity({ ...cafe, ...invalid }), null);
  }
});

test('8주 시나리오의 비용과 방문은 입력값 산식이며 실제 성과가 아니다', () => {
  const q = report.data.operating();
  assert.equal(q.plannedNights, 16);
  assert.equal(q.litRate, 50);
  assert.equal(q.visits, 120);
  assert.equal(q.payments, 120);
  assert.equal(q.repeatShops, 6);
  assert.equal(q.perNight, 62500);
  assert.equal(q.perVisit, 500000 / 120);
  assert.equal(q.go, true);
});

test('50·30·60 세 기준 모두 맞아야 검토 기준을 통과한다', () => {
  assert.equal(report.data.operating({ nights: 7 }).go, false);
  assert.equal(report.data.operating({ rate: 25 }).go, false);
  assert.equal(report.data.operating({ repeat: 50 }).go, false);
  assert.equal(report.data.operating({ nights: 16, rate: 60, repeat: 100 }).go, true);
  const off = report.data.operating({ nights: 0 });
  assert.equal(off.visits, 0);
  assert.equal(off.perNight, null);
  assert.equal(off.perVisit, null);
  assert.equal(report.data.operating({ budget: -1 }), null);
});

test('전화 응답률과 DM 대기는 참여 의향 결과를 만들어내지 않는다', () => {
  assert.deepEqual(survey.contactSummary(), {
    asOf: '2026-12-17 16:00', tried: 30, answered: 1,
    unanswered: 29, responseRate: '3.3', dmSent: 8, dmAnswered: null
  });
  assert.equal(survey.data.asked, 0);
  assert.deepEqual(survey.lines(), []);
  assert.deepEqual(survey.data.seongsu.quotes, []);
  assert.equal(survey.data.seongsu.dmAndVisit.yes, null);
  assert.equal(survey.data.seongsu.qrPartner.yes, null);
});

test('전화 분모가 잘못되거나 응답 합계가 안 맞으면 표시하지 않는다', () => {
  const d = survey.data.seongsu;
  assert.equal(survey.contactSummary({ ...d, coldCall: { tried: 30, answered: 2, refusedOrUnreachable: 29 } }), null);
  assert.equal(survey.contactSummary({ ...d, asOf: '' }), null);
  assert.equal(survey.contactSummary({ ...d, coldCall: { tried: 0, answered: 0, refusedOrUnreachable: 0 } }), null);
});

test('다른 권역의 응답 수가 있어도 성수 접촉 집계에 합산하지 않는다', () => {
  const before = survey.contactSummary();
  const old = survey.data.otherDistricts;
  try {
    survey.data.otherDistricts = { asked: 30, positive: 25 };
    assert.deepEqual(survey.contactSummary(), before);
  } finally { survey.data.otherDistricts = old; }
});

test('선택 의견은 날짜와 응답 합계를 검사하고 약속·이웃 가운데 값을 보존한다', () => {
  const source = { seongsu: {
    dmAndVisit: { when: '2026-12-18', asked: 4, yes: 1, conditional: 2, no: 1, pledgesMedian: 8.5, shopsMedian: 4 },
    qrPartner: { when: '2026-12-18', asked: 2, yes: 1, conditional: 1, no: 0 }, quotes: []
  }};
  const q = survey.opinionSummary(source);
  assert.equal(q.rows.length, 2);
  assert.equal(q.rows[0].pledgesMedian, 8.5);
  assert.equal(q.rows[0].shopsMedian, 4);
  assert.equal(q.rows[1].pledgesMedian, null);
  assert.equal(q.hasSeongsuOpinions, true);
  source.seongsu.dmAndVisit.no = 2;
  source.seongsu.qrPartner.when = '';
  assert.equal(survey.opinionSummary(source).rows.length, 0);
});

test('빈 기본값은 의견·인용·타 권역 결과를 만들지 않는다', () => {
  assert.deepEqual(survey.opinionSummary(), { rows: [], quotes: [], other: null, hasSeongsuOpinions: false });
  const row = { when: '2026-12-18', asked: 1, yes: 1, conditional: 0, no: 0, pledgesMedian: -1, shopsMedian: NaN };
  const q = survey.opinionSummary({ seongsu: { dmAndVisit: row } });
  assert.equal(q.rows[0].pledgesMedian, null);
  assert.equal(q.rows[0].shopsMedian, null);
});

test('인용은 날짜 있는 익명 문장만, 타 권역은 별도 검증된 집계만 반환한다', () => {
  const q = survey.opinionSummary({ seongsu: { quotes: [
    { text: '예시 의견', when: '2026-12-18', name: '출력하지 않을 이름' },
    { text: '날짜 없음', when: '' }, { text: '없는 날짜', when: '2026-02-30' }, { text: '  ', when: '2026-12-18' }
  ] }, otherDistricts: { when: '2026-12-18', asked: 3, positive: 2 } });
  assert.deepEqual(q.quotes, [{ text: '예시 의견', when: '2026-12-18' }]);
  assert.deepEqual(q.other, { when: '2026-12-18', asked: 3, positive: 2 });
  assert.equal(survey.opinionSummary({ otherDistricts: { when: '2026-12-18', asked: 2, positive: 3 } }).other, null);
});
