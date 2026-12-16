// 성수 가게에 직접 물어본 답. 가게 이름 없이 수만 적는다.
// 물어본 뒤에만 채운다. asked가 0이면 어느 화면에도 나오지 않는다.
(function (A) {
  const data = {
    asked: 0,            // 물어본 가게 수
    yes: 0,              // 시범을 하면 참여하고 싶다
    conditional: 0,      // 조건이 맞으면
    no: 0,               // 아니다
    pledgesMedian: null, // 늦게 여는 데 필요하다고 한 약속 수의 가운데 값
    when: ''             // 물어본 날
  };
  // 처음 화면과 보고서에 넣을 문장. 물어본 가게가 없으면 빈 목록
  const lines = (d) => {
    const s = d || data;
    return s.asked > 0 && A.copy ? A.copy.survey.lines(s) : [];
  };
  A.survey = { data, lines };
  if (typeof module !== 'undefined') module.exports = A.survey;
})(globalThis.Alley = globalThis.Alley || {});
