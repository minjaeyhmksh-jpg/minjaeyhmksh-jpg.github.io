// 화면에 나오는 모든 한국어 문구. 화면 코드는 문구를 직접 쓰지 않고 여기서 가져온다.
(function (A) {
  const num = (n) => Math.round(n).toLocaleString('ko-KR');
  const won = (n) => num(n) + '원';
  const range = (a, b, unit) => (a === b ? num(a) + unit : num(a) + '~' + num(b) + unit);
  // '2026-12-07' -> '12월 7일'
  const day = (iso) => Number(iso.slice(5, 7)) + '월 ' + Number(iso.slice(8, 10)) + '일';

  A.copy = {
    num, won, range, day,

    header: {
      roleLabel: '역할 바꾸기', shop: '가게', guest: '손님',
      restart: '처음부터', sources: '데이터 출처', close: '닫기'
    },

    timeline: [
      { id: 'condition', time: '16시', name: '조건' },
      { id: 'pledge', time: '17시', name: '약속' },
      { id: 'result', time: '20시 30분', name: '판정' },
      { id: 'report', time: '다음 날', name: '보고서' }
    ],

    tag: { virtual: '가상', real: '실제 기록' },

    intro: {
      title: '약속이 모인 밤에만 골목이 켜져요',
      body: "가게는 조건을 걸고, 손님은 QR로 '갈게요'를 눌러요. 20시 30분에 조건이 맞은 가게가 5곳 이상이면 함께 23시 30분까지 열어요.",
      before: '평소 밤', after: '약속이 모인 밤',
      caption: '22시 이후 골목',
      start: '직접 켜 보기', nights: '성수의 실제 밤 보기',
      virtual: '가게와 손님은 가상이에요. 성수의 인구와 결제 기록은 실제예요.',
      whyTitle: '혼자서는 왜 늦게 못 열까요?',
      why: [
        { big: '45.2%', text: '밤(21~24시)이 되면 성수동카페거리의 시간당 유동인구가 저녁(17~21시)의 45.2%로 줄어요.' },
        { big: '하루 23건', text: '카페 48곳의 밤(21~24시) 결제를 모두 합친 추정값이에요. 한\u00a0곳은 하루 1건도 안\u00a0되는데, 한\u00a0사람의 인건비를 넘기려면 직원\u00a0수에 따라 3~5건이 필요해요.' }
      ],
      whySource: '서울시 상권분석서비스(길단위인구, 추정매출, 점포), 2025년\u00a04분기',
      diffTitle: '무엇이 다른가요?',
      diff: [
        '예약 앱은 한 가게의 자리를 잡아 줘요. 여기서는 이웃 가게가 함께 늦게 열지를 그날 손님의 약속으로 정해요.',
        '날짜를 정해 여는 행사와 달리, 조건이 맞지 않은 밤에는 늦게 열지 않아서 연장 인건비가 들지 않아요.'
      ]
    },

    condition: {
      eyebrow: (shop) => shop + ' 사장님 · 16시까지',
      title: '약속이 몇 건이면 늦게 열까요?',
      trade: '업종', staff: '직원 수', small: '5인 미만', big: '5인 이상',
      stayer: '남는 사람', owner: '사장', employee: '직원', people: (n) => n + '명', peopleLabel: '남는 사람 수',
      ticket: '결제 1건 금액', ticketUnit: '원', cost: '원가 비율', costUnit: '%',
      goods: '소품점은 공공 통계에 원가 비율이 없어서 직접 넣어요.',
      goodsEmpty: '두 값을 넣으면 약속 수를 제안해요.',
      wage: (owner, n) => '22시~23시 30분 ' + (n > 1 ? (owner ? '' : '직원 ') + n + '명' : owner ? '사장님' : '직원') + ' 인건비',
      left: (w) => '결제 1건(' + w + ')에서 남는\u00a0돈',
      need: (a, b) => '결제 ' + range(a, b, '건') + '이면 인건비를 넘어요',
      suggest: (n, rate) => '약속한 10명 중 ' + Math.round(rate * 10) + '명' + (rate > 0.3 ? '(시범 목표)' : '') + '이 온다고 가정해 ' + n + '건을 제안해요',
      pledges: '약속', pledgesValue: (n) => n + '건 이상',
      neighbors: '같이 여는 이웃', neighborsValue: (n) => n + '곳 이상', withMe: (n) => '나까지 ' + n + '곳',
      suggested: (n) => '제안 ' + n + '건', toSuggested: '제안값으로',
      less: '줄이기', more: '늘리기',
      submit: '이 조건 걸기',
      basisTitle: '어떻게 계산했나요?',
      basis: {
        ticket: (won1, stat) => '결제 1건 ' + won1 + ': 성수동카페거리 ' + stat + '의 21~24시 평균이에요(추정매출, 2025년 4분기). 한 번에 계산한 금액이라 일행 몫이 들어 있을 수 있어요.',
        left: '남는 돈: 부가세 10%와 식재료비 40.7%를 뺀 값이에요(외식업체 경영실태조사).',
        leftGoods: '남는 돈: 부가세 10%와 직접 넣은 원가 비율을 뺀 값이에요.',
        wage: '인건비: 2027년 최저임금 10,700원으로 계산했어요. 사장도 같은 시급으로 봤어요.',
        premium: '직원이 5인 이상인 가게에서 직원이 남으면 야간 가산 50%, 연장근로면 50%를 더해요.',
        rate: '오는 비율은 가정이에요. 10명 중 3명으로 보고, 직원이 남는 5인 이상 가게만 시범 목표인 10명 중 5명으로 봤어요. 시범에서 실제 값으로 고칠 거예요.',
        loss: '전기·난방비는 넣지 않았어요. 아무도 안 오면 인건비와 전기·난방비를 잃어요.'
      }
    },

    guest: {
      eyebrow: '이제 손님이 되어 보세요',
      title: '22시 이후에 어디로 갈까요?',
      recommend: (trade, near) => (near ? '가까운 ' + (trade || '가게') + '부터 추천해요' : trade ? trade + '부터 추천해요' : '골목 입구 쪽 가게부터 보여 드려요'),
      here: 'QR을 본 곳', trade: '가고 싶은 곳', all: '전체',
      distance: (m, min) => m + 'm · 걸어서 ' + min + '분',
      missing: (n) => n + '건 모자라요', full: '약속이 찼어요', short: (n) => '이웃 ' + n + '곳이 모자라요',
      count: (n, m) => '약속 ' + n + '/' + m + '건',
      lights: (n) => '이 약속이면 ' + n + '곳이 켜져요',
      go: '갈게요', going: '약속했어요', cancel: '취소', move: '여기로 바꾸기',
      others: '다른 가게도 볼까요?',
      dinner: '저녁 먹을 곳', dinnerNote: '늦게 열지는 않고 QR만 둔 이웃 식당이에요.', hereNow: '지금 여기',
      rules: '무료예요. 안 와도 벌칙이 없어요. 한 사람이 한 곳만 약속하고, 20시 30분까지 바꿀 수 있어요.',
      privacy: '이 시연은 전화번호를 받지 않아요.',
      meterOff: (n, open) => '지금 판정하면 켜지지 않아요. ' + n + '건만 더 모이면 ' + open + '곳이 켜져요.',
      meterFar: '지금 판정하면 켜지지 않아요. 조건이 높은 가게가 많아요.',
      meterOn: (n) => '지금 판정하면 ' + n + '곳이 켜져요.',
      gathering: '손님들이 약속하는 중이에요.',
      judge: '20시 30분, 판정하기'
    },

    shop: {
      eyebrow: (shop) => shop + ' 사장님 · 약속 받는 중',
      title: (n, m) => (n >= m ? '내 조건이 찼어요' : m - n + '건 더 모이면 내 조건이 차요'),
      count: (n, m) => '약속 ' + n + '/' + m + '건',
      qrTitle: '우리 가게 QR',
      qrBody: '손님이 휴대폰으로 찍으면 바로 약속해요. 앱을 깔지 않아요.',
      qrLive: (n) => '휴대폰 ' + n + '대가 이 골목에 들어왔어요',
      qrBig: '크게 보기', qrBigTitle: '휴대폰으로 찍어 보세요', qrBigBody: '앱도 로그인도 없이 바로 이 골목의 손님이 돼요.',
      qrCount: (phones, n) => '휴대폰 ' + phones + '대 · 약속 ' + n + '건',
      lower: '조건 낮추기', lowerNote: '16시가 지나면 조건은 낮출 수만 있어요.',
      neighbors: '이웃 가게',
      condition: (k, m) => '이웃 ' + k + '곳, 약속 ' + m + '건이면 열어요'
    },

    card: {
      crowd: '가상 손님', crowdNote: '손님이 더 오거나 덜 오면 어떻게 되는지 바꿔 볼 수 있어요.',
      more: '한 명 늘리기', less: '한 명 줄이기'
    },

    judge: {
      round: (n) => n + '차 확인',
      checking: (n) => n + '곳의 조건을 확인해요',
      allOk: (n) => '남은 ' + n + '곳 모두 조건이 맞아요',
      none: '남은 가게가 없어요',
      skip: '바로 결과 보기',
      shortPledges: (miss) => '약속 ' + miss + '건 부족',
      shortShops: (miss) => '이웃 ' + miss + '곳 부족',
      longPledges: (need, have) => '약속 ' + need + '건이 필요한데 ' + have + '건 모였어요',
      longShops: (need, have) => '이웃 ' + need + '곳이 필요한데 ' + have + '곳만 남았어요'
    },

    result: {
      eyebrow: '20시 30분 판정',
      litTitle: (n) => n + '곳이 23시 30분까지 열어요',
      litBody: '조건이 맞은 가게끼리만 열어요. 22시 이후에는 실내만 이용해요.',
      offTitle: '오늘은 켜지 않아요',
      closest: (list, open) => list + '만 더 있었으면 ' + open + '곳이 켜졌어요.',
      closestItem: (shop, n) => shop + '에 약속 ' + n + '건',
      closestFar: '약속을 더 모아도 이웃 조건이 맞지 않아요. 조건을 낮춰야 켜져요.',
      why: '이렇게 정했어요',
      rule: 'AI가 정하지 않아요. 공개된 규칙으로 확인하고, 어느 가게부터 확인해도 결과가 같아요.',
      notOpen: '못 여는 가게',
      noticeTime: '20시 30분 알림',
      noticeNote: '시연이라 화면으로 보여 드려요. 시범부터는 문자로 보낼 계획이에요.',
      report: '다음 날 보고서 보기',
      retry: '약속을 바꿔 다시 판정하기'
    },

    notice: {
      shopOpen: { title: '오늘 23시 30분까지 열어요', body: (n, others) => '약속 ' + n + '건이 모였고 이웃 ' + others + '곳이 함께 열어요.' },
      shopPledges: { title: '오늘은 늦게 열지 않아요', body: (miss) => '약속이 ' + miss + '건 모자랐어요. 연장 인건비는 들지 않아요.' },
      shopShops: { title: '오늘은 늦게 열지 않아요', body: '약속은 찼지만 함께 열 이웃이 모자랐어요. 연장 인건비는 들지 않아요.' },
      guestOpen: { title: (shop) => shop + '가 23시 30분까지 열어요', body: '22시 이후에는 실내에서 만나요. 못 가게 되어도 괜찮아요.' },
      guestClosed: { title: (shop) => shop + '는 오늘 늦게 열지 않아요', pledges: (miss) => '약속이 ' + miss + '건 모자랐어요.', shops: '함께 열 이웃이 모자랐어요.' },
      guestNone: { title: '오늘 늦게 여는 가게를 알려 드려요' },
      openList: (list) => '오늘 늦게 여는 곳: ' + list,
      openNone: '오늘 늦게 여는 가게는 없어요. 헛걸음하지 않게 미리 알려 드려요.'
    },

    report: {
      title: '밤별 보고서', titleReal: '성수의 실제 밤',
      tonight: '시연 골목의 오늘 밤',
      opened: '문 연 가게', openedValue: (n) => n + '곳', until: '닫은 시각', untilValue: '23시 30분', untilNone: '평소대로',
      pledges: '모인 약속', pledgesValue: (n) => n + '건', pledgesOpen: (n) => '문 연 가게에 ' + n + '건',
      openedNone: '못 연 밤도 같은 양식으로 남겨요.',
      mineOpen: (shop) => shop + '의 22시 이후',
      visits: '다녀간 손님', visitsValue: (n) => n + '명',
      rate: (n) => '방문율 (약속 ' + n + '건 중)', rateValue: (r) => r + '%',
      visitsNote: '예시 값이라 바꿔 볼 수 있어요. 한 사람이 한 번 결제한 것으로 계산했어요.',
      sales: '22시 이후 매출', afterCost: '부가세와 식재료비를 빼면', afterCostGoods: '부가세와 원가를 빼면', wage: '인건비',
      plus: (w) => '인건비를 빼고 ' + w + '이 남아요', minus: (w) => '인건비보다 ' + w + '이 모자라요',
      profitNote: '전기·난방비는 따로 빼야 해요.',
      mineClosed: (shop) => shop + '는 늦게 열지 않아서 연장 인건비가 0원이에요.',

      realTitle: '밤에는 사람보다 결제가 더 크게 줄어요',
      realBody: (n) => day(n.date) + ' ' + n.dow + '요일, 성수카페거리의 밤 인구는 저녁의 ' + n.popRatio + '%였고 음식·음료 결제는 ' + n.payRatio + '%였어요.',
      realRange: (count, r) => '온전히 기록한 ' + count + '일 모두 그랬어요. 인구는 저녁의 ' + r.popRatio[0] + '~' + r.popRatio[1] + '%, 결제는 ' + r.payRatio[0] + '~' + r.payRatio[1] + '%였어요.',
      realSo: '사람이 남아 있어도 가게는 손님이 올지 몰라요. 그래서 약속을 먼저 모아요.',
      indexTitle: '저녁(17~21시)을 100으로 보면 밤(21~24시)은',
      indexPop: '인구', indexPay: '음식·음료 결제',
      indexMax: (n) => '공개 안 된 결제를 더해도 최대 ' + n,
      popTitle: '성수카페거리에 있던 사람', popUnit: '명', popNote: '통신 신호로 추정한 범위의 가운데 값이고, 사는 사람도 들어 있어요.',
      payTitle: '10분마다 음식·음료 결제', payUnit: '건', payNote: '식당과 카페의 신한카드 내국인 결제를 모두 더했어요. 처음 화면의 하루 23건은 카페 48곳만 추정한 값이에요.',
      hidden: (max) => '결제가 아주 적은 10분은 업종별 숫자가 공개되지 않아요. 공개 안 된 값마다 최대 3건씩 더해도 저녁의 ' + max + '%예요.',
      hiddenMark: '공개 안 됨',
      otherRatio: '처음 화면의 45.2%는 2025년 4분기 상권분석서비스로 계산한 값이라, 직접 기록한 이 값과 달라요.',
      evening: '저녁 17~21시', night: '밤 21~24시', average: '한 시간 평균',
      crowd: (level) => "이날 17시 이후 가장 높은 혼잡도는 '" + level + "'이었어요. '붐빔'이 되면 서비스는 홍보를 멈춰요.",
      rain: '비 온 날', dry: '맑거나 흐림',
      nightLabel: (n) => day(n.date) + ' ' + n.dow,
      table: '표로 보기', tableTime: '시각', tablePop: '인구(명)', tablePay: '1시간 결제(건)', payTableTitle: '한 시간마다 음식·음료 결제',
      collected: (d) => {
        const t = (s) => day(s) + ' ' + Number(s.slice(11, 13)) + '시';
        const cut = d.gaps.map((g) => t(g[0]) + '부터 ' + t(g[1]) + '까지').join(', ');
        return day(d.from) + ' ' + Number(d.from.slice(11, 13)) + '시부터 ' + t(d.to) + '까지 5~10분마다 기록했어요.' + (cut ? ' ' + cut + '는 기록이 끊겼어요.' : '');
      },
      again: '처음부터 다시 해 보기',
      planTitle: '실제 골목에서는',
      plan: [
        '가게와 손님은 무료예요. 이용료는 상권 예산을 쓰는 상인회와 자치구에 제안할 계획이에요.',
        '2027년 4~5월에 성수 골목 두 곳에서 8주 시범을 제안하려고 해요. 조건을 거는 가게 10곳, QR을 두는 식당 20곳이 목표이고 아직 협의 전이에요.',
        '시범에서 방문율과 22시 이후 매출을 재서, 지금 가정으로 둔 값을 실제 값으로 고쳐요.'
      ]
    },

    // 성수 가게에 직접 물어본 답 (js/survey.js). 물어본 가게가 없으면 화면에 나오지 않는다
    survey: {
      title: '성수 가게에 물어봤어요',
      lines: (s) => [
        s.when + '에 ' + s.asked + '곳에 물었어요. 시범을 하면 참여하고 싶다 ' + s.yes + '곳, 조건이 맞으면 ' + s.conditional + '곳, 아니다 ' + s.no + '곳이었어요.',
        s.pledgesMedian ? '약속이 몇 건이면 늦게 열지 물으니 가운데 값은 ' + s.pledgesMedian + '건이었어요.' : ''
      ].filter(Boolean)
    },

    sources: {
      title: '데이터 출처',
      intro: '서울 열린데이터광장의 자료를 이렇게 썼어요.',
      open: '서울 열린데이터광장에서 보기',
      period: '기간', used: '쓴 곳',
      otherTitle: '그 밖의 자료'
    },

    room: {
      joined: '이 골목의 손님이 되었어요',
      note: '시연이라 가게와 먼저 모인 손님은 가상이에요.',
      waitTitle: '잠시만 기다려 주세요',
      early: '가게가 조건을 정하고 있어요. 17시가 되면 약속할 수 있어요.',
      waitReport: '보고서는 가게 화면에서 열어요. 열리면 여기에도 나와요.',
      waiting: '판정은 가게 화면에서 해요. 결과가 나오면 바로 알려 드려요.',
      connecting: '골목에 들어가는 중이에요',
      lost: '연결이 끊겼어요. 다시 잇는 중이에요.',
      gone: '이 골목은 지금 열려 있지 않아요.',
      goneBody: '혼자서도 가게와 손님을 모두 해 볼 수 있어요.',
      missed: '방금 누른 것이 가게에 닿지 않았어요. 다시 눌러 주세요.',
      alone: '혼자 해 보기'
    },

    scene: {
      label: (open, total) => '골목 그림. 가게 ' + total + '곳 중 ' + open + '곳이 켜져 있어요.',
      shop: (name, n, m, state) => name + ', 약속 ' + m + '건 중 ' + n + '건' + (state ? ', ' + state : ''),
      plain: (name, state) => name + (state ? ', ' + state : ''),
      open: '켜짐', closed: '꺼짐', short: '이웃 부족', here: '지금 여기', mine: '내 가게',
      forecast: '22시 이후 예상',
      bulb: '전구 하나가 약속 한 건이에요'
    },

    // 추가한 문구
    reportMore: {
      // 17시부터 센 분을 '19시 30분'처럼 쓴다
      clock: (min) => (17 + Math.floor(min / 60)) + '시' + (min % 60 ? ' ' + (min % 60) + '분' : ''),
      mean: '평균',
      moneyNone: '결제 1건 금액과 원가 비율을 넣지 않아서 돈은 계산하지 않았어요.',
      tableHidden: '공개 안 된 값(개)',
      // 표에는 30분마다 한 줄만 있지만 평균은 5분마다 적은 기록을 모두 써서 낸다
      tableMean: '기록 전체 평균'
    },
    // index.html의 <noscript>에 그대로 쓴다 (tests/head.test.js가 같은지 본다)
    page: {
      noscript: '이 페이지는 자바스크립트를 켜야 볼 수 있어요.'
    }
  };
  if (typeof module !== 'undefined') module.exports = A.copy;
})(globalThis.Alley = globalThis.Alley || {});
