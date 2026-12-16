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
    when: ''             // 물어본 날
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
  A.survey = { data, lines };
  if (typeof module !== 'undefined') module.exports = A.survey;
})(globalThis.Alley = globalThis.Alley || {});
