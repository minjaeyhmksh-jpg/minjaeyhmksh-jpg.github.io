// 성수 가게에 직접 물어본 답. 가게 이름 없이 수만 적는다.
// 연장 대상과 식당의 QR 비치 응답을 합치지 않는다. 날짜가 없거나 합계가 맞지 않으면 숨긴다.
(function (A) {
  const data = {
    asked: 0,            // 물어본 가게 수
    yes: 0,              // 시범을 하면 참여하고 싶다
    conditional: 0,      // 조건이 맞으면
    no: 0,               // 아니다
    pledgesMedian: null, // 늦게 여는 데 필요하다고 한 약속 수의 가운데 값
    qr: { asked: 0, yes: 0, conditional: 0, no: 0 }, // 식당 QR 비치 응답만 따로 합산
    when: '',            // 참여 의향 응답의 조사일: 아직 집계 전
    seongsu: {
      asOf: '2026-12-17 16:00',
      coldCall: { tried: 30, answered: 1, refusedOrUnreachable: 29 },
      dm: { sent: 8, answered: null },
      dmAndVisit: { when: '', asked: 0, yes: null, conditional: null, no: null, pledgesMedian: null, shopsMedian: null },
      qrPartner: { when: '', asked: 0, yes: null, conditional: null, no: null },
      quotes: []
    },
    otherDistricts: { when: '', asked: 0, positive: null, note: '성수 조사에 합산하지 않는 확산 후보 조사' }
  };
  // 처음 화면과 보고서에 넣을 문장. 물어본 가게가 없으면 빈 목록
  const lines = (d) => {
    const s = d || data;
    const valid = row => row && [row.asked, row.yes, row.conditional, row.no]
      .every(x => Number.isSafeInteger(x) && x >= 0) && row.asked === row.yes + row.conditional + row.no;
    if (!A.copy || !s.when || !String(s.when).trim() || !valid(s) || (s.qr && !valid(s.qr))) return [];
    if (s.pledgesMedian != null && !(Number.isFinite(s.pledgesMedian) && s.pledgesMedian > 0)) return [];
    return A.copy.survey.lines(s);
  };
  function contactSummary(d) {
    const s = d || data.seongsu;
    const c = s && s.coldCall;
    if (!s || !s.asOf || !c || ![c.tried, c.answered, c.refusedOrUnreachable].every(x => Number.isSafeInteger(x) && x >= 0) || !c.tried || c.answered + c.refusedOrUnreachable !== c.tried) return null;
    return { asOf: s.asOf, tried: c.tried, answered: c.answered,
      unanswered: c.refusedOrUnreachable, responseRate: (100 * c.answered / c.tried).toFixed(1),
      dmSent: s.dm && Number.isSafeInteger(s.dm.sent) && s.dm.sent > 0 ? s.dm.sent : 0,
      dmAnswered: s.dm && Number.isSafeInteger(s.dm.answered) && s.dm.answered >= 0 && s.dm.answered <= s.dm.sent ? s.dm.answered : null };
  }
  function validDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}(?: (?:[01]\d|2[0-3]):[0-5]\d)?$/.test(value)) return false;
    const date = new Date(value.slice(0, 10) + 'T00:00:00Z');
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value.slice(0, 10);
  }
  function opinionSummary(source) {
    const d = source || data, s = d.seongsu || {}, rows = [];
    [['dmAndVisit', 'DM·대면 의견'], ['qrPartner', '식당 QR 비치 의견']].forEach(([key, label]) => {
      const v = s[key];
      if (!v || !validDate(v.when) || !Number.isSafeInteger(v.asked) || v.asked <= 0 ||
          ![v.yes, v.conditional, v.no].every(x => Number.isSafeInteger(x) && x >= 0) || v.yes + v.conditional + v.no !== v.asked) return;
      rows.push({ label, when: v.when, asked: v.asked, yes: v.yes, conditional: v.conditional, no: v.no,
        pledgesMedian: key === 'dmAndVisit' && Number.isFinite(v.pledgesMedian) && v.pledgesMedian > 0 ? v.pledgesMedian : null,
        shopsMedian: key === 'dmAndVisit' && Number.isFinite(v.shopsMedian) && v.shopsMedian > 0 ? v.shopsMedian : null });
    });
    const quotes = Array.isArray(s.quotes) ? s.quotes.filter(v => v && typeof v.text === 'string' && v.text.trim() && validDate(v.when))
      .map(v => ({ text: v.text.trim(), when: v.when })) : [];
    const o = d.otherDistricts;
    const other = o && validDate(o.when) && Number.isSafeInteger(o.asked) && o.asked > 0 &&
      Number.isSafeInteger(o.positive) && o.positive >= 0 && o.positive <= o.asked
      ? { when: o.when, asked: o.asked, positive: o.positive } : null;
    return { rows, quotes, other, hasSeongsuOpinions: rows.length > 0 || quotes.length > 0 };
  }
  A.survey = { data, lines, contactSummary, opinionSummary };
  if (typeof module !== 'undefined') module.exports = A.survey;
})(globalThis.Alley = globalThis.Alley || {});
