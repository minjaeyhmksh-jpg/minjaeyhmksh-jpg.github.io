
/* js/brand.js */
// Name and one-line description of the service. Every screen takes them from here.
(function (A) {
  A.brand = {
    name: '골목점등',
    title: '골목점등 · 성수 야간 영업 예약 신청'
  };
  if (typeof module !== 'undefined') module.exports = A.brand;
})(globalThis.Alley = globalThis.Alley || {});

;

/* js/copy.js */
// 화면에 나오는 모든 한국어 문구. 화면 코드는 문구를 직접 쓰지 않고 여기서 가져온다.
(function (A) {
  const num = (n) => Math.round(n).toLocaleString('ko-KR');
  const won = (n) => num(n) + '원';
  const range = (a, b, unit) => (a === b ? num(a) + unit : num(a) + '~' + num(b) + unit);
  // '2026-12-07' -> '12월 7일'
  const day = (iso) => Number(iso.slice(5, 7)) + '월 ' + Number(iso.slice(8, 10)) + '일';

  const ends=(s)=>{const n=s.charCodeAt(s.length-1)-44032;return n>=0&&n<11172&&n%28>0;};
  const topic=(s)=>s+(ends(s)?'은':'는');
  A.copy = {
    topic,
    num, won, range, day,

    header: {
      roleLabel: '역할 바꾸기', shop: '가게', guest: '손님',
      restart: '처음부터', sources: '데이터 출처', close: '닫기'
    },

    timeline: [
      { id: 'condition', time: '16시', name: '조건' },
      { id: 'pledge', time: '17시부터', name: '신청' },
      { id: 'result', time: '20시 30분', name: '영업 결과' },
      { id: 'report', time: '다음 날', name: '보고서' }
    ],

    tag: { virtual: '가상', real: '실제 기록' },

    intro: {
      title: '카페 A에 한 명이 더 신청하면 어떻게 될까요?',
      body: "가고 싶은 가게 한 곳에 예약을 신청하세요. 신청 인원과 이웃 가게 수가 맞으면 다섯 곳 이상이 밤 11시 30분까지 함께 열어요.",
      before: '평소 밤', after: '점등 예시',
      caption: '22시 이후 골목',
      start: '카페 A 사장님으로 시작하기', nights: '성수 기록 보기',
      virtual: '한 기기에서 가게와 손님을 번갈아 맡아 보세요. 가게와 신청은 예시이고 성수의 통계는 실제 기록이에요.',
      whyTitle: '혼자서는 왜 늦게 못 열까요?',
      why: [
        { big: '45.2%', text: '성수동카페거리의 밤(21~24시) 시간당 유동인구는 저녁(17~21시)의 45.2%예요. 커피·음료 결제 건수는 10.9%까지 줄어요.' },
        { big: '하루 23건', text: '등록 카페 48곳을 기준으로 한 상권 전체의 밤 추정치예요. 등록점당 평균 0.48건이지만 한 가게가 90분 더 일할 한 사람의 비용을 채우려면 3~5건이 필요해요.' }
      ],
      whySource: '서울시 상권분석서비스(길단위인구, 추정매출, 점포), 2025년\u00a04분기',
      diffTitle: '무엇이 다른가요?',
      diff: [
        '예약 신청은 늦게까지 열면 가겠다는 뜻이에요. 좌석은 따로 잡아 두지 않아요.',
        '신청이 모자란 가게를 빼고, 남은 이웃끼리 다시 확인해요. 빠진 가게의 신청은 다른 곳으로 옮기지 않아요.'
      ]
    },

    condition: {
      eyebrow: (shop) => shop + ' 사장님 · 16시까지',
      title: '몇 명이 신청하면 더 열까요?',
      trade: '업종', staff: '상시 근로자 수', small: '5인 미만', big: '5인 이상',
      stayer: '남는 사람', owner: '사장', employee: '직원', people: (n) => n + '명', peopleLabel: '남는 사람 수',
      ticket: '결제 1건 금액', ticketUnit: '원', cost: '원가 비율', costUnit: '%',
      goods: '소품점은 공공 통계에 원가 비율이 없어서 직접 넣어요.',
      goodsEmpty: '두 값을 넣으면 신청 수를 제안해요.',
      wage: (owner, n) => '22시~23시 30분 ' + (n > 1 ? (owner ? '' : '직원 ') + n + '명' : owner ? '사장님' : '직원') + (owner ? ' 시간값' : ' 인건비'),
      left: (w) => '결제 1건(' + w + ')에서 남는\u00a0돈',
      need: (a, b) => '결제 ' + range(a, b, '건') + '이면 일한 비용을 채워요',
      suggest: (n, rate) => '신청한 10명 중 ' + Math.round(rate * 10) + '명이 결제한다고 가정해 ' + n + '건을 제안해요',
      compare: (n) => '신청한 사람 중 50%가 결제한다고 가정하면 신청 ' + num(n) + '건이 필요해요. 시범의 도착률 목표와는 별개예요.',
      pledges: '신청', pledgesValue: (n) => n + '건 이상',
      neighbors: '같이 여는 이웃', neighborsValue: (n) => n + '곳 이상', withMe: (n) => '나까지 ' + n + '곳',
      suggested: (n) => '제안 ' + n + '건', toSuggested: '제안값으로',
      less: '줄이기', more: '늘리기',
      submit: '이 조건으로 저장',
      basisTitle: '어떻게 계산했나요?',
      basis: {
        ticket: (won1, stat) => '결제 1건 ' + won1 + ': 성수동카페거리 ' + stat + '의 21~24시 평균이에요(추정매출, 2025년 4분기). 한 번에 계산한 금액이라 일행 몫이 들어 있을 수 있어요.',
        left: '결제액을 1.1로 나눈 뒤 외식업 전체 평균 식재료비 비율 40.7%를 뺐어요. 가게마다 달라요.',
        leftGoods: '남는 돈: 부가세 10%와 직접 넣은 원가 비율을 뺀 값이에요.',
        wage: '2027년 최저시급 10,700원으로 계산해요. 사장님 시간도 같은 금액으로 봤어요.',
        premium: '상시 5인 이상 가게의 직원은 야간 50% 가산, 법정 연장이 겹치면 50%를 더한 예시예요. 실제 시급과 근무시간은 따로 확인해요.',
        rate: '가게 규모와 관계없이 신청한 10명 중 3명이 결제한다고 가정해요. 실제 결제 비율은 시범에서 확인해요.',
        loss: '전기·난방비는 넣지 않았어요. 아무도 안 오면 인건비와 전기·난방비를 잃어요.'
      }
    },

    guest: {
      eyebrow: '무료 체험 · 좌석 배정이나 결제는 없어요',
      title: '22시 이후에 어디로 갈까요?',
      recommend: (trade, near) => (near ? '가까운 ' + (trade || '가게') + '부터 추천해요' : trade ? trade + '부터 추천해요' : '골목 입구 쪽 가게부터 보여 드려요'),
      here: 'QR을 본 곳', trade: '가고 싶은 곳', all: '전체',
      distance: (m, min) => m + 'm · 걸어서 ' + min + '분',
      missing: (n) => n + '건 모자라요', full: '인원이 모였어요', short: (n) => '이웃 ' + n + '곳이 모자라요',
      count: (n, m) => '신청 ' + n + '/' + m + '건',
      lights: (n) => '여기에 신청하면 ' + n + '곳이 켜져요',
      go: '예약 신청하기', going: '신청했어요', cancel: '취소', move: '여기로 바꾸기',
      others: '다른 가게도 볼까요?',
      dinner: '저녁 먹을 곳', dinnerNote: '늦게 열지는 않고 QR만 둔 이웃 식당이에요.', hereNow: '지금 여기',
      rules: '한 곳에만 예약을 신청해요. 저녁 8시 30분 전까지 변경하거나 취소할 수 있어요. 취소 비용은 없어요.',
      privacy: '이 기기에서 체험하며 전화번호는 받지 않아요. 알림은 이 화면에 표시해요.',
      meterOff: (n, open) => '현재 0곳 · 신청 ' + n + '건을 더 모으면 ' + open + '곳이 열 수 있어요.',
      meterFar: '아직 함께 열 조건이 맞지 않아요.',
      meterOn: (n) => '지금대로라면 ' + n + '곳이 함께 열어요.',
      gathering: '신청을 받고 있어요.',
      judge: '문 여는 가게 보기'
    },

    shop: {
      eyebrow: (shop) => shop + ' 사장님 · 신청 받는 중',
      title: (n, m) => (n >= m ? '신청 수를 채웠어요. 이웃 가게 수도 확인할게요' : '신청이 ' + (m - n) + '건 더 필요해요'),
      count: (n, m) => '신청 ' + n + '/' + m + '건',
      qrTitle: '참여 QR',
      qrBody: '같은 와이파이에서 찍고 가게를 골라 ‘예약 신청’을 눌러요.',
      qrLive: (n) => '휴대폰 ' + n + '대가 이 골목에 들어왔어요',
      qrBig: '크게 보기', qrBigTitle: '휴대폰으로 찍어 보세요', qrBigBody: '같은 와이파이에서 가게를 골라 ‘예약 신청’을 누르세요.',
      qrCount: (phones, n) => '접속 ' + phones + ' · 현장 신청 ' + n + '건',
      lower: '조건 낮추기', lowerNote: '16시가 지나면 조건은 낮출 수만 있어요.',
      neighbors: '이웃 가게',
      condition: (k, m) => '이웃 ' + k + '곳, 신청 ' + m + '건이면 열어요'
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
      shortPledges: (miss) => '신청 ' + miss + '건 부족',
      shortShops: (miss) => '이웃 ' + miss + '곳 부족',
      longPledges: (need, have) => '신청 ' + need + '건이 필요한데 ' + have + '건 모였어요',
      longShops: (need, have) => '이웃 ' + need + '곳이 필요한데 ' + have + '곳만 남았어요'
    },

    result: {
      eyebrow: '저녁 8시 30분 영업 결과',
      litTitle: (n) => n + '곳이 23시 30분까지 열어요',
      litBody: '조건이 맞은 가게끼리만 열어요. 22시 이후에는 실내만 이용해요.',
      offTitle: '오늘은 켜지 않아요',
      closest: (list, open) => list + '만 더 있었으면 ' + open + '곳이 켜졌어요.',
      closestItem: (shop, n) => shop + '에 신청 ' + n + '건',
      closestFar: '신청을 더 모아도 이웃 조건이 맞지 않아요. 이웃 가게가 더 필요해요.',
      why: '이렇게 정했어요',
      rule: 'AI가 정하지 않아요. 공개된 규칙으로 확인하고, 어느 가게부터 확인해도 결과가 같아요.',
      notOpen: '못 여는 가게',
      noticeTime: '20시 30분 알림',
      noticeNote: '알림 예시예요. 실제 문자는 보내지 않아요.',
      report: '다음 날 보고서 보기',
      retry: '신청을 바꿔 다시 보기'
    },

    notice: {
      shopOpen: { title: '오늘 23시 30분까지 열어요', body: (n, others) => '신청 ' + n + '건이 모였고 이웃 ' + others + '곳이 함께 열어요.' },
      shopPledges: { title: '오늘은 늦게 열지 않아요', body: (miss) => '신청이 ' + miss + '건 모자랐어요. 연장 인건비는 들지 않아요.' },
      shopShops: { title: '오늘은 늦게 열지 않아요', body: '신청 인원은 채웠지만 함께 열 이웃이 모자랐어요. 연장 인건비는 들지 않아요.' },
      guestOpen: { title: (shop) => shop + (ends(shop)?'이':'가')+' 23시 30분까지 열어요', body: '22시 이후에는 실내에서 조용히 만나요.' },
      guestClosed: { title: (shop) => topic(shop) + ' 오늘 늦게 열지 않아요', pledges: (miss) => '신청이 ' + miss + '건 모자랐어요.', shops: '함께 열 이웃이 모자랐어요.' },
      guestNone: { title: '오늘 늦게 여는 가게를 알려 드려요' },
      openList: (list) => '오늘 늦게 여는 곳: ' + list,
      openNone: '오늘 늦게 여는 가게는 없어요. 헛걸음하지 않게 미리 알려 드려요.'
    },

    report: {
      title: '밤별 보고서', titleReal: '성수카페거리의 밤',
      tonight: '점등한 가게가 모두 열었다면',
      opened: '문 연 가게', openedValue: (n) => n + '곳', until: '닫은 시각', untilValue: '23시 30분', untilNone: '평소대로',
      pledges: '모인 신청', pledgesValue: (n) => n + '건', pledgesOpen: (n) => '문 연 가게에 ' + n + '건',
      openedNone: '못 연 밤도 같은 양식으로 남겨요.',
      mineOpen: (shop) => shop + '의 22시 이후',
      visits: '결제한 손님', visitsValue: (n) => n + '명',
      rate: (n) => '결제한 비율 (신청 ' + n + '건 중)', rateValue: (r) => r + '%',
      visitsNote: '방문자 한 명이 한 번씩 결제한 예시예요. 한 명을 줄여 손익을 비교해 보세요.',
      sales: '22시 이후 매출', afterCost: '부가세와 식재료비를 빼면', afterCostGoods: '부가세와 원가를 빼면', wage: '인건비',
      plus: (w) => w === '0원' ? '일한 비용을 딱 채웠어요' : '일한 비용을 빼고 ' + w + '이 남아요', minus: (w) => '일한 비용보다 ' + w + '이 모자라요',
      profitNote: '전기·난방비와 결제 수수료를 빼기 전이에요.',
      mineClosed: (shop) => topic(shop) + ' 평소에 문 닫는 시각에 마쳤다고 보고 추가 인건비를 0원으로 잡았어요.',

      realTitle: '성수카페거리 · 2026년 12월',
      realBody: (n) => day(n.date) + ' ' + n.dow + '요일 성수카페거리에서 밤의 평균 인구는 저녁의 ' + n.popRatio + '%, 공개된 음식·음료 결제는 ' + n.payRatio + '%였어요.',
      realRange: (count, r) => '비교한 ' + count + '일의 인구는 ' + r.popRatio[0] + '~' + r.popRatio[1] + '%, 공개 결제는 ' + r.payRatio[0] + '~' + r.payRatio[1] + '%였어요.',
      realSo: '남아 있는 사람이 늦게까지 소비할지는 이 기록만으로 알 수 없어요. 그래서 먼저 신청을 받아요.',
      indexTitle: '저녁(17~21시)을 100으로 보면 밤(21~24시)은',
      indexPop: '평균 인구', indexPay: '공개 음식·음료 결제',
      indexMax: (n) => '3건씩 넣어 보면 ' + n,
      popTitle: '성수카페거리에 있던 사람', popUnit: '명', popNote: '통신 신호로 추정한 범위와 중간값이에요. 표는 30분마다 첫 기록을, 평균은 모든 5분 기록을 써요.',
      payTitle: '10분마다 공개된 음식·음료 결제', payUnit: '건', payNote: '신한카드 내국인 기록이에요. 표의 기록 칸은 1시간에 6칸이며, 미기록 시각은 평균에서 빼고 공개 건수만 합쳤어요. 결제 건수가 적은 일부 업종의 값은 공개되지 않아요.',
      hidden: (value, n, all) => {
        const seen = q => q.pay.slice(24).filter(w => w[1] !== null).length;
        const note = n && all ? '밤 결제는 이날 18칸 중 ' + seen(n) + '칸, 전체 ' + (all.length * 18) + '칸 중 ' + all.reduce((s, q) => s + seen(q), 0) + '칸을 기록했어요. 빠진 시각은 평균에서 뺐어요. ' : '';
        return note + '남은 밤의 비공개 업종 칸마다 3건을 넣어 보면 저녁의 ' + value + '%예요. 가정에 따른 비교예요.';
      },
      hiddenMark: '기록 없음·비공개',
      otherRatio: '45.2%는 2025년 4분기 상권 유동인구예요. 이 기록과 장소 경계·기간·집계 방법이 달라요.',
      evening: '저녁 17~21시', night: '밤 21~24시', average: '시간당 환산',
      crowd: (level) => "이날 17시 이후 가장 높은 혼잡도는 ‘" + level + "’이었어요. 시범에서는 ‘붐빔’일 때 홍보를 멈출 계획이에요.",
      rain: '비 온 날', dry: '맑거나 흐림',
      nightLabel: (n) => day(n.date) + ' ' + n.dow,
      table: '표로 보기', tableTime: '시각', tablePop: '인구(명)', tablePay: '공개 건수', payTableTitle: '시간대별 공개 결제와 기록 수',
      collected: (d) => {
        const t = (s) => day(s) + ' ' + s.slice(11, 16);
        const cut = d.gaps.map((g) => t(g[0]) + '부터 ' + t(g[1]) + '까지').join(', ');
        return d.from.slice(0, 4) + '년 ' + t(d.from) + '부터 ' + t(d.to) + '까지 5~10분마다 기록했어요.' + (cut ? ' ' + cut + '는 기록이 끊겼어요.' : '');
      },
      again: '처음부터 다시 해 보기',
      planTitle: '실제 골목에서는',
      plan: [
        '가게와 손님은 무료예요. 이용료는 상권 예산을 쓰는 상인회와 자치구에 제안할 계획이에요.',
        '2027년 4~5월 성수 두 골목에서 8주 시범을 제안하려고 해요. 골목마다 연장 후보 10곳과 QR을 둘 이웃 식당 20곳이 목표예요. 아직 협의 전이에요.',
        '도착과 결제를 따로 세어 결제 비율 가정과 비교해요. 영업시간과 전기·난방비를 기록해요. 근무에 동의한 성인만 남고, 민원이 오면 대응 후 다음 회차는 쉴 계획이에요.'
      ]
    },

    // 성수 가게에 직접 물어본 답 (js/survey.js). 물어본 가게가 없으면 화면에 나오지 않는다
    survey: {
      title: '성수 가게에 물어봤어요',
      lines: (s) => [
        s.asked ? s.when + ' 연장영업 응답 ' + s.asked + '곳 중 희망 ' + s.yes + '곳, 조건부 ' + s.conditional + '곳, 거절 ' + s.no + '곳이에요.' : '',
        s.asked && s.pledgesMedian ? '원하는 최소 신청 인원의 중앙값은 ' + s.pledgesMedian + '명이에요.' : '',
        s.qr && s.qr.asked ? s.when + ' 식당 QR 비치 응답 ' + s.qr.asked + '곳 중 희망 ' + s.qr.yes + '곳, 조건부 ' + s.qr.conditional + '곳, 거절 ' + s.qr.no + '곳이에요.' : ''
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
      early: '가게가 영업 조건을 정하고 있어요. 오후 5시부터 신청할 수 있어요.',
      waitReport: '진행자가 보고서를 열면 함께 볼 수 있어요.',
      waiting: '진행자가 영업 결과를 열면 이 화면에 표시돼요.',
      connecting: '골목에 들어가는 중이에요',
      lost: '연결이 끊겼어요. 다시 잇는 중이에요.',
      gone: '이 골목은 지금 열려 있지 않아요.',
      goneBody: '혼자서도 가게와 손님을 모두 해 볼 수 있어요.',
      missed: '방금 누른 것이 가게에 닿지 않았어요. 다시 눌러 주세요.',
      alone: '혼자 해 보기'
    },

    scene: {
      label: (open, total) => '골목 그림. 가게 ' + total + '곳 중 ' + open + '곳이 켜져 있어요.',
      shop: (name, n, m, state) => name + ', 신청 ' + m + '건 중 ' + n + '건' + (state ? ', ' + state : ''),
      plain: (name, state) => name + (state ? ', ' + state : ''),
      open: '켜짐', closed: '꺼짐', short: '이웃 부족', here: '지금 여기', mine: '내 가게',
      forecast: '22시 이후 예상',
      bulb: '신청 기준까지 한 건에 전구 하나가 켜져요'
    },

    // 추가한 문구
    reportMore: {
      // 17시부터 센 분을 '19시 30분'처럼 쓴다
      clock: (min) => (17 + Math.floor(min / 60)) + '시' + (min % 60 ? ' ' + (min % 60) + '분' : ''),
      mean: '평균',
      moneyNone: '결제 1건 금액과 원가 비율을 넣지 않아서 돈은 계산하지 않았어요.',
      tableHidden: '비공개 칸',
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

;

/* js/engine.js */
// Lighting rule for a conditional joint late opening. Same rule as engine.py.
// shops:   [{id, k, m}]   k = least number of OTHER shops that must also open,
//                         m = least number of pledged visitors for this shop
// pledges: [{visitor, shop}]  free pledges; one visitor counts once per shop
// Returns {lit, open, stable, off, rounds}. Pledges for a switched-off shop lapse.
function lightAlley(shops, pledges, minOpen) {
  if (minOpen === undefined) minOpen = 5;
  var count = new Map(), seen = new Set();
  shops.forEach(function (s) { count.set(s.id, 0); });
  pledges.forEach(function (p) {
    var key = JSON.stringify([p.visitor, p.shop]);
    if (count.has(p.shop) && !seen.has(key)) {
      seen.add(key);
      count.set(p.shop, count.get(p.shop) + 1);
    }
  });
  return decideAlley(shops, function (id) { return count.get(id); }, minOpen);
}

// 예시 신청과 실제 신청을 이미 합친 화면은 명단을 다시 만들 필요가 없다.
// 두 입력 방식이 같은 비교와 동시 탈락 절차를 거치도록 결정은 한 곳에 둔다.
lightAlley.fromCounts = function (shops, totals, minOpen) {
  return decideAlley(shops, function (id) {
    var n = Object.prototype.hasOwnProperty.call(totals, id) ? totals[id] : 0;
    return Number.isSafeInteger(n) && n >= 0 ? n : 0;
  }, minOpen === undefined ? 5 : minOpen);
};

function decideAlley(shops, countAt, minOpen) {
  var on = shops.slice(), off = [], rounds = 0;
  while (true) {
    var n = on.length, keep = [], failed = [];
    on.forEach(function (s) {
      if (countAt(s.id) < s.m) failed.push({ id: s.id, reason: 'pledges' });
      else if (n - 1 < s.k) failed.push({ id: s.id, reason: 'shops' });
      else keep.push(s);
    });
    if (failed.length === 0) break;
    rounds += 1;
    failed.forEach(function (f) { off.push({ id: f.id, round: rounds, reason: f.reason }); });
    on = keep;
  }
  var stable = on.map(function (s) { return s.id; });
  var lit = stable.length >= minOpen;
  return { lit: lit, open: lit ? stable : [], stable: stable, off: off, rounds: rounds };
}

if (typeof module !== 'undefined') module.exports = { lightAlley: lightAlley };

;

/* js/quarter.js */
// 서울시 상권분석서비스 OA-15572, OA-15577, OA-15568. data/build_quarter.py로 생성.
(function (A) {
  A.quarter = {
  "period": "20254",
  "place": "성수동카페거리",
  "code": "3110131",
  "days": 92,
  "sample": {
    "all": 1198,
    "alleys": 746,
    "minEvening": 100000000,
    "salesOnly": 2,
    "populationOnly": 180,
    "populationRank": 3,
    "medianFoodRatio": 47.10201868800193
  },
  "population": {
    "evening": 238479,
    "night": 80925,
    "ratio": 45.24507398974333
  },
  "food": {
    "eveAmount": 3371594188,
    "nightAmount": 847679569,
    "eveCount": 111568,
    "nightCount": 16402,
    "ratio": 33.52240401161035,
    "registered": 224,
    "omittedSales": [
      "CS100003",
      "CS100007"
    ],
    "omittedStores": [
      "CS100007"
    ]
  },
  "cafe": {
    "code": "CS100010",
    "registered": 48,
    "closed": 1,
    "eveAmount": 407950851,
    "nightAmount": 29856347,
    "eveCount": 25656,
    "nightCount": 2099,
    "ticket": 14224,
    "countRatio": 10.908429477185322,
    "perDay": 22.815217391304348,
    "perStoreDay": 0.47531702898550726
  },
  "dessert": {
    "code": "CS100005",
    "registered": 14,
    "closed": 1,
    "eveAmount": 30616924,
    "nightAmount": 4187491,
    "eveCount": 3168,
    "nightCount": 320,
    "ticket": 13086,
    "countRatio": 13.468013468013469,
    "perDay": 3.4782608695652173,
    "perStoreDay": 0.2484472049689441
  },
  "restaurant": {
    "code": "CS100001",
    "registered": 62,
    "closed": 0,
    "eveAmount": 1767084022,
    "nightAmount": 588572976,
    "eveCount": 42783,
    "nightCount": 9346,
    "ticket": 62976,
    "countRatio": 29.126833867034417,
    "perDay": 101.58695652173913,
    "perStoreDay": 1.6384992987377278
  }
};
  if (typeof module !== 'undefined') module.exports = A.quarter;
})(globalThis.Alley = globalThis.Alley || {});

;

/* js/weekend.js */
// 출처: 서울특별시·KT, 서울시 통신데이터. data/build_weekend.py로 계산한 역별 요약.
(function (A) {
  A.weekend = {
  "credit": "출처: 서울특별시·KT, 서울시 통신데이터",
  "code": "OA-22784",
  "radius": 500,
  "first": "2025-12-01",
  "last": "2026-01-31",
  "dates": [
    "2025-12-05",
    "2025-12-06",
    "2025-12-12",
    "2025-12-13",
    "2025-12-19",
    "2025-12-20",
    "2025-12-26",
    "2025-12-27",
    "2026-01-02",
    "2026-01-03",
    "2026-01-09",
    "2026-01-10",
    "2026-01-16",
    "2026-01-17",
    "2026-01-23",
    "2026-01-24",
    "2026-01-30",
    "2026-01-31"
  ],
  "zones": {
    "성수역": {
      "cells": 13,
      "candidateCells": 13,
      "fri": {
        "days": 9,
        "evening": 34171,
        "late": 16132,
        "ratio": 47.2,
        "min": 46.1,
        "max": 47.7,
        "parts": 918,
        "masked": 0,
        "outside": 54,
        "visibleRatio": 47.2
      },
      "sat": {
        "days": 9,
        "evening": 30185,
        "late": 14968,
        "ratio": 49.6,
        "min": 47.3,
        "max": 52.1,
        "parts": 918,
        "masked": 0,
        "outside": 54,
        "visibleRatio": 49.6
      }
    },
    "뚝섬역": {
      "cells": 9,
      "candidateCells": 13,
      "fri": {
        "days": 9,
        "evening": 26111,
        "late": 14762,
        "ratio": 56.5,
        "min": 53.7,
        "max": 59.9,
        "parts": 594,
        "masked": 0,
        "outside": 0,
        "visibleRatio": 53.2
      },
      "sat": {
        "days": 9,
        "evening": 21216,
        "late": 13951,
        "ratio": 65.8,
        "min": 61.7,
        "max": 68.2,
        "parts": 594,
        "masked": 0,
        "outside": 0,
        "visibleRatio": 62.9
      }
    },
    "서울숲역": {
      "cells": 8,
      "candidateCells": 13,
      "fri": {
        "days": 9,
        "evening": 15744,
        "late": 11611,
        "ratio": 73.7,
        "min": 70.0,
        "max": 78.1,
        "parts": 486,
        "masked": 0,
        "outside": 0,
        "visibleRatio": 63.8
      },
      "sat": {
        "days": 9,
        "evening": 14100,
        "late": 11327,
        "ratio": 80.3,
        "min": 76.3,
        "max": 84.6,
        "parts": 486,
        "masked": 0,
        "outside": 0,
        "visibleRatio": 71.2
      }
    }
  }
};
  if (typeof module !== 'undefined') module.exports = A.weekend;
})(globalThis.Alley = globalThis.Alley || {});

;

/* js/candidates.js */
// 서울 열린데이터광장 OA-15572, OA-15568, OA-21285. data/build_candidates.py로 생성.
(function(A){
  A.candidates = {
  "quarter": "20254",
  "exposure": [
    13,
    13
  ],
  "areas": {
    "3110131": {
      "name": "성수동카페거리",
      "flow": [
        167815,
        145979
      ],
      "coverage": 8,
      "omitted": [
        "CS100003",
        "CS100007"
      ],
      "payments": [
        73571,
        64965
      ]
    },
    "3110137": {
      "name": "성수초등학교",
      "flow": [
        289261,
        225655
      ],
      "coverage": 8,
      "omitted": [
        "CS100005",
        "CS100007"
      ],
      "payments": [
        64511,
        17757
      ]
    }
  },
  "poi": "POI068",
  "name": "성수카페거리",
  "hours": [
    17,
    18,
    19,
    20,
    21,
    22,
    23
  ],
  "days": [
    {
      "date": "2026-12-05",
      "weekday": "토",
      "fetched": "2026-12-04 23:55:40",
      "updated": "2026-12-04 23:50",
      "type": [
        "비",
        "비",
        "비",
        "비",
        "비",
        "비",
        "비"
      ],
      "chance": [
        80,
        80,
        80,
        90,
        90,
        90,
        80
      ]
    },
    {
      "date": "2026-12-11",
      "weekday": "금",
      "fetched": null,
      "updated": null,
      "type": [
        null,
        null,
        null,
        null,
        null,
        null,
        null
      ],
      "chance": [
        null,
        null,
        null,
        null,
        null,
        null,
        null
      ]
    },
    {
      "date": "2026-12-12",
      "weekday": "토",
      "fetched": null,
      "updated": null,
      "type": [
        null,
        null,
        null,
        null,
        null,
        null,
        null
      ],
      "chance": [
        null,
        null,
        null,
        null,
        null,
        null,
        null
      ]
    },
    {
      "date": "2026-12-18",
      "weekday": "금",
      "fetched": "2026-12-17 23:55:40",
      "updated": "2026-12-17 23:50",
      "type": [
        "없음",
        "없음",
        "없음",
        "없음",
        "없음",
        "없음",
        "없음"
      ],
      "chance": [
        0,
        20,
        30,
        30,
        30,
        30,
        30
      ]
    }
  ]
};
  if(typeof module!=='undefined')module.exports=A.candidates;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/schedule.js */
// 보고서 조회와 사장님 조건에서 같은 요일 제안 도구를 쓴다. 실제 신청과 점등 상태는 바꾸지 않는다.
(function(A){
  'use strict';
  const valid=n=>Number.isSafeInteger(n)&&n>=0;
  const pair=v=>Array.isArray(v)&&v.length===2&&v.every(valid);
  function first(q){
    if(!pair(q?.flow)||!pair(q.payments))return null;
    const a=Math.sign(q.flow[0]-q.flow[1]), b=Math.sign(q.payments[0]-q.payments[1]);
    return !a||a!==b?null:a>0?'금':'토';
  }
  function screen(q,weekday,outlook){
    const kinds=['없음','비','비/눈','눈','소나기','빗방울','빗방울/눈날림','눈날림'];
    if(!['금','토'].includes(weekday)||
       ![outlook?.type,outlook?.chance].every(list=>Array.isArray(list)&&list.length===7))return 'hold';
    for(let i=0;i<7;i++)if(!kinds.includes(outlook.type[i])||!valid(outlook.chance[i])||outlook.chance[i]>100)return 'hold';
    if(outlook.type.some(t=>t!=='없음'))return 'exclude';
    const priority=first(q);
    return !priority?'hold':priority===weekday?'candidate':'compare';
  }
  const el=(tag,cls,text)=>{
    const e=document.createElement(tag);
    if(cls)e.className=cls;
    if(text!==undefined)e.textContent=text;
    return e;
  };
  const md=day=>Number(day.slice(5,7))+'월 '+Number(day.slice(8,10))+'일';
  function details(data){
    const body=el('div','candidate-content');
    const q=data.areas['3110131'];
    const lead=el('p','candidate-lead','성수동카페거리 · 2026년 12월');
    const intro=el('p','candidate-caption','유동인구와 외식 결제 건수가 모두 많은 요일부터 봐요. 전날 비 예보가 있으면 빼요.');
    const days=el('div','candidate-days');
    days.setAttribute('role','group');days.setAttribute('aria-label','전날 예보로 비교할 날짜');
    const target=el('div','candidate-why');
    target.setAttribute('role','status');target.setAttribute('aria-atomic','true');
    const labels={candidate:'후보',hold:'보류',exclude:'제외',compare:'비교'};
    const choose=i=>{
      const d=data.days[i], tag=screen(q,d.weekday,d);
      for(const [j,b] of [...days.children].entries())b.setAttribute('aria-pressed',String(i===j));
      const date=md(d.date)+' '+d.weekday+'요일';
      const msg={
        candidate:date+'은 후보예요',
        hold:date+'은 예보가 없어 보류해요',
        exclude:date+'은 비 예보로 제외해요',
        compare:date+'은 비교할 날이에요'
      };
      target.dataset.why=tag;
      target.replaceChildren(el('strong','',msg[tag]));
      if(tag==='hold'){
        target.append(el('p','','전날 밤 11시대에 수집한 예보가 없어요. 비가 안 왔다고 가정하지 않아요.'));
      }else{
        const rainy=d.type.filter(x=>x!=='없음').length;
        const rain=rainy?'7개 시각 중 '+rainy+'개에 강수 예보가 있어요.':'7개 시각 모두 강수형태가 ‘없음’이에요.';
        target.append(el('p','','오후 5시부터 밤 11시까지 '+rain),
          el('p','candidate-odds','강수확률  ·  22시 '+d.chance[5]+'%  /  23시 '+d.chance[6]+'%'),
          el('p','candidate-time',md(d.fetched)+' '+d.fetched.slice(11,13)+'시 '+d.fetched.slice(14,16)+'분 수집 · '+d.updated.slice(-5)+' 갱신'));
      }
    };
    data.days.forEach((d,i)=>{
      const b=el('button','candidate-day');
      b.type='button';b.dataset.target=d.date;
      const state=labels[screen(q,d.weekday,d)];
      b.setAttribute('aria-label',md(d.date)+' '+d.weekday+' · '+state);
      b.append(el('span','',Number(d.date.slice(8))+'일 '+d.weekday),' ',el('strong','',state));
      b.onclick=()=>choose(i);
      days.append(b);
    });
    choose(data.days.length-1);
    const more=el('details','candidate-data');
    more.append(el('summary','','금요일부터 보는 이유'),el('p','candidate-caption','2025년 4분기 금·토 각 13일의 하루 전체 자료예요. 두 후보지 모두 금요일 값이 컸어요.'));
    for(const row of Object.values(data.areas)){
      const table=el('table','candidate-table');
      table.append(el('caption','',row.name+' 상권'));
      const head=table.createTHead().insertRow();
      for(const name of ['공개 지표','금요일','토요일']){
        const c=el('th','',name);c.scope='col';head.append(c);
      }
      const group=table.createTBody();
      for(const [label,values] of [['유동인구 수',row.flow],['외식 결제(건)',row.payments]]){
        const tr=group.insertRow();
        const th=el('th','',label);th.scope='row';tr.append(th);
        for(const value of values)tr.insertCell().textContent=value.toLocaleString('ko-KR');
      }
      more.append(table);
    }
    more.append(el('p','candidate-caption','외식 10개 업종 중 각 상권에 공개된 8개 업종의 추정 건수를 합쳤어요. 요일 합계로 밤 매출을 예측하지 않아요.'),
      el('p','candidate-source','서울 열린데이터광장 · 추정매출과 길단위인구 2025년 4분기. 2026년 12월 3~4일 수집. 예보는 실시간 도시데이터 성수카페거리 지점에서 전날 밤 11시대 마지막 수집분을 사용했어요. 성수초등학교 상권에는 이 예보를 적용하지 않았어요.'));
    const caution=el('p','candidate-caption','당시 예보를 다시 본 예시예요. 실제 운영 전에는 날씨를 다시 확인해요. 영업 여부는 가게와 손님이 정해요.');
    body.append(lead,intro,days,target,caution,more);
    return body;
  }
  A.schedule={first,screen,details};
  if(typeof module!=='undefined')module.exports=A.schedule;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/suggest.js */
// 가게가 늦게 열 때 몇 건의 신청을 걸면 좋을지 계산한다.
// 소수 계산에서 생기는 오차를 피하려고 나눗셈 앞까지는 정수로 계산한다.
(function (A) {
  const quarter = A.quarter || (typeof require === 'function' ? require('./quarter.js') : null);
  const TRADES = Object.freeze({
    cafe: Object.freeze({ name: '카페', ticket: quarter.cafe.ticket, stat: '커피·음료', people: 1 }),
    dessert: Object.freeze({ name: '디저트', ticket: quarter.dessert.ticket, stat: '제과점', people: 1 }),
    food: Object.freeze({ name: '식당', ticket: quarter.restaurant.ticket, stat: '한식음식점', people: 2 }),
    goods: Object.freeze({ name: '소품점', ticket: null, stat: null, people: 1 })
  });
  const HOURLY_WAGE = 10700;
  const EXTRA_HOURS = 1.5;
  const VAT = 1.1;
  const FOOD_COST = 0.407;
  const MAX_PLEDGES = 20;
  const TICKET_MIN = 1000;
  const TICKET_MAX = 1000000;
  const COST_MAX = 0.95;

  const isTrade = (t) => typeof t === 'string' && Object.prototype.hasOwnProperty.call(TRADES, t);
  const isNum = (n) => typeof n === 'number' && Number.isFinite(n);
  // 올림 나눗셈을 정수로 한다
  const ceilDiv = (a, b) => Math.floor((a + b - 1) / b);

  const validTicket = (n) => isNum(n) && n >= TICKET_MIN && n <= TICKET_MAX;
  const validCost = (n) => isNum(n) && n >= 0 && n <= COST_MAX;

  // 부가세와 원가를 뺀 결제 1건의 남는 돈. 원가 비율은 백만분율 정수로 바꿔 계산한다
  function leftOf(ticket, costRate) {
    const ppm = Math.round(costRate * 1e6);
    return Math.round((ticket * (1e6 - ppm)) / (VAT * 1e6));
  }

  // 1시간 30분 더 남는 사람의 인건비. 5인 이상 가게에서 직원이 남을 때만 가산한다
  function wagesOf(people, premium, rate = HOURLY_WAGE) {
    const base = rate * EXTRA_HOURS * people;
    return premium ? { min: Math.ceil((base * 3) / 2), max: Math.ceil(base * 2) } : { min: Math.ceil(base), max: Math.ceil(base) };
  }

  function empty() {
    return { ready: false, ticket: null, costRate: null, left: null, wageMin: null, wageMax: null,
      needMin: null, needMax: null, visitRate: null, pledges: null, required: null,
      pledgesAt30: null, pledgesAt50: null, over: false, shortfall: null };
  }

  function calc(input) {
    const o = input && typeof input === 'object' ? input : {};
    if (!isTrade(o.trade)) return empty();
    const trade = TRADES[o.trade];
    const ticket = o.trade === 'goods' ? o.ticket : trade.ticket;
    const costRate = o.trade === 'goods' ? o.costRate : FOOD_COST;
    if (!validTicket(ticket) || !validCost(costRate)) return empty();

    const people = o.people === 1 || o.people === 2 ? o.people : trade.people;
    const premium = o.stayer === 'staff' && o.big === true;
    const left = leftOf(ticket, costRate);
    const wage = wagesOf(people, premium);
    const needMin = ceilDiv(wage.min, left);
    const needMax = ceilDiv(wage.max, left);
    // 인건비와 별개로 모든 가게에서 신청자 10명 중 3명이 결제한다고 가정한다.
    const rate10 = 3;
    // 한도는 화면에서 다룰 수 있는 수다. 손해를 메우는 데 필요한 수를 자르지 않는다.
    const required = ceilDiv(needMax * 10, rate10);
    const over = required > MAX_PLEDGES;
    const pledges = over ? null : required;
    // 시범 목표는 비교용이다. 추천, 한도 결정, 정산에는 쓰지 않는다.
    const pledgesAt50 = premium ? ceilDiv(needMax * 10, 5) : null;
    const shortfall = Math.max(0, wage.max - left * MAX_PLEDGES * rate10 / 10);
    return { ready: true, ticket, costRate, left, wageMin: wage.min, wageMax: wage.max,
      needMin, needMax, visitRate: rate10 / 10, pledges, required, over, shortfall,
      pledgesAt30: required, pledgesAt50 };
  }

  A.suggest = { TRADES, HOURLY_WAGE, EXTRA_HOURS, VAT, FOOD_COST, MAX_PLEDGES,
    TICKET_MIN, TICKET_MAX, COST_MAX, calc, isTrade, validTicket, validCost, leftOf, wagesOf };
  if (typeof module !== 'undefined') module.exports = A.suggest;
})(globalThis.Alley = globalThis.Alley || {});

;

/* js/alley.js */
// 하루 저녁 골목의 상태. 모든 함수는 새 상태를 돌려주고 받은 상태는 바꾸지 않는다.
// 잘못된 값이 들어오면 받은 상태를 그대로 돌려준다.
(function (A) {
  const MIN_OPEN = 5, K_MIN = 4, K_MAX = 7, M_MIN = 1, M_MAX = 20, CROWD_MAX = 30, REAL_MAX = 999;
  const WALK_SPEED = 67;
  const PHASES = ['intro', 'condition', 'pledge', 'result', 'report'];
  const ROLES = ['shop', 'guest'];
  const WANTS = ['cafe', 'dessert', 'food', 'goods', 'all'];
  const STAYERS = ['owner', 'staff'];
  const SPOTS = Object.freeze({
    r1: Object.freeze({ name: '이웃 식당 1', x: 0 }),
    r2: Object.freeze({ name: '이웃 식당 2', x: 62 }),
    sns: Object.freeze({ name: 'SNS', x: null })
  });
  // x는 골목 입구에서 잰 거리(m), crowd는 20시 30분까지 모이는 가상 손님의 신청이다
  const DEMO = Object.freeze([
    { id: 'A', trade: 'cafe', x: 20, side: 0, k: 4, m: 10, crowd: 9, mine: true },
    { id: 'B', trade: 'dessert', x: 45, side: 0, k: 4, m: 10, crowd: 11, mine: false },
    { id: 'C', trade: 'goods', x: 70, side: 0, k: 4, m: 8, crowd: 8, mine: false },
    { id: 'D', trade: 'cafe', x: 95, side: 0, k: 4, m: 10, crowd: 12, mine: false },
    { id: 'E', trade: 'dessert', x: 33, side: 1, k: 4, m: 10, crowd: 10, mine: false },
    { id: 'F', trade: 'food', x: 52, side: 1, k: 4, m: 6, crowd: 3, mine: false },
    { id: 'G', trade: 'goods', x: 81, side: 1, k: 4, m: 10, crowd: 6, mine: false },
    { id: 'H', trade: 'cafe', x: 108, side: 1, k: 6, m: 10, crowd: 11, mine: false }
  ].map((s) => Object.freeze(s)));
  // 가상 손님이 모이는 빠르기. 가게마다 다르게 차오르도록 지수를 다르게 둔다
  const SPEEDS = [0.8, 1.3, 0.6, 1.0, 1.5, 0.7, 1.2, 0.9];

  // ---------- 작은 도구 ----------
  const has = (o, k) => o !== null && typeof o === 'object' && Object.prototype.hasOwnProperty.call(o, k);
  const isInt = (n, lo, hi) => Number.isInteger(n) && n >= lo && n <= hi;
  const isObj = (o) => o !== null && typeof o === 'object' && !Array.isArray(o);
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const isVisitor = (v) => typeof v === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(v) && v !== '__proto__';

  // 다른 파일은 불러온 뒤에 함수 안에서만 찾는다. 노드 테스트에서는 직접 불러온다
  function lib(name, file) {
    if (A[name]) return A[name];
    if (typeof require === 'function') return require('./' + file);
    return null;
  }
  const suggest = () => lib('suggest', 'suggest.js');
  const copy = () => lib('copy', 'copy.js');
  function engine() {
    if (typeof globalThis.lightAlley === 'function') return globalThis.lightAlley;
    if (typeof require === 'function') return require('./engine.js').lightAlley;
    return null;
  }

  function valid(state) {
    return isObj(state) && isObj(state.pledges) && isObj(state.my) && Array.isArray(state.shops) &&
      state.shops.every(isObj) && state.shops.some((s) => s.mine === true);
  }
  const shopOf = (state, id) => (valid(state) && state.shops.find((s) => s.id === id)) || null;
  const mineShop = (state) => state.shops.find((s) => s.mine) || null;
  const pledgeOf = (state, visitorId) => (has(state.pledges, visitorId) ? state.pledges[visitorId] : null);
  const isOn = (phase, list) => list.indexOf(phase) >= 0;

  function withShop(state, id, patch) {
    return Object.assign({}, state, { shops: state.shops.map((s) => (s.id === id ? Object.assign({}, s, patch) : s)) });
  }

  function label(shop, zone) {
    const trades = suggest().TRADES;
    if (!isObj(shop) || !has(trades, shop.trade) || typeof shop.id !== 'string') return '';
    return A.geo ? A.geo.shopName(shop, zone) : trades[shop.trade].name + ' ' + shop.id;
  }

  // ---------- 만들기와 단계 ----------
  function create() {
    const state = {
      v: 1, phase: 'intro', role: 'shop', spot: 'r1', want: 'cafe',
      my: { trade: 'cafe', big: false, stayer: 'owner', people: 1, ticket: null, costRate: null, mTouched: false },
      shops: DEMO.map((s) => Object.assign({}, s)),
      pledges: {}, result: null, payments: null
    };
    return syncMine(state);
  }

  // 내 가게(A)의 업종, 가상 손님, 신청 조건을 제안값에 맞춘다
  function syncMine(state) {
    const mine = mineShop(state);
    const s = suggest().calc(state.my);
    const patch = { trade: state.my.trade, crowd: 0 };
    if (s.ready && !s.over) {
      patch.crowd = Math.max(0, s.pledges - 1);
      if (!state.my.mTouched) patch.m = s.pledges;
    }
    return withShop(state, mine.id, patch);
  }

  // 입력이 덜 됐거나 손익 기준이 한도 밖이면 시간표, 역할 전환, 뒤로 가기에도 같은 규칙을 적용한다.
  function canAdvance(state) {
    const r = suggest().calc(state.my);
    return r.ready && !r.over;
  }

  // 소개에서 바로 보고서로 가면 결정하지 않는다. 가상의 밤 없이 실제 기록만 본다
  function setPhase(state, phase) {
    if (!valid(state) || !isOn(phase, PHASES) || phase === state.phase) return state;
    if (state.phase === 'condition' && !canAdvance(state)) return phase === 'intro' ? create() : state;
    const judged = phase === 'result' || phase === 'report';
    const next = Object.assign({}, state, { phase, result: null, payments: judged ? state.payments : null });
    if (judged && !(phase === 'report' && state.phase === 'intro')) next.result = judge(next);
    return next;
  }

  // 브라우저의 뒤로, 앞으로 가기. same: 이 기록이 지금 저녁의 것이다
  // '처음부터' 앞의 저녁이 남긴 기록이면 결정하지 않는다: 결정 자리에는 신청 화면을, 보고서 자리에는 실제 기록만 보여 준다
  function revisit(state, entry, same) {
    if (!valid(state) || !isObj(entry) || !isOn(entry.phase, PHASES)) return state;
    let s = state;
    const to = !same && entry.phase === 'result' ? 'pledge' : entry.phase;
    if (to !== s.phase) {
      if (to === 'condition') s = setRole(s, 'shop');
      if (to === 'report' && (entry.real || !same)) s = setPhase(s, 'intro');
      s = setPhase(s, to);
    }
    const early = isOn(s.phase, ['intro', 'condition']);
    if (isOn(entry.role, ROLES) && !(entry.role === 'guest' && early)) s = setRole(s, entry.role);
    return s;
  }

  function setRole(state, role) {
    if (!valid(state) || !isOn(role, ROLES) || role === state.role) return state;
    if (state.phase === 'condition' && role === 'guest' && !canAdvance(state)) return state;
    const next = Object.assign({}, state, { role });
    // 손님은 17시부터 오므로 손님이 되면 신청 단계로 간다
    if (role === 'guest' && isOn(state.phase, ['intro', 'condition'])) return setPhase(next, 'pledge');
    return next;
  }

  function setSpot(state, spot) {
    if (!valid(state) || !has(SPOTS, spot) || spot === state.spot) return state;
    return Object.assign({}, state, { spot });
  }

  function setWant(state, want) {
    if (!valid(state) || !isOn(want, WANTS) || want === state.want) return state;
    return Object.assign({}, state, { want });
  }

  // ---------- 16시 조건 ----------
  function readMy(my, patch) {
    const S = suggest();
    const next = Object.assign({}, my);
    if (S.isTrade(patch.trade) && patch.trade !== my.trade) {
      next.trade = patch.trade;
      next.people = S.TRADES[patch.trade].people;
    }
    if (typeof patch.big === 'boolean') next.big = patch.big;
    if (isOn(patch.stayer, STAYERS)) next.stayer = patch.stayer;
    if (patch.people === 1 || patch.people === 2) next.people = patch.people;
    // 빈 칸이나 범위 밖의 값은 '아직 없음'(null)으로 둔다
    if (patch.ticket === null || typeof patch.ticket === 'number') next.ticket = S.validTicket(patch.ticket) ? patch.ticket : null;
    if (patch.costRate === null || typeof patch.costRate === 'number') next.costRate = S.validCost(patch.costRate) ? patch.costRate : null;
    return next;
  }

  const sameMy = (a, b) => Object.keys(a).every((k) => a[k] === b[k]);

  // 같은 화면을 다시 보는 것과 16시 설정을 바꿔 다른 가게·조건으로 체험하는 것을 구분한다.
  function newTerms(state) {
    return Object.assign({}, state, { pledges: {}, result: null, payments: null });
  }

  function setMy(state, patch) {
    if (!valid(state) || !isObj(patch) || !isOn(state.phase, ['intro', 'condition'])) return state;
    const my = readMy(state.my, patch);
    if (sameMy(my, state.my)) return state;
    return syncMine(Object.assign(newTerms(state), { my }));
  }

  function setCondition(state, cond) {
    if (!valid(state) || !isObj(cond)) return state;
    const free = isOn(state.phase, ['intro', 'condition']);
    if (!free && state.phase !== 'pledge') return state;
    const mine = mineShop(state);
    const allowed = (v, lo, hi, now) => isInt(v, lo, hi) && v !== now && (free || v < now);
    const patch = {};
    if (allowed(cond.k, K_MIN, K_MAX, mine.k)) patch.k = cond.k;
    if (allowed(cond.m, M_MIN, M_MAX, mine.m)) patch.m = cond.m;
    if (!Object.keys(patch).length) return state;
    const next = withShop(free ? newTerms(state) : state, mine.id, patch);
    if (patch.m === undefined) return next;
    return Object.assign(next, { my: Object.assign({}, state.my, { mTouched: true }) });
  }

  function useSuggestion(state) {
    if (!valid(state) || state.phase !== 'condition') return state;
    const s = suggest().calc(state.my);
    const mine = mineShop(state);
    if (!s.ready || s.over || (!state.my.mTouched && mine.m === s.pledges)) return state;
    const next = mine.m === s.pledges ? state : newTerms(state);
    return syncMine(Object.assign({}, next, { my: Object.assign({}, state.my, { mTouched: false }) }));
  }

  // ---------- 17시 신청 ----------
  function pledge(state, visitorId, shopId) {
    if (shopId === null) return cancel(state, visitorId);
    if (!valid(state) || state.phase !== 'pledge' || !isVisitor(visitorId) || !shopOf(state, shopId)) return state;
    if (pledgeOf(state, visitorId) === shopId) return state;
    const pledges = Object.assign({}, state.pledges, { [visitorId]: shopId });
    return Object.assign({}, state, { pledges });
  }

  function cancel(state, visitorId) {
    if (!valid(state) || state.phase !== 'pledge' || !has(state.pledges, visitorId)) return state;
    const pledges = Object.assign({}, state.pledges);
    delete pledges[visitorId];
    return Object.assign({}, state, { pledges });
  }

  function addCrowd(state, shopId, n) {
    const shop = shopOf(state, shopId);
    if (!shop || state.phase !== 'pledge' || !Number.isInteger(n)) return state;
    const crowd = clamp(shop.crowd + n, 0, CROWD_MAX);
    return crowd === shop.crowd ? state : withShop(state, shopId, { crowd });
  }

  const crowdOf = (s) => (isInt(s.crowd, 0, CROWD_MAX) ? s.crowd : 0);

  // 손님이 실제로 누른 신청 수
  function realCounts(state) {
    const out = {};
    state.shops.forEach((s) => { out[s.id] = 0; });
    Object.keys(state.pledges).forEach((v) => {
      const id = state.pledges[v];
      if (has(out, id)) out[id] += 1;
    });
    return out;
  }

  function counts(state) {
    if (!valid(state)) return {};
    const real = realCounts(state);
    const out = {};
    state.shops.forEach((s) => { out[s.id] = crowdOf(s) + real[s.id]; });
    return out;
  }

  function count(state, shopId) {
    const c = counts(state);
    return has(c, shopId) ? c[shopId] : 0;
  }

  // t(0~1) 시점의 신청 수. 가상 손님은 17시부터 20시 25분까지 가게마다 다른 빠르기로 모인다
  function crowdAt(state, t) {
    if (!valid(state)) return {};
    const time = typeof t === 'number' && !Number.isNaN(t) ? clamp(t, 0, 1) : 1;
    const real = realCounts(state);
    const out = {};
    state.shops.forEach((s, i) => {
      out[s.id] = Math.round(crowdOf(s) * Math.pow(time, SPEEDS[i % SPEEDS.length])) + real[s.id];
    });
    return out;
  }

  // ---------- 저녁 8시 30분 영업 결과 ----------
  function emptyJudgement() {
    return { lit: false, open: [], rounds: [], off: {} };
  }

  // 신청 수(cnt)로 engine.js의 lightAlley를 돌리고 차수별 기록을 만든다
  function applyCounts(run, shops, cnt) {
    if (typeof run.fromCounts === 'function') return run.fromCounts(shops, cnt, MIN_OPEN);
    // 코드를 갱신하는 동안 브라우저가 이전 버전의 엔진을 갖고 있을 수도 있다.
    const pledges = [];
    shops.forEach((s) => { for (let i = 0; i < cnt[s.id]; i += 1) pledges.push({ visitor: i, shop: s.id }); });
    return run(shops, pledges, MIN_OPEN);
  }

  function judgeCounts(shops, cnt) {
    const run = engine();
    if (!run) return emptyJudgement();
    const out = applyCounts(run, shops, cnt);
    const rounds = [];
    const off = {};
    let on = shops;
    for (let n = 1; n <= out.rounds; n += 1) {
      const failed = out.off.filter((o) => o.round === n).map((o) => failure(shops, cnt, on, o));
      rounds.push({ n, on: on.map((s) => s.id), failed });
      failed.forEach((f) => { off[f.id] = { round: n, reason: f.reason, have: f.have, need: f.need }; });
      on = on.filter((s) => !has(off, s.id));
    }
    if (on.length) rounds.push({ n: out.rounds + 1, on: on.map((s) => s.id), failed: [] });
    return { lit: out.lit, open: out.open.slice(), rounds, off };
  }

  function failure(shops, cnt, on, o) {
    const shop = shops.find((s) => s.id === o.id);
    if (o.reason === 'pledges') return { id: o.id, reason: 'pledges', have: cnt[o.id], need: shop.m };
    return { id: o.id, reason: 'shops', have: on.length - 1, need: shop.k };
  }

  function judge(state) {
    if (!valid(state)) return emptyJudgement();
    return judgeCounts(state.shops, counts(state));
  }

  // 5곳 이상이 열리게 하는 가장 적은 추가 신청. 크기 t마다 이웃 조건이 맞는 가게 중 모자람이 가장 적은 t곳을 고른다
  function cheapest(shops, cnt) {
    let best = null;
    for (let t = MIN_OPEN; t <= shops.length; t += 1) {
      const pool = shops.filter((s) => s.k <= t - 1)
        .map((s, i) => ({ id: s.id, n: Math.max(0, s.m - cnt[s.id]), i }))
        .sort((a, b) => a.n - b.n || a.i - b.i);
      if (pool.length < t) continue;
      const pick = pool.slice(0, t);
      const total = pick.reduce((sum, p) => sum + p.n, 0);
      if (!best || total <= best.total) best = { total, pick };
    }
    return best;
  }

  function closest(state) {
    if (!valid(state)) return null;
    const now = judge(state);
    if (now.lit) return { total: 0, adds: [], open: now.open.length };
    const cnt = counts(state);
    const best = cheapest(state.shops, cnt);
    if (!best) return null;
    const order = state.shops.map((s) => s.id);
    const adds = best.pick.filter((p) => p.n > 0)
      .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
      .map((p) => ({ id: p.id, n: p.n }));
    const after = Object.assign({}, cnt);
    adds.forEach((a) => { after[a.id] += a.n; });
    return { total: best.total, adds, open: judgeCounts(state.shops, after).open.length };
  }

  // 이 손님의 신청을 이 가게로 옮겼을 때 지금보다 많이 열리면 그 수를, 아니면 0을 돌려준다
  function helpsFrom(state, now, shopId, visitorId, known) {
    const from = isVisitor(visitorId) ? pledgeOf(state, visitorId) : null;
    if (from === shopId) return 0;
    const current = known || counts(state);
    const shop = state.shops.find((s) => s.id === shopId);
    // 한 건으로 기준을 새로 넘는 곳이 없다면 기존 신청을 빼도 열 수 있는 곳은 늘지 않는다.
    if (!shop || current[shopId] + 1 !== shop.m) return 0;
    const run = engine();
    if (!run) return 0;
    const cnt = Object.assign({}, current);
    if (has(cnt, from)) cnt[from] -= 1;
    cnt[shopId] += 1;
    const after = applyCounts(run, state.shops, cnt).open.length;
    return after > now ? after : 0;
  }

  function helps(state, shopId, visitorId) {
    if (!shopOf(state, shopId)) return 0;
    return helpsFrom(state, judge(state).open.length, shopId, visitorId);
  }

  // ---------- 손님에게 보여 줄 목록 ----------
  // 걸어서 가는 거리는 5m 단위로, 최소 5m. 분당 67m로 본다
  function walk(x, spot) {
    if (spot.x === null) return { distance: null, minutes: null };
    const distance = Math.max(5, Math.round(Math.abs(x - spot.x) / 5) * 5);
    return { distance, minutes: Math.max(1, Math.ceil(distance / WALK_SPEED)) };
  }

  // 받은 수(given)가 가게마다 0 이상의 정수이면 그것을, 아니면 지금 상태의 수를 쓴다
  function countsGiven(state, given) {
    const cnt = counts(state);
    if (!isObj(given)) return { cnt, given: false };
    const ok = state.shops.every((s) => Number.isInteger(given[s.id]) && given[s.id] >= 0);
    if (!ok) return { cnt, given: false };
    const out = {};
    state.shops.forEach((s) => { out[s.id] = given[s.id]; });
    return { cnt: out, given: true };
  }

  // 신청은 찼는데 신청이 찬 가게 수(F)가 이웃 조건에 모자라는 가게와 모자라는 이웃 수(k - (F - 1))
  function neighborsShort(state, given) {
    if (!valid(state)) return {};
    const cnt = countsGiven(state, given).cnt;
    const full = state.shops.filter((s) => cnt[s.id] >= s.m);
    const out = {};
    full.forEach((s) => { if (full.length - 1 < s.k) out[s.id] = s.k - (full.length - 1); });
    return out;
  }

  function recommend(state, visitorId, given) {
    if (!valid(state)) return { list: [], others: [], dinner: [] };
    const spot = has(SPOTS, state.spot) ? SPOTS[state.spot] : SPOTS.r1;
    const g = countsGiven(state, given);
    const cnt = g.cnt;
    const short = neighborsShort(state, cnt);
    const run = g.given ? null : engine();
    const now = run ? applyCounts(run, state.shops, cnt).open.length : 0;
    const mineId = isVisitor(visitorId) ? pledgeOf(state, visitorId) : null;
    const far = (s) => (spot.x === null ? 0 : Math.abs(s.x - spot.x));
    const rows = state.shops.slice()
      .sort((a, b) => far(a) - far(b) || a.x - b.x)
      .map((s) => Object.assign({ id: s.id, label: label(s), trade: s.trade }, walk(s.x, spot), {
        count: cnt[s.id], m: s.m, missing: Math.max(0, s.m - cnt[s.id]), short: short[s.id] || 0,
        helps: g.given ? 0 : helpsFrom(state, now, s.id, visitorId, cnt), mine: mineId === s.id
      }));
    const all = state.want === 'all';
    const dinner = ['r1', 'r2'].map((id) => Object.assign({ id, name: SPOTS[id].name }, walk(SPOTS[id].x, spot), { here: state.spot === id }));
    return {
      list: rows.filter((r) => all || r.trade === state.want),
      others: rows.filter((r) => !all && r.trade !== state.want),
      dinner
    };
  }

  // ---------- 영업 결과를 글로 ----------
  function reasonOf(off) {
    if (!isObj(off) || !isOn(off.reason, ['pledges', 'shops']) || !Number.isFinite(off.have) || !Number.isFinite(off.need)) return null;
    return off;
  }

  function shortReason(off) {
    const o = reasonOf(off);
    if (!o) return '';
    const miss = Math.max(0, o.need - o.have);
    return o.reason === 'pledges' ? copy().judge.shortPledges(miss) : copy().judge.shortShops(miss);
  }

  function longReason(off) {
    const o = reasonOf(off);
    if (!o) return '';
    return o.reason === 'pledges' ? copy().judge.longPledges(o.need, o.have) : copy().judge.longShops(o.need, o.have);
  }

  const judgementOf = (state) => state.result || judge(state);
  const labelsOf = (state, ids, zone) => ids.map((id) => label(shopOf(state, id), zone));

  // 가게가 받는 저녁 8시 30분 영업 결과 알림을 만든다
  function shopNotice(state, j) {
    const N = copy().notice;
    const mine = mineShop(state);
    if (j.open.indexOf(mine.id) >= 0) return { title: N.shopOpen.title, body: N.shopOpen.body(count(state, mine.id), j.open.length - 1) };
    const off = j.off[mine.id];
    if (off && off.reason === 'shops') return { title: N.shopShops.title, body: N.shopShops.body };
    const miss = off ? off.need - off.have : Math.max(0, mine.m - count(state, mine.id));
    return { title: N.shopPledges.title, body: N.shopPledges.body(miss) };
  }

  // 손님이 받는 알림을 만든다. 신청한 가게가 못 열면 늦게 여는 다른 곳도 함께 알린다
  function guestNotice(state, j, visitorId, zone) {
    const N = copy().notice;
    const list = j.lit ? N.openList(labelsOf(state, j.open, zone).join(', ')) : N.openNone;
    const shop = isVisitor(visitorId) ? shopOf(state, pledgeOf(state, visitorId)) : null;
    if (!shop) return { title: N.guestNone.title, body: list };
    if (j.open.indexOf(shop.id) >= 0) return { title: N.guestOpen.title(label(shop, zone)), body: N.guestOpen.body };
    const off = j.off[shop.id];
    const why = off && off.reason === 'shops' ? N.guestClosed.shops : N.guestClosed.pledges(off ? off.need - off.have : Math.max(0, shop.m - count(state, shop.id)));
    return { title: N.guestClosed.title(label(shop, zone)), body: why + ' ' + list };
  }

  function notice(state, role, visitorId, zone) {
    if (!valid(state)) return { title: '', body: '' };
    const who = isOn(role, ROLES) ? role : state.role;
    const j = judgementOf(state);
    return who === 'shop' ? shopNotice(state, j) : guestNotice(state, j, visitorId, zone);
  }

  // ---------- 다음 날 보고서 ----------
  // 다녀간 손님의 기본값은 제안에 쓴 방문율(30%)과 같다.
  // 제안값이 '필요한 결제 수 / 방문율'의 올림이라 제안값대로 열면 기본값이 인건비 밑으로 내려가지 않는다.
  // 소수 오차를 피하려고 방문율을 백분율 정수로 바꿔 계산한다
  function money(state, open, n) {
    const s = suggest().calc(state.my);
    const none = { payments: null, rate: null, sales: null, afterCost: null, wage: null, profit: null };
    if (!s.ready) return none;
    if (!open) return { payments: 0, rate: 0, sales: 0, afterCost: 0, wage: 0, profit: 0 };
    const pct = Math.round(s.visitRate * 100);
    const payments = state.payments === null || state.payments === undefined ? Math.round((n * pct) / 100) : Math.min(state.payments, n);
    const afterCost = payments * s.left;
    return {
      payments, rate: n > 0 ? Math.round((payments * 100) / n) : 0,
      sales: payments * s.ticket, afterCost, wage: s.wageMax, profit: afterCost - s.wageMax
    };
  }

  function night(state, zone) {
    if (!valid(state)) return null;
    const j = judgementOf(state);
    const cnt = counts(state);
    const mine = mineShop(state);
    const isOpen = j.open.indexOf(mine.id) >= 0;
    return {
      open: labelsOf(state, j.open, zone),
      openCount: j.open.length,
      pledgesTotal: state.shops.reduce((sum, s) => sum + cnt[s.id], 0),
      pledgesOpen: j.open.reduce((sum, id) => sum + cnt[id], 0),
      closed: state.shops.filter((s) => j.open.indexOf(s.id) < 0)
        .map((s) => ({ label: label(s, zone), reason: shortReason(j.off[s.id]) })),
      mine: Object.assign({ open: isOpen, label: label(mine, zone), count: cnt[mine.id] }, money(state, isOpen, cnt[mine.id]))
    };
  }

  function setPayments(state, n) {
    if (!valid(state)) return state;
    if (n !== null && !isInt(n, 0, count(state, mineShop(state).id))) return state;
    return n === state.payments ? state : Object.assign({}, state, { payments: n });
  }

  // ---------- 다른 휴대폰과 나누기 ----------
  // 손님 id에서 되돌릴 수 없는 짧은 표(FNV-1a 32비트, 36진수). 휴대폰은 이 표로 가게가 자기 신청을 가졌는지 안다
  function tag(visitorId) {
    if (!isVisitor(visitorId)) return '';
    let h = 0x811c9dc5;
    for (let i = 0; i < visitorId.length; i += 1) {
      h ^= visitorId.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(36);
  }

  // 손님 id는 보내지 않고 가게별 신청 수와 신청마다 짧은 표(mark)만 보낸다.
  // judged는 결정을 했는지다(실제 밤만 보는 보고서는 false). ev는 저녁 번호(가게 화면이 '처음부터'를 누를 때마다 바뀐다)
  function pack(state, ev) {
    if (!valid(state)) return null;
    const real = realCounts(state);
    const mark = {};
    Object.keys(state.pledges).forEach((v) => { if (isVisitor(v)) mark[tag(v)] = state.pledges[v]; });
    const out = {
      v: 1, phase: state.phase, judged: state.result !== null && state.result !== undefined,
      my: Object.assign({}, state.my), payments: state.payments,
      shops: state.shops.map((s) => ({ id: s.id, trade: s.trade, k: s.k, m: s.m, crowd: s.crowd, real: real[s.id] })),
      mark
    };
    if (Number.isSafeInteger(ev) && ev >= 0) out.ev = ev;
    return out;
  }

  // 표 묶음은 가게 id만 값으로 갖고, 가게마다 그 가게의 신청 수를 넘지 않는다
  function validMark(mark, shops) {
    if (!isObj(mark)) return false;
    const keys = Object.keys(mark);
    if (keys.length > REAL_MAX) return false;
    const per = {};
    shops.forEach((s) => { per[s.id] = s.real; });
    return keys.every((k) => {
      if (!/^[0-9a-z]{1,7}$/.test(k) || !has(per, mark[k])) return false;
      per[mark[k]] -= 1;
      return per[mark[k]] >= 0;
    });
  }

  function validMy(my) {
    const S = suggest();
    return isObj(my) && S.isTrade(my.trade) && typeof my.big === 'boolean' && isOn(my.stayer, STAYERS) &&
      (my.people === 1 || my.people === 2) && typeof my.mTouched === 'boolean' &&
      (my.ticket === null || S.validTicket(my.ticket)) && (my.costRate === null || S.validCost(my.costRate));
  }

  // 가게 목록은 시연 가게 8곳과 순서, 업종이 같아야 하고 숫자는 한도 안이어야 한다
  function validShops(list, my, withReal) {
    if (!Array.isArray(list) || list.length !== DEMO.length) return false;
    return DEMO.every((d, i) => {
      const s = list[i];
      return isObj(s) && s.id === d.id && s.trade === (d.mine ? my.trade : d.trade) &&
        isInt(s.k, K_MIN, K_MAX) && isInt(s.m, M_MIN, M_MAX) && isInt(s.crowd, 0, CROWD_MAX) &&
        (!withReal || isInt(s.real, 0, REAL_MAX));
    });
  }

  const MY_KEYS = ['trade', 'big', 'stayer', 'people', 'ticket', 'costRate', 'mTouched'];
  const pick = (o, keys) => keys.reduce((out, k) => Object.assign(out, { [k]: o[k] }), {});

  // 검사를 마친 값으로 새 상태를 만든다. 결제 수가 틀리면 null.
  // 결정 없이 들어간 보고서(소개에서 바로 온 경우, result가 null)는 그대로 둔다
  function build(src) {
    const state = Object.assign(create(), {
      phase: src.phase, role: src.role, spot: src.spot, want: src.want, my: pick(src.my, MY_KEYS), pledges: src.pledges,
      shops: DEMO.map((d, i) => Object.assign({}, d, pick(src.shops[i], ['trade', 'k', 'm', 'crowd'])))
    });
    const payments = src.payments === undefined ? null : src.payments;
    if (payments !== null && !isInt(payments, 0, count(state, mineShop(state).id))) return null;
    state.payments = payments;
    const unjudged = state.phase === 'report' && src.result === null;
    state.result = isOn(state.phase, ['result', 'report']) && !unjudged ? judge(state) : null;
    return state;
  }

  // 받은 신청 수는 이름 없는 신청('가게:번호')으로 되살린다. 받는 쪽은 손님이다.
  // judged가 false인 보고서는 결정 없이 되살린다. 결정 단계(result)는 언제나 결정한 것이다
  function unpack(obj) {
    if (!isObj(obj) || obj.v !== 1 || !isOn(obj.phase, PHASES) || !validMy(obj.my) || !validShops(obj.shops, obj.my, true)) return null;
    if (has(obj, 'judged') && typeof obj.judged !== 'boolean') return null;
    if (obj.judged === false && obj.phase === 'result') return null;
    if (has(obj, 'ev') && !(Number.isSafeInteger(obj.ev) && obj.ev >= 0)) return null;
    if (has(obj, 'mark') && !validMark(obj.mark, obj.shops)) return null;
    const pledges = {};
    obj.shops.forEach((s) => { for (let i = 0; i < s.real; i += 1) pledges[s.id + ':' + i] = s.id; });
    const result = obj.judged === false ? null : undefined;
    return build(Object.assign({}, obj, { role: 'guest', spot: 'r1', want: 'cafe', pledges, result }));
  }

  // 휴대폰(손님)이 볼 단계. 가게 화면이 결정 전(처음, 16시 조건)이거나 결정 없는 보고서에 있으면
  // 손님은 신청 화면에서 결정을 기다린다. 결정한 저녁만 결과와 보고서로 보여 준다
  function forGuest(state) {
    if (!valid(state)) return state;
    const waiting = isOn(state.phase, ['intro', 'condition']) || (state.phase === 'report' && !state.result);
    return waiting ? setPhase(state, 'pledge') : state;
  }

  // 저장해 둔 상태 전체(sessionStorage 등)를 검사해서 되살린다. 손님 id도 그대로 둔다
  function restore(raw) {
    if (!isObj(raw) || raw.v !== 1 || !isOn(raw.phase, PHASES) || !isOn(raw.role, ROLES) || !has(SPOTS, raw.spot) ||
      !isOn(raw.want, WANTS) || !validMy(raw.my) || !validShops(raw.shops, raw.my, false) || !isObj(raw.pledges)) return null;
    const ids = DEMO.map((d) => d.id);
    const keys = Object.keys(raw.pledges);
    const fine = keys.every((v) => (isVisitor(v) || /^[A-Z]:\d{1,3}$/.test(v)) && ids.indexOf(raw.pledges[v]) >= 0);
    if (!fine) return null;
    const pledges = {};
    keys.forEach((v) => { pledges[v] = raw.pledges[v]; });
    return build(Object.assign({}, raw, { pledges }));
  }

  // 되살린 이름 없는 신청 하나를 이 손님의 신청으로 바꾼다 (수는 그대로)
  function adopt(state, visitorId, shopId) {
    if (!valid(state) || !isVisitor(visitorId) || has(state.pledges, visitorId)) return state;
    const key = Object.keys(state.pledges).find((v) => v.indexOf(':') > 0 && state.pledges[v] === shopId);
    if (!key) return state;
    const pledges = Object.assign({}, state.pledges);
    delete pledges[key];
    pledges[visitorId] = shopId;
    return Object.assign({}, state, { pledges });
  }

  A.alley = {
    MIN_OPEN, K_MIN, K_MAX, M_MIN, M_MAX, CROWD_MAX, PHASES, ROLES, WANTS, SPOTS, DEMO,
    create, label, shopOf, setPhase, revisit, setRole, setSpot, setWant, setMy, setCondition, useSuggestion, canAdvance,
    pledge, cancel, addCrowd, count, counts, crowdAt, judge, closest, helps, neighborsShort, recommend,
    shortReason, longReason, notice, night, setPayments, pack, unpack, restore, adopt, forGuest, isVisitor, tag
  };
  if (typeof module !== 'undefined') module.exports = A.alley;
})(globalThis.Alley = globalThis.Alley || {});

;

/* js/impact.js */
// 신청을 다른 곳에 했다면? 복사한 신청 한 건만 바꿔 공식 결정기를 다시 돌린다.
// 조회 전용이다. 결과·결제·현장 방·저장 상태를 변경하는 동작은 없다.
(function (A) {
  'use strict';
  const L = A.alley || (typeof require === 'function' && require('./alley.js'));
  const has = (obj,key) => Object.prototype.hasOwnProperty.call(obj,key);

  function preview(state, visitor, choice) {
    if (!state?.pledges || !Array.isArray(state.shops) || !L.isVisitor(visitor)) return null;
    if (choice !== null && !L.shopOf(state,choice)) return null;
    const pledges = {...state.pledges};
    if (choice === null) delete pledges[visitor];
    else pledges[visitor] = choice;
    const simulated = {...state, pledges, result:null};
    const counts = L.counts(simulated);
    const total = Object.values(counts).reduce((sum,n) => sum+n,0);
    const {open,off,rounds} = L.judge(simulated);
    const path = [state.shops.length];
    for (const {on,failed} of rounds) {
      if (failed.length) path.push(on.length - failed.length);
    }
    return {choice,total,counts,open,off,rounds,path};
  }

  // 차이가 가장 큰 쌍을 고른다. 같은 크기면 같은 업종, 이미 신청 목표를 채운 곳 순.
  function trace(state, visitor) {
    if (!state?.pledges || !L.isVisitor(visitor) || !has(state.pledges,visitor)) return null;
    const id = state.pledges[visitor];
    const current = preview(state,visitor,id);
    if (!current) return null;
    const without = preview(state,visitor,null);
    const delta = current.open.length - without.open.length;
    const shop = L.shopOf(state,id);
    let other = null, best = 0;
    for (const s of state.shops) {
      if (s.id === id) continue;
      const example = preview(state,visitor,s.id);
      const gap = Math.abs(current.open.length - example.open.length);
      if (!gap || example.total !== current.total) continue;
      const score = gap*4 + (s.trade===shop.trade ? 2 : 0) + (without.counts[s.id]>=s.m ? 1 : 0);
      if (score > best) {
        other = example;
        best = score;
      }
    }
    return {current,without,delta,other};
  }

  A.impact = {preview,trace};
  if (typeof module !== 'undefined') module.exports = A.impact;
})(globalThis.Alley = globalThis.Alley || {});

;

/* js/entry-links.js */
// QR 그림을 어디에 놓기로 했는지만 구분한다. 실제 위치·기기·SNS 계정은 수집하지 않는다.
// 진행자 탭에서만 신청을 분류하며 손님에게 보내는 결정에는 이 장부를 넣지 않는다.
(function(A){
  'use strict';
  const choices=Object.freeze({
    hall:'행사장', r1:'이웃 식당 1', r2:'이웃 식당 2', sns:'공유 주소'
  });
  const valid=v=>typeof v==='string' && Object.hasOwn(choices,v);
  const all={...choices,other:'미분류'};
  function fromHash(hash){
    if(typeof hash!=='string'||hash.length>200)return null;
    const via=new URLSearchParams(hash.replace(/^#/,'')).getAll('at');
    return via.length===1 && valid(via[0]) ? via[0] : null;
  }

  // 변경과 재접속은 첫 신청의 출처를 유지한다. 취소 후에만 다른 입장 경로를 받는다.
  function note(book,guest,shop,via){
    if(!A.alley.isVisitor(guest))return;
    if(!shop){delete book[guest];return;}
    if(!Object.hasOwn(book,guest))book[guest]=valid(via)?via:'other';
  }
  function restore(raw,pledges){
    const book={};
    if(!raw||typeof raw!=='object'||Array.isArray(raw))return book;
    for(const [id,shop] of Object.entries(pledges||{})){
      if(shop && A.alley.isVisitor(id) && Object.hasOwn(raw,id) && valid(raw[id]))book[id]=raw[id];
    }
    return book;
  }
  // 현재 남은 신청만 집계한다. 합계 분모에 예시·진행자·단순 입장은 없다.
  function summary(st,ev,host,door,book) {
    const blank=()=>({plans:0,eligible:0,confirmed:0});
    const total=blank();
    const rows=Object.entries(all).map(([id,label])=>({id,label,...blank()}));
    const index=Object.fromEntries(rows.map(row=>[row.id,row]));
    const eligible=new Set(st.result?.open||[]);
    for(const [v,shop] of Object.entries(st.pledges)){
      if(v===host||!shop)continue;
      const via=book&&Object.hasOwn(book,v)&&valid(book[v])?book[v]:'other';
      const row=index[via];
      row.plans++;
      if(eligible.has(shop)){
        row.eligible++;
        if(door&&A.door.forGuest(st,ev,v,door)?.done)row.confirmed++;
      }
    }
    for(const row of rows)for(const key of Object.keys(total))total[key]+=row[key];
    return {rows,total};
  }
  function csv(table){
    const rows=[['초대 경로','남은 신청','번호 확인 대상','도착 번호 확인']];
    for(const row of [...table.rows,table.total]){
      const {plans,eligible,confirmed}=row;
      if(![plans,eligible,confirmed].every(x=>Number.isSafeInteger(x)&&x>=0)||
         confirmed>eligible||eligible>plans)return null;
      const label=row===table.total?'합계':Object.hasOwn(all,row.id)?all[row.id]:null;
      if(!label)return null;
      rows.push([label,plans,eligible,confirmed]);
    }
    return '\uFEFF'+rows.map(r=>r.join(',')).join('\r\n')+'\r\n';
  }
  A.entryLinks=Object.freeze({choices,valid,fromHash,note,restore,summary,csv});
  if(typeof module!=='undefined')module.exports=A.entryLinks;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/door.js */
// 현장 체험용 6자리 번호. 새 결정마다 바뀌고 가게가 보는 신청 목록에서만 대조한다.
// 번호·위치·손님 식별자는 공유 내역에 담지 않는다. 결제·본인 인증·실제 방문 증명이 아니다.
(function (A) {
  'use strict';
  const L = A.alley || (typeof require === 'function' && require('./alley.js'));
  const isEvening = n => Number.isSafeInteger(n) && n >= 0;
  const judged = s => !!(s && (s.phase === 'result' || s.phase === 'report') && s.result?.open?.length);
  const eligible = (s,v) => {
    if (!judged(s) || !L.isVisitor(v) || !Object.hasOwn(s.pledges, v)) return null;
    const shop = s.pledges[v];
    return s.result.open.includes(shop) ? shop : null;
  };
  function valid(page, ev) {
    return !!(page && isEvening(ev) && page.ev === ev &&
      Number.isSafeInteger(page.seed) && page.seed > 0 && page.seed <= 0xffffffff &&
      Array.isArray(page.checked) && page.checked.length <= 999 &&
      page.checked.every(x => typeof x === 'string' && /^[a-z0-9]{1,7}$/.test(x)) &&
      new Set(page.checked).size === page.checked.length);
  }

  // 양쪽이 이미 가진 탭 번호로 같은 도착 번호를 만든다. 표시는 6자리, 회신은 별도 대조표다.
  // 신뢰하는 참가자 사이의 착오를 줄이는 절차다. 암호나 접근 권한으로 사용하지 않는다.
  function ticket(page, visitor, shop) {
    const base = page.seed + '/' + page.ev + '/' + visitor + '/' + shop;
    function label(suffix) {
      let n=0x811c9dc5;
      const text=base+suffix;
      for (let i=0;i<text.length;i++) n=Math.imul(n ^ text.charCodeAt(i),0x01000193)>>>0;
      n=Math.imul(n ^ (n>>>16),0x7feb352d);
      n=Math.imul(n ^ (n>>>15),0x846ca68b);
      return (n ^ (n>>>16))>>>0;
    }
    return { shop, code:String(label('/show')%1000000).padStart(6,'0'), token:label('/seen').toString(36) };
  }

  // 진행자 쪽에서만 직접 신청을 대조한다. 번호나 대조표가 겹치면 그 묶음 전체를 쓰지 않는다.
  function roster(st, ev, host, page) {
    if (!judged(st) || !valid(page, ev)) return null;
    const codes=new Map(), tokens=new Map();
    for(const visitor of Object.keys(st.pledges)){
      const shop=visitor!==host && eligible(st,visitor);
      if(!shop) continue;
      const row=ticket(page,visitor,shop);
      if(codes.has(row.code) || tokens.has(row.token)) return null;
      codes.set(row.code,row);
      tokens.set(row.token,row);
    }
    if(!codes.size || codes.size>999 || !page.checked.every(x=>tokens.has(x))) return null;
    return {codes,tokens};
  }
  function issue(st, ev, host) {
    if (!judged(st) || !isEvening(ev) || !Object.keys(st.pledges).some(v=>v!==host && eligible(st,v))) return null;
    const rng=globalThis.crypto || (typeof require==='function' ? require('node:crypto').webcrypto : null);
    if (!rng?.getRandomValues) return null;
    for(let n=0;n<32;n++){
      const page={ev,seed:rng.getRandomValues(new Uint32Array(1))[0],checked:[]};
      if(roster(st,ev,host,page)) return page;
    }
    return null;
  }
  function restore(st, ev, host, page) {
    return roster(st,ev,host,page) ? {ev,seed:page.seed,checked:page.checked.slice()} : null;
  }
  function forGuest(st, ev, visitor, page) {
    const shop=eligible(st,visitor);
    if(!shop || !valid(page,ev)) return null;
    const {code,token}=ticket(page,visitor,shop);
    const done=page.checked.includes(token);
    return {shop,code:done ? null : code,done};
  }
  function overview(st, ev, host, page) {
    const register=roster(st,ev,host,page);
    if(!register) return null;
    const byShop={};
    for(const row of register.codes.values()) byShop[row.shop]=0;
    let last=null;
    for(const token of page.checked){
      last=register.tokens.get(token).shop;
      byShop[last]++;
    }
    return {count:page.checked.length,total:register.codes.size,byShop,last};
  }
  function confirm(st,ev,host,page,code) {
    const register=roster(st,ev,host,page);
    if(!register) return {status:'closed'};
    if(typeof code!=='string' || !/^\d{6}$/.test(code)) return {status:'invalid'};
    const row=register.codes.get(code);
    if(!row) return {status:'missing'};
    if(page.checked.includes(row.token)) return {status:'used',shop:row.shop};
    return {status:'ok',shop:row.shop,page:{ev,seed:page.seed,checked:[...page.checked,row.token]}};
  }
  function undo(st,ev,host,page) {
    if(!roster(st,ev,host,page) || !page.checked.length) return page;
    return {ev,seed:page.seed,checked:page.checked.slice(0,-1)};
  }
  // 저장 요청 때만 고정된 가게 여덟 곳의 수를 쓴다. 번호, 탭, 시간, 손익은 이 표에 없다.
  // 합계만 내보낸다. 손님·방·도착 번호와 첫 경로의 장부는 이 경계 밖에 두지 않는다.
  function table(st,ev,host,page,zone) {
    if(!st?.result || !['result','report'].includes(st.phase) ||
       !['성수역','서울숲역','뚝섬역'].includes(zone) || !L.isVisitor(host))return null;
    const seen=overview(st,ev,host,page);
    const sums=L.counts(st),rows=[];
    for(const shop of st.shops){
      const internal=Number(st.pledges[host]===shop.id);
      const plans=sums[shop.id]-shop.crowd-internal;
      const open=st.result.open.includes(shop.id);
      const confirmed=seen?.byShop?.[shop.id]||0;
      if(!Number.isSafeInteger(plans)||plans<0||confirmed>plans||(confirmed&&!open))return null;
      rows.push({id:shop.id,trade:shop.trade,m:shop.m,k:shop.k,sample:shop.crowd,host:internal,plans,open,eligible:open?plans:0,confirmed});
    }
    return {zone,rows};
  }
  function csv(st,ev,host,page,zone) {
    const out=table(st,ev,host,page,zone);
    if(!out)return null;
    const rows=[['구분','구역','가상 가게','최소 신청','필요한 이웃','예시 신청','진행자 신청','현장 신청','연장 여부','확인 대상','도착 번호 확인']];
    for(const shop of out.rows){
      const label=L.label(shop,out.zone);
      if(!/^[가-힣A-Za-z0-9 ]+$/.test(label))return null;
      rows.push(['시연용 집계',out.zone,label,shop.m,shop.k,shop.sample,shop.host,shop.plans,shop.open?'연장':'미연장',shop.eligible,shop.confirmed]);
    }
    return '\uFEFF'+rows.map(row=>row.join(',')).join('\r\n')+'\r\n';
  }
  // 123 456을 붙이면 공백만 제거한다. 초과 숫자와 오타는 검증에서 거절한다.
  const codeDigits=raw=>String(raw??'').replace(/\s+/g,'');
  A.door={codeDigits,issue,restore,overview,forGuest,confirm,undo,table,csv};
  if(typeof module!=='undefined') module.exports=A.door;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/nights.js */
// 서울 열린데이터광장 OA-21285. data/build_nights.py로 생성. 시간은 KST.
// hiddenMax 및 payRatioMax는 이전 앱과 호환하기 위한 필드명. 값은 미표시 업종에 3건을 가정한 예시다.
(function (A) {
  A.nights = {"place":"성수카페거리","code":"POI068","from":"2026-12-04 22:54","to":"2026-12-18 00:35","through":"2026-12-17","until":"2026-12-18T00:35:40","gaps":[["2026-12-07 04:10","2026-12-07 12:15",8.1],["2026-12-09 12:10","2026-12-14 22:34",130.4],["2026-12-16 17:10","2026-12-16 23:23",6.2],["2026-12-17 11:00","2026-12-17 14:15",3.3],["2026-12-17 18:10","2026-12-17 22:01",3.9]],"food":["기타요식","일식/중식/양식","제과/커피/패스트푸드","한식"],"hiddenMax":3,"requirements":{"pop":80,"payEvening":24,"payNight":12},"audit":{"received":1377,"unavailable":47,"pop":{"copies":5,"changes":0,"absent":0,"replaced":1,"unique":1322},"pay":{"copies":654,"changes":0,"absent":0,"unique":676},"latestPopulation":"2026-12-17 23:55","latestPay":"2026-12-17 23:50","smallestPublic":4},"coverage":[
{"date":"2026-12-04","pop":19,"payEvening":0,"payNight":8,"noVisible":0,"eligible":false},
{"date":"2026-12-05","pop":84,"payEvening":24,"payNight":17,"noVisible":1,"eligible":true},
{"date":"2026-12-06","pop":84,"payEvening":24,"payNight":14,"noVisible":6,"eligible":true},
{"date":"2026-12-07","pop":84,"payEvening":24,"payNight":14,"noVisible":5,"eligible":true},
{"date":"2026-12-08","pop":84,"payEvening":24,"payNight":17,"noVisible":4,"eligible":true},
{"date":"2026-12-09","pop":0,"payEvening":0,"payNight":0,"noVisible":0,"eligible":false},
{"date":"2026-12-10","pop":0,"payEvening":0,"payNight":0,"noVisible":0,"eligible":false},
{"date":"2026-12-11","pop":0,"payEvening":0,"payNight":0,"noVisible":0,"eligible":false},
{"date":"2026-12-12","pop":0,"payEvening":0,"payNight":0,"noVisible":0,"eligible":false},
{"date":"2026-12-13","pop":0,"payEvening":0,"payNight":0,"noVisible":0,"eligible":false},
{"date":"2026-12-14","pop":23,"payEvening":0,"payNight":7,"noVisible":5,"eligible":false},
{"date":"2026-12-15","pop":84,"payEvening":24,"payNight":17,"noVisible":2,"eligible":true},
{"date":"2026-12-16","pop":13,"payEvening":0,"payNight":4,"noVisible":1,"eligible":false},
{"date":"2026-12-17","pop":38,"payEvening":6,"payNight":13,"noVisible":1,"eligible":false}],"recent":
{"date":"2026-12-17","dow":"목","pop":[[300,16000,18000],[305,16000,18000],[310,16000,18000],[315,16000,18000],[320,16000,18000],[325,16000,18000],[330,14000,16000],[335,14000,16000],[340,14000,16000],[345,14000,16000],[350,14000,16000],[355,14000,16000],[360,12000,14000],[370,14000,16000],[375,12000,14000],[380,12000,14000],[385,12000,14000]],"pay":[[300,14,2],[310,16,1],[320,12,2],[330,4,3],[340,6,3],[350,13,2],[360,8,2],[370,5,3],[380,6,3]]},"range":{"popRatio":[53,62],"payRatio":[17,28],"payRatioMax":[33,44]},"nights":[
{"date":"2026-12-05","dow":"토","rain":true,"temp":[8,10],"crowd":"여유","pop":[[0,22000,24000],[5,22000,24000],[10,24000,26000],[15,22000,24000],[20,22000,24000],[25,22000,24000],[30,22000,24000],[35,22000,24000],[40,22000,24000],[45,22000,24000],[50,22000,24000],[55,22000,24000],[60,22000,24000],[65,22000,24000],[70,22000,24000],[75,22000,24000],[80,22000,24000],[85,22000,24000],[90,20000,22000],[95,20000,22000],[100,20000,22000],[105,20000,22000],[110,20000,22000],[115,20000,22000],[120,20000,22000],[125,20000,22000],[130,20000,22000],[135,20000,22000],[140,18000,20000],[145,20000,22000],[150,18000,20000],[155,18000,20000],[160,18000,20000],[165,18000,20000],[170,18000,20000],[175,18000,20000],[180,18000,20000],[185,18000,20000],[190,18000,20000],[195,18000,20000],[200,16000,18000],[205,16000,18000],[210,16000,18000],[215,16000,18000],[220,16000,18000],[225,16000,18000],[230,16000,18000],[235,16000,18000],[240,16000,18000],[245,16000,18000],[250,14000,16000],[255,14000,16000],[260,14000,16000],[265,14000,16000],[270,14000,16000],[275,14000,16000],[280,14000,16000],[285,14000,16000],[290,12000,14000],[295,12000,14000],[300,12000,14000],[305,12000,14000],[310,12000,14000],[315,12000,14000],[320,12000,14000],[325,12000,14000],[330,12000,14000],[335,12000,14000],[340,12000,14000],[345,10000,12000],[350,10000,12000],[355,10000,12000],[360,10000,12000],[365,10000,12000],[370,10000,12000],[375,10000,12000],[380,10000,12000],[385,10000,12000],[390,10000,12000],[395,10000,12000],[400,10000,12000],[405,10000,12000],[410,10000,12000],[415,10000,12000]],"pay":[[0,43,0],[10,59,0],[20,56,0],[30,57,0],[40,48,0],[50,50,0],[60,43,0],[70,52,0],[80,51,0],[90,40,0],[100,48,0],[110,46,0],[120,46,0],[130,46,0],[140,52,0],[150,44,0],[160,50,0],[170,39,0],[180,34,0],[190,52,0],[200,28,1],[210,33,0],[220,39,0],[230,36,0],[240,38,0],[250,22,1],[260,33,0],[270,15,2],[280,20,1],[290,22,1],[300,6,3],[310,6,3],[320,17,1],[330,4,3],[340,5,3],[350,10,2],[360,5,3],[370,5,3],[380,8,2],[390,4,3],[400,0,4],[410,null,0]],"popEve":20667,"popNight":12833,"popRatio":62,"payEve":273,"payNight":78,"payRatio":28,"payRatioMax":42},
{"date":"2026-12-06","dow":"일","rain":false,"temp":[13,13],"crowd":"여유","pop":[[0,24000,26000],[5,24000,26000],[10,24000,26000],[15,24000,26000],[20,24000,26000],[25,24000,26000],[30,22000,24000],[35,24000,26000],[40,22000,24000],[45,22000,24000],[50,22000,24000],[55,22000,24000],[60,22000,24000],[65,22000,24000],[70,22000,24000],[75,22000,24000],[80,22000,24000],[85,20000,22000],[90,20000,22000],[95,20000,22000],[100,20000,22000],[105,20000,22000],[110,20000,22000],[115,20000,22000],[120,20000,22000],[125,20000,22000],[130,20000,22000],[135,20000,22000],[140,18000,20000],[145,18000,20000],[150,18000,20000],[155,18000,20000],[160,18000,20000],[165,18000,20000],[170,18000,20000],[175,18000,20000],[180,18000,20000],[185,18000,20000],[190,18000,20000],[195,18000,20000],[200,16000,18000],[205,16000,18000],[210,16000,18000],[215,16000,18000],[220,16000,18000],[225,16000,18000],[230,14000,16000],[235,14000,16000],[240,14000,16000],[245,14000,16000],[250,14000,16000],[255,14000,16000],[260,14000,16000],[265,12000,14000],[270,12000,14000],[275,12000,14000],[280,12000,14000],[285,12000,14000],[290,12000,14000],[295,12000,14000],[300,12000,14000],[305,12000,14000],[310,12000,14000],[315,10000,12000],[320,10000,12000],[325,10000,12000],[330,10000,12000],[335,10000,12000],[340,10000,12000],[345,10000,12000],[350,10000,12000],[355,10000,12000],[360,10000,12000],[365,10000,12000],[370,10000,12000],[375,10000,12000],[380,10000,12000],[385,10000,12000],[390,9500,10000],[395,9500,10000],[400,9500,10000],[405,9500,10000],[410,9500,10000],[415,9500,10000]],"pay":[[0,52,0],[10,51,0],[20,64,0],[30,69,0],[40,62,0],[50,65,0],[60,51,0],[70,51,0],[80,61,0],[90,59,0],[100,56,0],[110,58,0],[120,54,0],[130,63,0],[140,42,0],[150,58,0],[160,47,0],[170,42,1],[180,42,0],[190,34,0],[200,45,0],[210,43,0],[220,44,0],[230,20,0],[240,28,1],[250,15,2],[260,28,1],[270,17,2],[280,8,2],[290,0,4],[300,10,2],[310,0,4],[320,9,2],[330,null,0],[340,0,4],[350,0,4],[360,9,2],[370,0,4],[380,null,0],[390,null,0],[400,null,0],[410,0,4]],"popEve":20750,"popNight":11903,"popRatio":57,"payEve":308,"payNight":53,"payRatio":17,"payRatioMax":33},
{"date":"2026-12-07","dow":"월","rain":true,"temp":[8,11],"crowd":"약간 붐빔","pop":[[0,34000,36000],[5,36000,38000],[10,34000,36000],[15,34000,36000],[20,34000,36000],[25,34000,36000],[30,34000,36000],[35,34000,36000],[40,34000,36000],[45,32000,34000],[50,34000,36000],[55,32000,34000],[60,32000,34000],[65,34000,36000],[70,34000,36000],[75,34000,36000],[80,32000,34000],[85,32000,34000],[90,30000,32000],[95,30000,32000],[100,30000,32000],[105,28000,30000],[110,28000,30000],[115,26000,28000],[120,28000,30000],[125,24000,26000],[130,24000,26000],[135,24000,26000],[140,24000,26000],[145,22000,24000],[150,22000,24000],[155,22000,24000],[160,22000,24000],[165,22000,24000],[170,20000,22000],[175,20000,22000],[180,20000,22000],[185,20000,22000],[190,20000,22000],[195,20000,22000],[200,18000,20000],[205,18000,20000],[210,18000,20000],[215,18000,20000],[220,18000,20000],[225,18000,20000],[230,18000,20000],[235,16000,18000],[240,16000,18000],[245,16000,18000],[250,16000,18000],[255,16000,18000],[260,16000,18000],[265,16000,18000],[270,16000,18000],[275,16000,18000],[280,16000,18000],[285,16000,18000],[290,14000,16000],[295,14000,16000],[300,14000,16000],[305,14000,16000],[310,14000,16000],[315,14000,16000],[320,14000,16000],[325,14000,16000],[330,14000,16000],[335,12000,14000],[340,12000,14000],[345,12000,14000],[350,12000,14000],[355,12000,14000],[360,12000,14000],[365,12000,14000],[370,12000,14000],[375,12000,14000],[380,12000,14000],[385,12000,14000],[390,12000,14000],[395,12000,14000],[400,12000,14000],[405,12000,14000],[410,12000,14000],[415,10000,12000]],"pay":[[0,17,2],[10,30,1],[20,21,0],[30,22,2],[40,33,0],[50,36,0],[60,39,0],[70,44,0],[80,44,0],[90,41,0],[100,46,0],[110,47,0],[120,39,1],[130,44,0],[140,40,0],[150,49,0],[160,30,0],[170,32,0],[180,37,0],[190,33,1],[200,33,1],[210,31,0],[220,23,1],[230,28,1],[240,21,1],[250,10,2],[260,5,3],[270,14,1],[280,0,4],[290,12,2],[300,18,1],[310,14,1],[320,0,4],[330,5,3],[340,null,0],[350,6,3],[360,null,0],[370,0,4],[380,0,4],[390,null,0],[400,null,0],[410,0,4]],"popEve":27500,"popNight":14556,"popRatio":53,"payEve":210,"payNight":45,"payRatio":21,"payRatioMax":44},
{"date":"2026-12-08","dow":"화","rain":false,"temp":[8,9],"crowd":"약간 붐빔","pop":[[0,34000,36000],[5,36000,38000],[10,36000,38000],[15,36000,38000],[20,34000,36000],[25,34000,36000],[30,34000,36000],[35,34000,36000],[40,34000,36000],[45,34000,36000],[50,34000,36000],[55,34000,36000],[60,32000,34000],[65,36000,38000],[70,34000,36000],[75,34000,36000],[80,34000,36000],[85,32000,34000],[90,30000,32000],[95,30000,32000],[100,30000,32000],[105,28000,30000],[110,28000,30000],[115,28000,30000],[120,28000,30000],[125,28000,30000],[130,28000,30000],[135,28000,30000],[140,26000,28000],[145,26000,28000],[150,26000,28000],[155,26000,28000],[160,22000,24000],[165,22000,24000],[170,22000,24000],[175,22000,24000],[180,22000,24000],[185,22000,24000],[190,20000,22000],[195,20000,22000],[200,20000,22000],[205,20000,22000],[210,20000,22000],[215,20000,22000],[220,18000,20000],[225,18000,20000],[230,18000,20000],[235,18000,20000],[240,18000,20000],[245,18000,20000],[250,16000,18000],[255,16000,18000],[260,16000,18000],[265,16000,18000],[270,16000,18000],[275,16000,18000],[280,16000,18000],[285,16000,18000],[290,16000,18000],[295,16000,18000],[300,16000,18000],[305,14000,16000],[310,16000,18000],[315,14000,16000],[320,14000,16000],[325,14000,16000],[330,14000,16000],[335,14000,16000],[340,14000,16000],[345,14000,16000],[350,12000,14000],[355,12000,14000],[360,12000,14000],[365,12000,14000],[370,12000,14000],[375,12000,14000],[380,12000,14000],[385,12000,14000],[390,12000,14000],[395,12000,14000],[400,12000,14000],[405,12000,14000],[410,12000,14000],[415,12000,14000]],"pay":[[0,24,1],[10,33,0],[20,35,1],[30,40,0],[40,41,0],[50,32,0],[60,31,0],[70,33,0],[80,54,0],[90,46,0],[100,54,0],[110,57,0],[120,53,0],[130,48,0],[140,63,0],[150,49,0],[160,56,0],[170,41,1],[180,49,0],[190,39,0],[200,38,0],[210,37,0],[220,35,1],[230,38,0],[240,37,0],[250,17,2],[260,26,1],[270,6,3],[280,20,2],[290,17,1],[300,13,1],[310,11,2],[320,11,2],[330,8,3],[340,0,4],[350,4,3],[360,4,3],[370,0,4],[380,null,0],[390,7,3],[400,0,4],[410,0,4]],"popEve":28708,"popNight":15111,"popRatio":53,"payEve":256,"payNight":64,"payRatio":25,"payRatioMax":42},
{"date":"2026-12-15","dow":"화","rain":false,"temp":[7,9],"crowd":"약간 붐빔","pop":[[0,34000,36000],[5,34000,36000],[10,34000,36000],[15,34000,36000],[20,34000,36000],[25,32000,34000],[30,32000,34000],[35,32000,34000],[40,34000,36000],[45,32000,34000],[50,32000,34000],[55,32000,34000],[60,32000,34000],[65,34000,36000],[70,34000,36000],[75,34000,36000],[80,32000,34000],[85,32000,34000],[90,30000,32000],[95,30000,32000],[100,30000,32000],[105,28000,30000],[110,28000,30000],[115,26000,28000],[120,28000,30000],[125,28000,30000],[130,28000,30000],[135,28000,30000],[140,26000,28000],[145,26000,28000],[150,26000,28000],[155,26000,28000],[160,24000,26000],[165,24000,26000],[170,24000,26000],[175,24000,26000],[180,24000,26000],[185,24000,26000],[190,22000,24000],[195,22000,24000],[200,22000,24000],[205,22000,24000],[210,22000,24000],[215,22000,24000],[220,20000,22000],[225,20000,22000],[230,20000,22000],[235,20000,22000],[240,20000,22000],[245,18000,20000],[250,18000,20000],[255,18000,20000],[260,18000,20000],[265,18000,20000],[270,18000,20000],[275,18000,20000],[280,16000,18000],[285,16000,18000],[290,16000,18000],[295,16000,18000],[300,16000,18000],[305,16000,18000],[310,16000,18000],[315,14000,16000],[320,14000,16000],[325,14000,16000],[330,14000,16000],[335,14000,16000],[340,14000,16000],[345,14000,16000],[350,12000,14000],[355,12000,14000],[360,12000,14000],[365,12000,14000],[370,12000,14000],[375,12000,14000],[380,12000,14000],[385,12000,14000],[390,12000,14000],[395,12000,14000],[400,12000,14000],[405,12000,14000],[410,12000,14000],[415,12000,14000]],"pay":[[0,62,0],[10,58,0],[20,47,0],[30,45,0],[40,57,0],[50,60,0],[60,56,0],[70,65,0],[80,63,0],[90,82,0],[100,80,0],[110,64,0],[120,80,0],[130,65,0],[140,77,0],[150,62,0],[160,69,0],[170,58,0],[180,56,0],[190,71,0],[200,61,0],[210,46,0],[220,34,0],[230,51,0],[240,44,0],[250,33,0],[260,47,0],[270,42,0],[280,17,1],[290,28,0],[300,15,2],[310,6,3],[320,4,3],[330,14,2],[340,13,2],[350,9,2],[360,5,3],[370,0,4],[380,8,3],[390,0,4],[400,null,0],[410,4,3]],"popEve":28875,"popNight":15556,"popRatio":54,"payEve":367,"payNight":102,"payRatio":28,"payRatioMax":37}]};
  if (typeof module !== 'undefined') module.exports = A.nights;
})(globalThis.Alley = globalThis.Alley || {});

;

/* js/sources.js */
// 데이터 출처. '데이터 출처' 화면과 보고서 아래에 그대로 나온다.
(function (A) {
  A.sources = {
    open: [
      {
        name: '서울시 실시간 도시데이터', id: 'OA-21285',
        url: 'https://data.seoul.go.kr/dataList/OA-21285/A/1/datasetView.do',
        period: null, // 기록 기간은 js/nights.js에서 읽어 보여 준다
        used: '밤별 보고서의 성수카페거리 인구와 음식·음료 결제, 날씨, 혼잡도와 전날 강수 예보'
      },
      {
        name: '상권분석서비스(추정매출-상권)', id: 'OA-15572',
        url: 'https://data.seoul.go.kr/dataList/OA-15572/S/1/datasetView.do',
        period: '2025년 4분기 (2026년 12월 3일 받음)',
        used: '업종별 밤 결제 1건 금액으로 신청 수 제안, 카페 밤 결제 하루 23건, 두 상권의 금·토 결제 규모'
      },
      {
        name: '상권분석서비스(길단위인구-상권)', id: 'OA-15568',
        url: 'https://data.seoul.go.kr/dataList/OA-15568/S/1/datasetView.do',
        period: '2025년 4분기 (2026년 12월 4일 받음)',
        used: '성수동카페거리 밤 유동인구 45.2%, 두 상권의 금·토 유동인구'
      },
      {
        name: '상권분석서비스(점포-상권)', id: 'OA-15577',
        url: 'https://data.seoul.go.kr/dataList/OA-15577/S/1/datasetView.do',
        period: '2025년 4분기 (2026년 12월 5일 받음)',
        used: '성수동카페거리 등록 카페 48곳. 분기 중 폐업 1곳 포함'
      },
      {
        name: '서울시 일반음식점 인허가', id: 'OA-16094', period:'2026년 12월 3일 수집',
        url:'https://data.seoul.go.kr/dataList/OA-16094/S/1/datasetView.do', used:'가상 가게 위치를 위한 80m 격자. 실제 업소는 표시하지 않음'
      },
      {
        name:'서울시 휴게음식점 인허가',id:'OA-16095',period:'2026년 12월 3일 수집',
        url:'https://data.seoul.go.kr/dataList/OA-16095/S/1/datasetView.do',used:'두 인허가 자료를 모아 기록이 3건 이상인 격자만 사용'
      },
      {
        name: '서울 생활인구(250m 격자, 내국인)', id: 'OA-22784',
        url: 'https://data.seoul.go.kr/dataList/OA-22784/S/1/datasetView.do',
        period: '2025년 12월~2026년 1월 금·토요일 18일 (2026년 12월 3일 받음)',
        used: '성수동 세 역의 금·토요일 생활인구 비교. 출처: 서울특별시·KT, 서울시 통신데이터'
      }
    ],
    other: [
      {name:'서울특별시 교통정책지원시스템(TAIMS) · 지하철역_GEOM 역사마스터',url:'https://t-data.seoul.go.kr/dataprovide/trafficdataviewfile.do?data_id=36',used:'성수역·서울숲역·뚝섬역의 대표 좌표. 공공누리 제1유형, 역명과 노선명 정리. 2026.12.17 확인'},
      {name:'성수동 참고 경계 · SGIS, vuski/admdongkor',url:'https://github.com/vuski/admdongkor/blob/master/LICENSE-DATA',used:'통계청 통계지리정보서비스(SGIS) 공공누리 제1유형. vuski/admdongkor 가공, CC BY 4.0. 2026.10.01판 성수 네 행정동을 합쳐 지도 중심의 범위를 정했어요. 측량용으로 쓸 수 없어요.'},
      {name:'© OpenStreetMap contributors · 2026.12.16 기준',url:'https://www.openstreetmap.org/copyright',used:'Geofabrik 한국 자료에서 도로·건물·하천·공원·철도 일부를 추출해 단순화했어요. ODbL 1.0'},
      {name:'최저임금위원회 · 2027년 최저임금 시간급 10,700원',url:'https://www.minimumwage.go.kr/minWage/policy/decisionMain.do',used:'시범 운영 가정에서 1시간 30분의 인건비를 계산하는 출발값'},
      {name:'농림축산식품부·한국농촌경제연구원 · 2025년 외식업체 경영실태조사',url:'https://www.mafra.go.kr/bbs/home/798/595246/download.do#page=343',used:'표 3-16-1, 보고서 321쪽. 2024년 매출액 대비 식재료비 비중은 전체 40.7%, 비알코올 음료점 38.9%예요. PDF가 열려요.'},
      {name:'국세청 · 부가가치세 개요',url:'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7696',used:'일반과세자에게 적용하는 10% 세율 가정. 결제액을 1.1로 나눠 공급가액을 구해요.'},
      {name:'근로기준법 제11조 · 적용 범위',url:'https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1029728399',used:'상시근로자 수에 따라 비용 시나리오를 구분해요.'},
      {name:'근로기준법 제56조 · 연장·야간 및 휴일 근로',url:'https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1032123593',used:'평일 밤 10시 이후 야간근로와 연장근로 가산을 각각 반영하는 예시예요.'},
      {name:'고용노동부 고객상담센터 · 야간과 연장근로가 겹치는 경우',url:'https://1350.moel.go.kr/rtmview.do?id=1000324908',used:'같은 시간에 두 가산 조건이 겹칠 때의 계산 근거예요. 실제 임금은 근무 조건별로 달라져요.'}
    ]
  };
  if (typeof module !== 'undefined') module.exports = A.sources;
})(globalThis.Alley = globalThis.Alley || {});

;

/* js/survey.js */
// 성수 가게 의견. 응답은 집계 도구에서 공개용으로 검증한 값만 사용한다.
(function(A){
  const data = {"asked":0,"yes":0,"conditional":0,"no":0,"pledgesMedian":null,"shopsMedian":null,"pledgesN":0,"shopsN":0,"qr":{"asked":0,"yes":0,"conditional":0,"no":0},"when":"","quotes":[]};
  const outreach=()=>[
    '12월 17일 기준 전화한 30곳 중 1곳과 대화했어요. 상세 답변은 기록되지 않았어요.',
    '같은 날 메시지를 보낸 8곳은 당시 답변 대기 중이었어요. 연락 건수는 참여 의향이나 전환율로 계산하지 않아요.',
    '출처 · 서울다발광 골목점등 종합 피드백 & 고도화 실행 가이드 1쪽과 8쪽 (2026년 12월 17일)'
  ];
  const allowed=['yes','conditional','no'];
  const trades=['카페','식당','디저트','소품점','기타'];
  const safeQuote=q=>typeof q==='string' && q.trim().length>0 && q.length<=90 &&
    !/[@<>\\\r\n]|https?:|www\.|(?:\d\D{0,3}){7}|(?:길|로)\s*\d|[가-힣]+(?:점|동)\s*\d/i.test(q);
  const nonneg=n=>Number.isSafeInteger(n)&&n>=0;
  const validGroup=r=>r&&[r.asked,r.yes,r.no,r.conditional].every(nonneg)&&r.asked===r.yes+r.no+r.conditional;
  const today=()=>new Date(Date.now()+32400000).toISOString().slice(0,10);
  function validDate(v,proposal=false){
    if(typeof v!=='string'||!/^20\d\d-\d\d-\d\d$/.test(v)||(!proposal&&v>today()))return false;
    const d=new Date(v+'T00:00:00Z');
    return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v;
  }
  function validPeriod(s){
    if(typeof s!=='string')return false;
    const dates=s.split(/\s*~\s*/);
    if(dates.length===1&&/^\d{1,2}월\s*\d{1,2}일$/.test(s)){
      const [m,d]=s.match(/\d+/g);
      return validDate('2026-'+m.padStart(2,'0')+'-'+d.padStart(2,'0'));
    }
    return dates.length<=2&&dates.every(date=>validDate(date))&&dates[0]<=dates[dates.length-1];
  }
  function validMedian(x,n,cap,min){
    if(x==null)return n==null||n===0;
    return Number.isFinite(x)&&x>=min&&x<=99999&&Number.isSafeInteger(x*2)&&cap>0&&
      (n==null||(nonneg(n)&&n>0&&n<=cap&&(n%2===0||Number.isInteger(x))));
  }
  function lines(s=data){
    if(!s||!A.copy||!validPeriod(s.when)||!validGroup(s)||(s.qr&&!validGroup(s.qr))||
        (s.area && s.area!=='성수') || (!s.asked&&!s.qr?.asked))return [];
    const cap=s.yes+s.conditional;
    if(!validMedian(s.pledgesMedian,s.pledgesN,cap,1)||!validMedian(s.shopsMedian,s.shopsN,cap,0))return [];
    const joint=s.screening;
    if(joint!=null){
      const last=s.when.split(/\s*~\s*/).at(-1);
      if(!validDate(last)||!validDate(joint.proposed,true)||joint.proposed<last||
         !nonneg(joint.ready)||joint.ready<1||joint.ready>Math.min(s.yes,s.pledgesN||0,s.shopsN||0)||
         !nonneg(joint.candidates)||joint.candidates>joint.ready)return [];
    }
    const out=A.copy.survey.lines(s);
    if(s.pledgesN>0)out[1]+=' (수치 응답 '+s.pledgesN+'곳)';
    if(s.shopsMedian!=null)out.push('희망 이웃 수의 중앙값은 '+s.shopsMedian+'곳이에요.'+(s.shopsN?' (수치 응답 '+s.shopsN+'곳)':''));
    if(joint)out.push(joint.proposed+'에 열 수 있고 두 수치를 답한 가게 '+joint.ready+'곳 중 이웃 수 조건이 맞는 곳은 '+joint.candidates+'곳이에요. 각 가게의 필요한 신청과 실제 영업 여부는 따로 확인해야 해요.');
    for(const q of Array.isArray(s.quotes)?s.quotes:[]){
      if(q?.consent===true && trades.includes(q.role)&&safeQuote(q.text))out.push('성수 '+q.role+' · 익명 “'+q.text+'”');
    }
    return out;
  }
  function median(values){
    if(!values.length)return null;
    const sorted=[...values].sort((a,b)=>a-b),n=sorted.length;
    return (sorted[(n-1)>>1]+sorted[n>>1])/2;
  }
  function tally(rows){
    const errors=[],seen=new Set(),dates=[],quotes=[],counts=[],neighbors=[],ready=[];
    const group=()=>({asked:0,yes:0,conditional:0,no:0,skip:0});
    const late=group(),qr=group();
    let excluded=0,scope=null;
    rows.forEach((r,i)=>{
      const fail=t=>errors.push((i+1)+'행 · '+t);
      if(r.area==='기타'){excluded++;return;}
      if(r.area!=='성수')fail('상권을 골라 주세요.');
      if(!validDate(r.when))fail('오늘까지의 조사일을 입력하세요.');
      const id=String(r.code||'').trim().toUpperCase();
      if(!/^[A-Z0-9-]{1,8}$/.test(id)||!/[A-Z0-9]/.test(id))fail('익명 번호를 입력하세요.');
      const key=id.replaceAll('-','');
      if(seen.has(key))fail('같은 번호가 있어요. 한 가게는 한 행에 기록하세요.');
      seen.add(key);
      if(!trades.includes(r.trade))fail('업종을 선택하세요.');
      if(!r.late&&!r.qr)fail('질문별 답변이나 무응답을 선택하세요.');
      if(r.qr&&r.trade!=='식당')fail('QR 비치는 식당에만 묻습니다.');
      const valid=allowed.includes(r.late)||allowed.includes(r.qr);
      if(valid)dates.push(r.when);
      for(const [answer,total] of [[r.late,late],[r.qr,qr]]){
        if(allowed.includes(answer)){total[answer]++;total.asked++;}
        else if(answer==='skip')total.skip++;
        else if(answer)fail('응답 구분을 확인하세요.');
      }
      const interested=r.late==='yes'||r.late==='conditional';
      if(r.day&&(!interested||!['가능','불가','미정'].includes(r.day)))fail('제안일에 영업할 수 있는지 다시 확인하세요.');
      if(r.day==='가능'||r.proposed||r.block){
        const block=String(r.block||'').trim().toUpperCase();
        if(!/^[A-Z]$/.test(block))fail('골목 기호는 A부터 Z까지 하나만 적으세요.');
        if(!validDate(r.proposed,true)||r.when>r.proposed)fail('영업 제안일은 조사일과 같거나 나중이어야 해요.');
        if(scope&&(scope.block!==block||scope.proposed!==r.proposed))fail('다른 골목이나 다른 제안일은 새 창에서 따로 집계하세요.');
        if(!scope)scope={block,proposed:r.proposed};
      }
      const number=(v,min,label)=>{
        if(v==null||v==='')return null;
        if(!interested||!/^\d{1,5}$/.test(String(v))||+v<min){
          fail(label+' 수는 희망·조건부 응답만 '+min+' 이상의 정수로 기록하세요.');
          return null;
        }
        return +v;
      };
      const p=number(r.count,1,'신청'),n=number(r.neighbor,0,'이웃');
      if(p!==null)counts.push(p);
      if(n!==null)neighbors.push(n);
      if(r.late==='yes'&&r.day==='가능'&&p!==null&&n!==null)ready.push(n);
      if(r.consent===true&&r.quote){
        if(!valid||!safeQuote(r.quote))fail('익명 인용 내용과 유효 답변을 확인하세요.');
        else quotes.push({role:r.trade,text:r.quote.trim(),consent:true});
      }
    });
    let candidates=ready.length;
    while(candidates){
      const next=ready.filter(n=>n<candidates).length;
      if(next===candidates)break;
      candidates=next;
    }
    dates.sort();
    if(scope&&dates.length&&dates.at(-1)>scope.proposed)errors.push('영업 제안일이 지난 뒤에 받은 답은 따로 집계하세요.');
    const when=dates.length?[...new Set([dates[0],dates[dates.length-1]])].join(' ~ '):'';
    const summary={area:'성수',when,...late,qr,pledgesN:counts.length,shopsN:neighbors.length,
      pledgesMedian:median(counts),shopsMedian:median(neighbors),quotes};
    if(scope&&ready.length&&!errors.length)summary.screening={proposed:scope.proposed,ready:ready.length,candidates};
    return {errors,excluded,ready:ready.length,candidates,data:errors.length?null:summary};
  }
  A.survey={data,lines,outreach,tally,today,trades};
  if(typeof module!=='undefined')module.exports=A.survey;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/leaflet.js */
/* @preserve
 * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
 * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
 */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t="undefined"!=typeof globalThis?globalThis:t||self).leaflet={})}(this,function(t){"use strict";function l(t){for(var e,i,n=1,o=arguments.length;n<o;n++)for(e in i=arguments[n])t[e]=i[e];return t}var R=Object.create||function(t){return N.prototype=t,new N};function N(){}function a(t,e){var i,n=Array.prototype.slice;return t.bind?t.bind.apply(t,n.call(arguments,1)):(i=n.call(arguments,2),function(){return t.apply(e,i.length?i.concat(n.call(arguments)):arguments)})}var D=0;function h(t){return"_leaflet_id"in t||(t._leaflet_id=++D),t._leaflet_id}function j(t,e,i){var n,o,s=function(){n=!1,o&&(r.apply(i,o),o=!1)},r=function(){n?o=arguments:(t.apply(i,arguments),setTimeout(s,e),n=!0)};return r}function H(t,e,i){var n=e[1],e=e[0],o=n-e;return t===n&&i?t:((t-e)%o+o)%o+e}function u(){return!1}function i(t,e){return!1===e?t:(e=Math.pow(10,void 0===e?6:e),Math.round(t*e)/e)}function W(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}function F(t){return W(t).split(/\s+/)}function c(t,e){for(var i in Object.prototype.hasOwnProperty.call(t,"options")||(t.options=t.options?R(t.options):{}),e)t.options[i]=e[i];return t.options}function U(t,e,i){var n,o=[];for(n in t)o.push(encodeURIComponent(i?n.toUpperCase():n)+"="+encodeURIComponent(t[n]));return(e&&-1!==e.indexOf("?")?"&":"?")+o.join("&")}var V=/\{ *([\w_ -]+) *\}/g;function q(t,i){return t.replace(V,function(t,e){e=i[e];if(void 0===e)throw new Error("No value provided for variable "+t);return e="function"==typeof e?e(i):e})}var d=Array.isArray||function(t){return"[object Array]"===Object.prototype.toString.call(t)};function G(t,e){for(var i=0;i<t.length;i++)if(t[i]===e)return i;return-1}var K="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function Y(t){return window["webkit"+t]||window["moz"+t]||window["ms"+t]}var X=0;function J(t){var e=+new Date,i=Math.max(0,16-(e-X));return X=e+i,window.setTimeout(t,i)}var $=window.requestAnimationFrame||Y("RequestAnimationFrame")||J,Q=window.cancelAnimationFrame||Y("CancelAnimationFrame")||Y("CancelRequestAnimationFrame")||function(t){window.clearTimeout(t)};function x(t,e,i){if(!i||$!==J)return $.call(window,a(t,e));t.call(e)}function r(t){t&&Q.call(window,t)}var tt={__proto__:null,extend:l,create:R,bind:a,get lastId(){return D},stamp:h,throttle:j,wrapNum:H,falseFn:u,formatNum:i,trim:W,splitWords:F,setOptions:c,getParamString:U,template:q,isArray:d,indexOf:G,emptyImageUrl:K,requestFn:$,cancelFn:Q,requestAnimFrame:x,cancelAnimFrame:r};function et(){}et.extend=function(t){function e(){c(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()}var i,n=e.__super__=this.prototype,o=R(n);for(i in(o.constructor=e).prototype=o,this)Object.prototype.hasOwnProperty.call(this,i)&&"prototype"!==i&&"__super__"!==i&&(e[i]=this[i]);if(t.statics&&l(e,t.statics),t.includes){var s=t.includes;if("undefined"!=typeof L&&L&&L.Mixin){s=d(s)?s:[s];for(var r=0;r<s.length;r++)s[r]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",(new Error).stack)}l.apply(null,[o].concat(t.includes))}return l(o,t),delete o.statics,delete o.includes,o.options&&(o.options=n.options?R(n.options):{},l(o.options,t.options)),o._initHooks=[],o.callInitHooks=function(){if(!this._initHooksCalled){n.callInitHooks&&n.callInitHooks.call(this),this._initHooksCalled=!0;for(var t=0,e=o._initHooks.length;t<e;t++)o._initHooks[t].call(this)}},e},et.include=function(t){var e=this.prototype.options;return l(this.prototype,t),t.options&&(this.prototype.options=e,this.mergeOptions(t.options)),this},et.mergeOptions=function(t){return l(this.prototype.options,t),this},et.addInitHook=function(t){var e=Array.prototype.slice.call(arguments,1),i="function"==typeof t?t:function(){this[t].apply(this,e)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(i),this};var e={on:function(t,e,i){if("object"==typeof t)for(var n in t)this._on(n,t[n],e);else for(var o=0,s=(t=F(t)).length;o<s;o++)this._on(t[o],e,i);return this},off:function(t,e,i){if(arguments.length)if("object"==typeof t)for(var n in t)this._off(n,t[n],e);else{t=F(t);for(var o=1===arguments.length,s=0,r=t.length;s<r;s++)o?this._off(t[s]):this._off(t[s],e,i)}else delete this._events;return this},_on:function(t,e,i,n){"function"!=typeof e?console.warn("wrong listener type: "+typeof e):!1===this._listens(t,e,i)&&(e={fn:e,ctx:i=i===this?void 0:i},n&&(e.once=!0),this._events=this._events||{},this._events[t]=this._events[t]||[],this._events[t].push(e))},_off:function(t,e,i){var n,o,s;if(this._events&&(n=this._events[t]))if(1===arguments.length){if(this._firingCount)for(o=0,s=n.length;o<s;o++)n[o].fn=u;delete this._events[t]}else"function"!=typeof e?console.warn("wrong listener type: "+typeof e):!1!==(e=this._listens(t,e,i))&&(i=n[e],this._firingCount&&(i.fn=u,this._events[t]=n=n.slice()),n.splice(e,1))},fire:function(t,e,i){if(this.listens(t,i)){var n=l({},e,{type:t,target:this,sourceTarget:e&&e.sourceTarget||this});if(this._events){var o=this._events[t];if(o){this._firingCount=this._firingCount+1||1;for(var s=0,r=o.length;s<r;s++){var a=o[s],h=a.fn;a.once&&this.off(t,h,a.ctx),h.call(a.ctx||this,n)}this._firingCount--}}i&&this._propagateEvent(n)}return this},listens:function(t,e,i,n){"string"!=typeof t&&console.warn('"string" type argument expected');var o=e,s=("function"!=typeof e&&(n=!!e,i=o=void 0),this._events&&this._events[t]);if(s&&s.length&&!1!==this._listens(t,o,i))return!0;if(n)for(var r in this._eventParents)if(this._eventParents[r].listens(t,e,i,n))return!0;return!1},_listens:function(t,e,i){if(this._events){var n=this._events[t]||[];if(!e)return!!n.length;i===this&&(i=void 0);for(var o=0,s=n.length;o<s;o++)if(n[o].fn===e&&n[o].ctx===i)return o}return!1},once:function(t,e,i){if("object"==typeof t)for(var n in t)this._on(n,t[n],e,!0);else for(var o=0,s=(t=F(t)).length;o<s;o++)this._on(t[o],e,i,!0);return this},addEventParent:function(t){return this._eventParents=this._eventParents||{},this._eventParents[h(t)]=t,this},removeEventParent:function(t){return this._eventParents&&delete this._eventParents[h(t)],this},_propagateEvent:function(t){for(var e in this._eventParents)this._eventParents[e].fire(t.type,l({layer:t.target,propagatedFrom:t.target},t),!0)}},it=(e.addEventListener=e.on,e.removeEventListener=e.clearAllEventListeners=e.off,e.addOneTimeEventListener=e.once,e.fireEvent=e.fire,e.hasEventListeners=e.listens,et.extend(e));function p(t,e,i){this.x=i?Math.round(t):t,this.y=i?Math.round(e):e}var nt=Math.trunc||function(t){return 0<t?Math.floor(t):Math.ceil(t)};function m(t,e,i){return t instanceof p?t:d(t)?new p(t[0],t[1]):null==t?t:"object"==typeof t&&"x"in t&&"y"in t?new p(t.x,t.y):new p(t,e,i)}function f(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}function _(t,e){return!t||t instanceof f?t:new f(t,e)}function s(t,e){if(t)for(var i=e?[t,e]:t,n=0,o=i.length;n<o;n++)this.extend(i[n])}function g(t,e){return t instanceof s?t:new s(t,e)}function v(t,e,i){if(isNaN(t)||isNaN(e))throw new Error("Invalid LatLng object: ("+t+", "+e+")");this.lat=+t,this.lng=+e,void 0!==i&&(this.alt=+i)}function w(t,e,i){return t instanceof v?t:d(t)&&"object"!=typeof t[0]?3===t.length?new v(t[0],t[1],t[2]):2===t.length?new v(t[0],t[1]):null:null==t?t:"object"==typeof t&&"lat"in t?new v(t.lat,"lng"in t?t.lng:t.lon,t.alt):void 0===e?null:new v(t,e,i)}p.prototype={clone:function(){return new p(this.x,this.y)},add:function(t){return this.clone()._add(m(t))},_add:function(t){return this.x+=t.x,this.y+=t.y,this},subtract:function(t){return this.clone()._subtract(m(t))},_subtract:function(t){return this.x-=t.x,this.y-=t.y,this},divideBy:function(t){return this.clone()._divideBy(t)},_divideBy:function(t){return this.x/=t,this.y/=t,this},multiplyBy:function(t){return this.clone()._multiplyBy(t)},_multiplyBy:function(t){return this.x*=t,this.y*=t,this},scaleBy:function(t){return new p(this.x*t.x,this.y*t.y)},unscaleBy:function(t){return new p(this.x/t.x,this.y/t.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=nt(this.x),this.y=nt(this.y),this},distanceTo:function(t){var e=(t=m(t)).x-this.x,t=t.y-this.y;return Math.sqrt(e*e+t*t)},equals:function(t){return(t=m(t)).x===this.x&&t.y===this.y},contains:function(t){return t=m(t),Math.abs(t.x)<=Math.abs(this.x)&&Math.abs(t.y)<=Math.abs(this.y)},toString:function(){return"Point("+i(this.x)+", "+i(this.y)+")"}},f.prototype={extend:function(t){var e,i;if(t){if(t instanceof p||"number"==typeof t[0]||"x"in t)e=i=m(t);else if(e=(t=_(t)).min,i=t.max,!e||!i)return this;this.min||this.max?(this.min.x=Math.min(e.x,this.min.x),this.max.x=Math.max(i.x,this.max.x),this.min.y=Math.min(e.y,this.min.y),this.max.y=Math.max(i.y,this.max.y)):(this.min=e.clone(),this.max=i.clone())}return this},getCenter:function(t){return m((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,t)},getBottomLeft:function(){return m(this.min.x,this.max.y)},getTopRight:function(){return m(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(t){var e,i;return(t=("number"==typeof t[0]||t instanceof p?m:_)(t))instanceof f?(e=t.min,i=t.max):e=i=t,e.x>=this.min.x&&i.x<=this.max.x&&e.y>=this.min.y&&i.y<=this.max.y},intersects:function(t){t=_(t);var e=this.min,i=this.max,n=t.min,t=t.max,o=t.x>=e.x&&n.x<=i.x,t=t.y>=e.y&&n.y<=i.y;return o&&t},overlaps:function(t){t=_(t);var e=this.min,i=this.max,n=t.min,t=t.max,o=t.x>e.x&&n.x<i.x,t=t.y>e.y&&n.y<i.y;return o&&t},isValid:function(){return!(!this.min||!this.max)},pad:function(t){var e=this.min,i=this.max,n=Math.abs(e.x-i.x)*t,t=Math.abs(e.y-i.y)*t;return _(m(e.x-n,e.y-t),m(i.x+n,i.y+t))},equals:function(t){return!!t&&(t=_(t),this.min.equals(t.getTopLeft())&&this.max.equals(t.getBottomRight()))}},s.prototype={extend:function(t){var e,i,n=this._southWest,o=this._northEast;if(t instanceof v)i=e=t;else{if(!(t instanceof s))return t?this.extend(w(t)||g(t)):this;if(e=t._southWest,i=t._northEast,!e||!i)return this}return n||o?(n.lat=Math.min(e.lat,n.lat),n.lng=Math.min(e.lng,n.lng),o.lat=Math.max(i.lat,o.lat),o.lng=Math.max(i.lng,o.lng)):(this._southWest=new v(e.lat,e.lng),this._northEast=new v(i.lat,i.lng)),this},pad:function(t){var e=this._southWest,i=this._northEast,n=Math.abs(e.lat-i.lat)*t,t=Math.abs(e.lng-i.lng)*t;return new s(new v(e.lat-n,e.lng-t),new v(i.lat+n,i.lng+t))},getCenter:function(){return new v((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new v(this.getNorth(),this.getWest())},getSouthEast:function(){return new v(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(t){t=("number"==typeof t[0]||t instanceof v||"lat"in t?w:g)(t);var e,i,n=this._southWest,o=this._northEast;return t instanceof s?(e=t.getSouthWest(),i=t.getNorthEast()):e=i=t,e.lat>=n.lat&&i.lat<=o.lat&&e.lng>=n.lng&&i.lng<=o.lng},intersects:function(t){t=g(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),t=t.getNorthEast(),o=t.lat>=e.lat&&n.lat<=i.lat,t=t.lng>=e.lng&&n.lng<=i.lng;return o&&t},overlaps:function(t){t=g(t);var e=this._southWest,i=this._northEast,n=t.getSouthWest(),t=t.getNorthEast(),o=t.lat>e.lat&&n.lat<i.lat,t=t.lng>e.lng&&n.lng<i.lng;return o&&t},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(t,e){return!!t&&(t=g(t),this._southWest.equals(t.getSouthWest(),e)&&this._northEast.equals(t.getNorthEast(),e))},isValid:function(){return!(!this._southWest||!this._northEast)}};var ot={latLngToPoint:function(t,e){t=this.projection.project(t),e=this.scale(e);return this.transformation._transform(t,e)},pointToLatLng:function(t,e){e=this.scale(e),t=this.transformation.untransform(t,e);return this.projection.unproject(t)},project:function(t){return this.projection.project(t)},unproject:function(t){return this.projection.unproject(t)},scale:function(t){return 256*Math.pow(2,t)},zoom:function(t){return Math.log(t/256)/Math.LN2},getProjectedBounds:function(t){var e;return this.infinite?null:(e=this.projection.bounds,t=this.scale(t),new f(this.transformation.transform(e.min,t),this.transformation.transform(e.max,t)))},infinite:!(v.prototype={equals:function(t,e){return!!t&&(t=w(t),Math.max(Math.abs(this.lat-t.lat),Math.abs(this.lng-t.lng))<=(void 0===e?1e-9:e))},toString:function(t){return"LatLng("+i(this.lat,t)+", "+i(this.lng,t)+")"},distanceTo:function(t){return st.distance(this,w(t))},wrap:function(){return st.wrapLatLng(this)},toBounds:function(t){var t=180*t/40075017,e=t/Math.cos(Math.PI/180*this.lat);return g([this.lat-t,this.lng-e],[this.lat+t,this.lng+e])},clone:function(){return new v(this.lat,this.lng,this.alt)}}),wrapLatLng:function(t){var e=this.wrapLng?H(t.lng,this.wrapLng,!0):t.lng;return new v(this.wrapLat?H(t.lat,this.wrapLat,!0):t.lat,e,t.alt)},wrapLatLngBounds:function(t){var e=t.getCenter(),i=this.wrapLatLng(e),n=e.lat-i.lat,e=e.lng-i.lng;return 0==n&&0==e?t:(i=t.getSouthWest(),t=t.getNorthEast(),new s(new v(i.lat-n,i.lng-e),new v(t.lat-n,t.lng-e)))}},st=l({},ot,{wrapLng:[-180,180],R:6371e3,distance:function(t,e){var i=Math.PI/180,n=t.lat*i,o=e.lat*i,s=Math.sin((e.lat-t.lat)*i/2),e=Math.sin((e.lng-t.lng)*i/2),t=s*s+Math.cos(n)*Math.cos(o)*e*e,i=2*Math.atan2(Math.sqrt(t),Math.sqrt(1-t));return this.R*i}}),rt=6378137,rt={R:rt,MAX_LATITUDE:85.0511287798,project:function(t){var e=Math.PI/180,i=this.MAX_LATITUDE,i=Math.max(Math.min(i,t.lat),-i),i=Math.sin(i*e);return new p(this.R*t.lng*e,this.R*Math.log((1+i)/(1-i))/2)},unproject:function(t){var e=180/Math.PI;return new v((2*Math.atan(Math.exp(t.y/this.R))-Math.PI/2)*e,t.x*e/this.R)},bounds:new f([-(rt=rt*Math.PI),-rt],[rt,rt])};function at(t,e,i,n){d(t)?(this._a=t[0],this._b=t[1],this._c=t[2],this._d=t[3]):(this._a=t,this._b=e,this._c=i,this._d=n)}function ht(t,e,i,n){return new at(t,e,i,n)}at.prototype={transform:function(t,e){return this._transform(t.clone(),e)},_transform:function(t,e){return t.x=(e=e||1)*(this._a*t.x+this._b),t.y=e*(this._c*t.y+this._d),t},untransform:function(t,e){return new p((t.x/(e=e||1)-this._b)/this._a,(t.y/e-this._d)/this._c)}};var lt=l({},st,{code:"EPSG:3857",projection:rt,transformation:ht(lt=.5/(Math.PI*rt.R),.5,-lt,.5)}),ut=l({},lt,{code:"EPSG:900913"});function ct(t){return document.createElementNS("http://www.w3.org/2000/svg",t)}function dt(t,e){for(var i,n,o,s,r="",a=0,h=t.length;a<h;a++){for(i=0,n=(o=t[a]).length;i<n;i++)r+=(i?"L":"M")+(s=o[i]).x+" "+s.y;r+=e?b.svg?"z":"x":""}return r||"M0 0"}var _t=document.documentElement.style,pt="ActiveXObject"in window,mt=pt&&!document.addEventListener,n="msLaunchUri"in navigator&&!("documentMode"in document),ft=y("webkit"),gt=y("android"),vt=y("android 2")||y("android 3"),yt=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),yt=gt&&y("Google")&&yt<537&&!("AudioNode"in window),xt=!!window.opera,wt=!n&&y("chrome"),bt=y("gecko")&&!ft&&!xt&&!pt,Pt=!wt&&y("safari"),Lt=y("phantom"),o="OTransition"in _t,Tt=0===navigator.platform.indexOf("Win"),Mt=pt&&"transition"in _t,zt="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!vt,_t="MozPerspective"in _t,Ct=!window.L_DISABLE_3D&&(Mt||zt||_t)&&!o&&!Lt,Zt="undefined"!=typeof orientation||y("mobile"),St=Zt&&ft,Et=Zt&&zt,kt=!window.PointerEvent&&window.MSPointerEvent,Ot=!(!window.PointerEvent&&!kt),At="ontouchstart"in window||!!window.TouchEvent,Bt=!window.L_NO_TOUCH&&(At||Ot),It=Zt&&xt,Rt=Zt&&bt,Nt=1<(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI),Dt=function(){var t=!1;try{var e=Object.defineProperty({},"passive",{get:function(){t=!0}});window.addEventListener("testPassiveEventSupport",u,e),window.removeEventListener("testPassiveEventSupport",u,e)}catch(t){}return t}(),jt=!!document.createElement("canvas").getContext,Ht=!(!document.createElementNS||!ct("svg").createSVGRect),Wt=!!Ht&&((Wt=document.createElement("div")).innerHTML="<svg/>","http://www.w3.org/2000/svg"===(Wt.firstChild&&Wt.firstChild.namespaceURI));function y(t){return 0<=navigator.userAgent.toLowerCase().indexOf(t)}var b={ie:pt,ielt9:mt,edge:n,webkit:ft,android:gt,android23:vt,androidStock:yt,opera:xt,chrome:wt,gecko:bt,safari:Pt,phantom:Lt,opera12:o,win:Tt,ie3d:Mt,webkit3d:zt,gecko3d:_t,any3d:Ct,mobile:Zt,mobileWebkit:St,mobileWebkit3d:Et,msPointer:kt,pointer:Ot,touch:Bt,touchNative:At,mobileOpera:It,mobileGecko:Rt,retina:Nt,passiveEvents:Dt,canvas:jt,svg:Ht,vml:!Ht&&function(){try{var t=document.createElement("div"),e=(t.innerHTML='<v:shape adj="1"/>',t.firstChild);return e.style.behavior="url(#default#VML)",e&&"object"==typeof e.adj}catch(t){return!1}}(),inlineSvg:Wt,mac:0===navigator.platform.indexOf("Mac"),linux:0===navigator.platform.indexOf("Linux")},Ft=b.msPointer?"MSPointerDown":"pointerdown",Ut=b.msPointer?"MSPointerMove":"pointermove",Vt=b.msPointer?"MSPointerUp":"pointerup",qt=b.msPointer?"MSPointerCancel":"pointercancel",Gt={touchstart:Ft,touchmove:Ut,touchend:Vt,touchcancel:qt},Kt={touchstart:function(t,e){e.MSPOINTER_TYPE_TOUCH&&e.pointerType===e.MSPOINTER_TYPE_TOUCH&&O(e);ee(t,e)},touchmove:ee,touchend:ee,touchcancel:ee},Yt={},Xt=!1;function Jt(t,e,i){return"touchstart"!==e||Xt||(document.addEventListener(Ft,$t,!0),document.addEventListener(Ut,Qt,!0),document.addEventListener(Vt,te,!0),document.addEventListener(qt,te,!0),Xt=!0),Kt[e]?(i=Kt[e].bind(this,i),t.addEventListener(Gt[e],i,!1),i):(console.warn("wrong event specified:",e),u)}function $t(t){Yt[t.pointerId]=t}function Qt(t){Yt[t.pointerId]&&(Yt[t.pointerId]=t)}function te(t){delete Yt[t.pointerId]}function ee(t,e){if(e.pointerType!==(e.MSPOINTER_TYPE_MOUSE||"mouse")){for(var i in e.touches=[],Yt)e.touches.push(Yt[i]);e.changedTouches=[e],t(e)}}var ie=200;function ne(t,i){t.addEventListener("dblclick",i);var n,o=0;function e(t){var e;1!==t.detail?n=t.detail:"mouse"===t.pointerType||t.sourceCapabilities&&!t.sourceCapabilities.firesTouchEvents||((e=Ne(t)).some(function(t){return t instanceof HTMLLabelElement&&t.attributes.for})&&!e.some(function(t){return t instanceof HTMLInputElement||t instanceof HTMLSelectElement})||((e=Date.now())-o<=ie?2===++n&&i(function(t){var e,i,n={};for(i in t)e=t[i],n[i]=e&&e.bind?e.bind(t):e;return(t=n).type="dblclick",n.detail=2,n.isTrusted=!1,n._simulated=!0,n}(t)):n=1,o=e))}return t.addEventListener("click",e),{dblclick:i,simDblclick:e}}var oe,se,re,ae,he,le,ue=we(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),ce=we(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),de="webkitTransition"===ce||"OTransition"===ce?ce+"End":"transitionend";function _e(t){return"string"==typeof t?document.getElementById(t):t}function pe(t,e){var i=t.style[e]||t.currentStyle&&t.currentStyle[e];return"auto"===(i=i&&"auto"!==i||!document.defaultView?i:(t=document.defaultView.getComputedStyle(t,null))?t[e]:null)?null:i}function P(t,e,i){t=document.createElement(t);return t.className=e||"",i&&i.appendChild(t),t}function T(t){var e=t.parentNode;e&&e.removeChild(t)}function me(t){for(;t.firstChild;)t.removeChild(t.firstChild)}function fe(t){var e=t.parentNode;e&&e.lastChild!==t&&e.appendChild(t)}function ge(t){var e=t.parentNode;e&&e.firstChild!==t&&e.insertBefore(t,e.firstChild)}function ve(t,e){return void 0!==t.classList?t.classList.contains(e):0<(t=xe(t)).length&&new RegExp("(^|\\s)"+e+"(\\s|$)").test(t)}function M(t,e){var i;if(void 0!==t.classList)for(var n=F(e),o=0,s=n.length;o<s;o++)t.classList.add(n[o]);else ve(t,e)||ye(t,((i=xe(t))?i+" ":"")+e)}function z(t,e){void 0!==t.classList?t.classList.remove(e):ye(t,W((" "+xe(t)+" ").replace(" "+e+" "," ")))}function ye(t,e){void 0===t.className.baseVal?t.className=e:t.className.baseVal=e}function xe(t){return void 0===(t=t.correspondingElement?t.correspondingElement:t).className.baseVal?t.className:t.className.baseVal}function C(t,e){if("opacity"in t.style)t.style.opacity=e;else if("filter"in t.style){var i=!1,n="DXImageTransform.Microsoft.Alpha";try{i=t.filters.item(n)}catch(t){if(1===e)return}e=Math.round(100*e),i?(i.Enabled=100!==e,i.Opacity=e):t.style.filter+=" progid:"+n+"(opacity="+e+")"}}function we(t){for(var e=document.documentElement.style,i=0;i<t.length;i++)if(t[i]in e)return t[i];return!1}function be(t,e,i){e=e||new p(0,0);t.style[ue]=(b.ie3d?"translate("+e.x+"px,"+e.y+"px)":"translate3d("+e.x+"px,"+e.y+"px,0)")+(i?" scale("+i+")":"")}function Z(t,e){t._leaflet_pos=e,b.any3d?be(t,e):(t.style.left=e.x+"px",t.style.top=e.y+"px")}function Pe(t){return t._leaflet_pos||new p(0,0)}function Le(){S(window,"dragstart",O)}function Te(){k(window,"dragstart",O)}function Me(t){for(;-1===t.tabIndex;)t=t.parentNode;t.style&&(ze(),le=(he=t).style.outlineStyle,t.style.outlineStyle="none",S(window,"keydown",ze))}function ze(){he&&(he.style.outlineStyle=le,le=he=void 0,k(window,"keydown",ze))}function Ce(t){for(;!((t=t.parentNode).offsetWidth&&t.offsetHeight||t===document.body););return t}function Ze(t){var e=t.getBoundingClientRect();return{x:e.width/t.offsetWidth||1,y:e.height/t.offsetHeight||1,boundingClientRect:e}}ae="onselectstart"in document?(re=function(){S(window,"selectstart",O)},function(){k(window,"selectstart",O)}):(se=we(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]),re=function(){var t;se&&(t=document.documentElement.style,oe=t[se],t[se]="none")},function(){se&&(document.documentElement.style[se]=oe,oe=void 0)});pt={__proto__:null,TRANSFORM:ue,TRANSITION:ce,TRANSITION_END:de,get:_e,getStyle:pe,create:P,remove:T,empty:me,toFront:fe,toBack:ge,hasClass:ve,addClass:M,removeClass:z,setClass:ye,getClass:xe,setOpacity:C,testProp:we,setTransform:be,setPosition:Z,getPosition:Pe,get disableTextSelection(){return re},get enableTextSelection(){return ae},disableImageDrag:Le,enableImageDrag:Te,preventOutline:Me,restoreOutline:ze,getSizedParentNode:Ce,getScale:Ze};function S(t,e,i,n){if(e&&"object"==typeof e)for(var o in e)ke(t,o,e[o],i);else for(var s=0,r=(e=F(e)).length;s<r;s++)ke(t,e[s],i,n);return this}var E="_leaflet_events";function k(t,e,i,n){if(1===arguments.length)Se(t),delete t[E];else if(e&&"object"==typeof e)for(var o in e)Oe(t,o,e[o],i);else if(e=F(e),2===arguments.length)Se(t,function(t){return-1!==G(e,t)});else for(var s=0,r=e.length;s<r;s++)Oe(t,e[s],i,n);return this}function Se(t,e){for(var i in t[E]){var n=i.split(/\d/)[0];e&&!e(n)||Oe(t,n,null,null,i)}}var Ee={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function ke(e,t,i,n){var o,s,r=t+h(i)+(n?"_"+h(n):"");e[E]&&e[E][r]||(s=o=function(t){return i.call(n||e,t||window.event)},!b.touchNative&&b.pointer&&0===t.indexOf("touch")?o=Jt(e,t,o):b.touch&&"dblclick"===t?o=ne(e,o):"addEventListener"in e?"touchstart"===t||"touchmove"===t||"wheel"===t||"mousewheel"===t?e.addEventListener(Ee[t]||t,o,!!b.passiveEvents&&{passive:!1}):"mouseenter"===t||"mouseleave"===t?e.addEventListener(Ee[t],o=function(t){t=t||window.event,We(e,t)&&s(t)},!1):e.addEventListener(t,s,!1):e.attachEvent("on"+t,o),e[E]=e[E]||{},e[E][r]=o)}function Oe(t,e,i,n,o){o=o||e+h(i)+(n?"_"+h(n):"");var s,r,i=t[E]&&t[E][o];i&&(!b.touchNative&&b.pointer&&0===e.indexOf("touch")?(n=t,r=i,Gt[s=e]?n.removeEventListener(Gt[s],r,!1):console.warn("wrong event specified:",s)):b.touch&&"dblclick"===e?(n=i,(r=t).removeEventListener("dblclick",n.dblclick),r.removeEventListener("click",n.simDblclick)):"removeEventListener"in t?t.removeEventListener(Ee[e]||e,i,!1):t.detachEvent("on"+e,i),t[E][o]=null)}function Ae(t){return t.stopPropagation?t.stopPropagation():t.originalEvent?t.originalEvent._stopped=!0:t.cancelBubble=!0,this}function Be(t){return ke(t,"wheel",Ae),this}function Ie(t){return S(t,"mousedown touchstart dblclick contextmenu",Ae),t._leaflet_disable_click=!0,this}function O(t){return t.preventDefault?t.preventDefault():t.returnValue=!1,this}function Re(t){return O(t),Ae(t),this}function Ne(t){if(t.composedPath)return t.composedPath();for(var e=[],i=t.target;i;)e.push(i),i=i.parentNode;return e}function De(t,e){var i,n;return e?(n=(i=Ze(e)).boundingClientRect,new p((t.clientX-n.left)/i.x-e.clientLeft,(t.clientY-n.top)/i.y-e.clientTop)):new p(t.clientX,t.clientY)}var je=b.linux&&b.chrome?window.devicePixelRatio:b.mac?3*window.devicePixelRatio:0<window.devicePixelRatio?2*window.devicePixelRatio:1;function He(t){return b.edge?t.wheelDeltaY/2:t.deltaY&&0===t.deltaMode?-t.deltaY/je:t.deltaY&&1===t.deltaMode?20*-t.deltaY:t.deltaY&&2===t.deltaMode?60*-t.deltaY:t.deltaX||t.deltaZ?0:t.wheelDelta?(t.wheelDeltaY||t.wheelDelta)/2:t.detail&&Math.abs(t.detail)<32765?20*-t.detail:t.detail?t.detail/-32765*60:0}function We(t,e){var i=e.relatedTarget;if(!i)return!0;try{for(;i&&i!==t;)i=i.parentNode}catch(t){return!1}return i!==t}var mt={__proto__:null,on:S,off:k,stopPropagation:Ae,disableScrollPropagation:Be,disableClickPropagation:Ie,preventDefault:O,stop:Re,getPropagationPath:Ne,getMousePosition:De,getWheelDelta:He,isExternalTarget:We,addListener:S,removeListener:k},Fe=it.extend({run:function(t,e,i,n){this.stop(),this._el=t,this._inProgress=!0,this._duration=i||.25,this._easeOutPower=1/Math.max(n||.5,.2),this._startPos=Pe(t),this._offset=e.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=x(this._animate,this),this._step()},_step:function(t){var e=+new Date-this._startTime,i=1e3*this._duration;e<i?this._runFrame(this._easeOut(e/i),t):(this._runFrame(1),this._complete())},_runFrame:function(t,e){t=this._startPos.add(this._offset.multiplyBy(t));e&&t._round(),Z(this._el,t),this.fire("step")},_complete:function(){r(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(t){return 1-Math.pow(1-t,this._easeOutPower)}}),A=it.extend({options:{crs:lt,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(t,e){e=c(this,e),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(t),this._initLayout(),this._onResize=a(this._onResize,this),this._initEvents(),e.maxBounds&&this.setMaxBounds(e.maxBounds),void 0!==e.zoom&&(this._zoom=this._limitZoom(e.zoom)),e.center&&void 0!==e.zoom&&this.setView(w(e.center),e.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=ce&&b.any3d&&!b.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),S(this._proxy,de,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(t,e,i){if((e=void 0===e?this._zoom:this._limitZoom(e),t=this._limitCenter(w(t),e,this.options.maxBounds),i=i||{},this._stop(),this._loaded&&!i.reset&&!0!==i)&&(void 0!==i.animate&&(i.zoom=l({animate:i.animate},i.zoom),i.pan=l({animate:i.animate,duration:i.duration},i.pan)),this._zoom!==e?this._tryAnimatedZoom&&this._tryAnimatedZoom(t,e,i.zoom):this._tryAnimatedPan(t,i.pan)))return clearTimeout(this._sizeTimer),this;return this._resetView(t,e,i.pan&&i.pan.noMoveStart),this},setZoom:function(t,e){return this._loaded?this.setView(this.getCenter(),t,{zoom:e}):(this._zoom=t,this)},zoomIn:function(t,e){return t=t||(b.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+t,e)},zoomOut:function(t,e){return t=t||(b.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-t,e)},setZoomAround:function(t,e,i){var n=this.getZoomScale(e),o=this.getSize().divideBy(2),t=(t instanceof p?t:this.latLngToContainerPoint(t)).subtract(o).multiplyBy(1-1/n),n=this.containerPointToLatLng(o.add(t));return this.setView(n,e,{zoom:i})},_getBoundsCenterZoom:function(t,e){e=e||{},t=t.getBounds?t.getBounds():g(t);var i=m(e.paddingTopLeft||e.padding||[0,0]),n=m(e.paddingBottomRight||e.padding||[0,0]),o=this.getBoundsZoom(t,!1,i.add(n));return(o="number"==typeof e.maxZoom?Math.min(e.maxZoom,o):o)===1/0?{center:t.getCenter(),zoom:o}:(e=n.subtract(i).divideBy(2),n=this.project(t.getSouthWest(),o),i=this.project(t.getNorthEast(),o),{center:this.unproject(n.add(i).divideBy(2).add(e),o),zoom:o})},fitBounds:function(t,e){if((t=g(t)).isValid())return t=this._getBoundsCenterZoom(t,e),this.setView(t.center,t.zoom,e);throw new Error("Bounds are not valid.")},fitWorld:function(t){return this.fitBounds([[-90,-180],[90,180]],t)},panTo:function(t,e){return this.setView(t,this._zoom,{pan:e})},panBy:function(t,e){var i;return e=e||{},(t=m(t).round()).x||t.y?(!0===e.animate||this.getSize().contains(t)?(this._panAnim||(this._panAnim=new Fe,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),e.noMoveStart||this.fire("movestart"),!1!==e.animate?(M(this._mapPane,"leaflet-pan-anim"),i=this._getMapPanePos().subtract(t).round(),this._panAnim.run(this._mapPane,i,e.duration||.25,e.easeLinearity)):(this._rawPanBy(t),this.fire("move").fire("moveend"))):this._resetView(this.unproject(this.project(this.getCenter()).add(t)),this.getZoom()),this):this.fire("moveend")},flyTo:function(n,o,t){if(!1===(t=t||{}).animate||!b.any3d)return this.setView(n,o,t);this._stop();var s=this.project(this.getCenter()),r=this.project(n),e=this.getSize(),a=this._zoom,h=(n=w(n),o=void 0===o?a:o,Math.max(e.x,e.y)),i=h*this.getZoomScale(a,o),l=r.distanceTo(s)||1,u=1.42,c=u*u;function d(t){t=(i*i-h*h+(t?-1:1)*c*c*l*l)/(2*(t?i:h)*c*l),t=Math.sqrt(t*t+1)-t;return t<1e-9?-18:Math.log(t)}function _(t){return(Math.exp(t)-Math.exp(-t))/2}function p(t){return(Math.exp(t)+Math.exp(-t))/2}var m=d(0);function f(t){return h*(p(m)*(_(t=m+u*t)/p(t))-_(m))/c}var g=Date.now(),v=(d(1)-m)/u,y=t.duration?1e3*t.duration:1e3*v*.8;return this._moveStart(!0,t.noMoveStart),function t(){var e=(Date.now()-g)/y,i=(1-Math.pow(1-e,1.5))*v;e<=1?(this._flyToFrame=x(t,this),this._move(this.unproject(s.add(r.subtract(s).multiplyBy(f(i)/l)),a),this.getScaleZoom(h/(e=i,h*(p(m)/p(m+u*e))),a),{flyTo:!0})):this._move(n,o)._moveEnd(!0)}.call(this),this},flyToBounds:function(t,e){t=this._getBoundsCenterZoom(t,e);return this.flyTo(t.center,t.zoom,e)},setMaxBounds:function(t){return t=g(t),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),t.isValid()?(this.options.maxBounds=t,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(t){var e=this.options.minZoom;return this.options.minZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(t):this},setMaxZoom:function(t){var e=this.options.maxZoom;return this.options.maxZoom=t,this._loaded&&e!==t&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(t):this},panInsideBounds:function(t,e){this._enforcingBounds=!0;var i=this.getCenter(),t=this._limitCenter(i,this._zoom,g(t));return i.equals(t)||this.panTo(t,e),this._enforcingBounds=!1,this},panInside:function(t,e){var i=m((e=e||{}).paddingTopLeft||e.padding||[0,0]),n=m(e.paddingBottomRight||e.padding||[0,0]),o=this.project(this.getCenter()),t=this.project(t),s=this.getPixelBounds(),i=_([s.min.add(i),s.max.subtract(n)]),s=i.getSize();return i.contains(t)||(this._enforcingBounds=!0,n=t.subtract(i.getCenter()),i=i.extend(t).getSize().subtract(s),o.x+=n.x<0?-i.x:i.x,o.y+=n.y<0?-i.y:i.y,this.panTo(this.unproject(o),e),this._enforcingBounds=!1),this},invalidateSize:function(t){if(!this._loaded)return this;t=l({animate:!1,pan:!0},!0===t?{animate:!0}:t);var e=this.getSize(),i=(this._sizeChanged=!0,this._lastCenter=null,this.getSize()),n=e.divideBy(2).round(),o=i.divideBy(2).round(),n=n.subtract(o);return n.x||n.y?(t.animate&&t.pan?this.panBy(n):(t.pan&&this._rawPanBy(n),this.fire("move"),t.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(a(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:e,newSize:i})):this},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(t){var e,i;return t=this._locateOptions=l({timeout:1e4,watch:!1},t),"geolocation"in navigator?(e=a(this._handleGeolocationResponse,this),i=a(this._handleGeolocationError,this),t.watch?this._locationWatchId=navigator.geolocation.watchPosition(e,i,t):navigator.geolocation.getCurrentPosition(e,i,t)):this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(t){var e;this._container._leaflet_id&&(e=t.code,t=t.message||(1===e?"permission denied":2===e?"position unavailable":"timeout"),this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:e,message:"Geolocation error: "+t+"."}))},_handleGeolocationResponse:function(t){if(this._container._leaflet_id){var e,i,n=new v(t.coords.latitude,t.coords.longitude),o=n.toBounds(2*t.coords.accuracy),s=this._locateOptions,r=(s.setView&&(e=this.getBoundsZoom(o),this.setView(n,s.maxZoom?Math.min(e,s.maxZoom):e)),{latlng:n,bounds:o,timestamp:t.timestamp});for(i in t.coords)"number"==typeof t.coords[i]&&(r[i]=t.coords[i]);this.fire("locationfound",r)}},addHandler:function(t,e){return e&&(e=this[t]=new e(this),this._handlers.push(e),this.options[t]&&e.enable()),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch(t){this._container._leaflet_id=void 0,this._containerId=void 0}for(var t in void 0!==this._locationWatchId&&this.stopLocate(),this._stop(),T(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(r(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload"),this._layers)this._layers[t].remove();for(t in this._panes)T(this._panes[t]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(t,e){e=P("div","leaflet-pane"+(t?" leaflet-"+t.replace("Pane","")+"-pane":""),e||this._mapPane);return t&&(this._panes[t]=e),e},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var t=this.getPixelBounds();return new s(this.unproject(t.getBottomLeft()),this.unproject(t.getTopRight()))},getMinZoom:function(){return void 0===this.options.minZoom?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return void 0===this.options.maxZoom?void 0===this._layersMaxZoom?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(t,e,i){t=g(t),i=m(i||[0,0]);var n=this.getZoom()||0,o=this.getMinZoom(),s=this.getMaxZoom(),r=t.getNorthWest(),t=t.getSouthEast(),i=this.getSize().subtract(i),t=_(this.project(t,n),this.project(r,n)).getSize(),r=b.any3d?this.options.zoomSnap:1,a=i.x/t.x,i=i.y/t.y,t=e?Math.max(a,i):Math.min(a,i),n=this.getScaleZoom(t,n);return r&&(n=Math.round(n/(r/100))*(r/100),n=e?Math.ceil(n/r)*r:Math.floor(n/r)*r),Math.max(o,Math.min(s,n))},getSize:function(){return this._size&&!this._sizeChanged||(this._size=new p(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(t,e){t=this._getTopLeftPoint(t,e);return new f(t,t.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(t){return this.options.crs.getProjectedBounds(void 0===t?this.getZoom():t)},getPane:function(t){return"string"==typeof t?this._panes[t]:t},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(t,e){var i=this.options.crs;return e=void 0===e?this._zoom:e,i.scale(t)/i.scale(e)},getScaleZoom:function(t,e){var i=this.options.crs,t=(e=void 0===e?this._zoom:e,i.zoom(t*i.scale(e)));return isNaN(t)?1/0:t},project:function(t,e){return e=void 0===e?this._zoom:e,this.options.crs.latLngToPoint(w(t),e)},unproject:function(t,e){return e=void 0===e?this._zoom:e,this.options.crs.pointToLatLng(m(t),e)},layerPointToLatLng:function(t){t=m(t).add(this.getPixelOrigin());return this.unproject(t)},latLngToLayerPoint:function(t){return this.project(w(t))._round()._subtract(this.getPixelOrigin())},wrapLatLng:function(t){return this.options.crs.wrapLatLng(w(t))},wrapLatLngBounds:function(t){return this.options.crs.wrapLatLngBounds(g(t))},distance:function(t,e){return this.options.crs.distance(w(t),w(e))},containerPointToLayerPoint:function(t){return m(t).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(t){return m(t).add(this._getMapPanePos())},containerPointToLatLng:function(t){t=this.containerPointToLayerPoint(m(t));return this.layerPointToLatLng(t)},latLngToContainerPoint:function(t){return this.layerPointToContainerPoint(this.latLngToLayerPoint(w(t)))},mouseEventToContainerPoint:function(t){return De(t,this._container)},mouseEventToLayerPoint:function(t){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(t))},mouseEventToLatLng:function(t){return this.layerPointToLatLng(this.mouseEventToLayerPoint(t))},_initContainer:function(t){t=this._container=_e(t);if(!t)throw new Error("Map container not found.");if(t._leaflet_id)throw new Error("Map container is already initialized.");S(t,"scroll",this._onScroll,this),this._containerId=h(t)},_initLayout:function(){var t=this._container,e=(this._fadeAnimated=this.options.fadeAnimation&&b.any3d,M(t,"leaflet-container"+(b.touch?" leaflet-touch":"")+(b.retina?" leaflet-retina":"")+(b.ielt9?" leaflet-oldie":"")+(b.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":"")),pe(t,"position"));"absolute"!==e&&"relative"!==e&&"fixed"!==e&&"sticky"!==e&&(t.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var t=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),Z(this._mapPane,new p(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(M(t.markerPane,"leaflet-zoom-hide"),M(t.shadowPane,"leaflet-zoom-hide"))},_resetView:function(t,e,i){Z(this._mapPane,new p(0,0));var n=!this._loaded,o=(this._loaded=!0,e=this._limitZoom(e),this.fire("viewprereset"),this._zoom!==e);this._moveStart(o,i)._move(t,e)._moveEnd(o),this.fire("viewreset"),n&&this.fire("load")},_moveStart:function(t,e){return t&&this.fire("zoomstart"),e||this.fire("movestart"),this},_move:function(t,e,i,n){void 0===e&&(e=this._zoom);var o=this._zoom!==e;return this._zoom=e,this._lastCenter=t,this._pixelOrigin=this._getNewPixelOrigin(t),n?i&&i.pinch&&this.fire("zoom",i):((o||i&&i.pinch)&&this.fire("zoom",i),this.fire("move",i)),this},_moveEnd:function(t){return t&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return r(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(t){Z(this._mapPane,this._getMapPanePos().subtract(t))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(t){this._targets={};var e=t?k:S;e((this._targets[h(this._container)]=this)._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&e(window,"resize",this._onResize,this),b.any3d&&this.options.transform3DLimit&&(t?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){r(this._resizeRequest),this._resizeRequest=x(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var t=this._getMapPanePos();Math.max(Math.abs(t.x),Math.abs(t.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(t,e){for(var i,n=[],o="mouseout"===e||"mouseover"===e,s=t.target||t.srcElement,r=!1;s;){if((i=this._targets[h(s)])&&("click"===e||"preclick"===e)&&this._draggableMoved(i)){r=!0;break}if(i&&i.listens(e,!0)){if(o&&!We(s,t))break;if(n.push(i),o)break}if(s===this._container)break;s=s.parentNode}return n=n.length||r||o||!this.listens(e,!0)?n:[this]},_isClickDisabled:function(t){for(;t&&t!==this._container;){if(t._leaflet_disable_click)return!0;t=t.parentNode}},_handleDOMEvent:function(t){var e,i=t.target||t.srcElement;!this._loaded||i._leaflet_disable_events||"click"===t.type&&this._isClickDisabled(i)||("mousedown"===(e=t.type)&&Me(i),this._fireDOMEvent(t,e))},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(t,e,i){"click"===t.type&&((a=l({},t)).type="preclick",this._fireDOMEvent(a,a.type,i));var n=this._findEventTargets(t,e);if(i){for(var o=[],s=0;s<i.length;s++)i[s].listens(e,!0)&&o.push(i[s]);n=o.concat(n)}if(n.length){"contextmenu"===e&&O(t);var r,a=n[0],h={originalEvent:t};for("keypress"!==t.type&&"keydown"!==t.type&&"keyup"!==t.type&&(r=a.getLatLng&&(!a._radius||a._radius<=10),h.containerPoint=r?this.latLngToContainerPoint(a.getLatLng()):this.mouseEventToContainerPoint(t),h.layerPoint=this.containerPointToLayerPoint(h.containerPoint),h.latlng=r?a.getLatLng():this.layerPointToLatLng(h.layerPoint)),s=0;s<n.length;s++)if(n[s].fire(e,h,!0),h.originalEvent._stopped||!1===n[s].options.bubblingMouseEvents&&-1!==G(this._mouseEvents,e))return}},_draggableMoved:function(t){return(t=t.dragging&&t.dragging.enabled()?t:this).dragging&&t.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var t=0,e=this._handlers.length;t<e;t++)this._handlers[t].disable()},whenReady:function(t,e){return this._loaded?t.call(e||this,{target:this}):this.on("load",t,e),this},_getMapPanePos:function(){return Pe(this._mapPane)||new p(0,0)},_moved:function(){var t=this._getMapPanePos();return t&&!t.equals([0,0])},_getTopLeftPoint:function(t,e){return(t&&void 0!==e?this._getNewPixelOrigin(t,e):this.getPixelOrigin()).subtract(this._getMapPanePos())},_getNewPixelOrigin:function(t,e){var i=this.getSize()._divideBy(2);return this.project(t,e)._subtract(i)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(t,e,i){i=this._getNewPixelOrigin(i,e);return this.project(t,e)._subtract(i)},_latLngBoundsToNewLayerBounds:function(t,e,i){i=this._getNewPixelOrigin(i,e);return _([this.project(t.getSouthWest(),e)._subtract(i),this.project(t.getNorthWest(),e)._subtract(i),this.project(t.getSouthEast(),e)._subtract(i),this.project(t.getNorthEast(),e)._subtract(i)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(t){return this.latLngToLayerPoint(t).subtract(this._getCenterLayerPoint())},_limitCenter:function(t,e,i){var n,o;return!i||(n=this.project(t,e),o=this.getSize().divideBy(2),o=new f(n.subtract(o),n.add(o)),o=this._getBoundsOffset(o,i,e),Math.abs(o.x)<=1&&Math.abs(o.y)<=1)?t:this.unproject(n.add(o),e)},_limitOffset:function(t,e){var i;return e?(i=new f((i=this.getPixelBounds()).min.add(t),i.max.add(t)),t.add(this._getBoundsOffset(i,e))):t},_getBoundsOffset:function(t,e,i){e=_(this.project(e.getNorthEast(),i),this.project(e.getSouthWest(),i)),i=e.min.subtract(t.min),e=e.max.subtract(t.max);return new p(this._rebound(i.x,-e.x),this._rebound(i.y,-e.y))},_rebound:function(t,e){return 0<t+e?Math.round(t-e)/2:Math.max(0,Math.ceil(t))-Math.max(0,Math.floor(e))},_limitZoom:function(t){var e=this.getMinZoom(),i=this.getMaxZoom(),n=b.any3d?this.options.zoomSnap:1;return n&&(t=Math.round(t/n)*n),Math.max(e,Math.min(i,t))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){z(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(t,e){t=this._getCenterOffset(t)._trunc();return!(!0!==(e&&e.animate)&&!this.getSize().contains(t))&&(this.panBy(t,e),!0)},_createAnimProxy:function(){var t=this._proxy=P("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(t),this.on("zoomanim",function(t){var e=ue,i=this._proxy.style[e];be(this._proxy,this.project(t.center,t.zoom),this.getZoomScale(t.zoom,1)),i===this._proxy.style[e]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){T(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var t=this.getCenter(),e=this.getZoom();be(this._proxy,this.project(t,e),this.getZoomScale(e,1))},_catchTransitionEnd:function(t){this._animatingZoom&&0<=t.propertyName.indexOf("transform")&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(t,e,i){if(!this._animatingZoom){if(i=i||{},!this._zoomAnimated||!1===i.animate||this._nothingToAnimate()||Math.abs(e-this._zoom)>this.options.zoomAnimationThreshold)return!1;var n=this.getZoomScale(e),n=this._getCenterOffset(t)._divideBy(1-1/n);if(!0!==i.animate&&!this.getSize().contains(n))return!1;x(function(){this._moveStart(!0,i.noMoveStart||!1)._animateZoom(t,e,!0)},this)}return!0},_animateZoom:function(t,e,i,n){this._mapPane&&(i&&(this._animatingZoom=!0,this._animateToCenter=t,this._animateToZoom=e,M(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:t,zoom:e,noUpdate:n}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(a(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&z(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Ue(t){return new B(t)}var B=et.extend({options:{position:"topright"},initialize:function(t){c(this,t)},getPosition:function(){return this.options.position},setPosition:function(t){var e=this._map;return e&&e.removeControl(this),this.options.position=t,e&&e.addControl(this),this},getContainer:function(){return this._container},addTo:function(t){this.remove(),this._map=t;var e=this._container=this.onAdd(t),i=this.getPosition(),t=t._controlCorners[i];return M(e,"leaflet-control"),-1!==i.indexOf("bottom")?t.insertBefore(e,t.firstChild):t.appendChild(e),this._map.on("unload",this.remove,this),this},remove:function(){return this._map&&(T(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null),this},_refocusOnMap:function(t){this._map&&t&&0<t.screenX&&0<t.screenY&&this._map.getContainer().focus()}}),Ve=(A.include({addControl:function(t){return t.addTo(this),this},removeControl:function(t){return t.remove(),this},_initControlPos:function(){var i=this._controlCorners={},n="leaflet-",o=this._controlContainer=P("div",n+"control-container",this._container);function t(t,e){i[t+e]=P("div",n+t+" "+n+e,o)}t("top","left"),t("top","right"),t("bottom","left"),t("bottom","right")},_clearControlPos:function(){for(var t in this._controlCorners)T(this._controlCorners[t]);T(this._controlContainer),delete this._controlCorners,delete this._controlContainer}}),B.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(t,e,i,n){return i<n?-1:n<i?1:0}},initialize:function(t,e,i){for(var n in c(this,i),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1,t)this._addLayer(t[n],n);for(n in e)this._addLayer(e[n],n,!0)},onAdd:function(t){this._initLayout(),this._update(),(this._map=t).on("zoomend",this._checkDisabledLayers,this);for(var e=0;e<this._layers.length;e++)this._layers[e].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(t){return B.prototype.addTo.call(this,t),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var t=0;t<this._layers.length;t++)this._layers[t].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(t,e){return this._addLayer(t,e),this._map?this._update():this},addOverlay:function(t,e){return this._addLayer(t,e,!0),this._map?this._update():this},removeLayer:function(t){t.off("add remove",this._onLayerChange,this);t=this._getLayer(h(t));return t&&this._layers.splice(this._layers.indexOf(t),1),this._map?this._update():this},expand:function(){M(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var t=this._map.getSize().y-(this._container.offsetTop+50);return t<this._section.clientHeight?(M(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=t+"px"):z(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return z(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var t="leaflet-control-layers",e=this._container=P("div",t),i=this.options.collapsed,n=(e.setAttribute("aria-haspopup",!0),Ie(e),Be(e),this._section=P("section",t+"-list")),o=(i&&(this._map.on("click",this.collapse,this),S(e,{mouseenter:this._expandSafely,mouseleave:this.collapse},this)),this._layersLink=P("a",t+"-toggle",e));o.href="#",o.title="Layers",o.setAttribute("role","button"),S(o,{keydown:function(t){13===t.keyCode&&this._expandSafely()},click:function(t){O(t),this._expandSafely()}},this),i||this.expand(),this._baseLayersList=P("div",t+"-base",n),this._separator=P("div",t+"-separator",n),this._overlaysList=P("div",t+"-overlays",n),e.appendChild(n)},_getLayer:function(t){for(var e=0;e<this._layers.length;e++)if(this._layers[e]&&h(this._layers[e].layer)===t)return this._layers[e]},_addLayer:function(t,e,i){this._map&&t.on("add remove",this._onLayerChange,this),this._layers.push({layer:t,name:e,overlay:i}),this.options.sortLayers&&this._layers.sort(a(function(t,e){return this.options.sortFunction(t.layer,e.layer,t.name,e.name)},this)),this.options.autoZIndex&&t.setZIndex&&(this._lastZIndex++,t.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(this._container){me(this._baseLayersList),me(this._overlaysList),this._layerControlInputs=[];for(var t,e,i,n=0,o=0;o<this._layers.length;o++)i=this._layers[o],this._addItem(i),e=e||i.overlay,t=t||!i.overlay,n+=i.overlay?0:1;this.options.hideSingleBase&&(this._baseLayersList.style.display=(t=t&&1<n)?"":"none"),this._separator.style.display=e&&t?"":"none"}return this},_onLayerChange:function(t){this._handlingClick||this._update();var e=this._getLayer(h(t.target)),t=e.overlay?"add"===t.type?"overlayadd":"overlayremove":"add"===t.type?"baselayerchange":null;t&&this._map.fire(t,e)},_createRadioElement:function(t,e){t='<input type="radio" class="leaflet-control-layers-selector" name="'+t+'"'+(e?' checked="checked"':"")+"/>",e=document.createElement("div");return e.innerHTML=t,e.firstChild},_addItem:function(t){var e,i=document.createElement("label"),n=this._map.hasLayer(t.layer),n=(t.overlay?((e=document.createElement("input")).type="checkbox",e.className="leaflet-control-layers-selector",e.defaultChecked=n):e=this._createRadioElement("leaflet-base-layers_"+h(this),n),this._layerControlInputs.push(e),e.layerId=h(t.layer),S(e,"click",this._onInputClick,this),document.createElement("span")),o=(n.innerHTML=" "+t.name,document.createElement("span"));return i.appendChild(o),o.appendChild(e),o.appendChild(n),(t.overlay?this._overlaysList:this._baseLayersList).appendChild(i),this._checkDisabledLayers(),i},_onInputClick:function(){if(!this._preventClick){var t,e,i=this._layerControlInputs,n=[],o=[];this._handlingClick=!0;for(var s=i.length-1;0<=s;s--)t=i[s],e=this._getLayer(t.layerId).layer,t.checked?n.push(e):t.checked||o.push(e);for(s=0;s<o.length;s++)this._map.hasLayer(o[s])&&this._map.removeLayer(o[s]);for(s=0;s<n.length;s++)this._map.hasLayer(n[s])||this._map.addLayer(n[s]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var t,e,i=this._layerControlInputs,n=this._map.getZoom(),o=i.length-1;0<=o;o--)t=i[o],e=this._getLayer(t.layerId).layer,t.disabled=void 0!==e.options.minZoom&&n<e.options.minZoom||void 0!==e.options.maxZoom&&n>e.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var t=this._section,e=(this._preventClick=!0,S(t,"click",O),this.expand(),this);setTimeout(function(){k(t,"click",O),e._preventClick=!1})}})),qe=B.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(t){var e="leaflet-control-zoom",i=P("div",e+" leaflet-bar"),n=this.options;return this._zoomInButton=this._createButton(n.zoomInText,n.zoomInTitle,e+"-in",i,this._zoomIn),this._zoomOutButton=this._createButton(n.zoomOutText,n.zoomOutTitle,e+"-out",i,this._zoomOut),this._updateDisabled(),t.on("zoomend zoomlevelschange",this._updateDisabled,this),i},onRemove:function(t){t.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(t){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(t.shiftKey?3:1))},_zoomOut:function(t){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(t.shiftKey?3:1))},_createButton:function(t,e,i,n,o){i=P("a",i,n);return i.innerHTML=t,i.href="#",i.title=e,i.setAttribute("role","button"),i.setAttribute("aria-label",e),Ie(i),S(i,"click",Re),S(i,"click",o,this),S(i,"click",this._refocusOnMap,this),i},_updateDisabled:function(){var t=this._map,e="leaflet-disabled";z(this._zoomInButton,e),z(this._zoomOutButton,e),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),!this._disabled&&t._zoom!==t.getMinZoom()||(M(this._zoomOutButton,e),this._zoomOutButton.setAttribute("aria-disabled","true")),!this._disabled&&t._zoom!==t.getMaxZoom()||(M(this._zoomInButton,e),this._zoomInButton.setAttribute("aria-disabled","true"))}}),Ge=(A.mergeOptions({zoomControl:!0}),A.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new qe,this.addControl(this.zoomControl))}),B.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(t){var e="leaflet-control-scale",i=P("div",e),n=this.options;return this._addScales(n,e+"-line",i),t.on(n.updateWhenIdle?"moveend":"move",this._update,this),t.whenReady(this._update,this),i},onRemove:function(t){t.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(t,e,i){t.metric&&(this._mScale=P("div",e,i)),t.imperial&&(this._iScale=P("div",e,i))},_update:function(){var t=this._map,e=t.getSize().y/2,t=t.distance(t.containerPointToLatLng([0,e]),t.containerPointToLatLng([this.options.maxWidth,e]));this._updateScales(t)},_updateScales:function(t){this.options.metric&&t&&this._updateMetric(t),this.options.imperial&&t&&this._updateImperial(t)},_updateMetric:function(t){var e=this._getRoundNum(t);this._updateScale(this._mScale,e<1e3?e+" m":e/1e3+" km",e/t)},_updateImperial:function(t){var e,i,t=3.2808399*t;5280<t?(i=this._getRoundNum(e=t/5280),this._updateScale(this._iScale,i+" mi",i/e)):(i=this._getRoundNum(t),this._updateScale(this._iScale,i+" ft",i/t))},_updateScale:function(t,e,i){t.style.width=Math.round(this.options.maxWidth*i)+"px",t.innerHTML=e},_getRoundNum:function(t){var e=Math.pow(10,(Math.floor(t)+"").length-1),t=t/e;return e*(t=10<=t?10:5<=t?5:3<=t?3:2<=t?2:1)}})),Ke=B.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(b.inlineSvg?'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg> ':"")+"Leaflet</a>"},initialize:function(t){c(this,t),this._attributions={}},onAdd:function(t){for(var e in(t.attributionControl=this)._container=P("div","leaflet-control-attribution"),Ie(this._container),t._layers)t._layers[e].getAttribution&&this.addAttribution(t._layers[e].getAttribution());return this._update(),t.on("layeradd",this._addAttribution,this),this._container},onRemove:function(t){t.off("layeradd",this._addAttribution,this)},_addAttribution:function(t){t.layer.getAttribution&&(this.addAttribution(t.layer.getAttribution()),t.layer.once("remove",function(){this.removeAttribution(t.layer.getAttribution())},this))},setPrefix:function(t){return this.options.prefix=t,this._update(),this},addAttribution:function(t){return t&&(this._attributions[t]||(this._attributions[t]=0),this._attributions[t]++,this._update()),this},removeAttribution:function(t){return t&&this._attributions[t]&&(this._attributions[t]--,this._update()),this},_update:function(){if(this._map){var t,e=[];for(t in this._attributions)this._attributions[t]&&e.push(t);var i=[];this.options.prefix&&i.push(this.options.prefix),e.length&&i.push(e.join(", ")),this._container.innerHTML=i.join(' <span aria-hidden="true">|</span> ')}}}),n=(A.mergeOptions({attributionControl:!0}),A.addInitHook(function(){this.options.attributionControl&&(new Ke).addTo(this)}),B.Layers=Ve,B.Zoom=qe,B.Scale=Ge,B.Attribution=Ke,Ue.layers=function(t,e,i){return new Ve(t,e,i)},Ue.zoom=function(t){return new qe(t)},Ue.scale=function(t){return new Ge(t)},Ue.attribution=function(t){return new Ke(t)},et.extend({initialize:function(t){this._map=t},enable:function(){return this._enabled||(this._enabled=!0,this.addHooks()),this},disable:function(){return this._enabled&&(this._enabled=!1,this.removeHooks()),this},enabled:function(){return!!this._enabled}})),ft=(n.addTo=function(t,e){return t.addHandler(e,this),this},{Events:e}),Ye=b.touch?"touchstart mousedown":"mousedown",Xe=it.extend({options:{clickTolerance:3},initialize:function(t,e,i,n){c(this,n),this._element=t,this._dragStartTarget=e||t,this._preventOutline=i},enable:function(){this._enabled||(S(this._dragStartTarget,Ye,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Xe._dragging===this&&this.finishDrag(!0),k(this._dragStartTarget,Ye,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(t){var e,i;this._enabled&&(this._moved=!1,ve(this._element,"leaflet-zoom-anim")||(t.touches&&1!==t.touches.length?Xe._dragging===this&&this.finishDrag():Xe._dragging||t.shiftKey||1!==t.which&&1!==t.button&&!t.touches||((Xe._dragging=this)._preventOutline&&Me(this._element),Le(),re(),this._moving||(this.fire("down"),i=t.touches?t.touches[0]:t,e=Ce(this._element),this._startPoint=new p(i.clientX,i.clientY),this._startPos=Pe(this._element),this._parentScale=Ze(e),i="mousedown"===t.type,S(document,i?"mousemove":"touchmove",this._onMove,this),S(document,i?"mouseup":"touchend touchcancel",this._onUp,this)))))},_onMove:function(t){var e;this._enabled&&(t.touches&&1<t.touches.length?this._moved=!0:!(e=new p((e=t.touches&&1===t.touches.length?t.touches[0]:t).clientX,e.clientY)._subtract(this._startPoint)).x&&!e.y||Math.abs(e.x)+Math.abs(e.y)<this.options.clickTolerance||(e.x/=this._parentScale.x,e.y/=this._parentScale.y,O(t),this._moved||(this.fire("dragstart"),this._moved=!0,M(document.body,"leaflet-dragging"),this._lastTarget=t.target||t.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),M(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(e),this._moving=!0,this._lastEvent=t,this._updatePosition()))},_updatePosition:function(){var t={originalEvent:this._lastEvent};this.fire("predrag",t),Z(this._element,this._newPos),this.fire("drag",t)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(t){z(document.body,"leaflet-dragging"),this._lastTarget&&(z(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),k(document,"mousemove touchmove",this._onMove,this),k(document,"mouseup touchend touchcancel",this._onUp,this),Te(),ae();var e=this._moved&&this._moving;this._moving=!1,Xe._dragging=!1,e&&this.fire("dragend",{noInertia:t,distance:this._newPos.distanceTo(this._startPos)})}});function Je(t,e,i){for(var n,o,s,r,a,h,l,u=[1,4,2,8],c=0,d=t.length;c<d;c++)t[c]._code=si(t[c],e);for(s=0;s<4;s++){for(h=u[s],n=[],c=0,o=(d=t.length)-1;c<d;o=c++)r=t[c],a=t[o],r._code&h?a._code&h||((l=oi(a,r,h,e,i))._code=si(l,e),n.push(l)):(a._code&h&&((l=oi(a,r,h,e,i))._code=si(l,e),n.push(l)),n.push(r));t=n}return t}function $e(t,e){var i,n,o,s,r,a,h;if(!t||0===t.length)throw new Error("latlngs not passed");I(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);for(var l=w([0,0]),u=g(t),c=(u.getNorthWest().distanceTo(u.getSouthWest())*u.getNorthEast().distanceTo(u.getNorthWest())<1700&&(l=Qe(t)),t.length),d=[],_=0;_<c;_++){var p=w(t[_]);d.push(e.project(w([p.lat-l.lat,p.lng-l.lng])))}for(_=r=a=h=0,i=c-1;_<c;i=_++)n=d[_],o=d[i],s=n.y*o.x-o.y*n.x,a+=(n.x+o.x)*s,h+=(n.y+o.y)*s,r+=3*s;u=0===r?d[0]:[a/r,h/r],u=e.unproject(m(u));return w([u.lat+l.lat,u.lng+l.lng])}function Qe(t){for(var e=0,i=0,n=0,o=0;o<t.length;o++){var s=w(t[o]);e+=s.lat,i+=s.lng,n++}return w([e/n,i/n])}var ti,gt={__proto__:null,clipPolygon:Je,polygonCenter:$e,centroid:Qe};function ei(t,e){if(e&&t.length){var i=t=function(t,e){for(var i=[t[0]],n=1,o=0,s=t.length;n<s;n++)(function(t,e){var i=e.x-t.x,e=e.y-t.y;return i*i+e*e})(t[n],t[o])>e&&(i.push(t[n]),o=n);o<s-1&&i.push(t[s-1]);return i}(t,e=e*e),n=i.length,o=new(typeof Uint8Array!=void 0+""?Uint8Array:Array)(n);o[0]=o[n-1]=1,function t(e,i,n,o,s){var r,a,h,l=0;for(a=o+1;a<=s-1;a++)h=ri(e[a],e[o],e[s],!0),l<h&&(r=a,l=h);n<l&&(i[r]=1,t(e,i,n,o,r),t(e,i,n,r,s))}(i,o,e,0,n-1);var s,r=[];for(s=0;s<n;s++)o[s]&&r.push(i[s]);return r}return t.slice()}function ii(t,e,i){return Math.sqrt(ri(t,e,i,!0))}function ni(t,e,i,n,o){var s,r,a,h=n?ti:si(t,i),l=si(e,i);for(ti=l;;){if(!(h|l))return[t,e];if(h&l)return!1;a=si(r=oi(t,e,s=h||l,i,o),i),s===h?(t=r,h=a):(e=r,l=a)}}function oi(t,e,i,n,o){var s,r,a=e.x-t.x,e=e.y-t.y,h=n.min,n=n.max;return 8&i?(s=t.x+a*(n.y-t.y)/e,r=n.y):4&i?(s=t.x+a*(h.y-t.y)/e,r=h.y):2&i?(s=n.x,r=t.y+e*(n.x-t.x)/a):1&i&&(s=h.x,r=t.y+e*(h.x-t.x)/a),new p(s,r,o)}function si(t,e){var i=0;return t.x<e.min.x?i|=1:t.x>e.max.x&&(i|=2),t.y<e.min.y?i|=4:t.y>e.max.y&&(i|=8),i}function ri(t,e,i,n){var o=e.x,e=e.y,s=i.x-o,r=i.y-e,a=s*s+r*r;return 0<a&&(1<(a=((t.x-o)*s+(t.y-e)*r)/a)?(o=i.x,e=i.y):0<a&&(o+=s*a,e+=r*a)),s=t.x-o,r=t.y-e,n?s*s+r*r:new p(o,e)}function I(t){return!d(t[0])||"object"!=typeof t[0][0]&&void 0!==t[0][0]}function ai(t){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),I(t)}function hi(t,e){var i,n,o,s,r,a;if(!t||0===t.length)throw new Error("latlngs not passed");I(t)||(console.warn("latlngs are not flat! Only the first ring will be used"),t=t[0]);for(var h=w([0,0]),l=g(t),u=(l.getNorthWest().distanceTo(l.getSouthWest())*l.getNorthEast().distanceTo(l.getNorthWest())<1700&&(h=Qe(t)),t.length),c=[],d=0;d<u;d++){var _=w(t[d]);c.push(e.project(w([_.lat-h.lat,_.lng-h.lng])))}for(i=d=0;d<u-1;d++)i+=c[d].distanceTo(c[d+1])/2;if(0===i)a=c[0];else for(n=d=0;d<u-1;d++)if(o=c[d],s=c[d+1],i<(n+=r=o.distanceTo(s))){a=[s.x-(r=(n-i)/r)*(s.x-o.x),s.y-r*(s.y-o.y)];break}l=e.unproject(m(a));return w([l.lat+h.lat,l.lng+h.lng])}var vt={__proto__:null,simplify:ei,pointToSegmentDistance:ii,closestPointOnSegment:function(t,e,i){return ri(t,e,i)},clipSegment:ni,_getEdgeIntersection:oi,_getBitCode:si,_sqClosestPointOnSegment:ri,isFlat:I,_flat:ai,polylineCenter:hi},yt={project:function(t){return new p(t.lng,t.lat)},unproject:function(t){return new v(t.y,t.x)},bounds:new f([-180,-90],[180,90])},xt={R:6378137,R_MINOR:6356752.314245179,bounds:new f([-20037508.34279,-15496570.73972],[20037508.34279,18764656.23138]),project:function(t){var e=Math.PI/180,i=this.R,n=t.lat*e,o=this.R_MINOR/i,o=Math.sqrt(1-o*o),s=o*Math.sin(n),s=Math.tan(Math.PI/4-n/2)/Math.pow((1-s)/(1+s),o/2),n=-i*Math.log(Math.max(s,1e-10));return new p(t.lng*e*i,n)},unproject:function(t){for(var e,i=180/Math.PI,n=this.R,o=this.R_MINOR/n,s=Math.sqrt(1-o*o),r=Math.exp(-t.y/n),a=Math.PI/2-2*Math.atan(r),h=0,l=.1;h<15&&1e-7<Math.abs(l);h++)e=s*Math.sin(a),e=Math.pow((1-e)/(1+e),s/2),a+=l=Math.PI/2-2*Math.atan(r*e)-a;return new v(a*i,t.x*i/n)}},wt={__proto__:null,LonLat:yt,Mercator:xt,SphericalMercator:rt},Pt=l({},st,{code:"EPSG:3395",projection:xt,transformation:ht(bt=.5/(Math.PI*xt.R),.5,-bt,.5)}),li=l({},st,{code:"EPSG:4326",projection:yt,transformation:ht(1/180,1,-1/180,.5)}),Lt=l({},ot,{projection:yt,transformation:ht(1,0,-1,0),scale:function(t){return Math.pow(2,t)},zoom:function(t){return Math.log(t)/Math.LN2},distance:function(t,e){var i=e.lng-t.lng,e=e.lat-t.lat;return Math.sqrt(i*i+e*e)},infinite:!0}),o=(ot.Earth=st,ot.EPSG3395=Pt,ot.EPSG3857=lt,ot.EPSG900913=ut,ot.EPSG4326=li,ot.Simple=Lt,it.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(t){return t.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(t){return t&&t.removeLayer(this),this},getPane:function(t){return this._map.getPane(t?this.options[t]||t:this.options.pane)},addInteractiveTarget:function(t){return this._map._targets[h(t)]=this},removeInteractiveTarget:function(t){return delete this._map._targets[h(t)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(t){var e,i=t.target;i.hasLayer(this)&&(this._map=i,this._zoomAnimated=i._zoomAnimated,this.getEvents&&(e=this.getEvents(),i.on(e,this),this.once("remove",function(){i.off(e,this)},this)),this.onAdd(i),this.fire("add"),i.fire("layeradd",{layer:this}))}})),ui=(A.include({addLayer:function(t){var e;if(t._layerAdd)return e=h(t),this._layers[e]||((this._layers[e]=t)._mapToAdd=this,t.beforeAdd&&t.beforeAdd(this),this.whenReady(t._layerAdd,t)),this;throw new Error("The provided object is not a Layer.")},removeLayer:function(t){var e=h(t);return this._layers[e]&&(this._loaded&&t.onRemove(this),delete this._layers[e],this._loaded&&(this.fire("layerremove",{layer:t}),t.fire("remove")),t._map=t._mapToAdd=null),this},hasLayer:function(t){return h(t)in this._layers},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},_addLayers:function(t){for(var e=0,i=(t=t?d(t)?t:[t]:[]).length;e<i;e++)this.addLayer(t[e])},_addZoomLimit:function(t){isNaN(t.options.maxZoom)&&isNaN(t.options.minZoom)||(this._zoomBoundLayers[h(t)]=t,this._updateZoomLevels())},_removeZoomLimit:function(t){t=h(t);this._zoomBoundLayers[t]&&(delete this._zoomBoundLayers[t],this._updateZoomLevels())},_updateZoomLevels:function(){var t,e=1/0,i=-1/0,n=this._getZoomSpan();for(t in this._zoomBoundLayers)var o=this._zoomBoundLayers[t].options,e=void 0===o.minZoom?e:Math.min(e,o.minZoom),i=void 0===o.maxZoom?i:Math.max(i,o.maxZoom);this._layersMaxZoom=i===-1/0?void 0:i,this._layersMinZoom=e===1/0?void 0:e,n!==this._getZoomSpan()&&this.fire("zoomlevelschange"),void 0===this.options.maxZoom&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),void 0===this.options.minZoom&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}}),o.extend({initialize:function(t,e){var i,n;if(c(this,e),this._layers={},t)for(i=0,n=t.length;i<n;i++)this.addLayer(t[i])},addLayer:function(t){var e=this.getLayerId(t);return this._layers[e]=t,this._map&&this._map.addLayer(t),this},removeLayer:function(t){t=t in this._layers?t:this.getLayerId(t);return this._map&&this._layers[t]&&this._map.removeLayer(this._layers[t]),delete this._layers[t],this},hasLayer:function(t){return("number"==typeof t?t:this.getLayerId(t))in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(t){var e,i,n=Array.prototype.slice.call(arguments,1);for(e in this._layers)(i=this._layers[e])[t]&&i[t].apply(i,n);return this},onAdd:function(t){this.eachLayer(t.addLayer,t)},onRemove:function(t){this.eachLayer(t.removeLayer,t)},eachLayer:function(t,e){for(var i in this._layers)t.call(e,this._layers[i]);return this},getLayer:function(t){return this._layers[t]},getLayers:function(){var t=[];return this.eachLayer(t.push,t),t},setZIndex:function(t){return this.invoke("setZIndex",t)},getLayerId:h})),ci=ui.extend({addLayer:function(t){return this.hasLayer(t)?this:(t.addEventParent(this),ui.prototype.addLayer.call(this,t),this.fire("layeradd",{layer:t}))},removeLayer:function(t){return this.hasLayer(t)?((t=t in this._layers?this._layers[t]:t).removeEventParent(this),ui.prototype.removeLayer.call(this,t),this.fire("layerremove",{layer:t})):this},setStyle:function(t){return this.invoke("setStyle",t)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var t,e=new s;for(t in this._layers){var i=this._layers[t];e.extend(i.getBounds?i.getBounds():i.getLatLng())}return e}}),di=et.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(t){c(this,t)},createIcon:function(t){return this._createIcon("icon",t)},createShadow:function(t){return this._createIcon("shadow",t)},_createIcon:function(t,e){var i=this._getIconUrl(t);if(i)return i=this._createImg(i,e&&"IMG"===e.tagName?e:null),this._setIconStyles(i,t),!this.options.crossOrigin&&""!==this.options.crossOrigin||(i.crossOrigin=!0===this.options.crossOrigin?"":this.options.crossOrigin),i;if("icon"===t)throw new Error("iconUrl not set in Icon options (see the docs).");return null},_setIconStyles:function(t,e){var i=this.options,n=i[e+"Size"],n=m(n="number"==typeof n?[n,n]:n),o=m("shadow"===e&&i.shadowAnchor||i.iconAnchor||n&&n.divideBy(2,!0));t.className="leaflet-marker-"+e+" "+(i.className||""),o&&(t.style.marginLeft=-o.x+"px",t.style.marginTop=-o.y+"px"),n&&(t.style.width=n.x+"px",t.style.height=n.y+"px")},_createImg:function(t,e){return(e=e||document.createElement("img")).src=t,e},_getIconUrl:function(t){return b.retina&&this.options[t+"RetinaUrl"]||this.options[t+"Url"]}});var _i=di.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(t){return"string"!=typeof _i.imagePath&&(_i.imagePath=this._detectIconPath()),(this.options.imagePath||_i.imagePath)+di.prototype._getIconUrl.call(this,t)},_stripUrl:function(t){function e(t,e,i){return(e=e.exec(t))&&e[i]}return(t=e(t,/^url\((['"])?(.+)\1\)$/,2))&&e(t,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var t=P("div","leaflet-default-icon-path",document.body),e=pe(t,"background-image")||pe(t,"backgroundImage");return document.body.removeChild(t),(e=this._stripUrl(e))?e:(t=document.querySelector('link[href$="leaflet.css"]'))?t.href.substring(0,t.href.length-"leaflet.css".length-1):""}}),pi=n.extend({initialize:function(t){this._marker=t},addHooks:function(){var t=this._marker._icon;this._draggable||(this._draggable=new Xe(t,t,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),M(t,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&z(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(t){var e=this._marker,i=e._map,n=this._marker.options.autoPanSpeed,o=this._marker.options.autoPanPadding,s=Pe(e._icon),r=i.getPixelBounds(),a=i.getPixelOrigin(),a=_(r.min._subtract(a).add(o),r.max._subtract(a).subtract(o));a.contains(s)||(o=m((Math.max(a.max.x,s.x)-a.max.x)/(r.max.x-a.max.x)-(Math.min(a.min.x,s.x)-a.min.x)/(r.min.x-a.min.x),(Math.max(a.max.y,s.y)-a.max.y)/(r.max.y-a.max.y)-(Math.min(a.min.y,s.y)-a.min.y)/(r.min.y-a.min.y)).multiplyBy(n),i.panBy(o,{animate:!1}),this._draggable._newPos._add(o),this._draggable._startPos._add(o),Z(e._icon,this._draggable._newPos),this._onDrag(t),this._panRequest=x(this._adjustPan.bind(this,t)))},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(t){this._marker.options.autoPan&&(r(this._panRequest),this._panRequest=x(this._adjustPan.bind(this,t)))},_onDrag:function(t){var e=this._marker,i=e._shadow,n=Pe(e._icon),o=e._map.layerPointToLatLng(n);i&&Z(i,n),e._latlng=o,t.latlng=o,t.oldLatLng=this._oldLatLng,e.fire("move",t).fire("drag",t)},_onDragEnd:function(t){r(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",t)}}),mi=o.extend({options:{icon:new _i,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(t,e){c(this,e),this._latlng=w(t)},onAdd:function(t){this._zoomAnimated=this._zoomAnimated&&t.options.markerZoomAnimation,this._zoomAnimated&&t.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(t){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&t.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(t){var e=this._latlng;return this._latlng=w(t),this.update(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},setZIndexOffset:function(t){return this.options.zIndexOffset=t,this.update()},getIcon:function(){return this.options.icon},setIcon:function(t){return this.options.icon=t,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){var t;return this._icon&&this._map&&(t=this._map.latLngToLayerPoint(this._latlng).round(),this._setPos(t)),this},_initIcon:function(){var t=this.options,e="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),i=t.icon.createIcon(this._icon),n=!1,i=(i!==this._icon&&(this._icon&&this._removeIcon(),n=!0,t.title&&(i.title=t.title),"IMG"===i.tagName&&(i.alt=t.alt||"")),M(i,e),t.keyboard&&(i.tabIndex="0",i.setAttribute("role","button")),this._icon=i,t.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&S(i,"focus",this._panOnFocus,this),t.icon.createShadow(this._shadow)),o=!1;i!==this._shadow&&(this._removeShadow(),o=!0),i&&(M(i,e),i.alt=""),this._shadow=i,t.opacity<1&&this._updateOpacity(),n&&this.getPane().appendChild(this._icon),this._initInteraction(),i&&o&&this.getPane(t.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&k(this._icon,"focus",this._panOnFocus,this),T(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&T(this._shadow),this._shadow=null},_setPos:function(t){this._icon&&Z(this._icon,t),this._shadow&&Z(this._shadow,t),this._zIndex=t.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(t){this._icon&&(this._icon.style.zIndex=this._zIndex+t)},_animateZoom:function(t){t=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center).round();this._setPos(t)},_initInteraction:function(){var t;this.options.interactive&&(M(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),pi&&(t=this.options.draggable,this.dragging&&(t=this.dragging.enabled(),this.dragging.disable()),this.dragging=new pi(this),t&&this.dragging.enable()))},setOpacity:function(t){return this.options.opacity=t,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var t=this.options.opacity;this._icon&&C(this._icon,t),this._shadow&&C(this._shadow,t)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var t,e,i=this._map;i&&(t=(e=this.options.icon.options).iconSize?m(e.iconSize):m(0,0),e=e.iconAnchor?m(e.iconAnchor):m(0,0),i.panInside(this._latlng,{paddingTopLeft:e,paddingBottomRight:t.subtract(e)}))},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});var fi=o.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(t){this._renderer=t.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(t){return c(this,t),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&t&&Object.prototype.hasOwnProperty.call(t,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),gi=fi.extend({options:{fill:!0,radius:10},initialize:function(t,e){c(this,e),this._latlng=w(t),this._radius=this.options.radius},setLatLng:function(t){var e=this._latlng;return this._latlng=w(t),this.redraw(),this.fire("move",{oldLatLng:e,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(t){return this.options.radius=this._radius=t,this.redraw()},getRadius:function(){return this._radius},setStyle:function(t){var e=t&&t.radius||this._radius;return fi.prototype.setStyle.call(this,t),this.setRadius(e),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var t=this._radius,e=this._radiusY||t,i=this._clickTolerance(),t=[t+i,e+i];this._pxBounds=new f(this._point.subtract(t),this._point.add(t))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(t){return t.distanceTo(this._point)<=this._radius+this._clickTolerance()}});var vi=gi.extend({initialize:function(t,e,i){if(c(this,e="number"==typeof e?l({},i,{radius:e}):e),this._latlng=w(t),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(t){return this._mRadius=t,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var t=[this._radius,this._radiusY||this._radius];return new s(this._map.layerPointToLatLng(this._point.subtract(t)),this._map.layerPointToLatLng(this._point.add(t)))},setStyle:fi.prototype.setStyle,_project:function(){var t,e,i,n,o,s=this._latlng.lng,r=this._latlng.lat,a=this._map,h=a.options.crs;h.distance===st.distance?(n=Math.PI/180,o=this._mRadius/st.R/n,t=a.project([r+o,s]),e=a.project([r-o,s]),e=t.add(e).divideBy(2),i=a.unproject(e).lat,n=Math.acos((Math.cos(o*n)-Math.sin(r*n)*Math.sin(i*n))/(Math.cos(r*n)*Math.cos(i*n)))/n,!isNaN(n)&&0!==n||(n=o/Math.cos(Math.PI/180*r)),this._point=e.subtract(a.getPixelOrigin()),this._radius=isNaN(n)?0:e.x-a.project([i,s-n]).x,this._radiusY=e.y-t.y):(o=h.unproject(h.project(this._latlng).subtract([this._mRadius,0])),this._point=a.latLngToLayerPoint(this._latlng),this._radius=this._point.x-a.latLngToLayerPoint(o).x),this._updateBounds()}});var yi=fi.extend({options:{smoothFactor:1,noClip:!1},initialize:function(t,e){c(this,e),this._setLatLngs(t)},getLatLngs:function(){return this._latlngs},setLatLngs:function(t){return this._setLatLngs(t),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(t){for(var e=1/0,i=null,n=ri,o=0,s=this._parts.length;o<s;o++)for(var r=this._parts[o],a=1,h=r.length;a<h;a++){var l,u,c=n(t,l=r[a-1],u=r[a],!0);c<e&&(e=c,i=n(t,l,u))}return i&&(i.distance=Math.sqrt(e)),i},getCenter:function(){if(this._map)return hi(this._defaultShape(),this._map.options.crs);throw new Error("Must add layer to map before using getCenter()")},getBounds:function(){return this._bounds},addLatLng:function(t,e){return e=e||this._defaultShape(),t=w(t),e.push(t),this._bounds.extend(t),this.redraw()},_setLatLngs:function(t){this._bounds=new s,this._latlngs=this._convertLatLngs(t)},_defaultShape:function(){return I(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(t){for(var e=[],i=I(t),n=0,o=t.length;n<o;n++)i?(e[n]=w(t[n]),this._bounds.extend(e[n])):e[n]=this._convertLatLngs(t[n]);return e},_project:function(){var t=new f;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,t),this._bounds.isValid()&&t.isValid()&&(this._rawPxBounds=t,this._updateBounds())},_updateBounds:function(){var t=this._clickTolerance(),t=new p(t,t);this._rawPxBounds&&(this._pxBounds=new f([this._rawPxBounds.min.subtract(t),this._rawPxBounds.max.add(t)]))},_projectLatlngs:function(t,e,i){var n,o,s=t[0]instanceof v,r=t.length;if(s){for(o=[],n=0;n<r;n++)o[n]=this._map.latLngToLayerPoint(t[n]),i.extend(o[n]);e.push(o)}else for(n=0;n<r;n++)this._projectLatlngs(t[n],e,i)},_clipPoints:function(){var t=this._renderer._bounds;if(this._parts=[],this._pxBounds&&this._pxBounds.intersects(t))if(this.options.noClip)this._parts=this._rings;else for(var e,i,n,o,s=this._parts,r=0,a=0,h=this._rings.length;r<h;r++)for(e=0,i=(o=this._rings[r]).length;e<i-1;e++)(n=ni(o[e],o[e+1],t,e,!0))&&(s[a]=s[a]||[],s[a].push(n[0]),n[1]===o[e+1]&&e!==i-2||(s[a].push(n[1]),a++))},_simplifyPoints:function(){for(var t=this._parts,e=this.options.smoothFactor,i=0,n=t.length;i<n;i++)t[i]=ei(t[i],e)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(t,e){var i,n,o,s,r,a,h=this._clickTolerance();if(this._pxBounds&&this._pxBounds.contains(t))for(i=0,s=this._parts.length;i<s;i++)for(n=0,o=(r=(a=this._parts[i]).length)-1;n<r;o=n++)if((e||0!==n)&&ii(t,a[o],a[n])<=h)return!0;return!1}});yi._flat=ai;var xi=yi.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(this._map)return $e(this._defaultShape(),this._map.options.crs);throw new Error("Must add layer to map before using getCenter()")},_convertLatLngs:function(t){var t=yi.prototype._convertLatLngs.call(this,t),e=t.length;return 2<=e&&t[0]instanceof v&&t[0].equals(t[e-1])&&t.pop(),t},_setLatLngs:function(t){yi.prototype._setLatLngs.call(this,t),I(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return(I(this._latlngs[0])?this._latlngs:this._latlngs[0])[0]},_clipPoints:function(){var t=this._renderer._bounds,e=this.options.weight,e=new p(e,e),t=new f(t.min.subtract(e),t.max.add(e));if(this._parts=[],this._pxBounds&&this._pxBounds.intersects(t))if(this.options.noClip)this._parts=this._rings;else for(var i,n=0,o=this._rings.length;n<o;n++)(i=Je(this._rings[n],t,!0)).length&&this._parts.push(i)},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(t){var e,i,n,o,s,r,a,h,l=!1;if(!this._pxBounds||!this._pxBounds.contains(t))return!1;for(o=0,a=this._parts.length;o<a;o++)for(s=0,r=(h=(e=this._parts[o]).length)-1;s<h;r=s++)i=e[s],n=e[r],i.y>t.y!=n.y>t.y&&t.x<(n.x-i.x)*(t.y-i.y)/(n.y-i.y)+i.x&&(l=!l);return l||yi.prototype._containsPoint.call(this,t,!0)}});var wi=ci.extend({initialize:function(t,e){c(this,e),this._layers={},t&&this.addData(t)},addData:function(t){var e,i,n,o=d(t)?t:t.features;if(o){for(e=0,i=o.length;e<i;e++)((n=o[e]).geometries||n.geometry||n.features||n.coordinates)&&this.addData(n);return this}var s,r=this.options;return(!r.filter||r.filter(t))&&(s=bi(t,r))?(s.feature=Zi(t),s.defaultOptions=s.options,this.resetStyle(s),r.onEachFeature&&r.onEachFeature(t,s),this.addLayer(s)):this},resetStyle:function(t){return void 0===t?this.eachLayer(this.resetStyle,this):(t.options=l({},t.defaultOptions),this._setLayerStyle(t,this.options.style),this)},setStyle:function(e){return this.eachLayer(function(t){this._setLayerStyle(t,e)},this)},_setLayerStyle:function(t,e){t.setStyle&&("function"==typeof e&&(e=e(t.feature)),t.setStyle(e))}});function bi(t,e){var i,n,o,s,r="Feature"===t.type?t.geometry:t,a=r?r.coordinates:null,h=[],l=e&&e.pointToLayer,u=e&&e.coordsToLatLng||Li;if(!a&&!r)return null;switch(r.type){case"Point":return Pi(l,t,i=u(a),e);case"MultiPoint":for(o=0,s=a.length;o<s;o++)i=u(a[o]),h.push(Pi(l,t,i,e));return new ci(h);case"LineString":case"MultiLineString":return n=Ti(a,"LineString"===r.type?0:1,u),new yi(n,e);case"Polygon":case"MultiPolygon":return n=Ti(a,"Polygon"===r.type?1:2,u),new xi(n,e);case"GeometryCollection":for(o=0,s=r.geometries.length;o<s;o++){var c=bi({geometry:r.geometries[o],type:"Feature",properties:t.properties},e);c&&h.push(c)}return new ci(h);case"FeatureCollection":for(o=0,s=r.features.length;o<s;o++){var d=bi(r.features[o],e);d&&h.push(d)}return new ci(h);default:throw new Error("Invalid GeoJSON object.")}}function Pi(t,e,i,n){return t?t(e,i):new mi(i,n&&n.markersInheritOptions&&n)}function Li(t){return new v(t[1],t[0],t[2])}function Ti(t,e,i){for(var n,o=[],s=0,r=t.length;s<r;s++)n=e?Ti(t[s],e-1,i):(i||Li)(t[s]),o.push(n);return o}function Mi(t,e){return void 0!==(t=w(t)).alt?[i(t.lng,e),i(t.lat,e),i(t.alt,e)]:[i(t.lng,e),i(t.lat,e)]}function zi(t,e,i,n){for(var o=[],s=0,r=t.length;s<r;s++)o.push(e?zi(t[s],I(t[s])?0:e-1,i,n):Mi(t[s],n));return!e&&i&&0<o.length&&o.push(o[0].slice()),o}function Ci(t,e){return t.feature?l({},t.feature,{geometry:e}):Zi(e)}function Zi(t){return"Feature"===t.type||"FeatureCollection"===t.type?t:{type:"Feature",properties:{},geometry:t}}Tt={toGeoJSON:function(t){return Ci(this,{type:"Point",coordinates:Mi(this.getLatLng(),t)})}};function Si(t,e){return new wi(t,e)}mi.include(Tt),vi.include(Tt),gi.include(Tt),yi.include({toGeoJSON:function(t){var e=!I(this._latlngs);return Ci(this,{type:(e?"Multi":"")+"LineString",coordinates:zi(this._latlngs,e?1:0,!1,t)})}}),xi.include({toGeoJSON:function(t){var e=!I(this._latlngs),i=e&&!I(this._latlngs[0]),t=zi(this._latlngs,i?2:e?1:0,!0,t);return Ci(this,{type:(i?"Multi":"")+"Polygon",coordinates:t=e?t:[t]})}}),ui.include({toMultiPoint:function(e){var i=[];return this.eachLayer(function(t){i.push(t.toGeoJSON(e).geometry.coordinates)}),Ci(this,{type:"MultiPoint",coordinates:i})},toGeoJSON:function(e){var i,n,t=this.feature&&this.feature.geometry&&this.feature.geometry.type;return"MultiPoint"===t?this.toMultiPoint(e):(i="GeometryCollection"===t,n=[],this.eachLayer(function(t){t.toGeoJSON&&(t=t.toGeoJSON(e),i?n.push(t.geometry):"FeatureCollection"===(t=Zi(t)).type?n.push.apply(n,t.features):n.push(t))}),i?Ci(this,{geometries:n,type:"GeometryCollection"}):{type:"FeatureCollection",features:n})}});var Mt=Si,Ei=o.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(t,e,i){this._url=t,this._bounds=g(e),c(this,i)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(M(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){T(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(t){return this.options.opacity=t,this._image&&this._updateOpacity(),this},setStyle:function(t){return t.opacity&&this.setOpacity(t.opacity),this},bringToFront:function(){return this._map&&fe(this._image),this},bringToBack:function(){return this._map&&ge(this._image),this},setUrl:function(t){return this._url=t,this._image&&(this._image.src=t),this},setBounds:function(t){return this._bounds=g(t),this._map&&this._reset(),this},getEvents:function(){var t={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var t="IMG"===this._url.tagName,e=this._image=t?this._url:P("img");M(e,"leaflet-image-layer"),this._zoomAnimated&&M(e,"leaflet-zoom-animated"),this.options.className&&M(e,this.options.className),e.onselectstart=u,e.onmousemove=u,e.onload=a(this.fire,this,"load"),e.onerror=a(this._overlayOnError,this,"error"),!this.options.crossOrigin&&""!==this.options.crossOrigin||(e.crossOrigin=!0===this.options.crossOrigin?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),t?this._url=e.src:(e.src=this._url,e.alt=this.options.alt)},_animateZoom:function(t){var e=this._map.getZoomScale(t.zoom),t=this._map._latLngBoundsToNewLayerBounds(this._bounds,t.zoom,t.center).min;be(this._image,t,e)},_reset:function(){var t=this._image,e=new f(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),i=e.getSize();Z(t,e.min),t.style.width=i.x+"px",t.style.height=i.y+"px"},_updateOpacity:function(){C(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&void 0!==this.options.zIndex&&null!==this.options.zIndex&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var t=this.options.errorOverlayUrl;t&&this._url!==t&&(this._url=t,this._image.src=t)},getCenter:function(){return this._bounds.getCenter()}}),ki=Ei.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var t="VIDEO"===this._url.tagName,e=this._image=t?this._url:P("video");if(M(e,"leaflet-image-layer"),this._zoomAnimated&&M(e,"leaflet-zoom-animated"),this.options.className&&M(e,this.options.className),e.onselectstart=u,e.onmousemove=u,e.onloadeddata=a(this.fire,this,"load"),t){for(var i=e.getElementsByTagName("source"),n=[],o=0;o<i.length;o++)n.push(i[o].src);this._url=0<i.length?n:[e.src]}else{d(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(e.style,"objectFit")&&(e.style.objectFit="fill"),e.autoplay=!!this.options.autoplay,e.loop=!!this.options.loop,e.muted=!!this.options.muted,e.playsInline=!!this.options.playsInline;for(var s=0;s<this._url.length;s++){var r=P("source");r.src=this._url[s],e.appendChild(r)}}}});var Oi=Ei.extend({_initImage:function(){var t=this._image=this._url;M(t,"leaflet-image-layer"),this._zoomAnimated&&M(t,"leaflet-zoom-animated"),this.options.className&&M(t,this.options.className),t.onselectstart=u,t.onmousemove=u}});var Ai=o.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(t,e){t&&(t instanceof v||d(t))?(this._latlng=w(t),c(this,e)):(c(this,t),this._source=e),this.options.content&&(this._content=this.options.content)},openOn:function(t){return(t=arguments.length?t:this._source._map).hasLayer(this)||t.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(t){return this._map?this.close():(arguments.length?this._source=t:t=this._source,this._prepareOpen(),this.openOn(t._map)),this},onAdd:function(t){this._zoomAnimated=t._zoomAnimated,this._container||this._initLayout(),t._fadeAnimated&&C(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),t._fadeAnimated&&C(this._container,1),this.bringToFront(),this.options.interactive&&(M(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(t){t._fadeAnimated?(C(this._container,0),this._removeTimeout=setTimeout(a(T,void 0,this._container),200)):T(this._container),this.options.interactive&&(z(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(t){return this._latlng=w(t),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(t){return this._content=t,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var t={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&fe(this._container),this},bringToBack:function(){return this._map&&ge(this._container),this},_prepareOpen:function(t){if(!(i=this._source)._map)return!1;if(i instanceof ci){var e,i=null,n=this._source._layers;for(e in n)if(n[e]._map){i=n[e];break}if(!i)return!1;this._source=i}if(!t)if(i.getCenter)t=i.getCenter();else if(i.getLatLng)t=i.getLatLng();else{if(!i.getBounds)throw new Error("Unable to get source layer LatLng.");t=i.getBounds().getCenter()}return this.setLatLng(t),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var t=this._contentNode,e="function"==typeof this._content?this._content(this._source||this):this._content;if("string"==typeof e)t.innerHTML=e;else{for(;t.hasChildNodes();)t.removeChild(t.firstChild);t.appendChild(e)}this.fire("contentupdate")}},_updatePosition:function(){var t,e,i;this._map&&(e=this._map.latLngToLayerPoint(this._latlng),t=m(this.options.offset),i=this._getAnchor(),this._zoomAnimated?Z(this._container,e.add(i)):t=t.add(e).add(i),e=this._containerBottom=-t.y,i=this._containerLeft=-Math.round(this._containerWidth/2)+t.x,this._container.style.bottom=e+"px",this._container.style.left=i+"px")},_getAnchor:function(){return[0,0]}}),Bi=(A.include({_initOverlay:function(t,e,i,n){var o=e;return o instanceof t||(o=new t(n).setContent(e)),i&&o.setLatLng(i),o}}),o.include({_initOverlay:function(t,e,i,n){var o=i;return o instanceof t?(c(o,n),o._source=this):(o=e&&!n?e:new t(n,this)).setContent(i),o}}),Ai.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(t){return!(t=arguments.length?t:this._source._map).hasLayer(this)&&t._popup&&t._popup.options.autoClose&&t.removeLayer(t._popup),t._popup=this,Ai.prototype.openOn.call(this,t)},onAdd:function(t){Ai.prototype.onAdd.call(this,t),t.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof fi||this._source.on("preclick",Ae))},onRemove:function(t){Ai.prototype.onRemove.call(this,t),t.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof fi||this._source.off("preclick",Ae))},getEvents:function(){var t=Ai.prototype.getEvents.call(this);return(void 0!==this.options.closeOnClick?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(t.preclick=this.close),this.options.keepInView&&(t.moveend=this._adjustPan),t},_initLayout:function(){var t="leaflet-popup",e=this._container=P("div",t+" "+(this.options.className||"")+" leaflet-zoom-animated"),i=this._wrapper=P("div",t+"-content-wrapper",e);this._contentNode=P("div",t+"-content",i),Ie(e),Be(this._contentNode),S(e,"contextmenu",Ae),this._tipContainer=P("div",t+"-tip-container",e),this._tip=P("div",t+"-tip",this._tipContainer),this.options.closeButton&&((i=this._closeButton=P("a",t+"-close-button",e)).setAttribute("role","button"),i.setAttribute("aria-label","Close popup"),i.href="#close",i.innerHTML='<span aria-hidden="true">&#215;</span>',S(i,"click",function(t){O(t),this.close()},this))},_updateLayout:function(){var t=this._contentNode,e=t.style,i=(e.width="",e.whiteSpace="nowrap",t.offsetWidth),i=Math.min(i,this.options.maxWidth),i=(i=Math.max(i,this.options.minWidth),e.width=i+1+"px",e.whiteSpace="",e.height="",t.offsetHeight),n=this.options.maxHeight,o="leaflet-popup-scrolled";(n&&n<i?(e.height=n+"px",M):z)(t,o),this._containerWidth=this._container.offsetWidth},_animateZoom:function(t){var t=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center),e=this._getAnchor();Z(this._container,t.add(e))},_adjustPan:function(){var t,e,i,n,o,s,r,a;this.options.autoPan&&(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning?this._autopanning=!1:(t=this._map,e=parseInt(pe(this._container,"marginBottom"),10)||0,e=this._container.offsetHeight+e,a=this._containerWidth,(i=new p(this._containerLeft,-e-this._containerBottom))._add(Pe(this._container)),i=t.layerPointToContainerPoint(i),o=m(this.options.autoPanPadding),n=m(this.options.autoPanPaddingTopLeft||o),o=m(this.options.autoPanPaddingBottomRight||o),s=t.getSize(),r=0,i.x+a+o.x>s.x&&(r=i.x+a-s.x+o.x),i.x-r-n.x<(a=0)&&(r=i.x-n.x),i.y+e+o.y>s.y&&(a=i.y+e-s.y+o.y),i.y-a-n.y<0&&(a=i.y-n.y),(r||a)&&(this.options.keepInView&&(this._autopanning=!0),t.fire("autopanstart").panBy([r,a]))))},_getAnchor:function(){return m(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}})),Ii=(A.mergeOptions({closePopupOnClick:!0}),A.include({openPopup:function(t,e,i){return this._initOverlay(Bi,t,e,i).openOn(this),this},closePopup:function(t){return(t=arguments.length?t:this._popup)&&t.close(),this}}),o.include({bindPopup:function(t,e){return this._popup=this._initOverlay(Bi,this._popup,t,e),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(t){return this._popup&&(this instanceof ci||(this._popup._source=this),this._popup._prepareOpen(t||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return!!this._popup&&this._popup.isOpen()},setPopupContent:function(t){return this._popup&&this._popup.setContent(t),this},getPopup:function(){return this._popup},_openPopup:function(t){var e;this._popup&&this._map&&(Re(t),e=t.layer||t.target,this._popup._source!==e||e instanceof fi?(this._popup._source=e,this.openPopup(t.latlng)):this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(t.latlng))},_movePopup:function(t){this._popup.setLatLng(t.latlng)},_onKeyPress:function(t){13===t.originalEvent.keyCode&&this._openPopup(t)}}),Ai.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(t){Ai.prototype.onAdd.call(this,t),this.setOpacity(this.options.opacity),t.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(t){Ai.prototype.onRemove.call(this,t),t.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var t=Ai.prototype.getEvents.call(this);return this.options.permanent||(t.preclick=this.close),t},_initLayout:function(){var t="leaflet-tooltip "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=P("div",t),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+h(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(t){var e,i=this._map,n=this._container,o=i.latLngToContainerPoint(i.getCenter()),i=i.layerPointToContainerPoint(t),s=this.options.direction,r=n.offsetWidth,a=n.offsetHeight,h=m(this.options.offset),l=this._getAnchor(),i="top"===s?(e=r/2,a):"bottom"===s?(e=r/2,0):(e="center"===s?r/2:"right"===s?0:"left"===s?r:i.x<o.x?(s="right",0):(s="left",r+2*(h.x+l.x)),a/2);t=t.subtract(m(e,i,!0)).add(h).add(l),z(n,"leaflet-tooltip-right"),z(n,"leaflet-tooltip-left"),z(n,"leaflet-tooltip-top"),z(n,"leaflet-tooltip-bottom"),M(n,"leaflet-tooltip-"+s),Z(n,t)},_updatePosition:function(){var t=this._map.latLngToLayerPoint(this._latlng);this._setPosition(t)},setOpacity:function(t){this.options.opacity=t,this._container&&C(this._container,t)},_animateZoom:function(t){t=this._map._latLngToNewLayerPoint(this._latlng,t.zoom,t.center);this._setPosition(t)},_getAnchor:function(){return m(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}})),Ri=(A.include({openTooltip:function(t,e,i){return this._initOverlay(Ii,t,e,i).openOn(this),this},closeTooltip:function(t){return t.close(),this}}),o.include({bindTooltip:function(t,e){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Ii,this._tooltip,t,e),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(t){var e,i;!t&&this._tooltipHandlersAdded||(e=t?"off":"on",i={remove:this.closeTooltip,move:this._moveTooltip},this._tooltip.options.permanent?i.add=this._openTooltip:(i.mouseover=this._openTooltip,i.mouseout=this.closeTooltip,i.click=this._openTooltip,this._map?this._addFocusListeners():i.add=this._addFocusListeners),this._tooltip.options.sticky&&(i.mousemove=this._moveTooltip),this[e](i),this._tooltipHandlersAdded=!t)},openTooltip:function(t){return this._tooltip&&(this instanceof ci||(this._tooltip._source=this),this._tooltip._prepareOpen(t)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(t){return this._tooltip&&this._tooltip.setContent(t),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(t){var e="function"==typeof t.getElement&&t.getElement();e&&(S(e,"focus",function(){this._tooltip._source=t,this.openTooltip()},this),S(e,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(t){t="function"==typeof t.getElement&&t.getElement();t&&t.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(t){var e;this._tooltip&&this._map&&(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag?(this._openOnceFlag=!0,(e=this)._map.once("moveend",function(){e._openOnceFlag=!1,e._openTooltip(t)})):(this._tooltip._source=t.layer||t.target,this.openTooltip(this._tooltip.options.sticky?t.latlng:void 0)))},_moveTooltip:function(t){var e=t.latlng;this._tooltip.options.sticky&&t.originalEvent&&(t=this._map.mouseEventToContainerPoint(t.originalEvent),t=this._map.containerPointToLayerPoint(t),e=this._map.layerPointToLatLng(t)),this._tooltip.setLatLng(e)}}),di.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(t){var t=t&&"DIV"===t.tagName?t:document.createElement("div"),e=this.options;return e.html instanceof Element?(me(t),t.appendChild(e.html)):t.innerHTML=!1!==e.html?e.html:"",e.bgPos&&(e=m(e.bgPos),t.style.backgroundPosition=-e.x+"px "+-e.y+"px"),this._setIconStyles(t,"icon"),t},createShadow:function(){return null}}));di.Default=_i;var Ni=o.extend({options:{tileSize:256,opacity:1,updateWhenIdle:b.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(t){c(this,t)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(t){t._addZoomLimit(this)},onRemove:function(t){this._removeAllTiles(),T(this._container),t._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(fe(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(ge(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(t){return this.options.opacity=t,this._updateOpacity(),this},setZIndex:function(t){return this.options.zIndex=t,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){var t;return this._map&&(this._removeAllTiles(),(t=this._clampZoom(this._map.getZoom()))!==this._tileZoom&&(this._tileZoom=t,this._updateLevels()),this._update()),this},getEvents:function(){var t={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=j(this._onMoveEnd,this.options.updateInterval,this)),t.move=this._onMove),this._zoomAnimated&&(t.zoomanim=this._animateZoom),t},createTile:function(){return document.createElement("div")},getTileSize:function(){var t=this.options.tileSize;return t instanceof p?t:new p(t,t)},_updateZIndex:function(){this._container&&void 0!==this.options.zIndex&&null!==this.options.zIndex&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(t){for(var e,i=this.getPane().children,n=-t(-1/0,1/0),o=0,s=i.length;o<s;o++)e=i[o].style.zIndex,i[o]!==this._container&&e&&(n=t(n,+e));isFinite(n)&&(this.options.zIndex=n+t(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!b.ielt9){C(this._container,this.options.opacity);var t,e=+new Date,i=!1,n=!1;for(t in this._tiles){var o,s=this._tiles[t];s.current&&s.loaded&&(o=Math.min(1,(e-s.loaded)/200),C(s.el,o),o<1?i=!0:(s.active?n=!0:this._onOpaqueTile(s),s.active=!0))}n&&!this._noPrune&&this._pruneTiles(),i&&(r(this._fadeFrame),this._fadeFrame=x(this._updateOpacity,this))}},_onOpaqueTile:u,_initContainer:function(){this._container||(this._container=P("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var t=this._tileZoom,e=this.options.maxZoom;if(void 0!==t){for(var i in this._levels)i=Number(i),this._levels[i].el.children.length||i===t?(this._levels[i].el.style.zIndex=e-Math.abs(t-i),this._onUpdateLevel(i)):(T(this._levels[i].el),this._removeTilesAtZoom(i),this._onRemoveLevel(i),delete this._levels[i]);var n=this._levels[t],o=this._map;return n||((n=this._levels[t]={}).el=P("div","leaflet-tile-container leaflet-zoom-animated",this._container),n.el.style.zIndex=e,n.origin=o.project(o.unproject(o.getPixelOrigin()),t).round(),n.zoom=t,this._setZoomTransform(n,o.getCenter(),o.getZoom()),u(n.el.offsetWidth),this._onCreateLevel(n)),this._level=n}},_onUpdateLevel:u,_onRemoveLevel:u,_onCreateLevel:u,_pruneTiles:function(){if(this._map){var t,e,i,n=this._map.getZoom();if(n>this.options.maxZoom||n<this.options.minZoom)this._removeAllTiles();else{for(t in this._tiles)(i=this._tiles[t]).retain=i.current;for(t in this._tiles)(i=this._tiles[t]).current&&!i.active&&(e=i.coords,this._retainParent(e.x,e.y,e.z,e.z-5)||this._retainChildren(e.x,e.y,e.z,e.z+2));for(t in this._tiles)this._tiles[t].retain||this._removeTile(t)}}},_removeTilesAtZoom:function(t){for(var e in this._tiles)this._tiles[e].coords.z===t&&this._removeTile(e)},_removeAllTiles:function(){for(var t in this._tiles)this._removeTile(t)},_invalidateAll:function(){for(var t in this._levels)T(this._levels[t].el),this._onRemoveLevel(Number(t)),delete this._levels[t];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(t,e,i,n){var t=Math.floor(t/2),e=Math.floor(e/2),i=i-1,o=new p(+t,+e),o=(o.z=i,this._tileCoordsToKey(o)),o=this._tiles[o];return o&&o.active?o.retain=!0:(o&&o.loaded&&(o.retain=!0),n<i&&this._retainParent(t,e,i,n))},_retainChildren:function(t,e,i,n){for(var o=2*t;o<2*t+2;o++)for(var s=2*e;s<2*e+2;s++){var r=new p(o,s),r=(r.z=i+1,this._tileCoordsToKey(r)),r=this._tiles[r];r&&r.active?r.retain=!0:(r&&r.loaded&&(r.retain=!0),i+1<n&&this._retainChildren(o,s,i+1,n))}},_resetView:function(t){t=t&&(t.pinch||t.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),t,t)},_animateZoom:function(t){this._setView(t.center,t.zoom,!0,t.noUpdate)},_clampZoom:function(t){var e=this.options;return void 0!==e.minNativeZoom&&t<e.minNativeZoom?e.minNativeZoom:void 0!==e.maxNativeZoom&&e.maxNativeZoom<t?e.maxNativeZoom:t},_setView:function(t,e,i,n){var o=Math.round(e),o=void 0!==this.options.maxZoom&&o>this.options.maxZoom||void 0!==this.options.minZoom&&o<this.options.minZoom?void 0:this._clampZoom(o),s=this.options.updateWhenZooming&&o!==this._tileZoom;n&&!s||(this._tileZoom=o,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),void 0!==o&&this._update(t),i||this._pruneTiles(),this._noPrune=!!i),this._setZoomTransforms(t,e)},_setZoomTransforms:function(t,e){for(var i in this._levels)this._setZoomTransform(this._levels[i],t,e)},_setZoomTransform:function(t,e,i){var n=this._map.getZoomScale(i,t.zoom),e=t.origin.multiplyBy(n).subtract(this._map._getNewPixelOrigin(e,i)).round();b.any3d?be(t.el,e,n):Z(t.el,e)},_resetGrid:function(){var t=this._map,e=t.options.crs,i=this._tileSize=this.getTileSize(),n=this._tileZoom,o=this._map.getPixelWorldBounds(this._tileZoom);o&&(this._globalTileRange=this._pxBoundsToTileRange(o)),this._wrapX=e.wrapLng&&!this.options.noWrap&&[Math.floor(t.project([0,e.wrapLng[0]],n).x/i.x),Math.ceil(t.project([0,e.wrapLng[1]],n).x/i.y)],this._wrapY=e.wrapLat&&!this.options.noWrap&&[Math.floor(t.project([e.wrapLat[0],0],n).y/i.x),Math.ceil(t.project([e.wrapLat[1],0],n).y/i.y)]},_onMoveEnd:function(){this._map&&!this._map._animatingZoom&&this._update()},_getTiledPixelBounds:function(t){var e=this._map,i=e._animatingZoom?Math.max(e._animateToZoom,e.getZoom()):e.getZoom(),i=e.getZoomScale(i,this._tileZoom),t=e.project(t,this._tileZoom).floor(),e=e.getSize().divideBy(2*i);return new f(t.subtract(e),t.add(e))},_update:function(t){var e=this._map;if(e){var i=this._clampZoom(e.getZoom());if(void 0===t&&(t=e.getCenter()),void 0!==this._tileZoom){var n,e=this._getTiledPixelBounds(t),o=this._pxBoundsToTileRange(e),s=o.getCenter(),r=[],e=this.options.keepBuffer,a=new f(o.getBottomLeft().subtract([e,-e]),o.getTopRight().add([e,-e]));if(!(isFinite(o.min.x)&&isFinite(o.min.y)&&isFinite(o.max.x)&&isFinite(o.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(n in this._tiles){var h=this._tiles[n].coords;h.z===this._tileZoom&&a.contains(new p(h.x,h.y))||(this._tiles[n].current=!1)}if(1<Math.abs(i-this._tileZoom))this._setView(t,i);else{for(var l=o.min.y;l<=o.max.y;l++)for(var u=o.min.x;u<=o.max.x;u++){var c,d=new p(u,l);d.z=this._tileZoom,this._isValidTile(d)&&((c=this._tiles[this._tileCoordsToKey(d)])?c.current=!0:r.push(d))}if(r.sort(function(t,e){return t.distanceTo(s)-e.distanceTo(s)}),0!==r.length){this._loading||(this._loading=!0,this.fire("loading"));for(var _=document.createDocumentFragment(),u=0;u<r.length;u++)this._addTile(r[u],_);this._level.el.appendChild(_)}}}}},_isValidTile:function(t){var e=this._map.options.crs;if(!e.infinite){var i=this._globalTileRange;if(!e.wrapLng&&(t.x<i.min.x||t.x>i.max.x)||!e.wrapLat&&(t.y<i.min.y||t.y>i.max.y))return!1}return!this.options.bounds||(e=this._tileCoordsToBounds(t),g(this.options.bounds).overlaps(e))},_keyToBounds:function(t){return this._tileCoordsToBounds(this._keyToTileCoords(t))},_tileCoordsToNwSe:function(t){var e=this._map,i=this.getTileSize(),n=t.scaleBy(i),i=n.add(i);return[e.unproject(n,t.z),e.unproject(i,t.z)]},_tileCoordsToBounds:function(t){t=this._tileCoordsToNwSe(t),t=new s(t[0],t[1]);return t=this.options.noWrap?t:this._map.wrapLatLngBounds(t)},_tileCoordsToKey:function(t){return t.x+":"+t.y+":"+t.z},_keyToTileCoords:function(t){var t=t.split(":"),e=new p(+t[0],+t[1]);return e.z=+t[2],e},_removeTile:function(t){var e=this._tiles[t];e&&(T(e.el),delete this._tiles[t],this.fire("tileunload",{tile:e.el,coords:this._keyToTileCoords(t)}))},_initTile:function(t){M(t,"leaflet-tile");var e=this.getTileSize();t.style.width=e.x+"px",t.style.height=e.y+"px",t.onselectstart=u,t.onmousemove=u,b.ielt9&&this.options.opacity<1&&C(t,this.options.opacity)},_addTile:function(t,e){var i=this._getTilePos(t),n=this._tileCoordsToKey(t),o=this.createTile(this._wrapCoords(t),a(this._tileReady,this,t));this._initTile(o),this.createTile.length<2&&x(a(this._tileReady,this,t,null,o)),Z(o,i),this._tiles[n]={el:o,coords:t,current:!0},e.appendChild(o),this.fire("tileloadstart",{tile:o,coords:t})},_tileReady:function(t,e,i){e&&this.fire("tileerror",{error:e,tile:i,coords:t});var n=this._tileCoordsToKey(t);(i=this._tiles[n])&&(i.loaded=+new Date,this._map._fadeAnimated?(C(i.el,0),r(this._fadeFrame),this._fadeFrame=x(this._updateOpacity,this)):(i.active=!0,this._pruneTiles()),e||(M(i.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:i.el,coords:t})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),b.ielt9||!this._map._fadeAnimated?x(this._pruneTiles,this):setTimeout(a(this._pruneTiles,this),250)))},_getTilePos:function(t){return t.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(t){var e=new p(this._wrapX?H(t.x,this._wrapX):t.x,this._wrapY?H(t.y,this._wrapY):t.y);return e.z=t.z,e},_pxBoundsToTileRange:function(t){var e=this.getTileSize();return new f(t.min.unscaleBy(e).floor(),t.max.unscaleBy(e).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var t in this._tiles)if(!this._tiles[t].loaded)return!1;return!0}});var Di=Ni.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(t,e){this._url=t,(e=c(this,e)).detectRetina&&b.retina&&0<e.maxZoom?(e.tileSize=Math.floor(e.tileSize/2),e.zoomReverse?(e.zoomOffset--,e.minZoom=Math.min(e.maxZoom,e.minZoom+1)):(e.zoomOffset++,e.maxZoom=Math.max(e.minZoom,e.maxZoom-1)),e.minZoom=Math.max(0,e.minZoom)):e.zoomReverse?e.minZoom=Math.min(e.maxZoom,e.minZoom):e.maxZoom=Math.max(e.minZoom,e.maxZoom),"string"==typeof e.subdomains&&(e.subdomains=e.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(t,e){return this._url===t&&void 0===e&&(e=!0),this._url=t,e||this.redraw(),this},createTile:function(t,e){var i=document.createElement("img");return S(i,"load",a(this._tileOnLoad,this,e,i)),S(i,"error",a(this._tileOnError,this,e,i)),!this.options.crossOrigin&&""!==this.options.crossOrigin||(i.crossOrigin=!0===this.options.crossOrigin?"":this.options.crossOrigin),"string"==typeof this.options.referrerPolicy&&(i.referrerPolicy=this.options.referrerPolicy),i.alt="",i.src=this.getTileUrl(t),i},getTileUrl:function(t){var e={r:b.retina?"@2x":"",s:this._getSubdomain(t),x:t.x,y:t.y,z:this._getZoomForUrl()};return this._map&&!this._map.options.crs.infinite&&(t=this._globalTileRange.max.y-t.y,this.options.tms&&(e.y=t),e["-y"]=t),q(this._url,l(e,this.options))},_tileOnLoad:function(t,e){b.ielt9?setTimeout(a(t,this,null,e),0):t(null,e)},_tileOnError:function(t,e,i){var n=this.options.errorTileUrl;n&&e.getAttribute("src")!==n&&(e.src=n),t(i,e)},_onTileRemove:function(t){t.tile.onload=null},_getZoomForUrl:function(){var t=this._tileZoom,e=this.options.maxZoom;return(t=this.options.zoomReverse?e-t:t)+this.options.zoomOffset},_getSubdomain:function(t){t=Math.abs(t.x+t.y)%this.options.subdomains.length;return this.options.subdomains[t]},_abortLoading:function(){var t,e,i;for(t in this._tiles)this._tiles[t].coords.z!==this._tileZoom&&((i=this._tiles[t].el).onload=u,i.onerror=u,i.complete||(i.src=K,e=this._tiles[t].coords,T(i),delete this._tiles[t],this.fire("tileabort",{tile:i,coords:e})))},_removeTile:function(t){var e=this._tiles[t];if(e)return e.el.setAttribute("src",K),Ni.prototype._removeTile.call(this,t)},_tileReady:function(t,e,i){if(this._map&&(!i||i.getAttribute("src")!==K))return Ni.prototype._tileReady.call(this,t,e,i)}});function ji(t,e){return new Di(t,e)}var Hi=Di.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(t,e){this._url=t;var i,n=l({},this.defaultWmsParams);for(i in e)i in this.options||(n[i]=e[i]);var t=(e=c(this,e)).detectRetina&&b.retina?2:1,o=this.getTileSize();n.width=o.x*t,n.height=o.y*t,this.wmsParams=n},onAdd:function(t){this._crs=this.options.crs||t.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var e=1.3<=this._wmsVersion?"crs":"srs";this.wmsParams[e]=this._crs.code,Di.prototype.onAdd.call(this,t)},getTileUrl:function(t){var e=this._tileCoordsToNwSe(t),i=this._crs,i=_(i.project(e[0]),i.project(e[1])),e=i.min,i=i.max,e=(1.3<=this._wmsVersion&&this._crs===li?[e.y,e.x,i.y,i.x]:[e.x,e.y,i.x,i.y]).join(","),i=Di.prototype.getTileUrl.call(this,t);return i+U(this.wmsParams,i,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+e},setParams:function(t,e){return l(this.wmsParams,t),e||this.redraw(),this}});Di.WMS=Hi,ji.wms=function(t,e){return new Hi(t,e)};var Wi=o.extend({options:{padding:.1},initialize:function(t){c(this,t),h(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),M(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var t={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(t.zoomanim=this._onAnimZoom),t},_onAnimZoom:function(t){this._updateTransform(t.center,t.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(t,e){var i=this._map.getZoomScale(e,this._zoom),n=this._map.getSize().multiplyBy(.5+this.options.padding),o=this._map.project(this._center,e),n=n.multiplyBy(-i).add(o).subtract(this._map._getNewPixelOrigin(t,e));b.any3d?be(this._container,n,i):Z(this._container,n)},_reset:function(){for(var t in this._update(),this._updateTransform(this._center,this._zoom),this._layers)this._layers[t]._reset()},_onZoomEnd:function(){for(var t in this._layers)this._layers[t]._project()},_updatePaths:function(){for(var t in this._layers)this._layers[t]._update()},_update:function(){var t=this.options.padding,e=this._map.getSize(),i=this._map.containerPointToLayerPoint(e.multiplyBy(-t)).round();this._bounds=new f(i,i.add(e.multiplyBy(1+2*t)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),Fi=Wi.extend({options:{tolerance:0},getEvents:function(){var t=Wi.prototype.getEvents.call(this);return t.viewprereset=this._onViewPreReset,t},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Wi.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var t=this._container=document.createElement("canvas");S(t,"mousemove",this._onMouseMove,this),S(t,"click dblclick mousedown mouseup contextmenu",this._onClick,this),S(t,"mouseout",this._handleMouseOut,this),t._leaflet_disable_events=!0,this._ctx=t.getContext("2d")},_destroyContainer:function(){r(this._redrawRequest),delete this._ctx,T(this._container),k(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){for(var t in this._redrawBounds=null,this._layers)this._layers[t]._update();this._redraw()}},_update:function(){var t,e,i,n;this._map._animatingZoom&&this._bounds||(Wi.prototype._update.call(this),t=this._bounds,e=this._container,i=t.getSize(),n=b.retina?2:1,Z(e,t.min),e.width=n*i.x,e.height=n*i.y,e.style.width=i.x+"px",e.style.height=i.y+"px",b.retina&&this._ctx.scale(2,2),this._ctx.translate(-t.min.x,-t.min.y),this.fire("update"))},_reset:function(){Wi.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(t){this._updateDashArray(t);t=(this._layers[h(t)]=t)._order={layer:t,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=t),this._drawLast=t,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(t){this._requestRedraw(t)},_removePath:function(t){var e=t._order,i=e.next,e=e.prev;i?i.prev=e:this._drawLast=e,e?e.next=i:this._drawFirst=i,delete t._order,delete this._layers[h(t)],this._requestRedraw(t)},_updatePath:function(t){this._extendRedrawBounds(t),t._project(),t._update(),this._requestRedraw(t)},_updateStyle:function(t){this._updateDashArray(t),this._requestRedraw(t)},_updateDashArray:function(t){if("string"==typeof t.options.dashArray){for(var e,i=t.options.dashArray.split(/[, ]+/),n=[],o=0;o<i.length;o++){if(e=Number(i[o]),isNaN(e))return;n.push(e)}t.options._dashArray=n}else t.options._dashArray=t.options.dashArray},_requestRedraw:function(t){this._map&&(this._extendRedrawBounds(t),this._redrawRequest=this._redrawRequest||x(this._redraw,this))},_extendRedrawBounds:function(t){var e;t._pxBounds&&(e=(t.options.weight||0)+1,this._redrawBounds=this._redrawBounds||new f,this._redrawBounds.extend(t._pxBounds.min.subtract([e,e])),this._redrawBounds.extend(t._pxBounds.max.add([e,e])))},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var t,e=this._redrawBounds;e?(t=e.getSize(),this._ctx.clearRect(e.min.x,e.min.y,t.x,t.y)):(this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore())},_draw:function(){var t,e,i=this._redrawBounds;this._ctx.save(),i&&(e=i.getSize(),this._ctx.beginPath(),this._ctx.rect(i.min.x,i.min.y,e.x,e.y),this._ctx.clip()),this._drawing=!0;for(var n=this._drawFirst;n;n=n.next)t=n.layer,(!i||t._pxBounds&&t._pxBounds.intersects(i))&&t._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(t,e){if(this._drawing){var i,n,o,s,r=t._parts,a=r.length,h=this._ctx;if(a){for(h.beginPath(),i=0;i<a;i++){for(n=0,o=r[i].length;n<o;n++)s=r[i][n],h[n?"lineTo":"moveTo"](s.x,s.y);e&&h.closePath()}this._fillStroke(h,t)}}},_updateCircle:function(t){var e,i,n,o;this._drawing&&!t._empty()&&(e=t._point,i=this._ctx,n=Math.max(Math.round(t._radius),1),1!=(o=(Math.max(Math.round(t._radiusY),1)||n)/n)&&(i.save(),i.scale(1,o)),i.beginPath(),i.arc(e.x,e.y/o,n,0,2*Math.PI,!1),1!=o&&i.restore(),this._fillStroke(i,t))},_fillStroke:function(t,e){var i=e.options;i.fill&&(t.globalAlpha=i.fillOpacity,t.fillStyle=i.fillColor||i.color,t.fill(i.fillRule||"evenodd")),i.stroke&&0!==i.weight&&(t.setLineDash&&t.setLineDash(e.options&&e.options._dashArray||[]),t.globalAlpha=i.opacity,t.lineWidth=i.weight,t.strokeStyle=i.color,t.lineCap=i.lineCap,t.lineJoin=i.lineJoin,t.stroke())},_onClick:function(t){for(var e,i,n=this._map.mouseEventToLayerPoint(t),o=this._drawFirst;o;o=o.next)(e=o.layer).options.interactive&&e._containsPoint(n)&&(("click"===t.type||"preclick"===t.type)&&this._map._draggableMoved(e)||(i=e));this._fireEvent(!!i&&[i],t)},_onMouseMove:function(t){var e;!this._map||this._map.dragging.moving()||this._map._animatingZoom||(e=this._map.mouseEventToLayerPoint(t),this._handleMouseHover(t,e))},_handleMouseOut:function(t){var e=this._hoveredLayer;e&&(z(this._container,"leaflet-interactive"),this._fireEvent([e],t,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(t,e){if(!this._mouseHoverThrottled){for(var i,n,o=this._drawFirst;o;o=o.next)(i=o.layer).options.interactive&&i._containsPoint(e)&&(n=i);n!==this._hoveredLayer&&(this._handleMouseOut(t),n&&(M(this._container,"leaflet-interactive"),this._fireEvent([n],t,"mouseover"),this._hoveredLayer=n)),this._fireEvent(!!this._hoveredLayer&&[this._hoveredLayer],t),this._mouseHoverThrottled=!0,setTimeout(a(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(t,e,i){this._map._fireDOMEvent(e,i||e.type,t)},_bringToFront:function(t){var e,i,n=t._order;n&&(e=n.next,i=n.prev,e&&((e.prev=i)?i.next=e:e&&(this._drawFirst=e),n.prev=this._drawLast,(this._drawLast.next=n).next=null,this._drawLast=n,this._requestRedraw(t)))},_bringToBack:function(t){var e,i,n=t._order;n&&(e=n.next,(i=n.prev)&&((i.next=e)?e.prev=i:i&&(this._drawLast=i),n.prev=null,n.next=this._drawFirst,this._drawFirst.prev=n,this._drawFirst=n,this._requestRedraw(t)))}});function Ui(t){return b.canvas?new Fi(t):null}var Vi=function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(t){return document.createElement("<lvml:"+t+' class="lvml">')}}catch(t){}return function(t){return document.createElement("<"+t+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}}(),zt={_initContainer:function(){this._container=P("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Wi.prototype._update.call(this),this.fire("update"))},_initPath:function(t){var e=t._container=Vi("shape");M(e,"leaflet-vml-shape "+(this.options.className||"")),e.coordsize="1 1",t._path=Vi("path"),e.appendChild(t._path),this._updateStyle(t),this._layers[h(t)]=t},_addPath:function(t){var e=t._container;this._container.appendChild(e),t.options.interactive&&t.addInteractiveTarget(e)},_removePath:function(t){var e=t._container;T(e),t.removeInteractiveTarget(e),delete this._layers[h(t)]},_updateStyle:function(t){var e=t._stroke,i=t._fill,n=t.options,o=t._container;o.stroked=!!n.stroke,o.filled=!!n.fill,n.stroke?(e=e||(t._stroke=Vi("stroke")),o.appendChild(e),e.weight=n.weight+"px",e.color=n.color,e.opacity=n.opacity,n.dashArray?e.dashStyle=d(n.dashArray)?n.dashArray.join(" "):n.dashArray.replace(/( *, *)/g," "):e.dashStyle="",e.endcap=n.lineCap.replace("butt","flat"),e.joinstyle=n.lineJoin):e&&(o.removeChild(e),t._stroke=null),n.fill?(i=i||(t._fill=Vi("fill")),o.appendChild(i),i.color=n.fillColor||n.color,i.opacity=n.fillOpacity):i&&(o.removeChild(i),t._fill=null)},_updateCircle:function(t){var e=t._point.round(),i=Math.round(t._radius),n=Math.round(t._radiusY||i);this._setPath(t,t._empty()?"M0 0":"AL "+e.x+","+e.y+" "+i+","+n+" 0,23592600")},_setPath:function(t,e){t._path.v=e},_bringToFront:function(t){fe(t._container)},_bringToBack:function(t){ge(t._container)}},qi=b.vml?Vi:ct,Gi=Wi.extend({_initContainer:function(){this._container=qi("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=qi("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){T(this._container),k(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){var t,e,i;this._map._animatingZoom&&this._bounds||(Wi.prototype._update.call(this),e=(t=this._bounds).getSize(),i=this._container,this._svgSize&&this._svgSize.equals(e)||(this._svgSize=e,i.setAttribute("width",e.x),i.setAttribute("height",e.y)),Z(i,t.min),i.setAttribute("viewBox",[t.min.x,t.min.y,e.x,e.y].join(" ")),this.fire("update"))},_initPath:function(t){var e=t._path=qi("path");t.options.className&&M(e,t.options.className),t.options.interactive&&M(e,"leaflet-interactive"),this._updateStyle(t),this._layers[h(t)]=t},_addPath:function(t){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(t._path),t.addInteractiveTarget(t._path)},_removePath:function(t){T(t._path),t.removeInteractiveTarget(t._path),delete this._layers[h(t)]},_updatePath:function(t){t._project(),t._update()},_updateStyle:function(t){var e=t._path,t=t.options;e&&(t.stroke?(e.setAttribute("stroke",t.color),e.setAttribute("stroke-opacity",t.opacity),e.setAttribute("stroke-width",t.weight),e.setAttribute("stroke-linecap",t.lineCap),e.setAttribute("stroke-linejoin",t.lineJoin),t.dashArray?e.setAttribute("stroke-dasharray",t.dashArray):e.removeAttribute("stroke-dasharray"),t.dashOffset?e.setAttribute("stroke-dashoffset",t.dashOffset):e.removeAttribute("stroke-dashoffset")):e.setAttribute("stroke","none"),t.fill?(e.setAttribute("fill",t.fillColor||t.color),e.setAttribute("fill-opacity",t.fillOpacity),e.setAttribute("fill-rule",t.fillRule||"evenodd")):e.setAttribute("fill","none"))},_updatePoly:function(t,e){this._setPath(t,dt(t._parts,e))},_updateCircle:function(t){var e=t._point,i=Math.max(Math.round(t._radius),1),n="a"+i+","+(Math.max(Math.round(t._radiusY),1)||i)+" 0 1,0 ",e=t._empty()?"M0 0":"M"+(e.x-i)+","+e.y+n+2*i+",0 "+n+2*-i+",0 ";this._setPath(t,e)},_setPath:function(t,e){t._path.setAttribute("d",e)},_bringToFront:function(t){fe(t._path)},_bringToBack:function(t){ge(t._path)}});function Ki(t){return b.svg||b.vml?new Gi(t):null}b.vml&&Gi.include(zt),A.include({getRenderer:function(t){t=(t=t.options.renderer||this._getPaneRenderer(t.options.pane)||this.options.renderer||this._renderer)||(this._renderer=this._createRenderer());return this.hasLayer(t)||this.addLayer(t),t},_getPaneRenderer:function(t){var e;return"overlayPane"!==t&&void 0!==t&&(void 0===(e=this._paneRenderers[t])&&(e=this._createRenderer({pane:t}),this._paneRenderers[t]=e),e)},_createRenderer:function(t){return this.options.preferCanvas&&Ui(t)||Ki(t)}});var Yi=xi.extend({initialize:function(t,e){xi.prototype.initialize.call(this,this._boundsToLatLngs(t),e)},setBounds:function(t){return this.setLatLngs(this._boundsToLatLngs(t))},_boundsToLatLngs:function(t){return[(t=g(t)).getSouthWest(),t.getNorthWest(),t.getNorthEast(),t.getSouthEast()]}});Gi.create=qi,Gi.pointsToPath=dt,wi.geometryToLayer=bi,wi.coordsToLatLng=Li,wi.coordsToLatLngs=Ti,wi.latLngToCoords=Mi,wi.latLngsToCoords=zi,wi.getFeature=Ci,wi.asFeature=Zi,A.mergeOptions({boxZoom:!0});var _t=n.extend({initialize:function(t){this._map=t,this._container=t._container,this._pane=t._panes.overlayPane,this._resetStateTimeout=0,t.on("unload",this._destroy,this)},addHooks:function(){S(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){k(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){T(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){0!==this._resetStateTimeout&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(t){if(!t.shiftKey||1!==t.which&&1!==t.button)return!1;this._clearDeferredResetState(),this._resetState(),re(),Le(),this._startPoint=this._map.mouseEventToContainerPoint(t),S(document,{contextmenu:Re,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(t){this._moved||(this._moved=!0,this._box=P("div","leaflet-zoom-box",this._container),M(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(t);var t=new f(this._point,this._startPoint),e=t.getSize();Z(this._box,t.min),this._box.style.width=e.x+"px",this._box.style.height=e.y+"px"},_finish:function(){this._moved&&(T(this._box),z(this._container,"leaflet-crosshair")),ae(),Te(),k(document,{contextmenu:Re,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(t){1!==t.which&&1!==t.button||(this._finish(),this._moved&&(this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(a(this._resetState,this),0),t=new s(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point)),this._map.fitBounds(t).fire("boxzoomend",{boxZoomBounds:t})))},_onKeyDown:function(t){27===t.keyCode&&(this._finish(),this._clearDeferredResetState(),this._resetState())}}),Ct=(A.addInitHook("addHandler","boxZoom",_t),A.mergeOptions({doubleClickZoom:!0}),n.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(t){var e=this._map,i=e.getZoom(),n=e.options.zoomDelta,i=t.originalEvent.shiftKey?i-n:i+n;"center"===e.options.doubleClickZoom?e.setZoom(i):e.setZoomAround(t.containerPoint,i)}})),Zt=(A.addInitHook("addHandler","doubleClickZoom",Ct),A.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0}),n.extend({addHooks:function(){var t;this._draggable||(t=this._map,this._draggable=new Xe(t._mapPane,t._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),t.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),t.on("zoomend",this._onZoomEnd,this),t.whenReady(this._onZoomEnd,this))),M(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){z(this._map._container,"leaflet-grab"),z(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var t,e=this._map;e._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity?(t=g(this._map.options.maxBounds),this._offsetLimit=_(this._map.latLngToContainerPoint(t.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(t.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))):this._offsetLimit=null,e.fire("movestart").fire("dragstart"),e.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(t){var e,i;this._map.options.inertia&&(e=this._lastTime=+new Date,i=this._lastPos=this._draggable._absPos||this._draggable._newPos,this._positions.push(i),this._times.push(e),this._prunePositions(e)),this._map.fire("move",t).fire("drag",t)},_prunePositions:function(t){for(;1<this._positions.length&&50<t-this._times[0];)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var t=this._map.getSize().divideBy(2),e=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=e.subtract(t).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(t,e){return t-(t-e)*this._viscosity},_onPreDragLimit:function(){var t,e;this._viscosity&&this._offsetLimit&&(t=this._draggable._newPos.subtract(this._draggable._startPos),e=this._offsetLimit,t.x<e.min.x&&(t.x=this._viscousLimit(t.x,e.min.x)),t.y<e.min.y&&(t.y=this._viscousLimit(t.y,e.min.y)),t.x>e.max.x&&(t.x=this._viscousLimit(t.x,e.max.x)),t.y>e.max.y&&(t.y=this._viscousLimit(t.y,e.max.y)),this._draggable._newPos=this._draggable._startPos.add(t))},_onPreDragWrap:function(){var t=this._worldWidth,e=Math.round(t/2),i=this._initialWorldOffset,n=this._draggable._newPos.x,o=(n-e+i)%t+e-i,n=(n+e+i)%t-e-i,t=Math.abs(o+i)<Math.abs(n+i)?o:n;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=t},_onDragEnd:function(t){var e,i,n,o,s=this._map,r=s.options,a=!r.inertia||t.noInertia||this._times.length<2;s.fire("dragend",t),!a&&(this._prunePositions(+new Date),t=this._lastPos.subtract(this._positions[0]),a=(this._lastTime-this._times[0])/1e3,e=r.easeLinearity,a=(t=t.multiplyBy(e/a)).distanceTo([0,0]),i=Math.min(r.inertiaMaxSpeed,a),t=t.multiplyBy(i/a),n=i/(r.inertiaDeceleration*e),(o=t.multiplyBy(-n/2).round()).x||o.y)?(o=s._limitOffset(o,s.options.maxBounds),x(function(){s.panBy(o,{duration:n,easeLinearity:e,noMoveStart:!0,animate:!0})})):s.fire("moveend")}})),St=(A.addInitHook("addHandler","dragging",Zt),A.mergeOptions({keyboard:!0,keyboardPanDelta:80}),n.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(t){this._map=t,this._setPanDelta(t.options.keyboardPanDelta),this._setZoomDelta(t.options.zoomDelta)},addHooks:function(){var t=this._map._container;t.tabIndex<=0&&(t.tabIndex="0"),S(t,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),k(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){var t,e,i;this._focused||(i=document.body,t=document.documentElement,e=i.scrollTop||t.scrollTop,i=i.scrollLeft||t.scrollLeft,this._map._container.focus(),window.scrollTo(i,e))},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(t){for(var e=this._panKeys={},i=this.keyCodes,n=0,o=i.left.length;n<o;n++)e[i.left[n]]=[-1*t,0];for(n=0,o=i.right.length;n<o;n++)e[i.right[n]]=[t,0];for(n=0,o=i.down.length;n<o;n++)e[i.down[n]]=[0,t];for(n=0,o=i.up.length;n<o;n++)e[i.up[n]]=[0,-1*t]},_setZoomDelta:function(t){for(var e=this._zoomKeys={},i=this.keyCodes,n=0,o=i.zoomIn.length;n<o;n++)e[i.zoomIn[n]]=t;for(n=0,o=i.zoomOut.length;n<o;n++)e[i.zoomOut[n]]=-t},_addHooks:function(){S(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){k(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(t){if(!(t.altKey||t.ctrlKey||t.metaKey)){var e,i,n=t.keyCode,o=this._map;if(n in this._panKeys)o._panAnim&&o._panAnim._inProgress||(i=this._panKeys[n],t.shiftKey&&(i=m(i).multiplyBy(3)),o.options.maxBounds&&(i=o._limitOffset(m(i),o.options.maxBounds)),o.options.worldCopyJump?(e=o.wrapLatLng(o.unproject(o.project(o.getCenter()).add(i))),o.panTo(e)):o.panBy(i));else if(n in this._zoomKeys)o.setZoom(o.getZoom()+(t.shiftKey?3:1)*this._zoomKeys[n]);else{if(27!==n||!o._popup||!o._popup.options.closeOnEscapeKey)return;o.closePopup()}Re(t)}}})),Et=(A.addInitHook("addHandler","keyboard",St),A.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60}),n.extend({addHooks:function(){S(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){k(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(t){var e=He(t),i=this._map.options.wheelDebounceTime,e=(this._delta+=e,this._lastMousePos=this._map.mouseEventToContainerPoint(t),this._startTime||(this._startTime=+new Date),Math.max(i-(+new Date-this._startTime),0));clearTimeout(this._timer),this._timer=setTimeout(a(this._performZoom,this),e),Re(t)},_performZoom:function(){var t=this._map,e=t.getZoom(),i=this._map.options.zoomSnap||0,n=(t._stop(),this._delta/(4*this._map.options.wheelPxPerZoomLevel)),n=4*Math.log(2/(1+Math.exp(-Math.abs(n))))/Math.LN2,i=i?Math.ceil(n/i)*i:n,n=t._limitZoom(e+(0<this._delta?i:-i))-e;this._delta=0,this._startTime=null,n&&("center"===t.options.scrollWheelZoom?t.setZoom(e+n):t.setZoomAround(this._lastMousePos,e+n))}})),kt=(A.addInitHook("addHandler","scrollWheelZoom",Et),A.mergeOptions({tapHold:b.touchNative&&b.safari&&b.mobile,tapTolerance:15}),n.extend({addHooks:function(){S(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){k(this._map._container,"touchstart",this._onDown,this)},_onDown:function(t){var e;clearTimeout(this._holdTimeout),1===t.touches.length&&(e=t.touches[0],this._startPos=this._newPos=new p(e.clientX,e.clientY),this._holdTimeout=setTimeout(a(function(){this._cancel(),this._isTapValid()&&(S(document,"touchend",O),S(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",e))},this),600),S(document,"touchend touchcancel contextmenu",this._cancel,this),S(document,"touchmove",this._onMove,this))},_cancelClickPrevent:function t(){k(document,"touchend",O),k(document,"touchend touchcancel",t)},_cancel:function(){clearTimeout(this._holdTimeout),k(document,"touchend touchcancel contextmenu",this._cancel,this),k(document,"touchmove",this._onMove,this)},_onMove:function(t){t=t.touches[0];this._newPos=new p(t.clientX,t.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(t,e){t=new MouseEvent(t,{bubbles:!0,cancelable:!0,view:window,screenX:e.screenX,screenY:e.screenY,clientX:e.clientX,clientY:e.clientY});t._simulated=!0,e.target.dispatchEvent(t)}})),Ot=(A.addInitHook("addHandler","tapHold",kt),A.mergeOptions({touchZoom:b.touch,bounceAtZoomLimits:!0}),n.extend({addHooks:function(){M(this._map._container,"leaflet-touch-zoom"),S(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){z(this._map._container,"leaflet-touch-zoom"),k(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(t){var e,i,n=this._map;!t.touches||2!==t.touches.length||n._animatingZoom||this._zooming||(e=n.mouseEventToContainerPoint(t.touches[0]),i=n.mouseEventToContainerPoint(t.touches[1]),this._centerPoint=n.getSize()._divideBy(2),this._startLatLng=n.containerPointToLatLng(this._centerPoint),"center"!==n.options.touchZoom&&(this._pinchStartLatLng=n.containerPointToLatLng(e.add(i)._divideBy(2))),this._startDist=e.distanceTo(i),this._startZoom=n.getZoom(),this._moved=!1,this._zooming=!0,n._stop(),S(document,"touchmove",this._onTouchMove,this),S(document,"touchend touchcancel",this._onTouchEnd,this),O(t))},_onTouchMove:function(t){if(t.touches&&2===t.touches.length&&this._zooming){var e=this._map,i=e.mouseEventToContainerPoint(t.touches[0]),n=e.mouseEventToContainerPoint(t.touches[1]),o=i.distanceTo(n)/this._startDist;if(this._zoom=e.getScaleZoom(o,this._startZoom),!e.options.bounceAtZoomLimits&&(this._zoom<e.getMinZoom()&&o<1||this._zoom>e.getMaxZoom()&&1<o)&&(this._zoom=e._limitZoom(this._zoom)),"center"===e.options.touchZoom){if(this._center=this._startLatLng,1==o)return}else{i=i._add(n)._divideBy(2)._subtract(this._centerPoint);if(1==o&&0===i.x&&0===i.y)return;this._center=e.unproject(e.project(this._pinchStartLatLng,this._zoom).subtract(i),this._zoom)}this._moved||(e._moveStart(!0,!1),this._moved=!0),r(this._animRequest);n=a(e._move,e,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=x(n,this,!0),O(t)}},_onTouchEnd:function(){this._moved&&this._zooming?(this._zooming=!1,r(this._animRequest),k(document,"touchmove",this._onTouchMove,this),k(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))):this._zooming=!1}})),Xi=(A.addInitHook("addHandler","touchZoom",Ot),A.BoxZoom=_t,A.DoubleClickZoom=Ct,A.Drag=Zt,A.Keyboard=St,A.ScrollWheelZoom=Et,A.TapHold=kt,A.TouchZoom=Ot,t.Bounds=f,t.Browser=b,t.CRS=ot,t.Canvas=Fi,t.Circle=vi,t.CircleMarker=gi,t.Class=et,t.Control=B,t.DivIcon=Ri,t.DivOverlay=Ai,t.DomEvent=mt,t.DomUtil=pt,t.Draggable=Xe,t.Evented=it,t.FeatureGroup=ci,t.GeoJSON=wi,t.GridLayer=Ni,t.Handler=n,t.Icon=di,t.ImageOverlay=Ei,t.LatLng=v,t.LatLngBounds=s,t.Layer=o,t.LayerGroup=ui,t.LineUtil=vt,t.Map=A,t.Marker=mi,t.Mixin=ft,t.Path=fi,t.Point=p,t.PolyUtil=gt,t.Polygon=xi,t.Polyline=yi,t.Popup=Bi,t.PosAnimation=Fe,t.Projection=wt,t.Rectangle=Yi,t.Renderer=Wi,t.SVG=Gi,t.SVGOverlay=Oi,t.TileLayer=Di,t.Tooltip=Ii,t.Transformation=at,t.Util=tt,t.VideoOverlay=ki,t.bind=a,t.bounds=_,t.canvas=Ui,t.circle=function(t,e,i){return new vi(t,e,i)},t.circleMarker=function(t,e){return new gi(t,e)},t.control=Ue,t.divIcon=function(t){return new Ri(t)},t.extend=l,t.featureGroup=function(t,e){return new ci(t,e)},t.geoJSON=Si,t.geoJson=Mt,t.gridLayer=function(t){return new Ni(t)},t.icon=function(t){return new di(t)},t.imageOverlay=function(t,e,i){return new Ei(t,e,i)},t.latLng=w,t.latLngBounds=g,t.layerGroup=function(t,e){return new ui(t,e)},t.map=function(t,e){return new A(t,e)},t.marker=function(t,e){return new mi(t,e)},t.point=m,t.polygon=function(t,e){return new xi(t,e)},t.polyline=function(t,e){return new yi(t,e)},t.popup=function(t,e){return new Bi(t,e)},t.rectangle=function(t,e){return new Yi(t,e)},t.setOptions=c,t.stamp=h,t.svg=Ki,t.svgOverlay=function(t,e,i){return new Oi(t,e,i)},t.tileLayer=ji,t.tooltip=function(t,e){return new Ii(t,e)},t.transformation=ht,t.version="1.9.4",t.videoOverlay=function(t,e,i){return new ki(t,e,i)},window.L);t.noConflict=function(){return window.L=Xi,this},window.L=t});

;

/* js/district.js */
// 본 데이터는 통계청 통계지리정보서비스(SGIS, https://sgis.kostat.go.kr)에서
// 공공누리 제1유형으로 개방한 행정동 경계를 가공한 것이며(가공: vuski/admdongkor,
// https://github.com/vuski/admdongkor), CC BY 4.0으로 배포됩니다.
// https://creativecommons.org/licenses/by/4.0/ • 2026.10.01 성수 4개 행정동 결합, 좌표 변환.
// 지도 탐색에 쓰는 참고 경계. tools/build_district.py 및 tools/district-source.md 참조.
(function(A){
  const source='SGIS / vuski/admdongkor 2026-10-01',codes=["11200650","11200660","11200670","11200690"];
  const rings=[[[37.5291012,127.0565666],[37.5401863,127.0628263],[37.5421509,127.0639434],[37.5483113,127.067499],[37.5482561,127.0665851],[37.5480889,127.0631071],[37.5481027,127.0622537],[37.5481211,127.0620555],[37.5482078,127.0611253],[37.5483265,127.0600442],[37.5485091,127.0592523],[37.548647,127.0586541],[37.5487482,127.058294],[37.5490092,127.0573712],[37.5490496,127.0572607],[37.5492627,127.056687],[37.5493586,127.0564303],[37.5494869,127.0560878],[37.5500919,127.0545814],[37.5508377,127.0521825],[37.5516885,127.0525163],[37.5526397,127.049335],[37.5528768,127.0480047],[37.5528844,127.047934],[37.5529822,127.0470071],[37.5529927,127.0469072],[37.5530149,127.0466942],[37.5530203,127.0466404],[37.5530053,127.0444972],[37.5527041,127.0417609],[37.5529151,127.0398348],[37.5527715,127.0400513],[37.5524973,127.0404648],[37.5513308,127.0400617],[37.5481594,127.0343763],[37.5467481,127.0324952],[37.5467171,127.0323615],[37.5465682,127.0312214],[37.5462711,127.0303983],[37.5461451,127.0307486],[37.5460554,127.0309125],[37.5459561,127.0310936],[37.5456286,127.0309985],[37.5452646,127.0308928],[37.5425063,127.0315043],[37.541302,127.0334009],[37.537886,127.0359933],[37.5358382,127.0359011],[37.5358972,127.0403083],[37.5339997,127.0466687],[37.5325522,127.0490584],[37.5291012,127.0565666]]];
  const ring=rings[0];
  const ys=ring.map(p=>p[0]),xs=ring.map(p=>p[1]);
  const bounds=[[Math.min(...ys),Math.min(...xs)],[Math.max(...ys),Math.max(...xs)]];
  function contains(point){
    if(!Array.isArray(point))return false;
    const [y,x]=point;
    if(!Number.isFinite(y)||!Number.isFinite(x)||
        y<bounds[0][0]||y>bounds[1][0]||x<bounds[0][1]||x>bounds[1][1])return false;
    let inside=false;
    const eps=1e-10;
    for(let i=1;i<ring.length;i++){
      const [ay,ax]=ring[i-1],[by,bx]=ring[i];
      if(y<Math.min(ay,by)-eps||y>Math.max(ay,by)+eps)continue;
      const dy=by-ay,dx=bx-ax;
      if(x>=Math.min(ax,bx)-eps && x<=Math.max(ax,bx)+eps &&
        Math.abs((y-ay)*dx-(x-ax)*dy)<=eps*(Math.abs(dx)+Math.abs(dy)))return true;
      if((ay>y)!==(by>y) && x<ax+dx*(y-ay)/dy)inside=!inside;
    }
    return inside;
  }
  A.district={rings,bounds,contains,source,codes};
  if(typeof module!=='undefined')module.exports=A.district;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/geo.js */
// 거리는 지도 확대율과 무관한 구면 직선거리(m). 반경 경계도 포함한다.
(function(A){
  const rad=Math.PI/180;
  function distance(a,b){
    const y=Math.sin((b[0]-a[0])*rad/2),x=Math.sin((b[1]-a[1])*rad/2);
    return 12742000*Math.asin(Math.min(1,Math.sqrt(y*y+Math.cos(a[0]*rad)*Math.cos(b[0]*rad)*x*x)));
  }
  const clean=s=>String(s).normalize('NFC').toLowerCase().replace(/[\s()·-]/g,'');
  const initials=s=>Array.from(s,c=>{const n=c.charCodeAt(0)-44032;return n>=0&&n<11172?'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor(n/588)]:c}).join('');
  const aliases={'성수동':'성수역','성수동2가':'성수역','성수동1가':'뚝섬역','서울숲공원':'서울숲역'};
  function meters(input,unit,max){
    const s=String(input).trim();
    if(!/^(?:\d+(?:\.\d{1,3})?|\.\d{1,3})$/.test(s)||!['m','km'].includes(unit))return null;
    const millimeters=Math.round(Number(s)*(unit==='km'?1000000:1000));
    const n=millimeters/1000;
    return Number.isSafeInteger(n)&&n>=1&&n<=max?n:null;
  }
  function stepRadius(radius,step,sign){
    const next=radius+step*sign;
    return next>2000||next<1?radius:next;
  }
  function reachRadius(radius,step,nearest) {
    if(!Number.isSafeInteger(radius)||radius<1||radius>=2000||
       !Number.isSafeInteger(step)||step<1||step>1000||
       !Number.isFinite(nearest)||nearest<=radius||nearest>2000)return null;
    return Math.min(2000,radius+Math.ceil((nearest-radius)/step)*step);
  }
  const ids='ABCDEFGH';
  const trades=['cafe','dessert','goods','cafe','dessert','food','goods','cafe'];
  // 같은 글자 ID도 서로 다른 역에서는 별개 점포다. 실제 상호가 아닌 체험용 이름이다.
  const names=Object.freeze({
    '성수역':['온기커피','소담케이크','다정상점','모퉁이커피','반달제과','오늘분식','그림문구','초록다방'],
    '뚝섬역':['여울커피','포근과자','달빛문구','두잔다방','노을빵집','보름식당','산책상점','나무커피'],
    '서울숲역':['솔잎커피','한입케이크','사각문구','오후다방','새봄제과','도란분식','소소상점','그늘커피']
  });
  const roman=Object.freeze({'성수역':'Seongsu','뚝섬역':'Ttukseom','서울숲역':'Seoul Forest'});
  const sections={cafe:'카페',dessert:'디저트',goods:'소품점',food:'식당'};
  function shopName(shop,zone='성수역'){
    const list=Object.hasOwn(names,zone)?names[zone]:names['성수역'];
    if(shop.id==='A'&&shop.trade!=='cafe'){
      const suffix={dessert:'제과',food:'식당',goods:'상점'}[shop.trade];
      if(suffix)return list[0].replace(/커피$/,suffix);
    }
    return list[ids.indexOf(shop.id)]||'';
  }
  // 가운데 좌표는 tools/build_dinners.py로 검산한다. 연장 가게의 수와 결정에는 들어가지 않는다.
  const dinnerGrid={
    "성수역":{"r1":[37.545407,127.056462],"r2":[37.543244,127.058271]},
    "서울숲역":{"r1":[37.544691,127.045598],"r2":[37.546133,127.043788]},
    "뚝섬역":{"r1":[37.548294,127.047411],"r2":[37.547575,127.044695]}
  };
  function dinnerPoint(zone,via){
    if(typeof zone!=='string'||!Object.hasOwn(dinnerGrid,zone)||(via!=='r1'&&via!=='r2'))return null;
    return dinnerGrid[zone][via].slice();
  }
  function dinnerNear(origin,radius,zone){
    if(!Number.isFinite(radius)||radius<0)return [];
    const rows=[];
    for(const via of ['r1','r2']){
      const pt=dinnerPoint(zone,via);
      if(!pt)continue;
      const dist=distance(origin,pt);
      if(dist<=radius)rows.push({zone,via,pt,dist});
    }
    return rows.sort((a,b)=>a.dist-b.dist);
  }
  function create(stations,places){
    const table=new Map(stations.map(row=>[row[0],row]));
    const suggestions=stations.map(row=>({row,k:clean(row[0]),i:initials(clean(row[0]))}));
    const byKey=new Map(),points=[];
    for(const [zone] of stations){
      const coords=places[zone]||[];
      coords.forEach((pt,i)=>{
        if(i>7||!Array.isArray(pt)||!pt.every(Number.isFinite))return;
        const id=ids[i],key=zone+'/'+id,p={pt,zone,id,key,trade:trades[i]};
        points.push(p);byKey.set(key,p);
      });
    }
    function search(input){
      const q=clean(input),stem=q.replace(/역$/,'');
      if(!q)return stations.slice(0,8);
      if(q==='역')return [];
      if(/^[a-z]+$/.test(q)){
        const term=q.replace(/(station|stn)$/,'');
        const full=term!==q;
        return stations.filter(([name])=>{
          const en=clean(roman[name]||'');
          if(!term||!en)return false;
          return en===term||(!full && (en.startsWith(term)||(en==='seongsu'&&term==='seongsudong')));
        });
      }
      return suggestions.map(({row,k,i})=>[row,
        k===q||k===q+'역'?0:aliases[stem]===row[0]?1:k.startsWith(q)?2:i.startsWith(q)?3:k.includes(q)?4:i.includes(q)?5:6])
        .filter(p=>p[1]<6).sort((a,b)=>a[1]-b[1]||a[0][0].length-b[0][0].length).map(x=>x[0]);
    }
    function nearest(center){
      let min=Infinity,hit;
      for(const r of stations){const d=distance(center,[r[1],r[2]]);if(d<min){min=d;hit=r;}}
      return hit;
    }
    function near(center,radius,only){
      const rows=[];
      for(const p of points){
        if((only&&p.zone!==only)||Math.abs(p.pt[0]-center[0])*110000>radius)continue;
        const dist=distance(center,p.pt);
        if(dist<=radius)rows.push({...p,dist});
      }
      return rows.sort((a,b)=>a.dist-b.dist||a.key.localeCompare(b.key,'ko'));
    }
    return {near,search,nearest,table,byKey,points};
  }
  A.geo={create,dinnerPoint,dinnerNear,distance,shopName,sections,roman,meters,stepRadius,reachRadius};
  if(typeof module!=='undefined')module.exports=A.geo;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/room-paper.js */
// 방 안의 두 합계만 받아 자체 완결형 인쇄 문서를 쓴다. 파일에는 실행 코드가 없다.
(function(A){
  'use strict';
  const geo=A.geo||(typeof require==='function'&&require('./geo.js'));
  const engine=typeof lightAlley==='function'?lightAlley:
    typeof require==='function'?require('./engine.js').lightAlley:null;
  const routes=Object.freeze({hall:'행사장',r1:'이웃 식당 1',r2:'이웃 식당 2',sns:'공유 주소',other:'미분류'});
  const numeric=(x,min=0,max=999)=>Number.isInteger(x)&&x>=min&&x<=max;
  const complete=row=>row&&numeric(row.plans)&&numeric(row.eligible,0,row.plans)&&numeric(row.confirmed,0,row.eligible);
  const sum=(rows,k)=>rows.reduce((n,r)=>n+r[k],0);
  const total=row=>row.plans+row.host+row.sample;
  const fixedDate=ms=>new Date(ms+9*3600000).toISOString().slice(0,16).replace('T',' ').replace(/-/g,'.');
  const cells=['plans','eligible','confirmed'];

  function checked(shops,entries) {
    if(!shops||!entries||!engine||!geo||!['성수역','뚝섬역','서울숲역'].includes(shops.zone))return null;
    const rows=shops.rows,via=entries.rows,label=entries.total;
    if(!Array.isArray(rows)||rows.length!==8||!Array.isArray(via)||via.length!==5||!complete(label))return null;
    const seen=new Set(),totals={};
    for(const s of rows){
      if(!complete(s)||typeof s.id!=='string'||!/^[A-H]$/.test(s.id)||seen.has(s.id)||
         !['cafe','food','goods','dessert'].includes(s.trade)||typeof s.open!=='boolean'||
         !numeric(s.m,1,20)||!numeric(s.k,4,7)||!numeric(s.sample,0,30)||!numeric(s.host,0,1)||
         s.eligible!==(s.open?s.plans:0))return null;
      seen.add(s.id);
      totals[s.id]=total(s);
    }
    if(sum(rows,'host')>1)return null;
    const decision=engine.fromCounts(rows,totals,5);
    if(!rows.every(x=>x.open===decision.open.includes(x.id)))return null;
    const ids=new Set();
    for(const item of via){
      if(!complete(item)||typeof item.id!=='string'||!Object.hasOwn(routes,item.id)||ids.has(item.id))return null;
      ids.add(item.id);
    }
    if(cells.some(k=>label[k]!==sum(rows,k)||label[k]!==sum(via,k)))return null;
    return {zone:shops.zone,rows,via,label,lit:decision.open.length};
  }

  // 문구와 가게명은 배포 시 정한 값만 사용한다. 수신 문자열과 임의 속성을 붙이지 않는다.
  function html(shops,entries,now=Date.now()){
    const ok=checked(shops,entries);
    if(!ok||!Number.isSafeInteger(now)||now<0||now>4102444800000)return null;
    const {zone,rows,via,label,lit}=ok;
    const printed=fixedDate(now);
    const sample=sum(rows,'sample'),host=sum(rows,'host');
    const all=sample+host+label.plans;
    const percent=label.eligible?(100*label.confirmed/label.eligible).toFixed(1)+'%':'확인 대상 없음';
    const off=label.plans-label.eligible;
    const r=label.eligible?'대상 중 '+percent:percent;
    const counts=o=>`<td>${o.plans}</td><td>${o.eligible}</td><td>${o.confirmed}</td>`;
    const shopRows=rows.map(s=>{
      const name=geo.shopName({id:s.id,trade:s.trade},zone);
      const outcome=s.open?'연장':total(s)<s.m?'신청 부족':'이웃 부족';
      return `<tr><th scope="row">${name}</th><td>${total(s)} / ${s.m}</td><td>${s.k}</td><td class="${s.open?'lit':'rest'}">${outcome}</td>${counts(s)}</tr>`;
    }).join('');
    const viaRows=via.filter(x=>x.id!=='other'||x.plans).map(x=>`<tr><th scope="row">${routes[x.id]}</th>${counts(x)}</tr>`).join('');
    const stat=(k,v,h)=>`<div><span>${k}</span><strong>${v}<small>건</small></strong><p>${h}</p></div>`;
    const suffix=lit?'8곳 중 '+lit+'곳이 연장 조건을 채웠어요':'8곳 모두 평소대로 닫아요';
    const overall=lit?all+'건으로 결정했어요.':'총 '+all+'건이 모였지만 함께 열 다섯 곳이 남지 않았어요.';
    return `<!doctype html><html lang="ko"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>골목점등 · ${zone} 현장 체험 요약</title>
<style>${style}</style></head>
<body><main>
<header><div class="brand"><i aria-hidden="true"></i>골목점등</div><span>현장 체험 기록</span><span class="when">${printed} 저장 · 한국 시각</span></header>
<h1>${zone} ${suffix}</h1>
<p class="intro">${overall} 예시 ${sample}건, 진행자 ${host}건, 현장 손님 ${label.plans}건입니다.</p>
<section class="stats" aria-label="현장 손님 합계">
${stat('현장 신청',label.plans,'예시와 진행자 제외')}
${stat('확인 대상',label.eligible,'연장 가게에 한 신청')}
${stat('번호 확인',label.confirmed,r)}
</section>
<p class="explainer">${off?'미연장 가게의 현장 신청 '+off+'건은 확인 대상에서 뺐습니다. ':''}번호는 체험용입니다. 실제 방문과 결제는 확인하지 않았습니다.</p>
<h2>가게별 영업 결과</h2>
<p class="note">모인 신청과 필요한 신청을 비교하고, 조건에 맞는 이웃이 남았는지 다시 셉니다.</p>
<table class="shops" aria-label="가게별 신청과 결정">
<thead><tr><th scope="col">가상 가게</th><th scope="col">신청 / 목표</th><th scope="col">필요 이웃</th><th scope="col">결정</th><th scope="col">현장</th><th scope="col">대상</th><th scope="col">확인</th></tr></thead>
<tbody>${shopRows}</tbody><tfoot><tr><th scope="row">합계</th><td>${all}건</td><td>—</td><td>${lit}곳 연장</td>${counts(label)}</tr></tfoot></table>
<h2>초대 경로별 현장 신청</h2>
<p class="note">한 탭에서 처음 신청한 경로입니다. 가게를 바꾸면 한 건을 유지하고 취소하면 뺍니다.</p>
<table class="sources" aria-label="초대 경로별 합계">
<thead><tr><th scope="col">경로</th><th scope="col">현장 신청</th><th scope="col">확인 대상</th><th scope="col">번호 확인</th></tr></thead>
<tbody>${viaRows}</tbody><tfoot><tr><th scope="row">합계</th>${counts(label)}</tr></tfoot></table>
<section class="next"><h2>상인회와 다음에 확인할 일</h2>
<p>실제로 더 연 시간, 취소와 환불을 뺀 결제, 인건비와 추가 비용, 민원과 재참여 의사를 따로 기록합니다.</p></section>
<footer><span>가상 점포 체험 · 중복 참여 가능 · 실제 영업 실적과 분리</span><span class="hint">인쇄는 Ctrl+P 또는 ⌘P</span></footer>
</main></body></html>`;
  }
  const style=`
*{box-sizing:border-box}
body{margin:0;padding:32px 20px;background:#edf1f5;color:#1d2b3b;font:15px/1.55 'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif;letter-spacing:-.02em;word-break:keep-all;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
p,h1,h2{margin:0}
main{max-width:866px;margin:auto;background:white;padding:42px 52px;border-radius:18px;box-shadow:0 12px 30px #2036500c}
header,footer,.brand{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px}
header{padding-bottom:15px;border-bottom:2px solid #1d2b3b;font-size:14px;font-weight:600}
.brand{font-size:20px;gap:9px;font-weight:800;letter-spacing:-.05em}
.brand i{position:relative;display:inline-block;width:19px;height:13px;border:2px solid;border-top:none;border-radius:0 0 3px 3px;margin:3px 2px 0}
.brand i:before{position:absolute;content:'';inset:-5px -4px auto;background:#edb95f;border-radius:4px 4px 2px 2px;height:8px;border-bottom:1px solid #b0833a}
.brand i:after{content:'';position:absolute;left:5px;bottom:0;height:6px;width:5px;background:#1d2b3b}
.when{margin-left:auto;font-size:13px;color:#506071;font-weight:500}
h1{font-size:clamp(23px,4vw,30px);line-height:1.35;letter-spacing:-.045em;margin:24px 0 6px}
.intro,.note,.explainer,footer{color:#455567}
.stats{margin:23px 0 10px;border-radius:13px;background:#1d2b3b;color:white;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:20px 0}
.stats>div{padding:0 24px;border-left:1px solid #536375}
.stats>div:first-child{border:0}
.stats span{font-weight:650}
.stats strong{display:block;font-size:32px;font-weight:700;line-height:1.4;margin:1px 0}
.stats small{font-size:.54em;font-weight:600;margin-left:3px}
.stats>div:last-child strong{color:#ffda96}
.stats p{font-size:13px;color:#e3edf4}
.explainer,.note,footer{font-size:14px}
h2{font-size:19px;line-height:1.4;margin:26px 0 3px;letter-spacing:-.036em}
table{border-collapse:collapse;width:100%;margin-top:10px;text-align:right;table-layout:fixed;font-size:14px}
th,td{border-bottom:1px solid #dde3ea;padding:7px 8px;vertical-align:middle}
th:first-child{text-align:left}
thead th{font-size:13px;color:#374b5c;background:#f0f4f7;border-top:1px solid #9aaabd}
.shops thead th:first-child{width:22%}
.shops thead th:nth-child(2){width:18%}
.shops thead th:nth-child(3){width:13%}
.shops thead th:nth-child(4){width:17%}
.sources thead th:first-child{width:37%}
tfoot{font-weight:700;background:#f7f9fb}
tfoot :is(td,th){border-bottom:1px solid #9aaabd}
.lit{font-weight:700;color:#724300}
.lit:before{content:"●";color:#a26009;font-size:.77em;margin-right:4px}
.rest{color:#536475}
.next{border:1px solid #e4dccd;background:#fffbf3;padding:15px 18px;margin-top:24px;border-radius:10px}
.next h2{font-size:16px;margin:0 0 5px}
.next p{font-size:14px}
footer{margin-top:16px;justify-content:space-between;font-size:13px}
@media screen and (max-width:740px){
 body{padding:0}main{border-radius:0;box-shadow:none;padding:24px 16px}
 header{gap:5px 12px}.when{margin:0;width:100%}
 .stats{padding:14px 0}.stats>div{padding:0 10px}.stats strong{font-size:26px}
 .stats span{font-size:14px}.stats p{font-size:12px}
 .shops, .shops tbody,.shops tr,.shops tfoot{display:block}
 .shops thead{position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden}
 .shops tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));position:relative;border-top:1px solid #c7d0da;padding:12px 0 8px;gap:5px 0}
 .shops tr th,.shops tr td{padding:0;text-align:left;border:0}
 .shops tr th{grid-column:1/3;font-size:16px}
 .shops td:nth-child(4){grid-row:1;grid-column:3/4;text-align:right}
 .shops td:nth-child(2){grid-column:1/3}
 .shops td:nth-child(3){grid-column:3;text-align:right}
 .shops td:nth-child(5){grid-column:1}
 .shops td:nth-child(n+5){background:#f1f5f8;padding:5px 6px;margin-top:2px}
 .shops td:before{font-weight:500;color:#4e5c68;font-size:13px;margin-right:5px}
 .shops td:nth-child(2):before{content:"신청 / 목표"}
 .shops td:nth-child(3):before{content:"필요 이웃"}
 .shops td:nth-child(5):before{content:"현장"}
 .shops td:nth-child(6):before{content:"대상"}
 .shops td:nth-child(7):before{content:"확인"}
 .shops tfoot td:nth-child(2):before{content:"전체 신청"}
 .shops tfoot td:nth-child(3){display:none}
 .shops tfoot{background:white}
 .sources td,.sources th{padding:9px 3px}
 .sources thead th:first-child{width:28%}
 .hint{display:none}
}
@page{size:A4 portrait;margin:13mm 14mm}
@media print{
 html,body{background:white;margin:0;padding:0;color:#172434;font-size:10pt;line-height:1.4}
 main{margin:0;padding:0;max-width:none;border:0;box-shadow:none}
 .hint{display:none}
 header{font-size:10pt;padding-bottom:9px}.brand{font-size:14pt}.when{font-size:9pt}
 h1{font-size:19pt;margin:14px 0 4px}h2{font-size:13pt;margin:16px 0 3px}
 .stats{margin:14px 0 6px;border:1px solid #8295a7;padding:10px 0;color:#18293c;background:#eef3f7}
 .stats>div{border-color:#a4b3c1;padding:0 17px}
 .stats strong{font-size:18pt}
 .stats>div:last-child strong{color:#734200}
 .stats p,.note,.explainer,.next p{color:#3a4c5e;font-size:9pt}
 table{margin-top:7px;font-size:10pt}thead th{font-size:9pt}
 th,td{padding:5px 7px}
 .next{margin-top:15px;padding:9px 13px}.next h2{font-size:11pt;margin:0 0 3px}
 footer{margin-top:10px;font-size:8.5pt}
}`;
  A.roomPaper=Object.freeze({html});
  if(typeof module!=='undefined')module.exports=A.roomPaper;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/language.js */
// 손님 화면의 언어만 바꾼다. 역과 가게의 키, 인원, 비용, 방 통신에는 번역문을 쓰지 않는다.
(function(A){
  'use strict';
  const geo=A.geo||(typeof require==='function'&&require('./geo.js'));
  const key='night:unified:language:guest:1'+(typeof window!=='undefined'&&typeof URLSearchParams!=='undefined'&&new URLSearchParams(window.location?.search||'').get('present')==='1'?':stage':'');
  function create(storage) {
    let choice=false,enabled=false,canSwitch=false;
    try{choice=storage?.getItem(key)==='en'}catch{}
    return {
      get english(){return enabled;},
      get switchable(){return canSwitch;},
      choose(english){
        choice=!!english;
        try{storage?.setItem(key,choice?'en':'ko')}catch{}
      },
      sync(screen,view){
        const eligible=!view?.owner&&view?.room?.mode!=='host'&&(
          ['browse','play','waiting','result'].includes(screen)||(screen==='report'&&view.room?.mode==='guest'));
        canSwitch=eligible&&screen!=='play';
        enabled=eligible&&choice;
        return enabled;
      }
    };
  }
  const names={
    '성수역':['Ongi Coffee','Sodam Cake','Dajeong Shop','Corner Coffee','Bandal Bakery','Oneul Snacks','Geurim Paper','Chorok Cafe'],
    '뚝섬역':['Yeoul Coffee','Pogeun Sweets','Moon Paper','Dujan Cafe','Noeul Bread','Boreum Diner','Sanchaek Shop','Namu Coffee'],
    '서울숲역':['Solip Coffee','Hanip Cake','Sagak Paper','Ohu Cafe','Saebom Bakery','Doran Snacks','Soso Shop','Shade Coffee']
  };
  const categories={all:'All',cafe:'Cafe',dessert:'Dessert',food:'Food',goods:'Shop'};
  const station=zone=>geo.roman[zone]||'Seongsu';
  function shop(place,zone){
    if(!place||!Object.hasOwn(names,zone))return '';
    const label=names[zone][place.id.charCodeAt(0)-65]||'';
    const suffix={dessert:'Bakery',food:'Diner',goods:'Shop'}[place.trade];
    return place.id==='A'&&suffix?label.replace(/Coffee$/,suffix):label;
  }
  function short(reason){
    if(!reason||!Number.isFinite(reason.have)||!Number.isFinite(reason.need))return '';
    const n=reason.need-reason.have;
    if(n<=0||!['shops','pledges'].includes(reason.reason))return '';
    return n+' more '+(reason.reason==='shops'?'shop':'guest')+(n===1?'':'s')+' needed';
  }
  const judge={
    round:n=>'Round '+n,
    checking:n=>'Checking '+n+(n===1?' shop':' shops'),
    allOk:n=>'All '+n+' can stay open late.',
    none:'No shops left for late hours.'
  };
  const room={
    connecting:'Connecting to the host…',
    waitTitle:'Waiting for the host',
    alone:'Try on your own',
    lost:'Reconnecting. Your last request is saved.',
    gone:'The host has left.',
    goneBody:'This room is closed. Scan the host’s new QR code to join.',
    early:'The host will open the list when the demo starts.',
    missed:'The host did not receive your change. Check the list and try again.',
    waitReport:'The host will share the next step.'
  };
  let storage;
  try{storage=globalThis.sessionStorage}catch{}
  A.language=Object.assign(create(storage),{create,station,categories,shop,short,judge,room});
  if(typeof module!=='undefined')module.exports=A.language;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/discovery.js */
// 가상 가게 24곳의 시연용 예시. 실제 고객·후기·결제 기록이 아니며 영업 결정에 쓰지 않는다.
(function(A){
  'use strict';
  const G=A.geo;
  const profiles=new Map();
  const sample={
    '성수역':[
      [4.8,186,171,'조용한 대화 · 라테 · 혼자 작업','Quiet · Latte · Study','라떼 아메리카노 카공 콘센트 대화 chat study solo americano'],
      [4.7,123,104,'딸기 케이크 · 포장','Strawberry cake · To go','생일 디저트 선물 데이트 takeout gift date'],
      [4.8,92,85,'선물 · 엽서 · 소품','Gifts · Postcards','문구 기념품 잡화 souvenir stationery'],
      [4.9,18,12,'필터 커피 · 데이트','Filter coffee · Date','핸드드립 원두 둘이 드립 pour-over beans'],
      [4.6,202,159,'소금빵 · 쿠키 · 포장','Salt bread · Cookies','베이커리 빵집 제과 선물 bakery gift'],
      [4.7,146,129,'숯불구이 김밥 · 떡볶이 · 혼밥','Charcoal BBQ gimbap · Tteokbokki','분식 숯불고기 고기 고깃집 숯불구이김밥 그릴 바비큐 튀김 어묵 포장 매운 식사 kimbap bunsik snacks solo grill bbq'],
      [4.5,83,66,'문구 · 스티커 · 선물','Stationery · Stickers','기념품 엽서 소품 gifts souvenirs'],
      [4.6,71,63,'말차 · 조용한 · 차','Matcha · Quiet · Tea','녹차 대화 차분한 티 tea']
    ],
    '서울숲역':[
      [4.7,222,182,'창가 · 라테 · 데이트','Window seats · Latte','라떼 전망 산책 뷰 date view'],
      [4.9,37,32,'치즈 케이크 · 선물','Cheesecake · Gifts','크림 생일 케익 포장 cake birthday'],
      [4.7,82,70,'문구 · 노트 · 선물','Stationery · Notebooks','스티커 소품 엽서 기념품 gifts'],
      [4.6,132,117,'조용한 · 카공 · 드립','Quiet · Study · Drip','혼자 작업 핸드드립 아메리카노 americano solo'],
      [4.8,155,142,'마들렌 · 쿠키 · 포장','Madeleines · Cookies','선물 베이커리 빵집 제과 bakery gift'],
      [4.6,201,167,'떡볶이 · 어묵 · 분식','Tteokbokki · Fish cakes','순대 매운 김밥 간식 혼밥 gimbap kimbap snacks bunsik solo'],
      [4.6,106,94,'소품 · 향초 · 선물','Candles · Gifts','기념품 향수 작가 souvenir'],
      [4.9,65,52,'조용한 · 디카페인','Quiet · Decaf','아메리카노 혼자 대화 solo americano']
    ],
    '뚝섬역':[
      [4.8,173,156,'핸드드립 · 조용한','Pour-over · Quiet','혼자 아메리카노 카공 작업 study solo americano'],
      [4.5,139,100,'쿠키 · 스콘 · 포장','Cookies · Scones','과자 베이커리 선물 bakery gifts'],
      [4.8,49,40,'문구 · 엽서 · 선물','Postcards · Gifts','노트 소품 스티커 stationery'],
      [4.7,96,77,'라테 · 디카페인','Latte · Decaf','라떼 데이트 차 대화 date tea'],
      [4.7,259,201,'소금빵 · 샌드위치','Salt bread · Sandwich','빵집 베이커리 포장 간식 bakery'],
      [4.8,131,116,'덮밥 · 우동 · 혼밥','Rice bowls · Udon','저녁 식사 국수 한식 solo dinner noodles'],
      [4.4,57,41,'꽃 · 소품 · 선물','Flowers · Gifts','기념품 꽃다발 잡화 souvenir'],
      [4.5,117,94,'카공 · 아메리카노','Study · Americano','혼자 조용한 작업 콘센트 solo quiet']
    ]
  };
  const aliases={cafe:'커피 카페 다방 cafe coffee espresso 음료 술없이2차',dessert:'디저트 간식 dessert sweets 술없이2차',goods:'소품점 선물 잡화 gifts shop',food:'식당 식사 음식 밥집 저녁 야식 dinner food meal'};
  const clean=t=>String(t||'').normalize('NFKC').toLowerCase().replace(/café/g,'cafe').replace(/케익/g,'케이크').replace(/라떼/g,'라테').replace(/조용(?:하게|한|히|하다|함)?/g,'조용').replace(/떡복이/g,'떡볶이').replace(/\s+/g,' ').trim();
  for(const [zone,rows] of Object.entries(sample))rows.forEach(([rating,count,verified,ko,en,tags],i)=>{
    const trade=['cafe','dessert','goods','cafe','dessert','food','goods','cafe'][i];
    profiles.set(zone+'/'+('ABCDEFGH'[i]),Object.freeze({demo:true,trade,rating,count,verified,ko,en,tags}));
  });
  function profile(p){
    const s=profiles.get(p.key);
    return s&&s.trade===p.trade?s:null;
  }
  function parse(input){
    const q=String(input||'').normalize('NFKC').trim().slice(0,64).replace(/\s+/g,' ');
    for(const [area,name] of Object.entries(G.roman)){
      for(const prefix of [area,area.slice(0,-1),name+' Station',name]){
        if(q.toLowerCase().startsWith(prefix.toLowerCase()+' '))return {station:area,term:q.slice(prefix.length).trim()};
      }
    }
    return {station:'',term:q};
  }
  // 사람이 원하는 상황으로도 찾을 수 있게 붙여 쓴 표현만 동의어로 묶는다.
  function keywords(text){
    return clean(text).replace(/[#＃]+/g,' ').replace(/추천해\s*줘/g,' ')
      .replace(/술\s*없(?:는|이)\s*(?:2|이)차/g,' 술없이2차 ')
      .replace(/조용(대화|카페)/g,'조용 $1').replace(/혼자(작업|공부)/g,'혼자 $1')
      .replace(/(?:늦은\s*밤|밤|심야)\s*(카페|디저트)/g,'$1')
      .replace(/감성\s*소품/g,'소품').replace(/공부/g,'작업')
      .split(/\s+/).filter(w=>w&&!['맛집','추천','가게','근처','추천순','best','nearby'].includes(w));
  }
  function match(p,term){
    const s=profile(p);
    const words=keywords(term);
    if(!words.length)return !term||!!s;
    const labels=[G.shopName(p,p.zone),A.language.shop(p,p.zone),aliases[p.trade],s?.ko,s?.en,s?.tags];
    const fields=labels.filter(Boolean).map(v=>clean(v).replace(/\s*·\s*/g,' '));
    const joined=fields.join(' ');
    return words.every(w=>joined.includes(w))||fields.some(f=>f.replace(/\s/g,'').includes(words.join('')));
  }
  // 평점에 4점 리뷰 20개만큼 사전 가중. 수량은 200개에서 포화시켜 큰 가게의 쏠림을 줄인다.
  function score(s){
    if(!s||!s.count)return 0;
    const quality=(s.rating*s.count+4*20)/(s.count+20);
    return .5*quality/5+.3*(s.verified/s.count)+.2*Math.min(1,Math.log1p(s.count)/Math.log(201));
  }
  function rank(points,method='best'){
    const value=s=>method==='rating'?s?.rating||0:method==='many'?s?.count||0:method==='near'?0:score(s);
    return points.slice().sort((a,b)=>{
      const x=profile(a),y=profile(b);
      return value(y)-value(x)||(method==='near'?0:score(y)-score(x))||a.dist-b.dist||(a.key<b.key?-1:a.key>b.key?1:0);
    });
  }
  // 이번 단독 체험의 메모리 안에만 둔다. 입력 중 글자·검색어·좌표·타인의 신청은 수집하지 않는다.
  function tracker(){
    let searches=0,empty=0,pending='',arrivals=0;
    return {
      search(hits){searches++;if(!hits)empty++;},
      request(key,fromHits){if(!arrivals)pending=fromHits&&searches?key:'';},
      cancel(){pending='';},
      arrive(key){if(key&&pending===key){arrivals=1;pending='';}},
      summary:()=>({searches,empty,requests:pending?1:arrivals,arrivals}),
      reset(){searches=empty=arrivals=0;pending='';}
    };
  }
  A.discovery={keywords,profile,match,parse,score,rank,tracker,activity:tracker()};
  if(typeof module!=='undefined')module.exports=A.discovery;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/streets.js */
// © OpenStreetMap contributors, ODbL 1.0 https://www.openstreetmap.org/copyright
globalThis.Alley=globalThis.Alley||{};
globalThis.Alley.streetData={"source":"© OpenStreetMap contributors","license":"ODbL 1.0","url":"https://www.openstreetmap.org/copyright","osmTimestamp":"2026-12-16T21:21:18Z","bbox":[127.022,37.517,127.092,37.565],"scale":100000,"ways":[[0,"",12702200,3756362,12702348,3756338,12702387,3756334,12702417,3756342],[0,"",12702200,3752041,12702223,3752053,12702294,3752060],[0,"",12702315,3751933,12702200,3751887],[0,"",12702200,3752770,12702294,3752902,12702441,3753096,12702465,3753142,12702492,3753160,12702705,3753211],[0,"",12702200,3752101,12702214,3752108],[0,"",12702200,3751787,12702495,3751909],[0,"",12702200,3754886,12702252,3754890,12702282,3754883,12702303,3754871,12702382,3754862,12702440,3754861,12702489,3754846,12702505,3754847,12702559,3754870],[0,"",12702231,3752005,12702200,3751990],[0,"",12702200,3751838,12702254,3751861],[0,"",12702839,3752645,12702247,3752349,12702200,3752324],[0,"",12702200,3752463,12702232,3752424],[0,"",12702200,3755095,12702207,3755090,12702221,3755088,12702245,3755100,12702338,3755086,12702390,3755067,12702451,3755037,12702495,3755021,12702520,3755006,12702529,3754988,12702527,3754958,12702540,3754938,12702560,3754921,12702570,3754905,12702569,3754890,12702557,3754864,12702561,3754841,12702569,3754825],[0,"",12702200,3755255,12702265,3755247,12702290,3755232,12702291,3755226,12702243,3755097,12702249,3755067],[0,"",12702426,3756209,12702364,3756209,12702353,3756202,12702335,3756141,12702319,3756130,12702217,3756130,12702200,3756136],[0,"",12702200,3752252,12702270,3752211],[0,"",12702200,3752664,12702233,3752680],[0,"",12702206,3756447,12702200,3756448],[0,"",12702200,3756324,12702297,3756307,12702391,3756301],[0,"",12702200,3754985,12702253,3754983],[0,"",12702373,3755567,12702373,3755539,12702375,3755532,12702410,3755500,12702408,3755486,12702341,3755439,12702336,3755433,12702335,3755416,12702329,3755408,12702318,3755402,12702200,3755406],[0,"",12702200,3754768,12702224,3754766],[0,"",12702401,3756457,12702200,3756495],[0,"",12702200,3754923,12702245,3754975,12702273,3754997],[0,"",12702200,3752169,12702204,3752171],[0,"",12702200,3754723,12702247,3754737],[0,"",12702200,3751937,12702239,3751953],[0,"",12702200,3756297,12702285,3756282],[0,"",12702200,3756264,12702268,3756256],[0,"",12702261,3751812,12702200,3752201],[0,"",12702200,3756346,12702263,3756334,12702258,3756314],[0,"",12702384,3752492,12702200,3752721],[0,"",12702273,3754532,12702200,3754533],[0,"",12702285,3756265,12702200,3756222],[0,"",12702200,3756424,12702222,3756500],[0,"",12702305,3756218,12702259,3756201,12702226,3756207,12702200,3756217],[0,"",12702200,3752198,12702236,3752200],[0,"",12702274,3752182,12702203,3752177],[0,"",12702278,3752162,12702207,3752158],[0,"",12702363,3754497,12702290,3754435,12702259,3754435,12702240,3754462,12702240,3754491,12702209,3754491],[0,"",12702213,3752118,12702247,3752121],[0,"",12702213,3752789,12702223,3752785,12702380,3752865],[0,"",12703410,3752073,12703088,3751971,12702803,3751872,12702391,3751700],[0,"",12702266,3752638,12702276,3752643,12702239,3752689,12702229,3752684],[0,"",12702231,3754890,12702224,3754866,12702222,3754834,12702228,3754811,12702220,3754770,12702242,3754748,12702247,3754737],[0,"",12702235,3751802,12702275,3751735],[0,"",12702249,3751700,12702236,3751719],[0,"",12703373,3756500,12703626,3756470],[0,"",12702242,3754891,12702248,3754908,12702244,3754910,12702277,3754953,12702291,3754998],[0,"",12702277,3754953,12702256,3754962,12702243,3754973],[0,"",12702247,3754737,12702315,3754773,12702336,3754795,12702343,3754816],[0,"",12702247,3754737,12702266,3754706,12702280,3754694,12702307,3754684],[0,"",12702248,3754908,12702263,3754907,12702296,3754925,12702307,3754934],[0,"",12702249,3755067,12702256,3755061,12702268,3755036,12702271,3755019],[0,"",12702249,3755067,12702294,3755061,12702335,3755046,12702382,3755012,12702417,3754995,12702443,3754972,12702462,3754949,12702457,3754919],[0,"",12702282,3752828,12702251,3752812,12702250,3752798],[0,"",12702262,3752258,12702337,3752266],[0,"",12702271,3752058,12702278,3752011,12702303,3752011],[0,"",12702271,3755019,12702336,3755022,12702384,3755070],[0,"",12702271,3755019,12702275,3755013,12702273,3754997],[0,"",12702273,3754997,12702293,3754998,12702357,3754977,12702376,3754969,12702400,3754939,12702412,3754931,12702457,3754919,12702497,3754916,12702543,3754936],[0,"",12702273,3754532,12702299,3754535,12702300,3754554,12702310,3754560,12702318,3754558],[0,"",12702316,3754456,12702280,3754478,12702274,3754487,12702273,3754532],[0,"",12702273,3752629,12702518,3752749],[0,"",12702274,3756231,12702289,3756238,12702282,3756262],[0,"",12702276,3752643,12702289,3752650],[0,"",12702277,3751755,12702287,3751740,12702315,3751733,12702390,3751701,12702391,3751700],[0,"",12702317,3754656,12702312,3754647,12702281,3754632,12702286,3754605,12702277,3754596],[0,"",12702293,3754876,12702282,3754862,12702279,3754819],[0,"",12702280,3754435,12702280,3754408,12702312,3754383],[0,"",12702280,3752147,12702355,3752156],[0,"",12702283,3752617,12702490,3752720,12702501,3752719,12702535,3752675],[0,"",12702285,3755776,12702419,3755780,12702430,3755795,12702450,3755802,12702528,3755802,12702560,3755817,12702591,3755844,12702611,3755868,12702626,3755900,12702713,3755984,12702724,3755988,12702752,3755989,12702819,3756025,12702804,3756050],[0,"",12702298,3756346,12702288,3756309,12702285,3756265],[0,"",12702285,3756265,12702305,3756218],[0,"",12702329,3754920,12702321,3754915,12702302,3754890,12702287,3754880],[0,"",12702296,3754874,12702391,3754950],[0,"",12702321,3756304,12702320,3756257,12702327,3756238,12702337,3756224,12702336,3756219,12702313,3756213,12702305,3756218],[0,"",12702305,3751995,12702427,3752043,12702453,3752043,12702482,3752049,12702527,3752049,12702552,3752063,12702568,3752068,12702684,3752132],[0,"",12702307,3755091,12702380,3755222,12702368,3755296],[0,"",12702309,3754970,12702324,3754989],[0,"",12702342,3752226,12702310,3752442],[0,"",12702344,3752909,12702312,3752893],[0,"",12702312,3751951,12702540,3751974,12702559,3751975,12702583,3751969,12702809,3752066],[0,"",12702313,3754944,12702359,3754926],[0,"",12702562,3754919,12702528,3754891,12702500,3754886,12702447,3754886,12702417,3754896,12702358,3754885,12702321,3754894],[0,"",12702634,3752608,12702503,3752766,12702443,3752785,12702322,3752937],[0,"",12702322,3756063,12702427,3756066,12702456,3756084],[0,"",12702322,3752568,12702567,3752690],[0,"",12702322,3751891,12702394,3751899],[0,"",12702327,3752770,12702405,3752808,12702440,3752763],[0,"",12702328,3752323,12702449,3752384,12702475,3752394],[0,"",12702529,3752624,12702390,3752557,12702372,3752580,12702330,3752559],[0,"",12702471,3752777,12702331,3752708],[0,"",12702333,3755022,12702346,3755008,12702395,3754978,12702418,3754953,12702432,3754947,12702454,3754942,12702476,3754945,12702527,3754958],[0,"",12702411,3756140,12702388,3756130,12702341,3756076],[0,"",12702342,3752073,12702367,3752081,12702385,3752055,12702359,3752043],[0,"",12702734,3752351,12702613,3752356,12702359,3752228,12702342,3752226],[0,"",12702355,3752156,12702342,3752226],[0,"",12702346,3754772,12702363,3754790,12702377,3754815,12702394,3754791],[0,"",12702399,3752965,12702351,3752940],[0,"",12702575,3752267,12702355,3752156],[0,"",12702408,3751810,12702400,3751870,12702370,3752020,12702332,3752096,12702333,3752117,12702339,3752132,12702355,3752156],[0,"",12702355,3752156,12702434,3752047,12702495,3751909],[0,"",12702362,3752991,12702384,3752983,12702442,3752914],[0,"",12702432,3754500,12702403,3754505,12702363,3754497],[0,"",12702394,3754791,12702326,3754727,12702316,3754712,12702307,3754684,12702317,3754656,12702326,3754647,12702333,3754630,12702328,3754576,12702341,3754534,12702343,3754506,12702363,3754497],[0,"",12702363,3754497,12702368,3754489,12702406,3754499,12702429,3754494],[0,"",12702403,3756453,12702390,3756444,12702380,3756425,12702369,3756420],[0,"",12702457,3751746,12702369,3751710],[0,"",12702501,3752944,12702370,3752878],[0,"",12702374,3755598,12702408,3755601],[0,"",12702374,3755057,12702422,3755026,12702443,3755003,12702464,3754994,12702471,3754970,12702452,3754961],[0,"",12702381,3755952,12702398,3755960,12702416,3755956],[0,"",12702470,3755740,12702452,3755732,12702406,3755728,12702394,3755715,12702371,3755621,12702381,3755567],[0,"",12702416,3755956,12702394,3755975,12702384,3756000],[0,"",12702575,3752267,12702400,3752487,12702384,3752492],[0,"",12702384,3752492,12702407,3752491,12702492,3752471,12702828,3752457],[0,"",12702390,3756500,12702396,3756496,12702438,3756430],[0,"",12702389,3755699,12702409,3755694,12702424,3755678,12702431,3755676],[0,"",12702390,3752976,12702443,3753001,12702454,3752987,12702402,3752961],[0,"",12702408,3754815,12702401,3754799,12702394,3754791],[0,"",12702394,3754791,12702516,3754656,12702563,3754619,12702574,3754619,12702580,3754624],[0,"",12702396,3754504,12702397,3754539],[0,"",12702398,3752247,12702467,3752162],[0,"",12702405,3754777,12702507,3754771,12702535,3754767,12702561,3754758],[0,"",12702540,3752900,12702406,3752832],[0,"",12702408,3755601,12702454,3755601],[0,"",12702408,3755601,12702407,3755614,12702427,3755641,12702431,3755676],[0,"",12702453,3752129,12702448,3752131,12702408,3752182],[0,"",12702408,3752084,12702439,3752100,12702463,3752143,12702479,3752154,12702655,3752243,12702751,3752239],[0,"",12702412,3752432,12702449,3752384],[0,"",12702416,3755956,12702439,3755937,12702453,3755931,12702467,3755928,12702500,3755932,12702535,3755944,12702597,3755983,12702679,3756027],[0,"",12702416,3752139,12702442,3752105],[0,"",12702423,3754880,12702424,3754851,12702419,3754815],[0,"",12702425,3752261,12702464,3752211],[0,"",12702557,3756338,12702540,3756342,12702534,3756353,12702515,3756357,12702490,3756342,12702458,3756353,12702425,3756359],[0,"",12702426,3751798,12702468,3751733,12702504,3751700],[0,"",12702427,3756201,12702469,3756194,12702516,3756167],[0,"",12702431,3755676,12702461,3755675],[0,"",12702444,3752629,12702469,3752595],[0,"",12702487,3751925,12702459,3751916,12702448,3751967],[0,"",12702513,3752050,12702519,3752073,12702452,3752121],[0,"",12702454,3755601,12702459,3755603,12702461,3755608,12702461,3755634,12702479,3755644,12702466,3755647,12702464,3755683],[0,"",12702457,3755734,12702464,3755693,12702456,3755653,12702454,3755601],[0,"",12702455,3752206,12702528,3752112,12702601,3752033,12702629,3751991],[0,"",12702456,3752418,12702763,3752407],[0,"",12702468,3756094,12702456,3756084],[0,"",12702456,3756084,12702472,3756083],[0,"",12702456,3751994,12702522,3752011],[0,"",12702457,3752278,12702496,3752227],[0,"",12702671,3755847,12702637,3755829,12702617,3755801,12702598,3755784,12702530,3755756,12702472,3755752,12702466,3755749],[0,"",12702486,3756072,12702492,3756064,12702532,3756034,12702531,3756026,12702495,3756000,12702484,3755998,12702476,3756001,12702475,3756013],[0,"",12702482,3756107,12702475,3756098],[0,"",12702577,3755204,12702554,3755224,12702517,3755236,12702529,3755283,12702525,3755302,12702517,3755315,12702497,3755331,12702499,3755365,12702507,3755387,12702507,3755423,12702494,3755444,12702491,3755496,12702486,3755514,12702476,3755525],[0,"",12702478,3756083,12702486,3756072],[0,"",12702821,3756466,12702783,3756383,12702748,3756354,12702738,3756335,12702732,3756300,12702702,3756220,12702554,3756219,12702538,3756211,12702512,3756210,12702490,3756199,12702479,3756189],[0,"",12702482,3756107,12702483,3756133,12702488,3756155],[0,"",12702484,3756095,12702482,3756107],[0,"",12702486,3756072,12702485,3756088],[0,"",12702524,3752242,12702486,3752293],[0,"",12702486,3755514,12702476,3755397,12702478,3755372,12702489,3755346,12702498,3755341],[0,"",12702489,3751714,12702662,3751787],[0,"",12702489,3752771,12702468,3752796,12702545,3752836],[0,"",12702494,3751912,12702534,3751939],[0,"",12702495,3751909,12702521,3751857],[0,"",12702504,3752082,12702520,3752105,12702534,3752118,12702664,3752184,12702815,3752179],[0,"",12702587,3753185,12702592,3753171,12702508,3753151],[0,"",12702683,3753337,12702627,3753312,12702551,3753253,12702494,3753182,12702509,3753175,12702514,3753166],[0,"",12702514,3752754,12702667,3752832],[0,"",12702516,3756167,12702509,3756152,12702501,3756110,12702506,3756082,12702514,3756066,12702588,3756027,12702619,3756024,12702625,3756019,12702646,3756021,12702665,3756031,12702679,3756027],[0,"",12702516,3756167,12702565,3756165,12702587,3756175,12702596,3756188,12702597,3756210],[0,"",12702684,3755357,12702643,3755343,12702517,3755392],[0,"",12702677,3755113,12702676,3755141,12702655,3755162,12702650,3755230,12702702,3755324,12702684,3755357,12702668,3755408,12702628,3755431,12702635,3755462,12702534,3755505,12702522,3755537,12702520,3755564],[0,"",12702523,3752020,12702564,3752023],[0,"",12702559,3751975,12702571,3751996,12702574,3752012,12702562,3752027,12702561,3752046,12702527,3752049,12702522,3752011,12702526,3751972],[0,"",12702563,3752133,12702527,3752179],[0,"",12702529,3753099,12702708,3753141],[0,"",12702530,3755756,12702524,3755739,12702533,3755725,12702534,3755679,12702530,3755653,12702535,3755626,12702617,3755654,12702764,3755727,12702671,3755847,12702679,3755867,12702699,3755897,12702755,3755923,12702817,3755918,12702851,3755928,12702875,3755914,12702889,3755898,12702890,3755885,12702853,3755812,12702785,3755737,12702764,3755727,12702808,3755669],[0,"",12702530,3755653,12702561,3755669],[0,"",12702534,3751939,12702540,3751974],[0,"",12702534,3751939,12702562,3751874],[0,"",12702652,3755191,12702570,3755226,12702551,3755242,12702550,3755294,12702530,3755332,12702518,3755341,12702513,3755350,12702521,3755424,12702520,3755435,12702502,3755471,12702504,3755479,12702524,3755500,12702534,3755505],[0,"",12702535,3755626,12702535,3755610,12702566,3755610,12702603,3755626,12702591,3755645],[0,"",12702579,3751779,12702535,3751845],[0,"",12702536,3751735,12702560,3751700],[0,"",12702536,3753086,12702566,3753094,12702562,3753107],[0,"",12702540,3753187,12702576,3753225,12702693,3753249,12702927,3753307],[0,"",12702647,3752822,12702672,3752788,12702542,3752721],[0,"",12702591,3756392,12702553,3756389,12702545,3756365],[0,"",12702613,3752356,12702617,3752467,12702546,3752563],[0,"",12702579,3756448,12702549,3756447,12702549,3756453],[0,"",12702725,3755452,12702685,3755461,12702635,3755478,12702580,3755504,12702565,3755523,12702552,3755553,12702549,3755567],[0,"",12702553,3754740,12702598,3754741,12702609,3754731],[0,"",12702555,3755977,12702568,3755965],[0,"",12702573,3752683,12702538,3752664,12702538,3752652,12702555,3752631],[0,"",12702556,3752194,12702615,3752124],[0,"",12702557,3756338,12702564,3756342,12702605,3756330,12702732,3756303,12702775,3756326],[0,"",12702724,3756276,12702581,3756300,12702557,3756322,12702557,3756338],[0,"",12702879,3754894,12702850,3754929,12702773,3754981,12702651,3755058,12702623,3755068,12702579,3755097,12702558,3755104],[0,"",12703012,3751700,12703073,3751718],[0,"",12702561,3755767,12702577,3755748,12702611,3755763],[0,"",12702565,3756165,12702586,3756152,12702603,3756125],[0,"",12702565,3755459,12702582,3755484],[0,"",12702585,3756400,12702578,3756456,12702567,3756476,12702571,3756500],[0,"",12702571,3756471,12702581,3756460,12702594,3756377,12702619,3756369,12702630,3756402,12702646,3756400,12702656,3756413,12702588,3756414],[0,"",12702575,3751751,12702610,3751700],[0,"",12702575,3752267,12702647,3752303,12702822,3752296],[0,"",12702789,3751999,12702770,3752016,12702718,3752092,12702575,3752267],[0,"",12702674,3753293,12702663,3753293,12702619,3753266,12702590,3753246,12702576,3753225],[0,"",12702577,3755204,12702588,3755211,12702642,3755186,12702645,3755123,12702651,3755117,12702677,3755113,12702736,3755113,12702733,3755267,12702682,3755287],[0,"",12702651,3755058,12702652,3755095,12702602,3755136,12702587,3755194,12702577,3755204],[0,"",12702579,3753130,12702689,3753156,12702671,3753204],[0,"",12702580,3756435,12702546,3756434,12702550,3756418,12702558,3756418,12702559,3756414,12702583,3756414],[0,"",12702583,3751969,12702589,3751931,12702612,3751895],[0,"",12702584,3756438,12702626,3756434,12702632,3756460],[0,"",12702586,3756337,12702598,3756364,12702654,3756349,12702647,3756330],[0,"",12702586,3755042,12702631,3755054],[0,"",12702628,3755431,12702608,3755420,12702588,3755392],[0,"",12702660,3756451,12702603,3756470,12702595,3756480,12702596,3756500],[0,"",12702653,3755594,12702706,3755521,12702719,3755508,12702783,3755494,12702834,3755493,12702928,3755520,12703034,3755559,12703055,3755571,12703082,3755604,12703084,3755616,12703054,3755651,12703031,3755662,12702974,3755654,12702639,3755495,12702603,3755500,12702596,3755510],[0,"",12702623,3755068,12702651,3755011,12702663,3754976,12702665,3754948,12702658,3754928,12702624,3754866,12702610,3754820,12702610,3754752,12702598,3754741],[0,"",12702599,3755013,12702647,3755022],[0,"",12702601,3752033,12702718,3752092],[0,"",12702607,3751980,12702629,3751902],[0,"",12702614,3751700,12702683,3751753,12702808,3751772,12702884,3751795],[0,"",12702609,3753038,12702593,3753082,12702641,3753094,12702650,3753099,12702656,3753107],[0,"",12702610,3754945,12702662,3754941],[0,"",12702614,3751954,12702770,3752016],[0,"",12702677,3751820,12702620,3751898],[0,"",12702622,3751770,12702649,3751728],[0,"",12702771,3752513,12702651,3752518,12702632,3752543],[0,"",12702660,3755597,12702597,3755681,12702651,3755704,12702635,3755728],[0,"",12702640,3752620,12702679,3752575,12702687,3752571,12702704,3752565,12702834,3752553],[0,"",12702644,3754841,12702658,3754873,12702671,3754923,12702660,3754935],[0,"",12702645,3752111,12702687,3752059,12702714,3752051],[0,"",12702718,3751700,12702648,3751808],[0,"",12702648,3753127,12702656,3753107,12702673,3753100,12702743,3753116],[0,"",12702669,3755680,12702688,3755655,12702649,3755635],[0,"",12702660,3755784,12702751,3755832,12702740,3755846,12702791,3755872],[0,"",12702664,3752411,12702661,3752354],[0,"",12702670,3756499,12702667,3756470,12702658,3756447,12702656,3756413,12702662,3756360],[0,"",12702663,3756346,12702670,3756345,12702683,3756370,12702704,3756395,12702728,3756443,12702739,3756486],[0,"",12702698,3754935,12702663,3754966],[0,"",12702837,3751707,12702814,3751700],[0,"",12702669,3752007,12702714,3751938],[0,"",12702690,3753256,12702670,3753260,12702662,3753275,12702643,3753262,12702646,3753257,12702670,3753260],[0,"",12702673,3753100,12702699,3753033],[0,"",12702676,3756356,12702699,3756346,12702748,3756354],[0,"",12702677,3755004,12702705,3755024],[0,"",12702679,3756027,12702690,3756032,12702771,3756046,12702967,3756071,12703009,3756087,12703090,3756106,12703108,3756116,12703121,3756128,12703124,3756136],[0,"",12702681,3755113,12702681,3755058,12702779,3754999,12702801,3754976],[0,"",12702681,3752999,12702770,3753025,12702897,3753053,12703011,3753075,12703026,3753071],[0,"",12702681,3755462,12702696,3755407],[0,"",12702685,3755747,12702780,3755793,12702771,3755805,12702826,3755832],[0,"",12702717,3754809,12702730,3754777,12702729,3754755,12702711,3754724,12702689,3754734],[0,"",12702694,3751827,12702726,3751760],[0,"",12702699,3752409,12702695,3752353],[0,"",12702704,3753006,12702719,3752962],[0,"",12703155,3753300,12703110,3753303,12703033,3753294,12702705,3753211],[0,"",12702942,3753272,12702927,3753307,12702937,3753311,12702913,3753373,12702882,3753377,12702814,3753371,12702710,3753348,12702683,3753337,12702676,3753327,12702674,3753293,12702693,3753249,12702705,3753211],[0,"",12702707,3756035,12702722,3756002,12702724,3755988],[0,"",12702713,3752904,12702741,3752885,12702808,3752898],[0,"",12702716,3753214,12702845,3752772,12702843,3752751],[0,"",12702720,3753301,12702768,3753312],[0,"",12702723,3755707,12702742,3755680],[0,"",12702774,3753299,12702724,3753287],[0,"",12703041,3755741,12703033,3755707,12703046,3755688,12703078,3755670,12703081,3755643,12703088,3755640,12703116,3755640,12703137,3755617,12703181,3755596,12703182,3755568,12703179,3755554,12703146,3755523,12703126,3755511,12703093,3755510,12703053,3755532,12702944,3755497,12702915,3755504,12702780,3755464,12702725,3755452],[0,"",12702725,3755452,12702727,3755422,12702739,3755384,12702750,3755365,12702785,3755342,12702797,3755317,12702827,3755285,12702839,3755279,12702870,3755273,12702890,3755276,12702907,3755282,12702935,3755298],[0,"",12702725,3756439,12702760,3756430,12702739,3756354],[0,"",12702726,3753181,12703059,3753264,12703139,3753269,12703140,3753289],[0,"",12702842,3751700,12702767,3751858,12702730,3751914],[0,"",12702730,3751843,12702766,3751766],[0,"",12702732,3756456,12702791,3756443],[0,"",12702732,3752072,12702742,3752079,12702777,3752609,12702741,3752661],[0,"",12702737,3752408,12702734,3752351],[0,"",12702734,3752351,12702758,3752349],[0,"",12702734,3753259,12702715,3753314,12702763,3753325,12702786,3753272],[0,"",12702736,3755914,12702727,3755930,12702758,3755944],[0,"",12702783,3754995,12702783,3755077,12702737,3755104,12702736,3755113],[0,"",12702742,3756500,12702740,3756493],[0,"",12702744,3753018,12702782,3752893],[0,"",12702826,3756099,12702779,3756093,12702774,3756105,12702759,3756103,12702750,3756135,12702751,3756140],[0,"",12702771,3756046,12702764,3756067,12702753,3756076],[0,"",12702989,3753135,12702756,3753080],[0,"",12702761,3752378,12702828,3752378],[0,"",12702788,3756214,12702762,3756208],[0,"",12702998,3753094,12702768,3753038],[0,"",12702803,3751872,12702769,3751930],[0,"",12702875,3756337,12702776,3756378,12702775,3756326],[0,"",12702912,3756400,12702856,3756305,12702843,3756305,12702785,3756326,12702775,3756326],[0,"",12702780,3754977,12702815,3754975,12702878,3754929,12702890,3754924,12702907,3754922,12702928,3754930],[0,"",12702919,3753011,12702784,3752980],[0,"",12702786,3756427,12702791,3756443],[0,"",12702791,3756443,12702810,3756438],[0,"",12702832,3756052,12702825,3756087,12702827,3756122,12702795,3756120],[0,"",12702938,3752958,12702799,3752926],[0,"",12702802,3756421,12702919,3756398,12702980,3756373,12703004,3756408],[0,"",12702893,3754901,12702864,3754931,12702803,3754975],[0,"",12702882,3751700,12702804,3751873],[0,"",12702922,3755781,12702827,3755736,12702806,3755763],[0,"",12702955,3752911,12702814,3752875],[0,"",12702938,3755844,12702905,3755828,12702914,3755815,12702816,3755774],[0,"",12702821,3752072,12703412,3752258],[0,"",12702846,3755966,12702822,3755953],[0,"",12702875,3755607,12702824,3755676],[0,"",12702824,3756358,12702854,3756411],[0,"",12702826,3753298,12702882,3753312],[0,"",12702827,3752137,12702979,3752185],[0,"",12702827,3755285,12702836,3755268,12702835,3755258,12702852,3755215,12702854,3755201,12702850,3755186,12702853,3755175,12702872,3755151,12702906,3755131,12702907,3755097,12702920,3755067,12702928,3755062],[0,"",12702974,3752861,12702830,3752822],[0,"",12702831,3753283,12702812,3753337,12702869,3753345,12702888,3753297],[0,"",12703133,3752202,12702895,3752210,12702832,3752215],[0,"",12702836,3756117,12702869,3756117,12702901,3756123,12702913,3756133],[0,"",12702837,3752296,12702899,3752293],[0,"",12702982,3752816,12702843,3752780],[0,"",12702843,3752377,12702902,3752374,12703140,3752269],[0,"",12702858,3756270,12702871,3756236,12702864,3756226,12702865,3756218,12702834,3756202,12702810,3756194,12702799,3756194,12702788,3756214,12702796,3756230,12702789,3756256,12702845,3756275],[0,"",12702845,3752772,12702859,3752748],[0,"",12702851,3755928,12702860,3755949,12702858,3755969,12702846,3755966],[0,"",12702846,3755966,12702834,3755980,12702863,3755997],[0,"",12702856,3756305,12702836,3756279,12702934,3756239,12702940,3756232,12702938,3756227,12702925,3756219,12702883,3756207,12702890,3756175,12702867,3756169,12702862,3756170,12702849,3756196],[0,"",12702851,3756055,12702849,3756077,12702832,3756087,12702841,3756135,12702841,3756160,12702864,3756159,12702896,3756167],[0,"",12702853,3752449,12703143,3752321],[0,"",12702858,3755969,12702898,3755986,12702897,3755996,12702878,3756005,12702833,3756012,12702819,3756025,12702831,3756027,12702863,3756025,12702909,3756005,12702923,3755981],[0,"",12702920,3752591,12702860,3752594],[0,"",12702860,3756159,12702862,3756133],[0,"",12702864,3752663,12703075,3752768,12703358,3752843,12703376,3752845,12703548,3752827,12703704,3752783,12703957,3752727],[0,"",12702883,3756207,12702865,3756218],[0,"",12702886,3755919,12702910,3755938,12702924,3755940,12703024,3755939,12703073,3755975,12703127,3755998,12703171,3756011,12703228,3756056,12703396,3756218],[0,"",12702890,3755276,12702903,3755237,12702943,3755153,12702923,3755029,12702887,3754975,12702874,3754944,12702879,3754937,12702908,3754928,12702928,3754930,12702962,3754946,12702985,3754950],[0,"",12702893,3755268,12702934,3755267,12702956,3755257,12702993,3755251,12703001,3755252,12703024,3755270],[0,"",12702930,3752756,12702920,3752591,12702909,3752449,12702904,3752426,12702895,3752210],[0,"",12702899,3752267,12703139,3752258],[0,"",12702899,3756263,12702984,3756231,12702993,3756245,12703016,3756252,12703059,3756308],[0,"",12702899,3755978,12702904,3755933],[0,"",12702899,3751876,12702913,3751880,12702919,3751868,12702975,3751884],[0,"",12702902,3755905,12702999,3755922],[0,"",12702902,3751785,12703268,3751903],[0,"",12702907,3751992,12702942,3751922,12702972,3751890,12703039,3751775],[0,"",12702909,3752449,12703306,3752438],[0,"",12703155,3753300,12703162,3753317,12703047,3753357,12702913,3753373],[0,"",12702915,3756064,12702928,3756004],[0,"",12702917,3752553,12703145,3752545],[0,"",12702923,3755981,12702979,3755984,12702984,3755968,12703004,3755939,12702996,3755907],[0,"",12702923,3755981,12702906,3755981,12702870,3755968,12702874,3755928,12702902,3755905,12702906,3755874,12702953,3755864,12702956,3755838,12702971,3755796,12702998,3755758],[0,"",12702930,3755940,12702927,3755979,12702923,3755981],[0,"",12703086,3753315,12702993,3753338,12702924,3753346],[0,"",12702925,3752654,12703332,3752637],[0,"",12702926,3756013,12702957,3756018],[0,"",12702928,3756131,12702950,3756069],[0,"",12703021,3755134,12702933,3755234],[0,"",12702935,3755298,12702976,3755309],[0,"",12702935,3755298,12702950,3755316,12702958,3755333,12702958,3755344,12702942,3755379,12702956,3755391,12702995,3755377,12703044,3755337,12703091,3755319,12703137,3755293,12703178,3755293],[0,"",12703023,3753331,12702937,3753311],[0,"",12702941,3752481,12703022,3752479],[0,"",12702943,3751704,12703060,3751740],[0,"",12702948,3752518,12703023,3752516],[0,"",12702991,3751856,12702948,3751844],[0,"",12702949,3756203,12702972,3756221,12703000,3756219,12703008,3756224,12703043,3756264,12703048,3756265,12703076,3756255],[0,"",12703026,3753071,12702968,3753240,12702952,3753275],[0,"",12702953,3755359,12702995,3755377],[0,"",12702995,3752726,12703000,3752716,12702986,3752479,12702979,3752447,12702953,3752407],[0,"",12702961,3755939,12702954,3755983],[0,"",12702958,3755333,12703020,3755357],[0,"",12702960,3756174,12703042,3756118],[0,"",12702964,3756192,12702981,3756178,12702970,3756167],[0,"",12702964,3754791,12702947,3754827,12702947,3754835,12702954,3754852,12702940,3754877,12702940,3754882,12702959,3754899,12702974,3754900,12702981,3754896,12702986,3754886,12702985,3754870,12702997,3754851,12703028,3754844,12703068,3754794,12703091,3754803,12703133,3754831,12703149,3754827,12703169,3754809,12703179,3754809,12703189,3754820,12703181,3754847,12703182,3754857,12703189,3754864,12703221,3754864,12703264,3754854,12703318,3754918],[0,"",12703395,3755576,12703365,3755638,12703160,3755719,12703084,3755740,12703062,3755742,12702983,3755738,12702965,3755743],[0,"",12703069,3752961,12702967,3752937],[0,"",12702970,3752432,12703000,3752420,12703046,3752420],[0,"",12702972,3752264,12702974,3752342],[0,"",12702972,3751890,12703106,3751933],[0,"",12702973,3752208,12702972,3752201,12703043,3752051,12703088,3751971,12703160,3751826,12703162,3751783],[0,"",12702975,3755189,12702979,3755197,12702985,3755199,12703008,3755198,12703008,3755210],[0,"",12702976,3755309,12703044,3755337],[0,"",12702976,3755309,12703007,3755277,12703036,3755266,12703064,3755269,12703070,3755285],[0,"",12703135,3753244,12702978,3753206],[0,"",12702978,3756221,12702977,3756208,12703027,3756176],[0,"",12702980,3756043,12703044,3756081],[0,"",12704501,3752138,12704136,3752196,12704048,3752185,12703753,3752117,12702981,3751875],[0,"",12703083,3752913,12702984,3752887],[0,"",12702992,3755956,12703025,3755988,12703050,3756004,12703043,3756013],[0,"",12702994,3755032,12703014,3755031,12703079,3755060,12703087,3755053,12703092,3755045,12703089,3755040,12703029,3755008,12703026,3755004,12703030,3754993],[0,"",12702995,3756121,12703013,3756088],[0,"",12702995,3755041,12703017,3755055,12703057,3755091],[0,"",12702996,3751848,12703127,3751889],[0,"",12702996,3756149,12703055,3756200,12703059,3756226,12703076,3756245],[0,"",12702998,3751843,12702958,3751832,12702994,3751762,12703039,3751775],[0,"",12703000,3752716,12703075,3752712],[0,"",12703098,3752875,12703000,3752849],[0,"",12703005,3756222,12703046,3756192],[0,"",12703007,3756477,12703337,3756332],[0,"",12703016,3755326,12703022,3755319,12703037,3755316,12703070,3755285],[0,"",12703026,3753071,12703019,3753064,12702926,3753044,12702984,3752887,12703017,3752812],[0,"",12703018,3755382,12703034,3755360,12703036,3755344],[0,"",12703018,3755128,12703021,3755134],[0,"",12703018,3755128,12702985,3755129,12702961,3755000,12702911,3754972,12702923,3754958,12702989,3754992,12703020,3754984,12703030,3754988],[0,"",12703048,3754980,12702987,3754999,12702982,3755006,12702990,3755071,12702996,3755094,12703013,3755113,12703018,3755128],[0,"",12703019,3756236,12703058,3756220],[0,"",12703021,3755134,12703071,3755198,12703089,3755212,12703128,3755218,12703145,3755241],[0,"",12703021,3755999,12703069,3756033,12703092,3756044],[0,"",12703021,3756132,12703081,3756182],[0,"",12703075,3755790,12703065,3755853,12703078,3755884,12703079,3755895,12703074,3755906,12703055,3755922,12703024,3755939],[0,"",12703179,3753105,12703026,3753071],[0,"",12703053,3755178,12703027,3755203],[0,"",12703028,3755241,12703021,3755234,12703012,3755230,12702993,3755251,12702962,3755236,12702965,3755228,12702978,3755216,12703001,3755209,12703011,3755211,12703063,3755244,12703064,3755269],[0,"",12703028,3751795,12703155,3751835],[0,"",12703077,3755203,12703066,3755210,12703041,3755213,12703031,3755221],[0,"",12703032,3756251,12703067,3756237],[0,"",12703033,3755879,12703076,3755880],[0,"",12703033,3755393,12703034,3755360],[0,"",12703034,3755113,12703033,3755127,12703038,3755139,12703071,3755189],[0,"",12703040,3752649,12703037,3752593],[0,"",12703037,3755316,12703053,3755319,12703062,3755330],[0,"",12703038,3751954,12703076,3751872],[0,"",12703039,3751775,12703073,3751718],[0,"",12703067,3752149,12703040,3752206,12703048,3752363,12703053,3752397,12703075,3752712,12703075,3752768,12703039,3752813],[0,"",12703042,3755804,12703070,3755812],[0,"",12703044,3751768,12703161,3751803],[0,"",12703045,3755777,12703070,3755717,12703089,3755710,12703111,3755716,12703168,3755695,12703178,3755685,12703172,3755677],[0,"",12703047,3756389,12703029,3756362,12703028,3756350,12703045,3756319,12703073,3756297,12703082,3756177,12703088,3756165,12703124,3756136],[0,"",12703069,3754945,12703052,3754939],[0,"",12703053,3752397,12703217,3752390],[0,"",12703054,3755101,12703074,3755131],[0,"",12703054,3754983,12703003,3755002,12702993,3755010,12702998,3755066,12703005,3755083,12703034,3755113,12703065,3755094,12703103,3755135,12703124,3755170,12703101,3755178,12703078,3755140],[0,"",12703055,3751750,12703162,3751783],[0,"",12703059,3755919,12703134,3755942],[0,"",12703062,3751868,12703111,3751768],[0,"",12703099,3754887,12703064,3754893],[0,"",12703066,3755934,12703128,3755953],[0,"",12703067,3752615,12703149,3752611],[0,"",12703067,3754989,12703087,3754979,12703120,3754972,12703155,3754970,12703165,3754972,12703214,3754999,12703263,3755013,12703315,3755060,12703326,3755097,12703398,3755206,12703436,3755217,12703489,3755220,12703496,3755218],[0,"",12703136,3755845,12703068,3755835],[0,"",12703070,3755285,12703098,3755288,12703117,3755281,12703145,3755241],[0,"",12703072,3755959,12703119,3755972],[0,"",12703073,3756297,12703070,3756349,12703085,3756372],[0,"",12703073,3751718,12703080,3751701,12703080,3751700],[0,"",12703074,3752982,12703213,3753017],[0,"",12703154,3752704,12703074,3752707],[0,"",12703074,3756279,12703088,3756259,12703096,3756233,12703125,3756200,12703238,3756121],[0,"",12703076,3755902,12703140,3755926],[0,"",12703076,3756225,12703102,3756240,12703115,3756242,12703126,3756228,12703224,3756156,12703235,3756141,12703238,3756118,12703247,3756106,12703283,3756076,12703354,3755930,12703359,3755903,12703357,3755874,12703348,3755838],[0,"",12703078,3756202,12703091,3756195,12703099,3756176,12703092,3756162,12703054,3756131,12703042,3756118,12703035,3756107,12703036,3756093,12703040,3756086,12703062,3756064,12703105,3756034,12703127,3755998],[0,"",12703078,3755887,12703135,3755901],[0,"",12703078,3755287,12703092,3755263,12703099,3755259,12703105,3755243,12703089,3755212],[0,"",12703080,3751701,12703148,3751721,12703215,3751725],[0,"",12703087,3754979,12703111,3754939,12703096,3754877],[0,"",12703087,3756493,12703461,3756447],[0,"",12703087,3756500,12703087,3756440],[0,"",12703087,3755053,12703105,3755061,12703148,3755093,12703165,3755114,12703186,3755156],[0,"",12703093,3752546,12703088,3752445],[0,"",12703090,3755074,12703115,3755094,12703132,3755113,12703160,3755162],[0,"",12703093,3755318,12703098,3755326,12703100,3755357,12703116,3755385,12703128,3755397,12703150,3755403],[0,"",12703096,3755127,12703130,3755111],[0,"",12703098,3751950,12703161,3751970],[0,"",12703101,3754957,12703069,3754945,12703078,3754927,12703076,3754913,12703106,3754910],[0,"",12703101,3754895,12703205,3754881],[0,"",12703110,3755991,12703140,3755926,12703175,3755865,12703174,3755857,12703186,3755809],[0,"",12703111,3754939,12703223,3754922,12703275,3754907,12703304,3754903],[0,"",12703112,3756022,12703132,3756028,12703152,3756057],[0,"",12703117,3752394,12703117,3752344,12703112,3752335],[0,"",12703113,3752939,12703233,3752968],[0,"",12703119,3756237,12703152,3756246,12703158,3756250,12703158,3756257,12703154,3756274,12703111,3756340,12703108,3756347,12703114,3756359],[0,"",12703116,3752893,12703250,3752925],[0,"",12703117,3755281,12703137,3755293],[0,"",12703118,3756365,12703168,3756441,12703179,3756500],[0,"",12703120,3755755,12703119,3755780,12703137,3755783,12703131,3755800],[0,"",12703124,3756136,12703198,3756209,12703251,3756299,12703246,3756310,12703274,3756359,12703301,3756500],[0,"",12703124,3756136,12703335,3755973,12703388,3755958],[0,"",12703124,3756136,12703253,3756100],[0,"",12703129,3751885,12703194,3751905],[0,"",12703139,3752444,12703160,3752765,12703130,3752856],[0,"",12703131,3755729,12703146,3755751,12703137,3755783],[0,"",12703135,3752240,12703523,3752365],[0,"",12703140,3756003,12703159,3755956],[0,"",12703141,3756152,12703189,3756117],[0,"",12703143,3752321,12703146,3752393],[0,"",12703143,3752321,12703146,3752310,12703135,3752240,12703133,3752169,12703173,3752092],[0,"",12703143,3752321,12703155,3752320,12703228,3752330],[0,"",12703145,3755241,12703174,3755250,12703195,3755288,12703176,3755383,12703150,3755403,12703153,3755413,12703166,3755432,12703182,3755448,12703201,3755456,12703220,3755463,12703268,3755471,12703323,3755496,12703354,3755531,12703383,3755551,12703391,3755561,12703395,3755576,12703426,3755582],[0,"",12703146,3756157,12703209,3756123,12703222,3756108],[0,"",12703147,3752584,12703325,3752587],[0,"",12703147,3756244,12703198,3756209],[0,"",12703148,3751721,12703149,3751700],[0,"",12703151,3751991,12703228,3751833],[0,"",12703155,3754970,12703152,3754955],[0,"",12703256,3752905,12703174,3753117,12703155,3753300],[0,"",12703155,3753300,12703172,3753300,12703282,3753276,12703368,3753254],[0,"",12703160,3751826,12703299,3751839],[0,"",12703160,3752765,12703364,3752755],[0,"",12703300,3751787,12703162,3751783],[0,"",12703318,3754918,12703313,3754932,12703299,3754949,12703284,3754959,12703222,3754966,12703180,3754967,12703165,3754972],[0,"",12703166,3755806,12703161,3755823,12703144,3755830,12703147,3755839,12703136,3755842,12703132,3755867,12703174,3755857],[0,"",12703168,3756441,12703289,3756427],[0,"",12703168,3753156,12703246,3753174,12703282,3753276],[0,"",12703174,3753248,12703372,3753204],[0,"",12703185,3755449,12703175,3755463],[0,"",12703176,3753209,12703346,3753170],[0,"",12703181,3752323,12703176,3752353],[0,"",12703181,3754866,12703177,3754873],[0,"",12703299,3751839,12703179,3752080],[0,"",12703180,3754967,12703179,3754953],[0,"",12703354,3755642,12703290,3755604,12703261,3755604,12703245,3755595,12703230,3755581,12703182,3755581],[0,"",12703202,3752261,12703199,3752284,12703182,3752282],[0,"",12703233,3754920,12703199,3754873,12703181,3754866,12703186,3754859],[0,"",12703188,3756262,12703360,3756183,12703456,3756115,12703488,3756112],[0,"",12703190,3755958,12703171,3756011,12703272,3755928,12703338,3755964],[0,"",12703191,3755931,12703197,3755939,12703245,3755949],[0,"",12703197,3752442,12703203,3752585],[0,"",12703198,3756209,12703218,3756160],[0,"",12703198,3756209,12703323,3756146,12703457,3756068,12703468,3756058],[0,"",12703307,3755948,12703199,3756034],[0,"",12703210,3754965,12703208,3754947],[0,"",12703213,3751785,12703217,3751700],[0,"",12703214,3755262,12703249,3755251],[0,"",12703215,3755311,12703266,3755381,12703304,3755418,12703334,3755430,12703363,3755432,12703378,3755443,12703393,3755445],[0,"",12703262,3752641,12703259,3752591,12703220,3752449,12703217,3752390],[0,"",12703217,3752390,12703238,3752273],[0,"",12703217,3752390,12703222,3752387,12703304,3752396],[0,"",12703267,3755388,12703254,3755371,12703244,3755366,12703220,3755364,12703220,3755336],[0,"",12703234,3755412,12703222,3755412],[0,"",12703267,3755388,12703224,3755391],[0,"",12703233,3754965,12703260,3755012],[0,"",12703234,3755412,12703244,3755413],[0,"",12703235,3755391,12703234,3755412],[0,"",12703235,3752887,12703255,3752823,12703269,3752760],[0,"",12703240,3751834,12703240,3751786],[0,"",12704763,3751912,12704104,3751793,12703799,3751700],[0,"",12703250,3754962,12703246,3754937],[0,"",12703259,3755822,12703247,3755865],[0,"",12703250,3754874,12703275,3754907],[0,"",12703257,3751786,12703260,3751700],[0,"",12703257,3752440,12703255,3752391,12703263,3752345,12703308,3752350],[0,"",12703262,3755065,12703323,3755082],[0,"",12703262,3756335,12703273,3756330,12703275,3756323],[0,"",12703266,3755882,12703323,3755901,12703344,3755922,12703355,3755927],[0,"",12703293,3755416,12703267,3755388],[0,"",12703309,3755659,12703304,3755649,12703269,3755661],[0,"",12703290,3755427,12703274,3755422],[0,"",12703343,3755470,12703332,3755486,12703322,3755482,12703326,3755476,12703274,3755456],[0,"",12703278,3755932,12703342,3755871,12703355,3755867],[0,"",12703284,3754959,12703279,3754927],[0,"",12703284,3755031,12703296,3755023,12703295,3754986],[0,"",12703285,3756110,12703352,3756063,12703364,3756074,12703375,3756077],[0,"",12703359,3755381,12703338,3755389,12703289,3755326],[0,"",12703309,3755052,12703341,3755037,12703343,3755032,12703332,3755018,12703323,3754995,12703315,3754992,12703302,3754963,12703291,3754956],[0,"",12703344,3756260,12703403,3756321,12703414,3756336,12703443,3756484,12703443,3756500],[0,"",12703292,3754856,12703305,3754850,12703332,3754868,12703352,3754894],[0,"",12703356,3755444,12703293,3755416],[0,"",12703293,3755416,12703289,3755430,12703337,3755450],[0,"",12703295,3756350,12703328,3756359],[0,"",12703328,3756359,12703297,3756393],[0,"",12703299,3754897,12703339,3754878],[0,"",12703299,3751839,12703410,3751862,12703493,3751885],[0,"",12703303,3751700,12703299,3751839],[0,"",12703438,3756032,12703375,3756077,12703378,3756097,12703370,3756107,12703300,3756125],[0,"",12703301,3755876,12703307,3755863,12703342,3755871],[0,"",12703304,3755076,12703317,3755111,12703393,3755220],[0,"",12703532,3751708,12703466,3751700],[0,"",12703311,3752041,12703336,3751986],[0,"",12703321,3755519,12703316,3755521],[0,"",12703318,3754918,12703352,3754894,12703363,3754894,12703368,3754897,12703416,3754974,12703496,3755088,12703505,3755119,12703522,3755134],[0,"",12703321,3752436,12703410,3752431],[0,"",12703328,3756359,12703336,3756363],[0,"",12703336,3756363,12703357,3756387,12703401,3756415,12703613,3756388],[0,"",12703336,3756363,12703337,3756332],[0,"",12703337,3756332,12703388,3756305,12703487,3756243,12703575,3756214],[0,"",12703337,3752557,12703430,3752538,12703582,3752556,12703707,3752530],[0,"",12703378,3755614,12703359,3755606,12703340,3755571,12703337,3755550,12703321,3755519,12703338,3755512],[0,"",12703339,3755836,12703351,3755800,12703368,3755788,12703406,3755773],[0,"",12703415,3752646,12703386,3752579,12703342,3752587],[0,"",12703343,3755470,12703371,3755482,12703362,3755499],[0,"",12703356,3755444,12703343,3755470],[0,"",12703361,3755536,12703343,3755542],[0,"",12703359,3755606,12703352,3755608],[0,"",12703410,3751862,12703352,3751991],[0,"",12703353,3752658,12703701,3752583],[0,"",12703395,3755449,12703380,3755451,12703356,3755444],[0,"",12703358,3752056,12703385,3752002],[0,"",12703762,3752629,12703385,3752714,12703359,3752717],[0,"",12703398,3755206,12703363,3755293],[0,"",12703518,3751827,12703421,3751809,12703416,3751801,12703374,3751791,12703367,3751792,12703363,3751799],[0,"",12703364,3755964,12703379,3755996,12703354,3756007,12703349,3756017,12703370,3756045],[0,"",12703365,3756003,12703400,3756046],[0,"",12703982,3752662,12703857,3752690,12703845,3752686,12703642,3752731,12703525,3752772,12703368,3752789],[0,"",12703377,3756500,12703376,3756496],[0,"",12703379,3755996,12703419,3756038],[0,"",12703506,3755880,12703472,3755913,12703458,3755919,12703394,3755916],[0,"",12703402,3756224,12703448,3756269,12703487,3756301,12703495,3756313,12703510,3756393],[0,"",12703456,3756115,12703403,3756057],[0,"",12703403,3756414,12703419,3756421,12703431,3756423],[0,"",12703491,3751822,12703473,3751866,12703404,3751848,12703407,3751842],[0,"",12703438,3752267,12703408,3752328],[0,"",12703409,3755736,12703515,3755754,12703538,3755765,12703604,3755806,12703636,3755819,12703795,3755834,12703810,3755851],[0,"",12703577,3752902,12703430,3752538,12703410,3752431],[0,"",12703410,3752431,12703412,3752329],[0,"",12703434,3752782,12703410,3752709],[0,"",12703841,3752395,12703412,3752258],[0,"",12703412,3752258,12703449,3752179],[0,"",12703422,3752742,12703630,3752697],[0,"",12703853,3752213,12703428,3752080],[0,"",12703429,3756329,12703455,3756317],[0,"",12703429,3755553,12703454,3755554,12703503,3755624,12703497,3755658,12703499,3755683,12703510,3755737],[0,"",12703847,3755339,12703837,3755348,12703780,3755349,12703708,3755373,12703684,3755385,12703637,3755415,12703602,3755478,12703507,3755480,12703438,3755458],[0,"",12703439,3756391,12703470,3756388],[0,"",12703440,3752338,12703469,3752277],[0,"",12703557,3752987,12703442,3753020],[0,"",12703442,3756198,12703487,3756243,12703530,3756301,12703537,3756316,12703563,3756500],[0,"",12703486,3752944,12703438,3752946,12703449,3752976],[0,"",12703470,3756388,12703455,3756317],[0,"",12703455,3756317,12703487,3756301],[0,"",12703579,3753040,12703457,3753072],[0,"",12703460,3751960,12703691,3752033,12703901,3752082],[0,"",12703492,3755492,12703465,3755509],[0,"",12703468,3752347,12703499,3752286],[0,"",12703600,3753087,12703468,3753123],[0,"",12703470,3756388,12703508,3756383],[0,"",12703470,3756034,12703494,3756016,12703490,3756006,12703509,3755992,12703565,3755970,12703607,3755963,12703656,3755971],[0,"",12703478,3756175,12703485,3756182],[0,"",12703485,3752545,12703484,3752551,12703510,3752626],[0,"",12703623,3753140,12703491,3753175],[0,"",12703492,3753225,12704153,3753066,12704165,3753059],[0,"",12703514,3755480,12703521,3755508,12703551,3755537,12703586,3755578,12703570,3755590,12703566,3755605,12703584,3755632,12703586,3755641,12703584,3755702,12703578,3755728,12703567,3755745,12703495,3755820],[0,"",12703498,3755676,12703548,3755665],[0,"",12703501,3755693,12703563,3755678],[0,"",12703519,3755500,12703492,3755492,12703501,3755478],[0,"",12703503,3755624,12703514,3755630,12703549,3755633,12703584,3755632,12703608,3755623,12703624,3755610,12703661,3755588,12703693,3755591,12703742,3755581,12703785,3755655,12703922,3755654],[0,"",12703505,3755710,12703572,3755693],[0,"",12703505,3752288,12703521,3752257,12703570,3752272,12703655,3752301,12703641,3752332],[0,"",12703567,3755432,12703532,3755450,12703506,3755439],[0,"",12703510,3755753,12703537,3755743,12703552,3755748,12703559,3755755],[0,"",12703535,3755376,12703513,3755386],[0,"",12703516,3752045,12703544,3751987],[0,"",12703518,3755947,12703552,3756000],[0,"",12703521,3755508,12703501,3755522,12703536,3755554,12703542,3755550,12703531,3755540],[0,"",12703522,3751818,12703787,3751868],[0,"",12703569,3755613,12703550,3755607,12703526,3755585,12703522,3755589],[0,"",12703522,3755207,12703558,3755209,12703593,3755216,12703652,3755235,12703677,3755237,12703688,3755229],[0,"",12703649,3752407,12703534,3752372,12703523,3752365],[0,"",12703523,3752365,12703595,3752224],[0,"",12703526,3755218,12703559,3755220],[0,"",12703527,3752908,12703537,3752942,12703643,3753187],[0,"",12703603,3755338,12703581,3755311,12703568,3755309,12703527,3755253],[0,"",12703528,3752550,12703551,3752616],[0,"",12703529,3756229,12703589,3756284],[0,"",12703532,3756480,12703536,3756500],[0,"",12703546,3755390,12703533,3755396],[0,"",12703554,3756438,12703534,3756441],[0,"",12703558,3755294,12703536,3755306],[0,"",12703546,3752962,12703490,3752963,12703486,3752944,12703537,3752942],[0,"",12703562,3755411,12703539,3755413],[0,"",12703539,3752334,12703665,3752374],[0,"",12703562,3755411,12703535,3755376,12703539,3755368],[0,"",12703545,3751783,12703672,3751786,12703676,3751788,12703689,3751818],[0,"",12703548,3751711,12703627,3751728],[0,"",12703688,3755229,12703577,3755159,12703550,3755148],[0,"",12703584,3755315,12703550,3755331],[0,"",12703551,3755537,12703572,3755522,12703564,3755500],[0,"",12703552,3756014,12703560,3756004,12703573,3756000,12703614,3756017],[0,"",12703554,3755234,12703559,3755220],[0,"",12703578,3752671,12703558,3752614],[0,"",12703558,3755209,12703577,3755159],[0,"",12703559,3755220,12703594,3755226,12703636,3755245,12703664,3755310,12703613,3755332],[0,"",12703562,3755411,12703573,3755424,12703567,3755432,12703584,3755454,12703613,3755461],[0,"",12703590,3755398,12703562,3755411],[0,"",12703573,3752126,12703601,3752070],[0,"",12703576,3752911,12703585,3752938,12703560,3752945,12703594,3753034,12703736,3753001],[0,"",12703577,3756081,12703574,3756093,12703579,3756104,12703591,3756113],[0,"",12703581,3755713,12703569,3755711,12703531,3755721,12703510,3755737,12703499,3755757,12703497,3755771,12703495,3755820,12703498,3755831,12703505,3755846,12703582,3755867,12703627,3755816],[0,"",12703590,3755281,12703582,3755284],[0,"",12703584,3752933,12703703,3752907],[0,"",12703586,3755578,12703608,3755569,12703729,3755484,12703720,3755465,12703724,3755449,12703694,3755380],[0,"",12703589,3751879,12703600,3751846,12703685,3751863,12703677,3751890],[0,"",12703591,3756113,12703684,3756123,12703755,3756122],[0,"",12703763,3756129,12703683,3756130,12703543,3756118,12703570,3756112,12703591,3756113],[0,"",12703591,3755215,12703605,3755176],[0,"",12703593,3751784,12703592,3751720],[0,"",12703593,3755602,12703660,3755561],[0,"",12703633,3755356,12703598,3755371],[0,"",12703598,3756215,12703671,3756205],[0,"",12703599,3752212,12703691,3752033],[0,"",12703603,3756214,12703657,3756211],[0,"",12703604,3751881,12703599,3751899,12703659,3751911],[0,"",12703608,3755569,12703625,3755583],[0,"",12703612,3752488,12703710,3752494],[0,"",12703613,3755332,12703644,3755369],[0,"",12703613,3755332,12703588,3755346,12703583,3755390,12703624,3755438],[0,"",12703614,3756156,12703614,3756140],[0,"",12703616,3752549,12703634,3752598],[0,"",12703619,3755224,12703638,3755198],[0,"",12703959,3752466,12703872,3752484,12703621,3752468],[0,"",12703627,3751728,12703629,3751785,12703624,3751837],[0,"",12703626,3752012,12703636,3751977],[0,"",12703626,3751818,12703676,3751820,12703722,3751813],[0,"",12703627,3751728,12704087,3751837],[0,"",12703627,3751700,12703627,3751728],[0,"",12703628,3753000,12703679,3753140,12703731,3753128,12703702,3753048,12703649,3753060],[0,"",12703629,3752000,12703543,3751974,12703574,3751876,12703649,3751890],[0,"",12703629,3751759,12703694,3751759,12703704,3751756],[0,"",12703631,3751939,12703590,3751931,12703583,3751955,12703759,3751986],[0,"",12703632,3756156,12703632,3756142],[0,"",12703633,3753014,12703701,3752999],[0,"",12703636,3751977,12703668,3751888,12703769,3751905,12703757,3751999,12703636,3751977],[0,"",12703638,3755883,12703669,3755823],[0,"",12703648,3756126,12703647,3756155,12703611,3756156,12703598,3756168,12703603,3756191,12703640,3756190],[0,"",12703641,3756490,12703691,3756443,12703721,3756396],[0,"",12703654,3755285,12703607,3755305,12703590,3755281,12703624,3755266,12703641,3755291],[0,"",12703641,3756024,12703717,3755975,12703715,3755962,12703693,3755942],[0,"",12703647,3752542,12703664,3752591],[0,"",12703780,3755349,12703746,3755327,12703756,3755309,12703733,3755293,12703704,3755295,12703664,3755274,12703652,3755235],[0,"",12703668,3755959,12703652,3755954],[0,"",12703654,3755854,12703725,3755900],[0,"",12703656,3755821,12703659,3755809],[0,"",12703657,3751919,12703765,3751939],[0,"",12703679,3753140,12703643,3753150,12703658,3753184],[0,"",12703677,3751739,12703668,3751700],[0,"",12703661,3755841,12703726,3755860,12703720,3755828],[0,"",12703663,3756239,12703667,3756212,12703671,3756205],[0,"",12703729,3756388,12703735,3756370,12703727,3756308,12703711,3756290,12703709,3756274,12703712,3756207,12703671,3756205],[0,"",12703671,3756205,12703684,3756123],[0,"",12703791,3753152,12703674,3752826],[0,"",12703674,3752826,12703582,3752556,12703680,3752345],[0,"",12703969,3752759,12703674,3752826],[0,"",12703675,3755444,12703686,3755436,12703713,3755466,12703720,3755465,12703735,3755455],[0,"",12703675,3754253,12703718,3754238,12703739,3754251,12703861,3754204,12703869,3754206,12703882,3754228],[0,"",12703701,3752583,12703679,3752789],[0,"",12703685,3751866,12703696,3751868],[0,"",12703688,3755229,12703791,3755294,12703847,3755339],[0,"",12703688,3752987,12703672,3752943,12703612,3752958,12703628,3753000,12703728,3752978,12703744,3752969,12703799,3752956],[0,"",12703694,3751877,12703698,3751862],[0,"",12703697,3755880,12703731,3755856,12703772,3755840,12703778,3755833],[0,"",12703709,3756500,12703698,3756431],[0,"",12703711,3755939,12703700,3755948],[0,"",12703701,3752583,12703739,3752270],[0,"",12703701,3752583,12703979,3752522],[0,"",12703702,3753048,12703749,3753036],[0,"",12703733,3751859,12703704,3751756],[0,"",12703704,3751756,12703706,3751747],[0,"",12703716,3755954,12703705,3755944],[0,"",12703709,3752923,12703784,3752904,12703792,3752897,12703849,3752882,12703858,3752887,12703932,3752869],[0,"",12703710,3755416,12703731,3755409,12703727,3755398],[0,"",12703723,3755928,12703711,3755939],[0,"",12703711,3755939,12703735,3755932,12703860,3755867,12703931,3755870],[0,"",12703712,3755534,12703704,3755539,12703700,3755536,12703740,3755512,12703723,3755497,12703714,3755494],[0,"",12703712,3756207,12703718,3756201,12703755,3756200,12703751,3756298],[0,"",12703716,3756299,12703757,3756298,12703758,3756277,12703770,3756268],[0,"",12703787,3751868,12703744,3751700],[0,"",12703719,3755938,12703726,3755947],[0,"",12703724,3752397,12703794,3752402],[0,"",12703748,3752632,12703729,3752576],[0,"",12703731,3756396,12703765,3756454,12703759,3756500],[0,"",12703731,3753128,12703739,3753147,12703785,3753136],[0,"",12703732,3756395,12703761,3756399,12703767,3756395,12703769,3756382],[0,"",12703732,3752323,12703794,3752343,12703777,3752375],[0,"",12703741,3752258,12703753,3752117,12703775,3751984,12703787,3751868],[0,"",12703800,3754842,12703760,3754782,12703739,3754706,12703717,3754654,12703720,3754591,12703746,3754544],[0,"",12703749,3751726,12703865,3751752],[0,"",12703752,3755390,12703715,3755402,12703708,3755384,12703752,3755370],[0,"",12703752,3755617,12703779,3755607],[0,"",12703753,3756250,12703758,3756250],[0,"",12703760,3755336,12703753,3755342],[0,"",12703754,3754278,12703739,3754251,12703747,3754241,12703738,3754206,12703719,3754175,12703794,3754151],[0,"",12703760,3752067,12703813,3752079,12703818,3752063],[0,"",12703761,3753070,12703782,3753072,12703912,3753045,12703907,3753024,12703981,3753007],[0,"",12703837,3752836,12703762,3752629],[0,"",12703762,3752629,12704164,3752539],[0,"",12703881,3756274,12703769,3756257,12703764,3756232,12703769,3756172],[0,"",12703773,3753058,12703839,3753042],[0,"",12703773,3751818,12703843,3751830,12704069,3751883],[0,"",12703775,3751984,12704011,3752040],[0,"",12703781,3751928,12703944,3751965],[0,"",12703782,3753072,12703771,3753055,12703759,3753025,12703759,3753016,12703816,3753002,12703826,3753008,12703862,3753105,12703925,3753092,12703935,3753082,12703930,3753065,12703920,3753058,12703912,3753045],[0,"",12703799,3752956,12703804,3752944,12703791,3752907,12703784,3752904],[0,"",12703784,3756174,12703773,3756207,12703772,3756242,12703776,3756252,12703883,3756267],[0,"",12703786,3752624,12703754,3752532,12703800,3752521],[0,"",12703787,3751868,12704137,3751950,12704436,3751900],[0,"",12703899,3755797,12703884,3755790,12703818,3755820,12703795,3755834],[0,"",12703832,3752613,12703785,3752478,12703796,3752381],[0,"",12703797,3752922,12703853,3752910,12703864,3752903,12703858,3752887],[0,"",12703799,3752956,12703804,3752967,12703813,3752973,12703819,3752987,12703816,3753002],[0,"",12703804,3752944,12703810,3752945,12703861,3752932,12703877,3752937],[0,"",12703806,3756096,12703823,3756025,12703835,3756017,12703827,3756013,12703830,3755992,12703850,3755947],[0,"",12703807,3755188,12703776,3755247,12703844,3755298,12703873,3755325,12703916,3755377,12703953,3755434,12703970,3755402],[0,"",12703819,3752987,12703886,3752970],[0,"",12703885,3751700,12703820,3751876],[0,"",12703825,3752615,12703870,3752746],[0,"",12703827,3752284,12704042,3751703],[0,"",12703829,3752297,12703826,3752317,12703844,3752406,12703984,3752799],[0,"",12703830,3753018,12703898,3753001],[0,"",12703845,3751913,12703834,3751940],[0,"",12703834,3752067,12703855,3752003],[0,"",12704172,3756370,12703838,3756368],[0,"",12703847,3755339,12703886,3755387,12703908,3755424,12703924,3755468,12703936,3755525,12703937,3755553,12703921,3755668,12703898,3755801,12703887,3755822],[0,"",12703849,3752549,12703925,3752770],[0,"",12703861,3752932,12703853,3752910],[0,"",12703853,3752431,12703874,3752426,12703892,3752480],[0,"",12704432,3751700,12704664,3751742],[0,"",12703870,3755924,12703856,3756015],[0,"",12703875,3756369,12703885,3756305,12703884,3756295,12703872,3756293],[0,"",12703948,3751745,12703876,3751950],[0,"",12703877,3751838,12703914,3751735],[0,"",12703881,3756274,12703825,3756398,12703819,3756439,12703825,3756472,12703835,3756500],[0,"",12703883,3756267,12703881,3756274],[0,"",12703939,3756062,12703912,3756084,12703883,3756267],[0,"",12703944,3756316,12703884,3756313],[0,"",12703889,3752977,12703922,3752969,12703941,3753016],[0,"",12703940,3751700,12704033,3751728],[0,"",12703892,3756262,12703918,3756263,12703920,3756177],[0,"",12703900,3756500,12703902,3756488,12703876,3756486,12703880,3756457,12703946,3756479,12703933,3756500],[0,"",12703898,3756176,12704162,3756183],[0,"",12703949,3752918,12703877,3752937,12703877,3752946,12703907,3753024],[0,"",12703907,3756314,12703907,3756263],[0,"",12703944,3756316,12703944,3756289,12703907,3756289],[0,"",12703983,3751756,12703909,3751958],[0,"",12703913,3752818,12704014,3753099],[0,"",12703916,3752155,12703962,3752028],[0,"",12704140,3755370,12704121,3755357,12703927,3755296],[0,"",12703928,3756178,12703932,3756096,12703941,3756036],[0,"",12703936,3755984,12703925,3755903,12703931,3755870],[0,"",12703931,3755870,12703940,3755843,12703955,3755828,12703979,3755820,12704004,3755817,12704030,3755822,12704058,3755835,12704080,3755852],[0,"",12704025,3756002,12703988,3755871,12703986,3755852,12703980,3755850,12703931,3755870],[0,"",12703933,3755869,12703945,3755879,12703957,3755883,12703966,3755936,12703987,3755994],[0,"",12703934,3755970,12704013,3755955],[0,"",12704003,3753068,12703938,3753085,12703935,3753082],[0,"",12704114,3755987,12704094,3755997,12704036,3756005,12703936,3755984],[0,"",12703936,3755984,12703941,3756036],[0,"",12703937,3756080,12704055,3756079,12704135,3756072],[0,"",12704692,3752496,12703938,3752405],[0,"",12703940,3752089,12703989,3752099],[0,"",12703941,3756036,12704018,3756039,12704073,3756036],[0,"",12703942,3752900,12703983,3752890,12704005,3752877,12704096,3752855],[0,"",12703944,3756316,12703967,3756318,12703981,3756327,12703994,3756342,12703996,3756369],[0,"",12703989,3754802,12703945,3754716],[0,"",12703946,3756369,12703947,3756335],[0,"",12703947,3754745,12704327,3754640,12704456,3754614],[0,"",12703952,3752713,12704040,3752694],[0,"",12704047,3754174,12703882,3754228,12703754,3754278,12703774,3754316,12703976,3754243,12703955,3754204],[0,"",12703955,3752586,12704024,3752774],[0,"",12703970,3756493,12703964,3756500],[0,"",12703957,3752942,12704112,3752904],[0,"",12703964,3756334,12703964,3756369],[0,"",12703968,3756125,12703965,3756178],[0,"",12703967,3756037,12703972,3755991],[0,"",12704087,3756127,12703968,3756125],[0,"",12703970,3756080,12703968,3756125],[0,"",12703969,3752029,12704010,3751920],[0,"",12703973,3752938,12703999,3753014,12704006,3753023,12704017,3753027],[0,"",12703981,3754710,12703990,3754733],[0,"",12703983,3756398,12704110,3756397],[0,"",12703986,3756179,12703987,3756125],[0,"",12703990,3751975,12704032,3751984],[0,"",12703991,3756080,12703991,3756061,12704078,3756059],[0,"",12704020,3754793,12703994,3754732],[0,"",12703999,3752074,12704103,3752103,12704306,3752067,12704282,3751980,12704306,3751975,12704328,3752064,12704327,3752083,12704340,3752122,12704391,3752113],[0,"",12704048,3752185,12704027,3752253,12703999,3752323],[0,"",12704000,3756125,12704001,3756080],[0,"",12704000,3756038,12704003,3755998],[0,"",12704028,3753058,12704002,3753065],[0,"",12704126,3752694,12704026,3752415,12704002,3752336],[0,"",12704003,3752931,12704029,3753004,12704017,3753027,12704028,3753058,12704154,3753026],[0,"",12704003,3755924,12704092,3755906],[0,"",12704004,3751919,12704055,3751779],[0,"",12704007,3754696,12704048,3754781,12704046,3754793],[0,"",12704055,3752736,12704013,3752746],[0,"",12704019,3755977,12704107,3755960],[0,"",12704019,3756397,12704020,3756369],[0,"",12704022,3753041,12704125,3753014],[0,"",12704022,3756180,12704023,3756126],[0,"",12704022,3752642,12704101,3752625],[0,"",12704083,3752968,12704022,3752985],[0,"",12704023,3754691,12704051,3754751,12704036,3754756],[0,"",12704770,3752345,12704027,3752253],[0,"",12704027,3755868,12704042,3755916],[0,"",12704032,3756038,12704036,3756005],[0,"",12704033,3756126,12704033,3756079],[0,"",12704040,3756419,12704041,3756397],[0,"",12704042,3752459,12704069,3752455,12704078,3752482,12704053,3752489],[0,"",12704640,3752415,12704563,3752564,12704543,3752585,12704513,3752596,12704048,3752714],[0,"",12704048,3752088,12704062,3752077,12704070,3752051],[0,"",12704050,3754686,12704086,3754758],[0,"",12704056,3752330,12704069,3752257],[0,"",12704087,3756127,12704071,3756021,12704057,3755970],[0,"",12704057,3754793,12704060,3754765,12704123,3754748,12704137,3754776],[0,"",12704060,3756181,12704061,3756127],[0,"",12704064,3756127,12704065,3756079],[0,"",12704132,3753031,12704121,3753008,12704092,3752989,12704065,3752916],[0,"",12704161,3751886,12704076,3751867],[0,"",12704076,3755714,12704189,3755658,12704174,3755637],[0,"",12704078,3754677,12704112,3754751],[0,"",12704079,3755681,12704174,3755637,12704195,3755632,12704205,3755624,12704215,3755623,12704237,3755631,12704246,3755626,12704271,3755632,12704278,3755647],[0,"",12704086,3752147,12704024,3752133,12704020,3752136,12704024,3752140,12704124,3752161,12704126,3752174,12704121,3752194],[0,"",12704103,3756182,12704087,3756127],[0,"",12704146,3756117,12704092,3756123,12704087,3756127],[0,"",12704327,3755630,12704311,3755632,12704264,3755656,12704192,3755683,12704087,3755737],[0,"",12704142,3755903,12704094,3755913],[0,"",12704101,3751942,12704150,3751802],[0,"",12704104,3752880,12704261,3752846,12704282,3752911,12704126,3752946],[0,"",12704108,3752463,12704136,3752456],[0,"",12704123,3752549,12704109,3752510],[0,"",12704109,3754668,12704123,3754696],[0,"",12704110,3756422,12704308,3756418],[0,"",12704179,3756003,12704173,3755988,12704161,3755978,12704133,3755974,12704111,3755977],[0,"",12704116,3756342,12704111,3756348,12704110,3756377,12704111,3756500],[0,"",12704116,3752550,12704163,3752683],[0,"",12704135,3752873,12704128,3752854,12704133,3752849,12704242,3752825,12704252,3752828,12704261,3752846],[0,"",12704136,3752196,12704151,3752262,12704149,3752291,12704136,3752340],[0,"",12704137,3754776,12704147,3754798],[0,"",12704137,3754776,12704425,3754694,12704419,3754685,12704413,3754623],[0,"",12704214,3751745,12704137,3751950],[0,"",12704138,3752352,12704126,3752427,12704164,3752539],[0,"",12704141,3756226,12704172,3756226],[0,"",12704164,3752218,12704142,3752222],[0,"",12704144,3755680,12704170,3755708],[0,"",12704168,3752936,12704145,3752871],[0,"",12704151,3754657,12704163,3754685],[0,"",12704152,3752940,12704159,3752957,12704167,3752960,12704280,3752939,12704286,3752937,12704290,3752930,12704282,3752911],[0,"",12704154,3752094,12704170,3752078],[0,"",12704154,3751909,12704212,3751899],[0,"",12704156,3756159,12704234,3756155,12704346,3756157,12704398,3756116],[0,"",12704164,3752218,12704156,3752193],[0,"",12704159,3753043,12704308,3752998,12704314,3752994,12704303,3752967,12704295,3752964,12704170,3753000,12704166,3753003,12704168,3753010],[0,"",12704177,3752271,12704164,3752218],[0,"",12704164,3752539,12704186,3752609,12704231,3752735],[0,"",12704172,3756374,12704218,3756374,12704221,3756500],[0,"",12704236,3754936,12704172,3754930],[0,"",12704172,3756235,12704271,3756236],[0,"",12704308,3756418,12704300,3756400,12704294,3756357,12704270,3756327,12704264,3756322,12704172,3756321],[0,"",12704277,3756259,12704278,3756279,12704173,3756288],[0,"",12704174,3751852,12704197,3751941],[0,"",12704412,3754729,12704177,3754799],[0,"",12704278,3756056,12704263,3756081,12704210,3756072,12704180,3756081,12704166,3756090,12704164,3756098,12704178,3756156],[0,"",12704223,3755995,12704176,3756015,12704179,3756003],[0,"",12704212,3755938,12704207,3755991,12704179,3756003],[0,"",12704331,3752576,12704186,3752609],[0,"",12704186,3754678,12704237,3754781],[0,"",12704224,3751936,12704189,3751815],[0,"",12704196,3755682,12704204,3755692,12704194,3755697],[0,"",12704194,3755127,12704221,3754987,12704233,3754952,12704244,3754897,12704366,3754855,12704448,3754843],[0,"",12704197,3755931,12704203,3755869,12704204,3755866,12704211,3755866,12704217,3755810,12704226,3755806,12704273,3755810],[0,"",12704201,3755742,12704203,3755761,12704192,3755822,12704184,3755906,12704187,3755924,12704212,3755938],[0,"",12704260,3752592,12704205,3752438],[0,"",12704205,3754716,12704243,3754705],[0,"",12704366,3756500,12704381,3756491],[0,"",12704208,3755057,12704233,3755060],[0,"",12704285,3751869,12704209,3751883],[0,"",12704209,3755637,12704219,3755653,12704235,3755647],[0,"",12704210,3752184,12704235,3752278],[0,"",12704303,3755968,12704211,3755964],[0,"",12704212,3755938,12704300,3755932,12704316,3755925],[0,"",12704212,3754642,12704258,3754741],[0,"",12704219,3756284,12704215,3756236],[0,"",12704276,3756439,12704254,3756446,12704219,3756446],[0,"",12704221,3754987,12704310,3754981,12704365,3754987,12704403,3754978,12704430,3754979,12704544,3755039,12704697,3755130,12704692,3755156],[0,"",12704236,3751700,12704225,3751731],[0,"",12704244,3754183,12704230,3754141],[0,"",12704261,3751930,12704231,3751817],[0,"",12704231,3755641,12704255,3755689,12704248,3755692,12704269,3755715],[0,"",12704252,3752918,12704233,3752852],[0,"",12704250,3756281,12704245,3756236],[0,"",12704248,3752556,12704318,3752541],[0,"",12704274,3756012,12704248,3756044],[0,"",12704265,3754178,12704250,3754134],[0,"",12704252,3754638,12704291,3754731],[0,"",12704291,3754805,12704287,3754854,12704255,3754853,12704259,3754803],[0,"",12704260,3756155,12704192,3756191,12704187,3756200,12704188,3756213,12704194,3756220,12704202,3756222,12704243,3756200,12704279,3756195],[0,"",12704261,3756421,12704262,3756381],[0,"",12704281,3755677,12704274,3755674,12704264,3755656],[0,"",12704287,3754174,12704269,3754125],[0,"",12704301,3751923,12704273,3751825],[0,"",12704278,3752160,12704276,3752148,12704282,3752137,12704336,3752126,12704340,3752122],[0,"",12704284,3752171,12704315,3752288,12704303,3752361],[0,"",12704285,3754630,12704327,3754720],[0,"",12704308,3754169,12704285,3754108],[0,"",12704285,3755736,12704327,3755683],[0,"",12704317,3756022,12704288,3756061],[0,"",12704289,3751884,12704381,3751869],[0,"",12704325,3754166,12704223,3754187,12704212,3754156,12704215,3754149,12704222,3754143,12704273,3754122,12704299,3754089],[0,"",12704299,3756124,12704331,3756137],[0,"",12704381,3752221,12704301,3752235],[0,"",12704331,3752576,12704286,3752447,12704301,3752373],[0,"",12704315,3754758,12704303,3754727],[0,"",12704316,3754982,12704306,3755028],[0,"",12704306,3752067,12704327,3752083],[0,"",12704390,3756500,12704367,3756476,12704308,3756418],[0,"",12704311,3752915,12704398,3752897,12704414,3752940,12704327,3752961],[0,"",12704446,3752492,12704311,3752522],[0,"",12704316,3755925,12704331,3755912,12704351,3755907,12704415,3755923,12704457,3755927],[0,"",12704366,3755936,12704361,3755921,12704352,3755919,12704316,3755925],[0,"",12704341,3756035,12704334,3756044,12704337,3756051,12704318,3756073],[0,"",12704321,3754620,12704362,3754710],[0,"",12704325,3752166,12704358,3752294],[0,"",12704331,3752576,12704352,3752635,12704408,3752773,12704473,3752958],[0,"",12704501,3752562,12704432,3752554,12704331,3752576],[0,"",12704434,3752845,12704395,3752848,12704334,3752863],[0,"",12704336,3754199,12704299,3754089,12704301,3754080,12704310,3754071,12704382,3754047],[0,"",12704336,3751917,12704426,3752235,12704441,3752304],[0,"",12704336,3752987,12704449,3752954,12704451,3752944,12704432,3752893,12704426,3752882,12704412,3752869,12704402,3752864,12704300,3752885,12704341,3753001],[0,"",12704339,3752453,12704352,3752379],[0,"",12704341,3756115,12704358,3756089],[0,"",12704347,3751958,12704446,3751941],[0,"",12704350,3754601,12704363,3754633],[0,"",12704359,3752511,12704349,3752484,12704351,3752455],[0,"",12704356,3751840,12704393,3751700],[0,"",12704358,3751997,12704456,3751980],[0,"",12704359,3754858,12704358,3754884,12704365,3754908],[0,"",12704485,3756262,12704513,3756218,12704521,3756213,12704528,3756233,12704524,3756274,12704532,3756308,12704519,3756318,12704500,3756347,12704465,3756374,12704458,3756397,12704442,3756414,12704360,3756469],[0,"",12704363,3752160,12704399,3752299],[0,"",12704456,3754614,12704440,3754679,12704425,3754694,12704366,3754855],[0,"",12704366,3755936,12704372,3755937,12704370,3755997,12704360,3755997,12704362,3755939,12704366,3755936],[0,"",12704366,3754633,12704394,3754701],[0,"",12704369,3752036,12704468,3752019],[0,"",12704467,3755939,12704460,3756035,12704454,3756041,12704443,3756045,12704405,3756044,12704395,3756041,12704382,3756009,12704370,3755997],[0,"",12704391,3751908,12704374,3751843],[0,"",12704656,3752057,12704560,3752041,12704474,3752041,12704375,3752058],[0,"",12704389,3755584,12704378,3755583],[0,"",12704566,3753788,12704488,3753802,12704379,3753839],[0,"",12704500,3752222,12704386,3752241],[0,"",12704487,3752088,12704389,3752106],[0,"",12704461,3755550,12704417,3755586,12704413,3755587,12704405,3755576],[0,"",12704408,3752773,12704611,3752719,12704652,3752703,12704675,3752688,12704708,3752655,12704826,3752437],[0,"",12704412,3755654,12704474,3755634,12704450,3755579,12704450,3755559],[0,"",12704417,3755586,12704442,3755585,12704450,3755579],[0,"",12704419,3752050,12704448,3752146],[0,"",12704518,3752313,12704530,3752242,12704456,3751980,12704424,3751852],[0,"",12704679,3756445,12704675,3756436,12704649,3756420,12704642,3756380,12704628,3756352,12704589,3756315,12704567,3756252,12704550,3756234,12704521,3756213,12704511,3756192,12704499,3756132,12704491,3756128,12704438,3756126,12704428,3756121,12704427,3756117],[0,"",12704519,3755673,12704471,3755696,12704428,3755703],[0,"",12704454,3752680,12704431,3752616],[0,"",12704442,3756414,12704433,3756410,12704445,3756391,12704428,3756398,12704424,3756392,12704433,3756366],[0,"",12704437,3752970,12704434,3752960],[0,"",12704443,3752147,12704482,3752300,12704432,3752554,12704450,3752611],[0,"",12704448,3754989,12704470,3754974,12704557,3754869],[0,"",12704870,3752006,12704509,3751940,12704449,3751950],[0,"",12704450,3754261,12704620,3754201],[0,"",12704456,3754614,12704468,3754615],[0,"",12704457,3754993,12704461,3755005,12704532,3755129,12704530,3755144],[0,"",12704467,3755939,12704457,3755927],[0,"",12704457,3755927,12704585,3755785,12704632,3755701,12704648,3755693],[0,"",12704523,3755764,12704504,3755783,12704459,3755812],[0,"",12704460,3754756,12704542,3754738,12704531,3754696],[0,"",12704461,3755550,12704470,3755557,12704487,3755595,12704495,3755617,12704503,3755651,12704503,3755666,12704489,3755707,12704491,3755720,12704500,3755739,12704523,3755764],[0,"",12704482,3755489,12704468,3755483,12704445,3755462,12704438,3755462,12704434,3755467,12704461,3755550],[0,"",12704465,3754715,12704582,3754682,12704706,3754639],[0,"",12704574,3755880,12704496,3755945,12704475,3755947,12704467,3755939],[0,"",12704468,3752945,12704518,3752932],[0,"",12704472,3754658,12704618,3754630,12704732,3754594,12704752,3754585],[0,"",12704474,3754346,12704523,3754326],[0,"",12704476,3754620,12704536,3754612,12704565,3754597,12704671,3754570,12704737,3754548,12704841,3754508,12704924,3754470],[0,"",12704477,3752141,12704521,3752293],[0,"",12704551,3755822,12704545,3755820,12704527,3755827,12704480,3755858],[0,"",12704489,3752027,12704472,3752033,12704489,3752027,12704471,3751992,12704462,3751961,12704482,3751955],[0,"",12704482,3755398,12704499,3755397,12704569,3755424,12704622,3755426,12704622,3755435,12704587,3755443,12704575,3755450,12704566,3755462],[0,"",12704486,3754562,12704504,3754564,12704568,3754550,12704576,3754554],[0,"",12704486,3754390,12704495,3754390,12704531,3754377,12704654,3754330,12704668,3754321,12704895,3754261],[0,"",12704486,3756089,12704484,3756084,12704489,3756068],[0,"",12704576,3755589,12704555,3755601,12704529,3755605,12704503,3755602,12704487,3755595],[0,"",12704624,3752103,12704521,3752086,12704487,3752090],[0,"",12704490,3755704,12704497,3755701],[0,"",12704491,3754751,12704491,3754708],[0,"",12704491,3756116,12704485,3756090,12704504,3756073,12704505,3756051,12704513,3756035,12704528,3756020,12704529,3756007],[0,"",12704619,3755661,12704602,3755665,12704492,3755722],[0,"",12704501,3751927,12704488,3751884,12704495,3751883],[0,"",12704498,3754461,12704534,3754454],[0,"",12704500,3754828,12704545,3754864,12704557,3754869],[0,"",12704506,3755019,12704532,3755068],[0,"",12704509,3751940,12704490,3751864,12704507,3751798],[0,"",12704510,3752475,12704523,3752400],[0,"",12704534,3751700,12704512,3751782],[0,"",12704518,3752476,12704501,3752562,12704570,3752731,12704638,3752913],[0,"",12704518,3754916,12704551,3754933,12704613,3754976],[0,"",12704521,3754420,12704579,3754404,12704585,3754420],[0,"",12704522,3752212,12704568,3752204],[0,"",12704523,3755764,12704564,3755808],[0,"",12704541,3755864,12704524,3755852],[0,"",12704621,3754459,12704609,3754430,12704594,3754433,12704585,3754420,12704525,3754435],[0,"",12704603,3754771,12704608,3754784,12704545,3754864],[0,"",12704613,3754976,12704563,3755008,12704547,3755040],[0,"",12704552,3753763,12704547,3753758],[0,"",12704552,3753763,12704649,3753921],[0,"",12705424,3753516,12704667,3753727,12704553,3753759,12704552,3753763],[0,"",12704555,3755975,12704586,3755973,12704638,3755940,12704659,3755904,12704738,3755837,12704761,3755833,12704860,3755855,12704870,3755854],[0,"",12704579,3752535,12704559,3752528,12704543,3752511,12704556,3752448],[0,"",12704634,3755092,12704646,3755002,12704655,3754992,12704656,3754986,12704557,3754869],[0,"",12704557,3754869,12704584,3754866,12704618,3754850,12704647,3754844,12704676,3754844,12704736,3754854,12705066,3755036],[0,"",12704561,3752392,12704564,3752364,12704555,3752332,12704569,3752274,12704601,3752247],[0,"",12704568,3752555,12704580,3752560],[0,"",12704726,3756037,12704693,3756024,12704675,3756023,12704624,3756005,12704620,3755996,12704601,3755991,12704594,3755999,12704570,3755989],[0,"",12704571,3756261,12704595,3756253,12704608,3756212,12704617,3756204,12704648,3756200,12704672,3756216,12704742,3756182],[0,"",12704574,3755880,12704590,3755863,12704596,3755869,12704596,3755877,12704574,3755880],[0,"",12704675,3756023,12704667,3756023,12704617,3756047,12704584,3756073,12704575,3756088],[0,"",12704575,3756116,12704577,3756107,12704586,3756106,12704586,3756088],[0,"",12704576,3754554,12704635,3754664,12704662,3754742,12704715,3754690,12704807,3754590,12704898,3754503,12704941,3754447],[0,"",12704576,3754554,12704723,3754513],[0,"",12704583,3751981,12704593,3751955,12704583,3751981,12704590,3751983],[0,"",12704587,3754133,12704657,3754270,12704668,3754326,12704705,3754432,12704723,3754513,12704749,3754580,12704768,3754617,12704828,3754688],[0,"",12704589,3754469,12704604,3754506,12704633,3754498,12704629,3754485,12704696,3754468,12704682,3754441,12704589,3754469,12704581,3754454,12704551,3754463,12704534,3754454,12704527,3754441,12704514,3754395,12704597,3754365,12704621,3754422,12704609,3754430],[0,"",12704666,3756264,12704654,3756266,12704642,3756258,12704626,3756262,12704590,3756256],[0,"",12704664,3755816,12704620,3755835,12704590,3755863],[0,"",12704592,3753938,12704663,3754109],[0,"",12704678,3754844,12704674,3754854,12704593,3754915],[0,"",12704606,3755075,12704595,3755149],[0,"",12704772,3755493,12704637,3755520,12704595,3755519],[0,"",12704595,3755519,12704509,3755541,12704501,3755534,12704482,3755489,12704486,3755484,12704566,3755462,12704575,3755463,12704595,3755519],[0,"",12704601,3752247,12704565,3752219,12704595,3752099],[0,"",12704601,3752247,12704626,3752229],[0,"",12704692,3753810,12704602,3753847],[0,"",12704606,3756332,12704644,3756327,12704654,3756330,12704672,3756326,12704703,3756299,12704705,3756284,12704718,3756281],[0,"",12704608,3752632,12704675,3752688],[0,"",12704645,3752579,12704605,3752568,12704603,3752564,12704609,3752554],[0,"",12704680,3752778,12704637,3752789,12704611,3752719],[0,"",12704613,3754976,12704655,3754946,12704738,3754961,12704751,3754958,12704755,3754953],[0,"",12704619,3752861,12705243,3752713,12705251,3752707],[0,"",12704635,3751936,12704629,3751935,12704619,3751960],[0,"",12704628,3752915,12704621,3752898],[0,"",12704681,3752256,12704626,3752229,12704628,3752189,12704646,3752148,12704624,3752103],[0,"",12704673,3752087,12704624,3752103],[0,"",12704683,3752289,12704655,3752301,12704644,3752291,12704631,3752300,12704625,3752326],[0,"",12704731,3752188,12704684,3752202,12704677,3752189,12704628,3752189],[0,"",12704632,3752401,12704642,3752328],[0,"",12704632,3755701,12704630,3755686,12704619,3755666,12704642,3755681,12704648,3755693],[0,"",12704675,3755571,12704661,3755574,12704651,3755569,12704637,3755520],[0,"",12704637,3752607,12704719,3752637,12704808,3752872],[0,"",12704640,3755965,12704681,3755987],[0,"",12704644,3754685,12704704,3754666],[0,"",12704646,3756068,12704684,3756049],[0,"",12704648,3755693,12704658,3755692,12704709,3755707,12704788,3755691,12704807,3755693,12704966,3755735,12704978,3755719],[0,"",12704703,3752841,12704652,3752703],[0,"",12704661,3752040,12704654,3752039],[0,"",12704655,3754989,12704665,3754991,12704663,3755001],[0,"",12704656,3752057,12704794,3752301],[0,"",12704656,3752057,12704682,3751966,12704642,3751823,12704675,3751700],[0,"",12704657,3754270,12704775,3754218],[0,"",12704694,3754804,12704654,3754822,12704661,3754844],[0,"",12704764,3753984,12704675,3754014,12704661,3753987],[0,"",12704662,3754754,12704694,3754804,12704719,3754850],[0,"",12704665,3754991,12704677,3754950],[0,"",12704666,3752146,12704699,3752135],[0,"",12704667,3753727,12704676,3753746,12704675,3753752,12704692,3753810,12704771,3754000,12704808,3754064],[0,"",12704667,3756134,12704716,3756117,12704737,3756091],[0,"",12704672,3756339,12704669,3756336,12704671,3756326],[0,"",12704672,3756339,12704665,3756350,12704667,3756355,12704681,3756361,12704696,3756426,12704712,3756456,12704718,3756480,12704717,3756500],[0,"",12704817,3756386,12704745,3756345,12704723,3756340,12704672,3756339],[0,"",12704675,3753752,12704702,3753746,12704771,3753720],[0,"",12704675,3756023,12704684,3756049,12704690,3756055,12704723,3756074,12704725,3756088],[0,"",12704744,3755903,12704739,3755916,12704720,3755925,12704707,3755937,12704710,3755944,12704698,3755968,12704678,3755993,12704675,3756023],[0,"",12704675,3752552,12704772,3752587,12704816,3752705],[0,"",12704677,3756000,12704701,3755996],[0,"",12704679,3756130,12704685,3756139],[0,"",12704697,3752409,12704712,3752337,12704677,3752280,12704681,3752256],[0,"",12704681,3752256,12704773,3752223],[0,"",12704687,3755505,12704689,3755510],[0,"",12704692,3752201,12704716,3752243],[0,"",12704692,3752122,12704738,3752105],[0,"",12704749,3756111,12704693,3756175],[0,"",12704709,3755707,12704694,3755714],[0,"",12704695,3754252,12704675,3754215,12704770,3754170],[0,"",12704806,3753790,12704760,3753789,12704728,3753800,12704721,3753811,12704696,3753820],[0,"",12704698,3756026,12704711,3755998],[0,"",12704738,3752340,12704742,3752319,12704702,3752248],[0,"",12704704,3752498,12705306,3752573,12705339,3752582,12705456,3752643],[0,"",12704740,3754663,12704706,3754602],[0,"",12704707,3754439,12704941,3754374],[0,"",12704712,3754956,12704700,3754997,12704718,3755000,12704730,3754960],[0,"",12704714,3754921,12704751,3754928],[0,"",12704714,3753741,12704728,3753770],[0,"",12704718,3752065,12704705,3752063,12704723,3752095],[0,"",12704832,3754819,12704786,3754834,12704766,3754796,12704715,3754810,12704722,3754827],[0,"",12704722,3756284,12704718,3756281,12704709,3756253,12704732,3756246,12704738,3756240,12704810,3756224],[0,"",12704727,3756371,12704749,3756373,12704742,3756419,12704795,3756425],[0,"",12704729,3755159,12704873,3754686,12704886,3754631,12704897,3754605,12704948,3754425,12704958,3754414,12705322,3754309,12705424,3754275,12706280,3754019],[0,"",12704730,3755967,12704750,3755969,12704789,3756016,12704836,3756045,12704839,3756070,12704830,3756093],[0,"",12704731,3756099,12704781,3756130,12704804,3756133],[0,"",12704732,3752021,12704846,3752040],[0,"",12704732,3754594,12704759,3754642],[0,"",12704738,3752105,12704876,3752152],[0,"",12704835,3751711,12704798,3751852,12704792,3751881,12704795,3751888,12704763,3751912,12704718,3752065,12704738,3752105],[0,"",12704740,3755443,12704748,3755434,12704833,3755436,12704856,3755444,12704898,3755468,12705001,3755538,12705062,3755601,12705059,3755609],[0,"",12704790,3754959,12704755,3754953,12704746,3754942,12704758,3754905,12704722,3754898,12704710,3754935,12704746,3754942],[0,"",12704746,3752024,12704754,3751996,12704837,3752011,12704830,3752038],[0,"",12704747,3755969,12704759,3755949],[0,"",12704755,3754915,12704750,3754914],[0,"",12704816,3752705,12704752,3752721],[0,"",12704756,3756167,12704772,3756165,12704786,3756194,12704791,3756197,12704810,3756224],[0,"",12704763,3753700,12704794,3753772,12704849,3753860],[0,"",12704835,3755870,12704823,3755895,12704825,3755902,12704844,3755916,12704843,3755945,12704835,3755946,12704830,3755932,12704819,3755921,12704764,3755909],[0,"",12704800,3755970,12704765,3755985],[0,"",12704837,3755700,12704784,3755797,12704767,3755816],[0,"",12704767,3753991,12704837,3753959,12704875,3753948],[0,"",12704835,3752564,12704797,3752573,12704786,3752547,12704769,3752541],[0,"",12704770,3755026,12705020,3755073,12705032,3755120],[0,"",12704830,3756093,12704780,3756095,12704770,3756100],[0,"",12704773,3752223,12704827,3752242],[0,"",12704917,3751872,12704929,3751921,12704927,3751930,12704914,3751954,12704881,3751990,12704846,3752040,12704820,3752133,12704773,3752223],[0,"",12704776,3754227,12704870,3754200],[0,"",12704778,3755892,12704803,3755857,12704822,3755865],[0,"",12704780,3754246,12704809,3754239],[0,"",12704782,3752030,12704773,3752068,12704794,3752071,12704804,3752033],[0,"",12704783,3756048,12704802,3756024],[0,"",12704784,3754269,12704818,3754260],[0,"",12704788,3755789,12704822,3755800],[0,"",12704789,3752031,12704788,3752036],[0,"",12704789,3754291,12704776,3754227,12704774,3754183,12704770,3754170,12704842,3754132],[0,"",12704795,3751888,12704896,3751973,12704960,3751994],[0,"",12704796,3752325,12704881,3752425],[0,"",12704797,3756022,12704867,3755981],[0,"",12704837,3754908,12704799,3755032],[0,"",12704800,3754220,12704820,3754265,12704841,3754260,12704822,3754214],[0,"",12704835,3751922,12704818,3751938,12704803,3751993],[0,"",12704846,3756334,12704813,3756324,12704801,3756348,12704805,3756349],[0,"",12704809,3756065,12704839,3756068,12704854,3756040],[0,"",12704810,3756224,12704864,3756241,12704897,3756237],[0,"",12704830,3756093,12704800,3756139,12704800,3756149,12704820,3756188,12704823,3756207,12704817,3756218,12704810,3756224],[0,"",12704827,3752037,12704812,3752090],[0,"",12704822,3755865,12704813,3755882],[0,"",12704899,3753768,12704813,3753801],[0,"",12704827,3754821,12704814,3754787],[0,"",12704815,3752512,12704941,3752841],[0,"",12704815,3754876,12704943,3754943,12704963,3754926],[0,"",12704816,3752705,12704854,3752805],[0,"",12705192,3752558,12705182,3752607,12705152,3752626,12704816,3752705],[0,"",12704821,3756114,12704809,3756135,12704807,3756143,12704810,3756151,12704872,3756171,12704862,3756196,12704848,3756199,12704839,3756205,12704841,3756223,12704863,3756226],[0,"",12704924,3755929,12704923,3755923,12704912,3755912,12704860,3755882,12704822,3755865],[0,"",12704894,3754918,12704910,3754897,12704825,3754843],[0,"",12704826,3752267,12704886,3752332],[0,"",12704827,3755959,12704836,3755967,12704865,3755950,12704899,3755985,12704928,3756004],[0,"",12704928,3756004,12704927,3756034,12704922,3756048,12704907,3756061,12704866,3756076,12704849,3756096,12704830,3756093],[0,"",12704830,3754233,12704851,3754227,12704843,3754208],[0,"",12704830,3754824,12705023,3754937],[0,"",12704831,3755038,12704864,3754923],[0,"",12704831,3755805,12704870,3755748,12704879,3755727,12704876,3755726],[0,"",12704832,3752091,12704897,3752114],[0,"",12704892,3754939,12704834,3755145,12704834,3755160],[0,"",12704835,3753865,12704871,3753939,12704922,3754032],[0,"",12704863,3756303,12704841,3756296,12704835,3756306],[0,"",12704836,3754403,12704863,3754438,12704952,3754400],[0,"",12704844,3754275,12704837,3754261],[0,"",12704864,3756300,12704837,3756292],[0,"",12704881,3755530,12704839,3755536],[0,"",12704840,3754257,12704888,3754244],[0,"",12705107,3754204,12705045,3754001,12705037,3753983,12704991,3753926,12704971,3753886,12704840,3753678],[0,"",12704841,3756236,12704843,3756247],[0,"",12704853,3756321,12704842,3756319],[0,"",12704848,3752292,12704880,3752264,12704910,3752245],[0,"",12704851,3754753,12705433,3754572,12705548,3754539],[0,"",12704857,3751942,12704878,3751927,12704891,3751876],[0,"",12704869,3756292,12704858,3756288],[0,"",12704860,3755882,12704870,3755854],[0,"",12704926,3752248,12704910,3752245,12704901,3752209,12704864,3752195],[0,"",12704978,3755719,12704970,3755715,12704927,3755678,12704908,3755651,12704854,3755609,12704855,3755596,12704886,3755542,12704881,3755530,12704868,3755516],[0,"",12704869,3752441,12705014,3752824],[0,"",12704870,3755854,12704907,3755862,12704923,3755858,12704927,3755853,12704962,3755757,12704966,3755735],[0,"",12704963,3754832,12704912,3754802,12704871,3754848],[0,"",12704871,3755018,12704936,3755030],[0,"",12704877,3754995,12704943,3755006],[0,"",12704878,3753735,12704907,3753722,12704942,3753699,12704987,3753682],[0,"",12704886,3752332,12705185,3752662,12705204,3752678,12705324,3752750],[0,"",12704886,3752332,12704948,3752296],[0,"",12704886,3752156,12704963,3752180],[0,"",12704886,3754631,12704921,3754617],[0,"",12704936,3753934,12704889,3753848],[0,"",12704937,3754817,12704895,3754862],[0,"",12704897,3754605,12704968,3754583,12705261,3754506,12705317,3754479,12706359,3754163],[0,"",12704908,3755588,12704904,3755594],[0,"",12704904,3752220,12704939,3752207,12704946,3752211],[0,"",12704907,3754289,12704983,3753922,12705103,3753864,12705148,3753820,12705158,3753802],[0,"",12704922,3754955,12704914,3754979],[0,"",12704914,3754601,12704939,3754653],[0,"",12704924,3755723,12704916,3755736],[0,"",12704918,3752095,12704992,3752122],[0,"",12704919,3756069,12704927,3756051,12704935,3756053,12704951,3756024],[0,"",12705105,3754198,12704919,3754320],[0,"",12704952,3754721,12704991,3754802,12704921,3754878],[0,"",12704964,3753913,12704923,3753836],[0,"",12704923,3752680,12704929,3752698],[0,"",12704924,3755929,12704934,3755961,12704929,3755979,12704928,3756004],[0,"",12705046,3755937,12704985,3755924,12704924,3755929],[0,"",12704925,3754934,12704944,3754916],[0,"",12704928,3755056,12704952,3754973],[0,"",12704962,3755757,12704929,3755742],[0,"",12704931,3755883,12704932,3755877,12704975,3755888,12704990,3755844],[0,"",12704983,3753909,12704931,3753925],[0,"",12704931,3754176,12704953,3754183,12704960,3754182,12705063,3754114,12705074,3754112],[0,"",12704940,3754592,12704968,3754644],[0,"",12704941,3752265,12704991,3752169,12704997,3752168,12705020,3752179,12705012,3752202,12705014,3752210,12705022,3752215],[0,"",12704943,3755498,12705009,3755441],[0,"",12704948,3755831,12704950,3755826,12704956,3755828,12704952,3755835],[0,"",12704948,3752296,12705050,3752409,12705043,3752446],[0,"",12704980,3752146,12704917,3752263,12704948,3752296],[0,"",12704948,3752296,12704993,3752270],[0,"",12704950,3755985,12704996,3755999,12705005,3755975,12705024,3755981],[0,"",12705061,3755861,12704950,3755834],[0,"",12704953,3755060,12704969,3755010],[0,"",12704992,3755595,12704955,3755622],[0,"",12704963,3755885,12704956,3755908],[0,"",12705139,3756250,12705000,3756500],[0,"",12705001,3752252,12704990,3752246,12704997,3752230,12704994,3752224,12704967,3752214],[0,"",12704968,3754583,12704995,3754635],[0,"",12704968,3753989,12705125,3753906,12705185,3753880,12705240,3753888,12705342,3753921,12705364,3753920],[0,"",12705100,3752068,12705046,3752023,12704969,3751998],[0,"",12704971,3752778,12704953,3752727,12704998,3752717,12705016,3752767],[0,"",12705433,3754572,12705429,3754579,12705109,3754852,12704974,3754984],[0,"",12705009,3753670,12704997,3753654,12704978,3753639],[0,"",12704978,3755719,12705063,3755740,12705084,3755737,12705090,3755729,12705086,3755682,12705076,3755655,12705058,3755635,12705033,3755616,12704987,3755591,12704989,3755580,12705001,3755569],[0,"",12705268,3752264,12705124,3752196,12704980,3752146],[0,"",12704992,3752122,12704980,3752146],[0,"",12704982,3755066,12704995,3755025],[0,"",12704983,3754407,12704993,3754429,12705073,3754487],[0,"",12705103,3753864,12705057,3753812,12705054,3753795,12705047,3753781,12704995,3753716,12704987,3753682],[0,"",12704987,3753682,12705012,3753669,12705039,3753659],[0,"",12704991,3754802,12705093,3754776],[0,"",12704991,3752534,12705073,3752752],[0,"",12704992,3752122,12705218,3751700],[0,"",12705092,3752383,12704993,3752270],[0,"",12704993,3752270,12705100,3752068],[0,"",12704996,3755845,12705006,3755818,12705021,3755821],[0,"",12704999,3755868,12705006,3755847],[0,"",12705042,3756500,12705006,3756487],[0,"",12705046,3755052,12705020,3755038,12705010,3755071],[0,"",12705050,3752284,12705055,3752280,12705048,3752273,12705043,3752242,12705014,3752230],[0,"",12705018,3752607,12705114,3752584],[0,"",12705019,3754447,12705086,3754401,12705077,3754380],[0,"",12705020,3755073,12705164,3754957,12705509,3754736,12705584,3754695,12705655,3754665,12705769,3754642,12705864,3754613],[0,"",12705025,3753754,12705078,3753742,12705104,3753731,12705152,3753686,12705181,3753651],[0,"",12705026,3756450,12705100,3756476,12705131,3756491,12705132,3756500],[0,"",12705028,3755875,12705036,3755855],[0,"",12705030,3752539,12705044,3752571],[0,"",12705033,3752194,12705058,3752205,12705059,3752208,12705047,3752229],[0,"",12705074,3756445,12705036,3756431],[0,"",12705038,3754460,12705089,3754424],[0,"",12705083,3753992,12705061,3753971,12705053,3753968,12705038,3753951],[0,"",12705039,3753659,12705042,3753652,12705039,3753622],[0,"",12705158,3753802,12705143,3753796,12705109,3753762,12705082,3753724,12705072,3753701,12705039,3753659],[0,"",12705048,3752273,12705052,3752264],[0,"",12705124,3752196,12705050,3752335],[0,"",12705050,3752690,12705124,3752672],[0,"",12705299,3752410,12705092,3752383,12705050,3752409],[0,"",12705057,3752212,12705081,3752222,12705081,3752227,12705102,3752239],[0,"",12705154,3754427,12705117,3754436,12705059,3754475],[0,"",12705125,3753935,12705061,3753971],[0,"",12705072,3753701,12705100,3753700,12705134,3753711,12705230,3753789],[0,"",12705074,3756429,12705098,3756391,12705117,3756376],[0,"",12705075,3753984,12705139,3753950],[0,"",12705086,3752232,12705079,3752244],[0,"",12705080,3752221,12705094,3752215],[0,"",12705082,3756348,12705261,3756500],[0,"",12705135,3752271,12705082,3752371],[0,"",12705084,3754751,12705101,3754674,12705118,3754646,12705149,3754619,12705196,3754588,12705254,3754727,12705373,3754822,12705490,3754902],[0,"",12705087,3756352,12705145,3756308,12705117,3756287],[0,"",12705091,3756402,12705107,3756416],[0,"",12705229,3752315,12705094,3752253],[0,"",12705103,3752637,12705094,3752613],[0,"",12705155,3756411,12705123,3756435,12705100,3756476],[0,"",12705100,3752068,12705224,3752050,12705249,3751977,12705298,3751796,12705338,3751772],[0,"",12705532,3756195,12705131,3756491,12705123,3756500],[0,"",12705298,3751796,12705179,3751774,12705102,3751749],[0,"",12705106,3753916,12705156,3753967,12705168,3753972,12705403,3754155],[0,"",12705107,3754204,12705363,3754207],[0,"",12705107,3754204,12705191,3754347,12705282,3754404,12705342,3754533],[0,"",12705107,3756368,12705171,3756322,12705168,3756319,12705195,3756297],[0,"",12705107,3752229,12705241,3752292,12705329,3752355],[0,"",12705168,3752788,12705111,3752635],[0,"",12705125,3756384,12705141,3756372,12705123,3756356],[0,"",12705123,3752388,12705172,3752296,12705173,3752282,12705202,3752230],[0,"",12705124,3753599,12705204,3753675,12705237,3753692,12705268,3753740,12705326,3753766,12705334,3753774,12705337,3753837,12705341,3753837,12705340,3753909],[0,"",12705126,3752596,12705142,3752588,12705149,3752553],[0,"",12705148,3752673,12705127,3752679],[0,"",12705529,3756350,12705330,3756500],[0,"",12705129,3754365,12705212,3754572],[0,"",12705137,3752706,12705152,3752702],[0,"",12705139,3756250,12705432,3756500],[0,"",12705442,3756105,12705327,3756012,12705244,3756109,12705174,3756182,12705139,3756250],[0,"",12705148,3751831,12705283,3751854],[0,"",12705149,3752391,12705196,3752299],[0,"",12705150,3752337,12705271,3752379],[0,"",12705153,3756262,12705177,3756244,12705212,3756275],[0,"",12705184,3754349,12705164,3754426,12705154,3754429],[0,"",12705158,3753802,12705204,3753839],[0,"",12705253,3756500,12705257,3756497],[0,"",12705448,3751885,12705266,3751700],[0,"",12705272,3754886,12705172,3754798],[0,"",12705174,3756182,12705252,3756246],[0,"",12705233,3756418,12705177,3756369],[0,"",12705178,3752654,12705222,3752621,12705226,3752563],[0,"",12705268,3754395,12705252,3754421,12705180,3754493],[0,"",12705183,3753583,12705197,3753601,12705262,3753630,12705289,3753595,12705370,3753626],[0,"",12705185,3753880,12705204,3753839],[0,"",12705229,3752315,12705187,3752396],[0,"",12705189,3753659,12705220,3753648,12705229,3753636,12705233,3753617],[0,"",12705189,3756163,12705223,3756181],[0,"",12705442,3756105,12705189,3756292],[0,"",12705200,3752723,12705190,3752698],[0,"",12705465,3751700,12705645,3751886,12705700,3751940,12705714,3751948,12705703,3751906,12705667,3751872,12705528,3751716,12705535,3751700],[0,"",12705204,3752678,12705275,3752625],[0,"",12705204,3753839,12705246,3753873,12705370,3753918],[0,"",12705204,3753839,12705217,3753793],[0,"",12705210,3753821,12705264,3753838,12705261,3753845],[0,"",12705218,3756271,12705415,3756438],[0,"",12705257,3756400,12705187,3756338,12705218,3756316],[0,"",12705224,3756470,12705181,3756500],[0,"",12705209,3756500,12705236,3756480],[0,"",12705228,3753791,12705261,3753728,12705298,3753679,12705323,3753633,12705352,3753589,12705360,3753587],[0,"",12705317,3752376,12705229,3752315],[0,"",12705261,3752259,12705229,3752315],[0,"",12705237,3753692,12705251,3753685,12705256,3753674,12705253,3753660,12705262,3753630],[0,"",12705438,3756420,12705241,3756254],[0,"",12705242,3752000,12705382,3752025,12705559,3752053],[0,"",12705244,3756109,12705529,3756350],[0,"",12705245,3754903,12705283,3754951,12705272,3755024,12705288,3755064],[0,"",12705249,3751977,12705273,3751981,12705284,3751963,12705301,3751959,12705475,3751989],[0,"",12705254,3756165,12705304,3756208],[0,"",12705285,3752354,12705255,3752405],[0,"",12705263,3756238,12705460,3756404],[0,"",12705266,3756128,12705250,3756177,12705241,3756185,12705284,3756222,12705325,3756255,12705376,3756221],[0,"",12705486,3752370,12705347,3752320,12705268,3752264],[0,"",12705268,3752264,12705344,3752228,12705372,3752183,12705429,3752103,12705462,3752038],[0,"",12705280,3751700,12705271,3751703],[0,"",12705271,3756456,12705322,3756500],[0,"",12705272,3756437,12705318,3756402],[0,"",12705283,3754320,12705290,3754340,12705273,3754397],[0,"",12705288,3753847,12705273,3753885],[0,"",12705275,3755032,12705334,3755016,12705354,3755047],[0,"",12705276,3751878,12705291,3751880],[0,"",12705363,3752681,12705322,3752731,12705278,3752707],[0,"",12705279,3756139,12705308,3756116],[0,"",12705433,3752718,12705326,3752660,12705275,3752625,12705265,3752601,12705267,3752567,12705281,3752494],[0,"",12705595,3754311,12705282,3754404],[0,"",12705299,3752410,12705284,3752480],[0,"",12705450,3755009,12705411,3754973,12705286,3754877],[0,"",12705291,3751880,12705301,3751887,12705304,3751897,12705320,3751913,12705441,3751932,12705448,3751921,12705450,3751906,12705440,3751897,12705335,3751878],[0,"",12705291,3751880,12705309,3751810,12705351,3751816,12705351,3751823],[0,"",12705351,3753564,12705269,3753585,12705277,3753604,12705271,3753612,12705250,3753617,12705239,3753593,12705214,3753599,12705207,3753586,12705208,3753582,12705280,3753561,12705286,3753563,12705293,3753579],[0,"",12705300,3753781,12705303,3753833,12705294,3753834],[0,"",12705297,3756154,12705338,3756124],[0,"",12705347,3752320,12705299,3752410],[0,"",12705578,3752017,12705386,3752371,12705366,3752397,12705352,3752405,12705335,3752410,12705299,3752410],[0,"",12705335,3751878,12705301,3751887],[0,"",12705306,3756036,12705322,3756049],[0,"",12705306,3756206,12705348,3756241],[0,"",12705376,3753625,12705370,3753626,12705351,3753672,12705353,3753683,12705309,3753758],[0,"",12705373,3756154,12705309,3756098],[0,"",12705312,3754774,12705408,3754702],[0,"",12705388,3754833,12705313,3754898],[0,"",12705314,3753896,12705319,3753835],[0,"",12705319,3755020,12705302,3754992,12705324,3754977,12705506,3754816,12705541,3754803],[0,"",12705363,3754207,12705314,3754290,12705322,3754309],[0,"",12705331,3755009,12705389,3754956],[0,"",12705335,3751878,12705351,3751823,12705497,3751734],[0,"",12705336,3753802,12705374,3753803,12705380,3753800,12705451,3753799],[0,"",12705337,3753832,12705449,3753831],[0,"",12705341,3755960,12705374,3755925,12705390,3755912,12705527,3755728,12705530,3755534,12705556,3755503,12705558,3755403,12705417,3755401,12705410,3755719],[0,"",12705562,3751905,12705554,3751891,12705365,3751700],[0,"",12705344,3752228,12705446,3752261],[0,"",12705344,3753697,12705379,3753707,12705381,3753720],[0,"",12705346,3756274,12705514,3756149],[0,"",12705415,3756255,12705349,3756309],[0,"",12705349,3753772,12705346,3753755,12705372,3753705],[0,"",12705370,3756500,12705353,3756484],[0,"",12705354,3754298,12705388,3754374],[0,"",12705566,3753601,12705465,3753564,12705445,3753565,12705420,3753558,12705386,3753556,12705356,3753577],[0,"",12705379,3756225,12705405,3756205,12705360,3756166],[0,"",12705395,3756140,12705361,3756110],[0,"",12705363,3754207,12705397,3754227,12705424,3754275,12705518,3754478],[0,"",12705470,3754031,12705431,3754118,12705363,3754207],[0,"",12705369,3753609,12705379,3753606,12705393,3753585,12705405,3753556],[0,"",12705430,3751700,12705438,3751708,12705417,3751719,12705399,3751700],[0,"",12705377,3753706,12705386,3753691,12705405,3753690],[0,"",12705380,3753766,12705377,3753915],[0,"",12705379,3754290,12705415,3754366],[0,"",12705382,3756149,12705425,3756186,12705485,3756143,12705442,3756105],[0,"",12705382,3753633,12705485,3753657,12705548,3753666],[0,"",12705480,3756388,12705384,3756303],[0,"",12705387,3752242,12705405,3752210],[0,"",12705393,3754285,12705430,3754362],[0,"",12705396,3753669,12705405,3753667,12705445,3753565],[0,"",12705397,3754227,12705415,3754197,12705534,3754160],[0,"",12705450,3752674,12705379,3752636,12705398,3752614],[0,"",12705399,3756136,12705443,3756173],[0,"",12705405,3753667,12705421,3753675,12705421,3753704],[0,"",12705502,3756372,12705406,3756286],[0,"",12705409,3753859,12705410,3753760],[0,"",12705411,3754973,12705513,3754881,12705801,3754766,12705939,3754723],[0,"",12705411,3756252,12705493,3756192,12705512,3756208],[0,"",12705412,3753704,12705450,3753705,12705450,3753724],[0,"",12705413,3755884,12705421,3755890,12705511,3756098,12705637,3756401],[0,"",12705419,3751856,12705482,3751819],[0,"",12705463,3756158,12705420,3756120],[0,"",12705420,3753558,12705424,3753516],[0,"",12705556,3755863,12705506,3755873,12705477,3755870,12705421,3755890],[0,"",12705523,3753488,12705424,3753516],[0,"",12705648,3755364,12705551,3755359,12705425,3755366],[0,"",12705426,3754126,12705465,3754149,12705478,3754177],[0,"",12705429,3752103,12705523,3752120],[0,"",12705453,3755878,12705453,3755871,12705429,3755863],[0,"",12705441,3756174,12705459,3756190],[0,"",12705514,3756149,12705483,3756086,12705470,3756083,12705442,3756105],[0,"",12705445,3753648,12705473,3753590,12705479,3753569],[0,"",12705445,3753705,12705448,3753683,12705464,3753685],[0,"",12705448,3753870,12705449,3753831,12705463,3753827,12705492,3753830,12705525,3753840],[0,"",12705479,3756438,12705448,3756413],[0,"",12705584,3754285,12705448,3754326],[0,"",12705562,3751905,12705448,3751885],[0,"",12705578,3752017,12705448,3751885],[0,"",12705467,3751753,12705548,3751836],[0,"",12705469,3756300,12705551,3756240],[0,"",12705470,3752218,12705494,3752226],[0,"",12705470,3754031,12705479,3754039,12705534,3754160,12705648,3754439],[0,"",12705527,3753722,12705531,3753735,12705524,3753854,12705527,3753875,12705510,3753939,12705470,3754031],[0,"",12705510,3752045,12705474,3752112],[0,"",12705527,3754665,12705482,3754678],[0,"",12705483,3756386,12705565,3756453],[0,"",12705487,3756315,12705559,3756260],[0,"",12705489,3752181,12705572,3752213],[0,"",12705510,3753835,12705506,3753743,12705500,3753736],[0,"",12705508,3756367,12705543,3756392,12705573,3756378,12705559,3756341],[0,"",12705513,3753691,12705523,3753630],[0,"",12705514,3756149,12705605,3756369],[0,"",12705514,3753949,12705776,3753881,12705980,3753875],[0,"",12705515,3754306,12705527,3754332],[0,"",12705578,3751818,12705518,3751856],[0,"",12705736,3754099,12705724,3754074,12705586,3753993,12705521,3753967],[0,"",12705523,3753488,12705563,3753567,12705566,3753601,12705534,3753719,12705551,3753725,12705579,3753727,12705601,3753736,12705882,3753782,12705973,3753802,12706064,3753837,12706146,3753900,12706203,3753915,12706210,3753913],[0,"",12705744,3753449,12705690,3753444,12705523,3753488],[0,"",12705691,3756448,12705620,3756500],[0,"",12705524,3754490,12705548,3754539],[0,"",12705524,3753843,12705592,3753858,12705617,3753874,12705684,3753897,12705679,3753906],[0,"",12705526,3753819,12705588,3753826],[0,"",12705527,3753792,12705568,3753794,12705567,3753800,12705594,3753801,12705605,3753756,12705593,3753754,12705601,3753736],[0,"",12705529,3756350,12705590,3756334],[0,"",12705534,3756201,12705550,3756216,12705565,3756247,12705579,3756256,12705747,3756202,12705794,3756287],[0,"",12705534,3752383,12705611,3752413],[0,"",12705538,3754005,12705785,3753945],[0,"",12705565,3751755,12705590,3751715,12705553,3751700],[0,"",12705548,3754539,12705560,3754562],[0,"",12705548,3754539,12705801,3754464],[0,"",12705551,3756190,12705550,3756158],[0,"",12705552,3753653,12705625,3753643,12705635,3753645],[0,"",12705556,3755360,12705555,3755305],[0,"",12705747,3756202,12705556,3755863],[0,"",12705556,3755863,12705562,3755845,12705738,3755840],[0,"",12705598,3752434,12705578,3752428,12705573,3752430,12705561,3752454],[0,"",12705601,3751911,12705562,3751905],[0,"",12705738,3753663,12705646,3753639,12705564,3753608],[0,"",12705568,3751758,12705618,3751781],[0,"",12705856,3753489,12705852,3753497,12705786,3753527,12705683,3753614,12705631,3753648,12705568,3753698,12705570,3753707],[0,"",12705605,3756369,12705609,3756382,12705570,3756393],[0,"",12705611,3752413,12705587,3752451,12705565,3752494,12705564,3752513,12705571,3752527],[0,"",12705577,3751709,12705583,3751700],[0,"",12705645,3752085,12705578,3752017],[0,"",12705580,3755903,12705698,3755901,12705704,3755905,12705704,3755934,12705698,3755940,12705602,3755941],[0,"",12705581,3754111,12705648,3754093,12705775,3754401],[0,"",12705582,3751990,12705601,3751911,12705645,3751886],[0,"",12705582,3755227,12705606,3755265,12705612,3755287,12705662,3755395,12705679,3755409,12705731,3755391,12705791,3755332,12705824,3755322],[0,"",12705616,3755249,12705606,3755265,12705582,3755261],[0,"",12705590,3753618,12705633,3753523,12705620,3753464],[0,"",12705590,3751715,12705644,3751737,12705667,3751700],[0,"",12705590,3754790,12705507,3754604,12705507,3754595,12705528,3754574,12705628,3754543],[0,"",12705644,3753744,12705640,3753770,12705629,3753800,12705599,3753856],[0,"",12705603,3755363,12705603,3755308],[0,"",12705637,3756401,12705620,3756393,12705605,3756369],[0,"",12705606,3752229,12705679,3752290,12705611,3752413],[0,"",12705685,3752474,12705611,3752413],[0,"",12705635,3753635,12705657,3753564,12705620,3753555],[0,"",12705627,3753498,12705681,3753493],[0,"",12705628,3753877,12705642,3753845],[0,"",12705630,3753848,12705689,3753752,12705733,3753667,12705781,3753588,12705785,3753575,12705790,3753534,12705750,3753451,12705744,3753449,12705747,3753444,12705979,3753537,12705999,3753555],[0,"",12705630,3752429,12705650,3752417,12705662,3752417,12705671,3752426,12705667,3752434,12705657,3752437,12705652,3752434],[0,"",12705637,3756004,12705673,3755988],[0,"",12705637,3756401,12705650,3756411],[0,"",12705737,3755385,12705720,3755346,12705686,3755354,12705657,3755289,12705646,3755284,12705641,3755274],[0,"",12705807,3751700,12705703,3751906],[0,"",12705651,3753885,12705675,3753837,12705707,3753755],[0,"",12705657,3755291,12705689,3755274,12705690,3755254,12705693,3755251,12705743,3755236,12705752,3755239,12705779,3755298,12705777,3755309,12705784,3755329,12705722,3755349],[0,"",12705865,3755886,12705659,3755889,12705657,3755842],[0,"",12705661,3754123,12706185,3753959],[0,"",12705669,3753621,12705686,3753574],[0,"",12705681,3753498,12705682,3753486,12705671,3753449],[0,"",12705676,3753894,12705699,3753830],[0,"",12705678,3755195,12705712,3755195,12705775,3755209],[0,"",12705685,3752078,12705774,3752109],[0,"",12705724,3753824,12705695,3753902],[0,"",12705825,3756346,12705697,3756443],[0,"",12705810,3752042,12705713,3752218,12705710,3752231,12705679,3752290,12705701,3752294,12705721,3752291,12705720,3752282,12705712,3752277,12705704,3752277,12705699,3752280],[0,"",12705707,3755678,12705732,3755678],[0,"",12705736,3753759,12705711,3753827],[0,"",12705745,3753819,12705718,3753896],[0,"",12705719,3755502,12705722,3755588,12705730,3755596,12705738,3755840],[0,"",12705721,3754271,12706258,3754111],[0,"",12706806,3755796,12706427,3756022,12705912,3756097,12705860,3756110,12705725,3756159],[0,"",12705725,3756497,12705725,3756500],[0,"",12705733,3755840,12705734,3755888],[0,"",12705804,3755493,12705645,3755508,12705607,3755518,12705568,3755521,12705564,3755525,12705565,3755575,12705554,3755608,12705556,3755721,12705561,3755727,12705582,3755733,12705734,3755728],[0,"",12705737,3755430,12705790,3755441,12706057,3755432,12706003,3755378,12705998,3755327,12705934,3755171,12705783,3755212],[0,"",12705758,3756500,12705779,3756482,12705756,3756462],[0,"",12705738,3755840,12705855,3755835,12705976,3755848,12706117,3755846],[0,"",12705745,3756152,12705775,3756204],[0,"",12705750,3753817,12705776,3753881,12705779,3753934,12705773,3753985,12705759,3754055,12705759,3754071,12705770,3754088,12705927,3754425],[0,"",12705757,3753762,12705766,3753715,12705787,3753660],[0,"",12705762,3755172,12705753,3755184,12705754,3755193,12705775,3755209],[0,"",12705773,3753875,12705790,3753843,12705801,3753804],[0,"",12705775,3755209,12705783,3755212,12705803,3755256,12705919,3755225],[0,"",12705775,3756204,12705806,3756261],[0,"",12706437,3756072,12705922,3756145,12705874,3756156,12705815,3756181,12705775,3756204],[0,"",12705801,3754464,12705778,3754414],[0,"",12705780,3756446,12705826,3756482,12705863,3756453],[0,"",12705848,3756500,12705885,3756469],[0,"",12705787,3751898,12705898,3751936],[0,"",12705794,3755459,12705816,3755487,12705824,3755522],[0,"",12705824,3755522,12705797,3755481,12705794,3755459],[0,"",12705803,3755256,12705823,3755309,12705825,3755334,12705790,3755441,12705794,3755459],[0,"",12705799,3756432,12705845,3756467],[0,"",12705864,3754613,12705801,3754464],[0,"",12705801,3754464,12705927,3754425],[0,"",12705907,3756485,12705888,3756500],[0,"",12705806,3753657,12705831,3753578,12705839,3753528,12705837,3753504],[0,"",12705901,3755180,12705953,3755309,12705902,3755323,12705887,3755284,12705831,3755298,12705814,3755253],[0,"",12705841,3755657,12705818,3755658],[0,"",12705852,3753654,12705854,3753676,12705845,3753680,12705841,3753699,12705820,3753695],[0,"",12705821,3756415,12705824,3756423,12705863,3756453,12705928,3756500],[0,"",12705823,3751944,12705805,3751974,12705806,3751979,12705862,3751999,12705871,3751980],[0,"",12705824,3755522,12705835,3755547,12705844,3755723,12705855,3755835,12705936,3756215],[0,"",12705960,3754498,12705831,3754537],[0,"",12705833,3751913,12705821,3751934,12705825,3751948,12705884,3751968],[0,"",12705834,3753655,12705854,3753587],[0,"",12705839,3755622,12706154,3755616],[0,"",12705898,3751936,12705840,3752053],[0,"",12705844,3755723,12706162,3755715],[0,"",12706282,3754486,12706088,3754077,12705986,3753897,12705980,3753875,12705969,3753759,12705938,3753646,12705927,3753633,12705899,3753585,12705852,3753497],[0,"",12706858,3756172,12706358,3756243,12705968,3756302,12705939,3756311,12705913,3756324,12705855,3756360],[0,"",12705967,3754208,12705861,3754240],[0,"",12705864,3754613,12705996,3754813,12706003,3754817,12706014,3754807,12706073,3754719,12706523,3754583],[0,"",12705864,3754613,12706282,3754486],[0,"",12705867,3753653,12705899,3753585],[0,"",12705942,3756236,12705978,3756326,12705965,3756349,12705892,3756392],[0,"",12705898,3756042,12705941,3756041,12705945,3756036,12705944,3756022,12705950,3756019,12706319,3756012,12706414,3755997,12706489,3755952,12706496,3755924,12706709,3755809,12706711,3755801,12706162,3755144,12706144,3755142,12705980,3755228,12705976,3755234,12705978,3755250,12706077,3755371],[0,"",12706198,3751854,12706075,3751949,12705923,3751895,12705898,3751936],[0,"",12706005,3753934,12705929,3753958,12705889,3753956,12705902,3754047],[0,"",12706083,3751700,12706088,3751704,12706101,3751732,12706107,3751817,12706110,3751823],[0,"",12705906,3756072,12706085,3756045,12706085,3756031,12706099,3756027,12706106,3756016],[0,"",12705911,3754044,12706273,3754806],[0,"",12706164,3755816,12705990,3755827,12705989,3755816,12705926,3755818],[0,"",12705927,3753633,12705977,3753588],[0,"",12705927,3754425,12705960,3754498],[0,"",12705927,3754425,12706360,3754293],[0,"",12705942,3755190,12705969,3755175],[0,"",12705975,3751700,12705942,3751727],[0,"",12705944,3756022,12705940,3755902,12705966,3755902,12705980,3755889,12705980,3755858,12706138,3755855,12706169,3755838,12706175,3755824,12706164,3755816,12706162,3755715],[0,"",12706168,3751700,12706174,3751782],[0,"",12705959,3753643,12705988,3753608],[0,"",12705960,3754498,12706073,3754719],[0,"",12706400,3754366,12705960,3754498],[0,"",12705961,3756351,12706067,3756452,12706052,3756464],[0,"",12705962,3756444,12705982,3756425,12706133,3756340,12706170,3756323,12706389,3756288],[0,"",12705967,3754208,12705975,3754225,12705966,3754228],[0,"",12705967,3754208,12705985,3754201],[0,"",12705987,3754206,12705969,3754212],[0,"",12706010,3751832,12705977,3751806],[0,"",12705995,3752107,12706006,3752108],[0,"",12706002,3756297,12706071,3756375],[0,"",12706110,3751823,12706040,3751864,12706004,3751923],[0,"",12706007,3754840,12706028,3754871,12706142,3754856,12706225,3754861,12706339,3754884,12706420,3754926,12706486,3754972,12706517,3754998,12706568,3755055,12706664,3755176,12706764,3755312],[0,"",12706021,3755848,12706021,3755865],[0,"",12706319,3751700,12706443,3751783],[0,"",12706023,3752115,12706046,3752121,12706071,3752135,12706099,3752139,12706143,3752152],[0,"",12706028,3756449,12706063,3756428],[0,"",12706538,3753388,12706365,3753438,12706030,3753527],[0,"",12706034,3751794,12706082,3751792],[0,"",12706061,3754029,12706035,3754060],[0,"",12706037,3754645,12706483,3754511],[0,"",12706044,3753523,12706072,3753476,12706108,3753437],[0,"",12706045,3755619,12706045,3755598,12706058,3755580,12706062,3755563,12706057,3755432,12706065,3755423],[0,"",12706139,3753894,12706050,3753922],[0,"",12706163,3755783,12706060,3755787],[0,"",12706065,3756456,12706083,3756473],[0,"",12706067,3756452,12706094,3756439],[0,"",12706081,3753513,12706068,3753538],[0,"",12706210,3752001,12706185,3752015,12706117,3751964,12706075,3751949],[0,"",12706080,3753616,12706087,3753613,12706124,3753557],[0,"",12706083,3753409,12706121,3753420,12706260,3753406,12706327,3753369,12706491,3753467],[0,"",12706086,3756071,12706111,3756188],[0,"",12706089,3753633,12706165,3753633],[0,"",12706225,3754861,12706222,3754841,12706100,3754846,12706102,3754860],[0,"",12706164,3753416,12706158,3753434,12706122,3753473,12706106,3753463],[0,"",12706198,3751854,12706110,3751823],[0,"",12706110,3751823,12706174,3751782,12706315,3751786,12706364,3751799,12706389,3751816,12706431,3751852],[0,"",12706113,3753418,12706109,3753432,12706103,3753500,12706098,3753509,12706165,3753633,12706206,3753696,12706223,3753732],[0,"",12706279,3756500,12706133,3756340,12706131,3756277,12706116,3756209],[0,"",12706195,3756500,12706178,3756482],[0,"",12706127,3753562,12706152,3753507],[0,"",12706133,3753573,12706266,3753539,12706479,3753476,12706493,3753475,12706548,3753515,12706614,3753554],[0,"",12706093,3751700,12706030,3751759,12706040,3751864,12706138,3751900],[0,"",12706149,3755715,12706144,3755617],[0,"",12706144,3756015,12706138,3755855,12706223,3755853,12706356,3756007],[0,"",12706147,3754820,12706153,3754843],[0,"",12706185,3753959,12706138,3754028,12706151,3754058],[0,"",12706156,3756500,12706152,3756496],[0,"",12706154,3755616,12706149,3755527,12706383,3755406],[0,"",12706154,3755616,12706169,3755616],[0,"",12708690,3753034,12708689,3752996,12708681,3752977,12708656,3752853,12708646,3752828,12708611,3752807,12708487,3752784,12708357,3752770,12708310,3752767,12708170,3752768,12708085,3752774,12707890,3752810,12707794,3752849,12707603,3752919,12707598,3752924,12707462,3752970,12707118,3753056,12707051,3753080,12706479,3753230,12706190,3753313,12706157,3753327],[0,"",12706162,3755715,12706219,3755714],[0,"",12706215,3751814,12706175,3751811,12706163,3751835],[0,"",12706165,3753633,12706262,3753653,12706297,3753655,12706432,3753699,12706627,3753733,12706681,3753747,12706685,3753751,12706802,3753776],[0,"",12706165,3753633,12706304,3753599,12706466,3753551,12706482,3753548,12706528,3753582,12706542,3753609],[0,"",12706168,3753490,12706155,3753476,12706177,3753452,12706200,3753413],[0,"",12706193,3751700,12706288,3751719],[0,"",12706169,3751877,12706174,3751882,12706201,3751863,12706227,3751855,12706276,3751852,12706310,3751867,12706355,3751901,12706366,3751902,12706431,3751852],[0,"",12706175,3755824,12706222,3755823],[0,"",12706223,3753732,12706176,3753805],[0,"",12706179,3756390,12706228,3756362],[0,"",12706179,3751879,12706200,3751893,12706206,3751890,12706220,3751898],[0,"",12706185,3753959,12706212,3753931,12706219,3753929],[0,"",12706190,3756319,12706342,3756491],[0,"",12706194,3753558,12706240,3753472],[0,"",12706216,3751850,12706198,3751854],[0,"",12706201,3753850,12706247,3753786],[0,"",12706239,3753330,12706203,3753394],[0,"",12706326,3754234,12706207,3754018],[0,"",12706215,3751814,12706216,3751850],[0,"",12706290,3751750,12706221,3751750,12706215,3751814],[0,"",12706293,3751811,12706215,3751814],[0,"",12706227,3756014,12706216,3755605],[0,"",12706216,3756431,12706411,3756321],[0,"",12706296,3751845,12706277,3751849,12706216,3751850],[0,"",12706220,3753882,12706226,3753881,12706291,3753792,12706327,3753750,12706375,3753680,12706407,3753658,12706416,3753640],[0,"",12706221,3755783,12706312,3755734],[0,"",12706223,3753732,12706248,3753771,12706313,3753802],[0,"",12706144,3756500,12706235,3756451],[0,"",12706223,3755872,12706239,3755869,12706605,3755674],[0,"",12706226,3753881,12706247,3753887,12706389,3753703,12706365,3753694],[0,"",12706227,3753302,12706381,3753649],[0,"",12706233,3753548,12706272,3753477],[0,"",12706234,3753617,12706281,3753535],[0,"",12706234,3753748,12706281,3753677],[0,"",12706473,3754186,12706340,3753950,12706313,3753932,12706241,3753907,12706234,3753909],[0,"",12706241,3753907,12706343,3753818,12706465,3753704],[0,"",12706269,3753723,12706243,3753765],[0,"",12706244,3756260,12706256,3756308,12706429,3756500],[0,"",12706516,3754730,12706487,3754669,12706384,3754700,12706338,3754721,12706244,3754747],[0,"",12706480,3751725,12706443,3751700],[0,"",12706254,3753951,12706274,3753940,12706323,3753865,12706325,3753859,12706314,3753845],[0,"",12706858,3756172,12707044,3756145,12707044,3756155,12706624,3756392,12706616,3756400,12706441,3756500],[0,"",12706263,3756045,12706290,3756164],[0,"",12706494,3755541,12706264,3755663],[0,"",12706264,3753779,12706298,3753733,12706289,3753730],[0,"",12706266,3753539,12706305,3753476],[0,"",12706270,3755271,12706042,3755389,12706041,3755394,12706494,3755940],[0,"",12706282,3754486,12706412,3754756,12706410,3754808],[0,"",12706282,3754486,12706504,3754417],[0,"",12706288,3751719,12706296,3751845],[0,"",12706308,3751700,12706288,3751719],[0,"",12706744,3754665,12706680,3754686,12706312,3754785,12706294,3754793,12706289,3754805],[0,"",12706292,3756182,12706307,3756251],[0,"",12706958,3753790,12706293,3754016],[0,"",12706294,3755840,12706421,3755993],[0,"",12706296,3751845,12706381,3751916],[0,"",12706329,3756500,12706477,3756416],[0,"",12706300,3755940,12706300,3755971],[0,"",12706357,3755228,12706309,3755250],[0,"",12706312,3753932,12706361,3753866],[0,"",12706328,3756389,12706357,3756363,12706391,3756344,12706402,3756351,12706427,3756378],[0,"",12706348,3753756,12706329,3753748],[0,"",12706335,3753546,12706401,3753528],[0,"",12706335,3754246,12706360,3754293],[0,"",12706339,3753516,12706362,3753478],[0,"",12706386,3754032,12706346,3754045],[0,"",12706350,3753925,12706391,3753947,12706422,3753912,12706378,3753889],[0,"",12706355,3756419,12706495,3756339,12706566,3756308],[0,"",12706357,3753585,12706432,3753490],[0,"",12706358,3756243,12706511,3756459],[0,"",12706360,3754293,12706523,3754583],[0,"",12706360,3754293,12706423,3754274],[0,"",12706407,3753930,12706364,3753907],[0,"",12706384,3753403,12706365,3753438],[0,"",12706541,3756500,12706588,3756473],[0,"",12706538,3753388,12706372,3753262],[0,"",12706372,3754007,12706414,3753993],[0,"",12706400,3753428,12706375,3753460],[0,"",12706375,3754160,12707032,3753936],[0,"",12706398,3753856,12706380,3753845],[0,"",12706384,3754816,12706380,3754904],[0,"",12706382,3754854,12706545,3754859],[0,"",12706382,3754026,12706411,3754017],[0,"",12706383,3753985,12706370,3753961,12706331,3753942,12706342,3753935,12706392,3753869],[0,"",12706408,3755318,12706385,3755306],[0,"",12706853,3756500,12707240,3756351],[0,"",12706395,3754049,12706431,3754037],[0,"",12706419,3753833,12706399,3753820],[0,"",12706403,3753570,12706484,3753476],[0,"",12706404,3753660,12706423,3753672,12706472,3753626],[0,"",12706404,3755284,12706402,3755300,12706408,3755318,12706440,3755365,12706727,3755712,12706749,3755730,12706777,3755766,12706806,3755796,12706829,3755812],[0,"",12706439,3753488,12706405,3753469],[0,"",12706408,3753759,12706517,3753801,12706815,3753703],[0,"",12706413,3754855,12706409,3754920],[0,"",12706437,3756072,12706426,3756016,12706416,3755997],[0,"",12706418,3753790,12706443,3753747],[0,"",12706422,3753884,12706466,3753836],[0,"",12706544,3754867,12706424,3754928],[0,"",12706424,3756234,12706607,3756500],[0,"",12706497,3751820,12706431,3751852],[0,"",12706434,3753807,12706469,3753747],[0,"",12707087,3754051,12706435,3754272],[0,"",12706978,3755994,12706437,3756072],[0,"",12706440,3754856,12706439,3754920],[0,"",12706439,3753634,12706652,3753404,12706684,3753400,12706710,3753413],[0,"",12706443,3751783,12706514,3751829],[0,"",12706494,3751700,12706443,3751783],[0,"",12706474,3754007,12706448,3754015],[0,"",12706448,3754945,12706636,3754846,12706638,3754830],[0,"",12707112,3753695,12707079,3753626,12707018,3753479,12706982,3753403,12706960,3753366,12706833,3753273,12706816,3753224,12706585,3753279,12706549,3753320,12706504,3753311,12706451,3753321],[0,"",12706453,3753902,12706387,3753867,12706429,3753823,12706497,3753849],[0,"",12706475,3753907,12706455,3753895],[0,"",12706458,3753815,12706475,3753784],[0,"",12706483,3754024,12706459,3754033],[0,"",12706461,3753447,12706499,3753416],[0,"",12706461,3751753,12706478,3751760],[0,"",12706461,3753703,12706558,3753605,12706780,3753403],[0,"",12706545,3753959,12706464,3753987],[0,"",12706469,3754857,12706469,3754905],[0,"",12706471,3754961,12706665,3754861],[0,"",12706477,3754011,12706503,3754002,12706500,3753995],[0,"",12706543,3753751,12706501,3753740,12706477,3753785],[0,"",12706588,3754392,12706480,3754198],[0,"",12706487,3753475,12706521,3753406,12706533,3753389],[0,"",12706488,3751710,12706508,3751718],[0,"",12706492,3754977,12706580,3754929,12706704,3754871],[0,"",12706530,3753503,12706496,3753536],[0,"",12706741,3755232,12706647,3755108,12706496,3754919],[0,"",12706499,3754857,12706499,3754890],[0,"",12706524,3753760,12706504,3753796],[0,"",12706507,3753485,12706547,3753445],[0,"",12706520,3753908,12706508,3753885],[0,"",12706586,3753687,12706542,3753661,12706509,3753698],[0,"",12706514,3754081,12706557,3754067,12706571,3754091],[0,"",12706514,3754995,12706579,3754958,12706722,3754889],[0,"",12706517,3753832,12706537,3753794],[0,"",12706588,3754392,12706518,3754416],[0,"",12706526,3754727,12706522,3754812],[0,"",12706523,3754583,12706658,3754822],[0,"",12706523,3754583,12706936,3754446,12706941,3754449],[0,"",12706526,3754183,12706539,3754206],[0,"",12706527,3754106,12706432,3753930,12706453,3753902,12706455,3753895,12706497,3753849,12706534,3753862],[0,"",12706775,3754892,12706642,3754953,12706531,3755013],[0,"",12706532,3753718,12706539,3753701,12706591,3753646],[0,"",12706638,3754129,12706520,3753908,12706552,3753897,12706534,3753862],[0,"",12706534,3753862,12706560,3753815],[0,"",12706748,3753332,12706538,3753388],[0,"",12706539,3754237,12706581,3754317],[0,"",12706571,3753637,12706544,3753663],[0,"",12706575,3754306,12706546,3754316],[0,"",12706548,3753542,12706664,3753423,12706645,3753411],[0,"",12706549,3753320,12706623,3753363],[0,"",12706957,3755213,12706859,3755218,12706675,3754991,12706613,3754921,12706573,3754884,12706544,3754867,12706550,3754824],[0,"",12706551,3753969,12706520,3753981,12706533,3754006,12706566,3753995],[0,"",12706553,3754173,12706559,3754184],[0,"",12706553,3754404,12706528,3754358,12706564,3754346],[0,"",12706616,3754382,12706592,3754338,12706565,3754348],[0,"",12706579,3753376,12706585,3753397,12706565,3753424],[0,"",12706576,3754249,12706565,3754228],[0,"",12706578,3754524,12706730,3754472],[0,"",12706609,3754010,12706580,3754019],[0,"",12706610,3754250,12706580,3754260],[0,"",12706581,3754986,12706765,3755218],[0,"",12706582,3754163,12706585,3754175],[0,"",12706796,3754076,12706658,3753821,12706581,3753696,12706581,3753693,12706613,3753656,12706588,3753597],[0,"",12706812,3754781,12706588,3754392],[0,"",12707077,3754226,12706588,3754392],[0,"",12706592,3756211,12706790,3756500],[0,"",12706593,3754218,12706730,3754472],[0,"",12706596,3754050,12706630,3754038],[0,"",12706789,3754997,12706597,3755089],[0,"",12706598,3754866,12706673,3754939,12706844,3755148,12706859,3755180,12706862,3755182,12706873,3755176],[0,"",12706603,3754975,12706789,3755205],[0,"",12706606,3754421,12706641,3754409,12706651,3754413,12706715,3754391],[0,"",12706609,3753274,12706793,3753644,12706815,3753703],[0,"",12706611,3754252,12706768,3754198],[0,"",12706689,3754051,12706615,3753907],[0,"",12706619,3753696,12706655,3753648],[0,"",12706619,3754267,12706698,3754241],[0,"",12706620,3754209,12706628,3754223],[0,"",12706621,3756003,12706648,3756112],[0,"",12706623,3754274,12706594,3754284,12706606,3754306,12706635,3754296],[0,"",12706624,3754452,12706704,3754424],[0,"",12706641,3753690,12706625,3753733],[0,"",12706625,3754537,12706664,3754523],[0,"",12706625,3754962,12706812,3755194],[0,"",12706626,3753928,12706607,3753934,12706628,3753974,12706646,3753968],[0,"",12706631,3754465,12706711,3754438],[0,"",12706636,3754299,12706664,3754290],[0,"",12706642,3754374,12706617,3754327,12706646,3754318],[0,"",12706649,3754385,12706643,3754373],[0,"",12706793,3753644,12706541,3753720,12706548,3753791,12706591,3753869,12706609,3753863,12706644,3753797],[0,"",12706644,3754201,12706652,3754215],[0,"",12706645,3754142,12706827,3754483],[0,"",12706711,3754021,12706637,3754048,12706647,3754065],[0,"",12706647,3754258,12706657,3754278],[0,"",12706647,3753582,12706682,3753678],[0,"",12706648,3754320,12706677,3754310],[0,"",12706720,3756278,12706667,3756200,12706651,3756133],[0,"",12706652,3754832,12706651,3754843,12706712,3754920],[0,"",12706879,3755078,12706653,3755162],[0,"",12706680,3753678,12706656,3753740],[0,"",12706689,3753437,12706657,3753469],[0,"",12706657,3754665,12706693,3754652,12706683,3754633],[0,"",12706839,3753768,12706802,3753776,12706658,3753821],[0,"",12706688,3753207,12706675,3753210,12706659,3753221],[0,"",12706659,3754456,12706678,3754490],[0,"",12706659,3754342,12706687,3754332],[0,"",12706661,3756312,12706720,3756278],[0,"",12706663,3754521,12706715,3754504,12706723,3754518],[0,"",12706664,3756450,12706736,3756420,12707183,3756251],[0,"",12706671,3754018,12706751,3753992],[0,"",12706673,3755877,12706811,3756018],[0,"",12706715,3753668,12706681,3753747],[0,"",12706703,3754482,12706684,3754447],[0,"",12706686,3754716,12706759,3754690],[0,"",12706695,3753209,12706688,3753207],[0,"",12706693,3753206,12706688,3753207],[0,"",12706714,3753168,12706689,3753177],[0,"",12706727,3754568,12706696,3754579],[0,"",12706697,3754735,12706770,3754709],[0,"",12706751,3753584,12706698,3753598],[0,"",12706716,3754216,12706698,3754183],[0,"",12706727,3754405,12706699,3754415],[0,"",12706699,3754926,12706832,3755095],[0,"",12706703,3754251,12706732,3754241],[0,"",12706723,3754422,12706706,3754428],[0,"",12706707,3754752,12706781,3754729],[0,"",12706757,3753572,12706738,3753612,12706720,3753616,12706699,3753653,12706707,3753670],[0,"",12706713,3755195,12706804,3755150],[0,"",12706714,3755245,12706832,3755185,12706853,3755171],[0,"",12706717,3754277,12706746,3754268],[0,"",12706718,3753930,12706810,3753900],[0,"",12706718,3754770,12707036,3754748,12707130,3754737,12707385,3754691],[0,"",12706720,3756278,12706771,3756249],[0,"",12706721,3754456,12706798,3754429],[0,"",12706722,3754347,12706740,3754380,12706794,3754362,12706777,3754328],[0,"",12706741,3754207,12706722,3754174],[0,"",12706724,3754290,12706697,3754299,12706723,3754346],[0,"",12706724,3754628,12706774,3754612,12706781,3754625],[0,"",12706748,3753658,12706724,3753733],[0,"",12706725,3754914,12706807,3755017,12706839,3755039,12706849,3755043,12706859,3755041],[0,"",12706730,3754472,12706801,3754604],[0,"",12706730,3755237,12706783,3755299],[0,"",12706732,3753104,12706883,3753063,12706981,3753030,12707074,3753015,12707402,3752928,12707503,3752896,12707740,3752808,12707770,3752792,12708006,3752734,12708110,3752720,12708176,3752716,12708364,3752714,12708439,3752719],[0,"",12706734,3753762,12706742,3753727],[0,"",12706773,3754470,12706735,3754483],[0,"",12706907,3756477,12706736,3756190],[0,"",12706736,3753965,12706829,3753934],[0,"",12706738,3755838,12706913,3756004],[0,"",12706744,3754665,12707029,3754577,12707045,3754576],[0,"",12707165,3754220,12706975,3754412,12706744,3754665],[0,"",12706746,3754545,12706765,3754538],[0,"",12706748,3753987,12706840,3753956],[0,"",12706750,3756323,12706853,3756498],[0,"",12706750,3754165,12706906,3754456],[0,"",12706774,3754329,12706751,3754283],[0,"",12706754,3755224,12706785,3755261,12706798,3755265,12706795,3755276,12706804,3755283],[0,"",12706755,3754561,12706774,3754554],[0,"",12706755,3754411,12706749,3754399,12706777,3754389],[0,"",12706757,3754687,12706826,3754663],[0,"",12706826,3755395,12706808,3755368,12706764,3755312],[0,"",12706764,3755312,12706794,3755293,12706804,3755283,12706828,3755247,12706856,3755214],[0,"",12706768,3754706,12706836,3754682],[0,"",12706773,3754552,12706811,3754539,12706843,3754558],[0,"",12706779,3753977,12706799,3754014],[0,"",12706784,3754229,12706756,3754239,12706751,3754229,12706779,3754219],[0,"",12706781,3754155,12706799,3754191,12706828,3754181,12706808,3754145],[0,"",12706782,3753850,12706861,3753993],[0,"",12706786,3754576,12706798,3754572],[0,"",12706790,3754240,12706818,3754230],[0,"",12706800,3754492,12706791,3754475],[0,"",12707147,3753077,12707051,3753168,12706857,3753340,12706793,3753391],[0,"",12706795,3754248,12706767,3754258,12706780,3754282,12706808,3754273],[0,"",12706815,3754286,12706795,3754293],[0,"",12706796,3756181,12706961,3756457],[0,"",12706798,3755265,12706827,3755203,12706842,3755197],[0,"",12706799,3753542,12706807,3753565],[0,"",12706801,3756020,12706816,3756088],[0,"",12706832,3754425,12706801,3754436],[0,"",12707291,3754493,12707176,3754526,12707118,3754496,12706975,3754412,12706802,3754088],[0,"",12706802,3754320,12706823,3754361,12706850,3754352],[0,"",12706802,3753776,12706847,3753794,12706863,3753822],[0,"",12706802,3753776,12706791,3753813,12706808,3753841],[0,"",12706802,3754263,12706829,3754253],[0,"",12706804,3753968,12706816,3753988],[0,"",12706819,3754817,12706808,3754762],[0,"",12706808,3753897,12706864,3753879],[0,"",12706860,3754540,12706823,3754520,12706808,3754489],[0,"",12706811,3756064,12706852,3756060,12706855,3756083],[0,"",12706812,3754281,12706838,3754272],[0,"",12706813,3754457,12706891,3754429],[0,"",12706908,3754814,12706815,3754645],[0,"",12706815,3753703,12706839,3753768],[0,"",12706815,3753703,12706906,3753677],[0,"",12706816,3753224,12706879,3753168,12706878,3753160,12706847,3753133],[0,"",12706842,3754604,12706817,3754587],[0,"",12706817,3754291,12706843,3754282],[0,"",12706819,3753445,12706980,3753399],[0,"",12706820,3756109,12706835,3756176],[0,"",12706826,3755395,12706971,3755599,12707021,3755653,12707025,3755648,12707194,3755649,12707201,3755646],[0,"",12707006,3755299,12706966,3755316,12706971,3755342,12706967,3755350,12706826,3755395],[0,"",12706860,3754196,12706827,3754207],[0,"",12706829,3754962,12706959,3754914],[0,"",12706853,3754759,12706835,3754723],[0,"",12706876,3754522,12706848,3754506,12706835,3754480],[0,"",12706837,3755235,12706868,3755316,12706902,3755423,12706935,3755471],[0,"",12706838,3754391,12706866,3754382],[0,"",12706839,3754418,12706878,3754404],[0,"",12706869,3753945,12706839,3753954],[0,"",12706978,3754014,12706940,3753928,12706870,3753784,12706839,3753768],[0,"",12706871,3754217,12706840,3754228],[0,"",12706862,3754330,12706842,3754337],[0,"",12706876,3754347,12706852,3754355],[0,"",12706882,3754238,12706853,3754248],[0,"",12706854,3754130,12706874,3754167,12706894,3754161],[0,"",12706867,3754209,12706908,3754195,12706897,3754175,12706856,3754189],[0,"",12706942,3754074,12706943,3754069,12706934,3754054,12706926,3754053,12706875,3754070,12706857,3754070],[0,"",12706895,3753423,12706857,3753340],[0,"",12706858,3756172,12707050,3756500],[0,"",12706859,3754607,12706869,3754628],[0,"",12706901,3751700,12706888,3751783,12706884,3751792,12706875,3751799,12706859,3751801],[0,"",12706888,3754364,12706861,3754373],[0,"",12706863,3754536,12707017,3754657,12706920,3754689],[0,"",12706863,3755024,12707087,3754942],[0,"",12706893,3754258,12706864,3754268],[0,"",12706895,3754500,12706873,3754488,12706864,3754470],[0,"",12706878,3754320,12706866,3754298],[0,"",12706897,3754381,12706871,3754390],[0,"",12706898,3751723,12706875,3751720],[0,"",12706875,3751720,12706827,3751715,12706824,3751712,12706826,3751700],[0,"",12706887,3751700,12706885,3751714,12706875,3751720],[0,"",12706876,3754063,12706875,3754070,12706880,3754078],[0,"",12706877,3756489,12706883,3756500],[0,"",12706913,3755007,12706854,3754908,12706885,3754851,12706880,3754817],[0,"",12706927,3754449,12706902,3754403,12706881,3754410],[0,"",12706882,3754329,12706923,3754315],[0,"",12706884,3754623,12706955,3754752],[0,"",12706889,3754601,12706898,3754619],[0,"",12706890,3754506,12706926,3754530,12706964,3754499],[0,"",12707261,3753648,12707117,3753328,12707076,3753248,12706897,3753120],[0,"",12706954,3754115,12706897,3754134],[0,"",12706899,3755012,12706946,3755096],[0,"",12706900,3755114,12706892,3755117,12706876,3755133,12706872,3755147,12706873,3755176,12706915,3755177,12706935,3755175],[0,"",12706903,3753850,12706856,3753866,12706870,3753889,12706914,3753874],[0,"",12706915,3754366,12706905,3754348],[0,"",12706909,3755109,12706982,3755084],[0,"",12706910,3754209,12706943,3754271],[0,"",12706912,3756164,12706921,3756194,12706937,3756211,12706946,3756211,12707068,3756418],[0,"",12706943,3754352,12706913,3754362],[0,"",12707021,3755135,12707015,3755121,12707006,3755123,12706970,3755061,12706964,3755059,12706956,3755069,12706941,3755041,12706933,3755037,12706916,3755043],[0,"",12706966,3754191,12706944,3754199,12706917,3754149],[0,"",12706919,3754474,12707070,3754560],[0,"",12706920,3754309,12706958,3754296,12706966,3754311],[0,"",12706921,3754581,12706970,3754543,12706994,3754516],[0,"",12706921,3753887,12706878,3753901,12706900,3753941,12706940,3753928],[0,"",12706937,3754719,12706921,3754724],[0,"",12706922,3754107,12707046,3754341],[0,"",12706935,3755471,12706939,3755479,12706939,3755510,12706923,3755534],[0,"",12706923,3754384,12706954,3754374],[0,"",12707079,3753626,12706924,3753668],[0,"",12706949,3754160,12706927,3754168],[0,"",12706935,3755471,12706923,3755481,12706915,3755494,12706931,3755524],[0,"",12706945,3754301,12706931,3754276],[0,"",12706932,3754710,12706975,3754697],[0,"",12707033,3753721,12706933,3753504],[0,"",12706934,3754408,12706966,3754397],[0,"",12706935,3755471,12706962,3755463,12706993,3755462,12706950,3755510,12706936,3755516],[0,"",12706939,3754723,12706966,3754714],[0,"",12706939,3754141,12706965,3754132],[0,"",12706965,3754653,12706940,3754606],[0,"",12706940,3754225,12707004,3754203],[0,"",12706941,3755165,12707120,3755101],[0,"",12707232,3756500,12707248,3756494],[0,"",12706949,3755162,12706969,3755174,12707047,3755147],[0,"",12706949,3754859,12706924,3754853,12706894,3754908,12706927,3754964,12706935,3754965,12706935,3754999,12706966,3755047],[0,"",12706950,3754864,12707009,3754861,12707016,3754892,12707110,3754879,12707145,3754881,12707220,3754905,12707300,3754945],[0,"",12706952,3754492,12707011,3754427,12707120,3754317],[0,"",12706953,3754809,12706949,3754859,12706959,3754914,12706967,3754988,12707045,3755128],[0,"",12706955,3754553,12707002,3754586],[0,"",12706955,3755093,12706985,3755148],[0,"",12706958,3753744,12707358,3753617,12707556,3753538],[0,"",12706968,3754562,12706959,3754571],[0,"",12706960,3753366,12707039,3753293,12707095,3753281,12707448,3753174,12707861,3753093,12707910,3753089,12708001,3753071,12708053,3753060,12708145,3753033],[0,"",12706960,3754266,12706968,3754281],[0,"",12706964,3754187,12706989,3754179],[0,"",12706978,3754088,12706967,3754069],[0,"",12707122,3755122,12707041,3755182,12707011,3755190,12706969,3755174],[0,"",12706972,3754261,12706980,3754275],[0,"",12706975,3754537,12707056,3754581],[0,"",12707011,3755190,12707002,3755221,12706980,3755234],[0,"",12706981,3756271,12707036,3756251],[0,"",12706982,3753403,12707133,3753365],[0,"",12706982,3754027,12707007,3754072,12707008,3754081,12707171,3754426],[0,"",12707025,3755333,12707013,3755340,12707009,3755350,12706990,3755415,12706995,3755522,12706994,3755544,12706986,3755567],[0,"",12706988,3754232,12707008,3754225],[0,"",12707082,3754922,12706993,3754928],[0,"",12706995,3754301,12707020,3754293],[0,"",12706995,3756183,12707124,3756397],[0,"",12706995,3755522,12707071,3755535,12707079,3755533,12707106,3755505,12707119,3755500,12707125,3755488,12707141,3755482],[0,"",12707051,3753168,12707015,3753137,12706998,3753094],[0,"",12707004,3754522,12707037,3754485,12707067,3754502,12707037,3754541],[0,"",12707014,3753675,12707131,3753530,12707178,3753465],[0,"",12707032,3754132,12707049,3754127,12707034,3754097,12707018,3754102],[0,"",12707018,3755029,12707051,3755082],[0,"",12707021,3755156,12707036,3755184],[0,"",12707093,3755208,12707068,3755239,12707054,3755267,12707048,3755290,12707035,3755301,12707021,3755306],[0,"",12707022,3754685,12707151,3754674,12707189,3754678,12707197,3754675],[0,"",12707023,3754298,12707058,3754286],[0,"",12707025,3754244,12707032,3754257],[0,"",12707025,3755092,12707112,3755062],[0,"",12707056,3754183,12707024,3754193,12707026,3754198],[0,"",12707045,3754159,12707013,3754169,12706995,3754132,12707027,3754122],[0,"",12707028,3754714,12707054,3754713,12707059,3754682],[0,"",12707038,3755130,12707047,3755147,12707064,3755166],[0,"",12707039,3755648,12707263,3755885,12707271,3755881],[0,"",12707039,3754349,12707091,3754382],[0,"",12707161,3755277,12707155,3755287,12707084,3755334,12707054,3755335,12707041,3755341],[0,"",12707056,3754182,12707072,3754177,12707058,3754147,12707041,3754152],[0,"",12707044,3756155,12707248,3756494],[0,"",12707045,3755180,12707071,3755191,12707093,3755208,12707113,3755229,12707130,3755260,12707146,3755272,12707187,3755282,12707196,3755272],[0,"",12707047,3754801,12707017,3754657,12707046,3754597,12707094,3754530],[0,"",12707048,3754064,12707107,3754189],[0,"",12707050,3753552,12707200,3753512],[0,"",12707071,3755366,12707058,3755370],[0,"",12707060,3754265,12707091,3754256],[0,"",12707131,3754343,12707062,3754410],[0,"",12707063,3755299,12707093,3755275,12707102,3755260,12707119,3755243],[0,"",12707065,3754201,12707145,3754178],[0,"",12707066,3754567,12707207,3754599,12707205,3754615,12707241,3754619,12707252,3754614,12707258,3754603,12707257,3754596,12707242,3754589,12707231,3754578,12707174,3754569],[0,"",12707111,3755388,12707071,3755366],[0,"",12707086,3755345,12707071,3755366],[0,"",12707369,3753142,12707354,3753145,12707321,3753123,12707285,3753105,12707192,3753154,12707076,3753248],[0,"",12707078,3753960,12707136,3754083],[0,"",12707078,3755406,12707099,3755399,12707108,3755386],[0,"",12707079,3754127,12707117,3754116],[0,"",12707088,3755698,12707108,3755686,12707080,3755648],[0,"",12707085,3751946,12707119,3751939,12707171,3751921,12707238,3751891,12707274,3751878,12707404,3751842,12707543,3751819,12707582,3751824,12707618,3751842],[0,"",12707094,3754972,12707129,3754970],[0,"",12707094,3754530,12707128,3754547,12707145,3754547,12707176,3754556,12707216,3754540,12707222,3754528,12707220,3754512],[0,"",12707094,3754530,12707171,3754430],[0,"",12707130,3754258,12707099,3754191],[0,"",12707099,3753699,12707126,3753760,12707132,3753806,12707164,3753854],[0,"",12707100,3754012,12707106,3754010],[0,"",12707102,3754453,12707136,3754473],[0,"",12707225,3755689,12707103,3755734],[0,"",12707111,3755388,12707158,3755409,12707126,3755459,12707111,3755464],[0,"",12707111,3755388,12707151,3755336],[0,"",12707114,3754739,12707185,3754684,12707189,3754678],[0,"",12707114,3755649,12707152,3755716],[0,"",12707263,3753286,12707117,3753328],[0,"",12707118,3755091,12707214,3755093],[0,"",12707315,3753393,12707240,3753235,12707206,3753172,12707192,3753154,12707121,3753102],[0,"",12707124,3755164,12707141,3755164,12707187,3755132,12707194,3755110,12707191,3755103],[0,"",12707167,3756210,12707127,3756224],[0,"",12707127,3754260,12707164,3754334,12707211,3754320],[0,"",12707132,3755399,12707172,3755345,12707132,3755327],[0,"",12707132,3755208,12707164,3755200,12707166,3755194,12707150,3755172,12707197,3755144,12707203,3755119,12707200,3755108,12707175,3755094],[0,"",12707135,3755300,12707180,3755320],[0,"",12707147,3753077,12707136,3753052],[0,"",12707141,3755482,12707173,3755437,12707183,3755394,12707192,3755383,12707200,3755383,12707295,3755422],[0,"",12707141,3755482,12707317,3755413,12707338,3755382],[0,"",12707145,3755649,12707177,3755706],[0,"",12707147,3753077,12707231,3753081,12707349,3753081,12707930,3752972,12708004,3752956,12708131,3752919,12708200,3752925,12708272,3752936,12708476,3753025,12708637,3753100],[0,"",12707147,3753077,12707188,3753122],[0,"",12707175,3755707,12707200,3755748,12707172,3755758,12707147,3755717],[0,"",12707151,3754674,12707155,3754644,12707175,3754593],[0,"",12707247,3755618,12707227,3755580,12707214,3755585,12707154,3755477],[0,"",12707281,3754799,12707160,3754794],[0,"",12707163,3754590,12707174,3754569,12707176,3754556],[0,"",12707164,3753131,12707187,3753124,12707220,3753098,12707231,3753081],[0,"",12707164,3755559,12707282,3755516,12707304,3755521,12707334,3755455],[0,"",12707165,3754195,12707214,3754183],[0,"",12707171,3754426,12707221,3754361,12707228,3754359],[0,"",12707171,3754430,12707211,3754515],[0,"",12707324,3755591,12707226,3755417,12707173,3755437],[0,"",12707177,3754857,12707188,3754833,12707186,3754796],[0,"",12707180,3755755,12707196,3755781],[0,"",12707216,3753143,12707187,3753124],[0,"",12707214,3754183,12707189,3754132],[0,"",12707189,3754894,12707225,3754838,12707261,3754825,12707270,3754826,12707292,3754840,12707271,3754880],[0,"",12707272,3755608,12707190,3755462],[0,"",12707195,3753037,12707215,3753081],[0,"",12707410,3753782,12707197,3753854],[0,"",12707197,3754675,12707202,3754678,12707238,3754770],[0,"",12707197,3754675,12707203,3754662,12707212,3754655,12707254,3754649,12707275,3754641,12707325,3754598,12707339,3754594],[0,"",12707199,3755798,12707324,3755946],[0,"",12707199,3754671,12707250,3754665,12707248,3754654],[0,"",12707237,3753928,12707201,3753862],[0,"",12707254,3754094,12707203,3754109],[0,"",12707206,3755633,12707543,3755517],[0,"",12707232,3754912,12707208,3754944],[0,"",12707273,3755570,12707209,3755455],[0,"",12707214,3754183,12707247,3754172,12707266,3754144],[0,"",12707225,3755288,12707229,3755282,12707240,3755231,12707260,3755211,12707253,3755200,12707241,3755141,12707232,3755138,12707226,3755131,12707214,3755093],[0,"",12707214,3755093,12707245,3755091,12707242,3755062],[0,"",12707231,3754578,12707243,3754559,12707216,3754540],[0,"",12707220,3754905,12707270,3754826,12707281,3754799],[0,"",12707222,3754528,12707239,3754534,12707264,3754501],[0,"",12707241,3755818,12707222,3755824],[0,"",12707224,3754233,12707304,3754113,12707317,3754100,12707326,3754097],[0,"",12707227,3755092,12707231,3755107,12707245,3755108],[0,"",12707252,3755825,12707230,3755833],[0,"",12707238,3755802,12707230,3755787],[0,"",12707234,3754444,12707264,3754435],[0,"",12707254,3755835,12707237,3755841],[0,"",12707248,3754951,12707239,3754947],[0,"",12707241,3755141,12707295,3755136,12707283,3755059],[0,"",12707242,3754870,12707271,3754880,12707325,3754909],[0,"",12707245,3753082,12707267,3753101,12707321,3753168,12707369,3753221,12707384,3753228,12707388,3753237,12707445,3753261,12707457,3753272,12707451,3753278,12707453,3753285,12707474,3753292,12707498,3753283,12707486,3753242],[0,"",12707245,3753940,12707326,3754097],[0,"",12707245,3755091,12707247,3755101],[0,"",12707257,3754954,12707246,3754972],[0,"",12707247,3754920,12707265,3754891],[0,"",12707248,3755300,12707262,3755237,12707464,3755063,12707425,3755027,12707414,3755003,12707434,3754982,12707440,3754965,12707444,3754934,12707522,3754902],[0,"",12707248,3756494,12707314,3756468],[0,"",12707290,3753220,12707264,3753251,12707249,3753256],[0,"",12707445,3755904,12707349,3755743,12707311,3755669,12707249,3755617],[0,"",12707326,3754097,12707318,3754106,12707300,3754150,12707344,3754240,12707344,3754247,12707342,3754253,12707253,3754279],[0,"",12707340,3753295,12707289,3753350,12707254,3753411],[0,"",12707433,3753984,12707254,3754038],[0,"",12707260,3755211,12707277,3755208],[0,"",12707284,3754109,12707279,3754116,12707271,3754117,12707260,3754107],[0,"",12707262,3754928,12707248,3754951,12707260,3754955],[0,"",12707261,3754714,12707259,3754707,12707267,3754702,12707265,3754696,12707280,3754687,12707326,3754680],[0,"",12707340,3753295,12707293,3753273,12707264,3753251],[0,"",12707285,3755869,12707267,3755875],[0,"",12707270,3755773,12707178,3755807,12707305,3755947],[0,"",12707271,3755895,12707280,3755891],[0,"",12707272,3754932,12707278,3754923],[0,"",12707272,3753378,12707254,3753368,12707250,3753333,12707267,3753320,12707273,3753307],[0,"",12707287,3755878,12707273,3755883],[0,"",12707543,3753231,12707470,3753245,12707440,3753264,12707275,3753313],[0,"",12707279,3754608,12707312,3754632,12707333,3754702],[0,"",12707279,3754656,12707317,3754650],[0,"",12707281,3754799,12707291,3754798],[0,"",12707282,3754858,12707326,3754875],[0,"",12707284,3755766,12707401,3755722,12707411,3755722,12707417,3755727,12707468,3755821],[0,"",12707286,3755078,12707300,3755078,12707302,3755082,12707299,3755083],[0,"",12707302,3755894,12707288,3755901],[0,"",12707288,3755214,12707367,3755280,12707463,3755208,12707447,3755194],[0,"",12707289,3755518,12707295,3755504,12707286,3755502,12707308,3755446,12707356,3755462],[0,"",12707311,3754760,12707304,3754767,12707286,3754772,12707282,3754780,12707291,3754798,12707324,3754835,12707328,3754905,12707283,3754968,12707264,3754986,12707278,3754992,12707290,3754985,12707296,3754989],[0,"",12707297,3754948,12707324,3754964,12707307,3754981],[0,"",12707302,3755919,12707313,3755914],[0,"",12707303,3754489,12707311,3754487,12707401,3754494,12707469,3754477,12707528,3754507,12707652,3754545],[0,"",12707307,3753216,12707323,3753238,12707367,3753262],[0,"",12707310,3754125,12707332,3754156,12707345,3754160,12707361,3754158,12707372,3754150,12707377,3754140,12707362,3754108],[0,"",12707314,3755674,12707323,3755671,12707349,3755637],[0,"",12707314,3755573,12707322,3755556,12707323,3755529,12707354,3755475,12707355,3755456,12707338,3755382,12707357,3755356],[0,"",12707316,3755189,12707356,3755222,12707387,3755199],[0,"",12707318,3755592,12707324,3755611,12707321,3755625,12707367,3755645,12707436,3755659,12707490,3755658,12707510,3755651],[0,"",12707342,3754253,12707363,3754301,12707321,3754313],[0,"",12707323,3755671,12707351,3755684,12707378,3755648],[0,"",12707338,3755776,12707326,3755751],[0,"",12707326,3754097,12707378,3754115,12707400,3754153],[0,"",12707383,3753194,12707329,3753002],[0,"",12707335,3755508,12707435,3755526,12707450,3755524,12707462,3755544],[0,"",12707388,3753237,12707340,3753295],[0,"",12707410,3754928,12707410,3754878,12707342,3754880],[0,"",12707343,3754932,12707350,3754981,12707290,3755030,12707371,3755091,12707366,3755095,12707395,3755120],[0,"",12707343,3754932,12707336,3754916,12707336,3754880,12707342,3754880,12707341,3754849,12707409,3754846,12707410,3754878],[0,"",12707444,3754934,12707410,3754928,12707343,3754932],[0,"",12707458,3755476,12707434,3755468,12707397,3755440,12707387,3755439,12707368,3755405,12707343,3755401],[0,"",12707417,3754567,12707348,3754585],[0,"",12707348,3753251,12707353,3753238,12707369,3753221],[0,"",12707350,3755867,12707906,3755650],[0,"",12707374,3755786,12707354,3755793],[0,"",12707362,3755600,12707361,3755608,12707376,3755624,12707407,3755628,12707426,3755635,12707418,3755655],[0,"",12707364,3755577,12707355,3755558,12707357,3755538,12707391,3755540,12707403,3755564,12707392,3755606],[0,"",12707384,3755130,12707353,3755105,12707366,3755095],[0,"",12707439,3754614,12707372,3754635],[0,"",12707481,3754378,12707393,3754395,12707371,3754403,12707367,3754411,12707372,3754434],[0,"",12707374,3755514,12707378,3755494,12707451,3755509,12707458,3755476,12707470,3755447,12707506,3755438],[0,"",12707395,3755821,12707412,3755814,12707396,3755784,12707377,3755790],[0,"",12707387,3755748,12707377,3755732],[0,"",12707396,3755651,12707379,3755675],[0,"",12707381,3755368,12707374,3755380,12707377,3755388,12707418,3755409,12707409,3755422],[0,"",12707409,3754130,12707397,3754123,12707383,3754122],[0,"",12707384,3753228,12707397,3753213,12707409,3753209],[0,"",12707632,3755111,12707602,3755119,12707485,3755204,12707491,3755254,12707442,3755301,12707386,3755370],[0,"",12707414,3755003,12707364,3755043,12707344,3755029,12707373,3755006,12707390,3755020],[0,"",12707470,3753245,12707392,3752985],[0,"",12707396,3755697,12707412,3755654],[0,"",12707401,3754494,12707417,3754567,12707486,3754702],[0,"",12707462,3753219,12707430,3753223,12707412,3753213,12707401,3753189],[0,"",12707408,3755110,12707478,3755170],[0,"",12707413,3754548,12707528,3754507],[0,"",12707416,3755385,12707442,3755341,12707513,3755275,12707675,3755310,12707718,3755298],[0,"",12707424,3753955,12707419,3753891],[0,"",12707419,3755329,12707440,3755344],[0,"",12707422,3755557,12707477,3755658],[0,"",12707455,3755728,12707424,3755739],[0,"",12707425,3756007,12707988,3755785,12708848,3755453],[0,"",12707426,3755635,12707440,3755640,12707467,3755638],[0,"",12707454,3755796,12707438,3755802,12707426,3755782],[0,"",12707430,3753673,12707590,3753632,12707613,3753611,12707599,3753566],[0,"",12707431,3756114,12707457,3756105],[0,"",12707452,3755745,12707431,3755753],[0,"",12707432,3754201,12707447,3754218,12707467,3754220,12707551,3754199,12707516,3754230],[0,"",12707498,3751725,12707432,3751717],[0,"",12707438,3755348,12707477,3755375,12707531,3755388,12707578,3755413,12707619,3755436,12707658,3755463],[0,"",12707439,3754325,12707483,3754305],[0,"",12707467,3753745,12707459,3753737,12707441,3753683],[0,"",12707442,3752916,12707464,3752961,12707462,3752970],[0,"",12707447,3755829,12707457,3755844],[0,"",12707449,3755787,12707520,3755760,12707539,3755761],[0,"",12707451,3755332,12707500,3755358],[0,"",12707676,3754354,12707582,3754370,12707555,3754367,12707481,3754378,12707491,3754412,12707463,3754416,12707452,3754407],[0,"",12707779,3756500,12707452,3755922],[0,"",12707454,3754642,12707524,3754628],[0,"",12707464,3755063,12707522,3755110,12707526,3755107],[0,"",12707466,3751720,12707468,3751700],[0,"",12707510,3753854,12707467,3753745],[0,"",12707467,3753745,12707678,3753692],[0,"",12707468,3755317,12707510,3755338,12707682,3755381],[0,"",12707469,3755956,12707530,3755932],[0,"",12707727,3756008,12707471,3756097],[0,"",12707477,3755415,12707494,3755395,12707499,3755381],[0,"",12707491,3755535,12707478,3755511],[0,"",12707556,3753538,12707479,3753346],[0,"",12707507,3753735,12707482,3753671],[0,"",12707483,3756029,12707506,3756020],[0,"",12707484,3753789,12707692,3753740],[0,"",12707485,3755301,12707572,3755320],[0,"",12707611,3755212,12707489,3755233],[0,"",12707490,3754743,12707510,3754734,12707515,3754741,12707601,3754706],[0,"",12707490,3755658,12707504,3755676,12707548,3755680,12707572,3755697],[0,"",12707491,3755771,12707475,3755739,12707486,3755734,12707493,3755719,12707508,3755710,12707527,3755680],[0,"",12707500,3755809,12707493,3755796],[0,"",12707514,3753782,12707494,3753738],[0,"",12707496,3753819,12707577,3753798],[0,"",12707510,3755338,12707497,3755364],[0,"",12707503,3753406,12707586,3753382],[0,"",12707504,3755640,12707509,3755627,12707529,3755620,12707526,3755613,12707582,3755594],[0,"",12707504,3755713,12707544,3755733],[0,"",12707524,3754628,12707495,3754573,12707505,3754568],[0,"",12707506,3756056,12707523,3756050],[0,"",12707535,3753106,12707506,3753111],[0,"",12707534,3756022,12707507,3755975],[0,"",12707533,3753728,12707507,3753664],[0,"",12707509,3755627,12707508,3755615,12707493,3755596,12707506,3755590,12707495,3755568,12707524,3755559],[0,"",12707510,3755898,12707546,3755959],[0,"",12707511,3753869,12707520,3753889,12707552,3753893,12707568,3753901,12707636,3753891,12707692,3753862,12707725,3753853,12707902,3753845],[0,"",12707521,3755821,12707512,3755804],[0,"",12708613,3755603,12707512,3756031],[0,"",12707512,3755433,12707544,3755395],[0,"",12707513,3754698,12707535,3754733],[0,"",12707516,3754501,12707524,3754489,12707538,3754491],[0,"",12707518,3755464,12707490,3755473,12707496,3755488,12707499,3755487,12707520,3755525],[0,"",12707519,3756187,12707841,3756072],[0,"",12707519,3755178,12707528,3755199,12707583,3755184,12707567,3755144],[0,"",12707520,3753889,12707529,3753930,12707673,3753919,12707668,3753900,12707649,3753884],[0,"",12707524,3754628,12707557,3754668],[0,"",12707524,3754628,12707555,3754593,12707595,3754557],[0,"",12707552,3756100,12707530,3756107,12707525,3756101],[0,"",12707527,3755680,12707545,3755709,12707553,3755714],[0,"",12707527,3755680,12707512,3755655,12707535,3755649,12707560,3755636,12707590,3755612],[0,"",12707528,3754281,12707535,3754285],[0,"",12707596,3753036,12707604,3753068,12707540,3753081,12707532,3753047],[0,"",12707593,3754256,12707533,3754275,12707548,3754342,12707493,3754351,12707483,3754305,12707487,3754293,12707528,3754281,12707533,3754275],[0,"",12707552,3753843,12707537,3753808],[0,"",12707538,3755344,12707530,3755359,12707540,3755375],[0,"",12707539,3753495,12707616,3753480],[0,"",12707539,3754646,12707565,3754626,12707614,3754562,12707626,3754536],[0,"",12707539,3756153,12707551,3756176],[0,"",12707543,3755961,12707572,3756008],[0,"",12707544,3755741,12707596,3755722],[0,"",12707568,3753901,12707544,3753931],[0,"",12707545,3755450,12707578,3755413],[0,"",12707564,3753771,12707546,3753725],[0,"",12707555,3754367,12707548,3754342],[0,"",12707548,3756126,12707565,3756121],[0,"",12707551,3754199,12707581,3754204,12707607,3754230,12707608,3754221],[0,"",12707552,3754174,12707581,3754165],[0,"",12708570,3753187,12708355,3753090,12708257,3753074,12708181,3753075,12708103,3753093,12707552,3753260],[0,"",12707556,3753538,12707616,3753708],[0,"",12707557,3754165,12707560,3754171],[0,"",12707562,3755349,12707619,3755192,12707661,3755179],[0,"",12707623,3753238,12707593,3753147,12707563,3753042],[0,"",12707563,3756118,12707816,3756026],[0,"",12707567,3754520,12707559,3754546,12707595,3754557],[0,"",12707567,3755857,12707531,3755796,12707547,3755721,12707572,3755697,12707617,3755666,12707643,3755634,12707675,3755586],[0,"",12707568,3755782,12707578,3755797,12707632,3755776],[0,"",12707572,3755388,12707585,3755354],[0,"",12707574,3754717,12707596,3754758],[0,"",12707592,3753764,12707575,3753718],[0,"",12707594,3753897,12707576,3753851],[0,"",12707576,3755583,12707617,3755571,12707620,3755558,12707628,3755548,12707665,3755516],[0,"",12707576,3755379,12707625,3755400],[0,"",12707577,3755743,12707594,3755772],[0,"",12707577,3754459,12707632,3754467,12707673,3754468],[0,"",12707577,3755947,12707590,3755968],[0,"",12707579,3756005,12707605,3756051],[0,"",12707610,3754532,12707632,3754476,12707597,3754469,12707579,3754523],[0,"",12707635,3755983,12707580,3755883],[0,"",12708399,3756015,12707584,3756300],[0,"",12707621,3754503,12707588,3754496],[0,"",12707596,3755722,12707592,3755715],[0,"",12707665,3755600,12707595,3755622],[0,"",12707595,3754557,12707614,3754562],[0,"",12707596,3755722,12707621,3755761],[0,"",12707598,3752924,12707659,3753133,12707689,3753220,12707714,3753277,12707739,3753330,12707835,3753404,12707836,3753438],[0,"",12707616,3753759,12707599,3753712],[0,"",12707600,3756329,12707668,3756305],[0,"",12707602,3755359,12707623,3755298],[0,"",12707604,3753441,12707773,3753414],[0,"",12707607,3754230,12707593,3754256,12707643,3754250,12707608,3754221,12707545,3754091,12707538,3754082,12707496,3754049,12707433,3753984,12707424,3753955,12707512,3753937,12707677,3753926,12707693,3753931,12707706,3753960],[0,"",12707611,3753242,12707624,3753272,12707656,3753294],[0,"",12707614,3752976,12707680,3752963],[0,"",12707617,3755726,12707645,3755716],[0,"",12707652,3754545,12707624,3754618,12707622,3754635],[0,"",12707624,3755655,12707655,3755676],[0,"",12707642,3753752,12707625,3753705],[0,"",12707625,3755400,12707659,3755417],[0,"",12707625,3755400,12707642,3755370],[0,"",12707626,3755299,12707639,3755265],[0,"",12707658,3754523,12707686,3754531,12707698,3754548,12707671,3754564,12707657,3754579,12707645,3754603,12707628,3754607],[0,"",12707773,3753414,12707628,3753302],[0,"",12707663,3753023,12707629,3752910],[0,"",12707637,3755702,12707721,3755670],[0,"",12707639,3755369,12707661,3755307],[0,"",12707652,3753603,12707555,3753622,12707539,3753578,12707640,3753557],[0,"",12707641,3756010,12707694,3755992],[0,"",12707641,3753564,12707721,3753548],[0,"",12707779,3756385,12707646,3756142],[0,"",12707649,3753590,12707729,3753575],[0,"",12707669,3753746,12707651,3753699],[0,"",12707676,3754382,12707673,3754468,12707652,3754545],[0,"",12707655,3753322,12707635,3753326,12707665,3753431,12707697,3753528],[0,"",12707732,3756248,12707683,3756158,12707659,3756165],[0,"",12707806,3753598,12707659,3753627],[0,"",12707659,3752899,12707727,3753120,12707749,3753201],[0,"",12707660,3755513,12707663,3755480,12707658,3755463,12707659,3755417,12707682,3755381,12707746,3755355],[0,"",12707788,3755436,12707663,3755480],[0,"",12707670,3755762,12707765,3755723,12707756,3755708],[0,"",12707745,3755712,12707717,3755664,12707697,3755640,12707675,3755586,12707674,3755524],[0,"",12707715,3754247,12707700,3754256,12707677,3754289,12707676,3754382],[0,"",12707676,3754382,12707802,3754370],[0,"",12707677,3753338,12707725,3753508,12707812,3753488,12707849,3753582,12707803,3753592],[0,"",12707677,3754289,12707666,3754273,12707643,3754250,12707661,3754252,12707715,3754247],[0,"",12707679,3755194,12707740,3755176,12707862,3755205,12707932,3755242,12707950,3755260,12707977,3755278,12708047,3755314],[0,"",12707680,3753699,12707831,3753664],[0,"",12707706,3756015,12707680,3755966],[0,"",12707685,3755613,12707848,3755549],[0,"",12707687,3755110,12707703,3755145,12707699,3755152,12707684,3755154,12707678,3755150,12707668,3755123,12707671,3755118,12707680,3755115,12707691,3755119],[0,"",12707691,3756489,12708561,3756185,12708860,3756224,12708874,3756245,12708876,3756267,12708866,3756300],[0,"",12707692,3756346,12707748,3756327],[0,"",12707692,3753127,12707678,3753069,12707710,3753063],[0,"",12707821,3754536,12707802,3754534,12707698,3754548],[0,"",12707739,3753164,12707710,3753167,12707700,3753125],[0,"",12707996,3756500,12707700,3755958],[0,"",12707701,3755607,12707717,3755632,12707723,3755630,12707740,3755655,12707717,3755664],[0,"",12707766,3755395,12707682,3755425,12707704,3755465],[0,"",12707727,3753688,12707706,3753618],[0,"",12707706,3753960,12707722,3754022,12707755,3754072,12707772,3754092,12707822,3754115,12707837,3754131,12707851,3754232,12708013,3754219,12708052,3754204],[0,"",12707706,3753960,12707746,3753952,12707777,3753953,12707935,3753977,12707967,3754000,12708009,3754022,12708029,3754029,12708078,3754073],[0,"",12707736,3753908,12707704,3753910,12707693,3753931,12707706,3753926],[0,"",12707709,3754288,12707706,3754294],[0,"",12707852,3754561,12707871,3754619,12707869,3754629,12707861,3754636,12707817,3754652,12707815,3754648,12707733,3754682,12707707,3754641],[0,"",12707707,3753361,12707739,3753330,12707996,3753251,12708128,3753213,12708182,3753202,12708246,3753202,12708288,3753207,12708323,3753216,12708360,3753231],[0,"",12707725,3753853,12707712,3753816],[0,"",12707847,3756362,12707713,3756118],[0,"",12707786,3754239,12707715,3754247],[0,"",12707722,3755508,12707780,3755488,12707804,3755532],[0,"",12707723,3753875,12707800,3753875,12707804,3753882,12707814,3753883,12707854,3753882,12707860,3753877,12707859,3753847],[0,"",12707723,3755410,12707746,3755451],[0,"",12707726,3755290,12707797,3755270,12707849,3755261,12707862,3755205],[0,"",12707727,3755457,12707791,3755570],[0,"",12707728,3753399,12707724,3753375,12707760,3753346],[0,"",12707783,3753190,12707729,3753009],[0,"",12707729,3756148,12707747,3756142,12707763,3756167,12707788,3756159,12707820,3756218],[0,"",12707730,3753562,12707786,3753548],[0,"",12707758,3753325,12707732,3753271],[0,"",12707732,3754541,12707730,3754525,12707736,3754521,12707753,3754516,12707802,3754521],[0,"",12707757,3756239,12707715,3756159,12707733,3756154],[0,"",12707736,3753420,12707870,3753763],[0,"",12707738,3756307,12707804,3756284],[0,"",12707749,3754244,12707749,3754222,12707738,3754180],[0,"",12707739,3753533,12707823,3753514],[0,"",12707770,3753631,12707771,3753639,12707742,3753649],[0,"",12707743,3753617,12707765,3753614,12707770,3753631],[0,"",12707745,3755330,12707818,3755310],[0,"",12707755,3751700,12707778,3751779,12707776,3751785],[0,"",12707819,3754497,12707813,3754503,12707806,3754498,12707789,3754498,12707765,3754506,12707756,3754506,12707748,3754499],[0,"",12707815,3753459,12707752,3753461],[0,"",12707756,3754506,12707753,3754516],[0,"",12707756,3755352,12707798,3755338],[0,"",12707762,3752795,12707839,3752930,12707910,3753089,12707941,3753143,12707996,3753251,12708215,3753449,12708298,3753532,12708372,3753595],[0,"",12708088,3753502,12707998,3753407,12707867,3753293,12707814,3753179,12707763,3753003],[0,"",12707763,3751755,12707776,3751785],[0,"",12708574,3756339,12708110,3756500],[0,"",12707779,3753361,12707766,3753370],[0,"",12707788,3753315,12707766,3753261],[0,"",12707768,3753322,12707806,3753352,12707824,3753338],[0,"",12707770,3753631,12707818,3753631],[0,"",12707772,3755382,12707838,3755360],[0,"",12707815,3753459,12707809,3753440,12707799,3753429,12707773,3753414],[0,"",12709200,3751886,12709154,3751869,12709014,3751829,12708861,3751776,12708813,3751753,12708691,3751737,12708536,3751723,12708338,3751712,12708227,3751711,12708145,3751716,12707958,3751739,12707935,3751752,12707893,3751802,12707880,3751808,12707789,3751826,12707776,3751785],[0,"",12707779,3753055,12708000,3753016,12708067,3752998,12708156,3752969],[0,"",12707978,3755622,12707859,3755405,12707811,3755293,12707797,3755270,12707771,3755213,12707782,3755187],[0,"",12707887,3754486,12707905,3754473,12707914,3754461,12707919,3754446,12707918,3754428,12707899,3754401,12707875,3754390,12707850,3754386,12707808,3754387,12707802,3754370,12707786,3754239],[0,"",12707851,3754232,12707786,3754239],[0,"",12707873,3753533,12707851,3753534,12707788,3753551],[0,"",12707823,3756078,12707795,3756033],[0,"",12707796,3754313,12707828,3754311,12707841,3754307,12707850,3754299],[0,"",12708039,3753450,12708016,3753463,12707948,3753445,12707796,3753313],[0,"",12707853,3755671,12707797,3755592],[0,"",12707815,3753048,12707797,3752997],[0,"",12707798,3754387,12707808,3754387],[0,"",12707799,3753429,12707923,3753341],[0,"",12707977,3755278,12707859,3755405,12707833,3755425,12707800,3755437],[0,"",12707801,3756279,12707864,3756259],[0,"",12707802,3754534,12707802,3754521,12707813,3754503],[0,"",12707805,3754105,12707834,3754107],[0,"",12707805,3756085,12707828,3756126,12707864,3756112],[0,"",12707807,3756291,12707870,3756269],[0,"",12707809,3753440,12707877,3753436],[0,"",12707810,3756156,12707856,3756140],[0,"",12707839,3756500,12707810,3756447],[0,"",12707827,3753101,12707811,3753050],[0,"",12707811,3755293,12707868,3755292,12707931,3755278,12707950,3755260],[0,"",12707812,3753247,12707822,3753267,12707852,3753259,12707899,3753244,12707889,3753224],[0,"",12707954,3752854,12707813,3752884],[0,"",12707972,3753503,12707816,3753464,12707815,3753459],[0,"",12707847,3752950,12707819,3752956],[0,"",12707820,3753635,12707922,3753637,12707985,3753650,12708067,3753691,12708075,3753712],[0,"",12707821,3754536,12707828,3754566],[0,"",12707919,3754546,12707903,3754503,12707891,3754510,12707872,3754514,12707833,3754519,12707821,3754536],[0,"",12707949,3753158,12707823,3753196],[0,"",12707868,3756427,12707853,3756398,12707843,3756401,12707826,3756369],[0,"",12708102,3756273,12707959,3756015,12707891,3755884,12707826,3755772],[0,"",12707890,3753156,12707861,3753093,12707828,3752992],[0,"",12707851,3753169,12707830,3753100],[0,"",12707908,3753930,12707911,3753913,12707902,3753905,12707847,3753901,12707826,3753910,12707736,3753908,12707743,3753927,12707835,3753931],[0,"",12707836,3756062,12707846,3756056,12708088,3755967,12708513,3755816],[0,"",12707837,3754131,12707834,3754107,12707999,3754090,12708011,3754080,12708049,3754075],[0,"",12708081,3753530,12708088,3753502,12708194,3753430,12708244,3753388,12708548,3752979,12708426,3752921,12708280,3752870,12708106,3752872,12707982,3752904,12707839,3752930],[0,"",12707839,3755362,12707891,3755326,12707898,3755311,12707898,3755307,12707877,3755301,12707868,3755292],[0,"",12707849,3755261,12707849,3755292],[0,"",12707850,3754386,12707849,3754378],[0,"",12707987,3753233,12707857,3753270],[0,"",12708735,3755195,12708724,3755204,12708658,3755228,12708529,3755284,12707858,3755545],[0,"",12707902,3756284,12707879,3756243,12707860,3756250],[0,"",12707877,3753436,12707863,3753474],[0,"",12707864,3753965,12707871,3753927,12707933,3753932],[0,"",12707902,3753845,12707872,3753775],[0,"",12707874,3753477,12707868,3753489,12707873,3753533,12707884,3753567,12707886,3753612,12707890,3753636,12707884,3753658,12707886,3753690,12707915,3753752],[0,"",12707877,3753436,12707907,3753442,12707926,3753426],[0,"",12707922,3753003,12707878,3753013],[0,"",12707923,3756500,12707880,3756423],[0,"",12707896,3752978,12707880,3752923],[0,"",12707880,3755212,12707889,3755209,12707964,3755209,12707989,3755221,12707999,3755231,12708011,3755257,12708036,3755264,12708086,3755265,12708118,3755259,12708305,3755564],[0,"",12707883,3756291,12707902,3756284],[0,"",12707884,3753567,12707975,3753558],[0,"",12707887,3754027,12707931,3754024],[0,"",12707888,3753814,12707942,3753816,12707967,3753832,12708134,3753736,12708125,3753711],[0,"",12707892,3754228,12707890,3754220,12707921,3754216,12707907,3754155],[0,"",12707895,3754662,12707924,3754647,12707960,3754637,12707978,3754635,12708014,3754642],[0,"",12707911,3755230,12707896,3755253],[0,"",12707976,3755499,12707898,3755364],[0,"",12707899,3754401,12707937,3754396,12707962,3754400,12707977,3754413],[0,"",12707902,3753845,12708011,3753825,12708043,3753814,12708104,3753814,12708121,3753835,12708134,3753844,12708178,3753871,12708241,3753902,12708286,3753915,12708327,3753916],[0,"",12707902,3756284,12707950,3756268],[0,"",12708043,3756294,12707904,3756035],[0,"",12707944,3753300,12707906,3753326],[0,"",12707928,3753029,12707913,3752975],[0,"",12707913,3755391,12708020,3755357],[0,"",12707930,3752972,12707914,3752916],[0,"",12707915,3755647,12708787,3755307,12708846,3755239],[0,"",12707916,3753277,12708037,3753379,12708255,3753575],[0,"",12707932,3753272,12707921,3753252],[0,"",12707950,3756356,12707923,3756365],[0,"",12707926,3753344,12707963,3753316],[0,"",12708244,3753232,12707948,3753445,12707928,3753490],[0,"",12707930,3752800,12708128,3753213,12708276,3753346,12708451,3753389],[0,"",12707950,3753080,12707933,3753029],[0,"",12707936,3754024,12707954,3754023],[0,"",12707960,3753023,12707943,3752969],[0,"",12707958,3754224,12707956,3754214,12708011,3754207,12708024,3754198,12708018,3754174,12707952,3754179,12707944,3754124],[0,"",12707972,3753133,12707945,3753082],[0,"",12707946,3754137,12707993,3754132],[0,"",12707964,3752964,12707947,3752910],[0,"",12707949,3754319,12708138,3754312,12708246,3754521],[0,"",12707950,3753305,12708009,3753263],[0,"",12707950,3755572,12708757,3755256],[0,"",12708300,3756500,12708199,3756318,12707952,3755860],[0,"",12707960,3756369,12707973,3756391],[0,"",12707966,3755626,12707976,3755641,12708036,3755619],[0,"",12707983,3753074,12707968,3753022],[0,"",12708009,3755486,12707969,3755415],[0,"",12707969,3753646,12707968,3753592,12707978,3753578,12707967,3753519,12707972,3753503],[0,"",12707972,3753503,12708280,3753582,12708318,3753597,12708364,3753623],[0,"",12707973,3753385,12708033,3753342],[0,"",12707988,3753019,12707973,3752962],[0,"",12708021,3752894,12707974,3752793],[0,"",12707999,3753125,12707974,3753076],[0,"",12707981,3755280,12708011,3755257],[0,"",12707996,3753368,12707967,3753344,12707982,3753333],[0,"",12707983,3756388,12707995,3756412],[0,"",12707995,3754209,12707997,3754220],[0,"",12708007,3754536,12708011,3754470,12708007,3754425,12707998,3754406],[0,"",12708015,3753068,12708000,3753016],[0,"",12708020,3756500,12708034,3756495],[0,"",12708027,3753116,12708001,3753071],[0,"",12708008,3754175,12708000,3754131,12708020,3754128],[0,"",12708008,3756464,12708049,3756449],[0,"",12708053,3755410,12708009,3755424],[0,"",12708036,3752946,12708012,3752896],[0,"",12708062,3752883,12708017,3752786],[0,"",12708067,3752998,12708053,3752970,12708018,3752982],[0,"",12708019,3753665,12708024,3753621,12708200,3753577,12708207,3753563],[0,"",12708027,3755603,12708061,3755661],[0,"",12708053,3753108,12708031,3753064],[0,"",12708043,3753814,12708043,3753862,12708035,3753889],[0,"",12708035,3756425,12708046,3756421],[0,"",12708052,3755821,12708078,3755869,12708042,3755883],[0,"",12708066,3752937,12708043,3752888],[0,"",12708060,3756469,12708091,3756458,12708080,3756435,12708076,3756433,12708045,3756443],[0,"",12708053,3755318,12708047,3755314],[0,"",12708284,3755267,12708260,3755231,12708252,3755225,12708190,3755224,12708173,3755231,12708148,3755255,12708122,3755264,12708047,3755314],[0,"",12708137,3755436,12708105,3755386,12708053,3755318],[0,"",12708053,3755318,12708047,3755329,12708032,3755330,12708016,3755335,12708011,3755342,12708179,3755613],[0,"",12708093,3753256,12708007,3753319,12708058,3753363],[0,"",12708060,3753473,12708107,3753442],[0,"",12708179,3753022,12708156,3752969,12708062,3752778],[0,"",12708064,3753526,12708058,3753543,12708121,3753700],[0,"",12708413,3753489,12708326,3753466,12708244,3753388,12708065,3753231],[0,"",12708067,3754076,12708078,3754073],[0,"",12708280,3756056,12708071,3755678],[0,"",12708073,3756388,12708149,3756362],[0,"",12708074,3752880,12708097,3752928],[0,"",12708105,3755801,12708074,3755753],[0,"",12708158,3756500,12708078,3756355],[0,"",12708078,3754073,12708120,3754082,12708139,3754122,12708153,3754135,12708156,3754152,12708167,3754164,12708178,3754161],[0,"",12708080,3753767,12708103,3753801,12708104,3753814],[0,"",12708081,3756408,12708103,3756400],[0,"",12708402,3756398,12708083,3755809],[0,"",12708103,3753093,12708083,3753051],[0,"",12708087,3753423,12708144,3753385],[0,"",12708095,3756429,12708115,3756422],[0,"",12708099,3756444,12708122,3756436],[0,"",12708099,3756488,12708105,3756500],[0,"",12708140,3755915,12708116,3755924,12708100,3755894],[0,"",12708101,3754080,12708103,3754093,12708124,3754129,12708122,3754142,12708134,3754165],[0,"",12708102,3753652,12708318,3753597],[0,"",12708110,3753272,12708157,3753239],[0,"",12708114,3756420,12708171,3756400],[0,"",12708134,3756457,12708115,3756463],[0,"",12708145,3753033,12708120,3752982],[0,"",12708122,3755881,12708138,3755875],[0,"",12708152,3756429,12708124,3756439],[0,"",12708169,3753497,12708131,3753523,12708124,3753541],[0,"",12708139,3755729,12708124,3755705],[0,"",12708129,3753038,12708141,3753060,12708157,3753068,12708160,3753079],[0,"",12708131,3753374,12708182,3753335],[0,"",12708134,3753844,12708139,3753873,12708130,3753949,12708211,3753951,12708229,3753961,12708322,3753962],[0,"",12708134,3755903,12708147,3755899],[0,"",12708135,3756335,12708221,3756492],[0,"",12708136,3756460,12708193,3756440],[0,"",12708157,3753637,12708140,3753592],[0,"",12708145,3753033,12708266,3752997,12708371,3753042,12708467,3753090],[0,"",12708161,3753207,12708145,3753151],[0,"",12708145,3755923,12708164,3755917],[0,"",12708148,3755255,12708160,3755261,12708179,3755261,12708224,3755284,12708285,3755378],[0,"",12708173,3755976,12708150,3755986],[0,"",12708342,3754269,12708150,3754336],[0,"",12708167,3755718,12708153,3755697],[0,"",12708153,3755824,12708169,3755818],[0,"",12708179,3755873,12708154,3755881],[0,"",12708292,3754206,12708163,3754273],[0,"",12708164,3755778,12708183,3755811],[0,"",12708293,3754407,12708207,3754250,12708164,3754199],[0,"",12708191,3755895,12708170,3755902],[0,"",12708173,3753327,12708193,3753312,12708202,3753320,12708227,3753301],[0,"",12708226,3753244,12708188,3753214,12708182,3753202,12708173,3753148],[0,"",12708365,3754320,12708175,3754383],[0,"",12708176,3755981,12708193,3755975],[0,"",12708179,3756476,12708192,3756499],[0,"",12708342,3753783,12708280,3753771,12708212,3753771,12708187,3753697],[0,"",12708188,3755889,12708200,3755885,12708205,3755876,12708201,3755840,12708230,3755830],[0,"",12708399,3756015,12708328,3755880,12708189,3755633],[0,"",12708190,3756153,12708222,3756139,12708219,3756131,12708251,3756119],[0,"",12708191,3752768,12708190,3752869],[0,"",12708190,3752811,12708285,3752815,12708515,3752853,12708619,3752885,12708661,3752881],[0,"",12708234,3754236,12708192,3754187],[0,"",12708340,3756035,12708194,3755766],[0,"",12708195,3756086,12708210,3756114],[0,"",12708196,3755905,12708209,3755900,12708231,3755873,12708236,3755861,12708245,3755858],[0,"",12708198,3756450,12708226,3756439],[0,"",12708468,3754359,12708389,3754377,12708203,3754436],[0,"",12708208,3753014,12708198,3752992,12708217,3752980,12708248,3752971,12708266,3752971],[0,"",12708263,3754417,12708208,3754315],[0,"",12708217,3755757,12708209,3755743],[0,"",12708241,3755986,12708217,3755994],[0,"",12708260,3754222,12708222,3754174],[0,"",12708238,3756488,12708223,3756460],[0,"",12708225,3755821,12708245,3755815,12708250,3755806,12708280,3755795],[0,"",12708254,3751710,12708247,3751763,12708234,3751764,12708232,3751711],[0,"",12708236,3754425,12708165,3754295,12708160,3754247,12708164,3754199,12708222,3754174,12708248,3754159],[0,"",12708255,3756011,12708237,3756017],[0,"",12708293,3756015,12708237,3755913],[0,"",12708238,3756097,12708269,3756086,12708258,3756064],[0,"",12708478,3753326,12708331,3753273,12708244,3753232],[0,"",12708244,3753232,12708266,3752971,12708285,3752815,12708287,3752768],[0,"",12708244,3755856,12708249,3755853,12708270,3755821,12708292,3755814],[0,"",12708277,3756164,12708249,3756175],[0,"",12708249,3756157,12708320,3756134,12708289,3756111],[0,"",12708265,3755680,12708250,3755656],[0,"",12708251,3753818,12708259,3753816,12708267,3753824,12708336,3753842,12708432,3753851],[0,"",12708254,3756125,12708426,3756064],[0,"",12708257,3755879,12708287,3755841,12708303,3755836],[0,"",12708258,3755951,12708290,3755940],[0,"",12708263,3756025,12708324,3756005],[0,"",12708360,3754386,12708283,3754240,12708266,3754219],[0,"",12708327,3754397,12708269,3754294],[0,"",12708269,3756037,12708301,3756026],[0,"",12708375,3754140,12708334,3754149,12708305,3754167,12708306,3754173,12708274,3754186],[0,"",12708277,3755788,12708331,3755769],[0,"",12708280,3753582,12708326,3753466,12708388,3753293,12708432,3753197],[0,"",12708280,3754143,12708285,3754156],[0,"",12708294,3755727,12708280,3755707],[0,"",12708300,3753314,12708251,3753272,12708283,3753250],[0,"",12708283,3756055,12708294,3756075],[0,"",12708846,3755239,12708610,3755147,12708486,3755201,12708485,3755215,12708361,3755268,12708284,3755267],[0,"",12708284,3755267,12708435,3755514],[0,"",12708284,3755673,12708297,3755693],[0,"",12708302,3756106,12708292,3756094],[0,"",12708295,3756051,12708313,3756077],[0,"",12708295,3755821,12708313,3755815],[0,"",12708367,3756475,12708297,3756494],[0,"",12708302,3754095,12708317,3754132],[0,"",12708302,3755724,12708793,3755770],[0,"",12708303,3756359,12708344,3756345,12708318,3756299],[0,"",12708304,3755724,12708418,3755925,12708466,3755991],[0,"",12708326,3754023,12708306,3754029],[0,"",12708306,3755841,12708332,3755833],[0,"",12708439,3752719,12708441,3752730,12708438,3752744,12708424,3752753,12708401,3752759,12708310,3752767],[0,"",12708323,3755682,12708311,3755662],[0,"",12708320,3755930,12708311,3755915],[0,"",12708371,3756130,12708313,3756045],[0,"",12708316,3754232,12708405,3754210],[0,"",12708535,3755699,12708507,3755697,12708396,3755709,12708317,3755583],[0,"",12708320,3756182,12708336,3756215,12708366,3756205,12708348,3756166],[0,"",12708322,3755755,12708361,3755759,12708366,3755771,12708391,3755774],[0,"",12708323,3753951,12708847,3753988],[0,"",12708339,3755709,12708326,3755687],[0,"",12708328,3756012,12708349,3756005],[0,"",12708410,3756129,12708345,3756034],[0,"",12708347,3756140,12708401,3756118],[0,"",12708348,3755918,12708404,3755899],[0,"",12708364,3755868,12708349,3755841],[0,"",12708363,3755946,12708335,3755955,12708320,3755930,12708349,3755919],[0,"",12708438,3754055,12708349,3754078],[0,"",12708361,3756255,12708350,3756235],[0,"",12708353,3753739,12709080,3753919,12709153,3753930,12709200,3753958],[0,"",12708355,3753090,12708380,3753048],[0,"",12708359,3755939,12708415,3755920],[0,"",12708361,3755268,12708403,3755333],[0,"",12708361,3756465,12708410,3756447,12708447,3756441,12708460,3756445,12708473,3756468],[0,"",12708366,3754118,12708243,3754153,12708316,3754232,12708342,3754269,12708389,3754377,12708402,3754419],[0,"",12708368,3754328,12708445,3754305],[0,"",12708552,3752794,12708515,3752853,12708450,3752932,12708371,3753042],[0,"",12708371,3754276,12708426,3754262],[0,"",12708380,3756220,12708371,3756224],[0,"",12708390,3755631,12708376,3755607],[0,"",12708392,3756378,12708376,3756384,12708359,3756353,12708376,3756348],[0,"",12708393,3756244,12708377,3756215],[0,"",12708480,3756162,12708460,3756168,12708377,3756022],[0,"",12708465,3754120,12708377,3754145],[0,"",12708378,3753620,12708464,3753633,12708510,3753648,12708519,3753655,12708509,3753683],[0,"",12708410,3754509,12708380,3754425],[0,"",12708474,3754402,12708380,3754425,12708351,3754437,12708381,3754513],[0,"",12708456,3756380,12708383,3756248],[0,"",12708388,3753956,12708383,3754010,12708389,3754027,12708423,3754018],[0,"",12708392,3756402,12708411,3756435],[0,"",12708392,3752909,12708429,3752776],[0,"",12708393,3756003,12708412,3755995,12708402,3755975],[0,"",12708395,3753848,12708399,3753835],[0,"",12708395,3755882,12708451,3755862],[0,"",12708418,3756171,12708389,3756185,12708397,3756199],[0,"",12708517,3756358,12708399,3756136],[0,"",12708574,3756339,12708399,3756015],[0,"",12709200,3755583,12708835,3755843,12708774,3755883,12708399,3756015],[0,"",12708400,3753058,12708437,3753008],[0,"",12708418,3756235,12708400,3756204],[0,"",12708555,3754152,12708402,3754202],[0,"",12708402,3753957,12708402,3753935],[0,"",12708403,3755896,12708429,3755886],[0,"",12708414,3756164,12708428,3756161,12708442,3756186,12708428,3756190],[0,"",12708490,3754000,12708415,3753997],[0,"",12708448,3754507,12708415,3754417],[0,"",12708418,3755925,12708464,3755890],[0,"",12708419,3753511,12708458,3753521],[0,"",12708421,3756056,12708540,3756012],[0,"",12708422,3754252,12708726,3754172,12708992,3754152,12709200,3754126],[0,"",12708493,3753911,12708425,3753910],[0,"",12708426,3752965,12708496,3752999],[0,"",12708426,3753900,12708405,3753899,12708405,3753871,12708429,3753871],[0,"",12708427,3755240,12708564,3755465],[0,"",12708449,3754081,12708410,3754090,12708428,3754131],[0,"",12708428,3756329,12708458,3756318],[0,"",12708447,3756431,12708429,3756389],[0,"",12708430,3753864,12708463,3753866,12708462,3753881,12708496,3753883],[0,"",12708430,3753446,12708527,3753470],[0,"",12708472,3753491,12708431,3753482],[0,"",12708462,3756253,12708433,3756262],[0,"",12708435,3756443,12708448,3756464,12708468,3756459],[0,"",12708449,3755666,12708436,3755646],[0,"",12708439,3752719,12708560,3752730,12708622,3752742,12708805,3752796,12708816,3752797,12708825,3752790,12708826,3752785,12708810,3752761],[0,"",12708494,3756083,12708439,3756001],[0,"",12708440,3755908,12708451,3755923],[0,"",12708478,3756090,12708440,3756026],[0,"",12708455,3755606,12708441,3755583],[0,"",12708442,3756186,12708448,3756196],[0,"",12708487,3754174,12708415,3753997,12708443,3753761],[0,"",12708445,3755737,12708450,3755703],[0,"",12708447,3755533,12708515,3755641],[0,"",12708449,3756382,12708470,3756421],[0,"",12708450,3753763,12708471,3753682],[0,"",12708450,3754085,12708518,3754066],[0,"",12708487,3756369,12708453,3756308],[0,"",12708454,3753961,12708449,3753999,12708457,3754018],[0,"",12708455,3753420,12708619,3753456],[0,"",12708455,3756240,12708478,3756232],[0,"",12708484,3755874,12708474,3755866,12708456,3755836],[0,"",12708460,3753924,12708492,3753925],[0,"",12708461,3754464,12708508,3754455],[0,"",12708483,3755912,12708461,3755928],[0,"",12708498,3754429,12708462,3754437],[0,"",12708463,3754347,12708544,3754327],[0,"",12708646,3756195,12708485,3755915,12708464,3755890],[0,"",12708464,3755890,12708526,3755842],[0,"",12708469,3756266,12708526,3756247],[0,"",12708498,3755938,12708469,3755949],[0,"",12708532,3756195,12708501,3756139,12708473,3756149],[0,"",12708522,3752967,12708476,3753025],[0,"",12708481,3756290,12708503,3756286,12708560,3756392,12708501,3756414,12708478,3756372],[0,"",12708527,3753470,12708714,3753517,12708722,3753523,12708722,3753531,12708686,3753630,12708679,3753636,12708483,3753590],[0,"",12708485,3755215,12708529,3755284],[0,"",12708505,3753530,12708487,3753526],[0,"",12708505,3753530,12708483,3753590,12708467,3753586,12708487,3753526],[0,"",12708487,3753526,12708508,3753466],[0,"",12708554,3755889,12708523,3755898,12708487,3755887],[0,"",12708487,3755919,12708516,3755913,12708523,3755898],[0,"",12708490,3755741,12708495,3755698],[0,"",12708491,3753944,12708572,3753949],[0,"",12708574,3753932,12708492,3753928],[0,"",12708493,3753915,12708575,3753917],[0,"",12708512,3754051,12708488,3754057,12708472,3754017,12708495,3754011],[0,"",12708497,3754394,12708785,3754315,12709119,3754269,12709200,3754245],[0,"",12708500,3755941,12708547,3755922],[0,"",12708501,3756139,12708506,3756137],[0,"",12708502,3754028,12708549,3754013,12708556,3754025,12708584,3754017],[0,"",12708516,3755582,12708503,3755563],[0,"",12708503,3753156,12708569,3753068],[0,"",12708566,3754376,12708503,3754231],[0,"",12708504,3754443,12708945,3754406,12709151,3754374,12709200,3754356],[0,"",12708555,3754152,12708490,3754000,12708489,3753963,12708505,3753776],[0,"",12708527,3753470,12708505,3753530],[0,"",12708532,3756403,12708508,3756361],[0,"",12708508,3754041,12708530,3754035,12708567,3754118,12708544,3754125],[0,"",12708561,3756185,12708537,3756141,12708544,3756135,12708509,3756076],[0,"",12708593,3755947,12708585,3755933,12708572,3755925,12708513,3755816],[0,"",12708546,3755629,12708513,3755816],[0,"",12708519,3753780,12708549,3753702],[0,"",12708519,3754207,12708540,3754252],[0,"",12708525,3754080,12708547,3754074],[0,"",12708540,3755572,12708528,3755555],[0,"",12708530,3755848,12708543,3755842,12708575,3755656,12708542,3755651],[0,"",12708530,3756112,12708560,3756101],[0,"",12708538,3756009,12708638,3755974,12708656,3755959,12708680,3755961],[0,"",12708543,3755924,12708550,3755936],[0,"",12708558,3755624,12708547,3755605],[0,"",12708548,3755176,12708695,3755415],[0,"",12708548,3756161,12708613,3756138],[0,"",12708553,3755783,12708584,3755786],[0,"",12708705,3754498,12708640,3754355,12708555,3754152],[0,"",12709200,3754059,12709059,3753997,12708960,3754012,12708555,3754152],[0,"",12708570,3755561,12708557,3755541],[0,"",12708631,3754126,12708563,3753969],[0,"",12708565,3755713,12708628,3755720],[0,"",12708565,3755908,12708612,3755608],[0,"",12708610,3753718,12708587,3753797,12708570,3753969],[0,"",12708571,3754893,12708577,3754883,12708569,3754871,12708574,3754861,12708609,3754811,12708613,3754797,12708631,3754777,12708658,3754724,12708718,3754681],[0,"",12708677,3756443,12708629,3756434,12708574,3756339],[0,"",12708574,3756339,12708694,3756350,12708850,3756371,12708854,3756368,12708865,3756345,12708874,3756337,12708899,3756334,12708930,3756336],[0,"",12708612,3755608,12708620,3755555,12708576,3755484],[0,"",12708579,3753447,12708650,3753408,12708771,3753435],[0,"",12708671,3753242,12708620,3753227,12708580,3753202],[0,"",12708581,3756187,12708578,3756213,12708580,3756225],[0,"",12708593,3755610,12708580,3755591],[0,"",12708699,3754834,12708597,3754749,12708584,3754732],[0,"",12708585,3755933,12708616,3755902,12708618,3755894,12708600,3755892,12708658,3755550,12708648,3755530],[0,"",12708586,3754846,12708642,3754875,12708667,3754895,12708682,3754883,12708701,3754894,12708721,3754894],[0,"",12708595,3756294,12708562,3756234,12708580,3756225,12708608,3756230,12708588,3756338],[0,"",12708591,3754740,12708546,3754861,12708551,3754877,12708592,3754910,12708862,3754715,12708918,3754679,12709075,3754657,12709142,3754642],[0,"",12708883,3753304,12708818,3753287,12708761,3753265,12708598,3753179],[0,"",12708599,3754510,12708605,3754530,12708680,3754589],[0,"",12708606,3755859,12708638,3755863],[0,"",12708658,3755228,12708610,3755147],[0,"",12708620,3756500,12708625,3756467],[0,"",12709174,3755935,12709158,3755821,12708962,3755645,12708612,3755608],[0,"",12708614,3755939,12708621,3755953],[0,"",12708616,3756144,12708641,3756007],[0,"",12708616,3754092,12708685,3754074],[0,"",12708617,3754131,12708643,3754194],[0,"",12708620,3756342,12708684,3755985],[0,"",12708622,3756485,12708598,3756481,12708602,3756465,12708625,3756467],[0,"",12708625,3756467,12708638,3756467,12708643,3756464,12708643,3756454,12708633,3756451],[0,"",12708627,3755935,12708696,3755531,12708686,3755515],[0,"",12708693,3755897,12708680,3755897,12708662,3755902,12708629,3755921],[0,"",12708669,3755900,12708663,3755893,12708634,3755889],[0,"",12708669,3755682,12708636,3755678],[0,"",12708681,3753222,12708671,3753242,12708641,3753283],[0,"",12708911,3753047,12708805,3753028,12708717,3753072,12708701,3753083,12708688,3753156,12708641,3753201],[0,"",12709085,3754915,12708643,3754517,12708643,3754508],[0,"",12708759,3754537,12708704,3754572,12708646,3754614],[0,"",12708647,3755928,12708653,3755940,12708652,3755946],[0,"",12708649,3753112,12708798,3753231,12708838,3753237,12709172,3753252],[0,"",12708650,3754119,12708678,3754185],[0,"",12708662,3753731,12708643,3753975,12708828,3754416,12708834,3754489],[0,"",12708662,3756108,12708738,3756119],[0,"",12708669,3755872,12708686,3755760],[0,"",12708671,3756242,12708715,3755987,12708703,3755975],[0,"",12708672,3754043,12708933,3754007,12708932,3754000,12708956,3753995],[0,"",12708972,3755164,12708960,3755144,12708764,3754932,12708673,3754853],[0,"",12708674,3756041,12708820,3756057],[0,"",12708718,3754897,12708755,3754835,12708764,3754803,12708763,3754789,12708674,3754712],[0,"",12708674,3755989,12708757,3755514,12708707,3755433],[0,"",12708687,3753822,12708698,3753786,12708707,3753788,12708722,3753746],[0,"",12708688,3753156,12708706,3753174,12708738,3753196,12708747,3753213,12708743,3753225,12708723,3753245],[0,"",12708689,3753058,12708717,3753072,12708811,3753142,12708903,3753131],[0,"",12708807,3754580,12708692,3754658],[0,"",12708693,3755894,12708718,3755880,12708777,3755862],[0,"",12708743,3755593,12708717,3755589,12708725,3755531,12708708,3755529,12708695,3755534],[0,"",12708724,3754094,12708697,3754039],[0,"",12708779,3755851,12708715,3755859,12708699,3755857],[0,"",12708704,3754831,12708760,3754874],[0,"",12708705,3755821,12708783,3755826],[0,"",12708709,3756500,12708734,3756355],[0,"",12708707,3754504,12708712,3754520,12708738,3754551],[0,"",12708709,3756267,12708835,3756283],[0,"",12708714,3755119,12708735,3755075],[0,"",12708715,3756235,12708841,3756250],[0,"",12708736,3753772,12708717,3753768],[0,"",12708776,3756361,12708754,3756500],[0,"",12708831,3753909,12708719,3753901],[0,"",12708719,3753830,12708742,3753751],[0,"",12708756,3754422,12708721,3754333],[0,"",12708757,3755256,12708724,3755204],[0,"",12708727,3751850,12708821,3751869,12708833,3751865,12708843,3751848,12708859,3751791,12708845,3751788],[0,"",12708728,3756172,12708796,3756180],[0,"",12709193,3754929,12709141,3754878,12708730,3754511,12708728,3754503],[0,"",12708730,3754813,12708839,3754912,12709022,3755063],[0,"",12708733,3756143,12708802,3756150],[0,"",12708836,3754309,12708802,3754194,12708736,3754199],[0,"",12708761,3753265,12708737,3753318],[0,"",12708739,3756113,12708866,3756128,12708981,3756083],[0,"",12708741,3755839,12708781,3755840],[0,"",12708743,3753429,12708785,3753334],[0,"",12708777,3754076,12708755,3754031,12708744,3753981],[0,"",12708744,3756083,12708873,3756096],[0,"",12708760,3751821,12708744,3751819],[0,"",12708747,3755803,12708752,3755766],[0,"",12708747,3751809,12708778,3751813],[0,"",12708751,3753982,12708761,3753906],[0,"",12708751,3751854,12708753,3751844],[0,"",12708767,3751798,12708751,3751795],[0,"",12708753,3754239,12708902,3754216],[0,"",12708756,3753465,12708771,3753435,12708780,3753407],[0,"",12708757,3755256,12708822,3755360],[0,"",12708760,3754874,12708787,3754879,12708798,3754873],[0,"",12708760,3754874,12708774,3754903,12708764,3754932],[0,"",12708761,3756359,12708772,3756304],[0,"",12708761,3755961,12708837,3755966,12708910,3755963,12709139,3755940,12709200,3755930],[0,"",12708906,3753077,12708848,3753073,12708811,3753142,12708798,3753231,12708763,3753326],[0,"",12709200,3755866,12709164,3755863,12709005,3755897,12708961,3755894,12708877,3755882,12708853,3755885,12708828,3755891,12708789,3755915,12708764,3755941],[0,"",12708765,3754542,12708788,3754527,12708921,3754520],[0,"",12708771,3751835,12708768,3751846],[0,"",12708770,3753503,12708946,3753544],[0,"",12708772,3756304,12708828,3756311],[0,"",12708772,3756304,12708820,3756057],[0,"",12708778,3751813,12708781,3751801,12708811,3751807,12708804,3751829,12708775,3751823,12708778,3751813],[0,"",12708781,3751859,12708783,3751849],[0,"",12708784,3754953,12708973,3754815,12709170,3754678],[0,"",12708788,3751778,12708784,3751789],[0,"",12708808,3754065,12708784,3753984],[0,"",12708786,3756053,12708812,3755918,12708803,3755907],[0,"",12708790,3751826,12708787,3751838],[0,"",12708787,3754879,12708830,3754919],[0,"",12708788,3751778,12708845,3751788,12708825,3751857,12708738,3751841,12708758,3751772,12708788,3751778],[0,"",12708796,3756500,12708822,3756340,12708898,3755963],[0,"",12708798,3754194,12708794,3754167],[0,"",12708795,3751804,12708778,3751813,12708790,3751826,12708807,3751818,12708795,3751804],[0,"",12708795,3751804,12708799,3751792],[0,"",12708799,3751840,12708796,3751852],[0,"",12708800,3755726,12708879,3755733,12708925,3755776],[0,"",12708803,3751865,12708811,3751854],[0,"",12708804,3754662,12708858,3754625],[0,"",12708805,3753178,12708895,3753186],[0,"",12708805,3754363,12708934,3754356],[0,"",12708807,3751818,12708821,3751820],[0,"",12708816,3751783,12708813,3751794],[0,"",12708816,3754587,12708833,3754575,12708923,3754570,12708919,3754491],[0,"",12708831,3751834,12708817,3751832],[0,"",12708819,3753854,12708945,3754406,12708951,3754483],[0,"",12708878,3756066,12708819,3756060],[0,"",12708820,3756057,12708853,3755885],[0,"",12708838,3751811,12708824,3751809],[0,"",12708843,3751848,12708828,3751846],[0,"",12708959,3755190,12708924,3755186,12708907,3755175,12708701,3755115,12708658,3755120,12708643,3755116,12708631,3755141,12708829,3755216],[0,"",12708839,3756369,12708836,3756500],[0,"",12708835,3755843,12708864,3755858,12708898,3755866,12708959,3755878,12709005,3755881,12709041,3755877,12709075,3755860,12709160,3755839],[0,"",12708866,3751829,12708835,3751823],[0,"",12708839,3753182,12708838,3753237],[0,"",12708889,3754037,12708867,3753945,12708839,3753949],[0,"",12708841,3755493,12708984,3755507,12709128,3755632,12709200,3755698],[0,"",12708846,3754573,12708841,3754524],[0,"",12708846,3755239,12708862,3755229,12708922,3755228,12708938,3755232],[0,"",12708856,3756171,12708931,3756180,12708934,3756171],[0,"",12708861,3754523,12708859,3754494],[0,"",12708859,3751791,12708862,3751784],[0,"",12708902,3752992,12708914,3753026,12708906,3753077,12708892,3753240,12708883,3753304,12708861,3753357],[0,"",12708904,3754965,12708925,3754948,12708865,3754894],[0,"",12708880,3756336,12708873,3756383,12708866,3756389,12708865,3756411],[0,"",12708913,3755855,12708870,3755816],[0,"",12709152,3755997,12709056,3756027,12708873,3756092],[0,"",12708874,3756248,12708892,3756248,12708897,3756217],[0,"",12708877,3755882,12708954,3755823,12709190,3755657],[0,"",12708880,3755335,12709042,3755390,12709200,3755534],[0,"",12709200,3755633,12709190,3755657],[0,"",12708882,3756050,12708964,3756026,12708968,3756017,12709059,3755983,12709063,3755991,12709126,3755967],[0,"",12708883,3755059,12709038,3754947,12709141,3754878,12709200,3754855],[0,"",12708886,3756022,12709016,3755977,12709004,3755865],[0,"",12708890,3756198,12708900,3756149,12708996,3756114],[0,"",12708890,3754954,12708913,3754937],[0,"",12708936,3755837,12708894,3755799],[0,"",12708894,3756403,12708901,3756327,12708906,3756319],[0,"",12708901,3756084,12708950,3756166,12709015,3756141,12708996,3756114],[0,"",12708910,3755963,12708903,3755926],[0,"",12708912,3754409,12708905,3754357],[0,"",12709004,3755865,12708912,3755787],[0,"",12708914,3753026,12708981,3753026,12709046,3753031],[0,"",12708916,3753645,12709029,3753656,12709104,3753595,12709200,3753556],[0,"",12709053,3752991,12709048,3753005,12709023,3753247,12709019,3753342,12709012,3753390,12709003,3753400,12708983,3753447,12708963,3753506,12708936,3753565,12708930,3753585,12708916,3753645,12708935,3753740,12708917,3753785],[0,"",12708932,3754348,12709034,3754333],[0,"",12708936,3753565,12709084,3753610],[0,"",12708985,3755802,12708942,3755764],[0,"",12708980,3755774,12708957,3755754],[0,"",12708968,3756017,12708958,3755998],[0,"",12708961,3755238,12709092,3755279,12709200,3755374],[0,"",12708979,3754401,12708962,3754344],[0,"",12708962,3755645,12708984,3755507,12709042,3755390,12709153,3755149,12709200,3755130],[0,"",12708963,3753506,12709065,3753536],[0,"",12708983,3756055,12708964,3756026],[0,"",12708996,3756114,12708967,3756061],[0,"",12708983,3754340,12708970,3754290],[0,"",12709022,3755775,12708979,3755738],[0,"",12708984,3755507,12709142,3755397],[0,"",12708986,3753580,12709014,3753521],[0,"",12708996,3756114,12709036,3756099,12709051,3756102,12709041,3756142],[0,"",12709000,3754186,12709109,3754167],[0,"",12709045,3755758,12709002,3755722],[0,"",12709004,3755865,12709118,3755785],[0,"",12709011,3754336,12709007,3754319],[0,"",12709038,3754352,12709007,3754356],[0,"",12709019,3753342,12709162,3753387],[0,"",12709139,3755179,12709020,3755143],[0,"",12709021,3753591,12709051,3753532],[0,"",12709029,3753656,12709025,3753674,12709118,3753726,12709161,3753785],[0,"",12709029,3755546,12709200,3755423],[0,"",12709043,3754371,12709097,3754362,12709080,3754294,12709054,3754299,12709068,3754367],[0,"",12709056,3756027,12709094,3756097,12709068,3756175,12709078,3756182],[0,"",12709142,3755397,12709068,3755333],[0,"",12709142,3754642,12709139,3754630,12709147,3754591,12709142,3754559,12709071,3754474],[0,"",12709161,3753572,12709129,3753522,12709099,3753527,12709073,3753519],[0,"",12709074,3755883,12709106,3755943,12709152,3755997],[0,"",12709081,3754173,12709094,3754228],[0,"",12709093,3755087,12709124,3755055,12709200,3755036],[0,"",12709094,3755854,12709085,3755843,12709140,3755805],[0,"",12709095,3755019,12709200,3755149],[0,"",12709099,3753527,12709135,3753582],[0,"",12709111,3754650,12709102,3754633],[0,"",12709106,3753430,12709065,3753536,12709104,3753595],[0,"",12709200,3751725,12709104,3751703],[0,"",12709167,3754438,12709119,3754269,12709119,3754206,12709111,3754171,12709098,3754146,12709059,3753997,12709080,3753919,12709109,3753840],[0,"",12709118,3753726,12709181,3753661,12709150,3753638,12709166,3753610,12709172,3753585,12709168,3753569],[0,"",12709200,3755775,12709121,3755705],[0,"",12709123,3755214,12709200,3755284],[0,"",12709142,3754642,12709184,3754694,12709200,3754726],[0,"",12709142,3755397,12709189,3755364],[0,"",12709143,3755323,12709200,3755283],[0,"",12709148,3755022,12709200,3755009],[0,"",12709184,3755989,12709151,3755938],[0,"",12709152,3755997,12709184,3755989,12709200,3755981],[0,"",12709158,3753861,12709200,3753816],[0,"",12709163,3755995,12709185,3756028],[0,"",12709170,3753269,12709200,3753280],[0,"",12709177,3755264,12709200,3755215],[0,"",12709197,3753885,12709147,3753939,12709146,3753960,12709178,3754099,12709179,3754130],[0,"",12709200,3754485,12709188,3754491],[0,"",12709190,3755657,12709200,3755661],[0,"",12709200,3754956,12709195,3754950],[0,"",12709196,3755982,12709183,3755961,12709200,3755954],[0,"",12709200,3754152,12709199,3754149],[0,"",12709200,3755793,12709158,3755821,12709200,3755818],[0,"",12709200,3755506,12708879,3755733,12708919,3755501,12709100,3755113,12709200,3755081],[0,"",12702484,3756085,12702485,3756093,12702481,3756097,12702472,3756097,12702467,3756092,12702472,3756083,12702484,3756085],[0,"",12703730,3756389,12703732,3756394,12703729,3756397,12703720,3756394,12703723,3756389,12703730,3756389],[0,"",12706021,3752109,12706023,3752117,12706016,3752122,12706006,3752121,12706002,3752116,12706004,3752110,12706009,3752106,12706021,3752109],[0,"",12707182,3753881,12707169,3753878,12707161,3753870,12707161,3753859,12707174,3753849,12707187,3753849,12707197,3753854,12707201,3753862,12707194,3753877,12707182,3753881],[0,"",12707234,3754046,12707202,3753979,12707202,3753973,12707208,3753969,12707221,3753971,12707241,3754016,12707258,3754045,12707284,3754109,12707283,3754121,12707266,3754144,12707267,3754125,12707234,3754046],[0,"",12708814,3751843,12708828,3751797,12708770,3751786,12708757,3751832,12708814,3751843],[1,"",12702379,3756488,12702386,3756500],[1,"",12702427,3753126,12702483,3753051,12702551,3752972,12702636,3752893,12702782,3752773,12702754,3752804,12702578,3752956],[1,"",12702439,3754515,12702442,3754496],[1,"",12702442,3754496,12702429,3754494,12702422,3754479,12702403,3754458,12702299,3754373,12702291,3754354,12702345,3754387,12702442,3754457],[1,"",12702485,3754495,12702461,3754490,12702442,3754496],[1,"",12702485,3754495,12702468,3754493,12702454,3754499,12702456,3754523],[1,"",12702459,3754467,12702465,3754466,12702525,3754488,12702586,3754503,12702645,3754523],[1,"",12702465,3753142,12702504,3753081,12702559,3753008,12702653,3752920,12702786,3752808,12702788,3752802,12702656,3752915,12702622,3752939],[1,"",12702505,3755279,12702502,3755266,12702495,3755258,12702481,3755252],[1,"",12702642,3754531,12702597,3754527,12702485,3754495],[1,"",12702493,3755247,12702530,3755196],[1,"",12702535,3755182,12702557,3755199,12702568,3755201,12702583,3755198],[1,"",12702807,3752019,12702789,3751999,12702769,3751961],[1,"",12702828,3752829,12702786,3752808],[1,"",12702839,3752792,12702827,3752781,12702807,3752781],[1,"",12702886,3752001,12702842,3751998,12702829,3752001,12702817,3752014],[1,"",12702885,3752747,12702849,3752749,12702830,3752755],[1,"",12702862,3752641,12702851,3752648,12702843,3752646,12702838,3752640],[1,"",12702840,3752659,12702852,3752653,12702864,3752658],[1,"",12702919,3754915,12702892,3754917,12702870,3754926],[1,"",12702945,3756432,12702950,3756440],[1,"",12703006,3756448,12703001,3756439,12702989,3756431,12702969,3756433],[1,"",12703358,3752194,12703354,3752167,12703330,3752141],[1,"",12703333,3752129,12703375,3752123,12703399,3752098],[1,"",12703447,3752178,12703406,3752179,12703376,3752195],[1,"",12703389,3755418,12703408,3755425,12703425,3755424,12703441,3755418,12703453,3755409],[1,"",12703543,3756118,12703438,3756032,12703399,3755987,12703391,3755969],[1,"",12703433,3755511,12703418,3755484,12703399,3755429],[1,"",12703401,3755969,12703417,3755978,12703447,3756012,12703543,3756098,12703543,3756118],[1,"",12703415,3752109,12703413,3752130,12703417,3752142,12703453,3752167],[1,"",12703802,3754917,12703776,3754901,12703722,3754852,12703625,3754756,12703537,3754631,12703470,3754571],[1,"",12703515,3756072,12703517,3756077,12703513,3756082,12703500,3756085],[1,"",12703507,3756143,12703517,3756115,12703510,3756094],[1,"",12703552,3756163,12703544,3756154,12703519,3756148],[1,"",12703525,3756082,12703556,3756083,12703566,3756078],[1,"",12703529,3754415,12703570,3754400,12703586,3754390,12703596,3754370,12703595,3754355,12703600,3754339],[1,"",12703543,3756118,12703561,3756135,12703568,3756148],[1,"",12703613,3756382,12703591,3756253,12703552,3756163,12703545,3756144,12703543,3756118],[1,"",12703549,3756156,12703550,3756150,12703556,3756148,12703569,3756150],[1,"",12703626,3754480,12703603,3754431,12703586,3754425,12703560,3754425],[1,"",12703563,3754411,12703572,3754414,12703582,3754411,12703584,3754417],[1,"",12703568,3756148,12703613,3756248,12703621,3756280],[1,"",12703597,3756121,12703575,3756133,12703568,3756148],[1,"",12703610,3754689,12703632,3754691,12703642,3754687,12703649,3754681,12703655,3754660],[1,"",12703612,3754337,12703626,3754365,12703636,3754374,12703650,3754375,12703676,3754372],[1,"",12703680,3754378,12703654,3754392,12703648,3754399,12703645,3754410,12703648,3754438,12703641,3754462],[1,"",12703665,3754611,12703671,3754624,12703700,3754760,12703732,3754829],[1,"",12703711,3755939,12703706,3755930],[1,"",12703714,3755922,12703723,3755928],[1,"",12703797,3756093,12703755,3756122,12703793,3756123,12703784,3756174,12703784,3756264,12703777,3756268,12703765,3756268,12703758,3756261,12703759,3756204,12703774,3756142,12703763,3756129,12703792,3756129],[1,"",12703807,3754857,12703797,3754864,12703791,3754878,12703794,3754890,12703808,3754909],[1,"",12703879,3755859,12703865,3755847,12703844,3755849],[1,"",12704077,3755497,12703994,3755495,12703987,3755491,12703974,3755481,12703953,3755434],[1,"",12704005,3755780,12704055,3755752,12704076,3755714,12704085,3755734,12704096,3755748,12704108,3755756,12704123,3755757],[1,"",12704154,3755762,12704112,3755778,12704097,3755790,12704090,3755831,12704080,3755852,12704047,3755794,12704039,3755790,12704011,3755789],[1,"",12704017,3755778,12704031,3755778,12704030,3755786],[1,"",12704215,3754234,12704348,3754545,12704481,3754512,12704493,3754512],[1,"",12704221,3755369,12704226,3755376,12704242,3755380,12704346,3755384,12704366,3755373],[1,"",12704569,3755197,12704529,3755196,12704335,3755178,12704274,3755164,12704241,3755152,12704235,3755146],[1,"",12704368,3754192,12704399,3754174,12704408,3754154,12704408,3754143],[1,"",12704424,3754216,12704405,3754201,12704369,3754201],[1,"",12704374,3753974,12704371,3753968,12704362,3753862,12704348,3753818,12704352,3753810,12704365,3753807,12704377,3753809,12704380,3753812,12704381,3753863,12704388,3753939,12704386,3753959,12704393,3753979,12704402,3753988,12704414,3753991,12704434,3753989],[1,"",12704463,3753980,12704414,3754009,12704404,3754020,12704389,3754049],[1,"",12704499,3755151,12704422,3755162,12704410,3755171],[1,"",12704413,3755101,12704423,3755120,12704433,3755126,12704452,3755135,12704481,3755140],[1,"",12704574,3754779,12704536,3754799,12704500,3754828,12704479,3754852,12704437,3754929],[1,"",12704470,3755178,12704461,3755175,12704456,3755162,12704447,3755158],[1,"",12704729,3755159,12704728,3755168],[1,"",12704840,3756375,12704827,3756385,12704817,3756386],[1,"",12704851,3756326,12704860,3756324,12704862,3756330],[1,"",12704926,3756171,12704919,3756154,12704899,3756133,12704930,3756127,12704957,3756113],[1,"",12705309,3752482,12705370,3752469,12705412,3752448,12705448,3752420,12705484,3752373],[1,"",12705467,3752579,12705436,3752542,12705424,3752533,12705352,3752501],[1,"",12705430,3752499,12705450,3752502],[1,"",12705464,3754508,12705456,3754503,12705458,3754496],[1,"",12705473,3752451,12705461,3752538],[1,"",12705613,3755215,12705598,3755227,12705592,3755246,12705567,3755237,12705552,3755237],[1,"",12705609,3754943,12705614,3754951],[1,"",12705701,3756482,12705687,3756435,12705678,3756423,12705663,3756417,12705641,3756419],[1,"",12705687,3756435,12705694,3756433],[1,"",12705695,3756378,12705686,3756401,12705704,3756461,12705714,3756476],[1,"",12705706,3756464,12705729,3756474],[1,"",12705707,3754414,12705716,3754418],[1,"",12705784,3751905,12705754,3751917,12705739,3751938,12705734,3751936,12705735,3751908],[1,"",12705841,3756348,12705825,3756346,12705802,3756337,12705753,3756335],[1,"",12705770,3756247,12705789,3756258,12705826,3756263],[1,"",12705829,3754872,12705831,3754880],[1,"",12706072,3753668,12706005,3753548,12705981,3753499,12705976,3753480],[1,"",12705987,3753476,12706014,3753513,12706082,3753636,12706089,3753638],[1,"",12706001,3754841,12705997,3754825,12706003,3754817,12706011,3754839],[1,"",12706017,3754328,12706025,3754334,12706020,3754339],[1,"",12706243,3753955,12706230,3753947,12706219,3753929,12706072,3753668],[1,"",12706072,3753668,12706061,3753662,12705999,3753555,12705959,3753472,12705961,3753463,12705980,3753456,12705988,3753459,12706080,3753616,12706089,3753638],[1,"",12706089,3753638,12706130,3753716,12706137,3753735,12706234,3753909,12706254,3753951],[1,"",12706382,3756151,12706429,3756103,12706447,3756098],[1,"",12706536,3756147,12706496,3756208,12706395,3756167],[1,"",12706429,3756103,12706437,3756092],[1,"",12706444,3756091,12706535,3756129],[1,"",12706508,3754401,12706497,3754405],[1,"",12706613,3755540,12706558,3755508],[1,"",12706711,3753249,12706655,3753123],[1,"",12706663,3753121,12706714,3753233,12706724,3753245],[1,"",12706693,3753206,12706701,3753204],[1,"",12706867,3755058,12706866,3755044,12706861,3755034,12706870,3755036],[1,"",12706929,3756073,12706950,3756049,12706950,3756029,12706959,3756008],[1,"",12706959,3756008,12706957,3756029,12706960,3756041,12706986,3756065],[1,"",12706959,3756008,12707002,3755978],[1,"",12707054,3756073,12707046,3756084,12707027,3756089,12707019,3756098,12707015,3756108,12707016,3756125,12706993,3756096,12706961,3756085],[1,"",12707015,3753901,12707007,3753868,12707029,3753897],[1,"",12707126,3756147,12707111,3756137,12707093,3756130],[1,"",12707100,3755444,12707101,3755457,12707106,3755465,12707098,3755465],[1,"",12707154,3754198,12707165,3754195],[1,"",12707345,3755917,12707287,3755811,12707284,3755798],[1,"",12707303,3754489,12707291,3754493],[1,"",12707295,3755785,12707306,3755797,12707350,3755867,12707372,3755910],[1,"",12707311,3755960,12707324,3755946,12707342,3755935,12707345,3755917],[1,"",12707372,3755910,12707369,3755918,12707355,3755923,12707345,3755917],[1,"",12707358,3755883,12707370,3755893,12707411,3755905,12707445,3755904],[1,"",12707372,3755910,12707381,3755929,12707368,3755954],[1,"",12707374,3754735,12707434,3754719],[1,"",12707453,3756097,12707446,3756093,12707377,3755977],[1,"",12707377,3755977,12707376,3755951,12707394,3755924],[1,"",12707377,3755977,12707379,3755969,12707396,3755962,12707404,3755969,12707467,3756085,12707468,3756092],[1,"",12707439,3755927,12707406,3755951,12707404,3755969],[1,"",12707462,3754719,12707447,3754736,12707449,3754764],[1,"",12707622,3754635,12707626,3754641],[1,"",12707714,3753803,12707712,3753816],[1,"",12707748,3751700,12707763,3751755],[1,"",12707915,3755647,12707946,3755709],[1,"",12708007,3754536,12708007,3754541],[1,"",12708284,3753675,12708310,3753678,12708330,3753691,12708343,3753710,12708357,3753711],[1,"",12708312,3753656,12708320,3753669],[1,"",12708402,3753671,12708380,3753682,12708358,3753705],[1,"",12708374,3753634,12708361,3753631],[1,"",12708398,3753666,12708401,3753659],[1,"",12708832,3753348,12708680,3753726],[1,"",12708876,3755339,12708863,3755393,12708856,3755408,12708852,3755389,12708846,3755383,12708830,3755380,12708816,3755382],[1,"",12709079,3753809,12709076,3753803,12709079,3753799],[1,"",12709083,3753809,12709076,3753821,12709079,3753827,12709093,3753836],[1,"",12702538,3754808,12702557,3754792,12702567,3754773,12702585,3754788,12702614,3754802,12702592,3754820,12702585,3754836,12702538,3754808],[1,"",12703514,3755204,12703525,3755211,12703524,3755222,12703516,3755227,12703501,3755225,12703496,3755218,12703497,3755210,12703504,3755204,12703514,3755204],[1,"",12704154,3755390,12704144,3755389,12704138,3755383,12704136,3755376,12704143,3755368,12704156,3755367,12704166,3755375,12704163,3755386,12704154,3755390],[1,"",12705699,3756485,12705703,3756479,12705714,3756476,12705725,3756479,12705730,3756488,12705725,3756497,12705714,3756500,12705703,3756497,12705699,3756485],[1,"가람길",12704472,3755155,12704462,3755167,12704470,3755178,12704569,3755197,12704635,3755201,12704773,3755202,12705049,3755182,12705142,3755163,12705366,3755103,12705482,3755240,12705495,3755249,12705507,3755251,12705664,3755199,12706017,3755107,12706085,3755105,12706129,3755109,12706209,3755128,12706266,3755152,12706319,3755190,12706344,3755214,12706375,3755248,12706613,3755540,12706829,3755812,12707042,3756016],[1,"가람길",12707042,3756016,12707059,3756027],[1,"가람길",12707053,3756032,12707042,3756016],[1,"",12702340,3751782,12702250,3752345,12702238,3752399],[1,"강변역로",12708917,3753785,12708962,3753795,12709012,3753800,12709094,3753798,12709183,3753779,12709200,3753772],[1,"강변역로",12709200,3753784,12709128,3753804,12709054,3753811,12709032,3753821],[1,"고산자로",12703512,3755228,12703511,3755263,12703494,3755317,12703475,3755371,12703458,3755393,12703449,3755366,12703462,3755310,12703485,3755241,12703506,3755227],[1,"고산자로",12703516,3755204,12703530,3755154],[1,"고산자로",12703542,3755130,12703550,3755136,12703550,3755148,12703538,3755155,12703524,3755151,12703520,3755143,12703522,3755134,12703531,3755129,12703542,3755130],[1,"고산자로10길",12703399,3755853,12703520,3755884,12703582,3755867,12703618,3755876,12703661,3755891,12703695,3755908,12703703,3755919,12703706,3755930],[1,"광나루로",12709200,3754432,12709071,3754474,12708957,3754489,12707962,3754544,12707732,3754594,12707626,3754641,12707521,3754695,12707425,3754730,12707215,3754784,12707049,3754809,12706812,3754835,12706757,3754837,12706404,3754817,12706251,3754814,12706143,3754821,12705983,3754844,12705831,3754880,12705669,3754928,12705346,3755060,12705202,3755095,12704838,3755166,12704738,3755169,12704490,3755150,12704432,3755153,12704386,3755162,12704302,3755160,12704235,3755146,12704061,3755087,12703972,3755042,12703901,3754997,12703802,3754917,12703723,3754830,12703657,3754746,12703629,3754720,12703556,3754639,12703496,3754587,12703359,3754505,12703327,3754507],[1,"광나루로",12703413,3754477,12703382,3754492,12703378,3754498,12703381,3754506,12703393,3754516,12703493,3754578,12703552,3754624,12703610,3754689,12703661,3754736,12703753,3754855,12703778,3754881,12703840,3754937,12703906,3754990,12703976,3755035,12704066,3755081,12704201,3755129,12704275,3755148,12704327,3755154,12704378,3755153,12704444,3755142,12704481,3755140,12704729,3755159,12704789,3755162,12704834,3755160,12705213,3755082,12705341,3755051,12705650,3754925,12705829,3754872,12706009,3754830,12706146,3754814,12706289,3754805,12706522,3754812,12706717,3754826,12706776,3754827,12707047,3754801,12707177,3754781,12707218,3754775,12707374,3754735],[1,"광나루로",12707434,3754719,12707509,3754693,12707622,3754635,12707726,3754588,12707958,3754538,12708510,3754503,12708563,3754504,12708951,3754483,12709067,3754469,12709167,3754438,12709200,3754426],[1,"광나루로11길",12706550,3754824,12706551,3754813],[1,"광나루로43길",12709071,3754474,12709067,3754469],[1,"구의강변로",12709187,3753094,12709167,3753300,12709162,3753387,12709182,3753491,12709200,3753529],[1,"구의강변로1길",12709187,3753094,12709106,3753028,12709053,3752991,12708996,3752968,12708759,3753025,12708730,3753034,12708689,3753058],[1,"구의로",12708917,3753785,12708913,3753795,12708928,3753881,12709067,3754469],[1,"군자로",12707047,3754801,12707072,3754884,12707102,3755005,12707120,3755101,12707125,3755178,12707132,3755208,12707147,3755233,12707180,3755263,12707225,3755288,12707545,3755450,12707665,3755516,12707710,3755554,12707745,3755589,12707868,3755740],[1,"금호로",12702200,3755340,12702270,3755327,12702353,3755302,12702517,3755236,12702521,3755227,12702558,3755104,12702570,3755071,12702595,3755024,12702613,3754959,12702578,3754804,12702567,3754773,12702521,3754666,12702507,3754647,12702458,3754541],[1,"금호로",12702458,3754541,12702449,3754537,12702429,3754494],[1,"금호로",12702442,3754457,12702439,3754480,12702442,3754496],[1,"금호로",12702442,3754496,12702460,3754534,12702458,3754541],[1,"금호로",12702442,3754496,12702445,3754480,12702459,3754467],[1,"금호로1길",12702442,3754496,12702432,3754500],[1,"긴고랑로",12708764,3755941,12708562,3756051,12708478,3756090,12708348,3756166,12708232,3756230,12707779,3756385,12707640,3756424],[1,"난계로",12702517,3755236,12702498,3755309,12702479,3755335,12702465,3755362,12702459,3755390,12702482,3755553,12702478,3755706,12702473,3755731,12702460,3755757,12702382,3755845,12702374,3755887,12702384,3756002,12702380,3756070,12702391,3756106,12702418,3756154,12702426,3756182,12702427,3756201,12702405,3756300,12702410,3756325,12702425,3756359,12702432,3756397,12702426,3756418,12702413,3756438,12702370,3756500],[1,"능동로",12708380,3756500,12707961,3755736,12707946,3755709,12707930,3755693,12707865,3755581,12707749,3755364,12707661,3755179,12707601,3755037,12707460,3754798,12707400,3754720,12707387,3754696,12707087,3754051,12707015,3753901,12706994,3753867,12706711,3753249],[1,"능동로",12706724,3753245,12706958,3753744,12707019,3753865,12707029,3753897,12707159,3754184,12707400,3754693,12707413,3754717,12707449,3754764,12707611,3755035,12707671,3755179,12707745,3755330,12707915,3755647],[1,"능동로24길",12707669,3755196,12707679,3755194],[1,"능동로32길",12707858,3755545,12707848,3755549],[1,"능동로36길",12707906,3755650,12707915,3755647],[1,"도산대로",12702200,3751704,12702797,3751956,12703398,3752150,12703916,3752313,12704746,3752416,12704881,3752425,12705430,3752499],[1,"도산대로",12705450,3752512,12705001,3752462,12704869,3752441,12704766,3752431,12703917,3752325,12702818,3751979,12702200,3751723],[1,"독서당로",12702200,3754823,12702511,3754811,12702663,3754800,12702690,3754802,12702735,3754814,12702923,3754918,12703129,3755022,12703162,3755047,12703197,3755086,12703233,3755157,12703292,3755287,12703389,3755418,12703438,3755458],[1,"뚝섬로",12703851,3754331,12703640,3754392,12703538,3754433,12703040,3754607,12702975,3754622,12702910,3754621,12702862,3754610,12702696,3754546,12702523,3754501,12702459,3754477,12702430,3754463,12702372,3754426,12702306,3754370,12702291,3754354,12702200,3754287],[1,"뚝섬로",12702312,3754366,12702367,3754413,12702403,3754438,12702454,3754467,12702503,3754488,12702696,3754538,12702863,3754600,12702900,3754609,12702956,3754612,12703002,3754606,12703053,3754591,12703252,3754522,12703523,3754419,12703536,3754419,12703688,3754368,12703846,3754323],[1,"뚝섬로",12704121,3754245,12704355,3754195,12704425,3754185],[1,"뚝섬로",12704425,3754185,12704369,3754201,12704125,3754253],[1,"뚝섬로",12709200,3753446,12709172,3753448,12709003,3753400,12708737,3753318,12708557,3753253,12708432,3753197,12708314,3753154,12708250,3753146,12708145,3753151,12708032,3753180,12707568,3753320,12706799,3753542,12706381,3753649,12705168,3753972,12704891,3754040,12704615,3754123,12704425,3754185],[1,"뚝섬로",12705364,3753920,12705498,3753965],[1,"마조로",12704076,3755767,12704080,3755852,12704172,3756226,12704173,3756500],[1,"면목로",12707502,3755429,12707617,3755666,12708077,3756500],[1,"무지개터널",12703846,3754323,12704121,3754245],[1,"무지개터널",12704125,3754253,12703851,3754331],[1,"무학로",12703007,3756500,12703005,3756417,12703000,3756410],[1,"봉은사로113길",12706527,3751811,12706593,3751700],[1,"사근동길",12704119,3756010,12704176,3756015,12704446,3756123,12704476,3756121,12704555,3756090,12704725,3756088,12704859,3756124,12704942,3756141],[1,"살곶이길",12704752,3756500,12704893,3756246,12704914,3756206,12704931,3756155,12704942,3756141],[1,"살곶이길",12704107,3755430,12704084,3755461,12704077,3755485,12704083,3755633,12704076,3755714,12704076,3755767],[1,"살곶이길",12704107,3755430,12704135,3755397,12704138,3755383],[1,"살곶이길",12704154,3755390,12704107,3755430],[1,"살곶이길",12704156,3755367,12704175,3755371,12704341,3755356,12704376,3755358,12704493,3755382,12704513,3755390],[1,"살곶이길",12704513,3755390,12704404,3755372,12704318,3755371,12704191,3755378,12704163,3755386],[1,"살곶이길",12705061,3755903,12705092,3755821,12705113,3755736,12705109,3755707,12705098,3755676,12705072,3755629,12705051,3755610,12704932,3755530,12704848,3755474,12704829,3755465,12704513,3755390],[1,"살곶이길",12704513,3755390,12704523,3755388,12704659,3755417,12704832,3755460,12704853,3755469,12704937,3755525,12705056,3755606,12705078,3755626,12705105,3755674,12705116,3755706,12705119,3755736,12705117,3755757,12705096,3755823,12705070,3755890,12705061,3755903],[1,"살곶이길",12704942,3756141,12704941,3756158,12704921,3756208,12704828,3756401,12704765,3756500],[1,"살곶이길",12704942,3756141,12705009,3756013,12705061,3755903],[1,"삼성로",12704734,3752414,12705116,3751700],[1,"삼성로",12705128,3751700,12704740,3752427],[1,"서울숲길",12703753,3754855,12703767,3754862,12703807,3754857,12704020,3754793,12704384,3754810],[1,"선릉로",12704136,3751700,12703925,3752272,12703916,3752313,12703917,3752343,12704165,3753059],[1,"선릉로190길",12704165,3753059,12704549,3752934,12705324,3752750,12705359,3752745],[1,"성덕정길",12706046,3753636,12705813,3753656,12705676,3753675,12705534,3753719,12705481,3753743,12705380,3753766,12705270,3753786,12705158,3753802,12705054,3753799,12704592,3753938,12704377,3754008],[1,"성수이로",12705342,3753540,12705710,3754420],[1,"성수이로",12705713,3754433,12705829,3754872],[1,"성수일로",12704808,3754064,12704842,3754132,12704958,3754414,12705028,3754612,12705216,3755092],[1,"아차산로",12706827,3754080,12706335,3754246,12705037,3754635,12704662,3754754,12704440,3754820],[1,"아차산로",12704442,3754809,12704995,3754635,12706326,3754234,12706821,3754068],[1,"아차산로",12706821,3754068,12706830,3754072],[1,"아차산로",12706821,3754068,12707038,3753994],[1,"아차산로",12706830,3754072,12706827,3754080],[1,"아차산로",12707043,3754006,12706827,3754080],[1,"아차산로",12707031,3754003,12706830,3754072],[1,"아차산로",12707043,3754006,12707031,3754003],[1,"아차산로",12707031,3754003,12707038,3753994],[1,"아차산로",12707038,3753994,12707338,3753897,12708290,3753660,12708335,3753654,12708367,3753655,12708424,3753663,12708504,3753682],[1,"아차산로",12708327,3753668,12708276,3753676,12708125,3753711,12707326,3753916,12707043,3754006],[1,"아차산로",12708420,3753670,12708352,3753662,12708336,3753662,12708327,3753668],[1,"아차산로",12708420,3753670,12708327,3753668],[1,"아차산로",12708501,3753690,12708420,3753670],[1,"아차산로",12708520,3753691,12708501,3753690],[1,"아차산로",12708769,3753758,12708501,3753690],[1,"아차산로",12708504,3753682,12708770,3753749],[1,"아차산로",12708504,3753682,12708520,3753691],[1,"아차산로",12708730,3753743,12708520,3753691],[1,"아차산로",12708730,3753743,12708770,3753749],[1,"아차산로",12708769,3753758,12708730,3753743],[1,"아차산로",12709032,3753821,12708769,3753758],[1,"아차산로",12708770,3753749,12708917,3753785],[1,"아차산로",12708962,3753795,12709032,3753821],[1,"아차산로",12709032,3753821,12709139,3753850,12709200,3753886],[1,"아차산로36길",12707358,3753617,12707440,3753886],[1,"아차산로7길",12705609,3754943,12705509,3754736,12705407,3754512],[1,"압구정로",12704740,3752427,12704675,3752552,12704637,3752607,12704608,3752632,12704543,3752666,12704073,3752788,12703576,3752911,12703412,3752925,12703369,3752924,12703275,3752910,12703218,3752896,12703102,3752856,12702200,3752400],[1,"압구정로",12702200,3752387,12703082,3752835,12703130,3752856,12703214,3752882,12703368,3752911,12703462,3752912,12703527,3752908,12703577,3752902,12704540,3752657,12704575,3752641,12704636,3752593,12704734,3752414],[1,"압구정로",12702238,3752399,12702239,3752405,12702232,3752424],[1,"",12703774,3756149,12703782,3756123,12703809,3756064,12703825,3755987,12703860,3755930,12703887,3755822,12703891,3755838,12703870,3755924,12703836,3755992,12703821,3756068,12703793,3756123],[1,"",12702815,3756476,12702812,3756468],[1,"",12704375,3755393,12704419,3755395,12704513,3755390],[1,"자양번영로",12707462,3752970,12707552,3753260,12707680,3753699,12707714,3753803],[1,"잠실로",12709076,3751700,12709072,3751711],[1,"장안벚꽃로",12707325,3756500,12707157,3756207,12707098,3756096,12707081,3756067,12707053,3756032],[1,"장안벚꽃로",12707059,3756027,12707097,3756078,12707169,3756214,12707332,3756500],[1,"장한로",12706465,3756157,12706488,3756197,12706699,3756500],[1,"장한로",12706465,3756157,12706453,3756141,12706439,3756100,12706435,3756087,12706437,3756072,12706462,3756139,12706465,3756157],[1,"장한로12길",12707281,3756410,12707040,3756500],[1,"장한로6길",12707016,3756125,12707026,3756137,12707044,3756145,12707119,3756120],[1,"천호대로",12706453,3756141,12706462,3756139],[1,"천호대로78길",12705794,3756287,12705802,3756299],[1,"학동로",12705728,3752014,12705016,3751891,12704125,3751729,12704030,3751700],[1,"학동로",12704096,3751700,12704133,3751711,12704288,3751743,12705659,3751989,12705691,3751996,12705728,3752014],[1,"학동로",12705728,3752014,12705995,3752107],[1,"한가람로",12709031,3751700,12709172,3751737,12709200,3751746],[1,"한천로",12705802,3756299,12705841,3756348,12705870,3756376,12706038,3756500],[1,"행당로",12702200,3755483,12702210,3755494,12702214,3755535,12702247,3755558,12702276,3755566,12702446,3755569,12702528,3755563,12702633,3755585,12702965,3755743,12703075,3755790,12703339,3755836,12703399,3755853],[1,"황물로",12705695,3756500,12705699,3756491],[1,"황물로",12705708,3756499,12705707,3756500],[1,"황물로",12705722,3756477,12705751,3756466],[1,"황물로",12705751,3756466,12705748,3756473,12705730,3756488],[1,"황물로",12705870,3756376,12705751,3756466],[2,"",12702480,3753072,12702295,3753343,12702299,3753323,12702365,3753216,12702374,3753189,12702371,3753164,12702358,3753142,12702256,3753016,12702238,3752989,12702233,3752955],[2,"",12702243,3752923,12702288,3752968,12702406,3753125,12702416,3753129,12702427,3753126],[2,"",12702499,3753080,12702287,3753398],[2,"",12702702,3753402,12702658,3753394,12702551,3753338,12702491,3753290,12702454,3753252,12702436,3753240,12702419,3753239,12702406,3753244,12702390,3753260,12702330,3753342,12702317,3753352],[2,"",12702492,3753160,12702475,3753157,12702459,3753159,12702443,3753177],[2,"",12702465,3753142,12702451,3753159,12702443,3753177,12702476,3753228],[2,"",12703472,3754062,12703449,3754065,12703379,3754089,12703242,3754126,12703150,3754167,12703120,3754176,12703087,3754180,12703055,3754180,12702963,3754159,12702932,3754165,12702909,3754184,12702899,3754202,12702896,3754222,12702901,3754241,12702912,3754258,12703120,3754399,12703193,3754455,12703205,3754469,12703187,3754460,12703062,3754370,12703014,3754339,12702974,3754326,12702943,3754323,12702914,3754326,12702758,3754362,12702716,3754368],[2,"",12702902,3754281,12702984,3754253,12703135,3754184,12703212,3754157,12703270,3754129,12703333,3754093,12703402,3754065],[2,"",12703470,3753564,12703455,3753508,12703438,3753480,12703426,3753471,12703407,3753462,12703351,3753447,12703213,3753430,12703037,3753431,12702953,3753438,12702941,3753430],[2,"",12703434,3753258,12703446,3753282,12703467,3753363,12703482,3753384,12703498,3753395,12703520,3753398,12703541,3753394,12703559,3753382,12703567,3753366,12703567,3753355,12703553,3753333,12703526,3753321,12703487,3753319,12703385,3753333,12703123,3753402,12703097,3753402],[2,"",12703117,3753373,12703125,3753365,12703170,3753350,12703231,3753317,12703382,3753263,12703398,3753251,12703405,3753238,12703382,3753060,12703390,3753044],[2,"",12703340,3754163,12703108,3754254,12703080,3754276,12703067,3754309,12703068,3754321,12703076,3754341,12703093,3754360,12703153,3754408],[2,"",12703209,3753346,12703255,3753324,12703407,3753267,12703452,3753255,12703616,3753222,12703648,3753222,12703679,3753236,12703692,3753251,12703696,3753263,12703694,3753280,12703688,3753293,12703668,3753312,12703540,3753409,12703519,3753429,12703498,3753458,12703487,3753493,12703492,3753548,12703489,3753562],[2,"",12703340,3754163,12703234,3754186],[2,"",12703363,3754592,12703337,3754581,12703200,3754477,12703159,3754455,12703139,3754449,12703115,3754451,12703092,3754463,12703080,3754483,12703081,3754504,12703090,3754519,12703109,3754530,12703132,3754537,12703168,3754539,12703252,3754522],[2,"",12704088,3753873,12704027,3753928,12703979,3753985,12703931,3754015,12703874,3754032,12703813,3754033,12703789,3754039,12703659,3754097,12703552,3754139,12703528,3754153,12703515,3754170,12703513,3754190,12703583,3754351,12703582,3754376,12703574,3754394,12703560,3754410,12703532,3754426,12703403,3754473,12703327,3754507],[2,"",12703439,3754129,12703340,3754163],[2,"",12703351,3753447,12703239,3753418,12703215,3753407,12703198,3753390,12703193,3753369,12703202,3753345,12703226,3753327,12703415,3753256,12703519,3753236,12703623,3753209,12703719,3753194,12703793,3753190],[2,"",12703723,3754054,12703457,3754149,12703410,3754161,12703389,3754160,12703373,3754155,12703358,3754144,12703348,3754127,12703348,3754115,12703357,3754093,12703372,3754081,12703402,3754065],[2,"",12703402,3754065,12703463,3754041,12703496,3754021,12703511,3754007,12703525,3753981,12703528,3753909],[2,"",12703406,3753046,12703414,3753063,12703439,3753203,12703450,3753220,12703466,3753231,12703485,3753236,12703519,3753236],[2,"",12703836,3753206,12703773,3753230,12703631,3753268,12703587,3753291,12703546,3753322,12703514,3753336,12703347,3753370,12703330,3753383,12703324,3753402,12703333,3753426,12703351,3753438,12703367,3753442,12703393,3753439,12703412,3753427,12703421,3753414,12703426,3753390,12703421,3753259],[2,"",12703661,3753972,12703699,3753967,12703717,3753968,12703729,3753973,12703746,3753990,12703748,3754007,12703744,3754018,12703731,3754033,12703711,3754043,12703610,3754076,12703491,3754107,12703439,3754129],[2,"",12703723,3754054,12703439,3754129],[2,"",12703523,3754419,12703565,3754392,12703574,3754378,12703577,3754358,12703573,3754342,12703503,3754191,12703501,3754166,12703513,3754144,12703540,3754126,12703676,3754082,12703718,3754065,12703769,3754038,12703823,3754001,12703850,3753992,12703883,3753991],[2,"",12703545,3753906,12703566,3753960,12703586,3753975,12703611,3753981,12703639,3753977,12703796,3753938,12703924,3753895,12704000,3753882],[2,"",12704207,3753118,12704136,3753143,12703835,3753218,12703797,3753232,12703755,3753256,12703615,3753360,12703553,3753399],[2,"",12703646,3754499,12703664,3754534,12703704,3754751,12703721,3754810,12703754,3754871,12703773,3754899,12703866,3755008],[2,"",12703888,3753942,12703848,3753965,12703745,3754041,12703723,3754054],[2,"",12703885,3754029,12703851,3754026,12703842,3754019,12703842,3754005,12703848,3753998,12703860,3753994,12703929,3753990,12703959,3753979,12703975,3753965,12704014,3753911,12704035,3753891,12704071,3753858,12704140,3753818,12704243,3753784,12704325,3753764,12704447,3753749],[2,"",12704367,3753837,12704361,3753820,12704343,3753810,12704252,3753817],[2,"",12704491,3753756,12704447,3753780,12704384,3753801,12704371,3753820,12704371,3753836],[2,"",12704934,3756289,12704928,3756320,12704841,3756500],[2,"",12704792,3756447,12704824,3756396,12704880,3756290,12704923,3756259,12704986,3756153],[2,"",12705606,3752823,12705551,3752749,12705532,3752736,12705506,3752732,12705476,3752741,12705397,3752794,12705317,3752832,12705271,3752847,12705204,3752861,12705154,3752871,12705093,3752878],[2,"",12705433,3752718,12705454,3752659,12705455,3752612,12705447,3752592,12705425,3752562,12705378,3752526,12705359,3752513,12705315,3752497],[2,"",12705355,3752768,12705364,3752752,12705359,3752745],[2,"",12705499,3752639,12705517,3752608,12705545,3752573,12705574,3752548],[2,"",12705509,3753452,12705545,3753433,12705784,3753363,12705839,3753339,12705854,3753318,12705857,3753297,12705820,3753200],[2,"",12705537,3752584,12705582,3752549,12705680,3752484,12705707,3752478,12705729,3752487,12705738,3752501,12705737,3752510,12705731,3752522,12705611,3752610],[2,"",12705563,3752309,12705524,3752409,12705496,3752464,12705488,3752487,12705489,3752532,12705501,3752550,12705520,3752559,12705543,3752560,12705563,3752554,12705685,3752474,12705856,3752388],[2,"",12705747,3753444,12705693,3753438,12705564,3753456],[2,"",12705804,3752449,12705671,3752555,12705603,3752618,12705586,3752643,12705575,3752677,12705577,3752712,12705608,3752802],[2,"",12705976,3753367,12705902,3753390,12705821,3753408,12705748,3753415],[2,"",12705830,3753197,12705895,3753282,12705920,3753297,12705936,3753301,12705975,3753300,12706194,3753246],[2,"",12705886,3753357,12705930,3753330,12706029,3753300,12706049,3753298,12706068,3753301,12706084,3753308,12706096,3753318,12706106,3753339,12706104,3753367,12706091,3753390,12706031,3753464,12706024,3753486,12706024,3753499,12706030,3753527],[2,"",12705902,3753390,12705861,3753409,12705846,3753426,12705844,3753440,12705848,3753453,12705859,3753464,12705874,3753472,12705898,3753475,12705913,3753471,12705931,3753460,12705939,3753444,12705938,3753431,12705916,3753387,12705905,3753354],[2,"",12705917,3753352,12705941,3753379,12705978,3753435,12705991,3753441,12706012,3753444,12706033,3753437,12706047,3753426,12706055,3753414,12706058,3753400,12706055,3753382,12706049,3753372,12706038,3753365,12706018,3753360,12705976,3753367],[2,"",12705957,3753527,12705837,3753474,12705809,3753456,12705800,3753447,12705792,3753425,12705792,3753403,12705803,3753380,12705823,3753362,12705853,3753349,12706194,3753246],[2,"",12706382,3753240,12706363,3753250,12706163,3753305,12705976,3753367],[2,"",12706251,3753282,12706189,3753303,12706163,3753319,12706157,3753327],[2,"",12706194,3753246,12706286,3753221,12706380,3753203],[2,"",12706212,3752089,12706259,3752032,12706329,3751976,12706467,3751875,12706512,3751847,12706582,3751812,12706603,3751796,12706621,3751773,12706634,3751744,12706645,3751700],[2,"",12706611,3751700,12706587,3751767,12706556,3751863,12706548,3751877,12706480,3751967,12706379,3752070,12706312,3752131,12706261,3752163],[2,"",12706274,3752021,12706297,3751994,12706441,3751886,12706490,3751859],[2,"",12706286,3753221,12706532,3753147,12706552,3753132,12706567,3753116,12706585,3753075,12706588,3753048],[2,"",12706434,3753187,12706511,3753162,12706594,3753146,12706616,3753134,12706663,3753121,12706683,3753109,12706732,3753104,12706763,3753105,12706936,3753068,12706978,3753064],[2,"",12706654,3753129,12706631,3753078,12706610,3753050,12706580,3753033,12706542,3753022,12706500,3753019,12706478,3753024,12706458,3753035,12706444,3753049,12706434,3753066,12706432,3753076,12706435,3753094,12706446,3753108,12706461,3753118,12706481,3753123,12706503,3753123,12706540,3753110,12706571,3753083,12706587,3753053,12706591,3753027,12706577,3752971,12706565,3752943],[2,"",12706665,3751700,12706664,3751701,12706599,3751762,12706575,3751808],[2,"",12706578,3752936,12706600,3752965,12706627,3753018,12706643,3753038,12706678,3753062,12706731,3753077,12706763,3753077,12706801,3753073,12707208,3753001],[2,"",12706612,3753018,12707007,3753868],[2,"",12706600,3751700,12706533,3751817,12706545,3751831,12706624,3751825],[2,"",12706867,3755822,12706794,3755749,12706694,3755594],[2,"",12706824,3755471,12706853,3755495,12706909,3755550,12706992,3755641,12707038,3755677,12707291,3755940,12707310,3755948,12707358,3755938],[2,"",12707370,3756500,12707309,3756405,12707206,3756220,12707130,3756064,12707108,3756029,12707057,3755978,12706949,3755899,12706867,3755822],[2,"",12706867,3755822,12706842,3755787,12706836,3755770,12706834,3755745,12706846,3755710,12706877,3755678,12706908,3755663,12706929,3755658,12706978,3755657,12707022,3755671,12707057,3755699],[2,"",12707004,3756063,12707011,3756053,12707057,3756039,12707065,3756029,12707066,3756015,12707062,3756007,12706949,3755899],[2,"",12708083,3751704,12707907,3751741,12707892,3751746,12707851,3751772,12707666,3751806,12707584,3751805,12707518,3751816,12707378,3751845,12707117,3751919,12707071,3751920,12707049,3751914,12707024,3751902,12706979,3751867,12706964,3751845,12706957,3751803,12706952,3751795,12706923,3751776,12706920,3751770,12706926,3751700],[2,"",12707206,3756220,12707121,3756084,12707104,3756073,12707080,3756074,12707063,3756070],[2,"",12707158,3755835,12707188,3755859,12707301,3755975],[2,"",12707173,3755818,12707285,3755953,12707311,3755990,12707432,3756143],[2,"",12707515,3756286,12707526,3756318,12707528,3756339,12707521,3756373,12707496,3756404,12707455,3756427,12707418,3756435,12707362,3756427,12707333,3756414,12707318,3756403,12707290,3756366],[2,"",12707351,3755973,12707344,3755988,12707347,3756003,12707424,3756124,12707515,3756286],[2,"",12707368,3755954,12707351,3755973],[2,"",12707377,3755977,12707367,3755969,12707351,3755973],[2,"",12707742,3751792,12707675,3751780,12707482,3751797],[2,"",12707515,3756286,12707552,3756350,12707610,3756485,12707616,3756500],[2,"",12707590,3751746,12707666,3751700],[2,"",12707766,3751763,12707761,3751768,12707746,3751774,12707675,3751780],[2,"",12707757,3752822,12707805,3752797,12707917,3752764,12708009,3752745,12708028,3752732,12708171,3752722,12708347,3752724],[2,"",12707892,3751746,12707899,3751761,12707906,3751765,12707925,3751765],[2,"",12708009,3752745,12708012,3752739,12708006,3752734],[2,"",12708669,3752865,12708655,3752829,12708646,3752817,12708616,3752796,12708592,3752789,12708472,3752771,12708434,3752759],[2,"",12708639,3752767,12708734,3752790,12708804,3752814,12708831,3752816,12708854,3752803,12708910,3752747],[2,"",12708673,3752882,12708669,3752865],[2,"",12708669,3752865,12708669,3752835,12708676,3752820,12708700,3752804,12708723,3752801,12708812,3752836,12708933,3752894],[2,"",12708816,3752979,12708773,3752967,12708707,3752931,12708685,3752908,12708673,3752882],[2,"",12708687,3752986,12708673,3752882],[2,"",12708933,3752894,12708957,3752913,12708965,3752935,12708956,3752959,12708942,3752971,12708740,3753024,12708720,3753030,12708701,3753042],[2,"",12708867,3751700,12709032,3751730,12709151,3751761,12709200,3751778],[2,"",12708831,3752880,12708810,3752926,12708814,3752947,12708828,3752959,12708850,3752967,12708872,3752964,12708890,3752955,12708898,3752946,12708904,3752931,12708902,3752917,12708893,3752903,12708776,3752834],[2,"",12708886,3752969,12708788,3753010],[2,"",12708886,3752969,12708844,3752980,12708816,3752979],[2,"",12708816,3752979,12708724,3752934,12708714,3752924,12708711,3752910,12708717,3752896,12708731,3752885,12708744,3752882,12708790,3752884,12708821,3752864],[2,"",12709179,3751849,12709067,3751817,12708885,3751758,12708829,3751736],[2,"",12709104,3753011,12709015,3752960,12708998,3752955,12708954,3752952,12708937,3752954,12708886,3752969],[2,"",12708926,3752752,12708899,3752814,12708896,3752837,12708899,3752851,12708914,3752870,12708994,3752923],[2,"",12708933,3752894,12708994,3752923],[2,"",12708994,3752923,12709041,3752948,12709122,3753000,12709200,3753060],[2,"",12709200,3751856,12709179,3751849,12709159,3751838,12709151,3751822,12709155,3751803,12709168,3751787,12709181,3751782,12709196,3751782,12709200,3751783],[2,"강변북로",12702200,3754197,12702327,3754280,12702407,3754314,12702553,3754346,12702615,3754350,12702674,3754349,12702752,3754340,12702790,3754330,12702962,3754272,12703328,3754120,12703531,3754040,12703850,3753935,12704238,3753800,12704522,3753729,12705509,3753452,12705834,3753372,12706078,3753297,12706147,3753272,12706454,3753181,12706495,3753174,12706585,3753168,12706621,3753160,12707395,3752950,12707460,3752929,12707757,3752822,12707897,3752779,12708088,3752744,12708230,3752735,12708407,3752741,12708614,3752752,12708707,3752771,12708759,3752789,12708883,3752849,12708979,3752902,12709200,3753073],[2,"강변북로",12709200,3753090,12709104,3753011,12709025,3752954,12708929,3752904,12708746,3752820,12708659,3752791,12708597,3752777,12708516,3752766,12708283,3752753,12708166,3752756,12708081,3752765,12707894,3752799,12707781,3752835,12707467,3752945,12707283,3752999,12706382,3753240,12706098,3753311,12705940,3753363,12705813,3753400,12705564,3753456,12704491,3753756,12704252,3753817,12703888,3753942,12703398,3754122,12702864,3754325,12702716,3754368,12702618,3754375,12702560,3754372,12702477,3754358,12702416,3754342,12702337,3754311,12702224,3754245,12702200,3754229],[2,"강변북로",12708164,3752737,12708219,3752729,12708347,3752724,12708545,3752742,12708724,3752792,12708812,3752836],[2,"고산자로",12703399,3755853,12703393,3755930,12703401,3755969,12703439,3756013,12703505,3756068],[2,"고산자로",12703499,3756072,12703434,3756017,12703391,3755969,12703386,3755931,12703392,3755865,12703399,3755853],[2,"고산자로",12703399,3755853,12703438,3755458,12703458,3755393],[2,"고산자로",12703458,3755393,12703464,3755351,12703518,3755181,12703649,3754737,12703655,3754683,12703651,3754634,12703616,3754412,12703584,3754254,12703507,3753784],[2,"고산자로",12703524,3753777,12703597,3754253,12703620,3754378,12703637,3754435,12703665,3754611,12703663,3754624,12703668,3754656,12703668,3754696,12703661,3754736,12703576,3755030,12703519,3755216,12703458,3755393],[2,"고산자로",12703629,3756500,12703613,3756382,12703621,3756359,12703616,3756284,12703560,3756154],[2,"고산자로",12703564,3756153,12703621,3756280,12703626,3756339,12703622,3756385,12703642,3756500],[2,"군자지하차도",12707428,3756045,12707312,3755838],[2,"군자지하차도",12707320,3755835,12707436,3756042],[2,"내부순환로",12704502,3755209,12704757,3755211,12704901,3755206,12704940,3755207,12704991,3755215,12705048,3755232,12705106,3755262,12705158,3755304,12705194,3755350,12705219,3755407,12705225,3755468,12705205,3755642,12705192,3755714,12705155,3755826,12705038,3756078,12704879,3756403,12704829,3756500],[2,"내부순환로",12704818,3756500,12704843,3756454,12704948,3756236,12705099,3755909,12705136,3755821,12705146,3755792,12705150,3755754,12705146,3755701,12705134,3755632,12705098,3755488,12705076,3755433,12705047,3755378,12705028,3755354,12704987,3755318,12704929,3755284,12704880,3755267,12704834,3755257,12704633,3755246,12704534,3755231],[2,"내부순환로",12702752,3754340,12702788,3754322,12702955,3754259,12702995,3754239,12703013,3754216,12703013,3754194,12702999,3754178,12702975,3754168,12702954,3754167,12702940,3754171,12702916,3754191,12702908,3754210,12702907,3754222,12702911,3754238,12702918,3754249,12702976,3754293,12703126,3754394,12703153,3754408],[2,"내부순환로사근진입램프(내선)",12704754,3756500,12704792,3756447],[2,"논현로",12702200,3753477,12702295,3753343],[2,"논현로",12702287,3753398,12702200,3753522],[2,"논현로",12702480,3753072,12702501,3753041,12702555,3752977,12702646,3752906,12702786,3752788,12702815,3752753,12702838,3752707,12702846,3752674,12702847,3752639,12702835,3752435,12702829,3752398,12702822,3752296,12702804,3751996,12702806,3751975,12702814,3751947,12702840,3751886,12702931,3751700],[2,"논현로",12702944,3751700,12702852,3751891,12702826,3751950,12702818,3751979,12702817,3752014,12702846,3752420,12702844,3752449,12702855,3752657,12702845,3752708,12702823,3752753,12702795,3752789,12702650,3752910,12702584,3752974,12702542,3753022,12702499,3753080],[2,"논현로",12702782,3752773,12702808,3752743,12702828,3752707,12702838,3752675,12702838,3752625,12702828,3752457,12702829,3752398],[2,"논현로",12702846,3752420,12702853,3752449,12702864,3752663,12702859,3752701,12702844,3752736,12702820,3752768,12702788,3752802],[2,"능동로",12706710,3753232,12706690,3753205,12706654,3753129],[2,"동부간선로",12703153,3754408,12703429,3754609,12703522,3754682,12703655,3754800,12703808,3754960,12703913,3755047,12703959,3755078,12704010,3755105,12704080,3755136,12704156,3755160,12704254,3755180,12704555,3755216,12704634,3755221,12704791,3755222,12704929,3755213,12705035,3755196,12705179,3755166,12706034,3754920,12706070,3754913,12706162,3754905,12706218,3754907,12706324,3754931,12706398,3754965,12706447,3754997,12706517,3755065,12706562,3755120,12706789,3755426,12706859,3755514,12707158,3755835,12707292,3755998,12707381,3756123,12707504,3756315,12707607,3756500],[2,"동부간선로",12707391,3756500,12707355,3756434,12707139,3756056,12707113,3756019,12707079,3755979,12706853,3755772,12706805,3755724,12706714,3755619,12706667,3755558,12706650,3755518,12706640,3755483,12706637,3755442,12706642,3755328,12706635,3755286,12706624,3755255,12706602,3755216,12706577,3755180,12706479,3755053,12706432,3755009,12706390,3754981,12706312,3754946,12706249,3754929,12706189,3754922,12706154,3754922,12706057,3754932,12705971,3754954,12705158,3755187,12705036,3755212,12704914,3755229,12704782,3755238,12704634,3755237,12704534,3755231,12704238,3755197,12704149,3755177,12704059,3755146,12703990,3755115,12703917,3755072,12703850,3755022,12703722,3754897,12703595,3754780,12703335,3754568,12703205,3754469],[2,"동일로",12707312,3755838,12707295,3755809,12707284,3755798,12707006,3755299,12706359,3754163,12705720,3753023],[2,"동일로",12705730,3753018,12705987,3753476],[2,"동일로",12706225,3753907,12706293,3754016,12706365,3754149,12706407,3754215,12706415,3754236,12706739,3754809,12706829,3754962,12706909,3755109,12707236,3755687,12707295,3755785,12707299,3755800,12707320,3755835],[2,"동일로",12707683,3756500,12707453,3756097,12707454,3756090,12707428,3756045],[2,"동일로",12707436,3756042,12707461,3756087,12707468,3756092,12707513,3756178,12707696,3756500],[2,"봉은사로113길",12706465,3751891,12706527,3751811],[2,"분당수서로",12706078,3753297,12706513,3753181,12706545,3753166,12706574,3753143,12706590,3753125,12706605,3753092,12706609,3753046,12706597,3753007,12706303,3752372,12706292,3752339,12706286,3752298,12706289,3752238,12706312,3752170,12706341,3752127,12706389,3752080,12706495,3751993,12706536,3751950,12706569,3751909,12706612,3751841,12706646,3751756,12706656,3751700],[2,"분당수서로",12706670,3751700,12706663,3751743,12706645,3751803,12706607,3751881,12706554,3751951,12706507,3751999,12706394,3752093,12706339,3752153,12706319,3752194,12706303,3752249,12706301,3752287,12706305,3752323,12706318,3752368,12706578,3752936,12706624,3753050,12706620,3753092,12706604,3753127,12706587,3753149,12706561,3753169,12706528,3753185,12706196,3753277,12706098,3753311],[2,"선릉로190길",12705359,3752745,12705393,3752742],[2,"성동지하차도",12703560,3756154,12703523,3756095,12703499,3756072],[2,"성동지하차도",12703505,3756068,12703529,3756092,12703564,3756153],[2,"송파대로",12708985,3752655,12709200,3752375],[2,"송파대로",12709200,3752398,12708996,3752662],[2,"언주로",12703507,3753784,12703421,3753259,12703390,3753035,12703369,3752924,12703306,3752438,12703304,3752396,12703308,3752350,12703325,3752279,12703341,3752236,12703378,3752144,12703522,3751818,12703532,3751708,12703532,3751700],[2,"언주로",12703548,3751700,12703545,3751783,12703541,3751822,12703398,3752150,12703355,3752240,12703334,3752304,12703319,3752400,12703368,3752789,12703395,3752944,12703427,3753214,12703524,3753777],[2,"영동대교북단고가차도",12705987,3753476,12706000,3753505,12706225,3753907],[2,"영동대로",12705720,3753023,12705467,3752579,12705430,3752511,12705433,3752484,12705484,3752373,12705624,3752123,12705673,3752023,12705691,3751996,12705781,3751822,12705849,3751700],[2,"영동대로",12705897,3751700,12705787,3751898,12705702,3752061,12705690,3752068,12705516,3752392,12705483,3752433,12705451,3752493,12705450,3752512,12705474,3752568,12705730,3753018],[2,"올림픽대로",12709200,3751834,12709063,3751790,12708888,3751745,12708716,3751721,12708593,3751711,12708403,3751700],[2,"올림픽대로",12708119,3751700,12708083,3751704,12708001,3751707,12707916,3751718,12707275,3751834,12707156,3751842,12707043,3751841,12706732,3751855,12706627,3751868,12706561,3751891,12706492,3751930,12706429,3751989,12706326,3752101,12706244,3752179,12706210,3752207,12706139,3752255,12705725,3752495,12705690,3752521,12705596,3752603,12705467,3752724,12705424,3752760,12705383,3752787,12705319,3752819,12705257,3752840,12704666,3752979,12704511,3753023,12704207,3753118,12703437,3753302,12703097,3753402,12703049,3753413,12702941,3753430,12702875,3753432,12702798,3753423,12702743,3753414,12702670,3753390,12702600,3753354,12702531,3753308,12702469,3753246,12702309,3753058,12702200,3752906],[2,"올림픽대로",12702200,3752859,12702243,3752923,12702326,3753032,12702381,3753115,12702476,3753228,12702542,3753292,12702577,3753320,12702650,3753357,12702755,3753390,12702834,3753402,12702934,3753408,12703019,3753399,12703209,3753346,12703379,3753293,12703473,3753269,12703610,3753233,12704164,3753103,12704582,3752973,12704831,3752908,12705253,3752812,12705295,3752798,12705339,3752778,12705433,3752718,12705465,3752687,12705485,3752664,12705499,3752639,12705610,3752544,12705695,3752484,12705815,3752411,12706070,3752271,12706104,3752247,12706149,3752192,12706200,3752107,12706233,3752069,12706323,3751995,12706495,3751869,12706580,3751835,12706624,3751825,12707015,3751808,12707061,3751809,12707150,3751819,12707218,3751817,12707330,3751798,12707758,3751714,12707840,3751700],[2,"올림픽대로",12708783,3751700,12708875,3751712,12708991,3751742,12709200,3751808],[2,"",12703543,3756118,12703531,3756137,12703519,3756148,12703320,3756274,12703005,3756417,12702911,3756454,12702695,3756500],[2,"",12702611,3756500,12702687,3756497,12702910,3756445,12703014,3756403,12703310,3756270,12703437,3756192,12703525,3756127,12703543,3756118],[2,"",12703543,3756118,12703559,3756085,12703614,3756017,12703713,3755910,12703750,3755881,12703776,3755867,12703864,3755829,12703887,3755822],[2,"",12703887,3755822,12703870,3755837,12703753,3755891,12703726,3755912,12703693,3755942,12703543,3756118],[2,"",12704371,3753836,12704379,3753951,12704386,3753959,12704391,3754061,12704411,3754142,12704472,3754334,12704493,3754417,12704498,3754461,12704497,3754490,12704477,3754615,12704417,3755068,12704410,3755171,12704334,3755645,12704323,3755672,12704301,3755704,12704273,3755725,12704242,3755741,12704098,3755773,12703977,3755795,12703902,3755824,12703887,3755822],[2,"",12703887,3755822,12703899,3755814,12703969,3755787,12704210,3755740,12704238,3755731,12704269,3755715,12704294,3755694,12704313,3755669,12704323,3755647,12704396,3755172,12704403,3755067,12704486,3754489,12704483,3754437,12704424,3754216,12704425,3754185,12704394,3754106,12704383,3754056,12704374,3753974,12704376,3753967,12704367,3753837],[2,"용마산로",12708841,3755347,12708852,3755360,12708855,3755372,12708855,3755413,12708764,3755941,12708750,3756049,12708677,3756443,12708667,3756500],[2,"자양강변길",12706157,3753327,12706040,3753459,12706024,3753493],[2,"자양로",12709095,3755019,12709082,3755002,12708957,3754889,12708543,3754527,12708531,3754513,12708326,3754023,12708318,3753996,12708344,3753755],[2,"자양로",12708344,3753755,12708343,3753710,12708348,3753677,12708372,3753595,12708451,3753389,12708478,3753326,12708504,3753278,12708637,3753100,12708985,3752655],[2,"자양로",12708996,3752662,12708831,3752880,12708701,3753042,12708526,3753271,12708504,3753306,12708390,3753586,12708367,3753655,12708353,3753739,12708344,3753755],[2,"천호대로",12705501,3756500,12705835,3756258,12705917,3756221,12706010,3756200,12706453,3756141],[2,"천호대로",12709200,3754948,12709150,3754977,12709109,3755007,12709063,3755050,12709030,3755099,12708954,3755248,12708912,3755300,12708868,3755346,12708846,3755364,12708797,3755393,12708727,3755425,12708637,3755461,12707826,3755772,12707219,3756013,12707054,3756073,12706678,3756130,12706395,3756167,12705992,3756228,12705897,3756247,12705802,3756299,12705650,3756411,12705537,3756500],[2,"천호대로",12706462,3756139,12707055,3756055,12707080,3756049,12707946,3755709,12708179,3755613,12708754,3755392,12708832,3755354,12708854,3755336,12708887,3755300,12708938,3755232,12709011,3755082,12709032,3755047,12709061,3755017,12709135,3754961,12709193,3754929,12709200,3754926],[5,"",12708382,3756500,12707955,3755721,12707859,3755551,12707754,3755355,12707670,3755178,12707612,3755042,12707528,3754897,12707368,3754638,12707154,3754185,12707003,3753854,12706708,3753221,12706299,3752329,12706253,3752263,12706226,3752231,12706200,3752202,12706153,3752165,12706115,3752143,12705690,3751997,12704861,3751850,12704132,3751716,12704079,3751700],[5,"",12708378,3756500,12707911,3755652,12707752,3755356,12707666,3755179,12707608,3755043,12707524,3754898,12707364,3754639,12706641,3753087,12706295,3752331,12706212,3752221,12706197,3752204,12706150,3752167,12706113,3752146,12705689,3752001,12705230,3751927,12704130,3751720,12704064,3751700],[5,"",12702200,3753493,12702419,3753177,12702487,3753074,12702500,3753062,12702547,3752997,12702561,3752983,12702805,3752766,12702832,3752729,12702842,3752705,12702850,3752681,12702851,3752658,12702805,3752010,12702801,3751992,12702794,3751975,12702781,3751961,12702759,3751948,12702526,3751848,12702200,3751714],[5,"",12702200,3751711,12702528,3751845,12702761,3751945,12702784,3751958,12702797,3751974,12702805,3751991,12702809,3752009,12702855,3752658,12702854,3752682,12702846,3752706,12702836,3752730,12702808,3752768,12702619,3752935,12702550,3752999,12702536,3753016,12702491,3753076,12702423,3753179,12702200,3753500],[5,"",12709200,3754930,12709191,3754933,12709134,3754967,12709049,3755041,12709028,3755070,12708935,3755254,12708859,3755339,12708615,3755455,12707467,3755900,12707445,3755906,12707337,3755923,12706975,3756068,12706939,3756077,12706087,3756202,12705884,3756238,12705847,3756255,12705737,3756334,12705512,3756500],[5,"",12704121,3756500,12703627,3756130,12702998,3755756,12702502,3755514,12702408,3755472,12702317,3755441,12702200,3755426],[5,"",12702200,3755435,12702282,3755442,12702348,3755457,12702410,3755481,12702629,3755591,12702995,3755760,12703623,3756134,12704112,3756500],[5,"",12705520,3756500,12705741,3756337,12705850,3756260,12705888,3756241,12706089,3756207,12706943,3756082,12706980,3756072,12707340,3755930,12707471,3755905,12708618,3755459,12708864,3755343,12708942,3755255,12709035,3755071,12709053,3755045,12709138,3754972,12709194,3754938,12709200,3754936],[5,"",12703781,3756500,12703883,3756019,12703907,3755852,12703946,3755659,12703957,3755584,12703957,3755523,12703945,3755468,12703918,3755406,12703884,3755358,12703842,3755312,12703799,3755277,12703616,3755162,12703555,3755117,12703494,3755053,12703362,3754865,12703309,3754813,12703267,3754782,12703190,3754739,12702869,3754584,12702749,3754539,12702530,3754472,12702468,3754448,12702438,3754432,12702381,3754397,12702200,3754264],[5,"",12702200,3754269,12702378,3754399,12702426,3754431,12702495,3754464,12702773,3754551,12702884,3754595,12703169,3754733,12703264,3754786,12703323,3754832,12703364,3754875,12703479,3755041,12703499,3755067,12703554,3755123,12703614,3755166,12703789,3755276,12703840,3755316,12703869,3755347,12703910,3755403,12703939,3755463,12703951,3755516,12703953,3755584,12703941,3755658,12703816,3756271,12703774,3756500],[5,"",12705509,3754497,12705246,3754574,12705171,3754602,12705141,3754622,12705116,3754645,12705101,3754667,12705090,3754690,12705084,3754718,12705089,3754756,12705299,3755287,12705328,3755378,12705332,3755404,12705331,3755443,12705319,3755605,12705302,3755752,12705283,3755813,12705231,3755907,12705157,3756074,12705022,3756349,12704939,3756500],[5,"",12704934,3756500,12705019,3756347,12705101,3756172,12705141,3756097,12705222,3755917,12705278,3755811,12705296,3755757,12705314,3755599,12705326,3755438,12705326,3755405,12705322,3755372,12705269,3755225,12705085,3754764,12705075,3754715,12705076,3754687,12705083,3754662,12705102,3754632,12705114,3754619,12705132,3754602,12705155,3754588,12705429,3754501,12705711,3754418],[5,"",12704135,3751700,12703910,3752304,12703909,3752330,12704068,3752782,12704164,3753072,12704365,3753837,12704371,3753940,12704390,3754066,12704472,3754362,12704485,3754431,12704489,3754481,12704445,3754814,12704404,3755091,12704397,3755119,12704380,3755148,12704332,3755191,12704139,3755300,12704107,3755320,12704074,3755347,12704041,3755384,12704026,3755406,12704000,3755466,12703987,3755513,12703964,3755644,12703894,3755978,12703888,3756019,12703807,3756400],[5,"",12703824,3756344,12703849,3756277,12703866,3756199,12703891,3756075,12703901,3755970,12703936,3755788,12703989,3755531,12704005,3755471,12704017,3755438,12704037,3755401,12704078,3755351,12704145,3755302,12704310,3755212,12704339,3755193,12704367,3755169,12704389,3755144,12704402,3755121,12704411,3755093,12704494,3754481,12704490,3754430,12704477,3754361,12704395,3754066,12704376,3753940,12704370,3753837,12704175,3753075,12703914,3752330,12703915,3752304,12704139,3751700],[5,"",12709200,3753781,12709161,3753793,12709104,3753804,12709041,3753807,12708972,3753802,12708928,3753794,12708410,3753667,12708327,3753665,12708276,3753673,12707305,3753916,12706391,3754224,12704865,3754683,12704640,3754759,12704584,3754781,12704540,3754805,12704513,3754828,12704482,3754866,12704451,3754933,12704433,3755058,12704426,3755222,12704352,3755668,12704314,3755976,12704282,3756030,12704220,3756079,12704155,3756109,12704076,3756125,12703987,3756128,12703608,3756120,12703563,3756125,12703519,3756144,12703323,3756268,12702921,3756443,12702743,3756489,12702679,3756498,12702625,3756500],[5,"",12702542,3756500,12702679,3756495,12702742,3756486,12702920,3756439,12703322,3756265,12703517,3756141,12703563,3756123,12703608,3756117,12703987,3756125,12704075,3756123,12704154,3756107,12704219,3756077,12704280,3756029,12704311,3755976,12704322,3755908,12704349,3755668,12704422,3755222,12704429,3755058,12704448,3754932,12704474,3754874,12704491,3754849,12704510,3754827,12704537,3754804,12704582,3754779,12704627,3754760,12704863,3754680,12706389,3754221,12707304,3753913,12708274,3753670,12708326,3753662,12708410,3753664,12708454,3753672,12708929,3753791,12708972,3753799,12709042,3753804,12709103,3753800,12709160,3753790,12709200,3753777],[6,"",12703910,3754412,12703931,3754411,12703953,3754415,12703981,3754428,12704032,3754435,12704074,3754430],[6,"",12705435,3755339,12705346,3755191],[6,"",12705374,3755382,12705435,3755339],[6,"",12705500,3755307,12705406,3755173],[6,"",12705435,3755339,12705500,3755307],[6,"",12705612,3755294,12705580,3755282,12705555,3755283,12705500,3755307],[6,"전농천",12705600,3756227,12705545,3756108,12705484,3755985,12705475,3755973,12705474,3755952,12705418,3755805,12705403,3755745,12705383,3755688,12705359,3755637,12705339,3755611,12705322,3755596,12705299,3755583,12705253,3755565,12705202,3755551],[6,"중랑천",12707503,3756500,12707444,3756393,12707230,3756031,12707161,3755948,12706926,3755711,12706397,3755092,12706345,3755043,12706311,3755020,12706263,3754999,12706172,3754981,12706066,3754988,12705700,3755084,12705066,3755275,12704840,3755306,12704563,3755301,12704300,3755273,12704064,3755215,12703842,3755121,12703791,3755089,12703560,3754909,12703288,3754659,12703188,3754581,12702950,3754433,12702653,3754266,12702516,3754147,12702455,3754041,12702298,3753749],[6,"청계천",12704857,3756500,12705195,3755821,12705217,3755654,12705213,3755608,12705179,3755433,12705105,3755316,12705066,3755275],[6,"탄천",12706762,3751700,12706723,3751948,12706714,3752043,12706743,3752433],[3,"아사달 연못",12707485,3755158,12707532,3755124,12707513,3755108,12707466,3755142,12707485,3755158],[3,"서울숲호수",12703770,3754541,12703781,3754551,12703795,3754549,12703816,3754532,12703841,3754523,12703855,3754507,12703859,3754479,12703885,3754445,12703880,3754425,12703893,3754415,12703914,3754417,12703910,3754412,12703895,3754408,12703837,3754424,12703830,3754455,12703813,3754481,12703798,3754494,12703780,3754498,12703761,3754516,12703770,3754541],[4,"응봉암벽등반공원",12703055,3754888,12703074,3754878,12703074,3754866,12703095,3754863,12703095,3754869,12703108,3754869,12703108,3754855,12703118,3754851,12703106,3754830,12703070,3754825,12703059,3754830,12703042,3754882,12703055,3754888],[4,"",12702933,3755231,12703015,3755134,12702945,3755143,12702947,3755165,12702933,3755184,12702920,3755217,12702933,3755231],[4,"Rose Garden",12702873,3755247,12702853,3755269,12702855,3755275,12702890,3755261,12702937,3755159,12702923,3755087,12702914,3755089,12702906,3755134,12702874,3755153,12702859,3755173,12702854,3755186,12702859,3755199,12702850,3755234,12702873,3755247],[4,"독서당공원",12702850,3755173,12702864,3755152,12702898,3755135,12702903,3755127,12702905,3755086,12702922,3755055,12702917,3755023,12702880,3754973,12702869,3754949,12702858,3754952,12702856,3754968,12702871,3755076,12702867,3755106,12702844,3755165,12702850,3755173],[4,"뚝섬한강공원",12705919,3753321,12706225,3753226,12706265,3753220,12706523,3753145,12706586,3753143,12706981,3753028,12707073,3753013,12707388,3752926,12707516,3752886,12707772,3752788,12707860,3752766,12707844,3752731,12707828,3752737,12707811,3752702,12707738,3752724,12707712,3752679,12707388,3752735,12707051,3752800,12706901,3752835,12706656,3752906,12706351,3753016,12706217,3753078,12705878,3753248,12705919,3753321],[4,"",12704509,3755541,12704595,3755519,12704575,3755463,12704486,3755484,12704482,3755489,12704509,3755541],[4,"",12704610,3755636,12704654,3755650,12704657,3755645,12704695,3755657,12704699,3755650,12704682,3755644,12704675,3755631,12704608,3755610,12704601,3755624,12704610,3755636],[4,"",12705003,3755712,12704998,3755716,12705006,3755723,12705047,3755692,12705038,3755685,12705023,3755685,12705012,3755693,12705006,3755688,12704991,3755699,12704939,3755655,12704952,3755645,12704946,3755641,12704952,3755628,12704940,3755619,12704907,3755637,12705003,3755712],[4,"",12704872,3755703,12704883,3755689,12704863,3755682,12704865,3755676,12704817,3755660,12704814,3755665,12704799,3755661,12704787,3755683,12704872,3755703],[4,"",12704526,3755750,12704584,3755697,12704593,3755703,12704608,3755692,12704598,3755676,12704508,3755729,12704526,3755750],[4,"",12704251,3755790,12704272,3755796,12704273,3755810,12704290,3755812,12704304,3755799,12704329,3755740,12704312,3755735,12704301,3755772,12704285,3755789,12704271,3755790,12704258,3755782,12704254,3755772,12704262,3755761,12704258,3755755,12704241,3755758,12704234,3755772,12704251,3755790],[4,"",12704919,3755707,12704930,3755698,12704914,3755685,12704899,3755658,12704879,3755694,12704919,3755707],[4,"",12704285,3755781,12704285,3755789,12704296,3755781,12704312,3755730,12704340,3755700,12704348,3755664,12704293,3755732,12704286,3755741,12704284,3755769,12704275,3755775,12704285,3755781],[4,"",12704787,3755683,12704788,3755678,12704770,3755671,12704782,3755647,12704790,3755646,12704764,3755634,12704773,3755617,12704729,3755618,12704725,3755626,12704741,3755631,12704741,3755648,12704755,3755657,12704737,3755687,12704711,3755698,12704787,3755683],[4,"",12704565,3755789,12704614,3755720,12704612,3755715,12704600,3755727,12704603,3755730,12704553,3755770,12704527,3755753,12704525,3755759,12704565,3755789],[4,"",12704331,3755737,12704322,3755751,12704304,3755799,12704290,3755812,12704288,3755824,12704257,3755838,12704255,3755849,12704270,3755850,12704270,3755881,12704302,3755882,12704301,3755903,12704332,3755907,12704357,3755903,12704357,3755869,12704332,3755871,12704337,3755862,12704334,3755837,12704357,3755797,12704357,3755769,12704353,3755769,12704347,3755760,12704357,3755761,12704357,3755729,12704343,3755730,12704331,3755737],[4,"",12704454,3755772,12704447,3755777,12704442,3755772,12704429,3755781,12704402,3755756,12704395,3755761,12704388,3755754,12704393,3755751,12704369,3755729,12704357,3755729,12704357,3755761,12704362,3755761,12704366,3755770,12704357,3755769,12704357,3755797,12704361,3755790,12704413,3755798,12704468,3755790,12704458,3755781,12704466,3755772,12704457,3755752,12704451,3755753,12704429,3755707,12704390,3755711,12704454,3755772],[4,"",12704454,3755901,12704368,3755881,12704358,3755869,12704357,3755869,12704357,3755903,12704362,3755903,12704414,3755916,12704463,3755919,12704542,3755831,12704530,3755831,12704454,3755901],[4,"",12704534,3755996,12704551,3755976,12704526,3755962,12704549,3755933,12704602,3755914,12704627,3755923,12704640,3755902,12704674,3755884,12704738,3755833,12704757,3755830,12704860,3755853,12704862,3755847,12704754,3755817,12704700,3755829,12704748,3755736,12704759,3755739,12704763,3755733,12704738,3755724,12704687,3755823,12704653,3755812,12704647,3755830,12704663,3755841,12704659,3755856,12704539,3755914,12704550,3755919,12704544,3755928,12704532,3755924,12704522,3755934,12704507,3755952,12704498,3756019,12704534,3755996],[4,"",12704186,3755821,12704191,3755763,12704162,3755766,12704138,3755776,12704186,3755821],[4,"",12704591,3755614,12704601,3755605,12704631,3755614,12704637,3755602,12704673,3755613,12704676,3755608,12704662,3755604,12704667,3755595,12704680,3755599,12704661,3755583,12704653,3755565,12704639,3755579,12704641,3755586,12704631,3755592,12704633,3755597,12704603,3755603,12704600,3755596,12704583,3755598,12704591,3755614],[4,"",12704631,3755826,12704639,3755824,12704647,3755812,12704611,3755800,12704594,3755801,12704615,3755761,12704604,3755766,12704576,3755803,12704631,3755826],[4,"",12704469,3755936,12704484,3755939,12704476,3755927,12704533,3755867,12704537,3755870,12704573,3755837,12704567,3755834,12704589,3755813,12704617,3755834,12704628,3755825,12704571,3755801,12704463,3755919,12704469,3755936],[4,"한마당",12704329,3755740,12704366,3755722,12704377,3755737,12704391,3755726,12704387,3755723,12704400,3755720,12704382,3755699,12704369,3755694,12704368,3755683,12704343,3755682,12704340,3755700,12704316,3755723,12704312,3755735,12704329,3755740],[4,"",12704200,3755924,12704203,3755869,12704211,3755866,12704217,3755810,12704226,3755806,12704273,3755810,12704271,3755802,12704223,3755794,12704194,3755822,12704189,3755923,12704200,3755924],[4,"",12704358,3755869,12704371,3755873,12704377,3755855,12704422,3755865,12704422,3755873,12704431,3755844,12704426,3755847,12704413,3755835,12704411,3755848,12704393,3755847,12704391,3755836,12704407,3755831,12704402,3755819,12704377,3755809,12704355,3755841,12704358,3755869],[4,"행원파크",12704823,3755795,12704821,3755800,12704857,3755810,12704857,3755777,12704846,3755774,12704837,3755762,12704842,3755752,12704857,3755746,12704857,3755716,12704835,3755708,12704794,3755786,12704823,3755795],[4,"행원파크",12704857,3755746,12704858,3755746,12704872,3755751,12704877,3755761,12704873,3755771,12704859,3755777,12704857,3755777,12704857,3755810,12704888,3755818,12704930,3755740,12704857,3755716,12704857,3755746],[4,"",12704599,3755803,12704611,3755800,12704643,3755811,12704694,3755714,12704657,3755703,12704642,3755706,12704625,3755746,12704619,3755739,12704604,3755766,12704615,3755761,12704593,3755797,12704599,3755803],[4,"",12704232,3755931,12704248,3755931,12704307,3755918,12704240,3755916,12704243,3755835,12704230,3755832,12704228,3755866,12704226,3755925,12704232,3755931],[4,"도산공원",12703424,3752505,12703587,3752523,12703640,3752408,12703411,3752334,12703410,3752436,12703424,3752505],[4,"서울어린이대공원",12707463,3754762,12707578,3754953,12707623,3755043,12707682,3755183,12707694,3755186,12707741,3755172,12707878,3755207,12707964,3755204,12707993,3755217,12708005,3755230,12708014,3755255,12708032,3755259,12708048,3755260,12708064,3755221,12708135,3755232,12708125,3755254,12708147,3755252,12708172,3755228,12708198,3755220,12708254,3755223,12708285,3755264,12708362,3755265,12708482,3755214,12708485,3755198,12708608,3755145,12708900,3755255,12708941,3755173,12708858,3755088,12708833,3755139,12708604,3755068,12708659,3754958,12708548,3754882,12708540,3754863,12708585,3754742,12708571,3754706,12708572,3754684,12708580,3754669,12708610,3754648,12708532,3754579,12708526,3754547,12708498,3754524,12707968,3754556,12707839,3754581,12707732,3754606,12707472,3754730,12707462,3754744,12707463,3754762],[4,"",12704382,3755594,12704389,3755595,12704389,3755561,12704398,3755523,12704403,3755522,12704401,3755512,12704389,3755513,12704369,3755634,12704382,3755594],[4,"",12702259,3754344,12702200,3754298,12702200,3754383,12702259,3754344],[3,"일감호",12707489,3753962,12707480,3753972,12707478,3753990,12707508,3754037,12707555,3754073,12707609,3754195,12707630,3754223,12707653,3754231,12707653,3754016,12707644,3754017,12707637,3754013,12707636,3753998,12707652,3753992,12707653,3753992,12707653,3753931,12707532,3753944,12707489,3753962],[3,"일감호",12707653,3753992,12707661,3753995,12707673,3754004,12707673,3754014,12707653,3754016,12707653,3754231,12707657,3754232,12707697,3754230,12707736,3754216,12707740,3754210,12707729,3754182,12707736,3754180,12707713,3754124,12707760,3754091,12707700,3754015,12707677,3753935,12707659,3753931,12707653,3753931,12707653,3753992],[4,"",12707359,3752842,12707454,3752819,12707432,3752756,12707335,3752782,12707359,3752842],[4,"신사근린공원",12702223,3752681,12702200,3752670,12702200,3752709,12702223,3752681],[4,"",12704280,3756314,12704315,3756354,12704320,3756375,12704354,3756388,12704355,3756405,12704365,3756419,12704403,3756432,12704423,3756425,12704433,3756412,12704422,3756399,12704429,3756371,12704411,3756357,12704413,3756370,12704404,3756372,12704382,3756347,12704403,3756327,12704398,3756321,12704402,3756312,12704431,3756295,12704447,3756281,12704452,3756267,12704460,3756270,12704465,3756261,12704480,3756266,12704510,3756215,12704522,3756210,12704555,3756234,12704572,3756256,12704591,3756254,12704603,3756207,12704583,3756158,12704582,3756121,12704572,3756119,12704553,3756154,12704525,3756170,12704511,3756169,12704500,3756127,12704442,3756133,12704426,3756125,12704405,3756148,12704385,3756232,12704302,3756249,12704297,3756262,12704302,3756291,12704276,3756293,12704280,3756314],[4,"대현산공원",12702676,3755459,12702713,3755449,12702737,3755451,12702912,3755501,12702944,3755493,12703053,3755529,12703090,3755509,12703128,3755508,12703180,3755548,12703218,3755532,12703216,3755526,12703176,3755508,12703153,3755506,12703100,3755469,12703130,3755410,12703097,3755356,12703061,3755371,12703046,3755342,12703008,3755374,12702984,3755386,12702958,3755392,12702946,3755389,12702938,3755377,12702951,3755359,12702954,3755333,12702937,3755305,12702875,3755280,12702838,3755278,12702833,3755258,12702852,3755218,12702854,3755180,12702841,3755177,12702842,3755230,12702822,3755239,12702794,3755308,12702787,3755315,12702720,3755334,12702683,3755410,12702641,3755438,12702676,3755459],[4,"대현산 배수지공원",12702242,3755910,12702284,3755897,12702293,3755785,12702293,3755673,12702200,3755625,12702200,3755907,12702242,3755910],[4,"대현산 배수지공원",12702206,3755551,12702200,3755540,12702200,3755583,12702206,3755551],[4,"",12704928,3755869,12704941,3755879,12704975,3755888,12704990,3755844,12704973,3755839,12704951,3755871,12704943,3755870,12704954,3755835,12704950,3755834,12704941,3755837,12704929,3755863,12704917,3755867,12704888,3755862,12704887,3755867,12704928,3755869],[4,"",12704844,3755780,12704851,3755765,12704859,3755768,12704853,3755783,12704870,3755788,12704890,3755750,12704873,3755745,12704866,3755757,12704857,3755754,12704863,3755742,12704844,3755736,12704825,3755774,12704844,3755780],[4,"신사무궁화공원",12703179,3752440,12703215,3752438,12703214,3752394,12703177,3752395,12703179,3752440],[4,"청담근린공원",12705167,3752211,12705190,3752178,12705340,3752228,12705430,3752086,12705417,3752082,12705425,3752068,12705373,3752057,12705383,3752026,12705249,3752002,12705230,3752056,12705099,3752075,12705052,3752165,12705167,3752211],[4,"삼성목련공원",12705435,3751879,12705382,3751824,12705356,3751865,12705435,3751879],[4,"",12704568,3756464,12704582,3756461,12704615,3756500,12704654,3756500,12704657,3756495,12704649,3756484,12704631,3756479,12704639,3756441,12704624,3756434,12704626,3756423,12704571,3756416,12704562,3756381,12704529,3756375,12704535,3756428,12704568,3756464],[4,"무학봉근린공원",12702432,3756287,12702444,3756277,12702478,3756286,12702516,3756309,12702533,3756305,12702556,3756314,12702576,3756297,12702717,3756273,12702734,3756276,12702760,3756297,12702771,3756269,12702735,3756233,12702732,3756213,12702750,3756195,12702774,3756186,12702732,3756136,12702682,3756138,12702665,3756154,12702668,3756225,12702557,3756225,12702511,3756215,12702474,3756199,12702444,3756206,12702430,3756258,12702432,3756287],[4,"미소어린이공원",12702329,3756002,12702338,3756055,12702347,3756060,12702362,3756059,12702371,3756009,12702369,3755970,12702309,3755969,12702329,3756002],[4,"",12702207,3754936,12702200,3754928,12702200,3754938,12702207,3754936],[4,"광진광장",12707300,3754795,12707440,3754792,12707411,3754748,12707404,3754746,12707291,3754780,12707300,3754795],[4,"",12703687,3756117,12703680,3756194,12703691,3756201,12703718,3756197,12703756,3756200,12703767,3756117,12703795,3756066,12703712,3756059,12703664,3756099,12703662,3756116,12703687,3756117],[4,"화양동 느티나무 공원",12707193,3754670,12707206,3754652,12707222,3754650,12707220,3754631,12707167,3754622,12707154,3754667,12707193,3754670],[4,"",12703612,3755904,12703630,3755917,12703632,3755938,12703659,3755948,12703689,3755912,12703660,3755894,12703582,3755870,12703539,3755881,12703535,3755887,12703612,3755904],[4,"",12703519,3756193,12703551,3756190,12703541,3756165,12703528,3756160,12703500,3756173,12703519,3756193],[4,"",12705561,3751748,12705567,3751747,12705581,3751723,12705580,3751714,12705549,3751700,12705543,3751700,12705533,3751711,12705534,3751719,12705561,3751748],[4,"사잇길",12703998,3756484,12704059,3756495,12704061,3756491,12704061,3756486,12704007,3756472,12703967,3756453,12703956,3756456,12703920,3756445,12703916,3756435,12703912,3756453,12703998,3756484],[4,"",12704532,3751991,12704548,3751991,12704563,3751955,12704517,3751947,12704532,3751991],[4,"전진동산",12704260,3752120,12704277,3752118,12704282,3752137,12704340,3752122,12704327,3752083,12704313,3752085,12704300,3752072,12704286,3752078,12704282,3752073,12704264,3752077,12704267,3752088,12704252,3752092,12704260,3752120],[4,"성수근린공원",12705195,3754522,12705259,3754504,12705314,3754479,12705299,3754446,12705274,3754469,12705235,3754441,12705184,3754493,12705195,3754522],[3,"습지조화원",12703948,3754926,12703971,3754933,12703994,3754961,12704020,3754956,12704032,3754959,12704037,3754969,12704034,3755002,12704060,3755016,12704065,3755014,12704073,3754958,12704052,3754940,12704031,3754946,12704010,3754936,12704014,3754921,12704002,3754894,12703954,3754894,12703941,3754904,12703940,3754916,12703948,3754926],[4,"정말 어린이공원",12707831,3753343,12707859,3753323,12707834,3753302,12707796,3753313,12707831,3753343],[4,"압구정은행공원",12703171,3753095,12703185,3753055,12703103,3753037,12703089,3753077,12703171,3753095],[4,"",12703381,3753249,12703399,3753233,12703388,3753194,12703384,3753179,12703373,3753168,12703359,3753171,12703381,3753249],[4,"",12702954,3753202,12702966,3753172,12702772,3753124,12702760,3753154,12702954,3753202],[4,"",12706568,3753004,12706596,3753086,12706614,3753112,12706642,3753124,12706626,3753087,12706656,3753080,12706663,3753098,12706668,3753097,12706674,3753108,12706712,3753100,12706686,3753042,12706715,3753033,12706712,3753027,12706665,3753041,12706616,3752938,12706546,3752963,12706568,3753004],[4,"",12707555,3754322,12707551,3754322,12707569,3754354,12707583,3754360,12707656,3754342,12707666,3754293,12707632,3754256,12707586,3754263,12707543,3754277,12707555,3754322],[4,"",12707377,3753992,12707420,3753976,12707416,3753960,12707396,3753944,12707366,3753968,12707377,3753992],[4,"",12707295,3754449,12707316,3754449,12707347,3754464,12707378,3754469,12707451,3754461,12707447,3754446,12707482,3754439,12707476,3754418,12707368,3754436,12707361,3754413,12707364,3754404,12707385,3754393,12707490,3754372,12707474,3754316,12707461,3754321,12707476,3754353,12707413,3754375,12707396,3754336,12707443,3754306,12707450,3754311,12707481,3754300,12707483,3754289,12707527,3754276,12707518,3754254,12707469,3754268,12707451,3754282,12707437,3754271,12707440,3754253,12707431,3754233,12707360,3754256,12707383,3754308,12707251,3754348,12707295,3754449],[4,"",12707455,3754235,12707470,3754242,12707514,3754228,12707534,3754271,12707587,3754249,12707593,3754235,12707579,3754238,12707571,3754249,12707548,3754251,12707544,3754224,12707594,3754225,12707580,3754184,12707476,3754214,12707456,3754175,12707464,3754173,12707453,3754149,12707533,3754122,12707520,3754095,12707451,3754119,12707456,3754128,12707405,3754142,12707455,3754235],[4,"",12707753,3753981,12707766,3754011,12707761,3754025,12707796,3754018,12707814,3754021,12707826,3754038,12707826,3754049,12707816,3754060,12707787,3754075,12707786,3754095,12707805,3754101,12707843,3754102,12707890,3754086,12707898,3754057,12707896,3754032,12707986,3754028,12707989,3754062,12708066,3754067,12708029,3754035,12708021,3754040,12707985,3754022,12707935,3753981,12707778,3753958,12707752,3753959,12707753,3753981],[4,"살곶이체육공원",12704840,3755457,12704995,3755554,12705082,3755618,12705119,3755598,12705092,3755493,12705048,3755398,12704975,3755334,12704618,3755355,12704574,3755388,12704840,3755457],[4,"",12703814,3756483,12703810,3756444,12703797,3756500,12703823,3756500,12703814,3756483],[4,"",12706828,3753530,12706832,3753529,12706800,3753461,12706777,3753502,12706828,3753530],[4,"Seongsam Park",12706003,3754231,12706064,3754215,12706045,3754178,12705985,3754195,12706003,3754231],[4,"동자 어린이공원",12707435,3753222,12707462,3753219,12707448,3753174,12707421,3753182,12707435,3753222],[4,"청담도로공원",12706212,3752196,12706307,3752110,12706416,3751991,12706386,3751957,12706250,3752063,12706176,3752178,12706212,3752196],[4,"",12707595,3754990,12707614,3754984,12707623,3754968,12707645,3754960,12707640,3754952,12707632,3754955,12707617,3754930,12707625,3754927,12707610,3754902,12707577,3754912,12707552,3754911,12707595,3754990],[4,"",12707889,3754990,12707920,3754982,12707959,3754994,12708056,3755006,12708105,3755005,12708111,3754997,12708108,3754982,12708099,3754974,12707980,3754976,12707892,3754959,12707861,3754940,12707872,3754976,12707889,3754990],[4,"",12708119,3755000,12708125,3755002,12708139,3754995,12708170,3755013,12708228,3755019,12708240,3755014,12708193,3754993,12708113,3754974,12708119,3755000],[4,"",12708095,3754896,12708109,3754968,12708216,3754988,12708226,3754965,12708222,3754957,12708170,3754951,12708149,3754936,12708132,3754932,12708127,3754897,12708090,3754872,12708081,3754871,12708075,3754881,12708095,3754896],[4,"",12707988,3754971,12708003,3754965,12708008,3754950,12707995,3754926,12707984,3754919,12707937,3754959,12707988,3754971],[4,"",12707932,3754906,12707959,3754888,12707970,3754896,12707960,3754878,12707977,3754863,12707977,3754852,12707930,3754864,12707932,3754883,12707919,3754885,12707916,3754891,12707932,3754906],[3,"환경연못",12707633,3755020,12707648,3755025,12707668,3754988,12707704,3754985,12707720,3754972,12707739,3754971,12707740,3754952,12707732,3754945,12707671,3754946,12707620,3754997,12707633,3755020],[4,"",12708370,3754830,12708409,3754732,12708406,3754719,12708402,3754710,12708381,3754705,12708365,3754709,12708287,3754771,12708370,3754830],[4,"",12707844,3754920,12707850,3754920,12707900,3754883,12707917,3754858,12707912,3754853,12707839,3754901,12707844,3754920],[4,"",12707850,3754867,12707861,3754868,12707907,3754831,12707900,3754825,12707884,3754828,12707866,3754835,12707861,3754847,12707836,3754850,12707850,3754867],[4,"",12707907,3754831,12707964,3754807,12707971,3754799,12707974,3754777,12707924,3754776,12707941,3754788,12707939,3754797,12707900,3754825,12707907,3754831],[4,"",12707860,3754761,12707869,3754765,12707909,3754767,12707924,3754745,12707976,3754747,12707985,3754741,12707984,3754732,12707980,3754726,12707953,3754725,12707877,3754742,12707858,3754753,12707860,3754761],[4,"식물원",12708057,3754851,12708067,3754841,12708075,3754848,12708072,3754854,12708086,3754852,12708093,3754857,12708087,3754863,12708110,3754875,12708110,3754862,12708110,3754847,12708105,3754845,12708099,3754851,12708073,3754835,12708078,3754830,12708064,3754822,12708043,3754843,12708057,3754851],[4,"식물원",12708121,3754870,12708110,3754862,12708110,3754875,12708121,3754870],[4,"식물원",12708122,3754869,12708129,3754884,12708143,3754869,12708122,3754869],[4,"식물원",12708122,3754869,12708110,3754847,12708110,3754862,12708122,3754869],[4,"식물원",12708129,3754884,12708121,3754870,12708110,3754875,12708129,3754884],[4,"식물원",12708110,3754847,12708122,3754869,12708143,3754869,12708110,3754847],[4,"식물원",12708129,3754884,12708122,3754869,12708121,3754870,12708129,3754884],[4,"",12708109,3754816,12708117,3754820,12708151,3754811,12708178,3754788,12708179,3754780,12708119,3754785,12708107,3754805,12708109,3754816],[3,"",12707827,3754845,12707859,3754846,12707863,3754834,12707918,3754811,12707929,3754790,12707917,3754781,12707849,3754782,12707819,3754804,12707836,3754815,12707817,3754829,12707827,3754845],[4,"",12708320,3754982,12708328,3755004,12708345,3755007,12708341,3754990,12708356,3754970,12708350,3754923,12708341,3754923,12708296,3754963,12708320,3754982],[4,"",12708167,3755167,12708217,3755174,12708279,3755172,12708290,3755164,12708292,3755134,12708271,3755116,12708271,3755110,12708295,3755046,12708314,3755027,12708295,3755025,12708191,3755040,12708191,3755053,12708205,3755067,12708183,3755076,12708173,3755069,12708147,3755069,12708136,3755087,12708137,3755117,12708123,3755129,12708089,3755127,12708054,3755152,12708021,3755160,12708167,3755167],[4,"",12707899,3755130,12707931,3755109,12707927,3755103,12707891,3755105,12707848,3755096,12707826,3755098,12707899,3755130],[4,"",12707840,3755026,12707861,3755024,12707893,3755050,12707926,3755057,12707930,3755068,12707924,3755077,12707902,3755086,12707900,3755097,12707931,3755097,12707935,3755091,12707942,3755035,12707934,3755026,12707893,3755011,12707845,3754982,12707808,3755009,12707808,3755017,12707840,3755026],[4,"",12708138,3755229,12708135,3755245,12708141,3755248,12708178,3755221,12708208,3755218,12708258,3755222,12708286,3755261,12708344,3755261,12708355,3755257,12708338,3755198,12708313,3755169,12708252,3755189,12708155,3755177,12708102,3755177,12708096,3755178,12708096,3755219,12708138,3755229],[4,"",12707972,3755204,12707997,3755216,12708020,3755253,12708040,3755255,12708060,3755218,12708081,3755218,12708086,3755175,12708045,3755174,12708043,3755196,12707969,3755196,12707968,3755172,12707925,3755168,12707903,3755197,12707972,3755204],[4,"",12707869,3755140,12707853,3755194,12707874,3755198,12707897,3755191,12707914,3755163,12707898,3755145,12707828,3755115,12707822,3755125,12707869,3755140],[4,"",12708093,3754707,12708149,3754712,12708236,3754741,12708263,3754726,12708259,3754702,12708294,3754694,12708301,3754685,12708378,3754643,12708437,3754573,12708438,3754539,12708432,3754534,12708158,3754553,12708157,3754566,12708166,3754591,12708194,3754588,12708207,3754600,12708212,3754611,12708209,3754664,12708242,3754680,12708239,3754689,12708244,3754704,12708239,3754713,12708186,3754717,12708155,3754699,12708162,3754683,12708148,3754671,12708165,3754648,12708161,3754644,12708151,3754644,12708138,3754665,12708123,3754673,12708099,3754668,12708102,3754656,12708125,3754636,12708127,3754623,12708121,3754614,12708093,3754611,12708073,3754630,12708052,3754639,12708047,3754650,12708093,3754707],[4,"",12707958,3754714,12708039,3754722,12708033,3754710,12708057,3754696,12708048,3754688,12708016,3754693,12707976,3754689,12707903,3754721,12707958,3754714],[4,"",12707535,3754713,12707540,3754711,12707695,3754639,12707721,3754637,12707737,3754660,12707752,3754664,12707809,3754637,12707848,3754628,12707851,3754616,12707842,3754599,12707826,3754587,12707735,3754608,12707532,3754707,12707535,3754713],[4,"",12707554,3754903,12707578,3754907,12707607,3754898,12707710,3754900,12707729,3754888,12707728,3754878,12707718,3754871,12707649,3754869,12707639,3754863,12707636,3754845,12707644,3754833,12707680,3754819,12707712,3754831,12707746,3754834,12707772,3754791,12707793,3754771,12707876,3754725,12707878,3754716,12707862,3754716,12707788,3754744,12707781,3754742,12707745,3754694,12707737,3754694,12707727,3754703,12707752,3754742,12707752,3754751,12707736,3754764,12707720,3754767,12707709,3754761,12707696,3754739,12707699,3754730,12707718,3754720,12707719,3754703,12707699,3754702,12707653,3754718,12707646,3754714,12707633,3754732,12707642,3754779,12707659,3754801,12707653,3754812,12707600,3754841,12707563,3754804,12707502,3754808,12707500,3754815,12707554,3754903],[4,"",12707628,3755040,12707690,3755022,12707699,3755011,12707670,3755000,12707659,3755007,12707653,3755026,12707635,3755028,12707618,3755000,12707619,3754994,12707673,3754943,12707743,3754943,12707688,3754933,12707668,3754936,12707654,3754945,12707644,3754963,12707629,3754968,12707602,3754996,12707628,3755040],[4,"",12708457,3755217,12708482,3755189,12708498,3755097,12708466,3755083,12708455,3755088,12708448,3755098,12708463,3755129,12708442,3755147,12708439,3755158,12708451,3755207,12708442,3755221,12708424,3755228,12708383,3755228,12708371,3755234,12708364,3755253,12708457,3755217],[4,"",12708734,3755120,12708838,3755150,12708848,3755146,12708863,3755150,12708866,3755158,12708908,3755171,12708922,3755162,12708860,3755098,12708830,3755141,12708728,3755113,12708734,3755120],[4,"",12708897,3755223,12708915,3755218,12708917,3755208,12708901,3755195,12708815,3755168,12708803,3755170,12708800,3755186,12708897,3755223],[4,"",12708464,3754884,12708486,3754912,12708492,3754935,12708487,3754968,12708473,3754992,12708474,3755010,12708485,3755021,12708549,3755045,12708564,3755016,12708606,3755008,12708612,3755016,12708593,3755038,12708589,3755052,12708568,3755061,12708570,3755071,12708706,3755108,12708707,3755104,12708601,3755069,12708646,3754977,12708612,3754953,12708619,3754939,12708615,3754935,12708600,3754925,12708564,3754948,12708529,3754920,12708553,3754897,12708538,3754879,12708535,3754860,12708578,3754747,12708566,3754693,12708569,3754678,12708583,3754655,12708546,3754631,12708549,3754604,12708534,3754604,12708513,3754639,12708516,3754646,12708504,3754666,12708493,3754675,12708477,3754673,12708461,3754682,12708453,3754702,12708455,3754725,12708504,3754743,12708508,3754758,12708469,3754848,12708462,3754853,12708434,3754850,12708428,3754865,12708464,3754884],[4,"",12708366,3754943,12708374,3754955,12708384,3754957,12708452,3754954,12708473,3754947,12708477,3754937,12708469,3754915,12708453,3754896,12708424,3754880,12708384,3754903,12708366,3754927,12708366,3754943],[4,"",12708391,3755013,12708430,3755027,12708437,3755025,12708451,3754983,12708428,3754972,12708425,3754963,12708370,3754967,12708391,3755013],[3,"",12703237,3754372,12703264,3754375,12703291,3754345,12703304,3754313,12703322,3754306,12703331,3754291,12703369,3754308,12703384,3754295,12703397,3754295,12703431,3754274,12703438,3754264,12703383,3754271,12703354,3754289,12703323,3754275,12703316,3754280,12703312,3754305,12703260,3754313,12703253,3754334,12703223,3754344,12703222,3754359,12703237,3754372],[4,"삼성해맞이공원",12706138,3752168,12706201,3752078,12706291,3751993,12706275,3751963,12706266,3751967,12706197,3751910,12706188,3751910,12706110,3751965,12706157,3752000,12706162,3752026,12706131,3752052,12706089,3752120,12706015,3752093,12706000,3752118,12706138,3752168],[4,"청담목련어린이공원",12704976,3752324,12705015,3752301,12704993,3752276,12704954,3752296,12704976,3752324],[4,"삼성까치공원",12706044,3751856,12706092,3751826,12706093,3751816,12706040,3751820,12706044,3751856],[4,"청수근린공원",12705859,3752359,12705891,3752335,12705827,3752281,12705795,3752306,12705859,3752359],[4,"",12709111,3751925,12709135,3751922,12709155,3751866,12709023,3751829,12708989,3751896,12709111,3751925],[4,"자연학습장",12708840,3751878,12708881,3751789,12708826,3751768,12708822,3751781,12708746,3751767,12708724,3751860,12708840,3751878],[4,"청소년광장",12707455,3751885,12707462,3751883,12707465,3751893,12707474,3751892,12707479,3751909,12707512,3751903,12707507,3751887,12707516,3751886,12707510,3751866,12707519,3751864,12707521,3751845,12707505,3751848,12707493,3751830,12707443,3751845,12707455,3751885],[3,"성인 물놀이장",12706653,3752972,12706673,3752971,12706698,3752985,12706737,3752977,12706749,3752953,12706733,3752948,12706732,3752927,12706711,3752925,12706701,3752949,12706686,3752958,12706664,3752955,12706647,3752965,12706653,3752972],[4,"",12708814,3751843,12708828,3751797,12708770,3751786,12708757,3751832,12708814,3751843],[4,"",12708825,3751857,12708845,3751788,12708758,3751772,12708738,3751841,12708825,3751857],[3,"",12704955,3756359,12705214,3755837,12705233,3755788,12705246,3755735,12705255,3755468,12705167,3755296,12705169,3755284,12705179,3755276,12705002,3755330,12705052,3755345,12705083,3755377,12705173,3755654,12705179,3755711,12705164,3755823,12704968,3756251,12704843,3756500,12704881,3756500,12704955,3756359],[4,"논골새싹공원",12702517,3755742,12702526,3755640,12702496,3755640,12702487,3755742,12702517,3755742],[4,"",12703871,3755750,12703884,3755782,12703890,3755782,12703905,3755669,12703896,3755660,12703792,3755658,12703871,3755750],[4,"전관원어린이공원",12703980,3755477,12703992,3755487,12704006,3755488,12704017,3755453,12704045,3755398,12703995,3755379,12703965,3755434,12703980,3755477],[4,"금동어린이공원",12702588,3755009,12702583,3754953,12702546,3754951,12702534,3755000,12702588,3755009],[4,"",12705566,3755736,12705589,3755735,12705586,3755751,12705598,3755789,12705636,3755805,12705668,3755803,12705690,3755833,12705844,3755831,12705829,3755556,12705805,3755497,12705752,3755504,12705751,3755509,12705647,3755511,12705610,3755522,12705560,3755518,12705547,3755723,12705566,3755736],[4,"",12705356,3754200,12705299,3754165,12705259,3754200,12705356,3754200],[3,"거울연못",12704077,3754436,12704133,3754421,12704131,3754415,12704074,3754430,12704077,3754436],[4,"",12702322,3756063,12702315,3756007,12702307,3755991,12702265,3755938,12702205,3755911,12702200,3755911,12702200,3756077,12702322,3756063],[4,"세모꿀 소공원",12708178,3753871,12708198,3753877,12708185,3753865,12708171,3753815,12708121,3753835,12708178,3753871],[4,"",12707352,3752820,12707392,3752809,12707399,3752812,12707405,3752828,12707415,3752826,12707411,3752804,12707430,3752799,12707426,3752788,12707401,3752791,12707391,3752767,12707382,3752769,12707389,3752798,12707348,3752810,12707352,3752820],[4,"",12702222,3755807,12702256,3755830,12702258,3755781,12702203,3755780,12702200,3755782,12702200,3755810,12702222,3755807],[4,"잠실 한강 공원",12706802,3752031,12706820,3752032,12707106,3751986,12707271,3751966,12707832,3751874,12707985,3751857,12708128,3751846,12708307,3751844,12708482,3751854,12708884,3751906,12709030,3751933,12709161,3751969,12709200,3751983,12709200,3751862,12709150,3751845,12709129,3751827,12708964,3751772,12708711,3751733,12708455,3751709,12708175,3751702,12707833,3751746,12707284,3751842,12706791,3751862,12706768,3751994,12706779,3752019,12706802,3752031],[3,"",12705388,3755389,12705403,3755370,12705427,3755356,12705449,3755332,12705427,3755331,12705432,3755339,12705394,3755357,12705381,3755358,12705356,3755389,12705388,3755389],[3,"",12705822,3755415,12705838,3755414,12705837,3755387,12705821,3755388,12705822,3755415],[3,"",12705839,3755414,12705856,3755414,12705854,3755387,12705838,3755387,12705839,3755414],[3,"",12706097,3755193,12706161,3755159,12706155,3755153,12706091,3755187,12706097,3755193],[3,"",12706102,3755200,12706166,3755166,12706161,3755160,12706097,3755194,12706102,3755200],[3,"",12706109,3755208,12706173,3755174,12706168,3755168,12706103,3755202,12706109,3755208],[3,"",12706114,3755215,12706178,3755181,12706173,3755174,12706109,3755208,12706114,3755215],[3,"",12706121,3755222,12706185,3755188,12706179,3755182,12706115,3755216,12706121,3755222],[3,"",12706126,3755229,12706190,3755195,12706185,3755189,12706121,3755223,12706126,3755229],[3,"",12706132,3755237,12706197,3755203,12706191,3755197,12706127,3755230,12706132,3755237],[3,"",12706138,3755244,12706202,3755210,12706197,3755203,12706133,3755237,12706138,3755244],[3,"",12706189,3755305,12706254,3755272,12706248,3755265,12706184,3755299,12706189,3755305],[3,"",12706184,3755299,12706248,3755265,12706243,3755258,12706179,3755292,12706184,3755299],[3,"",12706178,3755291,12706242,3755257,12706236,3755251,12706172,3755285,12706178,3755291],[3,"",12706172,3755284,12706236,3755250,12706231,3755244,12706167,3755278,12706172,3755284],[3,"",12706166,3755277,12706230,3755243,12706225,3755236,12706160,3755270,12706166,3755277],[3,"",12706160,3755270,12706224,3755236,12706219,3755230,12706155,3755263,12706160,3755270],[3,"",12706154,3755262,12706218,3755228,12706212,3755222,12706148,3755256,12706154,3755262],[3,"",12706148,3755255,12706212,3755221,12706207,3755215,12706143,3755249,12706148,3755255],[3,"",12706251,3755378,12706315,3755345,12706310,3755338,12706245,3755372,12706251,3755378],[3,"",12706245,3755372,12706309,3755338,12706304,3755331,12706240,3755365,12706245,3755372],[3,"",12706239,3755364,12706303,3755330,12706298,3755324,12706234,3755357,12706239,3755364],[3,"",12706233,3755357,12706298,3755323,12706292,3755317,12706228,3755351,12706233,3755357],[3,"",12706227,3755350,12706291,3755316,12706286,3755309,12706222,3755343,12706227,3755350],[3,"",12706221,3755343,12706286,3755309,12706280,3755302,12706216,3755336,12706221,3755343],[3,"",12706215,3755335,12706279,3755301,12706274,3755295,12706210,3755329,12706215,3755335],[3,"",12706209,3755328,12706273,3755294,12706268,3755288,12706204,3755322,12706209,3755328],[3,"",12706303,3755441,12706367,3755407,12706362,3755401,12706298,3755435,12706303,3755441],[3,"",12706297,3755434,12706361,3755401,12706356,3755394,12706292,3755428,12706297,3755434],[3,"",12706291,3755427,12706355,3755393,12706350,3755386,12706286,3755420,12706291,3755427],[3,"",12706286,3755420,12706350,3755386,12706344,3755380,12706280,3755414,12706286,3755420],[3,"",12706279,3755412,12706343,3755378,12706338,3755372,12706274,3755406,12706279,3755412],[3,"",12706274,3755406,12706338,3755372,12706332,3755365,12706268,3755399,12706274,3755406],[3,"",12706267,3755398,12706331,3755364,12706326,3755358,12706262,3755391,12706267,3755398],[3,"",12706261,3755391,12706326,3755357,12706320,3755351,12706256,3755385,12706261,3755391],[4,"",12703503,3754578,12703618,3754681,12703631,3754684,12703644,3754675,12703605,3754444,12703595,3754435,12703574,3754430,12703509,3754451,12703405,3754486,12703386,3754504,12703503,3754578],[4,"잠원한강공원",12702232,3753192,12702258,3753189,12702315,3753228,12702395,3753302,12702497,3753381,12702688,3753452,12702828,3753480,12703020,3753479,12703137,3753485,12703397,3753430,12703429,3753419,12703534,3753335,12703792,3753252,12704067,3753190,12704275,3753132,12704600,3753031,12705076,3752919,12705071,3752895,12704817,3752955,12704510,3753036,12704122,3753154,12703534,3753296,12703016,3753439,12702916,3753450,12702856,3753448,12702716,3753423,12702580,3753364,12702480,3753286,12702293,3753071,12702247,3753012,12702200,3752943,12702200,3753173,12702232,3753192],[4,"성원어린이공원",12705020,3755038,12705035,3755021,12704991,3754996,12704977,3755016,12705020,3755038],[3,"",12705586,3756232,12705610,3756220,12705598,3756194,12705573,3756202,12705586,3756232],[3,"",12705582,3756195,12705588,3756194,12705537,3756077,12705515,3756041,12705508,3756044,12705582,3756195],[3,"",12705475,3755977,12705508,3756044,12705516,3756041,12705492,3755987,12705476,3755974,12705477,3755948,12705462,3755904,12705454,3755902,12705475,3755977],[3,"",12703665,3754236,12703679,3754242,12703689,3754240,12703696,3754228,12703688,3754217,12703677,3754216,12703662,3754228,12703665,3754236],[3,"",12703700,3754223,12703715,3754229,12703729,3754223,12703732,3754215,12703723,3754204,12703712,3754202,12703698,3754214,12703700,3754223],[3,"",12703682,3754330,12703694,3754334,12703707,3754331,12703715,3754317,12703709,3754308,12703698,3754303,12703681,3754308,12703676,3754317,12703682,3754330],[3,"",12703721,3754315,12703733,3754319,12703746,3754316,12703754,3754302,12703749,3754292,12703737,3754288,12703720,3754293,12703715,3754301,12703721,3754315],[3,"한강",12709161,3751969,12708770,3752689,12708801,3752696,12708895,3752745,12708985,3752829,12709028,3752857,12709057,3752899,12709076,3752915,12709162,3752971,12709200,3753011,12709200,3751983,12709161,3751969],[4,"응봉산 공원",12702586,3754526,12702611,3754551,12702674,3754593,12702669,3754607,12702673,3754616,12702721,3754641,12702754,3754690,12702763,3754722,12702796,3754732,12702804,3754744,12702798,3754781,12702757,3754815,12702894,3754888,12702894,3754661,12702872,3754648,12702893,3754642,12702894,3754644,12702894,3754625,12702822,3754602,12702767,3754577,12702654,3754539,12702586,3754526],[4,"응봉산 공원",12702939,3754790,12702935,3754789,12702927,3754764,12702939,3754767,12702939,3754640,12702894,3754625,12702894,3754644,12702896,3754650,12702922,3754659,12702925,3754666,12702901,3754653,12702908,3754666,12702903,3754666,12702894,3754661,12702894,3754888,12702939,3754911,12702939,3754790],[4,"응봉산 공원",12702987,3754794,12702984,3754794,12702967,3754789,12702966,3754782,12702960,3754787,12702963,3754777,12702978,3754773,12702987,3754774,12702987,3754718,12702985,3754717,12702967,3754726,12702959,3754723,12702983,3754709,12702987,3754712,12702987,3754696,12702984,3754700,12702972,3754698,12702965,3754672,12702972,3754671,12702979,3754682,12702987,3754684,12702987,3754655,12702939,3754640,12702939,3754767,12702946,3754769,12702948,3754783,12702940,3754790,12702939,3754790,12702939,3754911,12702987,3754937,12702987,3754794],[4,"응봉산 공원",12702987,3754655,12702987,3754684,12702992,3754686,12702991,3754692,12702987,3754696,12702987,3754712,12703005,3754725,12702987,3754718,12702987,3754774,12703011,3754779,12703018,3754789,12703009,3754783,12702995,3754794,12702987,3754794,12702987,3754937,12703043,3754966,12703056,3754945,12703043,3754929,12703043,3754900,12703075,3754879,12703075,3754872,12703083,3754871,12703083,3754744,12703080,3754744,12703076,3754753,12703067,3754750,12703063,3754740,12703079,3754725,12703083,3754725,12703083,3754703,12703001,3754659,12702987,3754655],[4,"응봉산 공원",12703083,3754725,12703088,3754726,12703108,3754748,12703083,3754744,12703083,3754871,12703176,3754864,12703194,3754867,12703244,3754855,12703297,3754833,12703225,3754780,12703083,3754703,12703083,3754725],[4,"",12702677,3754593,12702674,3754607,12702679,3754617,12702722,3754639,12702748,3754674,12702786,3754692,12702769,3754700,12702765,3754720,12702811,3754741,12702801,3754782,12702767,3754815,12702881,3754874,12702932,3754881,12702946,3754859,12702947,3754846,12702933,3754831,12702952,3754796,12702934,3754792,12702913,3754722,12702857,3754679,12702804,3754660,12702806,3754643,12702762,3754581,12702662,3754547,12702600,3754536,12702677,3754593],[4,"",12702966,3754897,12702981,3754892,12702987,3754856,12702956,3754849,12702946,3754878,12702966,3754897],[4,"",12702983,3754842,12703022,3754842,12703059,3754793,12703077,3754789,12703096,3754793,12703134,3754825,12703168,3754797,12703187,3754799,12703201,3754811,12703222,3754816,12703225,3754812,12703191,3754790,12703058,3754777,12703025,3754783,12703021,3754801,12702978,3754799,12702957,3754835,12702983,3754842],[4,"",12703029,3754885,12703035,3754901,12703030,3754919,12703015,3754940,12703042,3754955,12703047,3754941,12703041,3754929,12703045,3754889,12703036,3754873,12703037,3754859,12703020,3754854,12703020,3754850,12703007,3754854,12703002,3754862,12703029,3754885],[3,"어린이 물놀이장",12706747,3752995,12706786,3752984,12706748,3752978,12706741,3752983,12706747,3752995],[3,"유수 물놀이장",12706648,3752988,12706675,3753026,12706698,3753015,12706698,3753011,12706676,3753021,12706667,3753002,12706652,3752990,12706668,3752982,12706679,3752995,12706693,3753000,12706698,3752998,12706698,3752996,12706696,3752997,12706666,3752977,12706655,3752979,12706648,3752988],[3,"유수 물놀이장",12706727,3752985,12706698,3752996,12706698,3752998,12706726,3752988,12706731,3752993,12706728,3753000,12706734,3753003,12706727,3753008,12706703,3753009,12706698,3753011,12706698,3753015,12706703,3753013,12706728,3753012,12706739,3753002,12706737,3752991,12706727,3752985],[4,"",12706766,3752940,12706809,3752934,12706812,3752928,12706810,3752918,12706795,3752903,12706767,3752910,12706756,3752904,12706745,3752933,12706766,3752940],[3,"",12706363,3755513,12706427,3755480,12706422,3755473,12706358,3755507,12706363,3755513],[3,"",12706357,3755507,12706421,3755473,12706416,3755466,12706352,3755500,12706357,3755507],[3,"",12706351,3755499,12706415,3755465,12706410,3755459,12706346,3755493,12706351,3755499],[3,"",12706346,3755492,12706410,3755458,12706404,3755452,12706340,3755486,12706346,3755492],[3,"",12706339,3755485,12706403,3755451,12706398,3755444,12706334,3755478,12706339,3755485],[3,"",12706334,3755478,12706398,3755444,12706392,3755438,12706328,3755471,12706334,3755478],[3,"",12706327,3755470,12706391,3755436,12706386,3755430,12706322,3755464,12706327,3755470],[3,"",12706321,3755463,12706386,3755429,12706380,3755423,12706316,3755457,12706321,3755463],[3,"",12706414,3755576,12706478,3755542,12706473,3755536,12706409,3755569,12706414,3755576],[3,"",12706409,3755569,12706473,3755535,12706468,3755529,12706403,3755563,12706409,3755569],[3,"",12706403,3755561,12706467,3755527,12706461,3755521,12706397,3755555,12706403,3755561],[3,"",12706397,3755554,12706461,3755521,12706456,3755514,12706392,3755548,12706397,3755554],[3,"",12706391,3755547,12706455,3755513,12706449,3755507,12706385,3755541,12706391,3755547],[3,"",12706385,3755540,12706449,3755506,12706444,3755500,12706380,3755534,12706385,3755540],[3,"",12706378,3755532,12706443,3755499,12706437,3755492,12706373,3755526,12706378,3755532],[3,"",12706373,3755526,12706437,3755492,12706432,3755485,12706368,3755519,12706373,3755526],[3,"",12706474,3755647,12706538,3755613,12706532,3755607,12706468,3755641,12706474,3755647],[3,"",12706468,3755640,12706532,3755606,12706527,3755600,12706463,3755634,12706468,3755640],[3,"",12706462,3755633,12706526,3755599,12706520,3755592,12706456,3755626,12706462,3755633],[3,"",12706456,3755626,12706520,3755592,12706515,3755586,12706451,3755619,12706456,3755626],[3,"",12706450,3755618,12706514,3755584,12706509,3755578,12706444,3755612,12706450,3755618],[3,"",12706444,3755611,12706508,3755578,12706503,3755571,12706439,3755605,12706444,3755611],[3,"",12706438,3755604,12706502,3755570,12706496,3755563,12706432,3755597,12706438,3755604],[3,"",12706432,3755597,12706496,3755563,12706491,3755557,12706427,3755591,12706432,3755597],[3,"",12706526,3755709,12706590,3755676,12706584,3755669,12706520,3755703,12706526,3755709],[3,"",12706520,3755703,12706584,3755669,12706579,3755662,12706515,3755696,12706520,3755703],[3,"",12706514,3755695,12706578,3755661,12706573,3755655,12706508,3755688,12706514,3755695],[3,"",12706508,3755688,12706572,3755654,12706567,3755648,12706503,3755682,12706508,3755688],[3,"",12706502,3755681,12706566,3755647,12706561,3755640,12706497,3755674,12706502,3755681],[3,"",12706496,3755674,12706560,3755640,12706555,3755633,12706491,3755667,12706496,3755674],[3,"",12706490,3755666,12706554,3755632,12706548,3755626,12706484,3755660,12706490,3755666],[3,"",12706484,3755659,12706548,3755625,12706543,3755619,12706479,3755653,12706484,3755659],[3,"",12706636,3755842,12706701,3755808,12706695,3755802,12706631,3755835,12706636,3755842],[3,"",12706631,3755835,12706695,3755801,12706690,3755795,12706626,3755829,12706631,3755835],[3,"",12706625,3755827,12706689,3755793,12706683,3755787,12706619,3755821,12706625,3755827],[3,"",12706619,3755820,12706683,3755787,12706678,3755780,12706614,3755814,12706619,3755820],[3,"",12706613,3755813,12706677,3755779,12706672,3755773,12706607,3755807,12706613,3755813],[3,"",12706607,3755806,12706671,3755772,12706666,3755766,12706602,3755800,12706607,3755806],[3,"",12706601,3755798,12706665,3755764,12706659,3755758,12706595,3755792,12706601,3755798],[3,"",12706595,3755792,12706659,3755758,12706654,3755751,12706590,3755785,12706595,3755792],[3,"",12706586,3755781,12706650,3755747,12706645,3755741,12706581,3755775,12706586,3755781],[3,"",12706580,3755774,12706645,3755740,12706639,3755734,12706575,3755768,12706580,3755774],[3,"",12706574,3755766,12706638,3755733,12706633,3755726,12706569,3755760,12706574,3755766],[3,"",12706569,3755760,12706633,3755726,12706627,3755719,12706563,3755753,12706569,3755760],[3,"",12706562,3755752,12706626,3755718,12706621,3755712,12706557,3755746,12706562,3755752],[3,"",12706557,3755745,12706621,3755711,12706615,3755705,12706551,3755739,12706557,3755745],[3,"",12706550,3755738,12706614,3755704,12706609,3755697,12706545,3755731,12706550,3755738],[3,"",12706545,3755731,12706609,3755697,12706603,3755691,12706539,3755724,12706545,3755731],[4,"",12702314,3752724,12702334,3752697,12702287,3752674,12702267,3752701,12702314,3752724],[4,"",12703426,3751795,12703425,3751800,12703490,3751811,12703493,3751803,12703503,3751805,12703508,3751790,12703376,3751770,12703370,3751783,12703426,3751795],[4,"",12706072,3753166,12706431,3753000,12706428,3752996,12706067,3753160,12706072,3753166],[3,"중랑천",12707112,3755817,12706867,3755575,12706679,3755357,12706621,3755306,12706595,3755253,12706482,3755107,12706414,3755034,12706353,3754990,12706294,3754964,12706192,3754942,12706111,3754942,12706070,3754952,12706065,3754947,12706049,3754957,12706004,3754962,12705994,3754970,12705921,3754986,12705375,3755153,12705333,3755163,12705311,3755162,12705274,3755177,12705053,3755228,12704844,3755253,12704753,3755276,12704715,3755269,12704687,3755274,12704608,3755270,12704427,3755242,12704237,3755224,12704129,3755202,12703991,3755151,12703874,3755080,12703681,3754939,12703399,3754669,12703233,3754541,12703198,3754503,12703163,3754475,12702776,3754242,12702759,3754220,12702755,3754182,12702769,3754158,12702796,3754137,12702516,3754147,12702200,3754119,12702200,3754179,12702410,3754320,12702448,3754301,12702476,3754312,12702480,3754321,12702529,3754358,12702522,3754325,12702514,3754325,12702513,3754320,12702521,3754320,12702522,3754310,12702529,3754320,12702548,3754313,12702559,3754332,12702567,3754367,12702579,3754325,12702578,3754312,12702585,3754302,12702612,3754317,12702621,3754333,12702698,3754390,12702705,3754403,12702754,3754439,12702764,3754460,12702799,3754483,12702827,3754497,12702925,3754523,12702965,3754546,12703003,3754552,12703057,3754572,12703065,3754566,12703121,3754597,12703325,3754761,12703642,3755055,12703796,3755143,12703888,3755188,12703972,3755218,12704017,3755225,12704063,3755247,12704222,3755296,12704356,3755319,12704641,3755355,12705002,3755330,12705320,3755239,12705362,3755252,12705397,3755292,12705405,3755288,12705398,3755276,12705419,3755267,12705435,3755276,12705441,3755273,12705439,3755257,12705449,3755253,12705461,3755266,12705473,3755259,12705441,3755210,12705616,3755145,12705951,3755051,12706031,3755034,12706096,3755032,12706131,3755012,12706164,3755009,12706209,3755017,12706252,3755034,12706276,3755048,12706292,3755066,12706293,3755080,12706362,3755127,12706494,3755283,12706436,3755316,12706445,3755330,12706508,3755298,12706733,3755557,12706872,3755703,12706914,3755737,12707130,3755945,12707203,3756041,12707307,3756224,12707307,3756074,12707289,3756042,12707214,3755933,12707112,3755817],[3,"중랑천",12707307,3756074,12707307,3756224,12707463,3756500,12707543,3756500,12707307,3756074],[4,"서울숲",12703285,3754495,12703555,3754391,12703566,3754359,12703528,3754261,12703545,3754251,12703585,3754341,12703591,3754336,12703570,3754252,12703613,3754242,12703625,3754373,12703684,3754363,12703846,3754310,12703851,3754341,12703673,3754394,12703652,3754416,12703702,3754701,12703738,3754827,12703759,3754858,12703808,3754844,12703755,3754740,12703763,3754727,12703923,3754693,12703934,3754710,12704160,3754650,12704123,3754559,12704311,3754508,12704193,3754244,12704108,3754267,12704105,3754245,12704378,3754177,12704394,3754151,12704343,3753846,12704332,3753814,12704233,3753835,12704119,3753886,12703927,3753948,12703752,3754026,12703132,3754252,12703082,3754291,12703081,3754327,12703285,3754495],[4,"서울숲",12703799,3754886,12703824,3754914,12703989,3755032,12704180,3755112,12704191,3755112,12704226,3754949,12704233,3754882,12703974,3754848,12703948,3754853,12703923,3754830,12703804,3754863,12703798,3754874,12703799,3754886],[4,"",12704007,3752128,12704016,3752105,12704108,3752129,12704106,3752116,12704007,3752089,12703993,3752124,12704007,3752128],[4,"",12703082,3754337,12703095,3754354,12703284,3754498,12703553,3754394,12703586,3754332,12703567,3754245,12703615,3754242,12703635,3754366,12703661,3754365,12703849,3754305,12703855,3754337,12703657,3754397,12703650,3754414,12703712,3754764,12703736,3754828,12703760,3754854,12703786,3754853,12703817,3754843,12703763,3754740,12703770,3754714,12703746,3754695,12703724,3754655,12703731,3754597,12703771,3754591,12703820,3754652,12703919,3754642,12703941,3754635,12703938,3754632,12704079,3754597,12704104,3754656,12704151,3754645,12704114,3754560,12704199,3754536,12704183,3754496,12704260,3754474,12704236,3754415,12704156,3754435,12704159,3754447,12704145,3754454,12704139,3754438,12704116,3754438,12704065,3754450,12704091,3754509,12704043,3754514,12704034,3754500,12704063,3754489,12704052,3754469,12704012,3754481,12704027,3754517,12703972,3754546,12703893,3754552,12703877,3754540,12703874,3754526,12703891,3754518,12703924,3754447,12704058,3754447,12704059,3754425,12704049,3754424,12704047,3754359,12704101,3754340,12704082,3754307,12704181,3754280,12704192,3754264,12704187,3754249,12704106,3754269,12704096,3754244,12704234,3754205,12704233,3754194,12704216,3754192,12704207,3754184,12704199,3754160,12704227,3754135,12704268,3754116,12704319,3754062,12704315,3754054,12704248,3754082,12704248,3754113,12704199,3754141,12704175,3754180,12703995,3754240,12703998,3754248,12703686,3754352,12703662,3754334,12703645,3754268,12703654,3754252,12703642,3754230,12703649,3754216,12703715,3754192,12703706,3754174,12703872,3754118,12703889,3754123,12703927,3754117,12703937,3754124,12703965,3754124,12703979,3754146,12704027,3754130,12704049,3754171,12704066,3754170,12704023,3754090,12703957,3754113,12703936,3754080,12703947,3754055,12704063,3753996,12704102,3753919,12704104,3753898,12704096,3753886,12704043,3753920,12703982,3753999,12703894,3754040,12703789,3754047,12703741,3754071,12703512,3754132,12703480,3754147,12703469,3754161,12703431,3754168,12703363,3754162,12703105,3754262,12703086,3754277,12703076,3754298,12703082,3754337],[4,"",12702404,3753071,12702200,3752792,12702200,3752832,12702383,3753079,12702404,3753071],[4,"",12709137,3756086,12709112,3756196,12709025,3756183,12708967,3756200,12708988,3756230,12708972,3756398,12709000,3756409,12708997,3756439,12708944,3756477,12708894,3756465,12708853,3756485,12708856,3756500,12709200,3756500,12709200,3756058,12709137,3756086],[3,"탄천",12706678,3751881,12706676,3751927,12706655,3751976,12706591,3752055,12706813,3752032,12706775,3752015,12706769,3751986,12706812,3751700,12706712,3751700,12706678,3751881],[3,"한강",12702516,3754147,12702796,3754137,12702821,3754130,12703022,3754112,12703231,3754076,12703343,3754047,12703724,3753931,12704209,3753758,12704487,3753699,12705220,3753496,12705229,3753491,12705233,3753465,12705272,3753453,12705298,3753468,12705471,3753425,12705664,3753359,12706168,3753094,12706396,3752992,12706600,3752916,12706977,3752810,12707645,3752680,12707861,3752654,12708022,3752649,12708141,3752663,12708616,3752680,12708702,3752693,12708722,3752687,12708770,3752689,12709161,3751969,12709030,3751933,12708884,3751906,12708482,3751854,12708264,3751843,12708128,3751846,12707832,3751874,12707271,3751966,12707106,3751986,12706820,3752032,12706591,3752055,12706455,3752137,12706431,3752148,12706382,3752153,12706361,3752164,12706327,3752205,12706282,3752244,12706167,3752314,12705810,3752491,12705676,3752585,12705445,3752790,12705334,3752850,12705241,3752879,12705222,3752908,12705106,3752934,12705094,3752923,12705076,3752919,12704933,3752949,12704600,3753031,12704275,3753132,12704067,3753190,12703792,3753252,12703534,3753335,12703429,3753419,12703397,3753430,12703137,3753485,12703020,3753479,12702828,3753480,12702688,3753452,12702497,3753381,12702395,3753302,12702315,3753228,12702258,3753189,12702232,3753192,12702200,3753173,12702200,3754119,12702516,3754147],[4,"",12704391,3752531,12704435,3752523,12704440,3752498,12704385,3752511,12704391,3752531]]};

;

/* js/stations.js */
// 서울특별시 교통정책지원시스템(TAIMS), 지하철역_GEOM (역사마스터), 공공누리 제1유형.
// https://t-data.seoul.go.kr/dataprovide/trafficdataviewfile.do?data_id=36
// 2026-12-17 확인. 성수동에 있는 역을 추출하고 환승역을 묶어 역명과 노선명을 정리했다.
// [역명, 위도, 경도, 노선]. 대표 역 좌표이며 출구·운행 정보는 포함하지 않는다.
globalThis.Alley = globalThis.Alley || {};
globalThis.Alley.stations = [
  [
    "성수역",
    37.544581,
    127.055961,
    "2호선"
  ],
  [
    "서울숲역",
    37.543617,
    127.044707,
    "수인분당선"
  ],
  [
    "뚝섬역",
    37.547184,
    127.047367,
    "2호선"
  ]
];

;

/* js/places.js */
// 서울 열린데이터광장 일반음식점 인허가 https://data.seoul.go.kr/dataList/OA-16094/S/1/datasetView.do
// 서울 열린데이터광장 휴게음식점 인허가 https://data.seoul.go.kr/dataList/OA-16095/S/1/datasetView.do
// 영업 상태 기록 3건 이상이 있는 80m 격자 중심에서 고른 가상 A~H의 위치 [위도, 경도].
// 실제 업소, 현재 영업 여부, 참여 의사 또는 실제 신청 수를 나타내지 않는다.
globalThis.Alley = globalThis.Alley || {};
globalThis.Alley.places = {
  "성수역": [[37.544686,127.057366],[37.546129,127.054652],[37.543246,127.05465],[37.546126,127.060083],[37.544689,127.051935],[37.542523,127.059175],[37.549733,127.053749],[37.539643,127.051026]],
  "서울숲역": [[37.544691,127.044693],[37.541808,127.044691],[37.54397,127.046503],[37.546854,127.042884],[37.541086,127.047406],[37.546853,127.045599],[37.547576,127.039263],[37.543968,127.051934]],
  "뚝섬역": [[37.546853,127.046505],[37.548294,127.049221],[37.545412,127.046504],[37.550457,127.045602],[37.546851,127.051936],[37.547575,127.042884],[37.549012,127.054654],[37.541806,127.050123]]
};

;

/* js/buildings.js */
// © OpenStreetMap contributors, ODbL 1.0 — https://www.openstreetmap.org/copyright
// 성수동 건물 일부. 높이(dm), 지상 층수, 경·위도 차이의 순서. 누락은 0. tools/build_buildings.py
globalThis.Alley=globalThis.Alley||{};
globalThis.Alley.roofs={"source":"2026-12-16T21:21:18Z","offset":[127000000,37000000],"scale":1000000,"items":[[420,10,44007,548050,35,-232,280,27,-35,231],[0,0,46762,543127,-75,-200,424,-149,80,260,-273,76],[460,11,53355,545647,-47,-105,236,-67,48,105],[0,0,47023,548553,-226,95,287,202,29,-18,34,-192],[450,12,44802,542948,97,-28,23,50,814,-230,-116,-257,-912,258],[460,11,53424,541873,-406,-322,404,-320,406,321],[0,0,44371,545516,-702,187,167,377,698,-175],[0,0,42512,545795,-60,-9,-54,-24,-40,-26,-65,-56,-59,-113,-6,-55,18,-50,38,-41,28,-11,65,-2,44,19,59,42,32,32,40,81,16,54,0,44,-25,84],[1715,45,42862,545665,-91,-57,126,-127,15,-36,-2,-46,-43,-86,139,-44,68,134,63,25,87,-25,43,93,-90,26,6,13,-42,12,-9,46,-34,21,-59,-3,-25,-17,-62,-20],[0,0,42169,545790,117,26,82,5,144,-26,67,-31,55,-36,59,-47,78,-73,91,57,-160,125,-81,46,-77,33,-70,15,-96,14,-103,3,-130,-22],[1715,45,42145,545879,24,-89,-199,-34,-41,-20,-36,-36,-36,-88,-143,38,57,137,-28,51,-87,26,43,93,89,-27,6,14,42,-13,44,31,44,-1,42,-33,6,-25,22,-40,9,-7],[0,8,53560,544705,152,292,413,-135,-151,-292],[0,0,53766,544573,-54,-120,382,-110,56,116],[0,0,53967,545061,-60,-119,220,-69,60,119],[640,14,54204,544990,-191,-375,113,-36,-23,-45,119,-38,214,420],[0,2,53302,545013,-56,-111,345,-108,53,109],[0,0,55450,544059,-493,149,-161,-321,496,-155],[0,0,52372,545148,158,355,419,-125,-188,-353,-66,26,56,179,-37,13,-86,-165],[480,18,52834,543798,112,83,278,-238,62,46,107,-92,-161,-118,136,-116,-98,-71,-241,206,85,61],[0,0,49489,543204,130,120,406,-271,-135,-127],[0,0,49855,543528,101,138,471,-217,-100,-138],[0,0,49969,542848,170,-84,247,310,318,-158,94,118,-315,157,113,142,302,-150,107,135,-466,232,-216,-272,-327,163,-79,-100,317,-158],[117,0,49861,543909,158,-78,-249,-319,-159,78],[450,17,50057,541851,291,303,413,-249,-122,-127,-230,139,-169,-177],[370,14,50514,541615,107,-71,178,167,-112,74],[430,16,50159,542207,122,-67,65,73,-123,67],[0,0,48515,543196,-138,-334,267,-70,138,334],[0,0,47094,543624,444,-69,61,54,701,-235,517,-205,102,141,-263,100,48,95,298,-94,49,122,-341,90,29,78,296,-88,51,117,-388,105,-130,-329,-120,44,142,351,-332,78,-134,-352,-91,25,35,55,-81,31,15,41,54,16,35,54,2,50,-42,60,-78,28,-71,-5,-58,-28,-35,-91,27,-71,-22,-70,-138,46,139,315,-512,132,-61,-108,391,-102,-38,-76,-442,116,-45,-111,468,-106,-63,-92,-407,32],[0,0,53178,544764,146,-41,-152,-331,-145,42],[0,0,54250,544490,210,-66,129,261,183,-55,73,155,-385,124],[0,0,54790,544625,71,152,259,-83,-194,-411,-170,49,137,261],[0,3,53157,544828,-167,73,44,81,42,-14,65,120,113,-38],[0,0,53308,545029,107,207,138,-45,-107,-207],[0,0,53719,545005,58,118,173,-57,-58,-118],[490,11,52173,545213,159,354,189,-53,-162,-354],[0,0,52107,545617,-148,-349,208,-54,51,112,-78,23,106,230],[0,0,54796,543887,-174,-349,292,-93,175,349],[0,0,53341,544501,83,174,334,-102,-142,-296,-116,35,59,123],[0,0,53234,544464,278,-80,-28,-63,-279,80],[0,3,53559,545469,76,170,152,-46,-77,-167],[0,0,53836,545382,44,93,160,-46,67,141,116,-41,-109,-236],[0,0,54471,545948,-89,-201,9,-21,105,-31,18,39,-51,16,-4,14,77,164],[0,0,54263,545485,99,209,122,-36,-26,-55,-39,12,-73,-155],[0,3,54260,545475,-92,-194,174,-53,50,105,-85,26,41,89],[0,0,53569,546634,297,-263,-6,-60,21,-34,33,-33,51,-18,74,6,56,21,82,48,148,-118,100,77,-127,112,75,84,27,44,19,43,3,35,-3,35,-13,35,-27,28,-32,21,-41,7,-43,-6,-43,-13,-212,239],[0,0,54146,545936,148,-136,51,-22,119,266,-150,55,-65,-99,-54,16],[0,0,38554,547391,637,-155,-71,-182,-637,155],[0,0,37989,547915,-212,-528,653,-165,74,185,-412,104,137,343],[0,0,38298,547537,33,127,33,18,166,7,250,-119,5,-35,-55,-85,-18,-17,-40,-8,-353,85],[116,0,50554,545072,339,282,56,-42,117,97,212,-61,-297,-247,133,-100,50,45,125,-94,-276,-228],[560,13,50232,545576,-98,-228,473,-128,99,228],[0,0,52341,544490,34,-32,113,75,-34,33],[0,3,43896,548154,402,-8,42,60,-8,205,-206,37,3,-63,-290,-4],[0,0,55059,544446,-83,-170,535,-165,88,176],[0,0,47683,539806,119,-82,-91,-101,-105,61],[580,15,55192,539919,-150,41,32,72,-225,62,220,508,370,-106],[0,7,44112,540881,209,-41,47,152,93,-18,23,76,-301,59],[450,17,44297,540278,-56,-106,471,-156,56,105],[680,25,45721,540371,-53,-99,251,-84,46,86,55,-18,138,260,-134,45,-132,-248],[590,22,44914,540059,-54,-108,484,-152,23,46,104,-33,201,401,-109,35,-170,-340],[540,20,44602,540789,-52,-119,386,-167,73,126],[650,24,44280,540710,-125,-233,-22,7,-35,-71,234,-84,49,91,-94,32,116,217],[620,23,45110,540535,-50,-95,232,-78,17,33,243,-82,48,90,-247,83,-15,-28],[0,0,49004,546259,34,-147,22,-33,57,-18,31,56,-27,7,-9,11,-26,105],[340,9,49120,546349,55,-17,-25,-50,68,-23,-21,-57,-77,25,6,17,-162,50,10,20,-43,120,199,-56],[0,0,49309,546441,-33,-73,-328,94,33,73],[450,10,54038,544149,148,288,531,-172,-71,-139,54,-17,-77,-150],[0,0,54461,543551,-51,-117,114,-32,51,118],[0,0,54406,543426,-52,-118,115,-31,51,117],[0,0,54352,543302,-51,-117,114,-31,51,117],[0,0,54290,543176,-38,-82,108,-32,39,81],[0,0,54243,543079,-53,-115,114,-31,52,117],[0,0,54156,542949,-64,-122,142,-43,58,122],[0,0,53261,545074,83,183,-198,55,-81,-185],[0,0,53823,545626,-43,-103,225,-60,44,104],[0,0,53891,545674,64,134,330,-92,12,-18,-71,-150,-124,36,11,27],[0,0,54013,546042,114,-56,105,132,-114,57],[0,0,54353,545225,69,134,210,-68,-68,-134],[0,0,54575,545155,57,132,214,-59,-57,-131],[0,0,54829,545147,70,145,306,-93,94,193,130,-40,-163,-338],[0,0,54846,545249,34,70,314,-96,58,124,-627,188,-89,-191],[0,0,46381,547693,-109,-208,2143,-707,109,208],[0,0,55071,544990,-99,-212,2200,-647,99,213],[0,0,53947,545856,-174,56,18,35,174,-57],[0,0,53063,546140,417,310,237,-222,-288,-194,-116,67,-42,-27],[0,0,52597,546818,-207,-200,290,-183,198,195],[0,0,52232,546394,108,199,314,-166,-112,-135],[0,0,54304,543586,132,-35,-49,-109,-134,35],[0,0,54249,543467,139,-33,-36,-75,-136,35],[0,0,54205,543386,139,-34,-36,-75,-136,35],[0,0,54163,543306,138,-34,-36,-75,-135,35],[0,0,54127,543213,138,-34,-35,-75,-136,35],[0,0,54086,543125,139,-34,-49,-85,-127,40],[0,0,54039,543028,129,-37,-92,-162,-122,35],[0,0,54160,543637,116,-30,-47,-91,-113,30],[0,0,53893,543079,128,-37,-91,-162,-120,29],[0,0,53937,543166,108,-37,-33,-65,-112,29],[0,0,53980,543252,107,-37,-39,-68,-106,32],[0,0,54022,543336,108,-36,-39,-69,-106,33],[0,0,54064,543419,108,-36,-39,-69,-106,33],[0,0,54108,543513,107,-37,-39,-68,-106,32],[0,0,54009,543659,115,-30,-47,-91,-112,31],[0,0,53966,543555,106,-35,-37,-71,-106,35],[0,0,53928,543474,107,-36,-38,-70,-106,35],[0,0,53891,543390,106,-35,-37,-71,-106,36],[0,0,53850,543304,106,-35,-37,-71,-106,35],[0,0,53804,543213,106,-36,-38,-71,-106,36],[0,0,53883,543701,106,-35,-41,-95,-111,31],[0,0,53837,543590,107,-35,-38,-71,-106,35],[0,0,53800,543506,106,-35,-37,-71,-106,35],[0,0,53768,543420,107,-35,-38,-71,-106,35],[0,0,53728,543338,106,-35,-38,-71,-106,36],[0,0,53689,543256,106,-35,-37,-71,-106,35],[0,0,53765,543117,104,-33,-84,-167,-104,33],[0,0,53646,543157,104,-33,-84,-167,-104,33],[0,0,53728,543727,111,-39,-45,-85,-112,36],[0,0,53681,543617,109,-34,-38,-65,-102,33],[0,0,53647,543536,106,-36,-35,-75,-93,27,3,48],[0,0,53632,543439,82,-27,-30,-64,-109,33,28,39],[0,0,53550,543370,130,-44,-47,-79,-138,59],[0,0,53537,543253,90,-30,-42,-81,-92,28],[0,0,53461,543302,74,-26,-55,-86,-103,39],[0,0,53489,543145,87,-28,-54,-110,-92,26],[0,0,53164,543129,254,-87,57,107,-255,85],[0,0,53141,543128,80,136,-89,31,-72,-142],[0,0,52908,543324,191,-53,-50,-109,-157,47,-21,33],[0,0,52226,543708,-43,48,-93,-50,41,-48],[0,0,52352,544091,142,-213,153,78,-142,198],[0,0,52065,543605,-69,-43,-34,31,-6,50,87,-5],[0,0,51859,543500,-30,117,65,10,36,-129,-16,-13],[0,0,51922,543567,21,11,36,-41,-34,-28],[0,0,51815,543670,58,8,9,-45,50,7,-18,86,-107,-14],[0,0,51742,543928,52,-209,119,15,-52,213],[630,23,46832,549286,95,-283,138,31,-95,286],[630,23,46945,549480,25,-98,421,70,-28,96],[630,20,46743,549929,92,-348,117,25,-99,343],[630,23,46910,550128,14,-84,311,54,-17,78],[630,20,47511,549446,107,-348,120,29,-106,350],[630,20,47111,548916,32,-109,503,87,-28,101],[630,23,46290,549261,32,-101,436,96,-22,92,184,42,-17,82,-191,-31,-6,-101],[630,18,46641,550434,78,-311,120,25,-78,309],[630,20,47363,549954,106,-350,120,25,-106,353],[0,0,47621,549968,89,-314,138,28,-96,309],[0,0,47766,549503,124,-405,110,37,-121,393],[1440,45,44591,539367,48,55,-91,54,-94,-127,43,-24,-31,-30,-15,10,-77,-60,170,-142,140,103,93,-21,7,26,37,-10,19,68,-118,31,-13,-28],[1500,47,45278,539080,-36,61,-104,-36,91,-128,48,17,18,-36,-19,-5,26,-83,241,45,-43,148,70,53,-24,18,28,21,-64,47,-93,-66,24,-22],[1570,47,44425,538686,-30,35,-127,-71,-10,-14,0,-25,72,-91,60,28,58,-55,18,7,11,-11,-3,-20,8,-19,28,-20,37,-2,36,12,41,26,-22,23,59,31,29,-25,27,9,21,16,31,48,-3,26,-34,38,31,17,-39,78,-20,15,-28,3,-30,-8,-13,17,-87,-31,-16,20],[1540,46,45357,538455,45,22,-78,106,-16,9,-33,1,-119,-49,30,-50,-74,-41,7,-15,-14,-8,-25,5,-25,-5,-27,-21,-5,-29,11,-30,30,-34,31,15,34,-48,-34,-21,9,-22,18,-18,57,-28,33,-1,51,24,19,-25,102,24,20,15,6,21,-8,25,23,8,-32,71,26,12],[0,0,49220,546126,-35,-68,111,-37,35,68],[620,22,46995,547846,563,-208,84,143,-563,208],[650,23,47697,547976,334,-132,215,343,-133,53,-133,-212,-201,79],[620,22,47855,547552,334,-115,171,311,-133,45,-109,-198,-201,70],[0,0,44577,542155,977,-318,-142,-275,-977,318],[390,11,57030,543514,-50,-116,161,-44,50,116],[600,15,53206,544352,-104,-233,1088,-337,110,233],[550,12,54338,543999,-129,-293,388,-112,94,208,-69,26,33,74],[0,0,52401,544389,343,248,208,-190,-332,-256],[0,0,41135,547481,-35,-70,95,-30,35,70],[0,0,46461,540472,124,229,157,-54,-140,-258,-119,40,16,30],[0,0,47618,540412,-27,-51,160,-53,-163,-310,-126,42,-13,-26,-132,44,174,329,-69,23,64,122,-875,291,53,101,406,-134,19,36,298,-98,-20,-38,429,-142,-53,-102,-181,60,-34,-64],[0,0,42922,546371,-39,-91,134,-32,39,88],[0,0,42958,546452,-28,-66,128,-36,29,72],[0,0,42877,546259,-23,-70,67,-13,-5,-17,56,-12,29,87],[0,0,43098,546397,-43,-120,133,-35,20,39,-27,18,31,61],[0,0,43009,546139,26,82,149,-36,-12,-58,13,-6,-13,-25,-44,7],[0,0,63253,544071,74,-20,70,-11,71,-3,78,6,34,-111,-64,-13,-68,-7,-68,1,-68,9,-74,18,-76,31,9,31,-62,11,-3,-10,-397,128,16,73,27,66,38,63,49,57,51,46,60,42,62,33,-217,73,103,194,287,-95,-33,-62,88,-17,89,20,4,-42,98,-6,16,40,142,-48,-13,-25,203,-69,-94,-39,-21,-43,-98,34,-104,18,-106,2,-105,-14,-74,-20,-77,-32,-63,-36,-56,-43,-69,-76,244,-75,12,55,34,55,51,42,29,14,31,9,121,15,54,-2,59,-14,44,-26,17,-21,10,-23,-3,-43,-25,-42,-46,-40,-68,-32,-65,-19,-85,-10,-66,18],[0,0,57380,544699,154,-25,-112,-284,-72,11,-56,49],[0,0,57488,544388,206,-63,156,326,-205,62],[620,19,57776,545616,-321,-768,462,-122,322,769],[340,9,57157,545365,111,-19,-113,-413,-180,55],[0,0,56375,545408,-95,-192,217,-67,95,192],[0,0,56618,545175,372,-100,84,197,-120,33,19,44,-101,27,-20,-48,-150,41],[0,0,57927,544283,-34,-73,217,-64,34,72],[0,0,58161,544860,-77,-172,14,-43,187,-58,36,79,-148,45,19,42,110,-22,39,73],[0,0,58388,544826,-63,-145,177,-70,68,149],[0,0,58030,544543,74,-23,-100,-204,-74,22],[0,0,58148,544545,-117,-241,127,-39,118,241],[0,0,58218,544356,78,-23,-44,-95,-79,23],[0,0,58361,544450,-96,-219,115,-32,96,219],[0,0,58501,544410,-96,-219,114,-32,96,219],[0,0,58673,544368,-97,-219,115,-31,96,219],[0,0,58792,544333,-96,-219,114,-32,96,220],[0,0,58921,544298,-97,-219,115,-32,96,219],[0,0,59040,544264,-107,-246,100,-27,75,172,66,14,20,45],[0,0,58895,543991,-32,-69,202,-75,24,57],[0,0,59260,543899,-36,-75,320,-98,37,75],[0,0,59367,544178,-46,-20,-88,-186,128,-38,101,216],[0,0,59470,544138,-50,-100,214,-68,50,101],[0,0,59747,543998,-89,-171,473,-155,90,171],[0,0,60364,543871,-174,-349,217,-68,66,13,159,320],[0,0,60615,543484,-40,-84,177,-53,40,84],[0,0,60690,543610,-48,-114,194,-51,48,114],[0,0,60806,543763,-68,-28,-40,-90,174,-50,60,132],[530,11,60997,543675,-119,-263,292,-83,81,180,-180,51,38,83],[450,10,61661,543424,-120,-279,165,-45,120,280],[0,0,61769,543147,-49,-107,62,-18,50,107],[0,0,61810,543188,-11,-22,55,-16,-14,-32,110,-32,26,54],[0,0,61891,543413,-91,-196,100,-29,91,196],[570,14,61061,544125,-114,-241,724,-214,113,241],[0,0,61848,543876,-105,-231,205,-58,105,230],[0,0,62073,543824,-121,-274,104,-29,73,165,70,-20,48,109],[0,0,62019,544124,-93,-199,326,-96,93,199],[0,0,59835,544359,-78,-175,337,-95,79,175],[0,0,60254,544357,-115,-242,202,-61,115,242],[0,0,59454,544478,-101,-224,257,-73,62,139,87,-25,39,86],[0,0,59356,544965,-198,-403,172,-53,197,404],[0,0,58619,544786,-131,-250,324,-102,106,225,114,-34,176,360,-87,35,-114,-24,-83,-48,-88,-103,-168,46],[0,0,58262,545047,335,-90,-65,-151,-335,90],[0,0,62195,543330,-42,-14,-35,-80,53,-14,45,102],[0,0,62295,543301,-30,-58,453,-144,30,59],[0,0,62691,542832,-25,-50,-60,19,55,112,220,-68,-30,-62],[0,0,62858,543060,-77,-170,107,-30,76,169],[0,0,62701,542996,91,-27,-34,-72,-91,27],[0,0,62418,543025,225,-69,-50,-108,-192,59,5,10,-34,9],[0,0,62083,543177,350,-101,-73,-153,-79,24,-14,-30,-73,21,20,42,-198,56],[520,9,63288,542916,-44,-92,-93,28,-85,-178,282,-84,129,270],[700,12,63814,542455,-338,105,60,113,70,-23,103,195,329,-101,-147,-268],[0,0,62114,544307,148,-47,51,102,161,-51,74,147,-308,98],[0,0,61947,544618,-99,-192,239,-77,99,192],[0,0,61577,544508,211,-66,90,178,-211,66],[0,0,61306,544820,-106,-215,342,-106,60,124,-178,55,45,91],[0,0,61343,544959,-38,-73,356,-116,178,343,-331,107,-54,-13,-47,-81,187,-70,48,-56,-61,-118],[640,13,61701,544748,736,-229,136,274,-233,73,-40,-34,-483,150],[0,0,60682,544224,-150,-308,99,-30,150,308],[0,0,60566,544261,-150,-309,99,-30,150,308],[440,10,60605,544514,-89,-191,-256,75,144,311,549,-161,11,-28,-45,-98],[0,0,59898,544813,-81,-161,215,-68,80,160,-38,12,-11,-22,-101,32,11,23],[0,0,59665,544886,-75,-180,190,-50,76,180],[0,0,59594,544652,-47,-107,140,-39,-25,-58,209,-57,72,165],[430,9,60053,545597,-275,-539,458,-148,115,225,-154,50,160,314],[0,0,60386,545444,-113,-217,287,-94,113,218],[0,0,60741,545443,-149,-307,91,-31,135,312],[0,0,60830,545290,-100,-197,186,-59,99,197],[0,0,61093,545341,-118,-263,121,-38,80,179,71,-15,-45,103],[0,0,61172,544923,-46,-89,-128,41,-108,-213,-139,45,154,302],[0,0,60462,545123,-100,-217,163,-47,99,217],[0,0,58819,545750,104,-30,21,44,174,-51,-199,-430,680,-197,142,306,-408,119,112,243,-55,16,27,57,-202,58,-58,-124,-157,46,55,120,-136,39],[0,0,58802,545975,-116,-240,-140,41,-28,-61,248,-72,128,301],[0,0,58708,546053,-46,1,-77,-166,64,-19,81,177],[0,0,58746,546050,-20,-40,177,-54,19,41],[0,0,61779,545870,-250,-520,762,-231,100,207,-435,131,151,313],[0,0,62365,545626,-105,-211,81,-25,105,211],[0,0,62474,545586,-105,-210,81,-25,104,211],[0,0,62589,545538,-100,-189,180,-59,32,62,240,-79,67,127],[0,0,62966,545645,-50,-98,-300,95,-43,-84,445,-142,81,158,-19,34],[0,0,62561,545763,-68,-140,82,-25,68,140],[0,0,62306,545721,-126,-253,69,-21,125,253],[0,0,62260,546563,-250,-570,257,-71,249,570],[0,0,62567,546401,-215,-479,674,-191,216,479],[0,0,61274,545441,129,-40,-30,-62,-129,40],[0,0,61314,545509,129,-40,-30,-62,-129,40],[0,0,61368,545611,122,-34,-42,-92,-129,40],[0,0,61182,545557,125,-38,-44,-90,-125,39],[0,0,60712,545682,168,-53,-28,-56,-59,19,-34,-68,-109,35],[0,0,60290,546040,412,-118,138,303,-412,119],[0,0,60977,546200,-58,-120,-85,25,-42,-88,189,-57,100,209],[0,0,61115,546183,-115,-230,229,-72,115,230],[0,0,60760,545982,-64,-130,117,-37,64,131],[0,0,60898,545952,-79,-157,123,-39,79,157],[0,0,60690,545800,43,-14,-50,-101,-43,13],[0,0,60640,545680,43,-13,-49,-102,-43,13],[0,0,60407,545672,173,-56,98,191,-173,56],[0,0,60318,545873,-52,-99,148,-48,52,98],[0,0,60212,546038,365,-105,9,-20,-23,-52,-382,111],[0,0,59696,545926,282,-82,55,123,-281,81],[0,0,59467,546163,291,-95,-48,-92,-213,70,-57,-109,-78,26],[0,0,59569,546323,-68,-150,518,-148,68,151],[0,0,59468,546435,-143,-296,-179,54,-69,-143,281,-89,225,441],[0,0,59043,546171,-42,-99,73,-19,44,96],[0,0,58787,546268,-44,-76,12,-58,98,-25,44,84,-97,39],[0,0,59027,546564,-44,-22,-185,-267,14,-38,97,-37,204,331],[0,0,59138,546530,-65,-128,285,-91,65,128],[290,11,59184,546707,184,-90,63,81,422,-205,95,122,-465,226,55,72,-141,69],[320,12,60206,546762,-129,-187,-53,23,-80,-118,214,-92,86,125,-52,22,124,180],[0,0,56428,544163,-60,-140,457,-133,29,73,-40,87],[470,11,57077,543833,-49,-122,199,-54,26,56,76,-22,29,67],[0,0,56876,543350,-75,-187,246,-62,75,187],[0,0,57272,543500,-76,-179,154,-41,76,179],[0,0,56515,543743,-49,-112,252,-69,27,62,-15,60],[0,0,56285,543796,-33,-75,212,-60,34,75],[0,0,56310,543591,-31,-77,104,-25,30,77],[0,0,56526,543530,-68,-157,170,-47,69,156],[540,9,56704,544768,-35,-73,69,-20,-42,-75,309,-88,15,97,81,180,-12,3,14,36,-129,42,-25,-56,10,-3,-53,-113,-128,36,6,11],[0,0,56516,545029,-46,-95,92,-29,-107,-220,146,-45,154,316],[460,12,55540,545222,-95,-204,610,-179,95,204],[0,0,56242,545118,-106,-258,214,-55,-24,-59,46,3,124,303],[0,0,64465,546410,-43,8,-44,-3,-40,-13,-34,-22,-22,-30,-11,-34,4,-35,16,-32,29,-26,37,-19,801,-246,99,208],[0,0,63970,546884,-219,-506,350,-96,219,507],[0,0,63792,546786,-50,-111,90,-25,49,110],[410,10,63287,547030,-113,-219,-170,55,-100,-196,556,-179,213,415],[0,0,62227,546912,-50,-115,165,-45,50,115],[0,0,61635,547352,-147,-314,551,-162,147,313],[0,0,60667,547424,115,-160,200,-38,56,250,-210,40],[0,0,60550,547638,94,-139,109,46,-95,140],[0,0,61130,547263,-41,-85,353,-92,36,91],[380,9,61193,547961,-120,-419,308,-56,120,420],[490,10,61552,547933,-99,-375,275,-48,132,368],[420,14,60770,547945,-22,-87,-90,-47,72,-88,103,20,-14,-56,259,-40,34,143,-251,38,24,100],[0,0,59184,543411,-58,-126,-18,6,0,16,-40,10,-54,-116,-154,47,-46,-96,8,-24,352,-108,161,348],[0,0,59383,543308,-113,-245,577,-168,114,245],[0,0,60060,543037,-120,-246,90,-27,120,246],[0,0,60121,543153,-35,-82,171,-47,36,82],[0,0,60252,542740,19,-47,115,-36,134,273,195,-60,48,98,-12,29,-339,96],[0,0,60713,542784,-84,-188,286,-80,46,103,-209,59,38,85],[0,0,60845,542874,-83,-188,185,-52,83,189],[0,0,61465,542753,-157,-354,272,-81,161,357],[0,0,61125,542853,-157,-354,272,-81,161,357],[0,0,61867,542610,-115,-240,191,-58,115,240],[0,0,62082,542539,-60,-131,259,-74,59,131],[0,0,62009,542348,-59,-131,258,-74,59,131],[0,0,62897,542316,195,-48,-168,-379,-202,61],[0,0,62601,542409,280,-79,-103,-230,-280,79],[0,0,62505,542164,-59,-131,258,-74,60,131],[0,0,63537,541712,-457,152,91,172,457,-153],[0,0,63389,542172,-30,-57,208,-71,31,57],[0,0,58712,543587,-51,-103,194,-59,50,102],[0,0,58629,543420,-108,-195,188,-65,107,196],[0,0,57575,543354,-98,-210,226,-68,99,213],[0,1,57832,543212,-46,-89,292,-97,46,88],[420,10,57496,543120,-133,-293,300,-89,60,127,-58,16,82,163],[0,0,58284,542891,-34,-71,272,-83,34,71],[0,0,58171,542709,-95,-186,265,-86,95,187],[0,0,58748,542649,-94,-197,774,-231,-16,-35,150,-48,44,98,-76,22,59,134],[0,0,58836,543016,-128,-265,330,-98,125,267],[0,0,59154,542875,-105,-225,795,-239,-13,-31,80,-24,133,266],[0,0,60143,542524,-92,-195,261,-78,92,195],[0,0,60426,542567,-45,-96,83,-24,-96,-209,160,-46,141,304],[0,0,60653,542140,-162,-328,266,-83,162,328],[0,0,60908,541999,-115,-231,224,-70,115,230],[0,0,60751,542474,292,-90,-127,-262,-156,48,93,192,-136,42],[0,0,61048,542277,-115,-231,224,-70,115,230],[0,0,61368,542280,-156,-312,156,-48,155,312],[0,0,61638,542149,-149,-297,232,-73,150,297],[0,0,61469,541820,258,-78,-47,-98,-258,77],[0,0,61461,541672,-84,-161,227,-75,62,118,-36,63],[0,0,61908,542050,-133,-278,228,-69,133,279],[0,0,62197,542027,-160,-344,336,-99,66,142,-176,52,94,202],[0,0,61757,541714,-80,-172,105,-31,-25,-52,85,-25,105,224],[0,0,61964,541646,-100,-190,127,-42,101,190],[0,0,62107,541599,-51,-125,86,-22,51,125],[0,0,62217,541589,-79,-165,160,-48,78,165],[0,0,62409,541537,-90,-190,127,-37,89,189],[0,0,62623,541488,-111,-176,110,-44,111,176],[0,0,62106,541394,-10,-21,-80,23,-27,-60,271,-75,35,80],[0,0,62320,541334,273,-86,-33,-66,-47,-23,-243,77],[0,0,62551,541895,-102,-227,179,-50,101,227],[0,0,62683,541665,122,-39,-25,-49,-122,39],[0,0,62631,541600,-23,-49,151,-43,22,48],[0,0,56766,543120,-64,-210,246,-46,64,209],[0,0,57050,542801,-124,-284,133,-36,124,283],[0,0,56589,542548,-22,-53,201,-53,22,53],[0,0,56566,542472,-22,-53,201,-53,22,53],[0,0,56464,542395,-82,-205,261,-66,82,206],[0,0,56825,542495,-55,-123,204,-58,55,124],[0,0,57115,542358,-60,-130,262,-76,-69,-149,159,-46,129,279],[0,0,57554,542234,-83,-183,44,-12,15,33,140,-40,-82,-180,101,-29,150,329],[0,0,57865,542092,-47,-96,282,-86,46,96],[0,0,57959,542255,-56,-116,236,-70,55,116],[0,0,57630,542434,-79,-154,97,-32,79,154],[0,0,57749,542396,-79,-154,98,-31,79,154],[0,0,57863,542357,-79,-154,98,-32,79,154],[0,0,58194,542329,120,-36,19,39,-6,19,-107,32],[0,0,58039,542429,-76,-152,227,-71,38,75,-78,25,38,76],[0,0,58408,542332,-123,-268,143,-41,123,268],[0,0,58568,542286,-123,-268,143,-42,123,268],[0,0,58792,542138,-94,-197,94,-29,95,197],[0,0,58986,542100,-20,-43,-73,22,-83,-172,140,-42,103,215],[0,0,59177,542096,-117,-246,112,-33,116,246],[0,0,59327,542049,-63,-122,410,-132,62,121],[0,0,58193,541854,-68,-149,38,-49,242,-70,37,83,-156,45,46,101],[0,0,58320,541925,-40,-83,213,-65,41,83],[0,0,58467,541647,-34,-69,284,-88,34,69],[0,0,58935,541850,-144,-268,195,-66,18,33,55,-19,127,235],[0,0,59212,541775,-176,-368,162,-48,104,218,258,-78,72,150],[0,0,59466,541492,-102,-207,63,-20,51,32,82,166],[0,0,59887,541883,-41,-83,204,-63,41,82],[0,0,59825,541778,-44,-102,133,-36,19,45,36,-10,-9,-20,31,-9,-11,-24,66,-17,43,101],[0,0,60098,541702,-103,-229,86,-24,104,228],[0,0,60202,541673,-103,-229,86,-24,104,228],[0,0,59767,541644,238,-72,-48,-99,-238,72],[0,0,59647,541421,-62,-123,145,-46,62,123],[0,0,59819,541362,-54,-115,67,-20,54,116],[0,0,60174,541380,-80,-176,108,-31,80,176],[0,0,60287,541344,-80,-176,109,-31,80,177],[0,0,60511,541296,-29,-66,133,-37,29,66],[0,0,60597,541447,-66,-137,117,-35,65,138],[0,0,60718,541358,-36,-72,125,-40,36,72],[0,0,60897,541345,-65,-123,120,-40,6,12,86,-28,78,151,-101,33,-21,-39],[0,0,60972,541563,-65,-142,85,-25,66,142],[0,0,60814,541609,-72,-151,116,-35,72,151],[0,0,60699,541647,-36,-76,93,-28,36,77],[0,0,60591,541676,-36,-76,93,-28,36,77],[0,0,60440,541712,-121,-252,100,-30,121,251],[0,0,60672,541244,340,-94,-35,-80,-221,61,-36,-82,-119,33],[0,0,60585,541061,342,-114,-40,-77,-56,-22,-305,102],[0,0,60447,541176,-7,-14,-83,24,-30,-63,91,-26,-40,-85,80,-23,76,161],[0,0,61276,541249,-83,-164,198,-63,83,164],[0,0,61090,541089,-46,-92,95,-30,46,93],[0,0,61192,541054,-46,-92,95,-29,45,92],[0,0,61307,541034,-66,-114,199,-72,66,114],[0,0,61183,540831,-36,-76,176,-51,35,76],[0,0,61691,541215,-117,-243,134,-40,117,242],[0,0,61865,541183,-121,-261,156,-54,132,262],[0,0,62099,541207,-156,-337,199,-58,155,337],[0,0,62324,541150,-34,-62,179,-62,34,62],[0,0,61978,540796,-104,-226,273,-79,105,226],[0,0,61878,540835,-111,-233,90,-27,111,233],[0,0,61730,540889,-76,-171,130,-37,77,171],[0,0,61523,540945,-105,-197,180,-60,104,197],[0,0,61371,541448,-54,-16,-69,-136,254,-81,83,164],[0,0,56767,541965,-34,-89,91,-21,34,89],[0,0,56730,541844,-72,-150,64,-19,71,150],[0,0,56352,542079,-41,-96,119,-32,41,96],[0,0,56267,541989,-80,-193,418,-109,80,193],[0,0,56223,541752,469,-120,-16,-41,-469,120],[0,0,56197,541695,-36,-88,465,-120,36,88],[0,0,56161,541595,-36,-88,465,-119,36,87],[0,0,56260,541455,-41,-94,276,-76,42,94],[0,0,56215,541305,-41,-94,276,-77,42,94],[0,0,56042,541239,-42,-105,84,-22,43,105],[0,0,56431,541114,-53,-120,61,-17,53,120],[0,0,56350,541138,-53,-119,61,-17,53,119],[0,0,56229,541170,-48,-103,92,-27,48,103],[0,0,56761,541399,353,-110,-68,-139,-83,26,28,56,-271,85],[0,0,56953,541458,-42,-84,202,-64,42,84],[390,11,57410,541757,-142,-277,554,-177,141,295],[0,0,56872,541730,259,-69,-47,-111,-259,68],[0,0,56933,541855,200,-67,-54,-100,-200,67],[0,0,57188,541389,-88,-178,243,-75,87,178],[0,0,57377,541124,278,-81,63,21,81,174,-326,94],[0,0,57872,541156,-40,-73,45,-16,71,29,16,28],[0,0,57923,541267,-48,-94,128,-41,48,93],[0,0,58125,541566,135,-41,-28,-58,-92,27,-36,-76,-90,27,49,101],[0,0,58283,541511,-66,-131,156,-49,66,130],[0,0,58500,541448,-38,-85,131,-37,38,86],[0,0,58662,541410,-66,-142,178,-51,31,67,-83,24,34,75],[0,0,59012,541240,-70,-141,132,-42,70,141],[0,0,59195,541238,-83,-164,156,-50,83,165],[250,9,58225,541070,-36,-66,-132,34,-190,-45,-63,-78,242,-86,46,52,150,-44,18,-59,234,-78,51,84,-47,62,-93,81,-69,25,34,52,-37,53],[0,0,58896,540983,-289,-146,108,-151,195,110,239,-60,57,41,39,96],[0,0,59004,540682,-50,-16,-38,-65,167,-61,54,93],[490,12,59424,540917,-32,-70,197,-64,28,-20,-272,-149,87,-112,465,221,-81,102,-42,21,-318,86],[0,0,59248,540570,-37,-86,146,-52,33,73,-126,75],[0,0,59822,540668,-368,-192,50,-60,92,48,35,-21,264,138],[0,0,59894,540548,52,-66,-234,-113,-51,66],[0,0,59555,541016,93,-26,-32,-71,-136,39,26,56,43,-12],[0,0,59572,541134,-53,-12,-28,-61,149,-43,39,85],[0,0,59714,541076,207,-68,-84,-161,-208,68],[0,0,59947,541011,-74,-149,117,-37,74,149],[0,0,59972,540472,53,-71,-135,-63,-53,71],[0,0,59934,540332,77,-98,92,-33,38,19,-115,163],[0,0,60075,540359,45,-64,96,43,-45,64],[0,0,59980,540499,45,-64,96,42,-45,64],[0,0,60125,540552,45,-64,95,42,-45,64],[0,0,60177,540480,45,-64,96,43,-45,64],[0,0,60066,540622,45,-64,96,42,-45,64],[0,0,60510,540374,49,-61,-25,-35,-59,-25,-55,75],[0,0,60444,540222,43,-50,-15,-40,-34,-15,-108,29,-7,9],[0,0,60270,540243,-97,-51,21,-25,52,-19,72,38],[0,0,60298,540271,54,-69,103,50,-54,69],[0,0,60601,540507,-90,-49,87,-100,58,85],[0,0,60607,540520,-79,94,-80,17,-63,-33,113,-135],[0,0,60072,540841,-38,-71,166,-55,18,33,41,-14,11,9,12,-4,14,28],[0,0,60515,540840,-51,-104,310,-96,38,79,-17,35],[0,0,60886,540656,-67,-143,118,-34,67,143],[0,0,61043,540610,-67,-144,118,-34,66,143],[0,0,61197,540625,-39,-77,234,-74,39,77],[0,0,60823,540407,180,-244,184,86,-94,128,-36,-9,-26,36,-42,-20,-55,75],[0,0,60755,540281,127,-187,111,47,-126,187],[0,0,60656,540278,-103,-193,101,-34,104,193],[0,0,60758,540138,-57,-113,227,-72,14,29,-78,122],[0,0,60907,540090,64,-124,440,144,-64,123],[0,0,61107,539977,54,-100,326,110,-54,100],[0,0,61228,539866,28,-54,57,-22,223,72,-45,89],[0,0,61462,539809,-103,-39,153,-44],[0,0,61516,539803,59,-79,102,48,-59,79],[0,0,61680,539762,-74,-49,54,-51,57,-7,45,30],[0,0,61524,540531,-54,-115,61,-18,14,28,115,-34,41,87],[0,0,61721,540476,-53,-110,93,-28,117,12,33,69],[0,0,61453,540386,375,-116,-24,-50,-375,116],[0,0,61945,540400,-93,-178,19,-50,121,-39,113,215],[0,0,61454,540226,99,-156,235,93,-38,61,-133,-53,-60,96],[0,0,61673,539912,48,-74,108,45,-49,74],[0,0,61748,539795,50,-64,134,65,-49,64],[0,0,62237,540324,-58,-24,-49,-98,51,-16,108,6,47,103],[0,0,62386,540262,-42,-90,291,-86,43,90],[0,0,62521,540097,97,-32,-98,-189,-68,88],[0,0,62181,539837,101,-121,78,40,-101,122],[0,0,62090,539788,101,-122,79,41,-102,121],[0,0,62295,539699,46,-43,58,77,-12,13],[0,0,62282,539688,-77,-50,66,-64,53,73],[0,0,62228,539553,-58,-38,33,-50,61,59],[0,0,62092,539688,-54,-34,126,-128,54,34],[0,0,62321,539908,121,-126,60,75,-97,101],[0,0,62367,540024,-103,-54,32,-39,103,55],[0,0,62324,540080,-103,-55,32,-38,103,54],[0,0,62202,540143,31,-43,-41,-18,23,-33,91,42,-54,75],[0,0,61959,540036,40,-59,101,43,-40,59],[0,0,61836,539983,40,-59,101,43,-40,59],[0,0,62074,539958,42,-47,98,55,-31,34,-21,7],[0,0,61830,539724,115,-102,76,40,-103,113],[0,0,61931,539786,39,-46,53,28,-39,46],[0,0,61954,539593,55,-56,77,47,-55,56],[0,0,62014,539498,130,-127,50,80,-101,99],[0,0,62772,540567,-55,-117,97,-29,55,117],[0,0,62713,540434,-23,-51,-168,48,-38,-83,254,-72,61,133],[0,0,62611,540634,-62,-128,100,-30,61,127],[0,0,62393,540711,-141,-283,93,-30,72,144,120,-37,69,139],[0,0,62546,540835,-69,-113,161,-62,69,113],[0,0,62836,540964,-75,-138,106,-36,-85,-157,120,-40,159,294],[0,0,62948,541095,-51,-89,82,-30,-21,-38,106,-38,72,127],[0,0,63105,541261,-93,-169,160,-56,93,169],[0,0,63429,541655,-113,-191,65,-24,113,191],[0,0,63063,541772,-65,-23,-12,-23,131,-42,31,62],[0,0,62965,541694,-44,-87,131,-42,44,87],[0,0,62684,541003,-50,-89,128,-46,51,88],[0,0,62660,541181,-76,-142,179,-60,76,143],[0,0,63170,541743,-60,-125,97,-29,60,124],[0,0,55138,543732,-121,-260,127,-37,121,260],[720,17,55355,543776,-171,-367,658,-193,171,368],[0,0,55734,543049,118,-38,35,70,-21,33,-85,28],[0,0,55729,543013,-39,-81,106,-32,39,82],[0,0,55609,543056,-39,-81,106,-32,39,82],[0,0,55484,543094,-39,-82,106,-31,39,81],[0,0,55360,543131,-39,-82,106,-32,39,82],[0,0,55237,543163,-39,-81,106,-32,39,82],[0,0,55290,543273,-44,-96,102,-29,44,95],[0,0,55408,543239,-43,-95,102,-30,44,96],[0,0,55529,543197,-39,-82,106,-32,39,82],[0,0,55663,543177,-49,-101,85,-26,48,101],[0,0,55138,543327,-39,-82,106,-32,39,82],[0,0,55084,543218,-38,-82,106,-32,38,82],[0,0,54959,543255,-39,-82,106,-31,39,81],[0,0,54842,543290,-39,-82,105,-32,40,82],[0,0,54730,543329,-39,-81,106,-32,39,82],[0,0,54782,543436,-38,-82,106,-32,38,82],[0,0,54900,543399,-38,-81,106,-32,38,82],[0,0,55018,543363,-39,-82,106,-31,39,81],[0,0,54687,543480,-58,-14,-39,-80,121,-37,52,107],[0,0,54591,543377,-49,-93,13,-27,79,-26,59,113],[0,0,54941,542962,-135,-301,104,-30,135,302],[0,0,55066,542916,-30,-66,137,-38,-67,-149,104,-29,96,214],[0,4,55344,542838,-141,-284,168,-53,63,128,204,-63,77,157],[0,0,55676,542857,-36,-78,90,-27,36,78],[0,0,55572,542888,-36,-78,90,-26,36,77],[0,0,55464,542921,-37,-78,90,-27,37,78],[0,0,55346,542960,-37,-77,90,-27,37,78],[0,0,55227,542997,-37,-77,90,-27,37,78],[0,0,55100,543032,-37,-78,90,-26,37,77],[0,0,54986,543067,-37,-77,90,-27,37,78],[0,0,54533,543077,-34,-70,217,-66,33,70],[0,0,54635,543169,-36,-78,90,-26,36,77],[0,0,54754,543130,-36,-77,90,-27,36,78],[0,0,54505,543227,117,-33,-43,-99,-24,-6,-99,27],[680,25,55848,545724,-51,-100,487,-156,51,100],[680,25,55884,546321,-169,-366,150,-44,169,367],[420,16,55788,546872,-145,46,-94,-191,145,-45],[680,25,56096,546347,537,-144,53,123,-538,144],[570,21,56565,545991,-132,-267,470,-146,51,103,-308,95,81,164],[0,0,56956,545504,-26,-58,149,-47,28,59],[0,0,57054,545658,-55,-165,243,-47,55,170],[0,0,57086,545832,-40,-151,256,-42,40,151],[0,0,57428,545910,-130,18,-27,-117,127,-22],[0,0,57477,546087,-131,23,-35,-125,133,-21],[0,0,57191,546250,-295,-255,73,-54,296,255],[0,0,57052,546479,-334,-286,126,-92,333,285],[0,0,57236,546264,76,-14,-7,-31,180,-38,66,203,-40,6,7,19,-36,7,-6,-20,-86,17,-16,-60,-28,5,-17,-50,-78,15],[0,0,57461,546711,-72,-178,152,-38,72,177],[450,17,56798,546895,-42,-93,525,-148,42,93],[450,17,56180,547074,-42,-93,525,-148,42,93],[680,25,56357,547609,-42,-93,525,-148,42,93],[590,22,57046,547410,-42,-93,525,-148,42,93],[680,25,56672,548132,-116,38,-210,-409,116,-38],[430,16,55904,548317,-44,-92,418,-125,44,93],[0,0,55699,548499,-248,-518,135,-41,248,518],[0,0,55383,547856,-228,-470,375,-199,248,573],[430,16,55752,547300,-44,-103,246,-67,45,103],[680,25,56099,547484,-77,-184,141,-37,77,185],[450,17,55922,547742,-45,-103,246,-67,45,103],[650,24,56810,547257,-77,-184,141,-37,77,185],[540,20,57491,547025,-77,-184,141,-37,77,184],[510,12,57221,547905,-103,-147,589,-260,103,147],[0,0,56927,548002,-82,-165,131,-41,83,164],[0,0,58170,546718,-174,-248,534,-247,173,251],[0,0,58542,547267,-344,-481,536,-239,193,279,54,-26,131,188,-52,20,13,21],[0,0,58564,547449,698,-217,-58,-106,-652,205,-20,-37,-42,13],[0,0,58112,547548,-44,-162,394,-63,46,152],[0,0,58068,547386,-41,-164,391,-65,44,166],[0,0,57819,546328,-62,-144,109,-29,62,144],[0,0,57978,546266,-103,-238,225,-61,103,239],[0,0,58239,546173,-41,-99,261,-68,41,99],[0,0,58240,546028,272,-78,-9,-20,-49,14,-67,-148,-224,64],[0,0,57750,545725,275,-75,-25,-58,-275,75],[0,0,57780,545797,275,-75,-25,-58,-276,75],[0,0,57725,546095,-53,-204,125,-21,53,204],[0,0,59197,547466,-52,-93,200,-70,51,93],[0,0,58994,547931,-234,-375,328,-128,234,374],[0,0,58217,547877,-55,-202,265,-83,39,178,-137,75],[0,0,58286,548223,-27,-173,103,-21,76,179],[0,0,58468,548552,-66,-23,-35,-68,161,-52,55,107],[0,0,58544,548252,48,-20,14,21,158,-67,-158,-235,-154,66,12,17,-52,22],[0,0,58860,548331,-330,-516,246,-99,330,516],[0,0,59206,548344,-125,-339,433,-84,159,29,134,58,24,32,-147,43,30,67,121,13,41,32],[0,0,58338,548421,-42,-180,159,-23,41,18,8,34,-58,8,29,123],[0,0,59588,547822,-84,-150,108,-38,84,151],[0,0,59216,547498,101,-37,50,84,157,-59,60,101,-257,97],[0,0,59807,547678,-223,-344,166,-67,223,344],[0,0,60082,547639,194,-358,-180,-109,185,-105,284,165,-310,466],[0,0,59472,547193,87,-41,-115,-150,396,-190,122,161,52,-25,46,60,105,-50,87,115,-229,109,-50,-66,-411,196],[0,0,60511,547181,-133,-83,60,-60,86,-22,59,147],[0,0,60472,547000,-73,-45,63,-38,55,57],[600,15,57246,548058,575,-232,61,163,144,161,-276,116,-61,-79,-307,93],[0,0,57682,548529,-97,-213,330,-94,97,212],[0,0,57896,548699,-66,-159,225,-59,45,108,-34,65],[0,0,57321,548841,-63,-161,315,-77,63,160],[0,0,56966,548299,-63,-136,94,-27,62,136],[0,0,56628,548607,-79,-176,101,-28,78,176],[0,0,56405,548447,-35,-72,235,-72,35,72],[0,0,55976,549027,-58,-100,103,-37,57,100],[0,0,55469,548831,-41,-84,206,-64,51,22,35,71,-70,22,-10,-20],[0,0,39187,541695,-234,-413,281,-100,240,404],[0,0,39474,541586,280,-108,-131,-218,-281,104],[2000,49,43599,545185,111,-136,-191,-97,95,-117,184,94,104,-127,132,67,-310,380],[2000,49,43273,544342,104,-125,-194,-102,102,-123,191,99,104,-125,132,69,-311,373],[1570,33,44110,544562,-47,-492,305,-18,48,491],[0,0,44358,543988,-22,-268,-308,16,23,269],[0,0,41744,543288,-20,-47,82,-22,-76,-179,-74,20,-56,-131,237,-63,23,54,-101,27,35,83,117,-32,93,220],[510,13,46113,543519,367,-171,237,320,-368,171],[600,15,46392,544305,-104,-379,312,-54,104,379],[0,10,46072,544970,-86,-197,138,-38,-31,-72,707,-195,52,118,-710,195,66,152],[0,10,45452,544540,-49,-123,427,-105,32,83,90,-23,79,201,-120,30,-63,-161],[0,10,45256,544054,-36,-93,596,-149,29,71,83,-21,123,310,-149,38,-114,-288],[0,0,45138,544764,-45,-92,241,-74,45,92],[0,0,45081,544418,-1,-115,98,0,0,115],[0,0,45139,544547,-37,-95,130,-33,38,96],[0,0,46694,545028,-46,-101,419,-119,46,101],[0,0,46626,545122,491,-139,43,94,-491,140],[0,0,46814,545603,-107,-263,425,-114,102,254],[0,0,47429,544930,-191,-494,317,-77,190,494],[0,0,47694,544609,-95,-221,277,-75,116,267,-83,22,-20,-46],[514,19,47736,545793,-261,-239,137,-93,100,92,126,-87,55,50,482,-330,97,89,-477,327,-56,-52,-151,103,65,60],[620,16,48071,546275,352,-335,116,71,244,64,-102,225,-228,-54,-139,174],[400,10,48209,546712,-51,-114,149,-42,-21,-46,200,-57,-22,-49,90,-25,93,209],[520,19,49693,540880,71,-407,154,-142,334,-95,200,446,-147,36,-137,-316,-248,70,-74,425],[0,0,49515,541462,16,-128,223,17,-16,129],[290,10,49463,541760,54,-261,138,18,-17,84,316,-185,52,56,-384,225,-17,81],[0,0,49639,542217,-131,-123,202,-135,-48,-45,161,-107,93,88,-149,99,86,81],[0,0,50780,540494,33,121,665,-140,123,111,-53,43,186,138,146,-115,-212,-185,-156,-115],[0,0,51019,541258,-69,-265,106,-12,414,-305,193,155,-536,413],[0,0,51620,540432,121,-104,-54,-40,239,-206,157,115,-238,206,-56,-41,-121,105],[740,24,51364,541646,-1,-92,56,-1,-2,-175,279,-2,2,168,68,0,1,99],[880,29,51774,541341,-1,-93,56,0,-2,-175,278,-2,3,168,67,-1,2,100],[620,20,52156,540994,-1,-93,56,0,-2,-175,278,-2,3,168,68,-1,1,100],[620,21,52552,541498,-2,-97,38,-1,-3,-124,230,-3,3,151,33,14,-53,73,-32,-16],[620,21,52183,541633,-2,-66,329,-6,2,64,-73,2,3,124,-186,3,-4,-122],[876,20,52014,542902,-282,-212,568,-434,268,229],[370,9,60684,546746,-106,-205,457,-149,106,206],[0,0,61547,546357,-84,-173,242,-74,84,174],[0,0,61470,546405,48,94,328,-107,51,98,-567,185,-100,-192],[330,10,61165,546596,-105,-206,198,-64,48,94,-111,36,57,112],[0,0,61279,546341,-47,-102,164,-48,47,102],[0,0,60945,546878,-81,-162,387,-121,81,162],[380,10,64220,547434,-184,-377,488,-145,190,382],[0,0,62719,547867,-171,-328,366,-120,171,328],[0,0,63181,547746,-80,-156,403,-111,75,158],[0,0,62767,547324,-138,-308,480,-135,138,309],[0,0,62435,547325,-109,-220,266,-82,25,49,-195,61,84,170],[0,0,62309,547082,-46,-94,217,-67,-47,-97,62,-19,93,190],[0,0,65979,547011,-107,-187,424,-153,107,187],[580,21,55066,535201,118,283,134,-35,-182,-436,-909,239,64,152],[370,13,54169,535404,-41,-98,-333,88,41,98],[0,0,41195,543726,-67,-150,-169,47,66,150],[0,0,38898,545504,70,-36,-47,-86,-16,-96,-110,-26,-26,35,26,102,26,54,35,33],[0,0,52664,547594,-195,-168,92,-68,196,168],[0,0,45188,548298,136,-98,254,223,-136,97],[0,0,44032,546672,-65,-126,184,-42,11,123],[0,0,44330,541582,40,85,63,28,238,-71,-23,-47,34,-13,-22,-55,-190,62],[430,14,44317,541280,468,-114,36,93,-468,115],[510,17,44890,541362,455,-134,44,87,-447,138],[210,9,44771,541046,452,-143,47,93,-452,143],[510,17,45284,541070,434,-127,-14,-28,223,-65,37,81,-221,64,17,35,-435,127],[510,17,45980,541007,164,-44,-16,-37,238,-65,41,93,-230,61,21,45,-175,46],[0,0,45440,541242,369,-110,48,101,-368,110],[0,0,47586,540871,423,-126,62,17,51,121,-132,45,-29,-60,-327,94],[0,0,48304,540690,228,-53,41,93,-228,53],[640,16,48810,541557,-186,-439,305,-82,48,113,-58,15,90,211,-118,31,49,116],[0,0,49542,541052,12,-81,155,13,-11,82],[0,0,53949,539417,-56,123,255,73,39,-85,-136,-39,17,-38],[520,13,54172,539873,121,-277,480,132,-121,276],[0,0,53902,539218,307,-78,52,129,-181,46,-22,-54,-82,21,-53,-11],[0,0,51573,539596,-24,-59,31,-8,-19,-48,601,-153,-48,-118,372,-94,-47,-118,127,-32,139,343],[0,0,52004,539094,-8,-45,15,-65,75,17,90,-41,92,-8,53,1,63,-15,43,104,-97,28,-52,33,-71,18,-87,-13,-18,5,-4,-10,-44,9,-6,-18,-32,10],[0,0,52741,539302,-49,-125,209,-52,10,25,97,-24,22,56,65,-16,17,44],[0,0,50993,539785,-11,-46,147,-79,51,85],[0,0,51185,539734,-45,-77,100,-41,49,88],[0,0,51261,539622,46,-17,-1,-21,71,-24,37,67,-11,41,-93,35],[0,0,47989,540348,509,-125,42,107,-509,125],[370,14,46642,541471,224,-95,-61,-90,131,-56,108,160,-28,12,79,118,-124,52,-55,-82,-203,86],[350,13,46179,541692,401,-185,68,93,-401,184],[0,0,46419,541373,-276,85,-44,-91,276,-84],[720,14,44932,543653,-46,-178,284,-120,126,162],[0,0,44986,543645,279,-94,81,151,-279,94],[0,0,44858,543361,-1,-79,88,0,2,55],[0,0,44937,543271,-39,-74,157,-52,43,97,-113,36],[0,0,44954,543159,-60,-104,291,-116,70,103],[0,0,45276,543075,145,-59,56,87,-145,54],[0,0,45492,543094,-50,-81,133,-49,48,80],[0,0,45615,542932,203,-88,39,54,-206,91],[0,0,45019,545596,-42,-140,621,-117,38,133],[135,0,48540,544196,172,-81,122,145,-171,77],[98,0,49128,543884,222,-60,12,187,-115,43,-39,-93,-49,10],[190,0,49175,544293,28,-17,-63,-85,238,-104,23,11,-33,258,-112,48],[164,0,49500,544596,-16,-32,16,-77,21,-64,36,-5,43,134,-6,21,-62,25],[0,0,49500,544596,-26,27,-62,200,179,33,21,-18,39,-13,38,-2,-3,-48,-48,8,-97,-15,26,-110,56,-17,-29,-68,-62,25],[0,0,49412,544823,-29,110,23,14,159,-96],[0,0,49620,545114,-42,-242,116,-30,78,235],[371,10,49200,545711,276,-175,-34,-31,85,-68,-91,-268,72,-20,11,31,172,-47,137,365,-70,17,13,53,-423,277,-87,-82,-32,25,-46,-42],[0,0,49093,545838,-21,100,23,22,101,-39,-78,-100],[0,0,48698,545715,-101,182,69,28,-18,34,230,70,85,-234],[390,9,48296,545789,276,-286,150,91,-157,290,-59,44],[0,0,48079,545716,128,-151,77,41,-128,151],[0,0,47973,545971,-78,30,-7,-68,-39,-17,-10,-71,163,-37,53,-54,90,40],[0,0,47741,546125,-134,-225,135,-51,134,225],[360,10,49801,549745,330,-326,-257,-168,-80,85,31,22,-84,81,25,25,-63,62,35,21,-95,100],[830,20,65760,547010,-434,158,-52,-89,132,-48,-52,-91,-193,70,-324,-561,307,-111,27,48,100,-37,37,66,-93,34,51,88,132,-47,204,353,-82,30,37,65,133,-49],[700,17,65768,546542,413,-147,-374,-662,-413,146],[0,0,64631,544631,-95,-167,18,-50,148,-52,115,202],[630,15,58448,543284,-834,239,88,196,426,-125,-15,-31,411,-129],[530,19,52524,536140,-115,-251,-239,65,-44,-93,672,-194,42,100,-258,72,111,255],[340,12,52957,535738,-45,-98,376,-107,47,98],[0,0,57233,544022,-63,-25,158,-49,19,39],[360,9,58226,543169,-77,-173,391,-120,84,178],[340,11,62596,543950,360,-106,-61,-132,-185,54,-13,-22,18,-7,-173,-344,-185,57],[0,0,62577,543375,99,-31,165,342,-101,32],[0,0,62842,543672,90,-27,-133,-276,-88,27],[0,0,62783,543307,96,-31,169,347,-96,31],[0,0,63061,543623,-164,-345,122,-38,169,343],[0,0,63188,543567,-137,-283,105,-33,142,283],[0,0,63316,543512,-128,-271,223,-70,124,276],[0,0,62992,543829,-70,-144,198,-64,70,149],[0,0,64108,543737,214,-68,-51,-87,-212,68],[0,0,64179,543805,-33,-62,176,-60,36,59],[0,0,64227,543940,-50,-87,200,-73,49,90],[0,0,64301,544067,-50,-83,197,-73,52,86],[0,0,64366,544197,-52,-89,207,-72,51,89],[0,0,64098,545266,624,-185,-93,-185,-378,116,-190,-388,61,-22,-27,-49,-328,104,119,241,35,-9],[0,0,63868,543262,-112,-191,188,-65,134,235,-42,15,-25,-42],[0,0,64172,543350,-242,-417,42,-16,-6,-10,147,-53,230,407,-124,46,0,27],[0,0,64385,543446,-73,-128,94,-32,76,127],[0,0,64568,543693,-16,10,22,41,-164,57,-99,-192,160,-58,20,37,18,0],[0,0,64307,543600,80,-27,-55,-101,-81,27],[0,0,64247,543492,-42,-70,112,-44,45,75],[550,18,65252,545712,-225,-380,152,-58,-28,-47,47,-18,-21,-48,106,-37,33,50,106,-34,244,432],[0,0,65194,545132,36,-14,-22,-38,64,-24,23,38,102,-38,-53,-89,-203,76],[0,0,64891,544535,170,-58,-30,-55,-170,58],[0,0,65015,544782,-63,-104,179,-68,63,106],[0,0,64961,544659,168,-62,-63,-106,-167,61],[0,0,64921,545093,161,-57,-113,-198,-161,58],[0,0,65108,545033,140,-50,-54,-95,-139,50],[0,0,65070,544924,202,-71,-28,-49,-201,70],[0,0,65239,544794,-225,80,-37,-65,225,-80],[0,0,63790,543701,142,-47,12,-28,-36,-68,-164,54],[0,0,63662,543738,102,-33,-75,-149,-102,32],[0,0,63269,543788,305,-96,-87,-174,-305,96],[0,0,63758,543601,137,-43,-35,-71,-137,43],[0,0,63855,543486,-129,34,-33,-78,129,-34],[0,0,64106,543629,172,-55,-39,-70,-171,54],[0,0,64186,543417,-185,61,45,84,184,-62],[0,0,64649,544209,-67,-115,51,-19,-19,-63,28,-11,14,25,133,-48,86,151],[0,0,63366,545430,148,-44,24,50,268,-79,-163,-346,-455,134,43,90,38,-11],[0,0,63902,545221,-132,40,-122,-256,133,-39],[0,0,63912,545222,-119,-256,132,-38,119,255],[0,0,63626,544980,245,-75,-126,-262,-125,38,80,165,-121,36],[0,0,63052,545241,-24,-65,147,-37,27,61],[0,0,63025,545172,-131,-263,236,-74,131,264],[370,10,63272,545097,-123,-256,108,-33,123,257],[0,0,63387,545062,-127,-272,115,-34,127,272],[0,0,63510,545025,-86,-177,112,-34,86,177],[0,0,64745,545889,-121,-252,369,-111,121,251],[0,0,63917,546171,-318,97,-42,-86,318,-97],[0,0,63495,546127,-107,-221,342,-104,126,260,-208,63,-19,-39],[0,0,63431,545875,288,-87,-67,-138,-287,87],[0,0,63731,545792,-119,-236,136,-43,118,236],[0,0,63897,545738,-89,-189,242,-73,90,189],[0,0,64148,545658,-95,-214,115,-32,96,214],[0,0,64276,545619,-99,-214,35,-10,18,40,63,-18,80,174],[0,0,64380,545591,-116,-271,96,-26,75,175,72,-20,41,97],[0,0,64562,545540,-111,-244,113,-32,111,244],[0,0,64700,545515,-69,-138,249,-78,69,138],[0,0,64627,545368,-72,-151,94,-28,34,72,154,-46,37,79],[0,0,63924,546135,-160,-332,296,-89,87,180,-189,58,72,151],[0,0,64236,546047,-162,-344,297,-89,163,345],[430,10,64523,545867,-79,-165,165,-51,76,171],[600,14,64767,547349,114,-35,-53,-107,222,-69,-79,-160,-340,105],[550,12,66242,547434,-169,-296,415,-149,169,295,-124,44,-43,-75,-123,45,43,75],[0,0,63014,543088,-179,-364,69,-21,24,48,96,-27,74,151,142,-44,75,160],[0,0,61977,542956,39,80,198,-56,-38,-83],[0,0,62267,542917,-73,21,-18,-41,71,-21],[0,0,62281,542947,79,-24,-35,-71,-78,24],[0,0,63385,543060,133,-44,61,22,47,95,-177,58],[0,0,64587,543926,128,-44,-10,-19,16,-6,-60,-101,-13,4,-20,-32,-130,47],[0,0,64790,544460,-36,-61,64,-23,35,60],[0,0,64873,544472,-91,-158,178,-62,89,158],[0,0,64422,544541,-73,23,20,42,75,-23],[0,0,36933,542954,125,-45,-195,-338,-124,45],[0,0,37534,542254,158,-58,-260,-447,-157,58],[0,0,37870,544594,106,41,12,-20,79,31,-17,27,27,10,-82,132,-211,-82],[0,0,51552,546472,495,-133,-67,-159,-495,133],[0,0,50703,546735,-70,-26,-42,-119,24,-40,-62,-23,98,-164,62,23,24,-40,141,-50,71,26],[430,10,61147,544434,-123,-264,363,-106,123,263],[0,0,61494,544242,-83,-178,317,-93,118,250,-88,25,-34,-72],[0,0,61918,544258,-77,-164,-41,12,-62,-132,167,-49,139,297],[470,11,55769,544410,295,-89,-120,-248,-294,89],[111,0,51978,545609,-44,-102,46,-13,-78,-181,-192,52,123,283],[0,0,50687,546023,-102,-197,154,-49,93,199],[0,0,55426,541117,-93,-225,153,-40,93,225],[0,0,53686,540764,-248,204,542,414,248,-204],[0,0,43644,546302,-41,-102,101,-25,41,101],[0,0,43764,546284,-46,-117,67,-17,10,27,19,-5,36,91],[0,0,43477,546340,-10,-28,-10,2,-30,-79,105,-26,23,60,22,-5,18,47],[0,0,43538,546181,-124,31,-31,-78,125,-31],[0,0,43381,546122,-30,-76,122,-30,30,76],[0,0,43329,546368,-9,-23,-12,3,-26,-64,120,-31,36,88],[0,0,43271,546257,-29,-62,121,-35,29,62],[0,0,43223,546172,-20,-45,15,-4,-13,-30,120,-34,34,75],[0,0,43903,546424,-162,42,-40,-95,19,-5,-6,-15,142,-38],[0,0,43932,546407,-38,-93,160,-41,39,92],[0,0,43960,546524,-36,-89,167,-44,37,89],[0,0,43792,546575,-32,-79,134,-35,33,80],[0,0,43861,546707,-47,-102,130,-37,47,102],[0,0,44021,546782,-33,-81,141,-36,18,45,-24,6,15,36],[0,0,43894,546815,-33,-73,97,-28,33,74],[0,0,44035,546813,89,-25,31,71,-31,53,-40,12],[0,0,43528,546492,-35,-86,12,-16,89,-24,56,21,27,67],[0,0,43577,546585,-21,-46,132,-38,20,46],[0,0,43604,546645,-21,-46,132,-38,21,46],[0,0,43633,546707,-21,-45,132,-38,21,45],[0,0,43656,546762,-21,-46,132,-38,21,46],[0,0,43711,546872,-43,-96,125,-35,42,97],[0,0,43787,547020,-43,-99,124,-34,43,99],[0,0,43752,547034,-80,22,-53,-22,-24,-57,119,-32],[0,0,43694,546869,-128,37,-38,-85,128,-36],[0,0,43652,546771,-132,38,-24,-51,19,-5,-26,-58,114,-33],[0,0,43591,546648,-85,25,-7,-14,-36,11,-34,-73,121,-35],[0,0,43537,546529,-43,-96,-126,35,44,96],[0,0,43321,546534,-30,-69,-37,-7,-111,30,37,84],[0,0,43239,546688,-36,-83,127,-34,35,83],[0,0,43282,546796,-40,-93,109,-30,14,32,16,-4,26,61],[0,0,43324,546890,-34,-78,101,-27,17,39,23,-6,17,38],[0,0,43371,546999,-34,-78,101,-28,17,40,23,-7,17,39],[0,0,43430,547110,-32,-78,58,-16,-2,-5,55,-15,27,65,-12,24],[0,0,43121,546482,46,98,-133,39,-46,-98],[0,0,43173,546607,40,83,-123,38,-40,-84],[0,0,43216,546710,41,84,-123,38,-42,-84],[0,0,43263,546820,37,77,-118,36,-38,-77],[0,0,43351,547013,-45,-87,-117,38,45,87],[0,0,43238,547079,140,-42,44,94,-105,31,-47,-15],[0,0,43131,547209,-31,-72,102,-28,32,72],[0,0,43078,547103,-41,-98,103,-27,41,98],[0,0,43093,546885,37,78,-117,34,-37,-77],[0,0,42969,546870,-29,-56,86,-28,28,56],[0,0,42931,546772,-33,-81,91,-24,33,82],[0,0,42972,547256,-44,-101,139,-38,44,102],[0,0,42911,547136,134,-40,-34,-71,-134,40],[0,0,42863,547037,128,-39,-38,-79,-86,26,19,38,-43,13],[0,0,42941,546880,-35,-74,-154,46,36,74],[0,0,42746,546820,148,-42,-37,-81,-148,42],[0,0,42731,547320,145,-43,-52,-111,-145,43],[0,15,49233,547510,-211,74,10,17,-194,68,15,27,-207,72,49,89,211,-74,-14,-27,196,-68,-10,-18,205,-71,-12,-22,203,-71,-49,-88,-204,70],[300,11,45804,541822,118,-42,-148,-259,-117,42],[370,14,45751,542051,49,-16,23,45,225,-70,-77,-154,-305,95,22,44,-194,61,53,106,224,-70],[400,15,45029,542326,434,-135,-49,-99,-434,136],[350,13,44628,542468,104,-33,-19,-37,24,-8,20,40,78,-25,-20,-40,30,-9,19,39,104,-33,-54,-106,-96,30,-18,-37,-151,47,18,36,-92,29],[0,0,38215,548341,-205,-352,204,-74,204,351],[0,0,38105,547954,-24,-63,36,-9,23,60],[0,0,38319,547510,-20,-51,205,-52,-74,-185,53,-13,71,182,173,-42,78,141,-40,14,-35,-54,-18,-17,-40,-8],[0,0,39280,547734,-60,21,-29,-55,-82,28,-149,-280,202,-68,74,138,52,-18,86,162,-112,37],[0,0,39044,547420,-74,-130,45,-11,72,126],[0,0,39142,547890,-18,-37,43,-14,19,36],[100,0,52580,543849,-177,-115,94,-90,177,114],[0,0,44670,547791,30,-218,60,-12,70,3,-8,66,-53,-2,-20,146],[0,0,42344,550366,74,-347,203,-99,245,-24,146,17,-63,253,-112,-17,-24,57,-170,-21,-37,140,-77,-4,-13,72],[970,33,42290,551130,55,-282,-89,-108,189,-98,73,89,270,33,-31,158,-255,-32,-51,260],[1040,33,43104,551125,-77,-104,163,-77,-31,-42,143,-67,232,312,-135,63,-122,-165],[1030,33,43094,550839,-71,-70,169,-108,-82,-80,131,-84,93,92,111,-70,92,90,-94,60,79,77,-124,79,-111,-109],[1010,33,42462,550424,55,-281,-88,-108,188,-98,73,89,270,33,-31,158,-254,-32,-51,259],[980,32,43288,550308,-70,-70,168,-107,-81,-81,131,-83,93,92,111,-71,92,90,-94,60,79,77,-124,79,-111,-109],[216,6,49975,544446,91,194,120,-20,23,64,-69,16,23,93,-58,14,7,28,-215,41,-137,-387],[100,2,49770,544403,128,-69,-51,-78,-120,23],[28,1,49727,544279,120,-23,-23,-52,-116,24],[115,4,49708,544228,116,-24,-35,-65,-95,22],[93,3,49924,544026,224,-66,-29,-79,-93,29,2,16,-70,21,4,14,-58,19],[94,3,49924,544026,-20,-46,-38,-47,-52,13,13,22,-52,15,43,71],[54,2,49788,544055,-47,-90,57,-18,-38,-51,-132,23,23,68,19,103],[116,4,50158,543958,130,-36,-55,-104,-123,34],[73,2,50288,543922,101,-31,-80,-136,-70,21,-13,28],[67,2,50404,543889,100,-30,-53,-86,-99,29],[62,2,50345,543788,99,-29,-43,-56,-58,13,10,25,-33,12],[68,2,50504,543859,111,-36,-34,-76,-20,8,-8,-22,-32,10,-5,-11,-72,27],[99,3,49256,543721,-84,-201,-79,18,81,205],[100,3,50344,544282,-96,-77,-162,135,89,79],[103,3,50128,544254,-34,-46,-123,28,25,46,11,-2,12,33,55,-17,23,-29],[100,3,49973,544194,98,-24,-40,-83,-157,39,51,94,53,-12],[106,3,50187,544198,-77,-143,-77,20,74,148],[93,3,50203,544030,-84,24,58,109,74,-21],[129,4,50320,543996,44,93,-110,35,-43,-98],[67,2,50396,544182,-30,-53,-17,3,-16,-21,-73,20,33,61,21,-4,8,20],[66,2,50393,544101,40,-11,-9,-24,43,-11,42,89,-84,22],[69,0,50348,543985,81,-26,39,87,-48,13,-4,-9,-38,8],[68,0,50547,543917,-115,33,47,103,46,-13,-18,-38,73,-20],[109,0,50479,544053,46,-13,16,36,61,-17,22,47,-105,33],[122,4,50586,543908,80,-25,51,112,-80,23],[65,2,50666,543883,105,-32,48,104,-106,31],[64,2,50819,543955,-106,31,31,66,34,-7,-5,-13,49,-14,-5,-16,18,-5],[67,2,50752,544068,-23,-47,-38,7,3,12,-68,15,29,79,59,-40,-4,-10],[78,2,50640,544136,-16,-30,-115,38,37,65],[68,0,50537,544210,-32,-58,-40,11,3,8,-44,14,38,71],[64,0,50444,544264,-35,-68,-78,24,56,86],[39,1,50389,544639,-76,-51,-38,22,77,58],[137,0,49292,544402,-278,120,52,68,205,-99],[279,0,49140,544581,-133,56,56,72,129,-55],[67,0,49063,544728,-72,-95,65,-29,-58,-75,-152,60,147,179],[198,0,48899,544785,-112,-142,-212,87,118,155],[67,0,50615,543823,175,-57,-52,-92,-165,55],[59,0,49115,545045,78,-153,-85,-14,-95,129],[105,0,49271,544901,-78,-9,-78,153,-102,-38,-45,63,124,52,122,-19],[38,0,48931,545213,145,-65,24,-11,-141,-64,-90,82],[38,0,48798,545298,133,-85,-62,-58,-114,114],[70,0,49148,545222,-72,-74,-63,28,70,79],[61,0,48996,545403,149,-72,25,-113,-234,119],[57,0,48768,545430,168,-93,147,-82,-70,-79,-315,181],[69,0,48768,545430,90,73,142,-89,-64,-77],[55,0,48869,545496,161,-93,64,69,-151,91],[51,0,49094,545472,-67,-84,118,-57],[92,0,49095,545519,-19,-12,-31,27,-11,-12,-71,51,35,49,47,27],[87,0,48731,545573,46,-82,117,47,-43,81],[117,0,48870,545629,158,51,-47,106,-169,-48],[105,0,48798,545731,51,-98,-121,-48,-52,109],[130,0,50267,544845,101,87,-304,151,-34,-131,55,-22,45,44,80,-36,-46,-40],[82,0,50735,544887,-140,-123,-221,148,142,124],[128,0,50445,544423,-67,-59,-153,102,69,55],[102,0,50378,544364,83,-64,79,69,-90,58],[102,0,50540,544369,95,-66,-76,-71,-98,68],[100,0,50635,544303,101,-69,-72,-74,-105,72],[100,0,50736,544234,97,-67,-73,-68,-96,61],[75,0,50833,544167,101,-85,-79,-54,-95,71],[40,0,50896,544057,-32,-40,56,-34,38,45,-44,33],[62,0,50801,543762,-37,-74,35,-8,-21,-42,56,-14,53,117],[141,0,51020,543702,-66,-140,-126,36,68,142],[103,0,50830,543832,202,-58,31,85,-195,54],[104,0,51043,543772,174,-52,49,9,52,136,-100,30,-32,-67,-106,28],[58,0,51113,543951,-27,-50,-114,30,24,52],[102,0,51176,543927,140,-37,58,134,-112,28,-14,-33,-28,8],[143,0,51215,544044,-40,-91,-87,20,43,92],[144,0,51152,544176,-79,-200,-115,28,52,140,50,52],[110,0,51385,544039,42,87,-210,49,-41,-86],[104,0,51482,544225,-32,-87,-152,35,50,111,103,-25,-6,-22],[148,0,51324,544283,-30,-77,-152,35,59,69],[83,0,50868,544151,74,-61,55,48,-77,58],[83,0,50905,544217,93,-65,38,34,-96,65],[102,0,50898,544216,-49,-45,-100,64,54,52],[94,0,50803,544287,-54,-52,-113,76,60,51],[96,0,50696,544362,-60,-51,-85,59,51,53],[96,0,50602,544423,-51,-53,-98,64,56,52],[103,0,50509,544486,-56,-52,-150,98,70,48],[104,0,51048,543694,-41,-94,138,-43,43,98],[99,0,51188,543655,142,-42,-43,-100,-142,44],[94,0,51501,543556,-40,-86,-36,10,-14,-28,-62,17,-13,-25,-54,15,59,142],[76,0,51000,544306,-56,-52,96,-59,60,52],[129,0,50944,544254,62,59,-92,56,-62,-64],[100,0,50834,544309,64,68,-88,61,-68,-69],[103,0,50796,544442,-66,-63,-83,53,67,66],[99,0,50714,544498,-67,-66,-80,53,66,65],[99,0,50552,544497,63,61,-111,77,-60,-60],[100,0,50699,544646,-83,-67,-102,73,88,64],[100,0,50616,544579,67,55,71,-45,-68,-57],[100,0,50874,544516,-69,-65,-104,71,71,62],[73,0,50883,544505,-67,-60,81,-48,60,61],[118,0,51084,544364,-59,-56,-118,82,53,54],[71,0,51100,544373,-76,-74,78,-45,72,77],[59,0,51554,544397,-38,-106,-261,59,48,108],[127,0,51285,544483,-71,-110,-119,80,94,94],[128,0,51081,544464,84,89,-101,63,-86,-84],[102,0,50734,544668,90,80,-95,67,-90,-81],[102,0,50762,544816,91,-63,44,39,-91,62],[101,0,50784,544703,94,-67,47,36,-93,71],[31,0,50782,544694,102,-68,-40,-37,-100,67],[104,0,50996,544725,-56,-49,-52,38,56,50],[96,0,50940,544532,-59,47,136,133,56,-46],[54,0,51526,544623,-171,-135,-165,111,228,201,80,-50],[239,0,51542,544738,83,11,64,-7,-67,-195,-41,8],[74,0,51383,544798,-87,-71,-118,81,90,72],[126,0,51778,544965,-84,-207,-58,14,-26,102,53,166,42,-10],[69,0,51610,544874,26,-102,-74,-12,-25,106],[172,0,51861,545183,-87,-194,-101,104,5,17,-47,30,10,25,58,-10,26,58],[195,0,51732,545456,-43,-78,-150,40,37,77],[494,12,51732,545456,56,141,-142,32,-70,-134],[320,0,51788,545597,19,34,-139,29,-22,-31],[297,0,51516,545539,69,151,-217,66,-78,-156],[61,0,51362,545516,-14,-30,-83,13,19,30],[79,0,50960,545678,319,-96,-49,-126,-335,85],[53,0,51274,545606,-309,87,83,168,301,-87],[190,6,50942,545710,-56,-120,-195,58,56,120],[138,4,50801,545881,195,-58,-54,-113,-195,58],[131,0,50671,545656,54,109,-107,32,-51,-113],[101,0,50270,545752,279,-77,54,126,-279,72],[41,0,50552,546005,-43,-87,-97,25,-26,-61,174,-45,76,145],[94,0,50006,545697,-49,-98,-225,66,44,95],[144,0,49724,545771,-17,-37,-80,42,12,17],[118,0,50103,546116,25,-45,-14,-39,-153,50,31,64],[123,0,50078,546036,-30,-64,-118,35,31,66],[71,0,50084,545945,-35,-78,-162,45,42,80],[152,0,50044,545847,-32,-66,-174,48,37,66],[71,0,50459,545146,-83,-104,-228,110,100,102],[149,0,49896,545969,-70,-137,-95,25,71,137],[105,0,49901,545980,33,60,-93,29,-32,-63],[103,0,49939,546049,24,61,-94,27,-25,-59],[96,0,50006,546186,-38,-68,-92,26,36,73],[206,0,49656,546076,87,174,-114,33,-87,-175],[103,0,49803,546104,-31,-60,-104,28,31,65],[106,0,49840,546174,-29,-60,-102,30,29,61],[93,0,49872,546245,-28,-56,-100,28,30,58],[147,0,49676,545864,72,143,-96,28,-79,-142],[112,0,49629,546053,-26,-50,-91,25,23,55],[94,0,49443,546360,-46,-102,-101,29,47,102],[72,0,49386,546233,-29,-57,-99,32,28,57],[106,0,49562,546288,28,60,-122,36,-28,-60],[104,0,49404,546229,114,-38,-33,-61,-113,38],[101,0,51588,543599,170,-52,18,49,-9,80,-128,36],[144,0,51574,543605,-158,44,-33,39,62,119,77,-25,-23,-47,114,-33],[95,0,51682,543790,50,131,-104,22,-56,-126],[94,0,51634,543969,-71,-146,-90,24,67,146],[94,0,51673,544085,-45,-105,-89,24,48,105],[120,0,51533,544135,99,-24,9,18,-26,99,-43,9],[106,0,51995,544319,220,56,-57,146,-217,-42],[76,0,51995,544319,-213,-38,-43,150,205,40],[128,0,51737,544282,-93,-18,-36,9,-11,35,14,40,99,22],[73,0,51944,544205,-117,-29,-45,105,122,21],[63,0,51811,544183,-118,-26,-33,101,108,26],[95,0,51863,543962,-100,-20,-29,110,104,24],[96,0,51730,544063,102,22,-24,88,-108,-23],[98,0,52473,544184,-255,-107,-100,127,277,103],[131,0,51997,544564,-246,-123,-63,80,234,122],[98,0,51871,544636,-105,-57,-47,3,50,119,119,-27],[99,0,51905,544684,-105,78,33,71,33,-9,93,-100],[50,0,50084,542411,-253,-255,-114,72,257,254],[112,0,50058,542506,116,-72,52,38,-122,73],[175,0,50041,542556,-331,-313,-220,152,271,255,133,-87,56,56],[191,0,49778,542708,-129,-123,-184,111,137,130],[165,0,49633,542560,-159,-134,-222,128,159,150],[410,10,49312,542138,244,36,-1,55,-88,-13,-35,201,-108,-7,-13,65,-87,-6],[48,0,49594,542843,-151,-137,-73,41,158,140],[44,0,49370,542747,-77,40,140,137,79,-51],[84,0,49195,542776,65,-16,81,74,-109,22],[155,0,49341,542834,53,52,-134,35,-28,-65],[128,0,49355,542896,25,46,-98,24,-22,-45],[154,0,49340,542952,98,63,-121,81,-35,-104],[105,0,48154,544583,232,417,-145,52,-228,-415],[105,0,48195,545064,-211,-421,-156,45,212,438],[120,0,47811,544992,103,234,-127,44,-99,-246],[125,0,47618,545011,116,277,-113,28,-111,-272],[123,0,47544,545351,-106,-296,-110,28,102,304],[317,9,47362,545678,-66,-133,-171,54,65,127],[205,0,47392,545790,-42,-88,-151,46,44,107,112,-28],[135,0,51695,543145,-179,47,47,87,176,-53],[134,0,51484,543206,50,88,-199,57,-50,-88],[131,0,51273,543271,44,83,-182,53,-32,-54,48,-48],[88,0,51574,543419,-86,26,-40,-70,122,-36,14,33,-20,9],[95,0,51472,543461,148,-46,44,84,-156,49],[95,0,51640,543414,76,-22,-37,-74,80,-27,68,121,-15,41,-136,42],[135,0,51613,543104,-84,-146,-66,23,-27,65,57,100],[134,0,51471,543147,-51,-99,-33,14,-104,112,14,23],[129,0,51779,543158,209,-68,-45,-83,120,-41,92,175,-320,117],[105,0,51835,543258,320,-117,48,89,-319,111],[90,0,52203,543230,-319,111,32,55,46,17,286,-87],[326,0,52300,542256,-151,-120,-145,117,-54,-38,-244,206,-53,87,-14,92,8,89,30,53,55,-52],[67,0,52614,543115,36,69,-372,110,-45,-68],[244,0,52605,543105,-30,-74,-299,81,37,72],[278,0,52475,543024,-42,-87,-283,84,39,87],[295,0,52221,543612,-144,-89,-9,-23,-2,-19,12,-7,174,-49,74,160],[90,0,52263,543420,192,-54,42,104,-190,53],[127,0,52471,543405,136,-38,82,145,-73,22,-21,-39,-74,23],[133,0,52332,543568,166,-49,25,46,-84,94],[108,0,52243,546078,-77,-186,-89,16,101,287,362,-91,-36,-96],[94,0,52461,545820,252,-74,91,187,-166,45,-45,-82,-89,20],[530,13,48768,542448,-104,-285,-154,29,35,99,-175,39,25,73,60,-17,18,48,79,-18,30,78],[340,9,48996,542186,-10,-31,118,-26,41,79,-28,62,-18,61,-85,21,-72,-152],[118,0,49117,542350,-98,21,36,85,42,-8,25,-59],[101,0,47663,546196,29,49,-101,118,-62,-116],[118,0,47639,546192,-29,-65,-125,38,37,73],[115,0,47601,546104,-46,-93,-122,46,41,97],[113,0,47547,545988,-66,-70,-64,-4,-40,20,-6,47,45,10,-7,42,19,3],[0,0,47552,546397,-20,-45,-104,42,55,100],[69,0,47103,546030,108,-34,36,70,-110,38],[71,0,47247,546066,44,78,-112,39,-42,-79],[78,0,47291,546144,40,77,-106,39,-46,-77],[90,0,47331,546221,47,82,-111,38,-42,-81],[94,0,47331,546221,67,-23,6,14,46,-13,37,64,-109,40],[83,0,47331,546221,103,-35,-26,-59,-38,13,-9,-10,-66,21],[77,0,47291,546144,105,-32,-42,-67,-102,30],[69,0,47252,546075,102,-30,-44,-84,-99,35],[90,0,48866,542596,-42,-102,-389,107,37,93],[159,0,48663,542133,-41,-98,-131,36,24,102],[100,0,48470,542255,-25,-70,-119,30,32,72],[118,0,48431,542168,-31,-70,-119,39,28,67],[69,0,47540,542932,-101,-314,-257,44,105,327],[95,0,47692,542905,-37,-107,126,-26,-31,-130,-267,49,71,245],[59,0,47483,542691,168,-31,-14,-75,-177,36],[133,0,47651,542660,99,-18,-18,-75,-95,18],[31,0,47449,542620,283,-53,-11,-85,-293,55],[0,0,47555,542257,161,-48,34,220,-172,33],[164,0,47395,542341,61,-11,53,177,-69,11],[126,0,47433,542594,-62,-173,-109,21,8,107,26,71],[100,0,47978,542808,140,-75,62,-15,26,69,-220,66],[98,0,48190,542688,150,-36,45,83,-164,50],[102,0,48012,542284,-27,-60,-85,23,22,65],[121,0,47900,542315,-21,-55,-85,22,16,62],[103,0,48023,542301,-119,38,16,54,127,-40],[112,0,47908,542399,-25,-53,-69,24,10,54],[101,0,48095,542478,-26,-71,-101,26,23,74],[158,0,47969,542515,-24,-67,-117,28,15,72],[0,0,48103,542490,-92,27,29,66,97,-24],[74,0,48040,542583,-80,20,-31,-63,82,-23],[148,0,47948,542613,-34,-65,-79,21,25,68],[100,0,48002,542766,-39,-90,-80,26,19,89],[95,0,48188,542675,-26,-59,-80,23,24,68],[123,0,48093,542716,-23,-67,-96,26,40,82],[100,0,48230,542225,-13,-34,-21,-17,-28,-6,-54,12,39,89,35,-11,-9,-20],[72,0,48134,542263,-35,-72,-62,17,34,74],[71,0,48150,542283,78,-23,42,98,-77,20],[94,0,48165,542344,-29,-64,-53,16,23,65],[100,0,48194,542393,91,-25,31,65,-94,26],[96,0,48196,542434,-30,-72,-50,15,29,73],[114,0,48230,542476,91,-25,33,76,-95,23],[98,0,48225,542499,-25,-54,-52,16,25,53],[129,0,48220,542624,-21,-49,155,-43,25,50],[98,0,48244,542552,-16,-42,-48,12,14,44],[106,0,52582,542757,119,-101,-156,-136,-142,90],[58,0,52743,542610,-159,-112,94,-87,162,116],[83,0,52840,542785,-49,-91,-251,80,46,94],[0,0,49749,547197,-161,43,52,122,161,-43],[690,18,50678,547722,-294,-686,-280,76,69,161,-244,66,115,268,260,-70,110,256],[0,0,49590,548590,-40,120,121,26,41,-120,83,-86,-92,-56],[500,18,50894,547984,-199,-111,-75,85,200,110],[520,19,50545,548015,-110,-61,-149,169,109,61],[520,19,50518,548372,-191,-119,-85,86,191,119],[0,13,50319,548975,340,-343,-102,-64,-340,344],[0,0,50091,549166,135,85,44,-4,142,-143,-161,-100],[0,0,50207,549027,-157,-98,-132,133,158,98],[520,19,50108,548730,-245,-153,-67,67,206,129,-42,42,39,25],[520,19,50194,548174,-103,-64,-287,290,103,64],[440,10,50797,548162,-297,300,233,145,297,-300],[0,0,45797,539542,71,110,105,-42,-70,-110],[0,0,45514,539637,49,82,256,-96,-48,-82],[0,0,43588,548166,-8,74,167,11,8,-73],[0,0,43428,548158,-8,80,138,8,8,-80],[0,0,43498,548366,137,20,19,-79,-137,-21],[0,0,43498,548496,96,24,44,-113,-94,-24],[0,0,43377,548358,-38,86,130,37,39,-85],[0,0,43376,548259,-20,82,114,18,20,-82],[0,0,43143,548546,-52,134,33,12,257,-88],[0,0,43312,548552,128,31,24,-65,-127,-31],[0,0,43270,548490,-110,-29,-26,63,110,29],[0,0,43313,548389,-101,-25,-30,78,101,24],[0,0,43338,548237,-106,-7,-12,117,106,7],[0,0,43279,548140,-11,92,131,9,10,-91],[0,0,43095,548633,-121,-23,-19,62,122,23],[0,0,43117,548560,-122,-23,-21,73,121,23],[0,0,43135,548499,-121,-23,-19,61,122,23],[0,0,43014,548476,121,23,37,-120,-122,-23],[0,0,42907,548380,-7,68,119,8,7,-68],[0,0,43041,548258,-116,-3,-5,97,116,4],[0,0,43077,548148,-12,191,131,5,12,-191],[0,0,42928,548217,117,5,6,-94,-116,-5],[0,0,42733,548217,127,5,7,-103,-127,-5],[0,0,42600,548106,-11,165,130,6,11,-166],[0,0,42724,548332,121,4,6,-101,-121,-5],[0,0,42711,548356,-132,-10,-9,79,131,9],[0,0,42701,548434,149,12,10,-79,-149,-11],[0,0,42701,548521,120,7,7,-67,-120,-7],[0,0,42576,548516,110,7,8,-80,-110,-7],[0,0,42821,548564,-3,89,139,0,3,-86],[0,0,42681,548650,137,3,3,-89,-137,-3],[0,0,42530,548592,-2,54,153,4,3,-89,-122,-2,2,33],[0,0,42440,548590,-3,59,91,2,2,-59],[0,0,42441,548542,-1,48,106,2,2,-48],[0,0,42430,548506,-2,36,77,2,2,-36],[0,0,42421,548421,-3,85,104,2,3,-85],[0,0,42401,548269,-4,103,129,2,3,-103],[0,0,42396,548183,-4,77,124,4,4,-77],[0,0,42383,548093,-3,69,169,4,3,-69],[0,0,41590,548371,-21,163,440,36,20,-164],[0,0,40846,550600,-57,108,689,232,58,-108],[0,0,41663,549328,102,-578,-470,-52,-102,578],[0,0,44379,546771,74,-545,-166,-15,-42,563],[0,0,43526,546001,76,155,84,-26,-76,-155],[0,0,45570,550260,96,40,88,-134,-96,-40],[0,0,45324,550021,248,90,49,-87,-247,-89],[0,0,45212,550216,104,38,112,-195,-104,-38],[0,0,45349,550289,89,32,84,-144,-90,-33],[0,0,37362,545992,38,121,307,-59,-38,-122],[0,0,37514,546498,-225,58,115,280,225,-59],[0,0,37687,546621,43,113,204,-49,-43,-113],[0,0,37365,546306,56,150,563,-131,-56,-151],[290,10,39423,548237,47,111,282,-75,-48,-111],[0,15,39943,548201,-10,146,305,13,-1,24,194,8,8,-106,-126,-6,3,-41,-97,-4,1,-22],[0,0,43295,547746,-129,-5,-14,248,129,4],[0,0,43331,547841,543,-5,68,-204,-201,3,0,107,-410,4],[310,9,43304,547986,525,29,11,-122,-525,-29],[0,0,42819,547969,254,18,15,-131,-253,-19],[0,0,42750,547886,56,-17,-63,-131,-147,44,64,132,0,69,90,0],[0,0,42407,547967,-51,-105,-94,28,37,76],[0,0,42522,547953,-56,-115,-78,23,56,116],[0,0,42555,547984,100,-30,-63,-130,-100,30],[0,0,42809,547836,155,-47,-42,-87,-155,47],[0,0,43014,547795,133,-41,-53,-110,-133,41],[0,0,43153,547738,162,-49,-52,-107,-162,49],[0,0,43436,547674,46,-14,-28,-58,-46,14],[0,0,43305,547585,54,112,77,-23,-54,-112],[0,0,43596,547490,-141,43,41,85,141,-42],[0,0,43780,547458,-161,49,39,81,161,-49],[0,0,43849,547550,125,-38,-46,-94,-125,38],[0,0,44150,547039,-239,72,35,72,-40,12,64,131,76,-21],[0,0,43911,547111,239,-72,-25,-52,-239,73],[0,0,43766,547155,35,72,145,-44,-35,-72],[0,0,43600,547155,48,98,133,-41,-47,-98],[0,0,43612,547282,47,98,124,-37,-48,-98],[0,0,43449,547350,48,100,130,-39,-49,-100],[0,0,43433,547197,45,94,136,-41,-45,-94],[0,0,43259,547254,44,90,141,-42,-43,-91],[0,0,43295,547384,43,89,124,-38,-43,-89],[0,0,43149,547432,46,95,135,-41,-46,-95],[0,0,43067,547314,46,95,149,-45,-46,-96],[0,0,42925,547494,53,108,116,-35,-53,-109],[0,0,42867,547368,34,70,131,-39,-34,-71],[0,0,42690,547430,41,83,139,-42,-41,-83],[0,0,42759,547554,40,83,130,-39,-40,-84],[0,0,42594,547597,41,85,138,-42,-41,-85],[0,0,42499,547470,56,116,156,-48,-56,-116],[0,0,42488,547509,-137,42,40,82,137,-41],[0,0,42353,547664,40,81,206,-62,-40,-82],[0,0,42091,547732,49,100,176,-53,-49,-100],[0,0,42021,547588,51,105,180,-54,-51,-105],[0,0,41870,547659,110,226,101,-31,-109,-226],[0,0,41768,547830,57,116,104,-31,-57,-117],[0,0,41713,547734,39,82,115,-35,-40,-82],[0,0,41766,547941,-44,-96,-151,43,28,54],[0,0,41602,547857,132,-39,-47,-103,-132,38],[0,0,41465,547904,115,-33,-37,-80,-115,33],[0,0,41675,546904,116,-34,-18,-40,-117,34],[0,0,41730,547010,168,-48,-35,-75,-168,48],[0,0,41814,547177,184,-54,-57,-125,-185,53],[0,0,41895,547378,181,-52,-75,-163,-181,53],[0,0,42016,547510,145,-42,-58,-126,-145,42],[0,0,42305,547218,-165,47,45,98,165,-48],[0,0,42264,547131,-156,45,33,70,155,-45],[0,0,42207,547010,-162,47,39,85,162,-47],[0,0,42166,546893,-178,52,45,98,177,-52],[0,0,42084,546749,-160,46,48,104,160,-46],[0,0,42159,546849,110,-32,-48,-105,-110,32],[0,0,42210,546975,126,-36,-39,-86,-126,36],[0,0,42264,547094,125,-36,-41,-90,-125,36],[0,0,42310,547197,123,-36,-39,-85,-123,35],[0,0,42363,547296,117,-34,-41,-89,-117,34],[0,0,42259,547459,273,-78,-33,-71,-272,78],[0,0,42665,547247,-116,33,40,86,115,-34],[0,0,42615,547135,-110,32,38,82,109,-32],[0,0,42554,547022,-117,34,41,90,118,-34],[0,0,42570,547023,40,86,161,-46,-40,-87],[0,0,42512,546926,-110,31,37,81,109,-32],[0,0,42687,546875,-161,46,30,65,161,-46],[0,0,42482,546811,33,73,162,-47,-33,-73],[0,0,42467,546812,-129,38,45,98,129,-37],[0,0,42393,546675,-117,34,46,101,117,-34],[0,0,42466,546803,168,-49,-38,-81,-106,31,-11,-23,-61,18],[0,0,42699,546694,145,-42,-39,-86,-146,42],[0,0,42823,546560,43,95,108,-32,-43,-94],[0,0,42761,546497,138,-40,-96,-209,-138,40],[0,0,42680,546355,-130,37,59,130,131,-37],[0,0,42532,546369,137,-40,-45,-97,-137,40],[0,0,42327,546435,178,-51,-49,-106,-178,51],[0,0,42420,546589,129,-37,-57,-124,-128,37],[0,0,42325,546486,-124,35,51,110,124,-36],[0,0,42304,546386,-136,40,31,67,137,-39],[0,0,42135,546370,26,57,143,-41,-26,-58],[0,0,42064,546695,122,-35,-107,-232,-122,35],[0,0,41637,546824,182,-53,-40,-86,-182,52],[0,0,41750,546533,101,218,123,-35,-100,-219],[0,0,41612,546633,32,68,104,-31,-32,-67],[0,0,41530,546546,31,66,158,-45,-31,-67],[0,0,41331,546683,35,78,154,-45,-35,-77],[0,0,40976,546893,45,98,171,-49,-46,-99],[0,0,40864,546920,45,99,85,-24,-45,-99],[0,0,40814,546830,32,70,96,-28,-32,-69],[0,0,40926,546803,29,62,160,-46,-28,-62],[0,0,40893,546709,30,66,168,-49,-30,-65],[0,0,40772,546751,32,69,104,-30,-32,-69],[0,0,41250,547019,40,89,210,-60,-41,-89],[0,0,41056,547039,149,323,108,-31,-148,-323],[0,0,40527,546898,117,-34,-34,-72,-116,34],[0,0,40650,546860,112,-32,-30,-66,-112,32],[0,0,40674,546871,34,73,85,-25,-33,-72],[0,0,40582,546988,116,-34,-36,-77,-54,15,15,33,-62,18],[0,0,40747,547058,109,-31,-42,-91,-109,31],[0,0,40732,547064,-44,-94,-96,27,44,95],[0,0,40310,547061,109,-33,-36,-76,-87,27,14,28,-23,7],[0,0,40391,546954,41,85,116,-35,-26,-55,-64,19,-14,-30],[0,0,39692,548004,104,-31,-26,-52,-103,31],[0,0,39616,547839,28,58,141,-43,-28,-58],[0,0,39579,547752,28,57,130,-39,-28,-58],[0,0,39535,547670,32,65,136,-41,-31,-65],[0,0,39499,547586,30,62,130,-39,-30,-63],[0,0,39919,547753,-118,36,42,87,118,-35],[0,0,39882,547668,-122,37,34,69,121,-36],[0,0,39858,547576,-82,24,16,32,-59,18,22,45,141,-43],[0,0,39815,547494,-59,18,11,22,-80,24,25,53,140,-43],[0,0,39639,547437,40,83,120,-37,-39,-83],[0,0,39871,547955,281,-85,-35,-74,-281,86],[0,0,39956,547830,149,-45,-37,-77,-149,45],[0,0,39924,547746,142,-43,-39,-80,-141,43],[0,0,39892,547625,125,-38,-25,-51,-125,38],[0,0,39845,547556,136,-42,-31,-64,-136,42],[0,0,39804,547472,130,-39,-38,-79,-130,39],[0,0,39580,547379,133,-41,-43,-89,-133,40],[0,0,39491,547309,-105,32,42,87,105,-32],[0,0,39456,547208,-136,42,34,71,137,-42],[0,0,39491,547197,37,77,139,-43,-37,-76],[0,0,39461,547119,17,35,138,-42,-17,-34],[0,0,39702,547240,41,85,118,-36,-41,-85],[0,0,39660,547150,34,71,124,-37,-34,-71],[0,0,39634,547139,146,-44,-32,-67,-146,45],[0,0,39858,547194,122,-37,-84,-175,-122,38],[0,0,39982,547171,-116,36,42,88,117,-35],[0,0,39989,547158,49,102,138,-41,-49,-102],[0,0,39943,547064,41,86,138,-42,-42,-85],[0,0,39910,546982,30,63,131,-40,-30,-62],[0,0,40196,547874,114,-34,-34,-71,-114,34],[0,0,40336,547861,106,-32,-38,-80,-107,32],[0,0,40358,547634,-239,72,35,72,238,-72],[0,0,40319,547551,-233,71,35,72,233,-70],[0,0,40157,547503,33,69,126,-38,-33,-69],[0,0,40147,547500,-106,32,34,70,106,-33],[0,0,40115,547416,40,82,126,-38,-40,-82],[0,0,40109,547415,-112,34,32,65,112,-34],[0,0,40055,547316,-106,33,43,88,106,-32],[0,0,40073,547310,47,97,118,-36,-47,-97],[0,0,40164,547122,41,86,94,-28,-42,-87],[0,0,40232,546989,-117,35,44,92,62,-19,-28,-59,55,-16],[0,0,40185,546907,-109,32,31,66,108,-31],[0,0,40344,546870,-108,31,30,65,108,-31],[0,0,40353,546881,29,63,112,-33,-28,-62],[0,0,40453,547043,39,85,93,-27,-39,-85],[0,0,40426,547039,-72,21,43,95,72,-21],[0,0,40342,547225,-110,32,38,85,111,-32],[0,0,40396,547325,-117,34,41,88,117,-34],[0,0,40442,547421,-114,33,38,84,115,-33],[0,0,40434,547674,99,-28,-43,-94,-100,28],[0,0,40659,547514,38,82,114,-32,-38,-83],[0,0,40647,547513,-94,27,42,92,94,-27],[0,0,40605,547419,-113,33,37,79,113,-33],[0,0,40621,547413,37,82,105,-31,-37,-81],[0,0,40557,547329,-101,29,36,77,101,-29],[0,0,40574,547320,35,76,107,-31,-35,-76],[0,0,40517,547208,-50,14,13,29,-72,21,33,70,122,-35],[0,0,40541,547255,23,49,111,-32,-22,-50],[0,0,40920,547422,-110,34,41,83,109,-34],[0,0,40925,547421,42,86,107,-33,-43,-86],[0,0,40884,547332,37,74,103,-32,-37,-74],[0,0,40771,547364,32,66,95,-30,-32,-65],[0,0,40833,547238,39,77,96,-30,-39,-77],[0,0,40714,547260,43,87,100,-31,-43,-87],[0,0,40766,547123,-102,31,38,76,101,-32],[0,0,40775,547116,51,102,107,-33,-51,-103],[0,0,40937,547078,43,88,93,-29,-44,-88],[0,0,40995,547200,43,85,98,-31,-42,-85],[0,0,41042,547307,41,85,102,-32,-42,-84],[0,0,41336,547371,-111,34,155,321,112,-34],[0,0,41515,547586,42,88,210,-64,-42,-87],[0,0,41768,547421,74,165,132,-37,-74,-165],[0,0,41412,547381,44,89,407,-127,-44,-89],[0,0,41346,547225,46,93,407,-126,-45,-93],[0,0,41520,546917,82,169,115,-36,-82,-168],[0,0,59226,544524,-9,-20,105,-32,-33,-67,-294,90,-31,-63,263,-81,-28,-58,-375,115,102,209],[0,0,39658,542410,-134,-233,-86,32,47,82,-278,101,87,151],[0,0,38239,542310,-297,108,61,106,297,-109],[0,0,59394,538895,-6,-91,384,-16,6,92],[0,0,59431,539060,-7,-94,377,-18,7,94],[0,0,59442,539224,428,-132,40,81,-429,132],[0,0,59474,539385,429,-138,45,87,-429,138],[0,0,60087,539531,-50,-107,-710,208,27,58,20,-6,13,27,19,-5,7,14,29,-8,4,7],[0,0,59656,539715,-57,79,321,147,240,-329,-24,-10,14,-20,-53,-24,-36,49,-25,-11,-161,220],[0,0,60113,539751,-175,234,165,78,17,-23,25,12,158,-211],[0,0,58717,538855,450,-13,9,192,-450,13],[0,0,58800,539099,229,-5,1,28,115,-2,2,62,-117,3,3,77,-50,2,1,39,-104,3,-2,-59,-38,1,-3,-91,-35,1],[0,0,58813,539341,403,-13,-25,-476,137,-5,31,585,-540,17],[0,0,57885,539529,902,-30,5,102,-436,14,2,49,-172,6,-3,-51,-293,10],[0,0,58609,540078,-11,-372,245,-5,11,372],[0,0,59006,539605,433,180,-55,83,-433,-180],[0,0,59048,539807,288,117,-54,85,-289,-116],[0,0,59052,539979,194,82,-128,188,-81,-35,80,-119,-112,-48],[0,0,58371,538665,688,-21,5,102,-688,20],[0,0,58306,538772,-4,-104,-498,14,4,104],[0,0,57905,538604,-6,-98,368,-14,6,98],[0,0,58469,538586,-5,-97,363,-13,6,97],[0,0,59361,538730,342,-13,-3,-51,-11,1,-3,-47,-79,4,-1,-17,-168,7,1,27,-76,3,3,44,-8,1],[0,0,59882,538780,109,327,143,-30,-84,-253,-17,3,-24,-74],[0,0,59866,538752,-18,-101,150,62,4,24],[0,0,61212,539309,-279,-155,-145,164,278,156],[720,17,43706,548951,-67,-247,468,-92,86,72,37,40,11,45,-8,28,-13,23,-52,40],[0,12,41161,547677,-459,-15,-5,94,459,15],[600,16,44488,550820,-37,323,488,37,19,-170,-214,-18,10,-148,73,-23,55,83,95,-35,-110,-192],[590,14,46823,551404,-588,-51,28,-206,220,19,-11,76,369,32],[350,12,47443,550520,-103,325,-128,-26,60,-190,-189,-38,31,-97,191,38,12,-37],[680,15,46369,547908,116,195,330,-124,-115,-195],[360,11,46269,549586,-176,112,-99,-99,175,-112],[500,18,47901,550612,-169,568,97,18,48,-163,352,66,29,-96,-308,-57,92,-310],[450,16,48568,551157,134,-522,838,136,-25,101,-713,-116,-108,422],[500,13,49733,550965,55,172,86,-17,-30,-94,95,-20,-19,-59,-98,20,-6,-18],[500,12,49611,551176,-56,-157,161,-36,55,158],[620,13,50642,550556,83,266,297,-58,-83,-267],[620,13,50959,550324,83,267,298,-59,-84,-266],[600,14,51741,550258,127,361,-124,27,44,124,-107,23,-110,-310,-108,24,-61,-173],[640,15,51339,549710,-447,-292,158,-152,447,292],[590,15,50130,549676,418,-419,300,188,-200,200,-95,-59,-217,218],[510,13,50936,550066,-355,-282,-123,97,200,160,-148,118,87,70,161,-127,66,52],[480,10,48503,547316,37,-128,-238,-55,-184,62,54,110,91,-32],[850,20,50345,546886,-106,-247,-394,107,105,246],[810,20,51290,547145,486,-325,202,190,-486,325],[760,18,52982,546636,342,-290,-252,-186,-342,290],[440,11,53375,547827,242,-186,125,95,-253,189],[440,11,53516,547947,378,-284,122,103,-378,284],[480,18,52291,548583,-574,-474,-95,72,59,49,-282,214,102,85,281,-215,414,342],[350,12,52751,549178,131,107,-65,50,-131,-107],[350,12,52954,549117,-117,85,-68,-58,116,-85],[0,0,40722,538019,-86,-168,284,-83,221,-73,76,168],[0,0,49362,546155,116,-39,-26,-49,-116,39],[0,0,49244,546188,107,-33,-24,-48,-106,33],[0,0,49437,546312,119,-38,-34,-68,-119,37],[0,0,49347,546092,88,-26,-39,-82,-87,25],[280,10,57626,535209,-439,325,69,59,440,-325],[300,11,57813,534812,105,305,105,-22,-104,-306],[520,19,56653,535502,192,-311,108,42,-192,311],[310,11,57078,535161,206,-206,94,59,-206,206],[400,13,58817,536800,-33,101,86,18,-34,102,-159,-33,-40,119,-115,-24,37,-111,-103,-21,35,-104,158,33,36,-107],[330,12,58560,537429,-27,90,99,19,-30,99,-296,-56,29,-96,86,16,29,-93],[400,13,58422,537109,-91,300,-114,-21,-3,8,-99,-19,-3,10,-126,-24,32,-106,224,43,41,-135,-224,-42,32,-106,104,20,-3,13,118,22,-4,15],[370,13,59076,536821,122,29,100,-77,86,71,-100,76,36,100,-119,27,-39,-108,-119,-28],[520,12,50828,536208,356,-95,42,99,-356,94],[280,10,50728,536494,193,-46,40,104,-193,46],[530,19,46244,537543,382,-103,41,94,-383,103],[530,19,46071,537858,-96,-197,115,-36,96,198],[470,11,48244,541214,-352,133,68,113,352,-132],[380,10,47264,541981,144,239,-137,52,-144,-240],[390,10,46652,542196,202,318,-196,78,-203,-317],[380,10,45150,546224,468,-84,32,110,-469,84],[480,12,45570,546539,-566,135,41,107,566,-136],[660,11,45288,547464,-382,131,-15,144,50,93,407,-140,-79,-145,55,-19],[420,10,46380,547090,-914,277,86,178,914,-277],[680,16,47444,546675,453,-149,117,223,-453,149],[510,12,48328,544186,353,448,-201,99,-214,-273,-168,84,-138,-176],[360,10,48692,540569,144,-31,22,65,-51,11,-48,76,-30,-12],[380,10,49126,540450,-188,176,-47,-31,13,-54,70,-51],[320,10,49189,541585,-294,143,169,228,157,-81,-100,-145,126,-66],[310,10,49799,541326,192,-74,72,118,-62,24,-20,-32,-67,25,-28,-45,-63,24],[440,11,54686,542368,222,-62,-54,-121,-222,62],[460,9,55320,544400,336,-95,72,160,-491,139,-41,-91,155,-44],[360,10,56386,542887,69,155,-184,51,-69,-155],[340,10,56041,542621,63,157,189,-48,-63,-156],[750,15,58291,543716,-75,-164,390,-112,75,165],[440,10,58492,541696,108,235,270,-78,-107,-235],[510,12,57313,542367,115,244,204,-61,-115,-244],[320,9,58174,541207,-234,64,37,85,234,-64],[450,12,61574,539286,-155,207,202,95,113,-153,-119,-55,41,-55],[430,9,60710,537805,-695,183,-116,-278,696,-182],[810,14,59074,537960,104,268,-357,87,-104,-268],[350,9,57379,538310,-55,150,-131,-37,36,-79],[530,19,57503,539213,-552,126,40,112,553,-126],[130,5,57548,538824,-252,54,-31,-89,252,-55],[550,14,56736,539894,408,209,-124,153,-408,-209],[600,13,55841,540022,-208,242,275,149,209,-241],[570,13,56079,540378,-238,301,252,126,239,-302],[410,10,48032,551469,-7,-95,218,-10,7,95],[470,10,44713,549073,-97,277,75,16,229,-247],[380,9,51481,546362,34,88,-157,39,-34,-88],[460,10,52699,550342,-227,54,59,156,227,-54],[500,11,52014,550093,-72,-175,252,-65,72,174],[500,12,55278,549686,-133,68,-241,-294,132,-68],[410,9,55902,549248,-337,137,63,97,337,-138],[320,9,59380,545561,51,104,310,-97,-51,-104],[450,10,64635,544234,-165,62,-58,-97,165,-63],[600,14,66376,547498,308,-110,126,221,-308,110],[520,12,65910,547632,6,-405,-273,-2,-6,405],[410,10,64873,547989,12,-173,273,12,-12,173],[450,9,63868,547675,162,8,-12,152,-162,-8],[570,12,63722,547163,112,227,-291,90,-112,-226],[360,9,62162,547844,233,-13,9,97,-233,14],[520,15,60820,546785,111,225,-209,65,-111,-225],[0,0,37679,544522,-81,-26,-17,34,81,26],[0,0,42817,538308,-127,42,115,219,127,-42],[0,0,43080,538356,-98,33,100,186,146,-50,-46,-86,-48,16],[0,0,48651,536758,42,80,124,-40,-41,-79,-55,18,-7,-12,-58,19,5,11],[0,0,48757,537200,73,-42,66,74,-73,42],[0,0,49801,538088,183,-55,-28,-61,-24,8,-39,-81,-101,30,13,27,-59,17],[0,0,50292,538246,-141,96,65,60,141,-97],[0,0,52383,538240,235,70,8,-11,104,29,40,-90,-32,-42,-315,-46],[0,0,52840,538756,58,10,9,-38,49,8,31,-122,-106,-17],[0,0,54634,539010,27,56,30,-7,-2,-5,90,-22,9,20,77,-11,-16,-36,-65,-35],[0,0,54662,537015,5,-73,-142,-7,-6,73],[0,0,55320,537015,-24,-5,-11,10,-24,-37,-313,134,4,51,20,27,-13,7,7,58,22,9,276,-127,43,-55],[0,0,54757,537215,2,28,20,-3,1,15,117,-6,13,59,-215,69,-12,-159],[0,0,56425,536988,119,14,24,-132,-127,35],[0,0,57810,535542,-110,89,-105,-81,110,-89],[0,0,57704,535679,-385,337,-144,-104,385,-337],[370,13,59060,537242,102,-61,-19,-109,123,-13,18,109,123,36,-43,92,-133,-39,-99,60],[370,13,58805,537384,121,28,100,-76,86,71,-100,76,36,100,-119,27,-39,-108,-119,-28],[0,0,58597,536676,128,-6,-6,-83,-128,6],[0,0,60314,536638,-130,237,236,81,130,-237]]};

;

/* js/roofs.js */
// 건물 표시는 위치를 읽는 보조 레이어다. 체험 가게와 실제 건물을 매칭하지 않는다.
(function(A){
  'use strict';
  const cache = new WeakMap();

  function outlines(data,unit) {
    if(cache.has(data))return cache.get(data);
    const factor=unit/data.scale;
    const shapes=data.items.map(row=>{
      let [x,y]=data.offset;
      let west=Infinity, east=-Infinity, south=Infinity, north=-Infinity;
      const xy=[];
      for(let i=2; i<row.length; i+=2){
        x+=row[i];y+=row[i+1];
        const u=x*factor,v=y*factor;
        xy.push(u,v);
        west=Math.min(west,u);east=Math.max(east,u);
        south=Math.min(south,v);north=Math.max(north,v);
      }
      return {xy,west,east,north,south,height:row[0]/10,floors:row[1]};
    });
    // 북쪽 지붕부터 그려 가까운 건물이 먼 건물과 겹칠 때 순서를 보전한다.
    shapes.sort((a,b)=>b.south-a.south);
    cache.set(data,shapes);
    return shapes;
  }

  function relief(roof,zoom){
    // 시각적 높낮이는 지도 확대율에 맞춰 제한한다. 미기재 건물은 평면으로 둔다.
    if(zoom<14.65||(!roof.height&&!roof.floors))return 0;
    const weight=roof.height?Math.sqrt(roof.height)/2:Math.sqrt(roof.floors)*.85;
    return Math.min(15,weight*Math.min(2.6,.4*2**((zoom-14.7)*.88)));
  }

  A.drawRoofs=(ctx,frame,palette)=>{
    const data=A.roofs;
    if(!data||frame.zoom<14.5)return;
    const {width,height,zoom,x,y}=frame;
    const buildings=outlines(data,frame.unit);
    const flat=new Path2D(),raised=[];
    for(const shape of buildings){
      const left=x(shape.west),right=x(shape.east);
      if(left>width+16||right<0||right-left<1.6)continue;
      const top=y(shape.north),bottom=y(shape.south);
      if(top>height+16||bottom<0||bottom-top<1.6)continue;
      const d=relief(shape,zoom);
      const points=shape.xy;
      let path=flat;
      if(d>.82){
        path=new Path2D();
        raised.push({path,d,points});
      }
      path.moveTo(x(points[0]),y(points[1]));
      for(let p=2;p<points.length;p+=2)path.lineTo(x(points[p]),y(points[p+1]));
      path.closePath();
    }
    ctx.save();
    ctx.globalAlpha=Math.min(1,.68+(zoom-14.5)*.23);
    ctx.fillStyle=palette.roof;
    ctx.fill(flat);
    if(zoom>15.05){
      ctx.lineWidth=.65;
      ctx.strokeStyle=palette.eave;
      ctx.stroke(flat);
    }
    if(raised.length){
      ctx.lineWidth=.8;
      for(const {path,d,points} of raised){
        const dx=-d*.28;
        const side=new Path2D();
        let a=x(points.at(-2)),b=y(points.at(-1));
        for(let p=0;p<points.length;p+=2){
          const u=x(points[p]),v=y(points[p+1]);
          side.moveTo(a,b);side.lineTo(u,v);side.lineTo(u+dx,v-d);side.lineTo(a+dx,b-d);side.closePath();
          a=u;b=v;
        }
        // 실제 높이 또는 층수 정보가 있을 때만 벽면과 처마를 그린다.
        ctx.save();ctx.translate(d*.23,d*.31);ctx.fillStyle=palette.shade;ctx.fill(path);ctx.restore();
        ctx.fillStyle=palette.wall;ctx.fill(side,'nonzero');
        ctx.save();
        ctx.translate(dx,-d);
        ctx.fillStyle=palette.top;ctx.fill(path);
        if(d>1.6){ctx.strokeStyle=palette.eave;ctx.lineWidth=.52;ctx.stroke(path);}
        if(zoom>=16.55&&d>3.25){
          let count=0;
          ctx.beginPath();
          for(let i=0;i<points.length;i+=2){
            const j=(i+2)%points.length;
            const a=x(points[i]),b=y(points[i+1]),u=x(points[j]),v=y(points[j+1]);
            if(Math.abs(u-a)+Math.abs(v-b)<7||v-b>u-a)continue;
            ctx.moveTo(a,b);ctx.lineTo(u,v);count++;
          }
          if(count){ctx.strokeStyle=palette.ridge;ctx.lineWidth=.78;ctx.stroke()}
        }
        ctx.restore();
      }
    }
    ctx.restore();
  };
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/basemap.js */
// 서울 일대의 공개 벡터 자료를 오프라인으로 그린다. 좌표계는 Leaflet 기본값인 EPSG:3857.
(function (A) {
  const FONT = '"Alley UI", Pretendard, -apple-system, "Malgun Gothic", sans-serif';
  // 배경 도로를 여러 명도로 나눠 가게 기호와 지도 글자가 먼저 읽히게 한다.
  const palettes = {
    night:{
      land:'#0F2033', water:'#143D58', park:'#174442',
      roof:'#243B50',top:'#354F67',wall:'#172D42',eave:'#526D83',shade:'rgba(5,15,28,.56)',ridge:'#638196',
      localLine:'#102237',local:'#365168',midLine:'#112339',mid:'#4B637B',
      mainLine:'#10253D',main:'#60798E',rail:'#62BAA6',track:'#1B5361',
      halo:'rgba(12,30,48,.94)',station:'#F5FAFF',road:'#BCD0DF',leaf:'#ABD8C0',river:'#9ED6EA',
      metro:'#6DD9B0',branch:'#FFCF6F'
    },
    day:{
      land:'#ECEEEB',water:'#B5D8EB',park:'#D0E5D1',
      roof:'#E1E4E2',top:'#F2F3F1',wall:'#C5CBCB',eave:'#CED3D3',shade:'rgba(103,128,136,.21)',ridge:'#fff',
      localLine:'#DDE2DE',local:'#FFFFFF',midLine:'#D5D9D6',mid:'#FFFEFA',
      mainLine:'#E2D6BA',main:'#FFF1CE',rail:'#ABB8BA',track:'#FBFCFB',
      halo:'rgba(255,255,255,.96)',station:'#26394F',road:'#59646F',leaf:'#39634A',river:'#2F6385',
      metro:'#15814C',branch:'#986812'
    }
  };
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const indexes = new WeakMap();
  // 약 500m 단위의 셀에 도형 번호를 저장한다. 한 도형이 여러 셀에 걸쳐도 한 번만 그린다.
  function indexFor(data) {
    if (indexes.has(data)) return indexes.get(data);
    const unit = data.scale || 100000, cell = unit / 200;
    const buckets = new Map(), ways = data.ways;
    function visit(west, south, east, north, fn) {
      for (let x = Math.floor(west/cell); x <= Math.floor(east/cell); ++x)
        for (let y = Math.floor(south/cell); y <= Math.floor(north/cell); ++y)
          fn(x*65536+y);
    }
    ways.forEach((w,i) => {
      let west=w[2], south=w[3], east=west, north=south;
      for (let k=4;k<w.length;k+=2) {
        west=Math.min(west,w[k]); east=Math.max(east,w[k]);
        south=Math.min(south,w[k+1]); north=Math.max(north,w[k+1]);
      }
      visit(west,south,east,north,key=>{
        const bucket=buckets.get(key);
        if (bucket) bucket.push(i); else buckets.set(key,[i]);
      });
    });
    const query = (nw,se) => {
      const ids = new Set();
      visit(nw.lng*unit,se.lat*unit,se.lng*unit,nw.lat*unit,key=>{
        const bucket=buckets.get(key);
        if (bucket) for (const i of bucket) ids.add(i);
      });
      return ids;
    };
    indexes.set(data,query);
    return query;
  }

  // 지명은 지형을 따라가되 역 이름이 먼저 자리를 차지한다.
  function lettering(ctx,frame,p) {
    const {width,height}=frame, named=new Map();
    const margin=frame.pad+3;
    const occupied=frame.keepout.map(([l,t,r,b])=>({
      x:(l+r)/2+frame.pad,y:(t+b)/2+frame.pad,w:(r-l)/2,h:(b-t)/2
    }));
    function available(x,y,w,h,gap=4) {
      if(x-w<margin || y-h<margin || x+w>width-margin || y+h>height-margin)return false;
      if(occupied.some(b=>Math.abs(b.x-x)<b.w+w+gap && Math.abs(b.y-y)<b.h+h+gap))return false;
      occupied.push({x,y,w,h});
      return true;
    }
    function text(label,x,y,color,halo=3) {
      ctx.strokeStyle=p.halo;
      ctx.lineWidth=halo;
      ctx.strokeText(label,x,y);
      ctx.fillStyle=color;
      ctx.fillText(label,x,y);
    }
    ctx.textBaseline='middle'; ctx.textAlign='center';
    const zoom=frame.zoom;
    const stations=[];
    const icon=zoom>=14.5;
    for(const [label,lat,lng,lines] of A.stations||[]) {
      const x=frame.x(lng*frame.unit), y=frame.y(lat*frame.unit);
      if(x<-100 || x>width+100 || y<-24 || y>height+40)continue;
      const distance=Math.hypot(x-width/2,y-height/2);
      const priority=distance<60?-1:distance/(1+.35*(lines.split(' · ').length-1));
      stations.push({x,y,label:label.replace(/^경의중앙선 /,''),line:lines.split(' · ')[0],priority});
    }
    stations.sort((a,b)=>a.priority-b.priority);
    for(const s of stations) {
      const {x,y,line}=s, color=line==='2호선'?p.metro:p.branch;
      const label=A.language?.english?A.language.station(s.label):s.label;
      if(frame.home?.name===s.label){
        const custom=frame.home;
        const dx=frame.pad+custom.x,dy=frame.pad+custom.y;
        ctx.font='600 '+(custom.compact?12:14)+'px '+FONT;
        text(label,dx+(custom.compact?0:12),dy,p.station,4);
        if(!custom.compact){
          const cx=dx-ctx.measureText(label).width/2;
          ctx.beginPath();ctx.arc(cx,dy,9.5,0,Math.PI*2);
          ctx.fillStyle=color;ctx.fill();
          ctx.strokeStyle=p.halo;ctx.lineWidth=2;ctx.stroke();
          ctx.font='600 12px '+FONT;ctx.fillStyle=p===palettes.night?'#142030':'white';
          ctx.fillText(line[0],cx,dy+.5);
        }
        continue;
      }
      const size=icon?14:12;
      ctx.font='600 '+size+'px '+FONT;
      const w=ctx.measureText(label).width, pad=icon?24:0;
      const offset=zoom<13.25?10:zoom<14.5?14:26;
      const half=(w+pad)/2;
      const spots=[[0,-offset],[0,offset],[-half-12,0],[half+12,0],[-half+3,-offset],[half-3,-offset],[-half+3,offset],[half-3,offset]];
      const place=spots.find(([a,b])=>available(x+a,y+b,half+4,icon?11:8,4));
      if(!place)continue;
      const sx=x+place[0],cy=y+place[1];
      if(zoom>=13.25) {
        ctx.beginPath(); ctx.arc(x,y,4,0,Math.PI*2);
        ctx.fillStyle=color; ctx.fill();
        ctx.lineWidth=1.8; ctx.strokeStyle='white'; ctx.stroke();
      }
      text(label,sx+pad/2,cy+.5,p.station,4);
      if(icon) {
        const cx=sx-(w+pad)/2+10;
        ctx.beginPath(); ctx.arc(cx,cy,9.5,0,Math.PI*2);
        ctx.fillStyle=color; ctx.fill(); ctx.strokeStyle=p.halo; ctx.lineWidth=2; ctx.stroke();
        ctx.font='600 12px '+FONT; ctx.fillStyle=p===palettes.night?'#142030':'white';
        ctx.fillText(line.startsWith('GTX')?'G':line[0],cx,cy+.6);
      }
    }
    return ({label,x,y,angle,kind,len})=>{
      if(!label || !/[가-힣]/.test(label) || label.length>18)return;
      const distance=kind===3?460:kind===4?320:380;
      const old=named.get(label)||[];
      if(old.some(p=>Math.hypot(x-p.x,y-p.y)<distance))return;
      const size=kind===3?16:kind===4 && zoom>15.5?14:12;
      ctx.font='500 '+size+'px '+FONT;
      const w=ctx.measureText(label).width;
      if(len<w*.62)return;
      const co=Math.abs(Math.cos(angle)),si=Math.abs(Math.sin(angle));
      if (!available(x,y,(w*co+size*si)/2+5,(w*si+size*co)/2+3,zoom<15?16:9))return;
      old.push({x,y}); named.set(label,old);
      ctx.save(); ctx.translate(x,y); ctx.rotate(angle);
      text(label,0,0,kind===4?p.leaf:kind===3 || kind===6?p.river:p.road,kind>=3?2:3.5);
      ctx.restore();
    };
  }

  // 긴 강이나 오목한 공원에서 중심점이 땅 밖에 떨어지는 것을 막는다.
  // 세로 단면을 잘라 가장 넓은 내부 구간에 이름을 붙인다.
  function areaLabel(w,frame,minX,maxX) {
    const left=Math.max(frame.pad,minX),right=Math.min(frame.width-frame.pad,maxX);
    if(right-left<38)return null;
    let best=null;
    for(const frac of [.5,.33,.67,.2,.8]) {
      const x=left+(right-left)*frac,cuts=[];
      let ax=frame.x(w[w.length-2]),ay=frame.y(w[w.length-1]);
      for(let k=2;k<w.length;k+=2){
        const bx=frame.x(w[k]),by=frame.y(w[k+1]);
        if((ax<x)!==(bx<x)) cuts.push(ay+(by-ay)*(x-ax)/(bx-ax));
        ax=bx;ay=by;
      }
      cuts.sort((a,b)=>a-b);
      for(let i=1;i<cuts.length;i+=2){
        const start=Math.max(frame.pad,cuts[i-1]),end=Math.min(frame.height-frame.pad,cuts[i]);
        const score=Math.min(end-start,48)*(1-Math.abs(.5-frac));
        if(end-start<20 || (best&&best.score>=score))continue;
        best={label:w[1],kind:w[0],x,y:(start+end)/2,len:right-left,angle:0,score};
      }
    }
    return best;
  }

  // 불빛은 밤 지도에서 연장할 가게 주변을 알아보는 표시다.
  // 선을 새로 잇지 않고 기존 골목·생활도로 선과 짧은 여운만 밝힌다.
  function lightStreets(ctx,frame,paths,small,mid){
    if(!frame.lamps?.length)return;
    const r=clamp(82*2**((frame.zoom-16)*.6),34,119);
    for(const [lat,lng,decided] of frame.lamps){
      const x=frame.x(lng*frame.unit),y=frame.y(lat*frame.unit);
      if(x<-r||y<-r||x>frame.width+r||y>frame.height+r)continue;
      ctx.save();
      ctx.beginPath();ctx.rect(x-r,y-r,r*2,r*2);ctx.clip();
      const ambient=ctx.createRadialGradient(x,y,0,x,y,r);
      ambient.addColorStop(0,'rgba(255,202,94,.56)');
      ambient.addColorStop(.3,'rgba(255,161,40,.32)');
      ambient.addColorStop(.68,'rgba(255,161,40,.085)');
      ambient.addColorStop(1,'rgba(255,173,66,0)');
      ctx.globalAlpha=decided?1:.22;
      ctx.fillStyle=ambient;ctx.fillRect(x-r,y-r,r*2,r*2);
      if(!decided){ctx.restore();continue;}
      const line=ctx.createRadialGradient(x,y,0,x,y,r);
      line.addColorStop(0,'rgba(255,225,156,1)');
      line.addColorStop(.31,'rgba(255,214,128,.84)');
      line.addColorStop(.67,'rgba(255,175,70,.38)');
      line.addColorStop(1,'rgba(255,164,61,0)');
      ctx.strokeStyle=line;
      ctx.lineWidth=Math.max(1.4,small*.87);ctx.stroke(paths[0]);
      ctx.globalAlpha*=.72;
      ctx.lineWidth=mid*.91;ctx.stroke(paths[1]);
      ctx.restore();
    }
  }

  function draw(ctx,frame,data,ids,p) {
    const {land:LAND,water:WATER,park:PARK}=p;
    const {zoom,width,height}=frame;
    ctx.fillStyle=LAND; ctx.fillRect(0,0,width,height);
    ctx.lineJoin='round'; ctx.lineCap='round';
    const paths=Array.from({length:7},()=>new Path2D()), labels=[];
    for(const id of ids) {
      const w=data.ways[id],kind=w[0],label=w[1];
      if ((kind===0 && zoom<13) || (kind===5 && zoom<13.25))continue;
      const area=kind===3 || kind===4;
      const annotate=label && (area || (kind===1?zoom>=14.5:zoom>=13));
      const path=paths[kind];
      let a=frame.x(w[2]),b=frame.y(w[3]), length=0,candidate=null;
      let minX=a,maxX=a,minY=b,maxY=b;
      path.moveTo(a,b);
      for(let i=4;i<w.length;i+=2) {
        const x=frame.x(w[i]),y=frame.y(w[i+1]);
        path.lineTo(x,y);
        if(annotate) {
          if(area) {
            minX=Math.min(minX,x); maxX=Math.max(maxX,x);
            minY=Math.min(minY,y); maxY=Math.max(maxY,y);
          } else {
            const dx=x-a,dy=y-b,len=Math.hypot(dx,dy);
            length+=len;
            const cx=(x+a)/2,cy=(y+b)/2;
            const inside=cx>frame.pad+20 && cx<width-frame.pad-20 && cy>frame.pad+16 && cy<height-frame.pad-16;
            const score=len+(inside?200:0);
            if(cx>=0 && cy>=0 && cx<=width && cy<=height && (!candidate || candidate.score<score)){
              const angle=dx<0?Math.atan2(-dy,-dx):Math.atan2(dy,dx);
              candidate={label,kind,x:cx,y:cy,len,angle,score,inside};
            }
          }
        }
        a=x;b=y;
      }
      if(area) {
        path.closePath();
        if(annotate && maxY-minY>22 && maxX-minX>40) {
          const anchor=areaLabel(w,frame,minX,maxX);
          if(anchor)labels.push(anchor);
        }
      } else if(candidate && length>50) {
        candidate.len=Math.max(candidate.len,Math.min(88,length)/1.5);
        labels.push(candidate);
      }
    }
    ctx.fillStyle=PARK; ctx.fill(paths[4]);
    ctx.fillStyle=WATER; ctx.fill(paths[3]);
    A.drawRoofs?.(ctx,frame,p);
    const scale=2**(zoom-16);
    const stroke=(kind,color,weight)=>{
      ctx.lineWidth=weight;ctx.strokeStyle=color;ctx.stroke(paths[kind]);
    };
    stroke(6,WATER,clamp(scale*5,1.3,18));
    const small=clamp(3.3*scale,1.05,12), mid=clamp(7.3*scale,1.65,24), main=clamp(12*scale,2.2,36);
    if(zoom>=14.5)stroke(0,p.localLine,small+1.2);
    stroke(0,p.local,small);
    stroke(1,p.midLine,mid+1.6);
    stroke(2,p.mainLine,main+1.8);
    stroke(1,p.mid,mid);
    stroke(2,p.main,main);
    if(p===palettes.night)lightStreets(ctx,frame,paths,small,mid);
    if(zoom>=13.25) {
      const rail=clamp(scale*2.25,1.6,6);
      stroke(5,p.track,rail+1.8);
      stroke(5,p.rail,rail);
      if(zoom>15.1){
        ctx.setLineDash([rail*.44,rail*2.1]);
        stroke(5,p.track,rail*.81);ctx.setLineDash([]);
      }
    }
    const paintLabel=lettering(ctx,frame,p);
    labels.sort((a,b)=>b.kind-a.kind || Number(!!b.inside)-Number(!!a.inside) || b.len-a.len).forEach(paintLabel);
  }

  function makeFrame(map,origin,width,height,data) {
    const zoom=map.getZoom(),size=map.options.crs.scale(zoom);
    const unit=data.scale||100000, xScale=size/(360*unit), xOffset=size/2-origin.x;
    const yl=new Map();
    function y(value) {
      if(yl.has(value))return yl.get(value);
      const lat=value*Math.PI/(180*unit);
      const p=(1-Math.asinh(Math.tan(lat))/Math.PI)*size/2-origin.y;
      yl.set(value,p);
      return p;
    }
    return {zoom,width,height,unit,pad:(width-map.getSize().x)/2,x:v=>v*xScale+xOffset,y};
  }

  A.basemap=function(map) {
    const L=globalThis.L, data=A.streetData;
    if(!data || !Array.isArray(data.ways))throw new Error('도로 데이터를 불러오지 못했습니다.');
    let palette=palettes.night,keepout=[],lamps=[],home=null,boundsSignature='';
    const select=indexFor(data);
    const Layer=L.Layer.extend({
      reserve(rects,station,lit=[]){
        const signature=JSON.stringify([rects,station,lit,!!A.language?.english]);
        if(signature===boundsSignature)return;
        keepout=rects;home=station;lamps=lit;boundsSignature=signature;this.queue();
      },
      setTheme(name){
        const next=palettes[name]||palettes.night;
        if(next!==palette){palette=next;this.queue();}
      },
      onAdd() {
        const canvas=this.canvas=L.DomUtil.create('canvas','leaflet-zoom-animated alley-base',map.getPane('tilePane'));
        canvas.style.cssText='position:absolute;left:0;top:0;pointer-events:none;transform-origin:0 0';
        canvas.setAttribute('aria-hidden','true');
        this.render();
        if(document.fonts)document.fonts.load('600 14px "Alley UI"','성수역').then(()=>this.queue(),()=>{});
      },
      onRemove() {
        if(this.pending)cancelAnimationFrame(this.pending);
        this.pending=0;
        this.canvas.remove();this.canvas=null;
      },
      getEvents() {
        return {move:this.move,zoom:this.move,zoomanim:this.animate,resize:this.queue,
          moveend:this.queue,zoomend:this.queue,viewreset:this.queue};
      },
      queue() {
        if(this.pending || !this.canvas)return;
        this.pending=requestAnimationFrame(()=>{this.pending=0;if(this.canvas)this.render();});
      },
      animate(event) {
        if(!this.origin)return;
        const scale=map.getZoomScale(event.zoom,this.zoom);
        const point=this.origin.multiplyBy(scale).subtract(map.project(event.center,event.zoom))
          .add(map.containerPointToLayerPoint(map.getSize().divideBy(2)));
        L.DomUtil.setTransform(this.canvas,point,scale);
      },
      move() {
        if(!this.origin)return;
        const scale=map.getZoomScale(map.getZoom(),this.zoom);
        const point=this.origin.multiplyBy(scale).subtract(map.getPixelOrigin());
        L.DomUtil.setTransform(this.canvas,point,scale);
        const offset=map.layerPointToContainerPoint(point),size=map.getSize(),slack=this.pad*.25;
        if(offset.x>-slack || offset.y>-slack || scale*this.width+offset.x<size.x+slack ||
          scale*this.height+offset.y<size.y+slack || scale>1.6)this.queue();
      },
      render() {
        const size=map.getSize();
        if(!size.x || !size.y)return;
        const pad=this.pad=clamp(Math.round(Math.min(size.x,size.y)*.28),110,240);
        const width=this.width=size.x+2*pad,height=this.height=size.y+2*pad;
        const position=map.containerPointToLayerPoint([-pad,-pad]).round();
        const origin=this.origin=map.getPixelOrigin().add(position);
        this.zoom=map.getZoom();
        const ids=select(map.unproject(origin),map.unproject(origin.add([width,height])));
        const canvas=this.canvas;
        const dpr=Math.min(window.devicePixelRatio||1,2,Math.sqrt(8000000/(width*height)),4096/Math.max(width,height));
        const w=Math.round(width*dpr),h=Math.round(height*dpr);
        if(canvas.width!==w || canvas.height!==h){canvas.width=w;canvas.height=h;}
        canvas.style.width=width+'px';canvas.style.height=height+'px';
        const ctx=canvas.getContext('2d',{alpha:false});
        ctx.setTransform(w/width,0,0,h/height,0,0);
        draw(ctx,{...makeFrame(map,origin,width,height,data),keepout,home,lamps},data,ids,palette);
        L.DomUtil.setTransform(canvas,position,1);
      }
    });
    return new Layer().addTo(map);
  };
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/walk-data.js */
// © OpenStreetMap contributors · ODbL 1.0 · https://www.openstreetmap.org/copyright
globalThis.Alley=globalThis.Alley||{};
globalThis.Alley.walkData="sCrgnOUjvN2SeeMF0B40pQiQAY0DDNwCNA8YigEGIqYB5wHaBtcC4wn2GyadCxJ4QroDEJQJAqkBAnkE1wOYAf8GYuAKJPkKVoICOJIKJpMBHm1i9QYO/AEYhgME4gEe+gTYBNoBywuOFGb9BSDzATLOBw7hEWSMEgzlBwjiBmipBQyPARC1AVStBmSeEFQeUMcHCKEBKNsGFNYLzAKfAgShARzBB90IrCEgswySAqANmAPfBagCrQmKA5AS0wueFRTBDDaIAUDWCfoB3QjIAYQKYsICggG7CxqIARCwCsYBjQzqAVYkowlE6gq/CJYV+gGwCJAB0QRMswKiBMkFHMUFfC6rC/wiNNMBtAHhBZAB2gaEB+0D8QGeQpkBzDyFBKoRvgem6QGHBsoRXN8BMsACVvsBgAHfBUrhAViJAiTMAlz5AYwCqAvhC5QN4AfkJyAzKCsqJwbNDyiuDzAXNBE0CTQBNAgyDDAWApUFLLIFiQzuAjYCzAEGMAK6AQYyAtwBBjQAXAQKPxI/FjncD+vOBAyNCtABzAfUAcsIMpYJlAG9AogDrgJCiAJ2K3wvwxCwBkjJASicAboCcbYDsQHWBskC/wveKJQIpgKiArEFBlcGN2jfAwhbCEvTEJobJoMBPh7QBs4GHMsDTpgBFlGAAVq0Bs4C6Q+6DvQB/gEWrQsc8hCmATxe0xDKAUDSA6QK8gGZCJoE0wfBD5QimgIvdsQBer0JMnkohguCAZcL6AG/AX6ODoIC1woyIiK0C9QBmQ0oogOaBbwMsRDQBYQB/gyAAeoCNIsJLtwJKsICNIECDMUPAK4RHoEBJHiCASDeAdcQhgKeAZQB4gwElQs+rguUAssKMjSIAfkBELwNiAE8jxLsCyDNClL4CnaEAWCiASqhDBauDRidDVCsDgzFDiTuDjSJDxSsD+gBwAQ41wE43QGYAaQCKL0T3AKKAXziExgpQLECDP4CjwSKCpIBTKoBrwkE1AJOHM4D0h+9CN4axQTOEJYCowjVBcCoAegJyAWuB5AEfYBNMIoBWs0DJBowHhJ8FGUSCgKnAWTxAy7qBTAqMPUGKMIHJiIKxQkIoAEYgwEWEh7sCbUQvhckGsoBlQEUIxzTA078ARoz3gHnAzqRASqDAgaYASCRAR4INo0EXjBIATz/AQSeBsgBRBDdCgicAXCDAmSwDDS3CzQoSqAMFNcLNChc7gwCpwwyJjyqDUIOKAgUsQwUoBAM6wMQjwwCigz1FKINIooFHu0FVmlWcSQ5KEMO1QEeGhYuCBESvAIoiwIIdg4rOo0BMN8CDLABEC0W8wEwHr8EjBvgAvIIuAXYBoYB5wOaAvEFzgGnAdABtQGQAZkBoAG/AcYBrQKuAc0C+w2EGsoBFTiHBApPAPYPyAnhDRQSHgy9E94nKCoiLiA0DtURFowDSOMClAGcCqIFW1SpA0yLBZoM0AoK+QPLFIYKFDwOPpYFe+wUz9AEpgiUARKLAvoF8AESkwLlC7YN7AJcxgWSArUQgBO6B6UGNsYBSuYFhAEDdoUFFuoEVD1Y4wJuIroBzgk+gwSkA4EEpAG4BJ4B3QavFN4Plgi+A+YHJqMPoiUwtxLGAawKBuEIHG129BIo8Q7aBE9OZwLmA0q9AiKBAYIBLFDNAvcJyhmYATiyATTMDJ4E5gGxB7kOhjydBLIQCoADQNkCHIgDxAFakAH86QHuB7IEiAe0A/sC3hbRCtoTSDoMuwQkJi4gCA0KfhRVEg6WAaUDejUgGqgBpgYUECgeUNkEEAwoIh6xCB66BA4GLBIgnQgixAQKkwQEjggKuwYMsQEGlAQEgQQA7gNWWiQCWqEI9Q+WIAraCQj3DDgUJpUDFCcWEh6qEQ6JERIQDKARApUREg5WswEmmAIIiQTkAZ4DFoARKucQIFUckA4SwgI4+QQiHiokQpkFNtMBJBwkHggbwAHJCBgUKCCQBfILtw/sHQybBALWAhqbAQzNATAhIs0DJBA4GCYSYsEGHF8EdhziDCC7DCKYByqTCQTHAyYgLv4JAtUJJCAeVNIDwgOIAakBhwr6ECz8Ex7zECaWDhydChLIBxCXA9wPImARkAEbmQreH0DdAeQCqQiVDOgNigeQAzTJAUaNAgaQAQL4AiL1AxiBAiwSDpwCsgG+BL4BPcwCkwHoAdgO7ALBDDTrAUr9ATDFAbUTlCB6rwmGAZwBlgPcA5wBCMYTpcUEiAGSAgzNAjKJBwSkBaAC7AKxB7ISeDCOELMBrALrB8cTgiPwBJwB1gVQHJcCKqUDJPsBGnNufBS0AZoBigYypRII4A0KZQRN2wmYF1KlAlL3AXzVAn6vAvQBtQQqewT9ARaKAZgDGRBLiQ32IJ4CoQj6DoTBAk7JAZsF1hDlC+IMHk8cT+YDvAQ8nQEIxgGWASEeO8IBsgGaAhyuCPgE4xTgF64GjB0GoQR6OFqVBlLfAXrzAQ6mAT7dAjboDLQBwwyQA/UDKlCeBZQK0RSuGjBA2gTNEcoLmAqgBOgIEssBgxTEE5YE9wyyAt4NaqMJXoABuArYDR5jgRLkC3TZA7AGywV4xg3kBLwCfLcEjALzBpQDgAE42A4G9w7RCtgZLKkB5gfgCZYBvQGqAfsQ5xOsF4wGngiyBMMEgASEEMoDwQyGA5PCBKQCyweWCqoyPHcmX1g2ZDZ0MngokAEqrgEm+QaEBA54Dm7GARnmAQOOAhDqAR79AcqFArcKsCbkA9UOJA4CmQEUQjSoAVIrDj+cB9YDaA2XEqgeRKMGCrYCCrECOCB8KnjdAo4HqgayBL0PsgE3oRO6HsYGiA0IwQEovwEwqQG2AocIvgPUCYYBBVq1CAawCOwDvQfCAmHnDoQNCsYFHPkCQLwCNHqGBbYCRCraAu4KsgESiAKRCBKaCIQByQeFFLAUwAeGCYIB9QJi+QHcA5cOYjdCJfgC0gvgAeoEXhVexAP9E6AQHGyGAY4DHmicAlVaCyaVBz6CBmR8WN8IHtMKFmJAUjSSCAiiBiT9DRyyES6jCoQBRULGBWKDBnrqBAiDBXiRAwBcApgBAowBCsoEftAGBKULkAEAHMgKWtMCQsUHhAHiASSHATCXAUa/B4oBtg3BE84URr0FFNUBIO0CCqkCRNALhgG5BVAtMtYEyALRAYAD6gkSsRJCiAWeAoIC1AKxArcQthIc6hEurxO+A94VxgGvBf4C9Qo4tgzGAvMKEpkFFpAO9gXDA3ifAoIC8wZapQLrFPIn0AHDA3yrDCbaDsQDpwgqugbeAtUBJrUNhAHgDQR/AjkEaX4jONAERscKHoUBlAHtA2yOE6AB8RHkApkCcNQELIoKoxXUG06lA44BgQHoAfwCHrsPmAPnAlb2CWbqA7ICuAOUB/0QwgHGAv8S3iGIAZUBOukJ4gObA54BohT0A8cRigiaEXQETG/3EJAN/gKhCswMjAaOArUHdMGNBGiABqQKoNEBvAFWigGxA9QHtAOJELQUggqYAbACgAPLCN4TyAOlDVIYwgEhYgqOATJMDpQBM8IBqQQGngUU1QU+e1DqB9MOthTWApQCxgLUBXIRjAHWBAyBEBqOC2Idckk8Mzw5Hj0GVQQzEEUGhwQojgNy5wEahAqMAjgIyw4OuAa/ErYfBPUCnAPVBJgB4AUwkQUqowF04wnYAfgNOLsBWJsF7AGeBiJvfrEHBJ4JkgGWBaACmRDsAcgOLJ8BSpEHggGXCPUSiBN6+AYQjQNUsAVC+QVqzAV65AVgoQwo7gX+AsUBmgO0CeICoQxi4hBcxwpcpgVS2AS6AfsT3RKYH6wB4gU40w6UAZYTogTfEoABIYIBvBJAuQ5GsgySAqUFTswBVJ0DLMoBMlGhC4YYOJYHiAFRNJMH7gr2AzKBA0LTB1hVyRPsJd4G/Qs0ngyAB+8HhgLmAZgBhwulEeISrAGGASZlKMYBTDfECKAOOJEB5AHyAnS7AQD4AUjDCYABqgrrDtYTpAH1ECD4Cki/CugBfLIGvhE26QHGAesGfuUDxw3AGtQFpgIolAEib4YCuwfoB4QMRMsSIsoFuAGiBSKDAeIB7QY65A6/FNQQKrsCeP0CSNkBZN4KZvcPEC/gAf4T8AbbCKYBlwV21QOEAeAP4AGFESxB7AH8AqMUxBPqAaYKsAScBbACoQmaAdkETrsCmgGyEmz5A6QC+Qks8gqYAecHKIwKkgHTBnKBCxoq8gGoA0bsEZ0VyhI0+QYwtwEq6giCAZUIMOgIjAEoigHtB/QBdYwCrQiiAqQGUOcCsASyC7QB0w5W2gfGAZEFMKEBmAH5A/cUrBYGgAGoAZABqgnWBO4DfLYEwglC6wGqAecC0A/TtwOaAYIJPBYIFiQYOLUCCukF0gFsVMsBpwW0DUgYDA5AJlIwJPUCUF7jCrYk1gLLDJcH8CJq0QN44QOSAY4Epgf2AhSEAUAlpAM0VPYBGtUBCk1GnQMKhgQ65wZ09QNo4QUMuAIA0AGWAcsF7w2WI5YCugcuVTqZAQSPBCCeAyyNARJJFm0Kb/wI2gJY3gNGrwG1EtQIjgOsAYoB4QJ29wJqmwIoognWBJEIKKoKxgKRAQL7ARKRAhCYB3rvClStAQ6wDUDvDQaeDkynDjw3jxTEKYYCKj67B3TcB6wBJkAkcNEN0AGhAz6pAd4EiAM8JMkMwhncAaADCsYCAqsDFoMBBuQFYNADMi8iXxLEAZIBzQIY3wVWHArJDIoBghBenwIw/wsEpAwoHCi1AoABjQRg/gcGlQycAZoNarkLmALWARDUDJ4B4wtkLE4EiAEENAokEiQW4ROeHhKxD3agDawEkw6qAfwR4gHDDg7KD+IB8QKCA80G7gK+Ay4XHN0BNtULggG0AoQBH+ABqwGzFYQglgGaCAaLA3y3BhLUC3qTARCXBgqZDhD8DhA0lAIo1gOfCuAB3AQ47QUk6g9ylQ0Kwghw6wQ2qQL8A+ALDssEFvUGIvYF5xLKCyTAAn7WB4QCqQ4M3gMEYp4ClA1GhQEmgwwK4g/SAZUDBO0EmAGGAZgCCroFmAOEAf8LkgPgC+cS0gayAR6UA7QBtAG4A5YB4gacAfwGNPMOGPIBmAK2BeIDpws+nhNCzQkG0wkEjgS3DewaoAaVCVrABESuA/oEtQW6AaAMjgL5ByZfuwrWIo4BJuQBFugB3Q2SA5wOkRCuFErnATKyAhCFBLIBaFo9pgFs4gGSATSCAzixAacIhg9kQBSlC0bjASC8AjT8AQ6qCZwBwwpKsBF02RC2AeQLCJUMMp8B3gGEDDCKA6QBYmRHIpgBHhZ4VEiOAeYBowGGAqkKhAFRvxPgFkakCsQBvwN65QgyuAxE+wneAtUIOuAGStMDRLgByAGcCSadBDAhKht8oAO0AucBlgGrC44CnAS8AcADogGaAqwBwAIc4AinFdgMmgK8BCKLDCrmECidDAxY0AHZAUqMDMAD8QR4/wgEjgSkAfcITk8SkBKYAdUOpgGyA64B/gMELQwgZpkJVMgSGocFYoACeIENsgHmAzz4BM0Uig9A1Ag6vQlIDATyBboB6QR6WKABjwg8mgJyogcuGCa+Awg2jgG4BNwBzxEG4BPAAp8HvgHJBaYBugs4ugIygxR+/g7gApMNsxHuJ8wBhwVwwQKoAd0DeOUCkALdBkxS4AHOB4gBvgSYAYoG9AO9DOwB4ArjFKwQlASKAqwEkALCAdIFzgLLA4YBkQEM6w2sAcALkgHZBkicDCzEATCBAiSvDwDEDzIWBIoB4gLbCt8LhA0aELYbm5UEQOkFhgGGBoQB5QUeiAaMASpKqQY85AZaMBCTB1TSByxjjQHmFrMHlhWqAs8GwwzqINwF/w6eCOYeSvUFfpcC4RHuIsAC1wfGAroIOBqUAUzSAfkKmgFU/QnsHXCRBTKAAl77AU7NARLKAUjtBWLZAqYBXQieBASrCKAF+Aj9CrY03AGhCLQCwwbGC7YH7wygHbYDhgJcnwKiBdUQvgmCEfUTzA9clQLeAacFjAKcCu4DzALUA/ABLhYoiQOCAeADLm80kQgWvgmcAd0IbJUKrgFgkxKAH6oB2AjmAvUCcI0BerkB0gXiBM4B8QKGA/YCoAKUAhLXD54B1QPFFbYe2gK8CByjCWToCMoBxQkI3APuAsgDggHFCShdPr4ORI0FRoICuQmoGAbDBAjVBj7zAh74Agg+XABijwj0AeISyAWzDyZQ+AGGBBgyQMgCLuoCMokBMHEIwQPLDvgSNMoEGOkGVsgJXKYCOgHgAQ3EAvMLZrYM+AnTAtIBVo4B6wH5FPAJQLgDXq4RfuMDqAH7CgLsBT7xAaIB7QQkjQG2AoQESNABmgHQA7IB+AM4ogFs3AFWywLvDIIHQPkBwAKsDJYD3wkE6wLcAYAKfDKyAo0J8gXGCegBeAKPAZICG48Uhh+CB2DODJcOMqgG/xKOFegB1gLaBckP8AFU9gF4ggKKCegBhQevEbwddFO8AsYCbFP2BPIDGn9mngSMAfUQcIoBkAHyDiJ/Su8DEu8BHHKWArgCMoMBBr4GLn8wgQEwhwE2kwE2gwGGAagFpAHfCuETthD0AdQDBKoK1gHeAkitC24ZEPIFGoQEMG5SsRFmnBBM4Q1M/AEE2wYushHUAtUMIsYKrAKfDD6ACoQB8QUIFi7ABGTVCiz6CFaHCgzAExibFB7SCArAA4YBnwX3FJATtgHqDSCrDzCoB4IC8ARAKsIBugU6B44DsREMtg24AV4QhwmQAR1iugMM+AYo9QIsrwzkAsoBAvkDUOIT1xHME4oElALAAccEggGrBTa1CD7UBZoDpQKeAe0DxgHwCaoD2AF8+wLkA8kJsRKAKa4BhQTqBJ0OygKmEjog3gSxDu8Q4Ba0BJwGugKfB6ABhAle8QeqAfIIGv8HggKiAYwE5AmGAbcRiAGKC07dBLQB1QQgErgUna4EGGdMywJgqQMw1QHjCNQghAKnBvwBowfVEP4cDpAGjgGrBhBwEnayBMAHLPcBfssEOo8BpgFiImNIxwIs5QQUlwEcuwGaCfwM5gHwBO8U2A2wAbcElg+0I2CXCXCtA4oCvwPhD8YnhANJugGbA6ACiQScA6MHngHXBL0QuBjaA78DF4IpzhCIAscTngeoAdYDYNIETL4BDg1MkAEuhQKKAYMBCqsBDM8BBkkMzwFY3AW8ARhQsgEmVnajAcoBpQSEAogDJqUCNqEBvAEj6AHTCW7wDkqhEL8OoDiOBJQC1QT0DY4BNr4BSoIK6gXbC4YZqALRCfoCwAi8AYcGiQvuDoIBygU8qAH0AesDCvYFqgGwAboB+QWpBZoRVPoBggm2C4EKligc0gOIBsAC9gO/Cq4BpgGXB+wQxA/YCfEQxBOCC58CuAIIOrkFpAKSB94BswXHCK4bOrUB5wbQFvQDoALyBIcE0gKyCKEOyBmOBYkHvAHpCsoBxAyUA7MKmw+UIhjDCmBplgGVA+IB1BCQAY0DogKoAYgBkQsukQE4/QEslQFOqAUU5gse9QxWtg0Cpw80kQHUAagKRtAHvQ20COwCiAt43QiIAekHHL4NiAE+WtYEEJMJTChSuwQk4QWUAaoLsAHhA0yzBP4G7gzVEdoUFu0OZIAMpgPXCZ4C4AakAd4JEJ8OigK0D3jLB8YBkgEitwa8AvgHIPsN1AGqCJACnwbVE+4ZMtIKsAGFBMgB5wQWzApUkwq0A8QHjgHhDViCCYgEuQzeAowQNpsBXOoBNpsBvgGWAjSVAVDcATSXAbcV1hiKBekOrgmoChyUAbAB/wh4vgoOxQ0G9gICAS4UJpwKLr8MKuwCMokBEqcBJjIUO3SWAhpPDisa1g2SAu3PBDiLAjYAMrcCGqICFr0GJMYEOi8E9gEg1QZEngYMuwJOYwrgAk7vAxCqAz7ZBBKUBCrJBSj2BERPUnNKeUCJAUKpAbIKzhocpwRGoAh1zBYSowd0/QUYvQTjDugn+gKRBKYH5gXGArUFlAHFC4sSvCbuAbMCfrUCsAJZvgGZBFafAfoBsAjAAeEO7AHvAiQ3ngGMFcgDnRSkAZgR4RPmExTZD9oC5gG0A/AFogjyCgQ3DHICoQEazgEwKIUP0gEg+AZUvgRElAnACNsOqAPiCIABiwPSA68KGokB8Q/eFcABavIFngPSCNID7RLUIWhLqgGrATRROl9o3QEaQ0jBAUDLAS6VAW6ZAZ4BNdgC6gtctwNcswNYmQP6AfkGGCTVD8QbmAG7BGCfAyLICHDZBEydAzzYCDiVAkbNAi64AhzPBTqaBTo1AtgJKNkKCPAISIUMGN4QeoUNLPgIJoUMaCJK3QIM0g1WVlxeOv4EcK0EMBZksQgu9ggk/wtIvgsoF3RskQyaG84KjgWCAdoLpgGTA2QE2AKdBb8QrB+ABpsLkgE2bhjuA9wKeqEDTq0HKoIEar0HJM4DAtoLfJ0DbqcD5wmME4ABxgQQkQHMAvEM1w3oHyLRAZABrQGKBLgF8gewAngouQn0L+IBxQHKBuYB0AGFCIwDngX7ELQFmAFt1AOOBtoB3ArIAtkItgKVCM8MrBjwAbIMtgveBI4DqQpg0gFcvQKaAeEIjwvcJdwLmAWvEvgQmg3aBAodJosBIBkQ8AEIHTarAYQCggE2uQGyARUekgIioxKbB9wSngFGYCrvDrQqmAbfFN4LvgW3C+IhWn40nwFGtwIsiwHYAsEInAKoD2qdAjqhAXY/HFGeAV54zwd63ggogwgm9wMAqgweEsEU3hbOBPMM4AaCBEjgCEqVCCLWCFpYILEUSPoBCJIKajoI7ggU7xIi5hLIAekRbDrYAVs4rQEWthM2mRWhEogkigFI9gGYAXhAugKzCmKQDA7LC1aJBRqCBVa/BGA4ngHSEb4BrQSiAd0DdvgERJkJYMAFWucJ7wz4JboBoQTQAecEugGlBKYB4wOgAegPlgH5BLoBnwQsigp47Q1C4gl09w1QxAkKogUapgWqAdcJkxWmFDzOBQaXB5oBnAwkxwl+5AWOAfcLUOQGWtsKMq4RoAHBA8YBzAUWQxDZCGivAhxRDp4IEuoEFENqhwl63wqgAbAEeIwIFr8HPJANogGREiaSBgDaBqIBhwbQAesE1gHOBskQ9AyqA06SAneKAxRWLKwI8cgExAS3BKgCad4ChAGCAXSAASXqAbUBjAFjsgEfkAFY5AOqBALSARLKAocB4hNMyANMwwbHFJwcgAGWB1DbCPgDiQQQiAWGAvgIpgHvBpQDvQxUzAHUAbYN7AEqeogFLo0FjgGGBSCdBCSXAmCWAyROmRTOBCKUFS71CRT5BZ4CeaIE/wIEqgT0A6oB5gLOApgCkgNKfkD/CYQBQkhWIuYCBNEBArMBBKACILsCJMQOFqcPEmgO9QGxFfYT3gWGAf4FjgPkAgeGAaYJQqUOvANulAHgEhrjAS7bATbVAbMVoBZcpATECJULSJYIhAG5BqwE4AeOAZsCbvEBogG7A/QB5wkEjAIS7gFKsgHVEpIasAKEAYICogjuAdEGWsUCLrgKEocNJtoLMqcBEIoDJO8QAMQMFPoCGpEEGuoCCIoDGKsHEIADCJUPCI4SHo0ECO0GAIwBDsgIBIESAuoKCKgKDp0KBvICAsUGDsIJCssGDMYJGI0EFosFCPIHCL8LEqQHGP4CDu0CBt8DGNAJApUECPcCCBsI4QUY5AQA/gYE1wgEuAQW8QYSzAEAqAgKjwki/gcChwc01AW0AZsLCKYNLpsBDuENBogMKtIEQNMHwAHcBTjJAWr7Ao8SvhOQAYkHRooBjAfoCegBhQ4oyAbQAdsFBO4EmAGrBJAC2A8I4Q6QAfoGUJkGJMwGwxTYH4QCyAQgW5YKqguwAoMKKocBDpAEIFH8BPwIjxWKHcgBwQPaAvcF/gfYAXIEQJcCyAX1CMcTsBx8GtIBqgk4swMCzgMSRVrXAlDJBXqiCbgCywilB8oP0gKMATTuAlb5BrID8gXoBPoBrAiyA68BsB3lAt4JKI0BvAHMA7ULhh1etQwAmgqqAfkD1AH5BOIBiwaGA44BiATEEwQJmgGbBLkP2AXyBJwOkgPDCnS8DOgB7wW6AdUEsAHfBIcMnBiQBNgBsAe8DyIODsUBJo0BKvgCCoEDJM4BMqsBCoYDLBIY9wIYygEwqQG9EIwG6gvoBMEQyCHsBP8P/AS2AoIBgQGSB8ADhgFA1AFickTzEcwPGg8aDwjeAaoHqAN2NNgBYpQBSr8K6BRwNu4BbECmARQtGEUibeIGhgSpD9YcCh1MtQlKmAEEDRweAnkihQEAHgJ6pgHWAQrLBzCdAbwDigoOuAEOCkAgCB0iiQEOxAEAMg4pDtcCVJICJDvwCroECBkIngECFvETyhA8IrYDiwo0lwEQxwMMHwYsAsQBMn0OJ0IoFhasA/gSPtELGsgJ5AF++AGdCOoBkQRySsgBoAuWAYUULHwIERo7DmoEjwEyAACuASBNNjz9E5waFKYFGA581AU0swqIAYgGkAFMPqwFhgH1CWyIC4gBzwQ2HoIBxwkM3gRUlAtIwxQiFBa0BRKaCjAalAHjBNwB9wNAxgpY9w4eEMYC1hC6Aa0ECBlQ3AW1FboRBLcOCKYFkgHmCSyhDjAaZOQJQNUMFD4M1hEWpREiiAMK5QIknAgQjQg0Bx7qERKHEiYvCJ4ECN8FCIYBBEMGqgVG5A4ggQUQwwQ8gAoYRTDRDRbKDijDA4IBnw+UA6wQqAHvAxAxSM8NLMAENpgFuAGVBAQNsgKsC7ABhw8E5gpwtQ2LFOIabNEDYvgJxgHHBEC0DAqtEEq6DnzXDSr0CfQBggggqQ46nAyqAekDIq8OWvAOVokHvAFQEI0DhgGTA5gBjA882QkOvARQyQgIwA48mw5swwQehA4o5wMikASUAacICL4OcP0N3xH2DqwCoAHiBCXuFIXVBEBWREhwVjIYUBYibiRc6Qy2FQ7PAhSxBAi4AQGkFzbxDgYaSqgTyAK1BrYJ1QOOAfwFfIMDqgGVAnz7AgSMAQZ2OrsDRjlSvQQGiASZFNAiBsEGFPwGIEIkowIMjAMsXh6TC164CxKLDyKBBEykEwq5B9IB4AdKDnzZDkyyDiwdCLMCEooBCLMCIKIDOmbWAckL4ALxB88MuhkEtQQOoBMMnRQ00AUyrg8aiQpC8wQmrgQclwR2BwIyFDwkwQE2hwFC6gQgXAjPBxCkERKBByrdCxjiBzLhCC7EEYABW0o1YpUQTD5wLBSUDySjB4QB5gz0AUUM8QPoAcYDNsUDqgGsA7QBhwQijgRi7QN6jAQ0DLkUsg1m6QEOzgEOlQw8DwieAQTuBxiOAxbRCR6+BQiRBATgDgb1CwajAQTKCBagAgLhDwjcCxKhBVDgAxDxCTKuBGiJBEC+AlKnAkKcAUaZAZgCH/IBogYa0QFI8gYOLmapAR7dCBCdARz2Anz9AhTAETJ6SrgBmgELEMUTWqITugEZDrUCMrkQvAGsEsUVoAgMqAEWnAEqyQIK1gQGywdQ4gkMnQt0gwIIlgYOoQUKwAQe+QJ2ogEWHjYolgFuUDoYpgGqAVUgqgUqzgJsogMEkwwCng6WAc0PdhfEAVNgO0Y9Lp0BKkc8N5YBlBXjDu4VJH8yrQEe4gJYsQI41QGMAY0EVusLMJwBCsgRDpMQAMwEEHMEkQGSAU6aAUgOBgzODUinDSjBAjK3BUbuE44CZGDrCroCzAuMBX+9FNgETIkCKrwCTIkCGJoRjAJ4Yv0HpAFGPKkGBLwEUM8GPNICDskEeGYkrAQU9QUqmQHsAooNPnB62AEmrQYygwRgHwzoBLQBqQUqmwGGAbEDsALGEpECugfvEOwYAjgCcGL6Am6hB0jCEbYCjwlYGlCbAoIB2AJ6IkaNCHDkBEy4BHDRBBh3JpwIkAWZDPQB0gR0rwTNDp4RJNYFqgHpASqCDxS1EW7OESzpA4QBbooB1RBmpgZelg5GwwIi3RC6AqAGhgHyDYQBkw2OAckEhRCmJLYQZGLDEsUR6COCAeoElAH5A9wBxQFMjge0AbEUrgGoDMYD1QJ4b9QBlQTOAnKXE/gbpAO6Ac4DRuYBsATmAasP/gHyAqgCqgP2AZwC6Q7SDzTuDjRc1gOlA3DTDQTZAQ6SASB/gATQDDTRAUTIA0S3BHj6BRAgJkoEqQcgISQpPKUBBLIDlgH3BDr+BAyWBjCpDQ6gAgz+BJQBqAFgjASYAbUJixHaDMYK3gFezgE0kAKKBIYOrQzODZYGhAZw4wKIAUbmAXhcLooCpQfBE+wXCqAIUAYQswnQA/IKLhDgAcUHbjuyAU6dB64TmgFEEPkJcHoQRDi3AkCoCyqpCDzYCLwB7QdmLE53QN0BLO0BEhwEggPAAtsCVOAO9gKrDQjwAjCtATSlATSAAyKxASKrAecK0iC8C44FixKuEawLsgXfBogWCrYBCBlEGxIGzAnIBBAIFGYGFXZxnAFQ3wzkJSyPBRTYAwriAQatBQayAR5fEDMoxAUUoQUaHwIwCB4IvgMuvw0aVxCgDCx5HvEKJhUguAIs3QIE1AEQuAEUswIYgAIMHAYVGEUOmwEgDCJUBpcF9gTcCBxXlgSkAkSQAYcU6hQwmgWIAcEJMIkBUDAOrgESNyTbBCyDAQiMAhhbGFk4/gxG0AF68Qsw7gS4BMgCGEkaaETEBcABrQS0A/oBGkkk9gW8AZ0EzRLwDbYB6AUiywmYAZwFFI0JbtQFeLwEApgFRoMOlgHeAyb5AkwqHLQOfEIqjQ68AaMEJsATjAHVDQyoDjahBdABczDjBjrMCYIB6Q0WjgWGAa4LNJsBdt0CdM8KbLoFtAGbBK8VqBsK8wQy+gh4nwgQgQXoAe4JINMDSOQIJKsIoAHDBpoBlwFIrAnaAvoGOGYElwKOAaEDmgLDBj7OCIYBlQ04pwFgpgdcqAygAfMIZqUHDL4GjAKxCpMTrBb+Dy/8EpfbBFR0pAGaAhyzA1xYYPQEBP8DPlgmXEaKBAKVBwTOBDZiAogCIMcGHsgGCqUBzw7wF6IBtgHCAewBsAHsAcoBzAKcAdABlAXcIuESthcM7gGKAeUDfBqcAR6qAegDfLcEUsIDugE1cLMCAoYCaEeaAXGOAQ6IAQQyqwWEAaoFygEJxAEVygEZrgGvCxqqC/sU/AXqAUw27wIS+hEK0gEWywJK9wESrgU81RMAugxMvwEWtQdWrgYizQUi9wIahA4EYg73BgCuBRSoAgiBAwjZCCaMCAKUBC7FCAinBgDaAwjEBgz0BDKXCgSIBRqcBSDnCBLCAxy3CATWDSqVBTCfAwCoCBrnBCidBw7aByqfAwr0A0LxBhL8AwqGBE7TBgiECCzAAm6RCHD6AVj4ATr4ASSmAs8KyAQkywEI8BQefTBtMtcPBPsBCPwQOkswXyS5DUKCATykARKiBgT1DA6ICAy+AwS3AgbpBAD0BR77BQKAAmSlAV6JAWqfAQjcESSJExJFrgGOAZwBpgcKvAxKhQ8g6QEWyQQAzgL2AbgHmgE+jAG3BPQBzgXBFMgd6AHLAWKpArAB8Q4QaC5cGKQOHNcNKlQoggEG6AtOoQKWAUKYAa0JFJYEngMJVtcCNr4KHNcQFIADkAGwCDClAewB3wVYzwIqjBH2AekGZIYIoxPqB4gBPIIO2AygAZ8FUo8GhAHeDMABrwWJDs4PigTgAZIBlwMqsAMumgZsuwUuoAF6hAcQgxEetA8aeVqZA2KLBAw/fp8FCjEo7g1q6waaAbkFWMgMyxWCCcwEuA5AqAGqAY8OELQBDrIBmgHFBYAEkg+yAskEJq8MBIYBBGZM9AIazwGSA4AOpgG/EqIBpgUmwwGTDoIgKnU2jQ3aArwB+AGaEcYBpw/iAswBwAHgDc0P6hekAYcTJnvcBPICZDB01ghE3wvYA9AFmAGOAdYCuwLBDugXmgXiCL4BsQS2AYEETM0C6gHiA0bPAUYLPMQMXqUQUIAMBIIFqAGlBAqVBaYBUN0M2AuqBfADMJ4CGv8DJGeoAZsBwAK2BlxXRMcBLvcBAHASlA3rEtgLjAXcBpIBnwSCATq6ArcCRIQBaD+AAZkFIERCkgHoAaUE9ALICrURhBMW2AtylQt4pCDIA+ABwAHpEyz0DmDDD7QC8gkapAKcAf8FCoAGygGfBWrJArIDjgmCAtMGrRGsGJEBzB8oEB7pAewBnwdYuQKQARpmFB4ZsgnGAiSrASKfAYABrgNA0QHHBOgOPiDVBr4UoAuqBpESoBC6C7gFtwakFqQLxAXvB74aYIICcNsCgASkAkQgbDJeLOgCqQKfFNwJCvgLGg4Ytw3iAcYOGpsHCilq4QMwGgy/AVDhATKNAWK4BTafATqEChLxCzazAXg8VuIFIMQIugTtBYoBmQ1AvQEQ7AFeNEAkBuMBMIQCHlMoaUCrAUrIESKRBTYeCO8LNJIMpAHJCTD+AQbqAgTiBSavCKMVnCLAAtEEDo4HVI0PIvYEjgGcBCwYBK0OFAxqnAuKAa0EQL8FFtwQUvsBMokOhgH6CRz8CFqLC/gBzwUKng6cAZsEpgHFCDaCCiwpDHwwQgK5Ch7mCh4bHvsQCpQSUIABBskDDhgCwgIIIioiClQGzQESjAEWmQIGhAEOgwEKtgIAtgEGswMm9QIEjgUMzQRKjQ0c6gssWQofOD+zFY4SogHsB3blCVJLigLuDl6xEYABc4QB+hLQAf0FmAHAAVirAqABhQQwqAkO0xAqmg8GzQzyAYoGUpMCXqECmw3WDyJf5AJGig47wAGD1QQEPATVBRbABVbtBACgBDSbBg5gCoQBAGAQ+AIGuwJODC7YAirzARCcAxBeBiIESib7A0h+UugBIpABDCwoogEUQJ4OuQqAAYwBzxDgDhxWIncuHRwRMhUaPj65A0iSATRuAACMAdQBes4BRo4BPKoBHroCFrEBGvABFFUKvAMK2QIOTgZHDmhEWQSuASwyBLsBKHIOUAQawAOGBBxCEiAATggoNE+CAYQBTOgBCIEBSfwBmQnOGs4KlA3dE7YWggE0iAH3C2hDBu0DSOoCDFVIfEAeHOoOOscErAHRChL+D2y/EGCPAjzAAVYrhgLKAXooZBscmgGmAaYBLvIHAk0CeQT8AgTbAwK+BDa1BS6zAw4fBH4AvgE8c0owrAOqCOUL2ALyATAy0hRKHMYBsxQ0nAo6JKQB7wmcA5oBALALrgK5CYkUyBgqqQHCAqgHjAG3BDDKCjLDC+oBwgd2nQYEUPABzwNMlgsQPbIB8wQGlww8pAoEowkCJQZMBm0KjgEMqwEOxAEM1QES4gEM6QES6gEM4wES1gEIwwEQrAEGjwEKbgRLAiZemgESMb4BshJgnw1UKnjhAo4B6AMegQMEhAsqzwoISAK2A0LWBQqHBc0VjBKEAZgHrgHrBMABqwRalwRoxg+yAfsEmAGjBJgBoQRQuQLYA5AQPt0BAskJXKsCNt4HjgGFBNwBjAxi9Q3iAaUEDogEBNgBVooOBL0TAMABrRSIHgKKBtIBhwyEAdsDmgPADNQB5wUk1AzuAYcFGOwFxAGZBc4BvQXcBJIC6AKvCYMU5iWoAaQDaIMUBPAQrgF6GusBdIUDvgGDBc4BuwWOAd8DGIIRmgE3qAPPDs0J2iHsAaMGWtsCLq8BTs0BHEUAzgboAtgH/AGBCCTrBhbEBBavARSfAagBhgHKBDlKXBIW8xT2GS7mCrICgxNI2AlmggvmBY0GbsUCBswBpgGVAf4BCZwBZqwBgwq0AcgBNG8oDvkS2BTaAtwMnAGEAaIDkw/0AswG/AOMDJ4F5QXAAb8H9RTQEcYBMwbaCo4CjQvUAUXuA+YMpwekF/4BuwbiAawFnAi7AfIDvgHZB5AZngvlDJEP7iSiC4cPgRHIIf4B9wbGAdoIkgL9BsoB2Ak0X8IDwwaLC/QW3ASHC94OeuUD/CBk9QGrB7IXqAn0Bf8Jhg/VBsgV5gK/CZoI3A6tB+wVsAOXB/4JgwSUAesCsRSYHyZjTCocVSp8Pkl+pwimBpYNdHo40wGWBKEQ6Q7kJwjhDTawDCL9Cx72AiitBDyhAQaoAxDQCKABvwg0c0KaDgTDAz7UAQbHCiKwCTjPARz+ARiNCRDqDBrpDQb+ARhTEr0CBpwNCpMNLPoLBL0IBtcDNIYCKIICDCd+aYIB/gFwQDCNAQ6yAYwCnAHnDOISApABqAOTCxqIDD4idrULvgHiDEomPskLQLcBhALgDkbFC0C3AZAC8gI6tQHSAd4PCqMBaJMLMM0BzgHWDq0SlgL6AtABgAGSDbgD8gGyAWQ2VBAtBKkQGr4NogSoBXjzCyCBBIcH3BG+DZ3aBKAB1gEQpgcCxAE0rQsGkgksoQVkmAQMhwZU2gIo+AQU9wIeXxabAhKyAQh7CEaUAYoDauECKCQ4cDQnEF02vwEGwQFU4QE0fAhAVL8BhgHWCqgD5wtKFuQBRHgkugKkCDChAzqvAiSBAssTkAuKAYABZAGMAmuyATsutBNOtQY0rgQQkxEKugoa5Qk02gcwmwcAhAUCiwIqkQRSnAJARgjwB5wB8QZsVDqqECSVA3BkGLcMYv4LAKYBLoUDCLgDEPsEHNcHNOAFjgGdAwTsCySdDSrBAWrYCBq1D0rmFFrJCoUVkA6mAsQBaIADwgEEtgE6jAHQAziZAQRpHPICbvUBJGAGwAJYqwIyuAMazQwa4Als9gMa9wIeywlIxgoYugM6SBKtAhDyAQ6yARDrAQZBDhA8OgTjChRtAuIBRFoIvgwm+Q8s3g0ukgNiswIkkgMCnxRg3BGCA8IBuwLcAaoBPG6kEiiDEscSxClEmROsBOgEjAWaBWxuQjpGWIwBxAFIYFBW/ATJDocVvhm+AWjCBPYCfJoDHo0CUFsSyAQaswoSggJEpgYggwFwtgI2nQRWugV8hQYUogkEngMOkwRoSZgBNnyQAb4BpgIsQiJaxAFFckyzFJYVKPkDLJMECiUKIRqUBRKvBhRHEj0WTxjOBQKpBmQ0cjwWQWL1AowBSqwDigkgjQrGAfgMHL4BCIEQTpQOBOsHFkQUwwgE1gcE5AROuQU2swgAyAc+xwEOwwQY/AIEjQEMrgZAjAQUgwNGfirqA6oB+wM0pwsGiQEA9BFG8Q4YvgZGvwcC7gJYwQEU5gYy0wMU6AcYmgMWmQ0IoAYQkgNCuQYMywJU5wPFBuw3lgWXC3L+CdcTmheIBPQHsAEkBjHIAdUKNJUBpgLVBuQBwgbcA5gB5RCgEIQBvA1ouQ2GAQAIxAmuAd8EfOMEHqYGKNcCPNoBNsUIKK4RiALlC2rCCXTwAYIErAOoA70JxAKWBXizD4EV6CV6nAPqAccJtAO2AwSmBgLtBQLXAgahAjLSCD6HDQbkD1SRB+AB+w2cB4gBODB69BKgAl2NEooTHFlGNjj5EIgBiAq4AYYGqgG9DyzWAboDqAwIAdoCY17hDYAB2AVIoAx2vQ0SWhSSDOgB4wzPE8QlCKUMpgLwA7YCiAS4ArEOngLmA7YCjgSCA+MB7gKqBTblB2DjBDK8D64B8QVYkwXHD+AkWp0BqgHFAdYM0wxQZYEI9ibWAp8Eywz2E94BuAKYAbkBuAHDAWBreIMBiAGdAaABvwEYpwh2/AaWAbEBkgG7AbIGtAiPFaAbggK5BdwI+QmsAYwLrAPbA80GpgziC9YF6QrqIpQEpQF4jQWCBIMNYcIjuxGQDXDzAlqWAVL2BSybBRTZAS7tAYQCtgNcPhiADpQCOOYB0QvQAboDVKcClgGHBKYGshAWzwEi6QEwswLRFPwKkgIKXhbCAsQLLO8K9gHTARLcBVqYB9YB3wgYuQY8+g0emAHGCMsIAvkECpMCDMAKIvwCROYDyxWMCwyjAhCJA0wmALwC2gHuDkz1ECLyEIQFF/QCww7qAd4HRLkJ2AGoDl7xBRLAB+oCYUaiAfkSnAREARbGETgDnALbCMIEtQgQpgQSvAQQ1gSKBQiuAtkEoAKYBATJDQzaBG75Ai5E4RGIJKABSCDxEIAB4A0W8w0EkhByqQIUoAIe2ANK3wMypQKAAp8OLNoSXrcKGrMIngLYAzZaEIYHogK/BEq0B37bBZQBqAFYqQEElgICwAaaAd8LiAGiBzqiB8MU/gsizQEqgwIgxQEqgAYCkwYYQwbmED7PCBLAAXLrCBicCagBuQga+AhiuQgObg72B0hvIP8FZvwFGKcBJIUCCtYDFLcF9gGHBtgBzQOgAb4GLpgIVM8BYNcKhgHoBooBowJ+iwJ09wGrErAgCKYHXv0GOrEEIsALnAGdCwj8CmTjClC1BT7qD54B9wku4Aku8wkWigaGAfADYBz0BoEPAqIGcI4KiAPvB4QD28YEJJsELocIyAGwDDCBBQiOAQ6zAxK2BAK9BgqAB44BnwWMAYMBkgFnLvkBOrgB8Qi+HWKNDy6YDoQBmwFEgwEcvwEi8wMcmAgW3QoC1wMg9AFmgg2CAThWlwoixAoS2xMashFytQ8AgggEtAqOAd0PjAHMA3jGAxRIwAHsAQSiA54B5wFGUKoC4AJANJgBfmCjCGqmAy7kBUrBArsUohgMIbAEuQaqA8kO4gFQlAGeEla3EZwC5gFeL4wB+wGYBYsB+xTGFhAxCh1OpAL4AuYEsgLfA4IChAUQ/AdI7QgMtQESZwIoiAFsCLwHxgH3ASRkFjyUAZwDhgH1AyDKBTbbAzYrLqwFRpMBdLYClAE6KrESIqwSCM8BIEgOVg4WCisOGhIglAGfAbMBwATQAbgCzRKsFIQE3gNiXMgGngeEAZAB4AGSAu4BtAKLE8YIRsECCNsBSv4E0hP3BoET6jWaBcgCKrkE9AqDAjyCBMMNthtibwyCAgSQAiTPEgxsJL4CTKAFsAapCewCnhSfC7gF/gH9AyhOWKoBkgHoEWKbETL+D9wB7wiKA/QFHjS0BJ8CjxOeE1CyA360BXrzC5ACxwPEAeIGQgkoyAEOzwFshAdA7gIU0QgW2wKyC58G4xT0FSg6VGJOHGZTGpQGDrsJHqQBlAqGBRwHUsoEeP4E5Q7EEfABrQPiAugEiAGDBmCuCdwBjQ/UAaAKTIgEqAGXD4gBqBNgoQmcApkL7AGEClzsA2rMBM0Egg0kiQegAoQE8gLNBTbMAZESvhbACuwQjgE8nAavCucSxgtEqgoeqAbMArADYLkNrgLHA9YCygR+OlKxAogDlAYimwF6TpABzAMOvQ6wAUaWAdQF6w7wHcIDrQlCwwE2jgJKuwFWqAJsSoYFzgK9D9wVpgjSBPIGugXEAaEFygG7BZYBiQSnEtYhmAfUBPgB1QbiAY8G9AHHBvMJzCH+Ac0GwQfkGlaFA1rVAtoBgwaDA44qSsgCYt4CaNYCYJACogGSA274AbQB4AK+AdACZqYBiwm6Eg7dCgLNBUy8BsQBzAtQQja/CIABxQNSdAD2BGh49gKyAzZAtgGZEXa2E0TdAzabDR6KErYBixCaArgCxAG4AYAC4AH8AcAB0xOUGWTrCU6mB/YBwQNCyQmsAZYGVtQOcrcSLCSYB+4FvgG0CwbhDyyMEMIBkwRisQ1y7AnpD7YXqgPaAiKXBb4BlgEEqAW0AboBPNMKBgRmtgy6AecQqgHtAjbsD8oCvQm5ErgWjgL9BUi/ASSgDxqiAaYFDKABvwNGhwcc9gQouwZS6QE8qAQG5QU6mgTSAYkFOvYPKM0OJu4PAt0MGPIIELkK+APaEMABhQyBDuANigkTgAIljAjtuQTPBHSyAkaQAroB1gLGAcIDzALIAuABoALAAe4DrgI2tgEaxAaSAYkCixSwCZYCkAVK6wMAzAIQ7AdO0woajgQCuwMuFDw0JGOSAdYCDvoBErEBHJYDIJEEAEgIngQ6rwQCyAQovQVewAYCRRg8GkRS1wEaVkrhBiLcBxqDAgjtAjy0BwTbBDTGBChkRMQBzgTNDkCUAzTCAkZdCkYOvwES1AMQ9AFGqwoWmwIe3BEGKCyXDwzaBAI8HtAEpRW4CRR2ogO+BYAB1gIK1ALQAoICrgf7DywPNFbIAtgEDgdMmAEMC58I9g9GzgGEAvIDaOYDCIMCNHgeYhCoAhi1AhjQASoTJo4CVOwBCNwBONMBIs4BUsgCKNUBCJIBRpQBGlsOwAH9EeAFvgGgArIByAI8UkA4RDwyUPoCqgZ6mALsCd8TUoQCRvgDIPcCNMYCyQrqEPgB5ASOAYADigLsBVz4AUbGATDAAdcKxAeeC6kFkgG2BVCqA0SaAzrMAjiCA90P3hiGAQTuAgzCAQacAQZqBDCpApMG7hEE3wx2zgwc7AKOAYcDmAKDBz6BAyDFATKEAmCEAcABrgzHDcAM7gXuCYQC9Q84lgNGpwMStA96F7oC1AKEAw2ZB9QTZp4CDp0CGIUQKuoFXJEGFqwQnAHGA361EwLoCuwCjQgeggsOyQUYrwUO/gos6wXrAdIRjQ+GI5IDmQ66ASzEA5MD0AmME3D7A07rAn79BNERrBQMxAmEAuUHnAKDA8oFmg40vwFmoQPIAasGzAGvBo0Rnh7OAucJzAbsB26/AmqvAjSRATy7ATi9AZsM/Cm8AsEIMLsBVIMDxAG7BeMD4qUBngLcAe4BzgGIAuIBfmxqTmxAlwqCCRoSqgHzAtQB1ArkBYkBlAKxDz66EUSFEXhCVpgSGoUECskN+AGIDwjpDe4BlgGeAYQBgxOGGLgCsgzWAd0ErAGxA74B4QNE9AmAAeMNjAG6DzapE6ABkhDgAckD7gHXA9oB1gsOsw/MAeALiALfA7cVxhDsAZQNIo0TGtoRqgH7A1LpAXStATiXAdYBkwoM/AdaMXSJBqIBugUYqQRIxA8+qQFIxQE+pQEK+gQU7wsezAwE9wFW8gIm1RBQ6gwOxwkOiAgYwQEErQMmvwU2PDDLBPIBwgF6rwLOAdASBtwBFOEPQEAWUv0GwBCaB92uBCzgB/gBwwisAXcaEaYCfz4V3gTXAaII7gyiAcUM8xS0E1r+BQyjBg7QEFT1CljoBJIByQvkAagHqATkCTyZAdYB4QPkAbcDOIwFOPgBQjjCApkFugLuBZMT9AQK9AhOVhSYAUZjEv0FHoQBKvoDONcHWKwBUroLft0KDuwN1AGxEJQBkAbuAb8BbIMCJqQONsEEtgG1BhDZCF6CCb4DgQhuwwHmAsgEhwzqE7AC+ATGAYgBaMUG6AK9AQb6C7AB6Qk8zg040w403g1QVAKtAQ71CCbsBJsUhBIEnwEK9gPUAcoCMBesAfQE2AGQA6wFiw125AJu3AJW2AK0AY4FnwjgAyKaAogB3AEQlQFc/AMolgNGJSwXJHySAcIHDC4KhwJA3gEaDySGAd4EhxCcAr4GjAGuA3i6A4MVwBiGDOMSjAHCAWq0AgZ8RMYFBB401wI0vAIiGgosYswGQqgBhgL5CwptPnayAYQLPMsG9RSADDrmAw66AQ7SAQSiAVzkB+wBqQK2DJcPTqYGeNwGGvkFCs0BMsQKVI0BHgkYyAJkmAIgvQ8A+gEE1AEK9QUMnQGtEqwTNNQCJLICMIIDLMYCIMICKtoDGuwBJq4C/g7xEXwW9Q/IJhJbGtkQCoIQEi0GNQrNCwjsCQ7bBwLmBQh/AoUDBNoB+AvjA9wCiQPxEP4lDpUCCskBGL8DEn0u1wE4sQoE/ggUgwHvA4AiRuUDTo8FNNkDLMsDIqMDvBCsDQC0AQS8AQymAQ5+AtkIFMgCEP8FBPoKMqsQCLILMj2NFagORsED0BOtAiKUASKKATyoAccUtvQB5AG6DCLzCqYBfCbsCnSHCqYBYMABeCiwB2DrARo5GikM9wMaNgS2AxYTCNsCAqABBH0AVAItBJIBBCIESgIzBqkCDLwCGo0CAJwCFPcBBqgBAokBAjoCIYwBjAJyLFQcUixyRE48YF6TENYNMrsIXrQGctEBogG9AroCigtQiAJC7AIOzRQSLwryB3rkCT7pCzyeDVjbEGhYDrwOHusJYJIISN0KvAHWB2yPAkDLARiQAoABV1TABNACS0KLDacS8BbsAbcBlgO4A8IH8AK0BpgChQGqDYII5a0ElgHQBCCDA1awAjR5kgEgUBIsMETUA9QDlQHNDrAHVsIIOJAJXt8JzgG7A0L8ChLjBXSNAhr6CIwCswQkywPoAbAFmgF1aOsPLKgGMLkGngG+CjKdCiiyEpAB3RJKE/cOmhxCggqKAZcCYJACCN8DjgLeBkrxAX6BCxbKDXDfDha6C4QD5wM0xQlq6gc8wQg0ohBw1gF+iRNW2hAMiwHBEOoWIrcRoAFgVvoRUBjmAZMSWu4SmwKaAZABdNoDRYYC/gP0AooBqAHZAbYB3AKeATzlEIQkKK4KGpkICPQEIp8CafQjJo4DhAShB4oBHTYJFOQCBsIDBqEBUJcBhAFmpAeWA2o/UBm/ELYGMt4GUiUyoAUutwIiDQ6ZBwCyCAq+AgqZAhQTGGY4RBIUGBgGwAEawwUIpgQG1wMU/AQiDyaTBQTABBwKFNYBBMkBEgoQEAKjCQi4CQi3BQLIBQgeADoMQARJBHoWehoGBq8I3AjNCxiTAZoBjAJ8hgHvD7wkYJUJDHMSAQRbImkofSBJEAgOYAD+AgaBBAimBjjFBwruCEryAxbpAgjBCz5FEs4OEK0PDhQmvhBChALSAZMS7gGSCu0Jsh0G1QZKXe4FPiLSAgqzCBjvA9ABpA/mAZwCHgsQugIE9Q4EsQMKhAoW8gYG0QEYzRAYCSKuE17lEzQVrgHABcYC/AmpEKoRggGdAfgBrQLQB70I/wqiFyCSA3zsARifAjicAziHAjqmAyDFAkzOA2Z2Vk4m0QNUpgR+Qq4B3wcosAhAswOwAYQE1gN85Q2y+gFMmhGEBYENGuYNsgPDCkhqUswB1AL8A5sN9haKAuUGEEXmAmACmwqOBOICIpYJyAOMAjKbCK4DqAIACQEKAQIBAgEBAQEAAwEBAQ0BAQF/AQYBAQEBAAYBBAEBABUBAQEBAAMCAgEEAQEBBAEBABQBAQEEAQEAfAEBAQEBdAEBABICAQEBAQIABAECAgIABwARAQMBAQEBAQEABQEBAAUCAQAJAQQBAQAEAQEABAEEAWkBAQBlAQEAZQICAgMABQEBAGgBaQENAGYAaQEDAQEBAgEBAAIBAwEBAAMBAwAIAQEAAwIKAQEAAgECAmIBAwEBAAgAhgEBAQBwAW4BAgBvAQEAXAFqAQEBAQACAQIBigEBewB8AZEBAQEAlwECBwDVAQEBAAoBAgADAQEBBAAGAQEBAQACAgEA4gEBzQEB4QECAQAaAQEBAQECAfIBAQEBAQEBAQEBAQAEAQEBAQECAekBAeMBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQICAA4BAQACAQIBAgEBAQEBAQEBAAgBAQHeAQECAQEBAQEBAQECCQENAQEBAQHlAQEBAOUBAQEB2AEBAQAFAQEBAgECAAwBAgEBAA0BAQEBAQoA3gEA4gEBAgEEAQMBAQADAQoADQEBAQIBAQAKANkBAdoBAdoBAQEBAQACAQMBAQECAQMACgEDAQUBAgADAQEBAwECAAMAEAEBANgBAhQBBwECAA0BAgEEAQIBAwAcAQMBBQECAQEBAQEcAQEBAgECABoBAgECAAQBAQACAwEBFgDCAQECAQQBAQEBAQIBAgECAQIBAgECAQICAwAFAQEBAQACAQMBAwEBAgEAAwAGAQECBQCnAQEDAQMCAQIBAKkBAQIBAQIBAQEBqAEBAgAhAQMAJgEBAAcBAQECAAQBAgAkAQEBAwAJAQQByAEBAQECAQMBAQEFAQIAwAEBAgEBAbsBAL4BAbsBAQEABAAuATkBAQA5AQIBCQEBAQEBAQECAQIABQAxAQIBAQEDAAUCAgEFAQMBAQEEAgEBAgEDAQEBAgEDAQEBAgEDAQEBBAEBAAQBAQEDAQMB0QEBAgHAAQG2AQC7AQECAQoBAQEBAQEBAQEDAQEBAgEBAQIABgECAgEBAQECAQMBAQECAQECBAECAQEADAEBAA0BAQEBAQEBAQEBAQEBrwEBAwAOAQEAAwEBAg4BAQEBAbMBAQEBAQEBAQoBAgEBAAQCAQEBAAgBAQK5AQG4AQC5AQEBAQEDAgAFAQIABQECAQQBtAEBAQEBAAMBCgC3AQEDAQEBAwEBAQIBAwEBAQEBAQEDAbABAQIBAgG1AQGpAQIGAQwBAgAFAQMBBAEBAAQBBAEJAQMBAwEDAQEABwEBAQEBAQIBAQECAQACAa8BAQEBAgEBAAICAQIBAQEBrQEBIgCnAQEBAAYALwE/AQEAJQEBAQEAAwAtAQQBAgEBAQIABAEPAQEACAEEAQEAAwA0AQEBAwA0AQEABAEBAQQBCwEBAAcBAQEEAAcBAgEFAQMACQIDAQIBAgADAwEDFgEGAQYBCQEBAQEBAgEDAQEABwECASkBAQEBAAIBAwEMAgIBAwAiAQECAgEDACEBAQADAQEBBAEBAQEABAEBAQEBAwEBAQECGQBxAQIAGQEDAQEBAgEBAQMBAQAEAQEBAQAGAgEAAgEGAQIBAgAOAQIBBAEEAQEBAgEEAQEBAQEBAQECAgECAQIBAgECAQECAQAEAF4BAQAEAF4BYwEBAAoCCgEBAQEABAASAQEAAgEEAQIBBAAFAA8BAgQBAQEBAgEBAAkAZwEBAGMBAQEBAVQAXwECAQEBAQEBAgIBAQAGAQIAAwEBAwECAQAMAVkBAQEUAQEAFAEBAQEBAQACAQQBAQEFAQ8AWgIBAE8BAQIBAAwBAQEBAQEBAQEBAQIBAgIBAgECAQACAWMBBgEBAAYBAQIBAAIBAwIBAAICAQEBAW8CAgAPAQEAAgAMAQQABgEBAQEBAgEDAgQApgEBAgEBAG8DAQEBAAYCAgCeAQEGAZ0BAQMBAgECAAcBAQEBAQEACAGjAQClAQEBAAMBAQEDAQEBAQAHALQBAQEBAQECAQYAsAEBswEBAQG5AQEBAAUAwQECtwEBAQEBAAIBAgK5AQEBAgEBAQEBAQEBAQEBAQEBAQGyAQEBAQEBAQEBAQEBAQGsAQEEALABAQEADgEBAAIBAgIDAQEACwEBAAICAQEJALYBAQIACgECAQIBAQEBAAIBAgIBAAgA6wEBAQHWAQIBAAsBAQEBAQEAAgEDAQEBAQACAQICAQHbAQECAQIADwEBAQEBAQEBAQMBAQACAAsBAgECANcBAd8BAd0BAQMBAQAUAQEBLQEBAAMBAQAEAd8BAQEBAgHbAQEmANoBAOABAQEBAQAFAQEBAQAoAQEBAgADAQMBBwEIAQQBAQEBAQMBBAEFAQgBDAAiAQEBAgECAQIBBgEEAQEBAQEBAQMBBwEDAQEBAwEBABUAzQEBAgAGAQIBAQEBAMEBBAEABQARAQEABQEBAQECAwEBAQQBAQEDAQMACgC8AQIBArkBAQIABQEDAA8CAQADAA0BAQECAgQABgGtAQEBAQEAFAEBALMBAQEArwEBqAEBAwEDAQIBAgECAQEBAwEHAQEABQEBAQEAAgEDAQgBBAAOAQEBAQADAgQADgEBAZ0BAJ8BAa0BAgEADgEBAQEABAEEAwMBAwEGAQEAoQEBqwEArAEBAQEEAAUCAgEGAaYBALgBAQEBAQAFAbQBAQEBAQHHAQHBAQGWBAGUBAEBAAQA2AEBAQEBAQIA9QEAkAICAQADAQsBAQANABIBAQEBAQEBAQEBAQEBAQACAQIBAwEBAfkBAYMCAQEBAQEBAAIBAwEOABgBCgEBAQEBAQEBAQEBAQEBAQEBAgECAAUBAQEEAQEBkQIBkQIBkQIBAQADABQBAQIEAQEBBAEDAQECAgADAQEBBwEDAQEBAgANABEBBAEBABQCjAIBkgIBAgEBAAIBAgECAAMBAwEDAQ8CAQECAQQBAgEDAAoAEAEBAQEAlQIBmAIB/gEBAQAHAQgBAgEFAQEBAgECAQIBAgEBAQIACgEBAQEBlAIBAwEBAQIBAwKcAgEBAZECAQgBAgAEAQEBAQGdAgIBAQIBAgIGAQEAAgAIAgIBAQECAAsBmQIBoQIBAgECAQIBAQEEAQEACAEBAQEBBwCWAgEBAQIBAQAQAQEAAgMBAQEBAwGkAgGTAgEOAKMCAKQCAQEABAEBAQEBAgEDAAUBAQINAQYCAgEIABEArAIBAQEBAwMBBAEJAwEAHAECAQYCBQG7AgG2AgEBAJwCAQEBnAIAswIBEgCzAgC/AgEDAQEBAgECAA8BAwEBAgEABQEBAAICAQECAQIAvAIBAwEBAL4CAQEAvgIBAQIBAQEBAQEBAb4CAQEAzgICuwIBBgEBAAgBAQEBAAIACAEKAQIBAQEBAdQCAQEBAQEBAAYBAQACAQIC1wIBAQAEAgEBAQACAgEBAgADAQEADgECAQIACAEBANwCAQEAAwEBAQIBBQEBAQIByAIBAgHKAgHEAgEEAA0BAQAQABIBAQECAQUBAQEBAQEBAQEBAcUCAMYCAQEAFAHDAgEBAQEABAEBAQECAgIEAQEAAwEBAQIBAwEBAQIBAgAPAQIBtgIBAQIBAAIBAgEEAQEBAQETAQEBAQEBAQEBrgIBBAEBAAIBAwEBAQcBAgEBAB0BAQACAQIBHAEEAQEBAwEDAQMBAgEGAQEAAgEDAQEBAgECAQIBAwEBAQIBFAEBAQEBAQEBAQEBAQGbAgECAgIBAgECAAMAEwEDARcBAgEBAQECmgIBAQEBAJoCAQEBjAIBAwEBAQYBAwAIARYBFQECAAYCAQEBAgIBBQECAQUBAwEEAgMBAQATAI4CAQIAjgIBAQCOAgIBAAQDAQEBAQMBAwEDAgoBBAEBAQEBkgIBAgAMApACAJgCAQECAQEBAAMBAQAEAQoAmAIBAQEGAQMBAwEFAJACAZACAQECAwEBAQEAAgEIAZYCAZYCAZgCAZUCAQEACgEBAQIACgEBAZkCAJ0CAQEAAgECAQsBAQEBAQEBAQECAQEADgGnAgEBAAUBBQEBAAICAQADAgMABAECAQYAFgECAQMABAEBAAsCCQEBAQEAAgGJAgEBAQEADAEBAQEAFAGGAgEBAIMCAgMBFwECAAkBAgAFAQYBAgMBAQIABwEEAQEBAQACAQQBAQEDAQEBAQD0AQEBAIcCAg4AhgIBpAIBAQAEAgIBBAEBAQEAAgEFARoBCAAgAQUBBQEBAQIBCAEBAAUBAgAIAQIBAQAHAQMCAgAaAI4CAQEABAUCAQMACgEBAQIBAQEBAAIBAwEBAAcBAQEBAAIBBgEBAQEBDwEGAQEAAwANAQEABQEDAAUBAQEKAQIBhgIAiQIB9wEAigIBAQAMABIBAQAHAQEBAQAEAQEBAQEBAQEAAwEBAQEAAgAJAA8B+gEBhQIBAQEBAQIBDwEBAAUBAgECAggBAgEDAQIB/gEBAQADAQEC+gEA+wEBAQICAQIBAgEDAQEBAgEDAQEBAgGEAgEBAYMCAQIAkgIBAQADAgECAQAJAQEBlwIBAQARAgEBAQAOAQsAlgIBAQGSAgECAQIBAQEBAAICkAIBAQADAQECAgKJAgEHAQEBAQIBAhABmwIBDwCbAgEDAQYBCAEBAQEBAQACAQIBAwEBAAMACwGUAgECAQ4CAQGQAgEDAQEBAQEBAgEADgEBAAMBAQCNAgGOAgCRAgGJAgCKAgGIAgEBAAIBAgECAAMCAwEBAQMBAQADAgoADAEBARIBAQAIABQBAQANAQIBBwEBAQEBBQMBAQEBAQEBAQIDAQIBAAIBAgEFAQEBAQEBAA8BAgIBAQIBEQHoAQEBAgoBCAEDAQUDAQEBAQEBAQEBAQIBAQAGAAkCBAIDAQQCAQEBAAIABwICAQEBAQDSAQHTAQEBAQUBAQDXAQEHAQEBDQEBAQEBAgEJAdABAQEAAgIBAAICAQACAAUCEgEBAQQBAQAHABwAIAICAQEBAgEBAQYACAEBACIBAQEBAQEBAQG+AQEcAbgBAL4BAgMACAEBAQQAHQEBAQcBBAANAQEBAgAeAQIABAEEAQEBAwECAQIAIAECAQIAIAECAAUBAwAHAQEBAwECAQIBBAAFAKkBAQIBFwGpAQECAakBAaQBAQIAAwMBAAUBAQAHAQEBAQASARQBBAEBAQQABQEBAAIBBQIFAA0CAgGkAQIJAAwAogEBAQEBAA0CAgMBAgEABgEBAKcBAagBAZgBAKYBAQEABgEBAAIBAwEBAAcBAQALAa4BAgEAAgECAQIAAwECAQIAAwIDAQIAtwEBAwCkAQIBAQEBoQEAswEBAQAHAQEBAQEBAcIBAQEAEQEBAgIBBQEBAQEBAwEEAA0BCgEBAAgBAgEBAQEBAQEBAQEC0AEBzgEBAQIBAAkBAQEBAdsBAQEABwEBAQEBAQEBAOEBAgECAgEZAOcBAPsBAQsBCQECAQEBAQACAgEBAQAFAQEBAQEBAAcCAQEBAQEBAQECAQMBBQEBAQEAAgHyAQECAfIBAgEBAQEBAQEBAQICAAQBAgGNAgIDAQEBAgEDAQECjAIBAQEBAYkCAI0CAQMBBAEDAQEAjQIBjwIBBQGQAgCRAgEBAQEBAgECAQEAAwCSAgGLAgEBAAIAkgICAQEBAAICBQCNAgCeAgEPAQIBAgEBAAwAmQICBAEBAQEBBAEBAA8BAQACAQYAEAEBAAQCAQEGAQIAjwIBAgARAQIBAwAEAQEBjgICDgCbAgECAQUADwEFAgEBAwEMAQEAAgEDAwEAAwMNAIsCAQIABQECAgMBAgECAA8BBAECAA8AEQECAQIBAwECAA0BAgEBAJECAfwBAQMBAQADAQEABAECAgMBAgANAgEAAgIBAAIBAgCEAgICAQIBAgEBAA0AqQIBgQIBAQIBAAUBAgAGAQMBBQECAQEAAgICAAMCAwIEAQEAAgEEAZECAQEBAQKMAgEBAQEABAEBAAIBAwAGAQQCAQEEAQICAwEBAQIBAgECAQIBAgECAgEBAQEBAQEBAQIBAAIBlAIBBAEBAAgBAQEBAgIBngIBrgIBCwCbAgIBAA4BAQECAQEADAEBAQIBBAAKAQEBAQECAbgCAaMCAaACAKECAQIACgQBAAIBAgECAZgCAQEBCQEBAAQBAQEBAQYBBgEBAAYAsgIBAQCwAgEBAaQCAQEBAQEBAREAqwIAtwIBAQAoAQEBAQEBAAkBAQEBAQEABwEBAQEABgEBAQEBBAEBABwBAQEBAgEBpQIBAQADAQEAAwEDAQEAAwEBAAQBBQEBAQEAAgECAAYBAgEGAQEBAgECAQIABAEDAAQBBAEJAQIACwEEAQEBAQAKAgEBAQECAdwCAQEBAgICAgEBAQHTAgEBAQQA0gIBAQAFAQEB2AIB2AIBAQEBAQEBAwEBAAYADAECAAYBAgADAQIABQHNAgHTAgEBAdMCAdECANMCAQIA2wIBAQAFAwEBAQIBAQEA1gIBBADYAgEBAAYBAgECAAgBAQDYAgHgAgEBAQEBAgEBAAkBAQMBAQEABQDtAgEDAd4CAeACAdMCANoCAQEAAgEOAOcCAOwCAQ0BAQAEAA0BAQEBAQMACAEBAAoA6wIBAQEBAQEC3gIB3QICAQAEAQEB5AIBAQAIAQEBBgDhAgDmAgEBAQEAEgAYAgEBAQAEAQcBAQATAQEBAQEBAQEAAgECAQIAAwEDAtYCAQEB3QIA3wIBAQEBAQIABgASAQICAQAFABgBBQEBAQQBAQEFAO4CAQIBAgIBAQEBAQDqAgECARMA5wIAkAMByAIBAQIBAQIAAwECAQYBAgADAQICAQIBAAsAEgEBAAIBAgADAgIA9AIC8QIBAQAYACQBAQAEAQEABAEBAAQBBQEfAQEABAECAQIBAgECAAMB5wIAgwMBAwECAIADAf8CAgIABAEDAAQCAgECAQIABAECAAkCDQEDABYBBgEBABUBBAAGAQEBAQIIAQEAEAEQAQIAAwICAQQBAgADAQsCAgGTAwEBAAICjAMAjgMEAQIBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQGnAwEBAAIBpwMBqAMBAgEEAQEAAgEEAQIBBgEDAZ4DAQQBAQECAQIBAgADAaoDAQIBpwMBAQCpAwGkAwEFARYAFwIBAQIBBgEBAQEBAQEBAQkBAQEBAQIAAwEDAA4BAgECAgMBqwMBAQACAacDAacDAgEBCQECAQICpQMBAQANAQEBAQHFAwIBABYBAgEBABQCAQAgAQEBAQEDAQEBAQEBAO0DAecDAQEBAgBDAQEAAwBDAQEADQECABUBAgAEAQQBAQAFAQMABgEDAAYBCAECAAYBAgAHAQMABwEDAAkBBAALAQsADAEDAA0BBgEEAA0BCAANAQEACAEJAQcADAEkAQIBBgAtAQQAEwEJAQcBAwAIAQMBAwAJAQQACQEGAQMADAEJAQIBBAAOAQQACgEIAQYAHgEHAAwBAQECABEBBQEJAQUBAwEHAQMBAgAEAQICAgECAQMBAwAGANoDAQEABAAPAM8DAQIABQGsAwDZAwECAAQBDQARAQMBAQDKAwEBAMwDAdEDAQIBAQICAQIBAQACAAYBAgEBAAUBAgEEAQIBAgDUAwHTAwHUAwDYAwEFAQEABQIDAQEB0AMA7QMBAQDpAwIGAOgDAQEBAQEBAQEAAgANAfgDAuIDAPQDAQEBBgECAAgBAwAEAQEBAQADAgIBAQAFAwIBAgTzAwECAIAEAI0EAQEAAgAIAYYEAYYEAQIACgAQAQMBAQAFAQEABgEBAQEBgAQBAQAJAQEBmAQBAgEBAAIABgEDAQEABQEBAQEAlwQCAQGeBAEBAAIBAwEBAQIBAgAEAAoBAgEBAQMAkwQBAQECAJwEAQIBAQGPBAEBAQQAlQQBAQEBAQEACAEBAAgBAQAIAJAEAQEBAQEIAJUEAKYEAQEBAQACAgEBAQAEAQEBAQEHAKAEAQEBAQEDAQEAEQEBAQEAAgIXAJgEAJoEAQEBIAEEAQEAAgECAQUBAgADAQEABAIEAgECBQEBABQBAQEBAAMAFgEBAQQABgECAQEBAgIbARkBAQACAYAEAQEAGwEbAQEBAQALAQEACwIBAAICAwEBAQEBAQEBAQYBAgAhAQMBAQEeAfcDAQEB9gMBIgChBAEDAOgDAQEAAwEBAQIABQEDAvwDAgEB+AMCAQADAQMBAgAEABsCAQECAAQCBQECAQEAAwEHAQQABQIFAQEBBwIBAAIBAwEHAQMA+QMBAwArAQEB+AMBAQADACwBAQD1AwHzAwEtAI8EAQMBAwECAQMABgEBAQYBEwEBAQIBBwAlAQIBBAAIAQIBCgEBAQIBCAAJAQEBAwEEAQIBAQIGAQMAGgIJAQEAAwEDAQMACQEWABwCBQEBABkAJQEBAAcBAwICAQEABQEBAeIDAQIBAgHfAwDgAwQBAAYCAgAcAgIABQICAAQBAgAZAQMABQEBAQIBBQECAAUDAQEEAQQBBAEFAQIAAwEDAAcBBQICAQICAgHgAwD4AwHeAwEBAwEBAQEBAQEBAQEBAQEB/wMBAQAFAQIBAQIDAAQBAQIXAQECAQAiAQEBAwEBAAMBAQIBAQIBAQICAQYBAQECAQgBAQECABYBAgEDAQECAgEDAQEBIQIBAB8BBAEBAAIBAgEDAQEBHQEBAgQBAgEDAgMBKAApAQIBAgEHAQEBAQADAQEBAwEBAQMBAQAGAQMACAEDAQUALAEzAQIBCQIBAQEALQEEAQEBAQHQAwEEAckDAQEAJgECAQIBAgECAQIBAgECAbMDAQEBrwMAsAMBAQACAQUBBQECAQwBAwEDAQoBAgEDAAkBAwEEACwBAQIBAAMCBAECAQMBCgECAQIBAgECAQIBAgEBAgQBBgEBAAIBBgIBAAIBAgIFAQEBAQEBACgBAgEEAQEBAQADAZ0DAZcDAZoDAQEAAwEBAQIBBgECAQIBIwEDAQIBAgECAQIBAQEBAQEBAQEBAAIBAgECAQQBAQEBAQIACwECAR4BAQEBAQEBAQEBAQEBAQIYANsDAQEAAwAbAQEBAgEBABoAIwEBAAUBAQEFAQEBAgEIAAkBAwEBAQEBAQEBAQEBAgEVABkBAQAFAQECAQACABUBAgG8AwEcARsAuAMA0wMBAQACAQIBAQAGAQcCAgEBAAIBAgAMAQIAAwECAAgBAgECAAMCAgAIAQMABgAHAQEACQEJAQEBAQACAQQACAECAAMBAQECAQEBAQG5AwIBALcDAgEBAQALAgMBBwEBAA8BAQEBAAICAQALAQMBBgECAQEAAwEBAAQCDAECAcIDAb0DAQQBAQECAAcBAgIFAAwBAQADAQQBBAEDAQEABAECAQQBAgEFAQECCAELAMUDAasDAMQDAQUBAQADAAoBAQEDAQsCAQDGAwEBAAIBAgK4AwEBAQMBAwEDAAoBAQEBAQECBAEBAAIBGwEUAQIBAgEBARABAQACAQIBAgEEAQEBAQAJARABAQEBAAMBAQECAQIBBAEEAQQACQG9AwEEAQEBAgEFALkDAbgDAQMBAQEBAQIAwAMBAwC/AwECAAoBAQANAQECAQEBABkAvAMBuQMBAwEBAQIBBAEBAAIBCQEBAQECAQAEAgEBAQACAQMCAgECAQIACQEBAQEBAQAEAQIBAQECAQQBAgECAAgArgMBAwEBAAMBAQEDAJwDAQEArQMBAQGxAwEBAAIBAgCmAwC0AwEBAQEAtAMBCQEBAQEBAQEBAQEBAgEBABkCAQAiAKoDAasDAQIAAwAtAQMCBQAtAQMBAQEBAQIADQEFAKwDAQIBAQANAQEBBQEDAQgBAwEBAa4DAQEBAgADAAUBAgICAAMABgEDAQUACAEBAQEBAQECAAUBAQEBAQMCAwEBAoYDAIgDAQICAQADAQEABAECAAUBAQAKAQsBAQIBAAUBAQIBAAMBEAIBAQIBBQECABEBAQAEABUBAQEBAAMCAQAZAfcCAPgCAgIABgECAQMBBAEDAgUBAgECAQEBAwEBAAUBAwAcAQEAAwEIAQIAAwEEARgAIAIEAQIAAwEEAgUBAQAZAB8BAQECAIQDAQIA2wIBAQCDAwHcAgEDAQIAAwIDAgMACQECAAMBEwEDAwQBAQACAQQBAQEBAQIABAEEAAUBAQAFAgIBBgECAZ8DAZ4DAJ8DAaADApwDAQEBAQEDAQEBAgEEAQEBAQEDAQQBBAEBAQQBAgGlAwGjAwGhAwEBAQEBAQEBAQEB4AMB5QMBAwEXAQEBAQECAQIAGQEDAQEBAgEDAQEBAQEBAQEBAgHbAwEBAQEBAQECAc4DAcsDAQEBCgEGAQEAAgANAQMAQQEBAQMBMQEGAQEBAgECAAMBBQEIAQsBAQADAQMBBwECAQQBAgEFAQUBBQEIAQkBAwEDAQMBAwEDAQQBBQEDAQYBAwEDAQUBBQAfAQIBBAECAQMBAgADAQMBAgECAQMBAQEhAQEBAQEBAQEBIgEFAQUBAQAoAQEBAwEFAQQBAQEBAQQBAQAEAAgBAQEDAQMBDAECAAYBAwECAQICAwEBAQEBAQECAQQABQAbAQEAAgIGABQBAgAGAQUAGwEBAQIBAQGhAwEBAQEAAgGdAwEYAJ4DAQEBAQEEAAcBAQEBAQIBBAEBAQECAQASAQEAAgECAAUBAwEGAQEABgEDAQMABwEFAQMBAQEEAQEAtQMCAQACAbIDAcwDAQECAwEDAcQDAQEAEQDSAwHCAwDDAwEBAQIBCwECAQIABQEBAgIAFgEGAQEBAQAGAQEBAQAFAQEBAQAEAgMBwwMBwwMBuwMBBgEBAAQBEgEBAQEACAIEAQEADgEEAQEABgEBAMIDAgEABAICAAoBrAMBAQC5AwIBAAoBAgEBAQIBAgAKANEDAQEBwAMBvwMBBQEBAAICAQECAAMBAwEDAQEBAQDGAwHEAwEEAQEABwAOAQEACAEBAAIBBQEBAAgBAQECAQIAAwAMAcIDAQIAAwMBAL4DAgwBAQACAQwBAQEBAgEADQEBAQIBAQC1AwILALcDAQIBAQALAQECAgAEAQEACAEDAAUBAQEBAAIDBgCrAwCwAwECAwEAAgECAAwBAgEDAagDAQIABgECAQIBrAMBAQIBAKUDAwEAAgEMAgEBAQEBAQEBAQEBAAMBAQIBAAIBnQMBAQACAaADAQEAAgECAKADAQEBAQCfAwEBAQEAnQMAoAMBGAAeARgAHAEBAQEAGwEBAQEBIAEjAJwDAQMABwEBAQIAAwIIACwBAQECAQEAAgEEAQEBAQEFAQEABgECASMBAQEBAQ8BAgEhAQsBAQACAQQBAQEBAQIBAwEBAAoBAQEBAAcBBAGHAwEBAAUBAgAHAYoDAQMABAGHAwEDAYEDAIQDAYMDAIcDAf8CAgMABAEDADkBBAIBAQMABwEBAQMCBAEDAQEBAgAGAQQCAwAsADMBAQEDAQMBAwAGAQUBAQACAYwDAQEBAgAHAYkDAQEAAwIUAQUBBAEBAA4CAQEBAAMBAwECAQMBBAECAQQBAwAGAQQBAwAcAIsDAgIABAH1AgLMAgEBAQEBAQICAgEABgECAQQAEAARAQECDgEBAQEAAwIFAQICAgAIAQMBAQEBAPICAgEEAwECAQIBAgEFAQUAFwEBAQEBAQECAAMCAgECAQIBBQEBAQEABgEBAQ8BAQEBAQEBAQEBAQEBCgEBAdwCAQEAAgESAQEBAQEBAQEBBAAJAQEBAQEBAQEBAQEBAQEBAgECAQIBAwECARUBAQACAQIBAgECAQMBAQEDAQEBAQEBAQEBAQEBAQEAAwEBAQMBAQECAYMDAYMDAYMDAQEBrgMBAQEIAQEBAgECAQEAAgIBAgMBEQECARgBAgECAQEBAQEBAQEAAgGXAwEBAQgBAQADAQECAgECAQgBBAEBAAIBmAMBAgEBAQECiQMBAQEDAQEBAwAVAQMBAQEDAQEBAgElAYkDAQEAAwEEAQEALgI1AQIBBQEBAQQBBAEBABoALwEBAQIAHgEFAgEAAgECAQIBAgECAQIBAgECAQIBAgECAQIBAgECAQIBAgECAAQBAQIBAAUCHgEBAQEAAgECAQQABQECAfkCAQECAgH2AgH5AgIEAQQBBAEEAQEAFgEBAAUBAQAHAQEABAEEAQEABgEDAQEBBAEBAQUBBQASAQIFAQDcAgICAAQBBQEBAAMCAQADAQUBAgECAQEADgEBAQEBAQAOAgMBAwEGAQEBAQAGAQEBAQEBAQEBAwEBAAIBBwCAAwIBAAcAEwEBAAUBAQAJAgEBBAECAQEBAgH2AgEBAQEAAgIBAQEBAQAIAfcCAQIAAwECAgMBAQALAQEAAgANAQIBAQIBAQIACQD/AgECAQEBAQDqAgHzAgIBAAIABwMIAQcACACGAwGGAwH0AgCIAwEBAQIBAgEBAgIAkAMBAQACAgECiwMBAQADAZcDAJwDAQEBnAMBAQACAgEAAwIBAAQABQEBAZUDAQEDAQACAaIDAQEBqAMBAgCmAwEBAAICAgDKAwEBAAcADgIBAAwBxQMBAQEBAAUBAgECAQMBBAIgAQEAIADOAwEBAcoDAQIAKAECAgIABAEDAQEABQERAQIBBAAGAQUBCgECAB0BAwAJAQIBBAEBAAIBCwEJAA0BAgAEAQUAGAEDAAkBAQAGAgIBAgEDAd4DAQIAAwIDAQEBAgEDAQEBAgG2AwEBAgEAAgADAgMBAQARAQIABAEDAQEADwEDAAQBAQADAgMABgEBAAICAQAEAgEABAAQAQEAAwEBAL4DAsMDAQEBCQEBAQEBAgAEAQEABwEDAQQCAQEBANMDAwEBBQEBAAMBBwAjAQQBAgEDAQQBBQEDAQcBAQECAQIBAgEBAQIBAwEBAQEBAQEBAQEBAQEDAQMBAQACAxgBAQAbAQEBAQEEAQEAKQEBAQEBwQMBAQEBAQEBAQEEAQIAMQEDABACAgECAQIABQECAQIBAQIBAQEBAgELAQEBBAECACUBAQEDAQYBAQACAQIBAgEFAQIBBAEBAQIBBQAuAQEBAgGtAwKnAwGsAwEDAQMBAwEDAQMBAwEEAQIBAwEDAQIBAgEDAQMBBAECAQQBAgEMAQMBAQECAAMBBAECAQkBAgEBAQEBBwEBAAIBBAEBAaoDAQMBBQECAQIBAwEEAgEBoAMBAQECAa4DAaYDARIBAQEBAQEBAQEBAQEBAQEBAcIDAbIDAQEBAQECAQIAIgEFAQMBBAAjAQECAgECAQIBAgEEAgEAAgEnAQEBAQEBAQEBAQAvAQEAAgExAQEBOwEFAgEBAQECAQUBAQEBAQEBAgEDAQEBAQEBAQEBAQECAQIBAwEBAQIBBAEFAQEAAwEDAAsBBAECAQkBAgEDAQEBAgECAQECAgECAAMBAQECAQQBBQEBAAMCCQEDAQQBAgEDAQUBBQEGAQEABAIEAQEA+gIC9QIB9QIB9QIBAgAJAQEB9QIBBAECAQEAEQEBAPYCAQEBAQACAgECAgEDAQEBAwEDAQIBAgECAAYBAQEDAgIBBgEBAQEAAgARAREBAQDqAgH4AgHpAgECAAQBEwEEAQIAAwEGAQMABgEBAQIBAgEDAQ0BAwIBAecCAQEADQATAfACAQEAAgEDAQMAFAMDABQBAQEDAQEBAQASAQMA6gIBAQEDAQMADwEBAQIB6QIB3gIBAwEBAAMBAQADAQMBAQEBAQwBAgEEAQMBAwDeAgHeAgHdAgHdAgDhAgEBAQEBAQEBAdsCAQEACgHpAgDtAgEBAAgBAQAOAQEBAQEBAQEBAQECAQMBAQEBAQEBAwDhAgDiAgEBAQEBAgEBAAIB3gICAQDpAgELAQEADAEBAe0CAQ8A8gIBAgEBAgEAEAEBAQECAQEDAA0BAQAOAQEADgECAQEAEAEBAgEAEgEBAQEB5gIBFAEBAQIAFgEBAAQCAQEBAQQAFAEBAAICAQESAQEAAwEBAgEBAQHYAgEBABEBAQADAQEDAgEBAQEADgEGAA4BAQECAQIBAgECAQEADwEBAdMCAQEAAgIBAA4CEAEBAAcBAQAHAQEAAwEBABMBAQAVAQMBFADFAgDIAgECAQIBAQHCAgEBACICAgEDAQIABwECAQEABAEBAAIBIgEDAQMBAwEFACkBAgAEAQEBAQECAQEAAgECAK4CAQIABQAiAQEBAQACAQMBAwECAAMAIQGsAgG9AgC+AgEiALwCANICAQEABAEBAQEBAgEEAQEBBAECABsBAQECAQIBAgECAQMBAQEDAQEAGgECAQUBAQADAQEBAgHDAgEFAQEBBAEDAQEBAgDIAgEDAQEBAQCsAgEBAawCAQIBAwICAQIBAgEBAAMBAQADAgIBAgEDAQQBAQAEAQEBAwGmAgECAQEAuwIBowIApgIBAwEEAgYAFQEBAAIBAgECAAQBAgIVAQEBAQECAQECAgEIAQEBAQAEAQEBAQECAQQBAgAFAQECAQECAQUBBQECAQkBAwEEARMBAQEBAQEBAQECAQEBAQEBAQEBAQAPAQMBAQECAQwBiwIAjAIBAQANAQ8BAwEBAQIBIAEBAQEBAQKBAgEBAAMBAQIBAQIBBQECAQ0BAQAGAQIBAQACAgYBAgEBAQEBAQECAQMBAwH9AQEHAQIBhQIBAQAMAQIB8QEBAwEBAQMBAgECAKECAQEBAQACAZ0CAewBAQEBngIBAQEBAQEBAQEBAQEBBQEDAQEDsQIBAgEBAAgBAQEBAMICAwEABgEBAQgBAQEBAAMBAQMCAL4CAQIBAQEBAQIABAECAAsBvwIBAwEBAAMBAQEPAgEAAwEBAAYBBwASAQEAAgIBAQEAAgEEAQQBAQEKArgCAbcCALkCAQEBAQEBAQEAAgEDAQMBAQIBAAIBuQIBAQEMAgEAAgECAAQCCwEBAAMBBAEGAQIAAwEFAQIBAQCoAgEBAQEBBAECAAUBAQACAQIBAQGyAgIBAAMBCgAPAQ4ArQICAwEBAAQBDwEBAQMCAQADAgEACQEBAAMCAwAKAQECpQIBAQEBAAIBAgECAgEBAgECAKYCAgUBAQAIAQEBAQGoAgIBAAUBAQEBAgEABQIBAQEBAQIBAQEBAQEBAQEBAQEBAQEBAQEOAQQABgECAQUBAwEBAQUAFgECAAMBAQEHAQEBAQEBABABAgEDAQMAEQEWAQIBEQEBAQEBAQEBAYECAQIABgEDAQEAGAECAAcBAwEDAAgBEwEBAQEBBgECAAMAEAH8AQGPAgECAJACAfsBAfkBAPsBAQEBAgADAQEBBAAIAQEBAwEBAQIAgQIBEwEBAAMB/QEBjgIB/QEBAQAGAQEABgIBAQEBAQASABMBAgECAAQBAwALAQEBAgECAIMCAQgCAgECAAQBBAEEAQIB+gEB9gEBBAH0AQSYAgEBAQEBAQEBAQEBAQEBAQEAkAIBAgEvAZcCAQUBBQEFAQQBEQEFAQoBAQEBAQIBBQECAAQBAQACAgUBAwAFAgcCAwEHAQIBAQEBAAMCAQEDAAUBAwAJAQEABQEDAQIBAgAEAQYBAQAKARkBFwEBAAgBAQECAQEAAgECAAoCAQEDAQEA6gECAQANAfgBAeYBAQEBAQDlAQHmAQDoAQECAQIBAwELAQwBCAEBAAMBAQECAQEAAgECAOkBAesBAegBAQgBAQECAQMABAEBAQEBAgADAQYBAgECAQQBAQEDAQMBAwEDAREBAwEBAQIBDgEKAQEBAQEBAQEBAQEBAQEBAQEGAQEBAwECAO4BAewBAeoBAOsBAQEBAQEBAQEBAQEBAQICAQEBAQEBAQEBAfsBAQEACAEBAQEBAQEBAQEACQGMAgECAQEBAQACAQoCAQANAQEAAgIBAQEBCQEBAQQBAQACAQICAQAHAgoBCwECAQEAEQECAAQBAQACBAIADQEBAgMABgEBAAMBAQIBAZgCAQwBAQEBAgUBAQAMAQEBAQGkAgIBAAkBAQIBAAwBAQEBAQECAQIBAAoBAQEBAQEBAQIBAQEBAQEBAgEBAQEBAQEBAQEBAQYBAQEBAAMBCAEVAQIBAgEDAAQAEgEBAQMBrQIBAgECAYECALUCAQEBAQH9AQEDAQEAEQAXAQEAAwEBAAYBAgAGAQIBAgAFAQIAKAEFAQEAAwEBAAQBAgAEAQIAIwGaAgEBAZYCAQIABwECAgEBAQAKAgEBAgAKAQMBAQECAQIBBwEKAQEABAEBAQEBCQECAAMBBgECAhEBBgAIAQIBAwAFAQEACAEBAgECAQEBAAQB+gEBAQAEAgEAjQIBAQMCAQsBAQEBAQEBAQEBAggAiAIBhgIBAgEDAQQBFgGLAgMDAQEAFgAdAgEAAgIBAQEBAQAaAhgAhAIBBQEBAQIBAQAJAQMABgEBAQEACAIBAQIBDwEEAQ4BAwEEAQEABAEEAQEACwICAgEBAQACAugBAPsBAQIBBgEDAQEBAgEEAQIABgECAI4CAgEAAgGEAgECAQEAgwICAwEDAQsBAgECAQcBCQEBAQEBAQEBARABAgEEAQIBBAECAQEABAEBAAUBAQEFAQEBAgAKAQEBAQAJAQEBCAEBAQEBAQHxAQESAQQBAgEEAQQBAQECABMBAgAHAQMBAQECAREBEQEBAAIC4gEBAQAXAeABAQEBAQEBAQEBAQERAQMBAQEEAdwBAQMBAwETAQIBAgERAeABAQEAAwEBAdABAQECAQEBAQEBAQEBAQEBAQEBAQUB0gEB0gEBAQAVAQIBBAEBAQEBAgECAQIBAwEBAQIBAQIBAAgB2QEBAQAOAQEBAQEBAQEBAgECAQECAQATAQEBAQEBAQECAQAFAQEBAQEBAQoBAgECAPEBAQIBigIB7wEBAQCWAgGDAgEBAgEBAQEBAYICAQIBAwEBAQIBLQEBAQEBBQEBACoBAQEBAQMBAQEDAAwBAQEIAQIBAgAEAQIBAQIBAQIBBQECAQIBAgECAQIABgECAQIBAgEBAgEBAQEBAQEBAQEBARwBAgAFAQMBAQEBAA8BBgEBAQUBBgAWAQEABgIKAQIBBQEDAQEBBAECAQQBAgEDAQMABQECAQIBAQADAQIB0gEB0wEBzwEBAQACAgEBAQHUAQHRAQECAQIBAgEBAQEBAQIBAQ8BFQENAQICAQADAgMBAQADAgEAGQEBAAICAQEEAAYBAgECAQICAgEUAQEDAQAUAQIACAEDABMBAwEBAAMAFAICAQIBAwEFAQIACAECAgMBAwECAgECAwMBAQICAwEBAQIBAwEBAQICAQICAQIBAgEBAgEBEgEBAQEBAQECAAMBAQAjAgEBAQEBACwBAQIFAQIBAgEFAAYBAwEFAQoBAgEHAQEAAgEDAQEBAQEBAQMBBAECAQUBAwAEAQEBAgEBAAkBAQACAQICAQEBAQIBCwECAQkBAQEBAAMBAQECAQMBAQEbARsBHQEBAAICAQIBABsBAQECAQUAGQEBAQEBAQEGAQMBAQACAQIBBwECAQQBAgEEAQMBAwEDAQMDAQEJAQEBFQECAwEAAgEDAQECAQEBAAYBBgEPABABAQACAQQBAgEEAgEBAgEIAQEBAQEBAgEBAQMDAQEBAgADAQIBAgECAQIBBAEBAQEBAgEFAQEBAgICAgECAgELAQIBCQEBAQEBAQIBAQEBAQACAQMBAQEDAQECAQ==";

;

/* js/walk.js */
// Local walking preview. No device coordinates or location requests leave the page.
(function(A){
  'use strict';
  const distance=(p,q)=>Math.hypot(111195*(p[0]-q[0]),88164*(p[1]-q[1]));
  const point=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=90&&Math.abs(p[1])<=180;
  function decode(encoded){
    const src=atob(encoded);
    let i=0,y=0,x=0;
    const uint=()=>{
      let n=0,k=1;
      for(;;){
        if(i>=src.length||k>2**28)throw new Error('Invalid network');
        const v=src.charCodeAt(i++);n+=(v&127)*k;
        if(v<128)return n;
        k*=128;
      }
    };
    const delta=()=>{const n=uint();return n%2?-(n+1)/2:n/2;};
    const nodes=[],edges=[],nn=uint();
    for(let j=0;j<nn;j++){
      y+=delta();x+=delta();nodes.push([y/1e6,x/1e6]);
    }
    let a=0;
    while(i<src.length){a+=uint();edges.push([a,a+uint()]);}
    return create(nodes,edges);
  }
  function create(nodes,edges){
    const adj=nodes.map(()=>[]);
    for(const [u,v]of edges){
      const d=distance(nodes[u],nodes[v]);
      adj[u].push([v,d]);adj[v].push([u,d]);
    }
    function snap(pt){
      const hits=[];
      for(const [u,v] of edges){
        const a=nodes[u],b=nodes[v];
        if(Math.abs(a[0]-pt[0])>.001&&Math.abs(b[0]-pt[0])>.001&&(a[0]-pt[0])*(b[0]-pt[0])>0)continue;
        const x=(b[1]-a[1])*88164,y=(b[0]-a[0])*111195;
        if(!x&&!y)continue;
        const t=Math.min(1,Math.max(0,((pt[1]-a[1])*88164*x+(pt[0]-a[0])*111195*y)/(x*x+y*y)));
        const q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
        const gap=distance(pt,q);
        if(gap<85)hits.push({u,v,q,gap});
      }
      hits.sort((a,b)=>a.gap-b.gap);
      if(!hits.length)return [];
      // A station centre may have more than one exit. Only compare nearby
      // projections; do not invent a pedestrian link inside the street graph.
      const shortlist=[];
      const cap=hits[0].gap<1?1:Math.min(85,hits[0].gap+18);
      for(const edge of hits){
        if(edge.gap>cap||shortlist.length>=5)break;
        if(!shortlist.some(e=>distance(e.q,edge.q)<0.5))shortlist.push(edge);
      }
      return shortlist;
    }
    // Multi-source Dijkstra from the two ends of the nearest edge.
    function through(a,b){
      if(a.u===b.u&&a.v===b.v)return [a.q,b.q];
      const best=new Float64Array(nodes.length).fill(Infinity);
      const prev=new Int32Array(nodes.length).fill(-1);
      const queue=[];
      const offer=(v,d,from)=>{
        if(d>=best[v])return;
        prev[v]=from;best[v]=d;
        let i=queue.length;
        while(i>0){
          const p=(i-1)>>1;
          if(queue[p][0]<=d)break;
          queue[i]=queue[p];i=p;
        }
        queue[i]=[d,v];
      };
      const take=()=>{
        const next=queue[0],last=queue.pop();
        if(!queue.length)return next;
        let i=0;
        for(;;){
          let j=i*2+1;
          if(j>=queue.length)break;
          if(j+1<queue.length&&queue[j+1][0]<queue[j][0])j++;
          if(queue[j][0]>=last[0])break;
          queue[i]=queue[j];i=j;
        }
        queue[i]=last;return next;
      };
      offer(a.u,distance(a.q,nodes[a.u]),-1);
      offer(a.v,distance(a.q,nodes[a.v]),-1);
      let last=-1,limit=Infinity;
      while(queue.length){
        const [d,u]=take();
        if(d>limit)break;
        if(d>best[u])continue;
        if(u===b.u||u===b.v){
          const value=d+distance(b.q,nodes[u]);
          if(value<limit){last=u;limit=value;}
        }
        for(const [v,w] of adj[u])offer(v,d+w,u);
      }
      if(last<0)return null;
      const seq=[b.q];
      for(let i=last;i>=0;i=prev[i])seq.push(nodes[i]);
      seq.push(a.q);
      return seq.reverse();
    }
    function route(from,to){
      if(!point(from)||!point(to))return null;
      const direct=distance(from,to);
      if(direct<1)return {direct,meters:0,minutes:0,sector:null,angle:null,shape:[from,to]};
      const angle=(Math.atan2((to[1]-from[1])*88164,(to[0]-from[0])*111195)*180/Math.PI+360)%360;
      const sector=Math.round(angle/45)%8;
      const missing={direct,angle,sector,meters:null,minutes:null,shape:[]};
      const starts=snap(from),ends=snap(to);
      let chosen=null;
      for(const a of starts)for(const b of ends){
        const path=through(a,b);
        if(!path)continue;
        const meters=path.reduce((d,p,i)=>i?d+distance(p,path[i-1]):d,a.gap+b.gap);
        // A metre on an estimated access leg costs four when choosing an entry.
        const cost=meters+3*(a.gap+b.gap);
        if(!chosen||cost<chosen.cost)chosen={cost,a,b,path,meters};
      }
      if(!chosen)return missing;
      const {a,b,path,meters}=chosen;
      if(meters>Math.max(direct*4,direct+500))return missing;
      return {direct,angle,sector,meters:Math.ceil(meters),minutes:Math.ceil(meters*60/4000),
        shape:[from,...path,to],connections:[a.gap,b.gap]};
    }
    return {route,nodes,edges};
  }
  let local;
  A.walk={create,decode,local:()=>local||(local=decode(A.walkData))};
  if(typeof module!=='undefined')module.exports=A.walk;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/walk-view.js */
// A north-up route inset shares the existing shop dialog, never sends coordinates.
(function(A){
  'use strict';
  const node=(tag,cls,text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n;};
  const label=(ko,en)=>A.language?.english?en:ko;
  const svg=(name,attrs)=>{
    const result=document.createElementNS('http://www.w3.org/2000/svg',name);
    for(const [k,v] of Object.entries(attrs))result.setAttribute(k,v);
    return result;
  };
  const mathRound=n=>Math.round(n*10)/10;
  function draw(box,g,route){
    const p=route.shape,ref=p[0],coord=q=>[(q[1]-ref[1])*88164,(ref[0]-q[0])*111195];
    const vertices=p.map(coord),x=vertices.map(v=>v[0]),y=vertices.map(v=>v[1]);
    const l=Math.min(...x),t=Math.min(...y),w=Math.max(...x)-l,h=Math.max(...y)-t;
    const s=Math.min(246/Math.max(w,90),128/Math.max(h,64));
    const screen=q=>{
      const [a,b]=coord(q);
      return [mathRound(158+(a-l-w/2)*s),mathRound(89+(b-t-h/2)*s)];
    };
    const chart=svg('svg',{viewBox:'0 0 320 176','aria-hidden':true,focusable:false});
    const points=g.nodes.map(screen);
    let d='';
    for(const [i,j] of g.edges){
      const a=points[i],b=points[j];
      if(Math.max(a[0],b[0])<0||Math.min(a[0],b[0])>320||Math.max(a[1],b[1])<0||Math.min(a[1],b[1])>176)continue;
      d+='M'+a+'L'+b;
    }
    chart.append(svg('path',{d,fill:'none',stroke:'#42576c','stroke-width':1.35}));
    const pts=p.map(screen),start=pts[0],end=pts.at(-1);
    const path='M'+pts.slice(1,-1).join('L');
    chart.append(svg('path',{d:path,fill:'none',stroke:'#0d1827','stroke-width':9,'stroke-linejoin':'round'}),
      svg('path',{d:path,fill:'none',stroke:'#ffd166','stroke-width':4.5,'stroke-linejoin':'round','stroke-linecap':'round'}),
      svg('path',{d:'M'+start+'L'+pts[1]+'M'+end+'L'+pts.at(-2),stroke:'#ffe3a3',fill:'none','stroke-width':3,'stroke-dasharray':'3 3'}),
      svg('circle',{cx:start[0],cy:start[1],r:6,stroke:'white','stroke-width':2.5,fill:'#256bc7'}),
      svg('rect',{x:end[0]-6,y:end[1]-6,width:12,height:12,rx:2,stroke:'#182539','stroke-width':2.5,fill:'#ffd166'}),
      svg('path',{d:'M298 14L291 32L298 28L305 32Z',fill:'white'}));
    const north=svg('text',{x:298,y:45,'text-anchor':'middle','font-size':11,'font-weight':700,fill:'white'});
    north.textContent='N';chart.append(north);
    box.append(chart);
  }
  function panel({origin,target,from,to,gps,accuracy,fallback,fallbackName}){
    const sheet=node('details','walk-sheet');
    const top=node('summary','walk-summary');
    const info=node('span','walk-summary-info'),caption=node('strong',''),distance=node('span','');
    const arrow=svg('svg',{viewBox:'0 0 36 36',width:36,height:36,focusable:false,'aria-hidden':true});
    const needle=svg('g',{});
    needle.append(svg('path',{d:'M18 4L24 22L18 19L12 22Z',fill:'#1c455c'}),
      svg('path',{d:'M18 32L23 22L18 20L13 22Z',fill:'#91a3b3'}));
    arrow.append(svg('circle',{cx:18,cy:18,r:17,fill:'#eef4f7'}),needle);
    info.append(caption,distance);
    top.append(arrow,info);
    const content=node('div','walk-body');
    const endpoints=node('div','walk-ends'),map=node('div','walk-map');
    const note=node('p','walk-fine'),fix=node('p','walk-fine'),announce=node('p','walk-fine');
    announce.setAttribute('role','status');
    const button=node('button','walk-gps');button.type='button';
    const credits=node('a','walk-credit','© OpenStreetMap contributors · ODbL');
    credits.href='https://www.openstreetmap.org/copyright';credits.rel='noopener noreferrer';credits.target='_blank';
    const fine=node('p','walk-fine',label('가상 가게까지의 예시 경로예요. 시속 4km로 계산하며 신호 대기와 공사는 반영하지 않아요. 실제 길 안내로 쓰지 마세요.',
      'Fictional destination. Estimate at 4 km/h, excluding crossings and closures. Do not use for navigation.'));
    sheet.append(top,content);
    content.append(endpoints,map,note,fix,button,announce,fine,credits);
    let current,canDraw=false;
    function render(){
      if(!sheet.open||!canDraw||map.firstChild)return;
      draw(map,A.walk.local(),current);
    }
    function update(pt,name,device,err=0){
      map.replaceChildren();
      const p=current=A.walk.local().route(pt,target);
      const gap=Math.ceil(A.geo.distance(pt,target));
      const uncertain=device&&err>0&&gap<=err;
      const at=!!p&&p.meters===0;
      const usable=!!p&&p.meters!==null&&!uncertain&&!at;
      const direction=(A.language?.english?['N','NE','E','SE','S','SW','W','NW']:['북','북동','동','남동','남','남서','서','북서'])[p?.sector];
      const bearing=!uncertain&&!at&&direction;
      needle.setAttribute('transform','rotate('+(p?.angle||0)+' 18 18)');
      arrow.style.visibility=bearing?'visible':'hidden';
      caption.textContent=usable?label('도보 약 '+p.minutes+'분 · '+p.meters+'m','Walk ~'+p.minutes+' min · '+p.meters+' m'):
        uncertain?label('위치 오차 범위 안','Within GPS accuracy'):at?label('출발점과 같아요','Same location'):label('도보 경로를 찾지 못했어요','No connected route');
      distance.textContent=name+(bearing?label(' 출발 · '+direction+'쪽 · 경로 보기',' · '+direction+' · Route'):label(' 기준 · 위치 확인',' · Location'));
      endpoints.replaceChildren(node('span','walk-start',label('출발 ','From ')+name),node('span','walk-end',label('도착 ','To ')+to));
      canDraw=usable;map.hidden=!usable;
      note.textContent=(uncertain?'':label('직선 '+gap+'m','Direct '+gap+' m'))+
        (bearing?label(' · 북쪽 기준 '+direction+'쪽 '+(Math.round(p.angle)%360)+'°',' · '+(Math.round(p.angle)%360)+'° from north'):'')+
        (device&&err?(uncertain?'':' · ')+label('위치 오차 약 '+err+'m','GPS ±'+err+' m'):'');
      fix.hidden=!usable;
      fix.textContent=label('노란 선은 보행로, 점선은 길과 지점을 잇는 추정 구간이에요.','Solid line for mapped paths, dots for estimated links to the path.');
      button.textContent=device?label('내 위치 다시 확인','Refresh my location'):label('내 위치에서 보기','Route from my location');
      render();
    }
    sheet.addEventListener('toggle',render);
    button.onclick=()=>{
      if(button.disabled)return;
      const active=()=>sheet.isConnected&&(!sheet.closest('dialog')||sheet.closest('dialog').open);
      function fail(why){
        button.disabled=false;if(!active())return;
        const name=gps?fallbackName:from;
        update(gps?fallback:origin,name,false);
        announce.textContent=why+label(' '+name+' 기준으로 보여 드려요.',' Showing from '+name+'.');
      }
      const denied=()=>fail(label('위치 권한이 꺼져 있어요.','Location permission denied.'));
      const unavailable=()=>fail(label('위치를 확인할 수 없어요.','Location unavailable.'));
      if(!window.isSecureContext||!navigator.geolocation){unavailable();return;}
      button.disabled=true;announce.textContent=label('내 위치를 찾고 있어요.','Finding your location…');
      try{
        navigator.geolocation.getCurrentPosition(({coords})=>{
          button.disabled=false;if(!active())return;
          const pt=[coords.latitude,coords.longitude];
          if(!pt.every(Number.isFinite))return unavailable();
          if(!A.district.contains(pt))return fail(label('성수동 밖이에요.','Outside Seongsu.'));
          update(pt,label('내 위치','My location'),true,Number.isFinite(coords.accuracy)?Math.max(0,Math.ceil(coords.accuracy)):0);
          announce.textContent=label('내 위치에서 다시 계산했어요. ','Updated. ')+caption.textContent;
        },e=>e.code===1?denied():unavailable(),{enableHighAccuracy:true,timeout:7000,maximumAge:0});
      }catch{unavailable();}
    };
    update(origin,from,gps,accuracy);
    return sheet;
  }
  A.walkView={panel};
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/finder.js */
// 역·반경·지도 중심은 개인의 탐색 조건이다. 신청은 역 이름과 가게 ID의 조합으로 식별한다.
(function(A){
  'use strict';
  const EN=()=>!!A.language?.english;
  const word=(ko,en)=>EN()?en:ko;
  const area=name=>EN()?A.language.station(name):name;
  const category=t=>EN()?A.language.categories[t]:G.sections[t];
  const shopLabel=(s,zone)=>EN()?A.language.shop(s,zone):G.shopName(s,zone);
  const guests=n=>n+(n===1?' guest':' guests');
  const shops=n=>n+(n===1?' shop':' shops');
  const G=A.geo, L=()=>A.alley, db=G.create(A.stations,A.places), seed=L().create();
  const $=(tag,cls='',txt='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=txt;return el;};
  const push=(parent,...children)=>{parent.append(...children);return parent;};
  const btn=(cls,txt,run)=>{const b=$('button',cls,txt);b.type='button';b.onclick=run;return b;};
  const pict={
    cafe:'<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM17 9h1.5a3 3 0 0 1 0 6h-1.6M7 3l.5 1.8M11 3l.5 1.8M15 3l.5 1.8"/>',
    dessert:'<path d="M3 19h18V9L12 5 3 12zm0-7h18M3 15q2 2 4 0t4 0 4 0 4 0l2 .6"/><circle cx="12" cy="4.5" r="1.7"/>',
    goods:'<path d="M5 7h14l2 14H3ZM9 10V6a3 3 0 1 1 6 0v4"/>',
    food:'<path d="M4 3v6a3 3 0 1 0 6 0V3M7 3v18M19 21V3q-5 1-5 10h5"/>',
    chart:'<path d="M4 19V9m6 10V4m6 15v-6m5 6V7"/>',
    search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
    close:'<path d="M6 6l12 12M18 6 6 18"/>',
    pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
    train:'<rect x="5" y="3" width="14" height="15" rx="4"/><path d="M5 11h14M12 3v8M8 15h1m6 0h1m-7 3-3 3m9-3 3 3"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    up:'<path d="m6 15 6-6 6 6"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    moon:'<path d="M20.5 14.4A9 9 0 0 1 9.6 3.5a9 9 0 1 0 10.9 10.9Z"/>',
    check:'<path d="m5 12 5 5L20 7"/>'
  };
  const symbol=(name,size=22)=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+(pict[name]||pict.pin)+'</svg>';
  const icon=(name,size)=>{const i=$('span','symbol');i.innerHTML=symbol(name,size);return i;};
  const imageBtn=(cls,title,sign,run)=>{const b=btn(cls,'',run);b.setAttribute('aria-label',title);b.title=title;return push(b,icon(sign));};
  const coords=r=>[r[1],r[2]];
  // 성수의 네 업종을 지도에서는 한 색 기호로, 목록에서는 같은 물건의 채색 그림으로 보여 준다.
  // 외부 사진이나 상표를 사용하지 않는다. 화면을 읽을 때는 바로 옆 업종명만 읽는다.
  const emblems={
    cafe:'<ellipse cx="24" cy="38" rx="19" ry="4.5" fill="#d6e1e2" stroke="none"/>'+
      '<path d="M32 18h6c7 0 6 11-3 11h-3" fill="none" stroke-width="3.5"/>'+
      '<path d="M8 16h28v6c0 9-5 15-14 15S8 31 8 22Z" fill="#ffcc62"/>'+
      '<ellipse cx="22" cy="16" rx="14" ry="5" fill="#fffaf0"/><ellipse cx="22" cy="16.6" rx="10.4" ry="3.1" fill="#80451f" stroke="none"/>'+
      '<path d="M14 25q1 4 4 5" stroke="#fff4cc" stroke-width="3"/>',
    goods:'<ellipse cx="24" cy="40" rx="18" ry="3" fill="#d6e1e2" stroke="none"/>'+
      '<path d="M11 15h26l4 23-9 3H6Z" fill="#549b8c"/><path d="M11 15h23l-2 26H6Z" fill="#91ceba"/>'+
      '<path d="M16 18v-7a6.2 6.2 0 0 1 12.4 0v7" fill="none" stroke-width="2.6"/>'+
      '<path d="M20.5 23l2.3 4.2 4.4.9-3.1 3.3.45 4.2-4.05-2.1-4.1 2.1.5-4.2-3.2-3.3 4.5-.9Z" fill="#fff8db" stroke="none"/>',
    dessert:'<ellipse cx="24" cy="39" rx="20" ry="3.7" fill="#d6e1e2" stroke="none"/>'+
      '<path d="M6 20 30 9l11 11v17l-35 1Z" fill="#fff2df"/><path d="M7 28h33v4H7Z" fill="#eb946e" stroke="none"/>'+
      '<path d="M6 20 30 9l11 11v4q-3 2-6 0-3-2-6 0t-6 0q-3-2-6 0t-6 0q-2-2-5 0Z" fill="#ffb29a"/>'+
      '<path d="M6 20h35M23 10q0-7 6-8" fill="none"/><circle cx="23" cy="12" r="5" fill="#ce482f"/><path d="M22 10l-1 1" stroke="#fff5ec"/>',
    food:'<ellipse cx="24" cy="39" rx="17" ry="3.9" fill="#d6e1e2" stroke="none"/>'+
      '<path d="M14 35h20l-2 5H16Z" fill="#9db9dc"/><path d="M5 20h38q-3 17-19 17T5 20Z" fill="#c6dcf4"/>'+
      '<path d="M9 27h30" stroke="#688bbb" stroke-width="3"/><path d="M12 19Q9 8 21 11t11 6l7-14m-4 15L44 5" fill="none"/>'+
      '<ellipse cx="24" cy="20" rx="19" ry="4.8" fill="#ffca66"/><ellipse cx="21" cy="19" rx="6" ry="4" fill="#fff8dc" stroke="none"/><circle cx="21" cy="19" r="2.3" fill="#df893a" stroke="none"/>'
  };
  // A single discovery example, drawn from the same static menu as the list.
  // The flag never enters sorting, customer counts, shared messages or settlement.
  const featured=it=>it.key==='성수역/F'&&it.shop.trade==='food';
  const adLabel=()=>word('예시 광고','Sample ad');
  const grill=
    '<ellipse cx="24" cy="43" rx="18" ry="3" fill="#dce2e4" stroke="none"/>'+
    '<path d="m15 35-3 7m21-7 3 7" stroke-width="3.5"/>'+
    '<path d="M5 24c0 12 7 16 19 16s19-4 19-16Z" fill="#384c61"/>'+
    '<path d="M9 31q11 6 30 0-4 8-15 8T9 31" fill="#24384a" stroke="none"/>'+
    '<ellipse cx="24" cy="24" rx="20" ry="8" fill="#222f40"/>'+
    '<g fill="#ff6137" stroke="none"><path d="m6 24 6-2 3 4-5 1Zm11 4 2-5 6-1 2 6-5 2Zm11-1 3-5 8 2-3 4-6 1Z"/></g>'+
    '<g class="ember ember-back" fill="#f56330" stroke="#9f371e" stroke-width="1.2">'+
    '<path d="M14 20C8 13 17 12 15 6c7 3 2 6 7 7C27 9 22 7 29 2c-1 7 10 9 5 18Z"/>'+
    '<path d="M17 19c4-5 5 0 10-9 0 5 6 6 3 10Z" fill="#ffd462" stroke="none"/></g>'+
    '<g stroke="#dbe4e7" stroke-width="1.3"><path d="m7 21 27 8M13 18l27 8M5 24l20 6M42 23l-19-5M9 27l25-8M15 29l24-8M7 24l18-6M25 30l17-6"/></g>'+
    '<path d="M5 25c1 7 36 9 38-1" stroke="#bcc6ca" stroke-width="2"/>'+
    '<g stroke="#522923" stroke-width="1.5"><path d="m9 18 10-4c4-1 10 2 8 6l-9 5c-4 1-12-4-9-7Z" fill="#c7613b"/>'+
    '<path d="m24 22 7-5c3-2 11 1 10 5l-8 5c-3 2-11-2-9-5Z" fill="#eb8957"/>'+
    '<path d="m14 18 6 3m-2-5 6 3m6 2 6 2m-2-4 5 2"/>'+
    '<path d="M11 20q4 4 7 3m8 0 5 2" stroke="#ffca89"/></g>'+
    '<g class="ember ember-front" stroke="none"><path d="M15 36C10 33 9 29 13 25c0 5 5 2 5-5 9 7 3 9 8 7 1 6-3 10-11 9Z" fill="#f3582c"/>'+
    '<path d="M16 35q-3-2-1-5 2 3 4-4 6 10-3 9Z" fill="#ffd256"/></g>'+
    '<path d="M30 36h3m3-1h1" stroke="#fbbc5c" stroke-width="1.6"/>'+
    '<path class="grill-spark" d="m37 12 1-2m-28 2-1-2" stroke="#ee7631" stroke-width="2"/>';
  const sparkle='<path class="cake-spark" fill="#f9bd3d" stroke="#9d5915" stroke-width=".8" d="m38 3 1.7 4.2L44 9l-4.3 1.6L38 15l-1.7-4.4L32 9l4.3-1.8Z"/>';
  const bow='<g class="gift-ribbon" fill="#ffb254" stroke-width="1.5"><path d="M33 14q-11-8-10-2t10 2q8-11 9-5t-9 5Z"/><path d="m33 14-4 6m4-6 6 4"/><circle cx="33" cy="14" r="2.3" fill="#fa8852"/></g>';
  const steam='<path class="coffee-steam" d="M19 9c-3-3 3-4 0-7m7 7c-2-2 2-4 0-6" stroke-width="1.6" stroke="#6a5144"/>';
  const aromas='<path class="soup-steam" d="M15 8q-2-2 0-4m7 3q-2-2 0-5" stroke="#688bbb" stroke-width="1.6"/>';
  const iconArt=(glyph,size=46)=>'<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="#1b3041" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="'+size+'" height="'+size+'" focusable="false">'+glyph+'</svg>';
  // Brief animation when an illustration first enters the visible part of the list.
  const artObserver=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting||!e.target.isConnected){
      if(e.isIntersecting)e.target.classList.add('in-view');
      artObserver.unobserve(e.target);
    }
  },{threshold:.18});
  const shade=it=>{
    const kind=featured(it)?'grill':it.shop.trade;
    const glyph=kind==='grill'?grill:(emblems[kind]||emblems.goods)+({cafe:steam,dessert:sparkle,goods:bow,food:aromas}[kind]||'');
    const art=$('span','place-art '+kind);
    art.setAttribute('aria-hidden','true');
    art.innerHTML=iconArt(glyph,kind==='grill'?58:46);
    if(artObserver)artObserver.observe(art);else art.classList.add('in-view');
    return art;
  };
  const mapArt=it=>featured(it)&&!it.mine&&!it.expected&&!it.variant&&!it.plus?
    {svg:iconArt(grill,32),label:adLabel()}:null;
  const pretty=n=>n>0&&n<1?word('1m 미만','Under 1m'):fmt(Math.ceil(n));
  const presenting=new URLSearchParams(location.search).get('present')==='1';
  const pref='night:seongsu:unified:distance:1'+(presenting?':stage':'');
  let anchor=db.table.get('성수역'),center=coords(anchor),radius=500,cat='all',selected='',stamp=1,shifted=false;
  let step=50,unit='m',device=false,accuracy=0,pending=0,located=false,positionNote,positionTimer,launch,minus,plus;
  try{
    const s=JSON.parse(sessionStorage.getItem(pref)||'null');
    if(!presenting&&s&&G.meters(s.radius,'m',2000)&&G.meters(s.step,'m',1000)){
      radius=G.meters(s.radius,'m',2000);step=G.meters(s.step,'m',1000);unit=s.unit==='km'?'km':'m';
    }
  }catch{}
  const fmt=(meters,u=unit)=>(u==='km'?meters/1000:meters)+u;
  const inside=pt=>A.district.contains(pt);
  function say(text,time=3600){
    clearTimeout(positionTimer);
    positionNote.textContent=text;positionNote.hidden=!text;
    if(text&&time)positionTimer=setTimeout(()=>{positionNote.hidden=true;},time);
  }
  function stopLocate(){
    pending++;
    say('');
  }
  // 브라우저가 이미 허용했을 때만 자동으로 요청한다. 첫 방문에는 누르기 전까지 성수역에서 본다.
  async function startAtDevice(){
    if(!window.isSecureContext||!navigator.geolocation||!navigator.permissions?.query)return;
    try{
      const permission=await navigator.permissions.query({name:'geolocation'});
      if(permission.state==='granted'&&!pending&&mode==='browse'&&!locked()&&state.phase==='intro')here(false);
    }catch{ /* 권한 조회를 지원하지 않으면 내 위치 버튼으로 시작 */ }
  }
  function here(manual=true){
    const token=++pending;
    const valid=()=>token===pending&&mode==='browse'&&(!locked()||manual);
    const fallback=message=>{
      if(!valid())return;
      if(device)station(db.table.get(locked()?view.zone:'성수역'));
      say(message+' · '+word((shifted?'지도 중심':anchor[0])+' 기준',shifted?'Using map center':'Using '+area(anchor[0])));
    };
    if(manual){const scroll=root.querySelector('.panel-scroll');if(scroll)scroll.scrollTop=0;}
    if(!window.isSecureContext||!navigator.geolocation){
      fallback(word('위치를 쓸 수 없어요','Location unavailable'));return;
    }
    say(word('현재 위치를 찾고 있어요','Finding you…'),0);
    try{
      navigator.geolocation.getCurrentPosition(({coords:c})=>{
        if(!valid())return;
        const pt=[c.latitude,c.longitude];
        if(!inside(pt)){fallback(word('성수동 밖이에요','Outside Seongsu'));return;}
        dinnerVia=null;anchor=db.nearest(pt);center=pt;device=true;shifted=true;stamp++;
        accuracy=Number.isFinite(c.accuracy)&&c.accuracy>0?Math.ceil(c.accuracy):0;
        say('');closeSearch();changed();
        if(manual)A.ui.announce(EN()?'Using your location.'+(accuracy?' Accuracy about '+fmt(accuracy)+'.':''):'내 위치를 기준으로 가게를 찾았어요.'+(accuracy?' 위치 오차는 약 '+fmt(accuracy)+'예요.':''));
      },e=>fallback(e.code===1?word('위치 권한이 꺼져 있어요','Location access is off'):word('위치를 찾지 못했어요','Location unavailable')),
      {enableHighAccuracy:true,timeout:7000,maximumAge:manual?0:15000});
    }catch{fallback(word('위치를 찾지 못했어요','Location unavailable'));}
  }
  function updateRadius(){
    const long=fmt(step).length>=4||fmt(radius).length>=6;
    launch.toggleAttribute('data-long',long);
    const unit=word(fmt(step)+(long?'씩':'씩 설정'),'±'+fmt(step));
    launch.replaceChildren($('strong','',fmt(radius)),' ',$('small','',unit));
    launch.setAttribute('aria-label',EN()?fmt(radius)+' '+unit+' · Radius settings':'반경 '+fmt(radius)+' · '+unit+(long?' · 설정 열기':''));
    for(const [b,dir,t] of [[minus,-1,'줄이기'],[plus,1,'늘리기']]){
      b.disabled=G.stepRadius(radius,step,dir)===radius;
      b.setAttribute('aria-label',EN()?(dir===1?'Increase':'Decrease')+' radius by '+fmt(step):'반경 '+fmt(step)+' '+t);
    }
  }
  function settings(){
    const form=$('form','distance-form');form.noValidate=true;
    let u=unit;
    const field=(title,n,cls)=>{
      const input=$('input',cls);input.type='number';input.inputMode='decimal';
      input.value=u==='km'?n/1000:n;
      const suffix=$('span','suffix',u);
      const label=push($('label','distance-value'),$('strong','',title),push($('span','distance-box'),input,suffix));
      return {label,input,suffix};
    };
    const r=field(word('검색 반경','Search radius'),radius,'radius-field'),s=field(word('한 번에 조절할 거리','Step size'),step,'step-field');
    const units=$('div','unit-pick'),quick=$('div','distance-quick'),steps=$('div','distance-quick');
    const error=$('p','distance-error');error.setAttribute('role','alert');
    const mark=()=>{
      for(const b of units.children)b.setAttribute('aria-pressed',String(b.textContent===u));
      for(const [group,entry] of [[quick,r],[steps,s]])for(const b of group.children){
        b.textContent=fmt(+b.dataset.value,u);
        b.setAttribute('aria-pressed',String(+b.dataset.value===G.meters(entry.input.value,u,2000)));
      }
      for(const v of [r,s]){
        v.suffix.textContent=u;
        v.input.min=u==='km'?0.001:1;
        v.input.step=v.input.min;
        v.input.max=(v===r?2000:1000)/(u==='km'?1000:1);
      }
      const rn=G.meters(r.input.value,u,2000);
      if(rn){
        const n=previewLocations(rn).length;
        apply.dataset.count=String(n);
        apply.textContent=n?
          word((cat==='all'?'가게':category(cat))+' '+n+'곳 보기','Show '+shops(n)):
          word('가게 0곳 · 이 범위로 보기','0 shops · Use this area');
      }else{
        delete apply.dataset.count;
        apply.textContent=word('이 범위로 보기','Show shops');
      }
      error.textContent='';
    };
    for(const name of ['m','km'])units.append(btn('unit-option',name,()=>{
      if(name===u)return;
      for(const f of [r,s])if(f.input.value!=='')f.input.value=Number((f.input.value*(name==='km'?.001:1000)).toFixed(8));
      u=name;mark();
    }));
    for(const [group,entry,choices] of [[quick,r,[300,500,1000]],[steps,s,[10,50,100]]]){
      entry.input.oninput=mark;
      for(const n of choices){
        const b=btn('distance-chip','',()=>{entry.input.value=u==='km'?n/1000:n;mark();});
        b.dataset.value=n;if(entry===r)b.dataset.r=n;
        group.append(b);
      }
    }
    const apply=$('button','modal-cta radius-apply',word('이 범위로 보기','Show shops'));apply.type='submit';apply.setAttribute('aria-live','polite');apply.setAttribute('aria-atomic','true');
    form.onsubmit=e=>{
      e.preventDefault();
      const rn=G.meters(r.input.value,u,2000),sn=G.meters(s.input.value,u,1000);
      if(!rn||!sn){
        error.textContent=EN()?(!rn?'Enter a radius of 1–2,000m in whole meters.':'Enter a step of 1–1,000m in whole meters.'):(!rn?'반경은 1~2,000m':'조절 거리는 1~1,000m')+' 안에서 1m 단위로 입력해 주세요.';
        (!rn?r:s).input.focus();return;
      }
      unit=u;step=sn;dialog.close();radiusTo(rn);
    };
    push(form,push($('div','unit-row'),$('strong','',word('표시 단위','Units')),units),r.label,quick,s.label,steps,
      $('p','distance-note',word('성수동 안에서만 찾아요. 반경은 최대 2km, 조절 거리는 최대 1km예요.','Seongsu only. Set a radius up to 2km and a step up to 1km.')),error,apply);
    mark();show(word('반경 설정','Search area'),form);
  }
  let root,stage,act,state,view,mode,ctrl,bar,search,suggest,query,erase,filters,scope,notice,dialog,locate,filter,results,items=[],signature='',sheetKey='',focused=-1,options=[],prevKey='',recent=null;
  let comparison=null, forecast=null,guide=null, resultCenter=null, dinnerVia=null;
  function beyond(id,visible=false){
    const p=db.byKey.get(view.zone+'/'+id);
    return !!p&&G.distance(visible&&resultCenter?resultCenter:center,p.pt)>radius;
  }
  function viewChoice(id){
    if(mode!=='result'||locked())return false;
    const choice=db.byKey.get(view.zone+'/'+id);
    resultCenter=choice&&!resultCenter?choice.pt:null;
    selected='';stamp++;refresh();return !!resultCenter;
  }
  const locked=()=>!!(view.owner||view.room.mode!=='solo');
  const active=()=>state.pledges[view.visitor];
  const mineKey=()=>active()?view.zone+'/'+active():'';
  const lockedHere=()=>mode!=='browse'||locked();
  const zoneName=()=>view?.zone||anchor[0];
  // 위치 좌표는 메모리 안에서만 사용한다. 거리 설정만 탭에 보관한다.
  function save(){
    try{sessionStorage.setItem(pref,JSON.stringify({radius,step,unit}));}catch{}
  }
  function changed(reset=true){
    signature='';selected='';save();refresh();
    if(reset)root.querySelector('.panel-scroll').scrollTop=0;
  }
  function station(r,fromKeys=false){
    if(!r)return;
    stopLocate();term='';order='best';dinnerVia=null;device=false;anchor=r;center=coords(r);cat='all';shifted=false;stamp++;
    if(!fromKeys||matchMedia('(pointer:coarse)').matches)query?.blur();
    closeSearch();changed();
    if(fromKeys&&document.activeElement===query)query.select();
  }
  function move(pt,focus=false){
    if(mode!=='browse')return;
    stopLocate();
    if(!inside(pt)){
      stamp++;refresh();say(word('성수동 안에서 선택해 주세요','Pick a spot in Seongsu'));return;
    }
    dinnerVia=null;device=false;center=pt;
    shifted=G.distance(center,coords(anchor))>4;
    if(focus)stamp++;
    changed();
  }
  function radiusTo(r){radius=r;stamp++;changed();}
  function ownerArea(){return shifted?db.nearest(center)[0]:anchor[0];}
  function forZone(fn){
    stopLocate();
    const zone=ownerArea();
    if(!db.byKey.has(zone+'/A')){
      show('아직 체험 가게가 없는 역이에요',$('p','panel-message',zone+' 주변에서 가게가 있는 역을 찾아보세요.'),btn('modal-cta','성수역으로 이동',()=>{dialog.close();station(db.table.get('성수역'));}));return;
    }
    fn(zone);
  }
  function syncSearchLayers(){
    if(!stage||!suggest)return;
    const menu=suggest.hidden?null:suggest.getBoundingClientRect();
    // 검색 메뉴가 덮은 영역은 탭이나 손가락으로 뒤쪽 버튼을 작동시킬 수 없게 한다.
    for(const area of [stage,root.querySelector('.panel-scroll')]){
      if(!area||area.contains(suggest))continue;
      const r=menu&&area.getBoundingClientRect();
      const covered=!!(r&&r.width&&r.height&&r.left<menu.right&&r.right>menu.left&&r.top<menu.bottom&&r.bottom>menu.top);
      if(area.inert!==covered)area.inert=covered;
    }
  }
  const D=A.discovery;
  let term='',order='best',sortBox,explain,eraseTerm,hint;
  const looking=()=>mode==='browse'&&!!term;
  const sampleFor=it=>D.profile({...it,trade:it.shop?.trade||it.trade});
  const ratingText=s=>word('예시 리뷰 '+s.count+'개 · 평점 '+s.rating.toFixed(1),'Sample reviews '+s.count+' · '+s.rating.toFixed(1)+'/5');
  const verified=s=>word('예시 방문 확인 '+Math.round(100*s.verified/s.count)+'%','Sample visit checks '+Math.round(100*s.verified/s.count)+'%');
  function reviewInfo(it){
    const s=sampleFor(it);
    if(!s)return $('p','sample-note',word('이 업종에는 예시 리뷰가 없어요.','No sample reviews in this category.'));
    const block=$('div','review-block');
    return push(block,$('strong','',word(s.ko,s.en)),$('p','',ratingText(s)),
      $('p','',word('방문 확인 예시 '+s.verified+'개 / '+s.count+'개','Sample visit checks '+s.verified+' / '+s.count)+' · '+Math.round(100*s.verified/s.count)+'%'),
      $('p','sample-note',word('가상 가게예요. 평점과 방문 확인 수치는 모두 예시예요.','Fictional shop. Ratings and visit checks are simulated.')));
  }
  function explainRank(){
    const b=$('div','help-body');
    const line=(k,e)=>b.append($('p','',word(k,e)));
    line('예시 광고는 그림만 크게 보여요. 추천 순위와 영업 연장 조건은 바뀌지 않아요.','The sample ad changes only the artwork. Ranking and extension rules are unchanged.');
    line('먼저 반경 안에서 검색어와 맞는 가게를 찾아요.','We first match the search inside your radius.');
    line('가상 가게의 예시 리뷰로 순서를 보여 드려요. 실제 고객 후기는 없어요.','Shops and reviews are fictional. Ratings and visit checks are examples.');
    line('추천순은 보정 평점 50%, 방문 확인 비율 30%, 리뷰 수 20%를 더해요. 점수가 같으면 가까운 곳부터 보여 드려요.','Recommended uses 50% adjusted rating, 30% share with a visit check and 20% review volume. Closer shops win ties.');
    line('리뷰가 적을 때는 평점이 크게 흔들려요. 4점짜리 20개를 더한 평균을 쓰고, 리뷰 수는 200개까지만 반영해요.','To limit small-sample bias, we average in twenty 4-star ratings. Volume uses a log scale capped at 200.');
    line('리뷰 점수는 연장 영업 결정에 영향을 주지 않아요.','Reviews never count toward extended hours.');
    show(word('추천 기준','How ranking works'),b);
  }
  function searchButtons(){
    sortBox=$('select','rank-order');
    sortBox.addEventListener('change',()=>{order=sortBox.value;changed(false);});
    explain=btn('rank-explain','',explainRank);
    eraseTerm=btn('rank-clear','',()=>clearTerm(true));
    return push($('div','rank-tools'),explain,eraseTerm);
  }
  function renderSort(el){
    const showRank=looking();
    el.querySelector('.rank-tools').hidden=!showRank;
    sortBox.hidden=!showRank;
    el.querySelector('.place-sort').hidden=showRank;
    if(!showRank)return;
    sortBox.setAttribute('aria-label',word('검색 결과 정렬','Order results'));
    const captions={best:word('추천순','Top picks'),many:word('리뷰 많은 순','Reviews'),rating:word('평점순','Rating'),near:word('가까운 순','Distance')};
    if(sortBox.dataset.language!==String(EN())){
      sortBox.replaceChildren(...Object.entries(captions).map(([k,v])=>new Option(v,k)));
      sortBox.dataset.language=String(EN());
    }
    sortBox.value=order;
    explain.textContent=word('예시 리뷰 · 추천 기준','Sample reviews · Ranking');
    eraseTerm.textContent=word('검색 해제','Clear');
  }
  function clearTerm(focus=false){
    term='';order='best';cat='all';closeSearch();changed();
    if(focus)(results?.rows.querySelector('.place-info')||filter)?.focus({preventScroll:true});
  }
  function searchRows(where,text,trade='all',scope=locked()?view.zone:undefined,limit=radius){
    const points=db.near(where,limit,scope);
    if(!text&&trade==='all')return points;
    return points.map(p=>{
      const actual=L().shopOf(p.zone===view.zone?state:seed,p.id).trade;
      return p.trade===actual?p:{...p,trade:actual};
    }).filter(p=>(trade==='all'||p.trade===trade)&&(!text||D.match(p,text)));
  }
  function menuEntry(input){
    const parsed=D.parse(input);
    const loc=parsed.station?db.table.get(parsed.station):null;
    const found=searchRows(loc?coords(loc):center,parsed.term);
    return {...parsed,loc,found:D.rank(found),kind:'term'};
  }
  function accept(opt,keyboard=false){
    if(!opt)return;
    if(Array.isArray(opt)){station(opt,keyboard);return;}
    const {loc,term:q,point}=opt;
    if(!q)return;
    stopLocate();
    if(loc){device=false;dinnerVia=null;shifted=false;anchor=loc;center=coords(anchor);stamp++;}
    term=q;cat='all';order='best';
    if(!keyboard||matchMedia('(pointer:coarse)').matches)query.blur();
    closeSearch();changed();
    if(!locked())D.activity.search(items.length);
    if(keyboard&&document.activeElement===query)query.select();
    if(point&&items.some(p=>p.key===point.key))detail(point.key);
    else A.ui.announce(word('검색 결과 '+items.length+'곳',shops(items.length)+' found'));
  }
  function submit(keyboard){
    const raw=query.value.trim();
    if(focused>=0){accept(options[focused],keyboard);return;}
    if(!raw){if(term)clearTerm();return;}
    const r=db.search(raw)[0];
    if(r){station(r,keyboard);return;}
    const first=options[0];
    if(first&&!Array.isArray(first)&&first.kind==='term'&&!first.shortcut)accept(first,keyboard);
    else if(!isStationQuery(raw))accept(menuEntry(raw),keyboard);
  }
  // 알려진 외부 역과 '역'으로 끝나는 잘못된 검색은 성수 역 선택을 유지한다.
  const isStationQuery=t=>/(?:역|station|stn)$/i.test(t)||/^(홍대입구|도봉|강남|홍대|건대입구|강변|신촌|신사|왕십리|잠실|을지로|합정|사당|신림|명동|강북|시청|인천|부산|대구|대전|광주)$/.test(t);
  function closeSearch(){
    if(!query)return;
    suggest.hidden=true;query.setAttribute('aria-expanded','false');query.removeAttribute('aria-activedescendant');
    query.value=device?word('내 위치 · '+anchor[0]+' 근처','My location'):shifted?word('지도 중심 · '+db.nearest(center)[0]+' 근처','Map center'):area(anchor[0]);
    if(dinnerVia)query.value=dinnerLabel(dinnerVia);
    if(looking())query.value=term;
    erase.hidden=!looking();
    hint.hidden=!!(looking()||device||shifted||dinnerVia||EN()||anchor[0]!=='성수역');
    focused=-1;search.classList.remove('typing');query.removeAttribute('aria-describedby');syncSearchLayers();
  }
  function startSearch(all=false){
    search.classList.add('typing');suggest.hidden=false;query.setAttribute('aria-expanded','true');erase.hidden=false;hint.hidden=true;focused=-1;
    query.removeAttribute('aria-activedescendant');query.removeAttribute('aria-describedby');
    const input=all?'':query.value.trim(),out=[];
    options=db.search(input);
    const note=(msg,cls)=>{
      const p=$('p',cls,msg);
      p.id='station-notice';p.setAttribute('role','presentation');out.push(p);
      query.setAttribute('aria-describedby',p.id);
    };
    if(!input){
      const picks=EN()?['Cafe','Snacks','Dessert','Quiet','Study','Gifts']:['카페','분식','디저트','조용한 대화','혼자 작업','선물'];
      options=options.concat(picks.map(q=>({...menuEntry(q),shortcut:true})));
    }else if(!options.length){
      if(isStationQuery(input)){
        note(word('성수동에서는 아래 세 역을 선택할 수 있어요.','In Seongsu, choose one of these three stations.'),'no-station');
        options=db.search('');
      }else{
        const opt=menuEntry(input);
        options=[opt,...opt.found.slice(0,3).map(point=>({...opt,point}))];
      }
    }
    let chips=null;
    options.slice(0,40).forEach((r,i)=>{
      const b=btn('station-option','',()=>accept(r));
      b.id='station-'+i;b.setAttribute('role','option');b.setAttribute('aria-selected','false');b.tabIndex=-1;
      b.onpointerdown=e=>{if(e.pointerType==='mouse')e.preventDefault();};
      if(Array.isArray(r)){
        const line=r[3]==='2호선'?'Line 2':'Suin–Bundang';
        push(b,icon('train',20),$('strong','',area(r[0])),$('span','roman-name',word(G.roman[r[0]],r[0])),$('span','metro-line',word(r[3],line)));
      }else if(r.shortcut){
        if(!chips){chips=$('div','search-examples');chips.setAttribute('role','presentation');out.push(chips);}
        b.className='query-example';b.textContent=r.term;chips.append(b);return;
      }else{
        b.className='search-hit';
        const z=r.station?area(r.station):device?word('내 위치','Me'):shifted?word('지도 중심','Map center'):area(anchor[0]);
        const k=r.found.length,body=$('span','hit-body');
        if(r.point){
          const p=r.point,s=sampleFor(p);
          const line=s?ratingText(s)+' · '+verified(s):category(p.trade);
          push(body,$('strong','',shopLabel(p,p.zone)),$('span','hit-line',line));
          push(b,icon(p.trade,20),body,$('span','hit-side',pretty(p.dist)));
        }else{
          const caption=word(z+' · 반경 '+fmt(radius)+(k?' 안에서 찾았어요':' 안에 없어요'),z+' · '+fmt(radius)+(k?' radius':' · No results'));
          push(body,$('strong','',r.term),$('span','hit-line',caption));
          push(b,icon('search',20),body,$('span','hit-side',word(k?k+'곳 보기':'다시 찾기',k?'View '+k:'Options')));
          b.classList.add('show-search');
        }
      }
      out.push(b);
    });
    suggest.replaceChildren(...out);suggest.scrollTop=0;syncSearchLayers();
  }
  function controls(){
    const wrap=$('section','area-search');wrap.setAttribute('aria-label','지역과 반경 선택');
    search=$('div','station-picker');
    query=$('input','station-input');query.type='search';query.placeholder='역·가게·메뉴 검색';query.autocomplete='off';
    hint=$('span','field-hint','메뉴 검색');hint.setAttribute('aria-hidden','true');hint.addEventListener('click',()=>query.focus());
    query.maxLength=64;query.spellcheck=false;query.setAttribute('autocapitalize','none');
    query.setAttribute('role','combobox');query.setAttribute('aria-label','역·가게·메뉴 검색');query.setAttribute('aria-autocomplete','list');
    query.setAttribute('aria-controls','metro-list');query.setAttribute('enterkeyhint','search');
    suggest=$('div','station-menu');suggest.id='metro-list';suggest.setAttribute('role','listbox');suggest.setAttribute('aria-label','역과 가게 검색 결과');
    erase=imageBtn('clear-query','검색어 지우기','close',()=>{
      if(suggest.hidden&&term){clearTerm(true);return;}
      if(term){term='';order='best';cat='all';changed();}
      query.focus();query.value='';startSearch(true);
    });
    erase.onmousedown=e=>e.preventDefault();
    const open=()=>{if(suggest.hidden){stopLocate();query.select();startSearch(!term);}};
    query.onfocus=open;query.onclick=open;query.oninput=()=>startSearch(false);
    query.onkeydown=e=>{
      if(e.isComposing||e.keyCode===229)return;
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeSearch();query.select();return;}
      if(e.key==='Tab'){closeSearch();return;}
      if(e.key==='Enter'){
        e.preventDefault();
        submit(true);
        return;
      }
      if(!['ArrowDown','ArrowUp'].includes(e.key))return;
      e.preventDefault();
      if(suggest.hidden)startSearch(true);
      const n=Math.min(40,options.length);if(!n)return;
      focused=(focused+(e.key==='ArrowDown'?1:focused<0?n-1:-1)+n)%n;
      const results=suggest.querySelectorAll('[role=option]');
      results.forEach((el,i)=>el.setAttribute('aria-selected',String(i===focused)));
      results[focused].scrollIntoView({block:'nearest'});query.setAttribute('aria-activedescendant','station-'+focused);
    };
    query.addEventListener('blur',()=>setTimeout(()=>{if(!search.contains(document.activeElement)&&!suggest.matches(':hover'))closeSearch();},180));
    document.addEventListener('pointerdown',e=>{if(!search.contains(e.target)&&!suggest.hidden)closeSearch();},true);
    const mag=imageBtn('search-run','역·가게·메뉴 찾기','search',()=>{
      if(!suggest.hidden)submit(false);else {query.focus();open();}
    });
    mag.onmousedown=e=>e.preventDefault();
    push(search,mag,query,hint,erase,suggest);closeSearch();
    window.addEventListener('resize',()=>{if(!suggest.hidden)syncSearchLayers();});
    filters=$('div','radios-map');filters.setAttribute('role','group');filters.setAttribute('aria-label','검색 반경');
    minus=btn('radius-down','−',()=>radiusTo(G.stepRadius(radius,step,-1)));
    plus=btn('radius-up','+',()=>radiusTo(G.stepRadius(radius,step,1)));
    launch=btn('radius-open','',settings);
    push(filters,minus,launch,plus);
    updateRadius();
    filter=$('select','type-filter');filter.setAttribute('aria-label','가게 종류');
    for(const [key,t] of Object.entries({all:'전체 업종',...G.sections}))filter.add(new Option(t,key));
    const narrow=matchMedia('(max-width:359px)');
    const shortLabel=()=>{filter.options[0].text=word(narrow.matches?'전체':'전체 업종','All');};
    shortLabel();narrow.addEventListener?.('change',shortLabel);
    filter.onchange=()=>{cat=filter.value;changed();};
    const row=push($('div','filter-row'),filters);
    push(wrap,search,row);return wrap;
  }
  function show(title,...nodes){
    stopLocate();
    const x=imageBtn('popup-x',word('닫기','Close'),'close',()=>dialog.close());
    const h=$('h2','',title);h.id='map-dialog-title';h.tabIndex=-1;
    dialog.replaceChildren(push($('div','popup-title'),h,x),...nodes);
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;h.focus({preventScroll:true});
  }
  function help(){
    const box=$('div','help-body');
    const locationInfo=$('details','help-more');
    const credits=$('details','help-more');
    const step=(title,content)=>push(box,$('h3','',title),$('p','',content));
    const note=$('p','help-top',word('예약 신청은 ‘늦게까지 열면 가고 싶어요’라는 뜻이에요. 가게는 모두 가상이에요.',
      'Help shops decide whether to stay open late. The map is real. The shops are fictional.'));
    box.append(note);
    if(EN()){
      step('1. Find a shop','Search a station in Seongsu, tap the map or choose Locate. Tap the radius to change the distance and step.');
      step('2. Choose one','Request a visit to one shop. Change or cancel before 8:30 pm. No seat is held and no payment is taken. Tap a shop name for walking estimates and nearby restaurants. Deposits are illustrations. Only a verified no-show would forfeit one.');
      step('Group no-shows','One request per person. In a pilot we would reconfirm at 8:20 pm and cancel unanswered requests at 8:30 pm for free. The demo does not send reminders or collect money.');
      step('3. Check at 8:30 pm','Each shop needs enough guests and neighbors. If at least 5 of the 8 in its station group qualify, they stay open until 11:30 pm. Your radius filters which shops appear. Light around shops indicates late opening.');
      push(locationInfo,$('summary','','Location and live rooms'),
        $('p','','If allowed, location stays on this device. Outside Seongsu, start at Seongsu Station. Straight-line distances round up to the next meter. If the GPS margin covers a shop, the list says so.'),
        $('p','','Shop details show estimated walks to fictional points, with north at the top. Do not use this for navigation. In live rooms, the host counts choices and code checks by invite link. Your location stays on your device. Switch to Korean for owner tools and city data.'));
      push(credits,$('summary','','Map data and licenses'),
        $('p','data-credit','Seoul TAIMS stations (KOGL Type 1, checked Dec 17, 2026). Demo shops use an 80m grid of Seoul food permits. Streets and selected buildings as of Dec 16, 2026. Heights are approximate where tagged.'),
        $('p','data-credit','District outline adapted from SGIS (KOGL Type 1) via vuski/admdongkor, Oct 1, 2026. Four districts merged and simplified. CC BY 4.0.'));
    }else{
      step('1. 가게 찾기','역을 검색하거나 지도를 옮겨요. ‘내 위치’를 눌러도 돼요. 반경 숫자로 거리와 조절 단위를 바꿔요.');
      step('2. 한 곳에 예약 신청하기','저녁 8시 30분 전까지 신청을 바꾸거나 취소할 수 있어요. 좌석은 따로 잡아 두지 않고 돈도 내지 않아요. 예약금은 설명용이에요. 무단 불참이 확인된 때만 미반환하는 안이에요. 가게 이름을 누르면 도보 경로와 근처 식당을 볼 수 있어요.');
      step('단체 노쇼 예방안','일행도 한 명씩 신청해요. 시범 운영 때는 저녁 8시 20분에 다시 묻고, 8시 30분까지 답이 없으면 무료 취소로 처리할 계획이에요. 체험판은 자동으로 묻거나 돈을 받지 않아요.');
      step('3. 저녁 8시 30분에 영업 결과 보기','같은 역의 8곳 중 손님과 이웃이 충분한 가게가 5곳 이상이면 밤 11시 30분까지 열어요. 검색 반경을 바꿔도 함께 확인할 가게는 같아요. 밤 지도에는 가게 주변에 불이 켜져요. 도보 거리는 북쪽이 위인 지도에서 확인해요.');
      push(locationInfo,$('summary','','내 위치와 거리는 어떻게 정하나요?'),
        $('p','','처음에는 성수역에서 시작해요. 위치를 이미 허용한 기기는 내 위치를 써요. 성수동 밖에서는 성수역을 보여 줘요. 기기 위치를 저장하거나 다른 사람에게 보내지 않아요.'),
        $('p','','가까운 가게부터 보여 줘요. 직선거리는 1m 단위로 올려서 표시해요. 기기가 알려 준 오차보다 가까우면 ‘오차 범위 안’으로 보여요.'),
        $('p','','역과 도로는 실제 위치예요. 가게 이름과 위치는 예시예요. 실제 방문에 쓰지 마세요. 현장 QR에서는 진행자가 초대 경로별 신청과 도착 번호 확인을 세요. 기기 위치는 보내지 않아요.'));
      credits.append($('summary','','지도 자료와 출처'));
    if(state.phase==='intro')box.append(btn('link-line','성수동 인구·결제 기록 보기',()=>{dialog.close();act.nights();}));
    box.append(btn('link-line','서울시 자료와 계산 근거 보기',()=>{dialog.close();act.sources();}));
    const source=$('p','data-credit','역 위치 © 서울특별시 교통정책지원시스템(TAIMS) 지하철역_GEOM (역사마스터) · 공공누리 제1유형 · 역명 및 노선 재구성 (2026.12.17 확인). 성수동 세 역에 일반·휴게음식점 인허가 자료(2026.12.03 수집)를 80m 격자로 모아 가상 가게를 배치했어요. 지도는 2026.12.16 기준이고 일부 건물만 표시해요. 출구와 보행 경로는 제공하지 않아요. 확대 시 높이나 층수 값이 있는 건물의 높낮이를 단순하게 표현해요.');
    credits.append(source,$('p','data-credit','통계청 통계지리정보서비스(SGIS)의 공공누리 제1유형 행정동 경계를 vuski/admdongkor가 가공했어요. 2026.10.01판에서 성수 네 동을 하나로 합친 탐색용 참고선이에요. CC BY 4.0.'));
    }
    const linkNames=['Seoul station coordinates','SGIS','Districts · vuski/admdongkor','CC BY 4.0','Restaurant permits','Cafe permits','© OpenStreetMap contributors · ODbL'];
    let index=0;
    for(const [name,url] of [['서울시 지하철역 좌표','https://t-data.seoul.go.kr/dataprovide/trafficdataviewfile.do?data_id=36'],['통계청 SGIS','https://sgis.kostat.go.kr'],['행정동 경계 · vuski/admdongkor','https://github.com/vuski/admdongkor'],['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'],['일반음식점','https://data.seoul.go.kr/dataList/OA-16094/S/1/datasetView.do'],['휴게음식점','https://data.seoul.go.kr/dataList/OA-16095/S/1/datasetView.do'],['© OpenStreetMap contributors · ODbL','https://www.openstreetmap.org/copyright']]){
      const a=$('a','map-source',word(name,linkNames[index++]));a.href=url;a.target='_blank';a.rel='noopener noreferrer';credits.append(a);
    }
    box.append(locationInfo,credits);
    show(word('골목점등 이용 방법','Using Alley Lights'),box);
  }
  function record(p){
    const st=p.zone===view.zone?state:seed;
    const s=L().shopOf(st,p.id),n=comparison?.counts[p.id]??L().count(st,p.id);
    const variant=!!comparison&&p.id===comparison.choice;
    const mine=!comparison&&p.key===mineKey(),j=mode==='result'?(comparison||st.result):null;
    const expected=p.zone===view.zone&&!!forecast?.open.includes(p.id);
    const open=!!j&&j.open.includes(p.id),closed=!!j&&!open;
    const shortage=s.m-n;
    const plus=shortage===1&&!mine&&mode==='browse'?L().helps(st,p.id,view.visitor):0;
    const info=j?(open?'밤 11시 30분까지 열어요':'평소에 닫아요'):mine?'내 신청':plus?'한 명 더 신청하면 '+plus+'곳 연장':shortage>0?shortage+'명 더 필요해요':expected?'연장 예상':'인원 충족';
    const en=j?(open?'Open until 11:30 pm':'Regular hours'):mine?'Your request':plus?'1 more for '+plus+' shops':shortage>0?shortage+' more needed':expected?'May open late':'Goal met';
    const off=closed?j.off?.[p.id]:null;
    const missing=off?off.need-off.have:0;
    const reason=missing>0?(off.reason==='shops'
      ?word('이웃 '+missing+'곳 부족',missing+' short nearby')
      :word('신청 '+missing+'건 부족',missing+' short')):'';
    return {...p,shop:s,name:shopLabel(s,p.zone),n,mine,open,closed,info:word(info,en),expected,plus,variant,reason};
  }
  // 빠른 재입력으로 같은 버튼이 곧바로 취소가 되는 것만 막는다.
  const cooldown=key=>recent?.key===key?recent.until-performance.now():0;
  function guardButton(button,key){
    button.disabled=disabled();
    const left=cooldown(key);
    if(button.disabled||left<=0)return;
    button.setAttribute('aria-disabled','true');
    setTimeout(()=>button.removeAttribute('aria-disabled'),Math.ceil(left));
  }
  const depositFor=it=>A.economics.deposit(it.shop,it.zone===view.zone?state.my:seed.my);
  function choose(it){
    stopLocate();
    if(cooldown(it.key)>0||disabled()||mode!=='browse')return;
    const doIt=()=>{
      const keyboard=document.activeElement?.matches('button:focus-visible');
      if(dialog.open)dialog.close();
      recent={key:it.key,until:performance.now()+300};
      selected=it.key;
      if(it.mine){
        const policy=depositFor(it);act.cancel();
        if(view.room.mode!=='guest'){
          const text=word('신청을 취소했어요. ','Canceled. ')+A.depositView.status(policy,'before');
          say(text,4500);A.ui.announce(text);
        }
      }
      else{
        const fromSearch=looking()&&items.some(p=>p.key===it.key);
        act.choose(it.id,it.zone);
        if(!locked()&&mineKey()===it.key)D.activity.request(it.key,fromSearch);
        const hint=root.querySelector('.bar .easy-hint');
        if(keyboard&&hint?.offsetHeight&&!view.sending)hint.focus({preventScroll:true});
        else if(view.room.mode!=='guest')A.ui.announce(word(it.zone+' '+it.name+'에 신청했어요.','You chose '+it.name+' in '+area(it.zone)+'.'));
      }
    };
    if(active()&&!it.mine){
      if(EN()){
        const prev=shopLabel(L().shopOf(state,active()),view.zone);
        show('Switch shops?',$('p','panel-message','You’ll change your choice from '+prev+' to '+it.name+'. '+A.depositView.terms(depositFor(it))),btn('modal-cta','Switch to '+it.name,doIt));return;
      }
      show('신청한 가게를 바꿀까요?',$('p','panel-message',view.zone+' '+G.shopName(L().shopOf(state,active()),view.zone)+' 신청을 취소하고 '+it.zone+' '+it.name+'에 신청해요. '+A.depositView.terms(depositFor(it))),btn('modal-cta','여기로 바꾸기',doIt));return;
    }
    doIt();
  }
  const disabled=()=>view.sending||(view.room.mode==='guest'&&view.room.status!=='open');
  function distanceText(n){
    if(!device||resultCenter)return pretty(n);
    if(accuracy&&n<=accuracy)return word('오차 범위 안','Within GPS error');
    return word('약 ','About ')+pretty(n);
  }
  function row(it,compact=false){
    const li=$('li','place-row');li.dataset.key=it.key;
    const link=btn('place-info','',()=>detail(it.key));
    const body=$('span','place-body');
    const km=distanceText(it.dist);
    const title=push($('span','place-title'),$('strong','',it.name),' ',$('span','place-type',category(it.shop.trade)));
    const location=$('span','place-distance',km+' · '+area(it.zone));
    const status=word(it.n+'명 신청',guests(it.n));
    const tag=push($('span','place-goal'),$('strong','',status),' ',$('span','',it.info));
    push(body,title,' ',location,' ',tag);push(link,shade(it),body);
    // 음성으로 보이는 문구를 그대로 부를 수 있도록 추가 설명은 맨 뒤에 둔다.
    link.setAttribute('aria-label',[it.name,category(it.shop.trade),km,area(it.zone),status,it.info,
      word('필요 인원 '+it.shop.m+'명','Goal '+guests(it.shop.m)),word('상세 보기','View details')].join(', '));
    // 현재 정렬에서 첫 가게가 조건을 바꿀 때만 한 번에 고르는 버튼으로 강조한다.
    const lead=!compact&&!locked()&&!active()&&mode==='browse'&&items[0]===it&&it.plus>0;
    const action=lead?word(it.name+' 예약 신청하기','Request a visit to '+it.name):word(it.mine?'취소':active()?'바꾸기':'예약 신청',it.mine?'Cancel':active()?'Switch':'Request');
    const go=btn('place-action',action,()=>choose(it));
    go.setAttribute('aria-label',lead?action+', '+area(it.zone):area(it.zone)+' '+it.name+' '+action);guardButton(go,it.key);
    if(lead){
      li.classList.add('quick-choice');
      const meter=$('span','goal-track');
      meter.setAttribute('aria-hidden','true');
      meter.style.setProperty('--seats',String(Math.max(1,it.shop.m)));
      const fill=$('span','goal-level');
      fill.style.width=(it.n*100/it.shop.m)+'%';meter.append(fill);
      const ratio=$('span','goal-ratio',word(it.n+' / '+it.shop.m+'명',it.n+' / '+it.shop.m));
      tag.replaceChildren(ratio,$('span','goal-promise',word('한 명 더 신청하면 '+it.plus+'곳 연장','One more for '+it.plus+' shops')));
      body.replaceChildren(title,tag,meter);
      const meta=$('span','place-distance quick-distance',km+' · '+area(it.zone));
      link.append(meta);
      // 버튼 안의 실제 순서를 이름으로 쓴다. 분수의 뜻은 추가 설명으로 읽어 준다.
      link.removeAttribute('aria-label');
      link.setAttribute('aria-description',word(it.n+'명 신청, 필요 인원 '+it.shop.m+'명, 상세 보기',guests(it.n)+' going, goal '+guests(it.shop.m)+', view details'));
    }
    if(looking()){
      const s=sampleFor(it);
      li.classList.add('found-place');
      if(s){
        const line=push($('span','review-line'),$('b','',word('평점 ','')+s.rating.toFixed(1)+(EN()?'/5':'')),
          $('span','',word('예시 리뷰 '+s.count+'개',s.count+' sample reviews')),$('span','',verified(s)));
        const tags=$('span','hit-flavor'),keys=D.keywords(term);
          word(s.ko,s.en).split(' · ').forEach((tag,index)=>{
            if(index)tags.append(' · ');
            const hit=D.keywords(tag).some(part=>keys.some(k=>part.includes(k)));
            tags.append(hit?$('mark','flavor-match',tag):tag);
          });
        title.after(tags,line);
        if(!lead)link.setAttribute('aria-label',link.getAttribute('aria-label')+', '+[tags.textContent,ratingText(s),verified(s)].join(', '));
      }else body.append($('span','sample-note',word('예시 리뷰 없음','No sample reviews')));
    }
    if(!compact&&mode==='browse'&&!lead){
      const price=A.depositView.line(depositFor(it));
      const line=$('span','deposit-tag',price+word(' · 결제 없음',' · No charge'));
      body.append(line);
      go.setAttribute('aria-description',A.depositView.terms(depositFor(it)));
    }
    if(mode==='browse'&&featured(it)&&it.dist<=radius){
      li.classList.add('shop-promo');
      const ad=push($('span','ad-menu'),$('span','sample-ad',adLabel()));
      if(!looking())ad.append($('span','ad-menu-name',word('숯불구이 김밥','Charcoal BBQ gimbap')));
      title.after(ad);
      if(!lead)link.setAttribute('aria-label',adLabel()+', '+link.getAttribute('aria-label')+', '+word('숯불구이 김밥','Charcoal BBQ gimbap'));
    }
    if(it.mine)li.classList.add('my-place');
    if(it.plus)li.classList.add('one-left');
    if(it.expected)li.classList.add('will-open');
    link.onfocus=go.onfocus=()=>ctrl?.select(it.key);
    link.onblur=go.onblur=()=>ctrl?.select(selected);
    // 목록 재정렬 때 정지한 포인터 아래로 다른 가게가 오면 브라우저가 mouseenter를 만든다.
    // 그때는 신청한 가게를 유지한다. 실제 탐색과 키보드 포커스에서만 다른 가게를 강조한다.
    let hovered=false;
    li.onpointermove=e=>{
      if(e.pointerType==='touch'||hovered||!(e.movementX||e.movementY))return;
      hovered=true;ctrl?.select(it.key);
    };
    li.onpointerleave=()=>{if(hovered)ctrl?.select(selected);hovered=false;};
    if(!compact&&mode==='browse')push(li,link,go);else li.append(link);
    if(lead){
      const free=$('span','quick-disclosure',A.depositView.line(depositFor(it))+word(' · 좌석 예약이나 결제는 없어요.',' · No seat is held. No payment.'));
      const note=$('span','deposit-brief',word('무단 불참이 확인될 때만 미반환해요.','Only verified no-shows forfeit it.'));
      free.append(note);
      free.id='quick-disclosure';li.append(free);go.setAttribute('aria-describedby',free.id);
    }
    return li;
  }
  function findItem(key){
    const p=db.byKey.get(key);
    if(p)return record({...p,dist:G.distance(resultCenter||center,p.pt)});
    return null;
  }
  // 저녁 식당은 QR을 놓는 출발점이다. 손님의 신청이나 연장 가게를 추가하지 않는다.
  const dinnerLabel=via=>word(A.entryLinks.choices[via],'Dinner spot '+via.slice(1));
  function centerDinner(item){
    if(mode!=='browse'||!inside(item.pt))return;
    if(dialog.open)dialog.close();
    stopLocate();
    device=false;
    anchor=db.table.get(item.zone);
    center=item.pt;
    dinnerVia=item.via;
    term='';cat='all';shifted=true;stamp++;
    closeSearch();changed();
    const name=dinnerLabel(dinnerVia);
    const first=results.rows.querySelector('.place-info')||filter;
    first.focus({preventScroll:true});
    say(word(name+'에서 가까운 순서예요.', 'Sorted by distance from '+name+'.'));
  }
  function dinnerList(zone){
    const options=G.dinnerNear(center,radius,zone);
    if(!options.length)return null;
    const fold=$('details','dinner-near');
    const title=word('근처 저녁 식당 '+options.length+'곳','Dinner nearby ('+options.length+')');
    const summary=push($('summary'),icon('food',19),$('span','',title),icon('up',18));
    const hint=word(zone+' 주변의 가상 식당이에요. QR로 손님을 연결하고 평소대로 닫아요.',
      'These demo restaurants near '+area(zone)+' display a QR code. They close at their regular time.');
    push(fold,summary,$('p','dinner-description',hint));
    for(const item of options){
      const text=dinnerLabel(item.via),dist=distanceText(item.dist);
      const centered=item.dist<.01&&dinnerVia===item.via;
      const button=btn('dinner-center','',()=>centerDinner(item));
      button.dataset.via=item.via;
      const action=word('여기서 찾기','Search here');
      const status=word('지도 중심','Map center');
      const label=centered?status:action;
      if(centered){button.disabled=true;button.setAttribute('aria-current','location');}
      push(button,push($('span','dinner-place'),$('strong','',text),$('span','',dist)),$('span','dinner-search',label));
      fold.append(button,walking(item.pt,text));
    }
    return fold;
  }
  function walking(target,to){
    const fallback=coords(anchor);
    const from=device?word('내 위치','My location'):dinnerVia?dinnerLabel(dinnerVia):shifted?word('지도 중심','Map center'):area(anchor[0]);
    return A.walkView.panel({origin:center.slice(),target,from,to,gps:device,accuracy,
      fallback,fallbackName:area(anchor[0])});
  }
  function walkingTo(zone,id,name){
    const point=db.byKey.get(zone+'/'+id);
    return point?walking(point.pt,name):null;
  }
  function detail(key){
    const it=findItem(key);if(!it)return;
    selected=key;ctrl?.select(key);
    sheetKey=key;
    const card=$('div','place-dialog-content');
    const dist=it.dist>radius&&mode==='browse'?'지금 범위 밖 · ':'';
    if(EN()){
      push(card,shade(it),$('p','modal-secondary',(dist?'Outside your radius · ':'')+area(it.zone)+' · '+category(it.shop.trade)+' · '+distanceText(it.dist)),
        $('h3','',it.open||it.closed?it.info:guests(it.n)+' so far'),
        $('p','','This shop can stay open until 11:30 pm if '+guests(it.shop.m)+' plan to come and '+it.shop.k+' other shops stay open too.'));
    }else push(card,shade(it),$('p','modal-secondary',dist+it.zone+' · '+G.sections[it.shop.trade]+' · '+'직선 '+distanceText(it.dist)),
      $('h3','',it.open||it.closed?it.info:it.n+'명이 신청했어요'),
      $('p','',it.shop.m+'명이 신청하고 이웃 가게 '+it.shop.k+'곳도 함께 열면 밤 11시 30분까지 열어요.'));
    if(mode==='browse'&&featured(it)&&it.dist<=radius){
      card.classList.add('shop-promo');
      const note=push($('p','ad-note'),$('span','sample-ad',adLabel()),' ',word('그림만 크게 보여요. 추천 순위와 연장 조건은 같아요.','Larger artwork. Same ranking and extension rules.'));
      card.insertBefore(note,card.querySelector('h3'));
    }
    card.append(walking(it.pt,it.name));
    const reason=(comparison||state.result)?.off[it.id];
    if(it.closed&&reason)card.append($('p','',word(L().longReason(reason),A.language.short(reason))+'.'));
    if(comparison)card.append($('p','data-credit',word('다른 가게와 비교 중이에요. 내 신청은 그대로예요.','Preview only. Your request is unchanged.')));
    if(mode==='browse'){
      card.append(reviewInfo(it));
      if(!it.mine){
        const impact=L().helps(it.zone===view.zone?state:seed,it.id,view.visitor);
        if(impact)card.append($('p','helps',word('여기에 신청하면 '+impact+'곳이 함께 열 수 있어요.','Choose this one and '+shops(impact)+' can stay open late.')));
      }
      if(it.mine&&it.dist>radius)card.append(btn('link-line',word('신청한 가게 위치 보기','Show my choice on the map'),()=>{dialog.close();cat='all';anchor=db.table.get(it.zone);move(it.pt,true);}));
      const b=btn('modal-cta',EN()?(it.mine?'Cancel my request':active()?'Switch to this shop':'Request'):it.mine?'신청 취소':active()?'이 가게로 바꾸기':'예약 신청하기',()=>choose(it));guardButton(b,it.key);
      const charge=$('p','data-credit deposit-terms',A.depositView.terms(depositFor(it)));
      charge.id='shop-terms';
      b.setAttribute('aria-describedby',charge.id);
      push(card,$('p','data-credit',word('가상 가게예요. 좌석은 따로 잡아 두지 않아요.','Sample shop. No seat is held.')),charge,b);
      const dinner=dinnerList(it.zone);
      if(dinner)card.append(dinner);
    }
    if(mode==='pledge-shop'&&view.room.mode==='solo'){
      const edit=btn('modal-cta','예시 손님 수 조절',()=>{dialog.close();act.inspect(it.id);});card.append(edit);
    }
    show(it.name,card);
  }
  function group(rows){show(word('이 위치에 '+rows.length+'곳이 있어요',shops(rows.length)+' here'),push($('ol','place-list'),...rows.map(x=>row(x,true))));}
  function matchingPlaces(pt,r,zone,trade) {
    return searchRows(pt,looking()?term:'',trade,zone,r);
  }
  function previewLocations(r,trade=cat) {
    return matchingPlaces(center,r,locked()?view.zone:undefined,trade);
  }
  function empty(){
    const li=$('li','empty-results');
    push(li,icon('pin',28),$('strong','',word('이 범위에 맞는 가게가 없어요','No matching shops here')));
    const all=previewLocations(2000),next=G.reachRadius(radius,step,all[0]?.dist);
    const nearbyAll=cat!=='all'&&previewLocations(radius,'all').length;
    function recover(fn) {
      const list=li.parentElement;
      fn();
      list.querySelector('.place-info')?.focus({preventScroll:true});
    }
    if(next){
      const count=all.filter(point=>point.dist<=next).length;
      const copy=word('반경 '+fmt(next)+' · '+count+'곳 보기','Show '+shops(count)+' within '+fmt(next));
      li.append(btn('link-line expand-nearest',copy,()=>recover(()=>radiusTo(next))));
    }
    if(nearbyAll){
      li.append(btn('link-line',word('전체 업종 '+nearbyAll+'곳 보기','All categories · '+shops(nearbyAll)),()=>recover(()=>{cat='all';changed();})));
    }
    if(looking()&&!next){
      li.append($('p','empty-term',word('메뉴 이름을 줄이거나 검색을 해제해 보세요.','Try a shorter keyword or clear the search.')));
      li.append(btn('link-line clear-empty',word('주변 가게 모두 보기','Show nearby shops'),()=>clearTerm(true)));
    }else if(!next&&!nearbyAll){
      const nearby=locked()?db.table.get(view.zone):A.stations.filter(r=>A.places[r[0]]).sort((a,b)=>G.distance(center,coords(a))-G.distance(center,coords(b)))[0];
      li.append(btn('link-line',word('가까운 '+nearby[0]+'에서 보기','Try '+area(nearby[0])),()=>station(nearby)));
      if(!locked()&&nearby[0]!=='성수역')li.append(btn('link-line',word('성수역 체험으로 돌아가기','Back to Seongsu'),()=>station(db.table.get('성수역'))));
    }
    return li;
  }
  function refresh(){
    if(!state||mode==='report'||mode==='waiting')return;
    const browse=mode==='browse';
    const zone=lockedHere()?view.zone:undefined;
    const personal=(mode==='play'||mode==='result')&&state.role==='guest'&&!locked()&&!!active();
    const pt=browse?center:personal?resultCenter||center:coords(db.table.get(view.zone)||anchor);
    const dist=browse||personal?radius:1001;
    forecast=(browse&&active() || mode==='pledge-shop'&&view.room.mode==='host')?L().judge(state):null;
    items=matchingPlaces(pt,dist,zone,browse?cat:'all').map(record);
    if(looking())items=D.rank(items.map(it=>({...it,trade:it.shop.trade})),order);
    if(browse&&results){
      filter.value=cat;
      if(suggest.hidden)closeSearch();
      updateRadius();
      const {el,title,rows}=results;
      const next=[term,order,EN(),unit,zone,radius,cat,device,accuracy,shifted,view.sending,view.room.status,view.zone,active(),forecast?.open,items.map(x=>[x.key,x.n,Math.ceil(x.dist),x.info,x.shop.m,x.shop.trade])];
      const key=JSON.stringify(next);
      if(signature!==key){
        signature=key;
        const modeText=locked()?view.zone+' 참여':device?'내 주변':shifted?'지도 근처':'주변 가게';
        el.querySelector('.result-count').textContent=word((looking()?'검색':modeText)+' '+items.length+'곳',shops(items.length));
        const status=el.querySelector('.place-sort');
        status.textContent=device&&accuracy?word('오차 약 ','GPS ±')+fmt(accuracy):word('직선거리순','Nearest first');
        renderSort(el);
        const focus=document.activeElement;
        const idx=focus?.closest('.place-row')?.dataset.key;
        const c=focus?.classList.contains('place-action')?'.place-action':'.place-info';
        rows.replaceChildren(...(items.length?items.map(x=>row(x)):[empty()]));
        const previous=results.el.querySelector('.dinner-near');
        if(cat==='food'&&!looking()){
          const shownZone=locked()?view.zone:db.nearest(center)[0];
          const dinner=dinnerList(shownZone);
          if(dinner){
            dinner.open=!!previous?.open;
            const focusVia=previous?.contains(focus)&&focus.dataset.via;
            rows.after(dinner);
            if(previous?.contains(focus)){
              const next=Array.from(dinner.querySelectorAll('button:enabled')).find(b=>b.dataset.via===focusVia);
              (next||dinner.querySelector('summary')).focus({preventScroll:true});
            }
          }
        }
        previous?.remove();
        if(idx)Array.from(rows.children).find(v=>v.dataset.key===idx)?.querySelector(c)?.focus({preventScroll:true});
        const text=el.querySelector('.map-note');
        const count=forecast?.open.length||0;
        const shown=items.filter(x=>x.expected).length;
        const scopeName=active()?view.zone:'이 근처';
        const nearby=count>0&&shown!==count;
        title.textContent=active()?(count?count+'곳이 함께 열 수 있어요':'신청이 조금 더 필요해요'):'오늘 밤, 어디 갈까요?';
        text.textContent=active()?
          (nearby?scopeName+' 전체 '+count+'곳 중 지금 지도에 '+shown+'곳이 보여요.':
           count?'이대로라면 밤 11시 30분까지 열어요.':scopeName+'의 가게 5곳이 조건을 채워야 해요.'):
          view.room.mode==='guest'?(state.shops.some(s=>s.crowd)?'여러분과 예시 손님의 신청을 함께 세요.':'이 방의 신청만 세요. 한 곳을 고르세요.'):'신청이 모이면 5곳 이상이 밤 11시 30분까지 열 수 있어요.';
        if(view.room.mode==='guest'&&active())text.textContent='현재 예상이에요. 진행자가 최종 결과를 알려 드려요.';
        if(device&&accuracy>=radius&&!active())text.textContent='위치 오차가 커요. 지도를 눌러 기준점을 옮겨 보세요.';
        if(EN()){
          const live=view.room.mode==='guest';
          title.textContent=active()?(count?count+' could open late':'More guests needed'):'Where to tonight?';
          if(!active()){
            text.textContent=live?(state.shops.some(s=>s.crowd)?'Your choices count along with sample guests.':'Only guests in this room count. Pick one shop.'):'Help shops stay open until 11:30 pm. Pick one.';
            if(device&&accuracy>=radius)text.textContent='Low GPS accuracy. Tap the map to set the center.';
          }else{
            text.textContent=nearby?shown+' of '+count+' in '+area(view.zone)+' shown in this area.':count?'Open until 11:30 pm if plans hold.':'At least 5 shops in '+area(view.zone)+' must qualify.';
            if(live)text.textContent='This is a preview. The host will share the result.';
          }
        }
        if(!locked()){
          scope.textContent=word('체험','Demo');
          if(active()){
            title.textContent=word(count?'신청했어요. '+count+'곳 연장 예상':'신청했어요. 더 모여야 해요',count?count+' may stay open':'Waiting for more guests');
            text.textContent=word(scopeName+' 8곳이 함께 결정해요. '+(nearby?(looking()?'검색한 가게 중 '+shown+'곳이 대상이에요.':'반경 안에서는 '+shown+'곳이 대상이에요.'):count?'예상 마감은 밤 11시 30분이에요.':'5곳 이상이 조건을 채워야 해요.'),
              'All 8 shops in '+area(view.zone)+' are checked. '+(nearby?shown+' shown in this area.':count?'Until 11:30 pm.':'At least 5 shops must qualify.'));
          }else if(!(device&&accuracy>=radius)){
            const first=!!rows.querySelector('.quick-choice');
            text.textContent=word(first?'신청이 모이면 밤 11시 30분까지 열 수 있어요.':'무료로 예약 신청을 해 보세요. 좌석 배정이나 결제는 없어요.',
              first?'Help shops stay open until 11:30 pm.':'Free demo. No seat is held. No payment.');
          }
        }
        if(looking()&&!active()&&!locked()&&!(device&&accuracy>=radius)){
          const z=device?word('내 위치','My location'):shifted?word('지도 중심','Map center'):area(anchor[0]);
          const label=term.length>16?term.slice(0,15)+'…':term;
          title.textContent=word('‘'+label+'’ 검색 결과','Results for “'+label+'”');
          const tip=items.find(p=>p.plus>0);
          text.textContent=tip&&tip!==items[0]?
            word(tip.name+'에 한 명 더 신청하면 '+tip.plus+'곳이 늦게 열 수 있어요.',
              'One more at '+tip.name+' could keep '+tip.plus+' shops open late.'):
            word(z+'에서 반경 '+fmt(radius)+' · 가상 가게예요.',z+' · '+fmt(radius)+' radius · Demo shops.');
        }
      }
    }
    // 같은 신청 목록에서 내 한 건만 뺀 경우와 비교한다. 이동한 다른 지역에는 띄우지 않는다.
    if(browse){
      const after=forecast?.open.length||0;
      const local=after&&!locked()&&items.some(it=>it.mine);
      const before=local?A.impact.preview(state,view.visitor,null)?.open.length:after;
      const changed=before<after;
      notice.hidden=!changed;
      notice.classList.toggle('map-delta',changed);
      if(changed){
        const message=word('연장 예상 '+before+'곳 → '+after+'곳','Late hours '+before+' → '+after);
        if(notice.textContent!==message)notice.textContent=message;
        notice.setAttribute('aria-label',EN()?'With your choice, '+before+' to '+after+' shops could open late.':'내 신청 한 건으로 '+view.zone+'의 연장 예상이 '+before+'곳에서 '+after+'곳으로 바뀌었어요.');
      }else notice.removeAttribute('aria-label');
    }
    if(personal){
      const inside=items.filter(p=>p.open).length;
      notice.textContent=mode==='play'?area(view.zone)+word(' · 8곳 확인 중',' · Checking 8'):
        word('반경 '+fmt(dist)+' · '+inside+'곳 연장',fmt(dist)+' · '+inside+' open late');
    }
    stage.toggleAttribute('data-device',browse&&device);
    ctrl?.paint({center:pt,radius:dist,mode:browse?'browse':'zone',rows:items,selected,stamp:browse?stamp:personal?view.zone+'/'+stamp:view.zone,personal,comparison:!!comparison});
  }
  function list(el,title,rows,st,v){
    if(results?.el!==el){
      signature='';
      const intro=push($('div','browse-intro'),title,locate);
      const note=$('p','map-note');
      const sort=$('span','place-sort','가까운 순');
      const tools=searchButtons();
      const count=$('h2','result-count');count.setAttribute('aria-live','polite');count.setAttribute('aria-atomic','true');
      const head=push($('div','results-heading'),count,sort,sortBox,filter);
      const extras=btn('how-it-works',word('이용 방법과 데이터 출처','How it works and data sources'),help);
      el.replaceChildren(intro,positionNote,note,head,tools,rows,extras);
      results={el,title,rows};
    }
    refresh();
  }
  let earlierLanguage=null;
  function localize(){
    if(EN()===earlierLanguage)return;
    earlierLanguage=EN();
    if(!positionNote.hidden)say('');
    const label=(el,ko,en)=>el.setAttribute('aria-label',word(ko,en));
    label(bar,'지역과 반경 선택','Area and radius');label(query,'역·가게·메뉴 검색','Search station, shop or menu');
    query.placeholder=word('역·가게·메뉴·분위기 검색','Station, shop, menu or mood');
    label(suggest,'역과 가게 검색 결과','Stations and shops');label(erase,'검색어 지우기','Clear');
    label(search.querySelector('.search-run'),'역·가게·메뉴 찾기','Search');
    label(filters,'검색 반경','Search radius');label(filter,'가게 종류','Shop type');
    for(const option of filter.options)option.text=option.value==='all'?word(matchMedia('(max-width:359px)').matches?'전체':'전체 업종','All'):category(option.value);
    label(root.querySelector('.how-help'),'이용 방법과 출처','How it works and sources');
    closeSearch();
  }
  function prepare(st,v,key){
    if(st!==state||key!=='result'||view?.zone!==v.zone){comparison=null;resultCenter=null;}
    state=st;view=v;mode=key;
    localize();
    const keyZone=key+'|'+v.zone+'|'+(locked()?'locked':'open');
    if(prevKey!==keyZone){
      if(dialog.open)dialog.close();
      const changedMode=prevKey.split('|')[0]!==key;
      if(changedMode){root.classList.remove('list-up');selected='';}
      if(key==='browse'&&changedMode&&prevKey&&['result','report','pledge-shop','waiting'].includes(prevKey.split('|')[0])){term='';order='best';}
      if(locked()&&(!prevKey||prevKey.split('|')[1]!==v.zone||key!=='browse'||prevKey.startsWith('waiting'))){
        // 식당 QR에서 처음 들어올 때만 예시 위치를 쓴다. 이후 기기 위치와 지도 이동이 우선이다.
        const via=v.room.mode==='guest'&&key==='browse'?v.room.entryVia:null;
        const spot=G.dinnerPoint(v.zone,via);
        dinnerVia=spot?via:null;
        device=false;anchor=db.table.get(v.zone)||anchor;center=spot||coords(anchor);shifted=!!spot;cat='all';stamp++;
      }
      if(key!=='browse'){stopLocate();closeSearch();}
      prevKey=keyZone;
    }
    root.dataset.layout=key;bar.hidden=key!=='browse';
    guide.hidden=EN()||key!=='browse'||state.phase!=='intro';
    scope.textContent=v.room.mode==='guest'?'현장 QR':v.room.mode==='host'?'현장 진행':
      locked()&&key==='browse'?'손님 체험':key==='report'&&state.result?'사장님':'체험';
    if(EN())scope.textContent=v.room.mode==='guest'?'Live demo':'Demo';
    if(key!=='browse'){
      notice.hidden=key==='report'||key==='waiting';
      notice.removeAttribute('aria-label');notice.classList.remove('map-delta');
    }
    if(key!=='browse'&&!notice.hidden)notice.textContent=v.zone+' · 가상 가게 8곳'+(key==='pledge-shop'&&v.room.mode==='host'?' · 연장 예상':'');
    if(EN()&&key!=='browse'&&!notice.hidden)notice.textContent=area(v.zone)+' · 8 demo shops';
    root.classList.toggle('has-pledge',!!active());
    root.classList.toggle('locked-area',locked());
    root.classList.toggle('has-map',!!ctrl);
    if(key==='browse'){
      refreshToggle();
      if(!located){
        located=true;
        if(!presenting&&!locked()&&state.phase==='intro')setTimeout(startAtDevice,0);
      }
    }
  }
  function refreshToggle(){
    const up=root.classList.contains('list-up');
    locate.textContent=up?word('지도 보기','Map'):word('목록 크게','List');
    locate.setAttribute('aria-expanded',String(up));
  }
  function init(el,section,actions){
    root=el;stage=section;act=actions;
    bar=controls();stage.before(bar);
    positionNote=$('p','location-hint');positionNote.hidden=true;positionNote.setAttribute('role','status');
    dialog=$('dialog','place-dialog');dialog.setAttribute('aria-labelledby','map-dialog-title');
    dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}};
    dialog.onclose=()=>{sheetKey='';};
    root.append(dialog);
    scope=$('span','sim-tag','체험');
    const info=imageBtn('how-help','이용 방법과 출처','info',help);
    root.querySelector('.brand').append(scope);
    root.querySelector('.top-tools').append(info);
    notice=$('div','area-badge');notice.hidden=true;notice.setAttribute('role','status');stage.append(notice);
    locate=btn('list-size','목록 크게',()=>{root.classList.toggle('list-up');refreshToggle();});
    guide=btn('map-guide','',()=>{stopLocate();act.nights();});
    guide.setAttribute('aria-label','성수의 밤 인구와 결제 기록 보기');
    push(guide,icon('chart',16),'성수의 밤');stage.append(guide);
  }
  function connect(create,host){
    ctrl=create(host,{symbol,mapArt,move,detail,group,current:()=>({center,radius}),reset:()=>here()});
    return ctrl;
  }
  A.finder={init,walkingTo,connect,prepare,list,refresh,forZone,zoneName,ownerArea,beyond,viewChoice,
    compare(next){if(mode!=='result'||locked())return;comparison=next;if(resultCenter)stamp++;resultCenter=null;selected='';refresh();},home(){D.activity.reset();term='';order='best';step=50;unit='m';radius=500;root.classList.remove('list-up');station(db.table.get('성수역'));},showMine:()=>detail(mineKey())};
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/pin-layout.js */
// 터치 가능한 44px 정사각형을 가장 가까운 빈 공간에 배치한다.
// 가게 좌표와 거리는 그대로 두고, 옮겨 그린 표시는 가는 선으로 원 위치에 잇는다.
(function(A){
  'use strict';
  const half=22;
  const bounds=(x,y)=>[x-half,y-half,x+half,y+half];
  const sq=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;

  function nearest(point,width,height,occupied){
    const xs=new Set([point.x,half,width-half]);
    const ys=new Set([point.y,half,height-half]);
    for(const [l,t,r,b] of occupied){
      xs.add(l-half);xs.add(r+half);
      ys.add(t-half);ys.add(b+half);
    }
    let best=null,cost=Infinity;
    for(const x of xs){
      if(x<half||x>width-half||(x-point.x)**2>cost)continue;
      for(const y of ys){
        if(y<half||y>height-half)continue;
        const distance=(x-point.x)**2+(y-point.y)**2;
        if(distance>=cost)continue;
        if(occupied.some(([l,t,r,b])=>x+half>l&&x-half<r&&y+half>t&&y-half<b))continue;
        best={x,y};cost=distance;
        if(cost===0)return best;
      }
    }
    return best;
  }

  function arrange(points,width,height,blockers=[]){
    const groups=[], occupied=blockers.slice();
    const order=points.slice().sort((a,b)=>b.priority-a.priority);
    for(const p of order){
      const similar=groups.filter(g=>!p.priority&&!g.items[0].priority&&!!p.closed===!!g.items[0].closed);
      const near=similar.sort((a,b)=>sq(a.items[0],p)-sq(b.items[0],p))[0];
      // 2개 이상의 일반 가게가 사실상 같은 지점에 있으면 수로 나타낸다.
      if(near&&sq(near.items[0],p)<32**2){
        near.items.push(p);
        continue;
      }
      const q=nearest(p,width,height,occupied);
      if(near&&q&&sq(p,q)>25**2&&sq(near.items[0],p)<57**2){
        near.items.push(p);
        continue;
      }
      if(!q&&groups.length){
        const list=similar.length?similar:groups.slice();
        list.sort((a,b)=>sq(a,p)-sq(b,p))[0].items.push(p);
        continue;
      }
      const placed=q||{x:Math.round(width/2),y:Math.round(height/2)};
      groups.push({...placed,items:[p]});
      occupied.push(bounds(placed.x,placed.y));
    }
    return groups;
  }
  // 역명은 충돌을 피할 때 우선 배치한다. 점등과 비점등을 같은 표시로 합쳐야만 한다면
  // 역명 자리를 고정하지 않고 바탕 지도에서 빈자리를 다시 찾도록 한다.
  function counts(items){
    const lit=items.reduce((n,p)=>n+Number(!!(p.open||p.expected)),0);
    return {lit,total:items.length,mixed:lit>0&&lit<items.length};
  }
  const conflicts=groups=>groups.reduce((score,g)=>{
    if(g.items.length<2)return score;
    return score+Number(counts(g.items).mixed)*50+g.items.filter(p=>p.priority).length;
  },0);
  function plan(points,width,height,blockers,station){
    const groups=arrange(points,width,height,station?[...blockers,station]:blockers);
    const first=conflicts(groups);
    if(station&&first){
      const free=arrange(points,width,height,blockers);
      if(conflicts(free)<first)return {groups:free,station:false};
    }
    return {groups,station:!!station};
  }
  // 두 결과를 번갈아 볼 때 선택이나 점등 순서로 가게의 자리가 바뀌면
  // 같은 좌표를 다른 가게로 오해할 수 있다. 한 골목의 최대 8곳만 여기에 온다.
  function comparison(points,width,height,blockers,station){
    const pointsById=new Map(points.map(p=>[p.key,p]));
    const planned=points.map(p=>({key:p.key,x:p.x,y:p.y,priority:1}))
      .sort((a,b)=>a.key<b.key?-1:a.key>b.key?1:0);
    const slots=plan(planned,width,height,blockers,station);
    // 화면이 좁아 개별 표시를 못할 때는 점등한 가게끼리도 구분하도록 기존 규칙을 쓴다.
    if(slots.groups.length!==points.length)return plan(points,width,height,blockers,station);
    const groups=slots.groups.map(g=>({x:g.x,y:g.y,items:[pointsById.get(g.items[0].key)]}));
    // 좌표는 고정하되 이름과 조명은 선택한 가게에 먼저 붙인다.
    groups.sort((a,b)=>b.items[0].priority-a.items[0].priority);
    return {groups,station:slots.station};
  }
  A.pinLayout={arrange,plan,counts,comparison};
  if(typeof module!=='undefined')module.exports=A.pinLayout;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/scene.js */
// 지도에는 고정된 가게 위치만 놓는다. 화면상의 핀이 겹치면 묶되 목록은 유지한다.
(function(A){
  const L=globalThis.L;
  const EN=()=>!!A.language?.english;
  function mount(host,api){
    const map=L.map(host,{zoomControl:false,attributionControl:false,zoomSnap:.25,zoomDelta:1,minZoom:13,maxZoom:19,
      maxBounds:[[37.48,126.96],[37.605,127.15]],maxBoundsViscosity:1,inertia:false,zoomAnimation:false,
      markerZoomAnimation:false,fadeAnimation:false,scrollWheelZoom:'center',touchZoom:'center',doubleClickZoom:false,
      keyboardPanDelta:72,preferCanvas:true});
    host.setAttribute('aria-label','지도. 화살표로 이동하고 더하기와 빼기로 크기를 바꿔요.');
    host.setAttribute('role','region');
    map.setView(api.current().center,15);
    const base=A.basemap?.(map);
    const outside=[[37.4,126.8],[37.4,127.3],[37.7,127.3],[37.7,126.8]];
    const district=L.polygon([outside,...A.district.rings],{interactive:false,stroke:false,fillColor:'#bac4cd',fillOpacity:.48,fillRule:'evenodd'}).addTo(map);
    const boundary=L.polyline(A.district.rings,{interactive:false,color:'#8298a8',weight:1.4,opacity:.78}).addTo(map);
    const circle=L.circle(api.current().center,{radius:500,color:'#315887',weight:1.5,dashArray:'5 5',fillColor:'#7499ca',fillOpacity:.09,interactive:false}).addTo(map);
    const pins=L.layerGroup().addTo(map);
    const center=L.marker(api.current().center,{keyboard:false,interactive:false,icon:L.divIcon({className:'map-center',iconSize:[16,16],iconAnchor:[8,8]})}).addTo(map);
    const ctrl=document.createElement('div');ctrl.className='zoom-tools';
    for(const [sign,label,delta] of [['+','지도 확대',1],['−','지도 축소',-1]]){
      const b=document.createElement('button'); b.type='button';b.textContent=sign;b.setAttribute('aria-label',label);
      b.onclick=()=>map.setZoom(map.getZoom()+delta,{animate:false});ctrl.append(b);
    }
    const back=document.createElement('button');back.className='back-center';back.type='button';
    back.setAttribute('aria-label','내 위치 기준으로 찾기');
    back.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="7"/><path d="M12 1v5M12 18v5M1 12h5M18 12h5"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>';
    const hereText=document.createElement('span');hereText.textContent='내 위치';back.append(hereText);
    back.onclick=api.reset;
    const theme=document.createElement('button');theme.type='button';theme.className='map-theme';
    let tone='night';
    function setTone(next){
      tone=next;
      const dark=next==='night';
      host.parentElement.dataset.map=tone;
      const label=EN()?(dark?'Show light map':'Show night map'):dark?'밝은 지도로 보기':'밤 지도로 보기';
      theme.setAttribute('aria-label',label);theme.title=label;
      theme.innerHTML=api.symbol(dark?'sun':'moon',21);
      base?.setTheme?.(tone);
      district.setStyle({fillColor:dark?'#06101D':'#BDCAD4',fillOpacity:dark?.56:.48});
      boundary.setStyle({color:dark?'#536578':'#8298A8'});
      circle.setStyle({color:dark?'#D2DEEF':'#385F8B',fillColor:dark?'#78BAF8':'#498EEF'});
    }
    theme.onclick=()=>setTone(tone==='night'?'day':'night');
    setTone(tone);
    const credit=document.createElement('div');credit.className='map-credit';
    credit.innerHTML='<a target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/copyright">© OpenStreetMap<span class="credit-extra">&nbsp;contributors</span></a> · <a target="_blank" rel="noopener noreferrer" href="https://t-data.seoul.go.kr/dataprovide/trafficdataviewfile.do?data_id=36">서울특별시</a>';
    host.parentElement.append(ctrl,back,theme,credit);
    L.control.scale({metric:true,imperial:false,maxWidth:88,position:'bottomleft'}).addTo(map);
    let snapshot=null, oldSize='', syncing=false, lastView='',frame=0;
    const frameZoom=(point,r)=>{
      const size=map.getSize(),px=Math.min(size.x,size.y);
      const metersPerPixel=2*r/Math.max(104,px-(px>420?80:32));
      return Math.max(13,Math.min(19,Math.floor(4*Math.log2(156543.03392*Math.cos(point[0]*Math.PI/180)/metersPerPixel))/4));
    };
    let language=null;
    function updateLanguage(){
      if(language===EN())return;
      language=EN();
      host.setAttribute('aria-label',language?'Map. Move with arrow keys. Zoom with plus and minus.':'지도. 화살표로 이동하고 더하기와 빼기로 크기를 바꿔요.');
      back.setAttribute('aria-label',language?'Locate nearby shops':'내 위치 기준으로 찾기');
      hereText.textContent=language?'Locate':'내 위치';
      ctrl.children[0].setAttribute('aria-label',language?'Zoom in':'지도 확대');
      ctrl.children[1].setAttribute('aria-label',language?'Zoom out':'지도 축소');
      credit.lastElementChild.textContent=language?'Seoul':'서울특별시';
      const dark=tone==='night';
      theme.title=language?(dark?'Show light map':'Show night map'):dark?'밝은 지도로 보기':'밤 지도로 보기';
      theme.setAttribute('aria-label',theme.title);
    }
    let litKeys=new Set(),labelPen;
    function draw(){
      if(!snapshot||!host.clientWidth||!host.clientHeight)return;
      const focused=host.contains(document.activeElement)?document.activeElement?.dataset.key:null;
      pins.clearLayers();
      const {rows,selected}=snapshot;
      const rect=host.getBoundingClientRect();
      const width=host.clientWidth,height=host.clientHeight,wide=width>590;
      const blockers=[];
      const stage=host.parentElement;
      stage.toggleAttribute('data-tight',width<375);
      stage.toggleAttribute('data-slim',width<248);
      for(const part of stage.querySelectorAll('.zoom-tools,.back-center,.area-badge,.map-theme,.map-credit,.leaflet-control-scale,.map-guide')){
        if(!part.offsetWidth||!part.offsetHeight)continue;
        const b=part.getBoundingClientRect();
        blockers.push([Math.floor(b.left-rect.left)-3,Math.floor(b.top-rect.top)-3,
          Math.ceil(b.right-rect.left)+3,Math.ceil(b.bottom-rect.top)+3]);
      }
      const middle=map.latLngToContainerPoint(snapshot.center);
      if(snapshot.mode==='browse')blockers.push([middle.x-7,middle.y-7,middle.x+7,middle.y+7]);
      let home=null;
      if(snapshot.mode==='browse'||snapshot.personal){
        const stop=A.stations.find(row=>A.geo.distance(snapshot.center,[row[1],row[2]])<4);
        if(stop&&middle.x>=90&&middle.x<width-70&&middle.y>46&&middle.y<height-8){
          const compact=width<600;
          const half=EN()?Math.ceil(A.language.station(stop[0]).length*(compact?3.8:4.2)+(compact?3:17)):
            compact?Math.round(stop[0].length*6+4):Math.round(stop[0].length*7+17);
          const x=Math.round(middle.x-(compact?half+5:0)),y=Math.round(middle.y-(compact?23:29));
          home={name:stop[0],x,y,compact};
          blockers.push([x-half,y-12,x+half,y+12]);
        }
      }
      const projected=[];
      for(const item of rows){
        const point=map.latLngToContainerPoint(item.pt);
        if(point.x<0||point.y<0||point.x>width||point.y>height)continue;
        const priority=Number(item.mine||item.variant)*4+Number(item.open||item.expected)*2+Number(!!item.plus);
        projected.push({...item,priority,x:point.x,y:point.y-14});
      }
      const station=home?blockers.pop():null;
      const layout=snapshot.mode==='zone'&&snapshot.personal?A.pinLayout.comparison:A.pinLayout.plan;
      const plan=layout(projected,width,height,blockers,station);
      if(plan.station)blockers.push(station);else home=null;
      const groups=plan.groups;
      const boxes=[...blockers,...groups.map(g=>[g.x-22,g.y-22,g.x+22,g.y+22])];
      const stationSlot=[middle.x-48,middle.y-37,middle.x+48,middle.y+9];
      boxes.push(stationSlot);
      const nextLights=new Set();
      let ordinal=0;
      function namePosition(x,y,w,h){
        const space=Math.ceil(23+h/2);
        const offsets=[[0,space],[0,-space],[27+w/2,0],[-27-w/2,0],[w*.28,-space],[-w*.28,-space],[w*.28,space],[-w*.28,space],[w*.41,-space],[-w*.41,-space]];
        for(const [dx,dy] of offsets){
          const l=x+dx-w/2,t=y+dy-h/2,r=l+w,b=t+h;
          if(l<4||t<3||r>width-4||b>height-4)continue;
          if(boxes.some(a=>l<a[2]&&r>a[0]&&b>a[1]&&t<a[3]))continue;
          boxes.push([l,t,r,b]);
          return [dx,dy];
        }
        return null;
      }
      for(const g of groups){
        const item=g.items[0],multi=g.items.length>1;
        const tally=A.pinLayout.counts(g.items);
        const el=document.createElement('button');el.type='button';
        const promo=!multi&&snapshot.mode==='browse'&&item.dist<=snapshot.radius?api.mapArt?.(item):null;
        const late=item.expected?(EN()?'May stay open late':'연장 예상'):'';
        const marks=EN()?['Yours','What if','1 more']:['내 신청','비교 중','1명 더'];
        const flag=item.mine?marks[0]:item.variant?marks[1]:item.plus&&!item.info.startsWith(marks[2])?marks[2]:'';
        const text=multi?(EN()?'View '+g.items.length+' shops':g.items.length+'곳 모아 보기'):
          [item.name,promo?.label,flag,item.reason,item.info,EN()?A.language.station(item.zone):item.zone,late].filter(Boolean).join(' · ');
        el.className='geo-pin'+(multi?' multi':'')+(item.mine?' mine':item.variant?' variant':'')+(item.open?' lit':'')+(item.closed?' dim':'')+
          (item.expected?' expected':'')+(item.plus?' pivotal':'');
        if(tally.mixed)el.classList.add('mixed');
        el.dataset.key=item.key;el.dataset.ids=JSON.stringify(g.items.map(v=>v.key));
        el.setAttribute('aria-label',text);
        if(tally.mixed){
          const state=item.expected?'연장 예상':'연장';
          el.setAttribute('aria-label',tally.lit+'/'+tally.total+(EN()?' open late. See details':' · '+state+' · 모아 보기'));
        }
        const dx=item.x-g.x,dy=item.y+14-g.y;
        const anchor=[22+dx,22+dy];
        if(Math.abs(dx)>2||Math.abs(dy-14)>2){
          const tail=document.createElement('span');
          tail.className='pin-tail';
          tail.style.width=Math.hypot(dx,dy)+'px';
          tail.style.transform='rotate('+Math.atan2(dy,dx)+'rad)';
          el.append(tail);el.classList.add('moved');
        }
        const icon=document.createElement('span');icon.className='pin-disc';
        if(tally.mixed)icon.textContent=tally.lit+'/'+tally.total;
        else if(multi){icon.textContent=g.items.length+(EN()?'':'곳');if(!EN())icon.classList.add('pin-count');}
        else if(item.mine&&!item.closed)icon.innerHTML=api.symbol('check',21);
        else if(promo){
          el.classList.add('shop-promo');
          icon.innerHTML=promo.svg;
        }else icon.innerHTML=api.symbol(item.shop.trade,19);
        el.append(icon);
        if(item.expected||item.open){
          const ref=(item.open?'open:':'possible:')+item.key;
          nextLights.add(ref);
          if(!litKeys.has(ref)&&!document.activeElement?.matches(':focus-visible')){
            el.classList.add(item.open?'lighting':'previewing');
            icon.style.setProperty('--order',String(ordinal++));
          }
        }
        if(!multi&&(promo||wide||map.getZoom()>=16.25||item.priority)){
          const label=document.createElement('span');label.className='pin-label';
          const special=item.plus||item.mine||item.variant;
          let value=item.mine?'내 신청':item.variant?'비교 중':item.plus?'1명 더':item.name;
          if(EN())value=item.mine?'Yours':item.variant?'What if':item.plus?'1 more':item.name;
          // 충돌 여유를 실제 글꼴 폭으로 계산한다. 좁은 화면에서는 가게명을 먼저 남긴다.
          const states=promo?[item.name+' · '+promo.label,promo.label]:special?[item.name+' · '+value,item.name,value]:
            wide&&item.reason?[item.name+' · '+item.reason,item.name]:[item.name];
          const probe=labelPen||(labelPen=document.createElement('canvas').getContext('2d'));
          probe.font='650 '+(special?13:wide?14:12)+'px '+getComputedStyle(host).fontFamily;
          let target=null;
          for(const candidate of states){
            const span=Math.ceil(probe.measureText(candidate).width)+(promo?19:special?17:11);
            target=namePosition(g.x,g.y,span,special?25:21);
            if(target){value=candidate;break;}
          }
          if(target){
            label.textContent=value;
            // 이름표를 눌러도 핀과 같은 가게가 열린다. 가로 표시는 글자 폭과 무관하게
            // 표식에서 같은 간격을 두고, 세로 표시는 화살촉만 중심으로 향하게 한다.
            const [dx,dy]=target;
            const horizontal=dy===0;
            label.dataset.side=horizontal?(dx>0?'right':'left'):(dy>0?'below':'above');
            label.style.left=(22+(horizontal?Math.sign(dx)*27:dx))+'px';
            label.style.top=(22+dy)+'px';
            if(!horizontal&&dx)label.style.setProperty('--pin-nudge',(-dx)+'px');
            el.append(label);
          }else if(promo){
            // Never enlarge an undisclosed pin, even on a crowded or cropped map.
            el.classList.remove('shop-promo');
            icon.innerHTML=api.symbol(item.shop.trade,19);
          }
        }
        if(selected&&g.items.some(r=>r.key===selected))el.classList.add('chosen');
        L.DomEvent.disableClickPropagation(el);
        el.onclick=e=>{e.stopPropagation();multi?api.group(g.items):api.detail(item.key);};
        L.marker(item.pt,{keyboard:false,icon:L.divIcon({html:el,iconSize:[44,44],iconAnchor:anchor,className:'pin-wrap'}),
          riseOnHover:true,zIndexOffset:item.priority*300}).addTo(pins);
        if(focused&&g.items.some(i=>i.key===focused))el.focus({preventScroll:true});
      }
      const lamps=projected.filter(row=>row.open||row.expected).map(row=>[...row.pt,!!row.open]);
      base?.reserve?.(boxes.filter(b=>b!==stationSlot),home,lamps);
      litKeys=nextLights;
    }
    function place(force=false) {
      if(!snapshot||!host.clientWidth||!host.clientHeight)return;
      const {center:pt,radius,mode,stamp}=snapshot;
      // 아래 신청 바 때문에 지도가 줄어들면 같은 프레임에 배율과 핀을 다시 계산한다.
      // ResizeObserver는 나중에 오므로 이전 배율로 먼저 그리면 가게가 잠깐 한 핀에 묶인다.
      const size=host.clientWidth+'x'+host.clientHeight;
      if(oldSize!==size){force=true;oldSize=size;}
      syncing=true;
      map.invalidateSize({pan:false,animate:false});
      const id=stamp+':'+mode;
      if(force||lastView!==id){
        if(mode==='zone'&&snapshot.rows.length&&!snapshot.personal){
          const bounds=L.latLngBounds(snapshot.rows.map(r=>r.pt));
          map.fitBounds(bounds,{animate:false,paddingTopLeft:[36,Math.min(64,map.getSize().y*.25)],paddingBottomRight:[54,32],maxZoom:16.5});
        } else map.setView(pt,frameZoom(pt,radius),{animate:false});
        lastView=id;
      }
      circle.setLatLng(pt).setRadius(radius).setStyle({opacity:mode==='browse'?.76:0,fillOpacity:mode==='browse'?.035:0});
      center.setLatLng(pt);
      center.setOpacity(mode==='browse'?1:0);
      back.hidden=mode!=='browse';
      syncing=false;
      draw();
    }
    function moving(){
      if(syncing||!snapshot)return;
      const pt=map.getCenter();
      if(snapshot.mode==='browse'&&A.geo.distance(snapshot.center,[pt.lat,pt.lng])>4){
        api.move([pt.lat,pt.lng]);
      }else draw();
    }
    map.on('moveend',moving);
    map.on('click',e=>{
      if(snapshot?.mode==='browse')api.move([e.latlng.lat,e.latlng.lng],true);
    });
    const resize=()=>{
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        frame=0;
        const size=host.clientWidth+'x'+host.clientHeight;
        if(size!==oldSize)place(true);
      });
    };
    if('ResizeObserver' in window)new ResizeObserver(resize).observe(host);
    else window.addEventListener('resize',resize);
    return {
      paint(next){snapshot=next;updateLanguage();place();},
      select(key){
        for(const b of host.querySelectorAll('.geo-pin'))b.classList.toggle('chosen',!!key&&JSON.parse(b.dataset.ids).includes(key));
      },
      playJudge(j,opts){
        return new Promise(resolve=>{
          const timers=[];
          function stop(){timers.forEach(clearTimeout);resolve();}
          if(opts.reduced||opts.signal.aborted){stop();return;}
          opts.signal.addEventListener('abort',stop,{once:true});
          j.rounds.forEach((r,i)=>timers.push(setTimeout(()=>opts.onRound(i),400+i*370)));
          timers.push(setTimeout(()=>{opts.onOpen();stop();},Math.max(1280,480+j.rounds.length*380)));
        });
      }
    };
  }
  A.scene={mount(host){return A.finder.connect(mount,host);}};
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/charts.js */
// 보고서의 작은 그래프 두 개. 손으로 그린 SVG이고 폭이 바뀌면 다시 그린다.
// 가로축은 17시부터 24시까지(분), 저녁은 17~21시, 밤은 21~24시다.
(function (A) {
  const NS = 'http://www.w3.org/2000/svg';
  const SPAN = 420;
  const SPLIT = 240;
  const TOP = 30;
  const BOTTOM = 22;

  // 0부터 시작하는 눈금을 두세 칸으로 고른다. 칸 크기는 1, 2, 5의 10배수다.
  function niceScale(value) {
    const v = Number.isFinite(value) && value > 0 ? value : 1;
    let step = 1;
    for (let p = 1; p <= 1e12; p *= 10) {
      const hit = [1, 2, 5].map((k) => k * p).find((s) => s * 3 >= v);
      if (hit) { step = hit; break; }
    }
    const n = Math.max(2, Math.ceil(v / step));
    return { max: n * step, step };
  }

  // 12px 글자의 폭을 잰다
  let ctx = null;
  function measure(str, el) {
    if (!ctx) ctx = document.createElement('canvas').getContext('2d');
    ctx.font = '400 12px ' + getComputedStyle(el || document.body).fontFamily;
    return ctx.measureText(str).width;
  }

  // 세로축 숫자가 들어갈 왼쪽 폭. 두 그래프가 같은 값을 써서 시간축이 맞는다
  function gutter(labels, el) {
    return Math.ceil(Math.max(...labels.map((t) => measure(t, el)))) + 10;
  }

  function svg(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) if (attrs[k] !== null && attrs[k] !== undefined) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function text(parent, x, y, str, cls, anchor) {
    const t = svg('text', { x, y, class: cls, 'text-anchor': anchor || 'start' }, parent);
    t.textContent = str;
    return t;
  }

  // 글자 폭을 잰다. 화면에 없을 때는 글자 수로 어림한다.
  function widthOf(t) {
    let w = 0;
    try { w = t.getComputedTextLength(); } catch (e) { w = 0; }
    if (!w) w = [...t.textContent].reduce((s, c) => s + (/[0-9,.~ ]/.test(c) ? 7 : 12), 0);
    return w;
  }

  // 5분을 건너뛴 관측값은 이어 그리지 않는다. 21시 경계만 양쪽 선의 끝점으로 공유한다.
  function bandSegments(items) {
    const output=[];
    let segment;
    for(const it of items) {
      const part=it.m<SPLIT?'eve':'late';
      const adjacent=segment && it.m-segment.run[segment.run.length-1].m===5;
      if(!adjacent || part!==segment.part) {
        if(adjacent && it.m===SPLIT)segment.run.push(it);
        segment={part,run:[]};
        output.push(segment);
      }
      segment.run.push(it);
    }
    return output;
  }

  // 그래프 하나를 붙인다. spec은 update로 바꿀 수 있다.
  //  spec = { kind:'band'|'bars', label, gutter, yMax, step, items, means:{eve,late},
  //           text:{ unit, eve, late, mean(v), hidden, tick(v), clock(min) }, read(item) }
  //  band items: { m, lo, hi }   bars items: { m, v, gap }
  function mount(host, first) {
    let spec = first;
    let active = -1;
    let width = 0;
    let down = false;

    const wrap = document.createElement('div');
    wrap.className = 'ch';
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'group');
    const live = document.createElement('span');
    live.className = 'sr-only';
    live.setAttribute('aria-live', 'polite');
    const root = svg('svg', { class: 'ch-svg', 'aria-hidden': 'true', focusable: 'false' });
    const legend = document.createElement('div');
    legend.className='ch-legend';
    wrap.appendChild(root);
    wrap.appendChild(legend);
    wrap.appendChild(live);
    host.appendChild(wrap);

    const xOf = (m) => spec.gutter + (m / SPAN) * (width - spec.gutter);
    const center = (it) => (spec.kind === 'bars' ? it.m + 5 : it.m);

    // 그래프 밖의 범례는 글자 크기에 따라 자동으로 줄을 바꾼다.
    function geometry() {
      const base = width < 480 ? 176 : 200;
      const bottom = base - BOTTOM;
      const axis = base - 5;
      const y = (v) => bottom - (v / spec.yMax) * (bottom - TOP);
      return { h:base, bottom, axis, y };
    }

    function draw() {
      width = Math.round(wrap.clientWidth);
      if (!width) return;
      const g = geometry();
      const { h, bottom, axis, y } = g;
      root.setAttribute('viewBox', '0 0 ' + width + ' ' + h);
      root.setAttribute('width', width);
      root.setAttribute('height', h);
      root.textContent = '';
      wrap.setAttribute('aria-label', spec.label);

      // 눈금선과 세로축 숫자
      const grid = svg('g', { class: 'ch-grid' }, root);
      for (let v = 0; v <= spec.yMax + 1e-9; v += spec.step) {
        const yy = Math.round(y(v)) + 0.5;
        svg('line', { x1: spec.gutter, x2: width, y1: yy, y2: yy, class: v === 0 ? 'ch-base' : 'ch-line' }, grid);
        text(grid, spec.gutter - 6, yy + 4, spec.text.tick(v), 'ch-tick', 'end');
      }
      text(grid, spec.gutter - 6, 15, spec.text.unit, 'ch-unit', 'end');
      const sx = Math.round(xOf(SPLIT)) + 0.5;
      svg('line', { x1: sx, x2: sx, y1: TOP - 6, y2: bottom, class: 'ch-line' }, grid);
      text(grid, spec.gutter, axis, spec.text.clock(0), 'ch-tick');
      text(grid, xOf(SPLIT), axis, spec.text.clock(SPLIT), 'ch-tick', 'middle');
      text(grid, width, axis, spec.text.clock(SPAN), 'ch-tick', 'end');

      // 저녁과 밤의 이름표: 색과 글자를 함께 쓴다
      const parts = svg('g', { class: 'ch-parts' }, root);
      [['eve', 0], ['late', SPLIT]].forEach(([part, m]) => {
        const x0 = xOf(m) + (m ? 6 : 0);
        const one = svg('g', null, parts);
        svg('rect', { x: x0, y: 6, width: 10, height: 10, rx: 2, class: 'ch-key-' + part }, one);
        const t = text(one, x0 + 14, 15, spec.text[part], 'ch-part');
        one.dataset.x1 = x0;
        one.dataset.x2 = x0 + 14 + widthOf(t);
      });

      // 평균선은 띠 그래프에서는 선 아래에, 막대 그래프에서는 막대 위에 둔다
      const under = svg('g', { class: 'ch-means' }, root);
      const data = svg('g', { class: 'ch-data' }, root);
      const over = svg('g', { class: 'ch-means' }, root);
      const labels = svg('g', { class: 'ch-labels' }, root);
      const boxes = [];
      if (spec.kind === 'band') drawBand(data, y);
      else drawBars(data, y, bottom);
      const lines = meanLines(spec.kind === 'band' ? under : over, y, boxes);
      meanLabels(labels, lines, y, bottom, boxes);
      legend.replaceChildren();
      if (spec.kind==='bars') {
        const counts = [['missing','시각 미수신',spec.items.filter(t=>t.v===null).length],
          ['withheld','전 업종 비공개',spec.items.filter(t=>t.gap&&t.v!==null).length]];
        for(const [key,name,n] of counts){
          if(!n)continue;
          const note = document.createElement('span');
          note.className='ch-key-'+key;
          note.textContent=name+' '+n+'개';
          legend.appendChild(note);
        }
      }
      legend.hidden=!legend.childElementCount;
      drawCursor();
    }

    function drawBand(g, y) {
      for (const {part,run} of bandSegments(spec.items)) {
        if(run.length===1) {
          const point=run[0];
          svg('circle',{cx:xOf(point.m),cy:y((point.lo+point.hi)/2),r:2.5,class:'ch-key-'+part},g);
          continue;
        }
        const up = run.map((it) => xOf(it.m).toFixed(1) + ',' + y(it.hi).toFixed(1));
        const dn = run.slice().reverse().map((it) => xOf(it.m).toFixed(1) + ',' + y(it.lo).toFixed(1));
        svg('path', { d: 'M' + up.join('L') + 'L' + dn.join('L') + 'Z', class: 'ch-band-' + part }, g);
        const mid = run.map((it) => xOf(it.m).toFixed(1) + ',' + y((it.lo + it.hi) / 2).toFixed(1));
        svg('path', { d: 'M' + mid.join('L'), class: 'ch-mid-' + part }, g);
      }
    }

    function drawBars(g, y, bottom) {
      const slot = (width - spec.gutter) / (SPAN / 10);
      const bw = Math.max(2, Math.min(10, slot * 0.6));
      for (const it of spec.items) {
        const cx = xOf(it.m + 5);
        const part = it.m < SPLIT ? 'eve' : 'late';
        if (it.gap) {
          if(it.v===null)svg('path', {d:'M-1.8 -1.8 L1.8 1.8 M-1.8 1.8 L1.8 -1.8', transform:'translate('+cx.toFixed(1)+' '+(bottom-4)+')',class:'ch-missing'},g);
          else svg('circle', { cx: cx.toFixed(1), cy: bottom - 4, r: 2.25, class: 'ch-gap ch-withheld' }, g);
          continue;
        }
        if (!it.v) continue;
        const top = y(it.v);
        svg('rect', { x: (cx - bw / 2).toFixed(1), y: top.toFixed(1), width: bw.toFixed(1), height: (bottom - top).toFixed(1), class: 'ch-bar-' + part }, g);
      }
    }

    // 글자 상자가 그래프 값과 몇 번 겹치는지 센다. 띠 그래프는 옅은 띠가 아니라 진한 가운데 선만 센다
    // (띠는 평균선을 늘 가로지르므로 띠를 세면 글자가 21시 근처로 몰린다)
    function hits(box, y, bottom) {
      let n = 0;
      for (const it of spec.items) {
        const x = xOf(center(it));
        if (x < box.x1 - 4 || x > box.x2 + 4) continue;
        let top, low;
        if (spec.kind === 'band') { const mid = y((it.lo + it.hi) / 2); top = mid - 1.5; low = mid + 1.5; } else if (it.gap) { top = bottom - 8; low = bottom; } else { top = y(it.v || 0); low = bottom; }
        if (top < box.y2 + 2 && low > box.y1 - 2) n += 1;
      }
      return n;
    }
    const overlap = (a, b) => a.x1 < b.x2 + 6 && b.x1 < a.x2 + 6 && a.y1 < b.y2 + 2 && b.y1 < a.y2 + 2;

    // 자리마다 점수를 매겨 가장 낮은 곳에 글자를 둔다. 그래프 밖(10000)과 제 구간 밖(1000)은 거의 고르지 않고,
    // 다른 글자와 겹침(100), 값과 겹침(10), 자리 순서(cost) 순으로 따진다. 어느 자리든 하나는 고르므로 글자가 사라지지 않는다
    function place(t, w, candidates, y, bottom, boxes, lo, hi) {
      let best = null;
      for (const c of candidates) {
        const x1 = c.anchor === 'end' ? c.x - w : c.anchor === 'middle' ? c.x - w / 2 : c.x;
        const box = { x1, x2: x1 + w, y1: c.y - 11, y2: c.y + 2 };
        const outside = box.x1 < spec.gutter || box.x2 > width || box.y1 < TOP - 4 || box.y2 > bottom;
        const away = box.x1 < lo || box.x2 > hi;
        const score = (outside ? 10000 : 0) + (away ? 1000 : 0) + boxes.filter((b) => overlap(b, box)).length * 100 +
          hits(box, y, bottom) * 10 + c.cost;
        if (!best || score < best.score) best = { score, c, box };
      }
      t.setAttribute('x', best.c.x.toFixed(1));
      t.setAttribute('y', best.c.y.toFixed(1));
      t.setAttribute('text-anchor', best.c.anchor);
      boxes.push(best.box);
      return best.box;
    }

    // 저녁과 밤의 평균을 점선으로 긋는다. 선 자리도 글자가 피해 가도록 boxes에 넣는다
    function meanLines(g, y, boxes) {
      const ranges = { eve: [0, SPLIT], late: [SPLIT, SPAN] };
      const out = [];
      for (const part of ['eve', 'late']) {
        const v = spec.means[part];
        if (!Number.isFinite(v)) continue;
        const [a, b] = ranges[part];
        const yy = y(v);
        const line = { x1: (xOf(a) + 2).toFixed(1), x2: (xOf(b) - 2).toFixed(1), y1: yy.toFixed(1), y2: yy.toFixed(1) };
        // 흰 테두리는 띠 그래프에만 쓴다. 막대 위에 깔면 막대가 두 토막으로 보인다
        if (spec.kind === 'band') svg('line', Object.assign({ class: 'ch-mean-halo' }, line), g);
        svg('line', Object.assign({ class: 'ch-mean-' + part }, line), g);
        boxes.push({ x1: xOf(a) + 2, x2: xOf(b) - 2, y1: yy - 1, y2: yy + 1 });
        out.push({ part, v, a, b, yy });
      }
      return out;
    }

    // 평균값 글자는 제 구간(저녁 17~21시, 밤 21~24시) 안의 선 바로 위나 아래에만 둔다. 다른 구간으로 넘어가면
    // 어느 선의 값인지 헷갈린다. 저녁 글자는 왼쪽 끝부터, 밤 글자는 오른쪽 끝부터 찾아서 두 글자가 21시 근처에서 만나지 않게 한다
    function meanLabels(g, lines, y, bottom, boxes) {
      for (const l of lines) {
        const t = text(g, 0, 0, spec.text.mean(l.v), 'ch-note');
        const w = widthOf(t);
        const lo = xOf(l.a), hi = l.b >= SPAN ? width : xOf(l.b);
        const xa = lo + 4, xb = hi - 4;
        const near = l.part === 'eve' ? [xa, 'start'] : [xb, 'end'];
        const far = l.part === 'eve' ? [xb, 'end'] : [xa, 'start'];
        const spots = [near, [(xa + xb) / 2, 'middle'], far];
        const cands = [];
        spots.forEach(([x, anchor], i) => {
          cands.push({ x, y: l.yy - 5, anchor, cost: i * 2 });
          cands.push({ x, y: l.yy + 15, anchor, cost: i * 2 + 1 });
        });
        // 선이 바닥에 붙어 있고 바로 위에 '공개 안 됨' 표시가 줄지어 있을 때만 한 줄 더 위에 둔다(값 두 개와 겹치는 것보다 나쁘게 친다)
        spots.forEach(([x, anchor], i) => cands.push({ x, y: l.yy - 18, anchor, cost: 20 + i }));
        place(t, w, cands, y, bottom, boxes, lo, hi);
      }
    }

    // 고른 시각의 세로선과 읽은 값
    function drawCursor() {
      const old = root.querySelector('.ch-cursor');
      if (old) old.remove();
      const it = spec.items[active];
      const labels = [...root.querySelectorAll('.ch-parts > g')];
      labels.forEach((l) => l.classList.remove('ch-hide'));
      if (!it) { live.textContent = ''; return; }
      const { bottom, y } = geometry();
      const g = svg('g', { class: 'ch-cursor' }, root);
      const x = xOf(center(it));
      svg('line', { x1: x.toFixed(1), x2: x.toFixed(1), y1: TOP - 6, y2: bottom, class: 'ch-cursor-line' }, g);
      const part = it.m < SPLIT ? 'eve' : 'late';
      if (spec.kind === 'band') svg('circle', { cx: x.toFixed(1), cy: y((it.lo + it.hi) / 2).toFixed(1), r: 4, class: 'ch-dot-' + part }, g);
      else if (!it.gap) svg('circle', { cx: x.toFixed(1), cy: y(it.v || 0).toFixed(1), r: 4, class: 'ch-dot-' + part }, g);
      const str = spec.read(it);
      const rect = svg('rect', { y: 0, height: 22, rx: 6, class: 'ch-read-box' }, g);
      const t = text(g, 0, 16, str, 'ch-read');
      const w = widthOf(t) + 16;
      const left = Math.max(0, Math.min(width - w, x - w / 2));
      rect.setAttribute('x', left.toFixed(1));
      rect.setAttribute('width', w.toFixed(1));
      t.setAttribute('x', (left + 8).toFixed(1));
      // 읽은 값 상자에 반쯤 가려지는 이름표는 잠시 숨긴다
      labels.forEach((l) => { if (+l.dataset.x1 < left + w + 4 && +l.dataset.x2 > left - 4) l.classList.add('ch-hide'); });
      live.textContent = str;
    }

    function pick(clientX) {
      const r = wrap.getBoundingClientRect();
      const px = clientX - r.left;
      let best = -1, dist = Infinity;
      spec.items.forEach((it, i) => {
        const d = Math.abs(xOf(center(it)) - px);
        if (d < dist) { dist = d; best = i; }
      });
      if (best !== active) { active = best; drawCursor(); }
    }

    const onDown = (e) => { down = true; pick(e.clientX); };
    const onMove = (e) => { if (e.pointerType === 'mouse' || down) pick(e.clientX); };
    const onUp = () => { down = false; };
    const onLeave = (e) => { down = false; if (e.pointerType === 'mouse' && document.activeElement !== wrap) { active = -1; drawCursor(); } };
    const onKey = (e) => {
      const last = spec.items.length - 1;
      let next = active;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = active < 0 ? 0 : Math.min(last, active + 1);
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = active < 0 ? last : Math.max(0, active - 1);
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = last;
      else if (e.key === 'Escape' && active >= 0) next = -1;
      else return;
      e.preventDefault();
      active = next;
      drawCursor();
    };
    const onBlur = () => { active = -1; drawCursor(); };
    wrap.addEventListener('pointerdown', onDown);
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerup', onUp);
    wrap.addEventListener('pointercancel', onUp);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('keydown', onKey);
    wrap.addEventListener('blur', onBlur);

    let frame = 0;
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (wrap.isConnected && Math.round(wrap.clientWidth) !== width) draw();
      });
    }) : null;
    if (ro) ro.observe(wrap);
    draw();

    return {
      update(next) {
        spec = next;
        if (active >= spec.items.length) active = -1;
        draw();
      },
      select(i) { active = i; drawCursor(); },
      destroy() {
        if (ro) ro.disconnect();
        if (frame) cancelAnimationFrame(frame);
        wrap.remove();
      }
    };
  }

  A.charts = { niceScale, gutter, mount, bandSegments, SPAN, SPLIT };
  if (typeof module !== 'undefined') module.exports = A.charts;
})(globalThis.Alley = globalThis.Alley || {});

;

/* js/pilot.js */
// 가상 시범 내역과 시연용 계산기. 회원·방 정보나 실제 결제 건수를 변경하지 않는다.
(function(A){
  function forecast(cost, count, pct) {
    if (!cost?.ready || !Number.isSafeInteger(count) || count < 0 ||
        !Number.isSafeInteger(pct) || pct < 10 || pct > 60) return null;
    const payments = Math.round(count * pct / 100);
    return { payments, balance: payments * cost.left - cost.wageMax,
      needed: Math.ceil(cost.needMax * 100 / pct) };
  }
  function assess(part, all, goal) {
    if (![part,all,goal].every(Number.isSafeInteger) || part < 0 ||
        all < 1 || part > all || goal < 0 || goal > 100) return null;
    return part * 100 >= all * goal;
  }

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function btn(cls,text,run){
    const b=el('button',cls,text);
    b.type='button';
    b.addEventListener('click',run);
    return b;
  }
  const note = text => el('p','pilot-note',text);
  // 같은 결정 화면 안에서 언어를 바꿔도 시연 도장은 유지한다. 브라우저 저장소에는 기록하지 않는다.
  const demoStamps=new WeakMap();
  function visit(parent, shop, zone, opened, result, id, onVisit) {
    parent.replaceChildren();
    const en=!!A.language?.english;
    const word=(ko,eng)=>en?eng:ko;
    if (!opened) {
      const more=el('details','visit-other');
      more.append(el('summary',null,word('아직 갈 곳을 찾고 있나요?','Still looking for a place?')),
        note(word(zone+' 주변에서 밤늦게 갈 수 있는 곳을 찾아보세요. 영업시간과 마지막 주문은 매장에 먼저 확인해 주세요.',
          'Find a real cafe near '+(en?A.language.station(zone):zone)+'. Check opening hours and last orders with the shop.')));
      const link=el('a','visit-link',word('네이버 지도에서 심야 카페 찾기','Find a late cafe on Naver Map'));
      link.href='https://map.naver.com/p/search/'+encodeURIComponent(zone+' 심야 카페');
      link.target='_blank';
      link.rel='noopener noreferrer';
      more.append(link,note(word('인터넷 연결이 필요해요. 다른 예시 가게는 신청을 바꿔 볼 수 있어요.','Internet required. You can also try another demo shop.')));
      parent.append(more);
      return;
    }
    let step=demoStamps.get(result)||0;
    const line=note('');
    line.setAttribute('role','status');
    const button=btn('visit-step','',e=>{
      if(e.detail>1 || step===2)return;
      step++;
      if(result)demoStamps.set(result,step);
      if(step===2&&id)A.discovery.activity.arrive(zone+'/'+id);
      paint();
      if(step===2)onVisit?.();
    });
    function paint(){
      if(step===0){
        button.textContent=word('지금 출발해요','I’m on my way');
        line.textContent=word('가게에 갈 수 있다면 출발을 알려 주세요. 체험용이에요.','Try checking in. This is a demo.');
      }else if(step===1){
        button.textContent=word('도착 QR 체험','Simulate check-in');
        line.textContent=word(shop+'에 도착했다면 눌러 보세요. 실제 QR 인증은 생략해요.','Imagine you are at '+shop+'. No QR scan is needed.');
      }else{
        button.textContent=word('방문 도장 1개','1 demo stamp');
        button.setAttribute('aria-disabled','true');
        line.textContent=word('이번 창의 체험이에요. 실제 방문이나 결제로 집계하지 않아요.','Done. No visit or payment was recorded.');
      }
    }
    paint();
    parent.append(button,line);
    const route=A.finder?.walkingTo?.(zone,id,shop);
    if(route)parent.append(route);
  }

  function rates(cost,count,initial,report,onChange) {
    const box=el('div','pilot-rates');
    const label=el('p','rate-heading');
    const ctrl=el('div','rate-options');
    const desc=el('p','rate-out');
    desc.setAttribute('role','status');
    const slider=el('input','rate-slider');
    Object.assign(slider,{type:'range',min:'10',max:'60',step:'5'});
    slider.setAttribute('aria-label','신청한 사람 중 결제할 비율');
    ctrl.setAttribute('role','group');
    ctrl.setAttribute('aria-label','결제할 사람의 비율 선택');
    const buttons=[20,30,50].map(p=>btn('rate-choice',p+'%',()=>draw(p)));
    ctrl.append(...buttons);
    box.append(label,ctrl);
    if(report)box.append(slider);
    box.append(desc);
    slider.addEventListener('input',()=>draw(Number(slider.value)));
    function draw(p) {
      const f=forecast(cost,count,p);
      if(!f)return;
      onChange(p,f);
      slider.value=p;
      slider.setAttribute('aria-valuetext',p+'퍼센트');
      label.textContent=(report?'다음에 ':'')+'신청한 사람 중 '+p+'%가 결제하면';
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String([20,30,50][i]===p)));
      const money=A.copy.won(Math.abs(f.balance))+(f.balance<0?' 부족':' 남음');
      desc.textContent='신청 '+count+'건 중 '+f.payments+'명 결제 예상 · '+money+
        '\n이 비율이 이어지면 다음에는 신청 '+A.copy.num(f.needed)+'건이 필요해요.'+
        (f.needed>A.suggest.MAX_PLEDGES?' 시연 한도 20건을 넘어요.':'');
      desc.classList.toggle('rate-risk',f.balance<0);
    }
    draw(initial);
    box.append(note('한 명이 한 번 결제한다고 보고 인원은 반올림해요. '+(report?'위 가상 정산은 그대로예요.':'조건은 아래에서 직접 적용해요.')));
    return box;
  }

  function dashboard(){return A.costView.dashboard();}
  A.pilot={stamped:j=>demoStamps.get(j)===2,forecast,assess,visit,rates,dashboard};
  if(typeof module!=='undefined')module.exports=A.pilot;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/economics.js */
// 손익 비교 전용. 결정 상태, 결제 수, 신청을 변경하지 않는다.
// 금액 단위는 원, cost와 fee의 단위는 0.01%p, 방문율은 백분율 정수다.
(function(A){
  'use strict';
  const S=A.suggest || (typeof require==='function' && require('./suggest.js'));
  const inRange=(n,a,b)=>Number.isSafeInteger(n) && n>=a && n<=b;
  function parse(value,percent=false){
    const text=String(value??'').trim();
    if(!/^(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?$/.test(text)) return null;
    const [whole,part]=text.replace(/,/g,'').split('.');
    if(!percent && part!==undefined) return null;
    const n=percent? Number(whole)*100+Number((part||'').padEnd(2,'0')):Number(whole);
    return Number.isSafeInteger(n)?n:null;
  }
  function defaults(my) {
    const base=S.calc(my);
    if(!base.ready)return null;
    return {ticket:base.ticket,cost:Math.round(base.costRate*10000),fee:0,extra:0,
      rate:S.HOURLY_WAGE,people:my.people===1 || my.people===2 ? my.people:S.TRADES[my.trade].people,
      premium:my.big===true && my.stayer==='staff'};
  }
  const limits={ticket:[S.TICKET_MIN,S.TICKET_MAX],cost:[0,9500],fee:[0,10000],extra:[0,10000000],rate:[S.HOURLY_WAGE,1000000]};
  function quote(p,paid,visitPct){
    if(!p || !inRange(paid,0,100000) || !inRange(visitPct,1,100) ||
       !inRange(p.people,1,2) || typeof p.premium!=='boolean' ||
       Object.entries(limits).some(([k,[a,b]])=>!inRange(p[k],a,b)))return null;
    const labor=S.wagesOf(p.people,p.premium,p.rate).max;
    const fixed=labor+p.extra;
    const fee=Math.round(p.ticket*p.fee/10000);
    const unit=S.leftOf(p.ticket,p.cost/10000)-fee;
    const need=unit>0?Math.ceil(fixed/unit):null;
    const target=need===null?null:Math.ceil(need*100/visitPct);
    return {fee,labor,fixed,unit,need,target,net:paid*unit-fixed};
  }

  // 사장님 시간값을 기준으로 23:30까지 남는 경우만 비교한다.
  // 고용 형태나 연장근무를 시간대만으로 추정하지 않는다.
  function closing(p,hour,pct) {
    if (!inRange(hour,20,22) || p?.premium!==false) return null;
    const base=quote(p,0,pct);
    if (!base) return null;
    const minutes=23*60+30-hour*60, lead=hour*60-(20*60+30);
    const labor=Math.ceil(p.people*p.rate*minutes/60);
    const fixed=labor+p.extra;
    const need=base.unit>0?Math.ceil(fixed/base.unit):null;
    return {minutes,lead,labor,need,
      target:need===null?null:Math.ceil(need*100/pct),
      net:need===null?null:need*base.unit-fixed};
  }

  // 성수역 예시 카페와 같은 조건을 갖는 가게가 같은 날 같은 수의 결제를 받는 단순 비교.
  // 옮겨온 기존 결제는 순증에서 뺀다. 이용료는 상인회가 한 번 지불한다.
  function districtExample(){
    // 매달 4번, 12개월 제안하고 절반 성사. 8주 무료 시범의 실측값이 아니다.
    return {won:4000000,nights:4*12/2,shops:5,paid:3,shifted:0,extra:0};
  }
  function scope(input){
    if(!input)return null;
    const {won,nights,shops,paid,shifted,extra}=input;
    if(!inRange(won,0,1e9) || !inRange(nights,0,365) || !inRange(shops,0,1000) ||
      !inRange(paid,0,1e6) || !inRange(shifted,0,paid) || !inRange(extra,0,1e7))return null;
    const q=quote({...defaults({trade:'cafe',people:1,stayer:'owner'}),extra},paid-shifted,30);
    const perStore=q.net,collective=shops*perStore;
    const annual=collective*nights,delta=annual-won;
    const unitNights=nights*shops;
    const breakEven=unitNights?Math.ceil((won+unitNights*q.fixed)/(unitNights*q.unit)):null;
    // 옮겨온 결제는 순증이 아니므로 목표 신청을 정할 때 따로 더한다.
    const pledges=breakEven===null?null:[30,50].map(rate=>Math.ceil((breakEven+shifted)*100/rate));
    return {nightly:nights?won/nights:null,perStore,collective,annual,delta,breakEven,pledges,unit:q.unit,fixed:q.fixed};
  }
  const goals=[50,50,70,60];
  function decide({values,resident,costs,budget}={}){
    const valid=Array.isArray(values) && values.length===4 &&
      values.every(row=>Array.isArray(row) && row.length===2 &&
        inRange(row[1],1,99999) && inRange(row[0],0,row[1])) &&
      values[0][1]===16 && values[0][0]>0 && values[2][1]<=20 &&
      values[3][1]<=20 && values[2][1]<=values[3][1];
    const pass=valid?values.filter(([n,all],i)=>n*100>=all*goals[i]).length:null;
    let choice='verify';
    if(resident==='complaint')choice='rest';
    else if(!valid)choice='invalid';
    else if(costs==='missing')choice='incomplete';
    else if(budget==='blocked')choice='hold';
    else if(pass!==4)choice='improve';
    else if(resident==='clear' && costs==='full' && budget==='allowed')choice='review';
    return {choice,pass};
  }
  // 시간값 분담 모형. 이 금액은 승인·결제·매출에 쓰지 않는다.
  // 설정된 노동 조건은 그 소유 가게에만 적용한다. 나머지는 각 업종 기본 인원이다.
  function deposit(shop,my){
    if(!shop||!S.isTrade(shop.trade)||!inRange(shop.m,1,S.MAX_PLEDGES))return null;
    const own=shop.mine===true&&my;
    const people=own&&inRange(my.people,1,2)?my.people:S.TRADES[shop.trade].people;
    const premium=!!own&&my.big===true&&my.stayer==='staff';
    const fixed=S.wagesOf(people,premium).max;
    return {fixed,minimum:shop.m,amount:Math.ceil(fixed/(shop.m*500))*500};
  }
  function depositState(event){
    if(event==='verifiedNoShow')return 'withhold';
    return ['before','closed','arrived'].includes(event)?'refund':'pending';
  }
  A.economics={deposit,depositState,parse,defaults,limits,quote,closing,districtExample,scope,goals,decide};
  if(typeof module!=='undefined')module.exports=A.economics;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/deposit-view.js */
// Reservation conditions are explanatory only. No payment fields, collection or storage.
(function(A){
  'use strict';
  const ko=(a,b)=>A.language?.english?b:a;
  const won=n=>ko(n.toLocaleString('ko-KR')+'원','₩'+n.toLocaleString('en-US'));
  const E=A.economics;
  function line(p){
    if(!p)return ko('실제 결제 없음','No charge');
    return ko('예약금 예시 '+won(p.amount),'Example deposit '+won(p.amount));
  }
  function terms(p){
    return line(p)+ko(' · 실제 결제 없음. 일행도 한 명씩 신청해요. 저녁 8시 30분 전 취소·변경, 미연장, 도착 시 전액 반환하는 안이에요. 무단 불참이 확인된 사람만 돌려받지 못해요. 미확인은 보류해요.',
      ' · No charge. One request per person, even in a group. Full return for changes or cancellations before 8:30 pm, no extension or confirmed arrival. Only a verified individual no-show would forfeit it. Missing records stay pending.');
  }
  function status(p,event){
    if(!p)return '';
    const type=E.depositState(event);
    const reason=event==='before'?ko('마감 전 취소','Canceled in time'):
      event==='closed'?ko('영업 미연장','No extension'):
      event==='arrived'?ko('도착 확인','Checked in'):ko('무단 불참 확인','Verified no-show');
    const outcome=type==='refund'?ko('전액 반환','Full return'):ko('미반환','No return');
    return line(p)+' · '+(type==='pending'?ko('도착 확인 대기','Awaiting check-in'):reason+' · '+outcome)+ko(' · 실제 결제 없음',' · No charge');
  }
  function explanation(p){
    if(!p)return '';
    return ko('90분 시간값 '+won(p.fixed)+'을 최소 '+p.minimum+'명으로 나누고 500원 단위로 올렸어요. 전원이 무단 불참한 경우의 시간값만 고려했어요. 시범 운영안에서는 저녁 8시 20분에 일행도 한 명씩 다시 확인하고, 8시 30분에는 오겠다고 답한 인원만 세요. 미응답은 무료 취소로 처리해요. 결정 뒤 여러 명이 빠지면 준비량을 줄이고, 안내한 영업시간은 지켜요.',
      '90 minutes of time ('+won(p.fixed)+') divided by '+p.minimum+' requests, rounded up to ₩500. This only models time cost if everyone fails to show. Proposed pilot: reconfirm each person at 8:20 pm. At 8:30 pm count only replies confirming attendance. No reply means free cancellation. After confirmation, reduce preparation if several guests drop out and honour the posted hours.');
  }
  A.depositView={line,terms,status,explanation};
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/economics-view.js */
// 보고서의 선택형 비용 비교. 입력은 이 화면에 머무는 동안에만 남는다.
(function(A){
  'use strict';
  const E=A.economics;
  const won=n=>A.copy.won(n);
  const num=n=>A.copy.num(n);
  function make(tag,cls,text) {
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text!==undefined)node.textContent=text;
    return node;
  }
  const note=text=>make('p','plan-note',text);
  function button(cls,text,fn) {
    const b=make('button',cls,text);
    b.type='button';
    b.addEventListener('click',fn);
    return b;
  }
  function fold(cls,title){
    const panel=make('details',cls);
    panel.append(make('summary','',title));
    return panel;
  }
  function live(cls){
    const p=make('div',cls);
    p.setAttribute('role','status');
    p.setAttribute('aria-atomic','true');
    return p;
  }
  const money=n=>n===0?'차액 0원':won(Math.abs(n))+(n<0?' 부족':' 남음');

  function estimator(s,my,paid){
    const initial=E.defaults(my);
    const record=s.costDraft??={};
    const panel=fold('cost-fold','우리 가게 비용으로 비교');
    panel.open=!!record.open;
    panel.addEventListener('toggle',()=>{record.open=panel.open;});
    const body=make('div','cost-body');
    const inputs=make('div','cost-grid'), buttons=make('div','cost-actions');
    const figures=live('cost-example'),out=make('strong','cost-out'),calc=make('p','cost-line'),target=make('p','cost-target');
    const config=[
      ['extra','하루 추가 운영비','원','전기·난방 등'],
      ['fee','결제 수수료율','%','결제액 기준'],
      ['ticket','평균 결제 금액','원','부가세 포함'],
      ['cost','원가 비율','%','부가세 제외 후 적용'],
      ['rate',my.stayer==='owner'?'1인당 시간값':'1인당 시급','원','1시간 기준']
    ];
    const fields=config.map(([name,label,unit,info])=>{
      const percent=unit==='%';
      const caption=make('label','cost-field'),hint=make('span','cost-hint',info);
      const control=make('span','cost-control'),input=make('input','cost-'+name);
      const start=percent?String(initial[name]/100):String(initial[name]);
      input.type='text';input.autocomplete='off';
      input.inputMode=percent?'decimal':'numeric';
      input.setAttribute('aria-label',label+' '+(percent?'퍼센트':'원'));
      input.value=record[name]??start;
      input.addEventListener('input',()=>{record[name]=input.value;draw();});
      control.append(input,make('span','cost-unit',unit));
      caption.append(make('span','cost-label',label),control,hint);
      inputs.append(caption);
      return {name,label,info,hint,input,start,percent};
    });
    // 이 표는 위 정산이나 필요한 신청을 바꾸지 않는 비교다. 직원의 근무표는 추정하지 않는다.
    const horizon=make('section','closing-window');
    horizon.hidden=my.stayer!=='owner';
    const options=make('div','close-choices'), summary=live('close-summary');
    options.setAttribute('role','group');
    options.setAttribute('aria-label','가게의 평소 마감 시각');
    const hours=[20,21,22];
    const toggles=hours.map(hour=>button('close-choice',hour+'시',()=>{
      record.closing=hour;draw();
    }));
    options.append(...toggles);
    horizon.append(make('h3','close-title','평소 몇 시에 닫으세요?'),
      make('p','close-caption','밤 11시 30분까지 더 열 때 필요한 신청을 비교해요.'),options,summary);
    function compareTime(p,pct){
      if(horizon.hidden)return;
      const hour=record.closing||22;
      toggles.forEach((el,i)=>el.setAttribute('aria-pressed',String(hours[i]===hour)));
      const plan=E.closing(p,hour,pct);
      if(!plan){summary.textContent='아래의 가게 비용을 확인해 주세요.';return;}
      const limit=plan.target>A.suggest.MAX_PLEDGES?' (시연 한도 20건 초과)':'';
      const first=make('strong','close-cost',plan.need===null?'결제 한 건에 남는 돈이 없어요.':
        '결제 '+num(plan.need)+'건, 신청 '+num(plan.target)+'건 필요'+limit);
      const tail=make('p','closing-lead',plan.lead<0?
        '저녁 8시 30분에 정하면 마감보다 '+(-plan.lead)+'분 늦어요.':
        '저녁 8시 30분에 정하면 마감까지 '+plan.lead+'분 남아요.');
      const value=make('p','close-terms',plan.minutes+'분 시간값 '+won(plan.labor)+' · 결제 비율 '+pct+'% 가정');
      if(p.extra||p.fee)value.textContent+=' · 설정한 추가 비용과 수수료 반영';
      summary.classList.toggle('is-late',plan.lead<0);
      summary.replaceChildren(first,value,tail);
    }
    function draw() {
      const pct=s.pct||30, p={...initial},bad=[];
      for(const f of fields){
        const [min,max]=E.limits[f.name];
        const value=E.parse(f.input.value,f.percent);
        const ok=value!==null && value>=min && value<=max;
        const spec=f.percent ? (min/100)+'~'+(max/100)+'%' : num(min)+'~'+won(max);
        f.input.setAttribute('aria-invalid',String(!ok));
        f.hint.textContent=ok?f.info:spec+' 입력';
        if(!ok)bad.push(f.label);
        p[f.name]=value;
      }
      compareTime(p,pct);
      const q=E.quote(p,paid,pct);
      figures.classList.toggle('is-loss',!q || q.net<0);
      out.textContent=!q?'입력값을 확인해 주세요':paid+'명 결제 시 '+money(q.net);
      calc.textContent=!q?bad.join(' · ')+' 입력 범위를 확인해 주세요.':
        '한 건에 '+won(q.unit)+' × '+paid+'건 − '+won(q.fixed);
      target.textContent=!q?'':q.need===null?'수수료와 원가를 빼면 한 건당 남는 돈이 없어요.':
        '필요한 결제 '+num(q.need)+'건 · 결제 비율 '+pct+'%라면 신청 '+num(q.target)+'건'+
        (q.target>A.suggest.MAX_PLEDGES?' (20건 초과)':'');
    }
    if(my.trade==='cafe'){
      buttons.append(button('cost-drinks','음료점 원가 38.9% 적용',()=>{
        const cost=fields.find(f=>f.name==='cost');
        cost.input.value=record.cost='38.9';draw();
      }));
    }
    buttons.append(button('cost-reset','기본값 복원',()=>{
      for(const f of fields){f.input.value=f.start;delete record[f.name];}
      delete record.closing;draw();
    }));
    inputs.append(note('90분 동안 '+initial.people+'명'+(initial.premium?' · 야간과 연장근로가 겹쳐 시급의 두 배를 적용한 예시예요.':'의 시간값을 반영해요.')));
    figures.append(out,calc,target);
    body.append(note('신청한 사람 중 결제할 비율을 골라 보세요. 추가 비용은 가게 한 곳이 하루에 쓰는 돈이에요. 빈칸은 0원으로 보지 않아요.'),inputs,buttons,figures,
      note('건당 부가세를 제외한 금액에서 원가를 빼고, 결제액 기준 수수료를 빼요. 1인 시급은 2027년 시범 기준이에요.'));
    if(my.trade==='cafe')body.append(note('2025 외식업체 경영실태조사 표 3-16-1의 전체 비중은 40.7%, 비알코올 음료점업은 38.9%예요. 실제 매장의 추가 원가는 다를 수 있어요.'));
    body.append(note('위 정산과 결정은 바뀌지 않아요. 여기 넣은 금액은 저장하거나 공유하지 않아요.'));
    panel.append(body);
    draw();
    return {panel,horizon,draw};
  }

  // 가게별 시간값과 상권의 이용료를 구분한다. 0회 성사 시 연간 차액만 표시한다.
  function district(){
    const panel=fold('district-model','상권 이용료를 감당할 수 있을까요?');
    const settings=E.districtExample;
    let state=settings();
    const grid=make('div','district-grid');
    const groups=[];
    function group(key,label,options,unit,scale=1){
      const wrap=make('div','plan-choice'),g=make('div','plan-options zone-'+key);
      g.setAttribute('role','group');g.setAttribute('aria-label',label);
      g.style.setProperty('--picks',options.length);
      for(const x of options){
        const b=button('plan-option',x+unit,()=>{state[key]=x*scale;draw();});
        b.dataset.value=x;
        g.append(b);groups.push([key,x*scale,b]);
      }
      wrap.append(make('span','plan-label',label),g);
      grid.append(wrap);
    }
    group('won','상권당 연 이용료',[300,400,500],'만 원',10000);
    group('nights','1년에 함께 연 밤',[0,12,24,48],'회');
    group('shops','함께 연 가게',[5,8,10],'곳');
    group('paid','한 가게의 결제 건수',[3,4,5,6,7],'건');
    const options=make('div','plan-check');
    function toggle(key,label,amount){
      const wrap=make('label');
      const input=make('input','zone-'+(key==='shifted'?'shift':'extra'));
      input.type='checkbox';
      input.addEventListener('change',()=>{state[key]=input.checked?amount:0;draw();});
      wrap.append(input,make('span','',label));options.append(wrap);
      return input;
    }
    const shift=toggle('shifted','가게마다 1건은 낮에 쓸 돈을 밤에 썼어요',1);
    const extra=toggle('extra','가게마다 운영비 2,000원 추가',2000);
    const result=live('district-frame'),title=make('strong','district-sum');
    const fee=make('div','scope-one'),made=make('div','scope-one');
    const year=make('div','scope-one');
    const explanation=make('p','scope-equation'),target=make('p','scope-target');
    const line=(host,name,n)=>{
      host.replaceChildren(make('span','',name),make('strong','',n===null?'산출 불가':won(n)));
    };
    function draw(){
      groups.forEach(([key,x,b])=>b.setAttribute('aria-pressed',String(state[key]===x)));
      const r=E.scope(state);
      title.textContent='연간 '+money(r.delta);
      result.classList.toggle('is-loss',r.delta<0);
      line(fee,'연장한 밤당 이용료',r.nightly);
      line(made,'하룻밤 '+state.shops+'곳이 남긴 돈',state.nights?r.collective:null);
      line(year,'이용료를 빼기 전 연간 합계',state.nights?r.annual:null);
      explanation.textContent=state.nights?
        '이용료까지 내려면 매회 '+state.shops+'곳 합계로 새 결제 '+Math.ceil((state.won+state.nights*state.shops*r.fixed)/(state.nights*r.unit))+'건이 필요해요. 모든 가게가 같은 수를 받으면 가게마다 '+r.breakEven+'건이에요.':
        '함께 연 밤이 없어도 연간 이용료를 낸다고 봤어요.';
      target.hidden=!r.pledges;
      target.textContent=r.pledges?
        '가게마다 신청한 사람 중 30%가 결제하면 '+r.pledges[0]+'건, 50%면 '+r.pledges[1]+'건의 신청이 필요해요.'+
        (r.pledges[0]>20?' 30%에서는 가게당 목표 한도 20건을 넘어요.':''):'';
    }
    const reset=button('zone-reset','비교값 복원',()=>{
      state=settings();shift.checked=extra.checked=false;draw();
    });
    result.append(title,fee,made,year,explanation,target);
    panel.append(note('월 4회 제안하고 절반이 열리면 1년에 24회예요. 예시 카페처럼 90분 더 여는 가게들로 계산해요.'),
      grid,options,result,reset,
      note('결제 1건당 '+won(E.scope(state).unit)+'에서 시작해 가게마다 시간값 '+won(E.scope(state).fixed)+'과 선택한 운영비를 빼요. 함께 연 가게의 합계에 연장 횟수를 곱하고 상인회나 자치구의 이용료를 한 번 빼요.'),
      note('시연용 비교입니다. 기존 소비 이동과 추가 운영비는 선택한 만큼만 반영해요. 그 밖의 비용과 행정 편익은 빠져 있어요. 실제 증가는 별도 비교가 필요해요.'));
    draw();
    return panel;
  }
  function dashboard(){
    const box=make('section','pilot-panel');
    const score=make('div','pilot-score'),top=live('check-live'),next=make('p','pilot-next');
    top.append(score,next);
    const table=make('div','pilot-table');
    // 2개 상권이 각 8회를 제안. 8번에 5곳씩, 한 곳에 10건이면 열린 가게의 신청은 400건.
    const rows=[
      ['함께 연 밤',8,16,'점등한 횟수 / 제안한 횟수. 쉬는 날도 포함해요.'],
      ['도착한 손님',120,400,'도착한 수 / 연 가게에 한 신청 수'],
      ['손해 없는 가게',14,20,'누적 연장 손익이 0원 이상인 가게 / 한 번이라도 연 가게'],
      ['다시 참여한 가게',12,20,'다시 참여한 가게 / 처음 참여한 가게']
    ];
    const metrics=rows.map(([name,n,total,why],i)=>{
      const row=make('div','pilot-line'),values=make('div','pilot-values');
      const result=make('span','pilot-grade');
      function field(label,value,locked) {
        const input=make('input');
        Object.assign(input,{type:'number',inputMode:'numeric',min:'0',max:String(i===0?16:i===1?99999:20),step:'1',value,readOnly:locked});
        input.setAttribute('aria-label',name+' '+label);
        input.addEventListener('input',refresh);
        return input;
      }
      const part=field('해당 수',n,false),all=field('전체 수',total,i===0);
      values.append(part,make('span','','/'),all,result);
      row.append(make('strong','',name+' · 목표 '+E.goals[i]+'%'),values,note(why));
      table.append(row);
      return {part,all,result};
    });
    const guards=make('div','guard-grid');
    const pending=[
      ['resident','주민 민원',['clear','접수 없음'],['complaint','민원 접수']],
      ['costs','기록과 추가 비용',['full','모두 반영'],['missing','누락 있음']],
      ['budget','예산 집행 가능성',['allowed','확인함'],['blocked','집행 불가']]
    ];
    const fields=pending.map(([id,label,yes,no])=>{
      const wrap=make('label'),select=make('select','guard-'+id);
      for(const [value,text] of [['unknown','확인 전'],yes,no])select.append(new Option(text,value));
      select.addEventListener('change',refresh);
      wrap.append(make('span','',label),select);
      guards.append(wrap);
      return {id,select};
    });
    function refresh(){
      const values=metrics.map(({part,all,result},i)=>{
        const n=part.valueAsNumber,d=all.valueAsNumber,goal=E.goals[i];
        const ok=!part.validity.valid || !all.validity.valid ? null : A.pilot.assess(n,d,goal);
        result.textContent=ok===null?'수치 확인':Math.floor(n*1000/d)/10+'% '+(ok?'달성':'미달');
        result.dataset.pass=String(ok);
        part.setAttribute('aria-invalid',String(ok===null));
        all.setAttribute('aria-invalid',String(ok===null));
        return [n,d];
      });
      const status=Object.fromEntries(fields.map(({id,select})=>[id,select.value]));
      const verdict=E.decide({values,...status});
      top.dataset.verdict=verdict.choice;
      const pass=verdict.pass;
      const failed=values.findIndex(([n,d],i)=>n*100<d*E.goals[i]);
      score.textContent=pass===null?'수치 확인이 필요해요':pass+' / 4 달성';
      const hint={
        rest:'민원을 접수한 골목은 다음 제안일에 쉬고 구청에 알려요.',
        invalid:'분모와 입력값을 확인해 주세요. 20곳 안에서 실제로 연 가게 수는 참여 수를 넘을 수 없어요.',
        incomplete:'빠진 밤과 추가 비용을 먼저 기록해요. 누락이 있으면 판단을 보류해요.',
        hold:'예산 집행이 어려워 유료 제안은 보류해요.',
        verify:'주민 민원, 비용 기록, 예산 집행 여부를 확인해 주세요.',
        review:'유료 제안 검토 단계예요. 실제 추가 결제와 지불 의사를 먼저 확인해요.'
      };
      if(verdict.choice==='improve' && failed>=0){
        const [got,all]=values[failed],need=Math.ceil(all*E.goals[failed]/100)-got;
        const suffix=['회','명','곳','곳'][failed];
        next.textContent=A.copy.topic(rows[failed][0])+' 목표보다 '+num(need)+suffix+' 부족해요. 무료 시범을 보완해요.';
      }else next.textContent=hint[verdict.choice]||'수치를 확인해 주세요.';
    }
    const reset=button('pilot-reset','예시로 되돌리기',()=>{
      metrics.forEach(({part,all},i)=>{part.value=rows[i][1];all.value=rows[i][2];});
      fields.forEach(({select})=>{select.value='unknown';});refresh();
    });
    const facts=fold('pilot-facts','현장 반응과 사업 제안 보기');
    facts.append(make('h3','','성수 가게에 연락한 기록'));
    const answers=A.survey.lines();
    for(const line of answers)facts.append(make('p','pilot-contact',line));
    if(!answers.length)facts.append(note('시연의 신청 수는 가상 값이에요. 가게별 답변은 이 앱에 싣지 않아요.'));
    const contact=fold('contact-details','12월 17일 연락 기록 보기');
    for(const line of A.survey.outreach?.()||[])contact.append(make('p','pilot-contact',line));
    facts.append(contact);
    facts.append(make('h3','','누가 돈을 내나요?'),
      make('p','','첫 구매 후보는 행사 주최자예요. 한 회를 운영한 뒤 안내 경로별 신청·도착과 가게별 결제 합계를 따로 보고해요. 가게와 손님은 무료로 참여해요.'),
      make('p','','재주문 의향과 운영비를 확인한 뒤 상인회·자치구와 연간 계약을 논의해요. 상권당 연 400만 원은 계산 예시예요. 계약 실적은 없어요.'),
      note('서울시 공동마케팅은 2025년에 60곳을 지원했어요. 2026년 연간 계획 75곳 중 1차 공모는 50곳이에요. 실제 구매자 수와 예산 집행 가능성은 확인 전이에요.'),
      make('h3','','기업과 어떻게 시험할까요?'),
      make('p','','신한카드에 점등한 가게의 야간 혜택 시험을 제안해요. 같은 요일끼리 혜택을 준 밤과 주지 않은 밤의 추가 결제 건수와 비용을 비교해요.'),
      make('p','','토스플레이스에는 동의한 매장의 시간대별 결제 합계 연동을 제안해요. 연동 전에는 가게가 합계만 직접 기록해요.'),
      note('모두 협의 전이에요. 고객 명단은 요청하지 않아요. 점주 동의와 실증 신청 자격부터 확인해요.'));
    box.append(make('h2','','8주 뒤, 유료로 제안할까요?'),
      note('두 골목에서 8번씩 제안한 가상 예시예요. 건수를 바꾸면 판단도 달라져요.'),
      top,table,make('h3','guard-title','숫자와 함께 확인할 조건'),guards,reset,
      note('신청한 사람 중 30%가 결제한다고 가정했어요. 실제로 가게에 오는 사람은 50%가 목표예요. 시연 입력은 저장되지 않아요.'),
      district(),facts);
    refresh();
    return box;
  }
  A.costView={estimator,dashboard};
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/evidence.js */
// 같은 날의 17~21시를 분모로 정규화한다. 건수 합계와 인구 중간값은 합치지 않는다.
(function (A) {
  'use strict';
  const bands = { evening:[0,240], night:[240,420], extra:[300,390] };
  const total = (items, get) => items.reduce((s,item) => s + get(item), 0);
  const percent = (v,d) => v !== null && d > 0 ? 100*v/d : null;

  function windowData(n, band, common = null) {
    const [from,to] = bands[band];
    const included = ([t]) => t >= from && t < to && (!common || common.has(t - t%10));
    const pop = n.pop.filter(included);
    const payments = n.pay.filter(w => included(w) && w[1] !== null);
    const slots = common ? common.size : (to-from)/10;
    const published = payments.length ? total(payments,w=>w[1]) : null;
    return {
      pop:{
        slots:2*slots, count:pop.length,
        avg:pop.length ? total(pop,p=>(p[1]+p[2])/2)/pop.length : null
      },
      pay:{
        slots, count:payments.length,
        avg:payments.length ? published/payments.length : null, total:published,
        hidden:total(payments,w=>w[2]),
        noVisible:payments.filter(w=>w[1]===0 && w[2]===A.nights.food.length).length
      }
    };
  }

  function compare(n, band, common=null) {
    const base = windowData(n,'evening');
    const {pop,pay} = windowData(n,band,common);
    pop.base=base.pop.avg;
    pay.base=base.pay.avg;
    pop.ratio=percent(pop.avg,pop.base);
    pay.ratio=percent(pay.avg,pay.base);
    const adjusted=pay.count ? (pay.total + pay.hidden*A.nights.hiddenMax)/pay.count : null;
    pay.scenario=percent(adjusted,pay.base);
    return {date:n.date,band,pop,pay};
  }

  // 같은 10분에 상권 시각이 있고, 두 5분 인구 시각이 있는 모든 날의 교집합.
  function audit(nights) {
    const valid = nights.map(n=>{
      const pop=new Set(n.pop.map(w=>w[0]));
      return new Set(n.pay.filter(([t,v])=>t>=240 && t<420 && v!==null && pop.has(t) && pop.has(t+5)).map(w=>w[0]));
    });
    const common=new Set([...(valid[0]||[])].filter(t=>valid.every(s=>s.has(t))));
    const paired=nights.map(n=>compare(n,'night',common));
    const visible=nights.map(n=>windowData(n,'night').pay);
    return {
      paired,common:common.size, timestamps:[...common],
      evening:total(nights,n=>windowData(n,'evening').pay.count),
      late:total(visible,m=>m.count), suppressed:total(visible,m=>m.noVisible),
      expected:nights.length*18,
      positive:common.size>0 && paired.every(s=>s.pop.ratio!==null && s.pay.ratio!==null && s.pop.ratio>s.pay.ratio)
    };
  }

  A.evidence=Object.freeze({window:windowData,compare,audit});
  if(typeof module!=='undefined')module.exports=A.evidence;
})(globalThis.Alley=globalThis.Alley||{});

;

/* js/report.js */
// 다음 날 보고서(A.report)와 데이터 출처 화면(A.sourcesView).
// 앞쪽은 시연 골목의 가상 결과, 뒤쪽은 성수카페거리의 실제 기록이다. 둘을 한 그래프에 섞지 않는다.
(function (A) {
  const store = new WeakMap();
  let serial = 0;

  // ---------- 숫자 (노드 테스트에서도 쓴다) ----------
  // data/build_nights.py의 round()처럼 딱 반이면 짝수 쪽으로 반올림한다
  function round(x) {
    const r = Math.round(x);
    return Math.abs(x - Math.trunc(x)) === 0.5 && r % 2 !== 0 ? r - 1 : r;
  }

  // 그래프의 빈 점. 시각 자체가 없는 경우는 표와 읽기용 문구에서 따로 분리한다.
  function unpublished(w, foods) {
    return w[1] === null || (w[1] === 0 && w[2] >= foods);
  }

  const sum = (list, f) => list.reduce((s, x) => s + f(x), 0);

  // 저녁과 밤의 평균. 인구는 범위의 가운데 값, 결제는 10분당 건수다
  function means(n) {
    const mid = (part) => sum(part, (p) => (p[1] + p[2]) / 2) / part.length;
    const eve = n.pay.filter((w) => w[0] < 240);
    const late = n.pay.filter((w) => w[0] >= 240 && w[1] !== null);
    return {
      popEve: mid(n.pop.filter((p) => p[0] < 240)),
      popNight: mid(n.pop.filter((p) => p[0] >= 240)),
      payEve10: sum(eve, (w) => w[1] || 0) / eve.length,
      payNight10: late.length ? sum(late, (w) => w[1]) / late.length : 0
    };
  }

  // 30분마다 인구: 그 시각의 값, 없으면 그 30분 안의 첫 값
  function popRows(n) {
    const rows = [];
    for (let t = 0; t < 420; t += 30) {
      const p = n.pop.find((q) => q[0] === t) || n.pop.find((q) => q[0] >= t && q[0] < t + 30);
      rows.push({ min: t, sampledAt: p ? p[0] : null, lo: p ? p[1] : null, hi: p ? p[2] : null, mid: p ? (p[1] + p[2]) / 2 : null });
    }
    const m = means(n);
    return { rows, eve: round(m.popEve), night: round(m.popNight) };
  }

  // 저녁 대비 연장영업 예정 시간(22:00~23:30 미만)의 관측 평균.
  function extension(n) {
    const base = means(n);
    const people = n.pop.filter(([t]) => t >= 300 && t < 390);
    const pay = n.pay.filter(([t,v]) => t >= 300 && t < 390 && v !== null);
    const ratio = (total, count, ref) => count && ref ? (100 * total / count / ref).toFixed(1) : '—';
    return {
      pop: ratio(sum(people, p => (p[1] + p[2]) / 2), people.length, base.popEve),
      pay: ratio(sum(pay, p => p[1]), pay.length, base.payEve10),
      observed: pay.length
    };
  }

  // 표 본문은 공개 합계, 요약 행은 관측된 10분당 평균을 시간당으로 환산한다.
  // missing은 통째로 빠진 시각, hidden은 남은 시각의 비공개 업종 수다.
  function payRows(n) {
    const rows = [];
    for (let t = 0; t < 420; t += 60) {
      const ws = n.pay.filter((w) => w[0] >= t && w[0] < t + 60);
      const seen = ws.filter((w) => w[1] !== null);
      rows.push({ min: t, sum: sum(seen, (w) => w[1]), hidden: sum(seen, (w) => w[2]), missing: ws.length - seen.length });
    }
    const avg = means(n);

    return { rows, eve: round(avg.payEve10 * 6), night: round(avg.payNight10 * 6) };
  }

  const data = { round, unpublished, means, extension, popRows, payRows, indexTop, keep, dataName };

  // ---------- 화면 도구 ----------
  const C = () => A.copy;
  const R = () => A.copy.report;
  const X = () => A.copy.reportMore;

  function h(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }
  function add(parent, ...kids) {
    kids.forEach((k) => { if (k) parent.appendChild(k); });
    return parent;
  }
  function button(cls, text, onClick) {
    const b = h('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  }
  function tag(text) {
    return h('span', 'rp-tag', text);
  }

  // 화면에 넣을 때만 줄바꿈을 고친다(A.copy는 그대로 둔다).
  // 제목과 문장: 'N시 N분', '저녁(17~21시)', '53%였고'는 한 덩어리로 둔다
  const WJ = '\u2060';
  function keep(str) {
    return String(str)
      .replace(/(\d+시) (\d+분)/g, '$1 $2')
      .replace(/([^\s(])\(/g, '$1' + WJ + '(')
      .replace(/~/g, WJ + '~' + WJ)
      .replace(/%(?=[가-힣])/g, '%' + WJ);
  }
  // 자료 이름: 붙임표에서는 끊지 않고, 넘치면 괄호 앞에서 끊는다
  function dataName(str) {
    return String(str).replace(/-/g, '-' + WJ).replace(/([^\s(])\(/g, '$1\u200b(');
  }
  const owns = (s) => s.opts.owner !== false;

  // ---------- 1. 시연 골목의 오늘 밤 (가상) ----------
  // 손님방에는 전체 집계만, 가게 기기에는 손익과 조작을 가장 먼저 보여 준다.
  function tonight(s) {
    const st = s.opts.state;
    if (!st || !st.result || !A.alley || typeof A.alley.night !== 'function') return null;
    const nt = A.alley.night(st,A.finder?.zoneName());
    if (!nt) return null;
    const r = R(), lit = nt.openCount > 0;
    const sec = h('section', 'rp-card rp-tonight');
    const title = h('h2', 'rp-h3', '골목 전체 결과');
    title.id = s.id + '-tonight';
    sec.setAttribute('aria-labelledby', title.id);
    if(s.opts.zone&&s.opts.zone!=='성수역')add(sec,h('p','map-metric',s.opts.zone+' 체험 · 손익은 성수동카페거리 자료를 적용한 예시예요.'));
    if (owns(s)) add(sec, money(s, nt.mine, st));
    const figs = h('dl', 'rp-figs');
    [[r.opened, r.openedValue(nt.openCount)], [r.until, lit ? r.untilValue : r.untilNone], [r.pledges, r.pledgesValue(nt.pledgesTotal), lit ? r.pledgesOpen(nt.pledgesOpen) : '']]
      .forEach(([k, v, sub]) => add(figs, add(h('div', 'rp-fig-item'), h('dt', null, k), h('dd', null, v), sub ? h('dd', 'rp-fig-sub', sub) : null)));
    add(sec, title, add(h('div', 'rp-figs-box'), figs));
    const t=nt.openCount*90;
    const length=Math.floor(t/60)+'시간'+(t%60?' '+t%60+'분':'');
    const direct=Object.keys(st.pledges).length;
    add(sec,h('p','rp-muted',(s.opts.zone||'성수역')+' 소속 8곳 · 예시 '+(nt.pledgesTotal-direct)+'건 + 직접 한 신청 '+direct+'건'));
    if(lit)add(sec,h('p','map-metric',nt.openCount+'곳 × 90분 = 가게 합계 '+length+' 연장 가능'));
    if (!lit) add(sec, h('p', 'rp-muted', r.openedNone));
    const path=A.discovery?.activity.summary();
    if(path?.searches){
      const section=h('section','demand-proof');
      const head=h('h3',null,'검색한 뒤 어디까지 갔나요?');
      const flow=h('dl','demand-path');
      for(const [name,n] of [['검색',path.searches],['신청',path.requests],['도착 체험',path.arrivals]]){
        add(flow,add(h('div'),h('dt',null,name),h('dd',null,n+'건')));
      }
      add(section,head,h('p',null,'이번 체험에서 내가 직접 한 행동만 보여 줘요.'),flow,
        h('p',null,'처음에 결과가 없던 검색 '+path.empty+'건 · 취소한 신청은 뺐어요.'),
        h('p',null,'검색 결과에서 고른 가게 한 곳만 따라가요. 예시 손님과 현장 QR은 제외해요. 도착 체험은 실제 방문이나 결제 실적에 넣지 않아요.'));
      add(sec,section);
    }
    const proof=h('details','pilot-evidence');
    add(proof,h('summary',null,'상인회는 어떤 효과를 확인하나요?'),
      h('p',null,'먼저 저녁 식당에서 근처 가게를 찾는 손님이 있는지 확인해요. 그다음 성수 두 골목에서 8주간 요일과 날씨가 비슷한 밤을 비교해요.'),
      h('p',null,'걸어서 갈 수 있는 가게가 늘 때 신청과 실제 방문이 느는지 살펴봐요. 새로 생긴 결제와 가게별 손익, 재참여, 민원도 따로 확인해요.'),
      h('p',null,'상인회·자치구에 밤별 운영 보고서를 제공하고 카드사에는 문을 연 가게에만 혜택을 연결하는 시험을 제안해요. 계약 전 가정이에요.'));
    add(sec,proof);
    return sec;
  }

  function money(s, m, st) {
    const r = R();
    const box = h('div', 'rp-money');
    if (!m.open) {
      add(box, h('p', 'rp-closed', '평소처럼 문을 닫았어요'), h('p', 'rp-text', A.alley.notice(st, 'shop').body));
      if (typeof s.opts.onRetry === 'function') {
        add(box, button('rp-btn rp-btn-quiet rp-retry', '신청을 바꿔 다시 확인하기', s.opts.onRetry));
      }
      return box;
    }
    if (m.payments == null || m.sales == null) return add(box, h('p', 'rp-text', X().moneyNone));
    const n = m.payments, max = m.count;
    const costs = A.suggest.calc(st.my);
    const labor = st.my.stayer === 'owner' ? '사장 시간값' : r.wage;
    const benefit = m.profit === 0 ? '비용을 채웠어요' : C().won(Math.abs(m.profit)) + (m.profit > 0 ? ' 남아요' : ' 부족해요');
    const result = h('p', 'rp-result ' + (m.profit < 0 ? 'is-loss' : 'is-gain'), benefit);
    result.id = s.id + '-profit';
    const step = h('div', 'rp-step');
    step.setAttribute('role', 'group');
    const label = h('span', 'rp-step-label', r.visits);
    label.id = s.id + '-pay';
    step.setAttribute('aria-labelledby', label.id);
    const less = stepButton(s, 'M5 10h10', r.visits + ' ' + C().condition.less, n <= 0, n - 1, 'pay-less');
    const more = stepButton(s, 'M5 10h10M10 5v10', r.visits + ' ' + C().condition.more, n >= max, n + 1, 'pay-more');
    const out = h('output', 'rp-step-value', r.visitsValue(n));
    out.id = s.id + '-payv';
    [less, more].forEach(b => b.setAttribute('aria-describedby', out.id + ' ' + result.id));
    add(step, label, add(h('div', 'rp-stepper'), less, out, more));
    const threshold = costs.needMax;
    const comparison = max < threshold
      ? '신청한 ' + max + '명이 모두 와도 ' + (threshold - max) + '건이 더 필요해요.'
      : threshold === 1 ? '0명과 1명일 때를 비교해 보세요.'
      : (threshold - 1) + '명과 ' + threshold + '명일 때를 비교해 보세요.';
    const preview = add(h('div', 'rp-preview'),
      h('p', 'rp-kicker', '결제 ' + n + '건 · 부가세, 원가, ' + labor + ' 제외'),
      result, step, h('p', 'rp-compare', comparison));
    add(box, preview,
      h('p', 'rp-muted', '신청한 ' + max + '명 중 ' + n + '명이 한 번씩 결제한 예시예요. ' + r.profitNote));
    const calc = h('dl', 'rp-calc');
    const goods = st.my.trade === 'goods';
    [[r.rate(m.count), r.rateValue(m.rate)], ['결제 한 건', C().won(costs.ticket)], [r.sales, C().won(m.sales)], [goods ? r.afterCostGoods : r.afterCost, C().won(m.afterCost)], [labor, C().won(m.wage)]]
      .forEach(([k, v]) => add(calc, add(h('div', 'rp-calc-row'), h('dt', null, k), h('dd', null, v))));
    const details = add(h('details', 'rp-breakdown'), h('summary', null, '손익 계산 과정'), calc);
    details.open = s.showCosts;
    const own=A.costView.estimator(s,st.my,n);
    const rates=A.pilot.rates(costs,max,s.pct||30,true,p=>{s.pct=p;own.draw();});
    return add(box, rates, own.horizon, own.panel, details);
  }

  // 조건 화면의 단추와 같은 모양: 둥근 회색 바탕에 선으로 그린 −, +
  function stepButton(s, path, label, off, next, key) {
    const b = button('rp-step-btn', null, () => {
      if (b.getAttribute('aria-disabled') === 'true') return;
      if (typeof s.opts.onPayments === 'function') s.opts.onPayments(next);
    });
    const NS = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(NS, 'svg');
    [['viewBox', '0 0 20 20'], ['width', '20'], ['height', '20'], ['aria-hidden', 'true'], ['focusable', 'false']].forEach(([k, v]) => icon.setAttribute(k, v));
    const p = document.createElementNS(NS, 'path');
    [['d', path], ['fill', 'none'], ['stroke', 'currentColor'], ['stroke-width', '1.6'], ['stroke-linecap', 'round']].forEach(([k, v]) => p.setAttribute(k, v));
    icon.appendChild(p);
    b.appendChild(icon);
    b.setAttribute('aria-label', label);
    b.dataset.k = key;
    if (off) b.setAttribute('aria-disabled', 'true');
    return b;
  }

  // 다시 그릴 때 앞쪽만 새로 만들고, 누르던 버튼에 초점을 돌려준다
  function updateTonight(s) {
    const st = s.opts.state;
    let sig = 'none';
    if (st && st.result && A.alley && typeof A.alley.night === 'function') {
      sig = JSON.stringify([A.alley.night(st,A.finder?.zoneName()), st.my && st.my.trade, owns(s)]);
    }
    if (sig === s.sig) return;
    s.sig = sig;
    const focusKey = s.tonight && s.tonight.contains(document.activeElement) ? document.activeElement.dataset.k : null;
    s.showCosts = !!(s.tonight && s.tonight.querySelector('.rp-breakdown')?.open);
    const next = tonight(s);
    if (s.tonight) s.tonight.remove();
    s.tonight = next;
    if (next) s.root.insertBefore(next, s.history);
    if (s.announced && next && owns(s)) {
      const result = next.querySelector('.rp-result');
      const count = next.querySelector('.rp-step-value');
      s.live.textContent = result && count ? count.textContent + ', ' + result.textContent : '';
    }
    s.announced = true;
    if (next && focusKey) {
      const f = next.querySelector('[data-k="' + focusKey + '"]');
      if (f) f.focus({ preventScroll: true });
    }
  }

  // ---------- 2. 실제 기록 ----------
  // 세로축은 밤마다 그 밤의 가장 큰 값에 맞춘다. 한 밤의 튀는 값이 다른 밤의 그래프를 납작하게 만들지 않게 한다.
  // 밤끼리 견주는 숫자는 위의 '저녁을 100으로 보면' 막대가 맡는다
  const popScale = (q) => A.charts.niceScale(Math.max(...q.pop.map((p) => p[2])));
  const payScale = (q) => A.charts.niceScale(Math.max(...q.pay.map((w) => w[1] || 0)));

  // 세로축 숫자 칸의 폭은 모든 밤의 눈금 가운데 가장 긴 것에 맞춘다. 밤을 바꿔도 시간축이 옆으로 움직이지 않는다
  function gutterOf(s) {
    const num = C().num;
    const ticks = new Set();
    A.nights.nights.forEach((q) => [popScale(q), payScale(q)].forEach((sc) => {
      for (let v = 0; v <= sc.max; v += sc.step) ticks.add(num(v));
    }));
    return A.charts.gutter([...ticks], s.root);
  }

  function chartSpecs(s, n) {
    const r = R(), x = X(), num = C().num;
    const foods = A.nights.food.length;
    const pop = popScale(n);
    const pay = payScale(n);
    const gutter = gutterOf(s);
    const mn = means(n);
    const text = (unit) => ({ unit, eve: r.evening, late: r.night, hidden: r.hiddenMark, tick: num, clock: x.clock, mean: (v) => x.mean + ' ' + num(v) + unit });
    const label = (title) => title + ', ' + r.nightLabel(n);
    return {
      pop: {
        kind: 'band', label: label(r.popTitle), gutter, yMax: pop.max, step: pop.step,
        items: n.pop.map((p) => ({ m: p[0], lo: p[1], hi: p[2] })),
        means: { eve: mn.popEve, late: mn.popNight }, text: text(r.popUnit),
        read: (it) => x.clock(it.m) + ' ' + num((it.lo + it.hi) / 2) + r.popUnit
      },
      pay: {
        kind: 'bars', label: label(r.payTitle), gutter, yMax: pay.max, step: pay.step,
        items: n.pay.map((w) => ({ m: w[0], v: w[1], gap: unpublished(w, foods) })),
        means: { eve: mn.payEve10, late: mn.payNight10 }, text: text(r.payUnit),
        read: (it) => x.clock(it.m) + ' ' + (it.v === null ? '기록 없음' : it.gap ? '업종별 비공개' : num(it.v) + r.payUnit)
      }
    };
  }

  // 가게의 연장 90분과 밤 3시간. 분모는 두 경우 모두 같은 날 저녁이다.
  function indexRow(label, kind) {
    const row = h('div', 'rp-ix-row proof-' + kind);
    const num = h('strong', 'rp-ix-num');
    const track = h('div', 'rp-ix-track');
    track.setAttribute('aria-hidden', 'true');
    const fill = h('span', 'rp-ix-fill');
    const values = h('span', 'proof-values');
    add(row, h('span', 'rp-ix-label', label), num, add(track, fill), values);
    return {row, num, fill, track, values};
  }

  function indexTop(all) {
    const big = Math.max(100, ...all.map(q => Math.max(q.popRatio || 0, q.payRatio || 0, q.payRatioMax || 0)));
    return Math.ceil(big / 50) * 50;
  }

  const pretty = (v,unit,dec=0) => v === null ? '기록 없음' :
    v.toLocaleString('ko-KR',{minimumFractionDigits:dec,maximumFractionDigits:dec}) + unit;
  const pct = v => pretty(v,'%',1);
  const fraction = metric => metric.count + '/' + metric.slots;
  const fold = (key,title,...body) => add(h('details', 'proof-fold proof-' + key),
    h('summary', null, title), add(h('div', 'proof-open'), ...body));
  const line = t => h('p','rp-line',keep(t));

  // 자료가 모자란 날은 저녁 대비 비율을 만들지 않는다.
  function recentNight() {
    const {recent,coverage} = A.nights;
    if (!recent) return null;
    const d=coverage.find(v=>v.date===recent.date);
    const {pop,pay}=A.evidence.window(recent,'extra');
    const why = d.payEvening < 24 ? '저녁 결제 기록이 '+d.payEvening+'/24개라서' :
      d.pop < A.nights.requirements.pop ? '전체 인구 기록이 '+d.pop+'/84개라서' :
      '저녁과 밤을 견줄 자료가 부족해서';
    const seen = pay.count ? '공개 결제 합계 '+pretty(pay.total,'건') : '결제 시각 미수신';
    return fold('recent',C().day(recent.date)+' 기록을 따로 본 이유',
      h('p','proof-punch',C().day(recent.date)+' '+recent.dow+'요일 22:00~23:30'),
      h('p','proof-recent-main',seen),
      line('음식·음료 공개 합계예요. 결제 시각 '+fraction(pay)+'개를 받았고 '+(pay.count*A.nights.food.length)+'개 업종 칸 중 '+pay.hidden+'개는 공개 수치가 없어요.'),
      line('추정 인구 평균 '+pretty(pop.avg,'명')+' · 인구 시각 '+fraction(pop)+'개'),
      line(why+' 이날은 저녁 대비 비율을 계산하지 않았어요.'));
  }

  // 격자 결과는 현재 검색 반경에 따라 다시 계산한 값이 아니다.
  function stationHistory(s) {
    const r=A.weekend;
    if(!r?.zones)return null;
    const stationNames=Object.keys(r.zones);
    const picker=h('div','proof-stations');
    picker.setAttribute('role','group');
    picker.setAttribute('aria-label','기록을 확인할 역');
    const body=h('div','proof-week-chart');
    const note=line('');
    const title=h('span');
    const chosen=h('span','sr-only');
    chosen.setAttribute('role','status');
    const period=h('p','proof-punch','2025년 12월~2026년 1월 · 내국인 생활인구');
    const summary=fold('week', '',period,picker,body,note,
      line('역에서 500m 안에 중심점이 있는 250m 격자예요. 내 검색 반경과 별개예요. 거주자가 포함되고 역마다 면적이 달라요.'),
      h('p','rp-src',r.credit+' · '+r.code),chosen);
    add(summary.querySelector('summary'),title);
    const dayRow=(day,v)=>{
      const row=h('tr');
      const cell=h('th',null,day+' '+v.days+'회');
      cell.scope='row';
      return add(row,cell,h('td',null,pretty(v.evening,'명')),h('td',null,pretty(v.late,'명')),
        add(h('td'),h('strong',null,pct(v.ratio))));
    };
    const choose=area=>{
      const selected=Object.hasOwn(r.zones,area)?area:stationNames[0];
      const d=r.zones[selected];
      title.textContent=selected+' 주변, 금·토요일은 어땠나요?';
      [...picker.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.station===selected)));
      const t=h('table','rp-table proof-mini-table');
      const headers=h('tr');
      for (const txt of ['요일','17~20시','22·23시','저녁 대비']){
        const cell=h('th',null,txt);cell.scope='col';add(headers,cell);
      }
      add(t,h('caption',null,selected+' · 각 시간의 평균 생활인구'),
        add(h('thead'),headers),add(h('tbody'),dayRow('금',d.fri),dayRow('토',d.sat)));
      body.replaceChildren(t);
      const message=d.candidateCells===d.cells?'모든 후보 격자에 기록이 있어요.':
        '모든 공개값을 사용하면 금요일 '+pct(d.fri.visibleRatio)+', 토요일 '+pct(d.sat.visibleRatio)+'로 달라져요.';
      note.textContent='성수동에 속한 후보 '+d.candidateCells+'개 중 빠진 시각이나 가려진 부분이 없는 '+d.cells+'개 격자만 썼어요. '+message;
      chosen.textContent=selected+'의 저녁 대비 금요일 '+pct(d.fri.ratio)+', 토요일 '+pct(d.sat.ratio);
    };
    for (const area of stationNames){
      const b=button('proof-station',area,()=>choose(area));
      b.dataset.station=area;
      add(picker,b);
    }
    s.selectArea=choose;
    return summary;
  }

  function quarterNote() {
    const q=A.quarter;
    if(!q?.cafe)return null;
    const c=q.cafe;
    return fold('year','카페 한 건은 왜 '+C().won(c.ticket)+'일까요?',
      h('p','proof-punch',q.place+' · 2025년 4분기'),
      line('이 상권 커피·음료 업종의 밤 9시~자정 추정 매출을 같은 시간대 결제 건수로 나눴어요.'),
      h('div','proof-equation',C().won(c.nightAmount)+' ÷ '+pretty(c.nightCount,'건')+' ≈ '+C().won(c.ticket)),
      line('하루 평균 약 '+pretty(c.perDay,'건')+'이에요. 분기 '+q.days+'일과 등록 점포 '+c.registered+'곳으로 나누면 한 곳당 '+pretty(c.perStoreDay,'건',2)+'이에요. 이 중 '+c.closed+'곳은 분기 중 폐업했고 밤에 연 가게 수는 알 수 없어요.'),
      line('저녁 5~9시와 비교한 밤 9시~자정의 시간당 유동인구는 '+pct(q.population.ratio)+', 커피·음료 결제 건수는 '+pct(c.countRatio)+'였어요.'),
      line('위 도시데이터와 기간, 장소 경계, 집계 방식이 달라요. 결제 한 건에는 일행의 몫도 들어갈 수 있어요.'),
      h('p','rp-src','서울시 상권분석서비스 · OA-15572, OA-15577, OA-15568'));
  }

  function method(s) {
    const n=A.nights, a=A.evidence.audit(n.nights);
    const compare=h('p','proof-punch','비교한 '+n.nights.length+'일의 기록');
    s.adjust=line('');
    const criteria=line('17시~자정 인구 84개 중 '+n.requirements.pop+'개 이상, 저녁 결제 시각 24개 전부, 밤 18개 중 '+n.requirements.payNight+'개 이상이 있고 저녁 평균이 양수인 날을 골랐어요.');
    const missed=line('저녁 결제 시각은 '+a.evening+'/'+n.nights.length*24+'개, 밤은 '+a.late+'/'+a.expected+'개예요. 밤 '+(a.expected-a.late)+'개는 아예 받지 못해 평균에서 뺐어요. 받은 시각 중 '+a.suppressed+'개는 네 업종 모두 수치가 없어요. 그 시각에 공개된 합계는 0건으로 세되 실제 결제 수는 알 수 없어요.');
    const cautious=line('인구는 서울시 추정 범위의 중간값을 평균 냈어요. 거주자도 들어 있어요. 결제는 갱신 시각 기준이고 실제로 카드를 쓴 시각과 다를 수 있어요.');
    const sibling=line('공통 시각 '+a.common+'개만 다시 비교했어요. 모든 날짜에서 결제 시각과 그 10분 동안의 두 인구 값이 있는 구간만 남겼어요.'+
      (a.positive?' 이 경우에도 매일 밤의 저녁 대비 공개 결제 비율이 인구 비율보다 낮았어요.':''));
    const t=h('table','rp-table proof-dates');
    const header=h('tr');
    for(const txt of ['12월','인구','저녁 결제','밤 결제','비교']){
      const cell=h('th',null,txt);
      cell.scope='col';
      add(header,cell);
    }
    const body=h('tbody');
    for(const v of n.coverage){
      const date=h('th',null,Number(v.date.slice(-2))+'일');
      date.scope='row';
      add(body,add(h('tr',v.eligible?'selected-day':''),date,h('td',null,v.pop+'/84'),
        h('td',null,v.payEvening+'/24'),h('td',null,v.payNight+'/18'),h('td',null,v.eligible?'포함':'제외')));
    }
    add(t,h('caption',null,'날짜별 수신 시각 수 · 17시~자정'),add(h('thead'),header),body);
    return fold('method','숫자와 빠진 기록 확인하기',compare,criteria,missed,cautious,s.adjust,
      a.common?sibling:null,t,line(R().collected(n)),
      h('p','rp-src','서울시 실시간 도시데이터 · OA-21285 · POI068'));
  }

  function buildReal(s) {
    const r=R(), sec=h('section','rp-card rp-real');
    const hid=s.id+'-real';
    sec.setAttribute('aria-labelledby',hid);
    const head=h('h2','proof-heading',r.realTitle);
    head.id=hid;
    s.band='extra';
    const top=h('div','rp-real-top'), words=h('div','rp-real-words');
    s.chips=h('div','rp-nights');
    s.chips.setAttribute('role','group');
    s.chips.setAttribute('aria-label','성수카페거리 관측일');
    A.nights.nights.forEach((n,i)=>{
      const b=button('rp-chip',null,()=>{
        if(s.night===i)return;
        s.night=i;
        updateNight(s);
      });
      b.dataset.day=n.date;
      b.append(h('span','rp-chip-day',Number(n.date.slice(-2))+'일'),' ',h('span','rp-chip-dow',n.dow+'요일'));
      b.setAttribute('aria-label',r.nightLabel(n)+'요일');
      add(s.chips,b);
    });

    s.windows=h('div','proof-window');
    s.windows.setAttribute('role','group');
    s.windows.setAttribute('aria-label','저녁과 비교할 시간');
    for(const [band,name] of [['extra','연장 90분'],['night','밤 전체 3시간']]){
      const b=button('proof-window-btn',name,()=>{
        if(s.band===band)return;
        s.band=band;
        updateNight(s);
      });
      b.dataset.band=band;
      add(s.windows,b);
    }
    const fig=h('figure','rp-index proof-fig');
    s.caption=h('figcaption','rp-index-title');
    s.ixPop=indexRow('평균 추정 인구','pop');
    s.ixPay=indexRow('공개 음식·음료 결제','pay');
    s.ix=add(h('div','rp-ix'),s.ixPop.row,s.ixPay.row);
    s.caution=h('p','proof-caution');
    s.liveGraph=h('span','sr-only');
    s.liveGraph.setAttribute('role','status');s.liveGraph.setAttribute('aria-atomic','true');
    add(fig,s.caption,s.ix,s.caution,s.liveGraph);
    s.basis=line('');
    const lesson=h('div','proof-lesson');
    add(lesson,h('h3',null,'그중 누가 가게에 올까요?'),h('p',null,'인구만 보고는 알 수 없어요. 그래서 먼저 손님의 신청을 모아요.'));
    add(words,s.chips,s.windows,s.basis,lesson);
    add(top,words,fig);
    add(sec,head,top);

    // 같은 17~24시를 펼쳐 보며 원자료를 확인한다.
    const charts = h('div', 'rp-charts');
    const bar = h('div', 'rp-charts-bar');
    s.switch = button('rp-switch', null, () => {
      s.table = !s.table;
      showTable(s);
    });
    s.switch.setAttribute('role', 'switch');
    add(s.switch, add(h('span', 'rp-switch-track'), h('span', 'rp-switch-knob')), h('span', 'rp-switch-text', r.table));
    s.switch.querySelector('.rp-switch-track').setAttribute('aria-hidden', 'true');
    add(charts, add(bar, s.switch));

    const figure = (title, note) => {
      const f = h('figure', 'rp-fig');
      const cap = h('figcaption', 'rp-fig-title', title);
      const host = h('div', 'rp-chart');
      const table = h('div', 'rp-table-wrap');
      add(f, cap, host, table, h('p', 'rp-note', note));
      return { f, host, table };
    };
    s.popFig = figure(r.popTitle, r.popNote);
    s.payFig = figure(r.payTitle, r.payNote);
    add(charts, add(h('div', 'rp-figs-grid'), s.popFig.f, s.payFig.f));
    s.lines=h('div','rp-lines');
    s.raw=fold('raw','시간대별 그래프와 표',charts,s.lines);
    const proposed=fold('nights','금·토 중 어느 밤을 제안할까요?',A.schedule.details(A.candidates));
    proposed.classList.add('candidate');
    const folders=add(h('div','proof-notes'),s.raw,stationHistory(s),proposed,recentNight(),quarterNote(),method(s));
    add(sec,folders);
    return sec;
  }

  function showTable(s) {
    s.switch.setAttribute('aria-checked', s.table ? 'true' : 'false');
    s.root.classList.toggle('rp-is-table', s.table);
    // 그래프를 볼 때도 표는 화면 읽기 프로그램에 남겨 둔다
    [s.popFig, s.payFig].forEach((f) => {
      f.host.hidden = s.table;
      f.table.classList.toggle('sr-only', !s.table);
    });
  }

  function popTable(n) {
    const r = R(), x = X(), num = C().num;
    const t = popRows(n);
    return table(r.popTitle, r.nightLabel(n) + (n.rain ? ' · ' + r.rain : ''), [r.tableTime, r.tablePop], [
      { part: 'eve', title: r.evening, rows: t.rows.filter((q) => q.min < 240), mean: t.eve },
      { part: 'late', title: r.night, rows: t.rows.filter((q) => q.min >= 240), mean: t.night }
    ], (q) => [x.clock(q.sampledAt ?? q.min), q.mid === null ? '—' : num(q.mid)], (v) => [x.tableMean, num(v)]);
  }

  function payTable(n) {
    const r = R(), x = X(), num = C().num;
    const t = payRows(n);
    // 표는 한 시간씩 묶어 더한다. 그래서 제목도 그래프(10분마다)와 다르다
    return table(r.payTableTitle, r.nightLabel(n) + (n.rain ? ' · ' + r.rain : ''), [r.tableTime, r.tablePay, '기록 칸', x.tableHidden], [
      { part: 'eve', title: r.evening, rows: t.rows.filter((q) => q.min < 240), mean: t.eve },
      { part: 'late', title: r.night, rows: t.rows.filter((q) => q.min >= 240), mean: t.night }
    ], (q) => [x.clock(q.min), q.missing === 6 ? '—' : num(q.sum), (6 - q.missing) + '/6', String(q.hidden)], (v) => [r.average, num(v), '', '']);
  }

  // 표 제목은 그래프 제목과 고른 밤이다. 표를 볼 때는 그래프 제목을 숨긴다
  let tableNumber=0;
  function table(title, night, heads, groups, cells, meanCells) {
    const t=h('table','rp-table'),key='rp-t-'+(++tableNumber);
    add(t,add(h('caption'),h('span','rp-t-title',title),document.createTextNode(' '),h('span','rp-t-night',night)));
    const tr=h('tr');
    const cols=heads.map((x,j)=>{
      const th=h('th',null,x);
      th.scope='col';th.id=key+'-c'+j;add(tr,th);
      return th.id;
    });
    add(t,add(h('thead'),tr));
    for(const g of groups){
      const body=h('tbody'),gh=h('th','rp-t-group');
      gh.scope='rowgroup';gh.id=key+'-'+g.part;
      gh.colSpan=heads.length;
      add(gh,h('span','rp-key rp-key-'+g.part),document.createTextNode(g.title));
      add(body,add(h('tr'),gh));
      let index=0;
      // 시간대, 시각, 수치 이름을 함께 읽는다. 표를 다시 그려도 연결은 이 표 안에 머문다.
      function row(vals,cls){
        const line=h('tr',cls||null),rowId=gh.id+'-'+(++index);
        vals.forEach((v,i)=>{
          const c=h(i?'td':'th',null,v===''?'—':v);
          if(i)c.headers=gh.id+' '+rowId+' '+cols[i];
          else{c.id=rowId;c.scope='row';c.headers=gh.id+' '+cols[0];}
          add(line,c);
        });
        add(body,line);
      }
      for(const q of g.rows)row(cells(q),'');
      row(meanCells(g.mean),'rp-t-mean');
      add(t,body);
    }
    return t;
  }

  function updateNight(s) {
    const all=A.nights.nights;
    if(!(s.night>=0&&s.night<all.length))s.night=all.length-1;
    const n=all[s.night], span=s.band==='extra'?'22:00~23:30':'21:00~24:00';
    const values=all.map(q=>A.evidence.compare(q,s.band));
    const {pop,pay}=values[s.night];
    const top=indexTop(values.map(v=>({popRatio:v.pop.ratio,payRatio:v.pay.ratio})));
    s.ix.style.setProperty('--base',(100/top*100)+'%');
    s.caption.textContent=span+' · 저녁 17~21시 대비';
    s.caution.textContent='인구 '+fraction(pop)+'개 · 결제 '+fraction(pay)+'개 시각 기록';
    s.basis.textContent='결제는 신한카드 내국인의 음식·음료 공개 건수예요. 일부 업종은 빠져 있어요.';
    s.liveGraph.textContent=R().nightLabel(n)+'요일 '+span+' 저녁 대비 추정 인구 '+pct(pop.ratio)+', 공개 결제 '+pct(pay.ratio);
    function draw(item,d,unit,dec) {
      item.num.textContent=pct(d.ratio);
      item.fill.style.transform='scaleX('+((d.ratio||0)/top)+')';
      item.track.hidden=d.ratio===null;
      item.values.textContent='저녁 '+pretty(d.base,unit,dec)+' → '+pretty(d.avg,unit,dec);
    }
    draw(s.ixPop,pop,'명',0);
    draw(s.ixPay,pay,'건',1);
    s.ixPay.values.textContent+=' · 10분 평균';
    s.adjust.textContent=R().nightLabel(n)+'요일 '+span+'에 숫자가 없는 중분류는 '+pay.hidden+'칸이에요. '+
      (pay.scenario===null?'비교할 기준값이 없어요.':'이 칸마다 3건씩 넣어 보면 저녁의 '+pct(pay.scenario)+'예요. 가정한 예시로 실제 상한은 알 수 없어요.');
    [...s.chips.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===s.night)));
    [...s.windows.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.band===s.band)));
    s.raw.querySelector('summary').textContent=C().day(n.date)+' 시간대별 그래프와 표';
    const spec=chartSpecs(s,n);
    if(s.popChart)s.popChart.update(spec.pop);else s.popChart=A.charts.mount(s.popFig.host,spec.pop);
    if(s.payChart)s.payChart.update(spec.pay);else s.payChart=A.charts.mount(s.payFig.host,spec.pay);
    s.popFig.table.replaceChildren(popTable(n));
    s.payFig.table.replaceChildren(payTable(n));
    s.lines.replaceChildren(line((n.rain?'강수 기록 있음. ':'')+R().crowd(n.crowd)));
  }

  // ---------- 3. 실제 골목에서는 (계획과 물어본 답), 기록 기간, 출처, 처음부터 ----------
  // 팀 현장조사와 서울시 결제 통계는 서로 다른 근거다.
  function textSection(id,title,lines){
    const sec=h('section','rp-card rp-plan');
    const heading=h('h2','rp-h3',title);
    heading.id=id;
    sec.setAttribute('aria-labelledby',id);
    const list=h('ul','rp-plan-list');
    for(const t of lines)add(list,h('li',null,keep(t)));
    return add(sec,heading,list);
  }
  function buildPlan(s) {
    const r=R();
    return textSection(s.id+'-plan',r.planTitle,r.plan);
  }
  function buildAnswers(s){
    const answers=A.survey?.lines()||[];
    if(!answers.length)return null;
    const sec=textSection(s.id+'-asked',C().survey.title,answers);
    add(sec,h('p','plan-note','두 질문에는 같은 가게가 답할 수 있어요. 실제 영업과 결제는 따로 확인해야 해요.'));
    return add(h('details','rp-policy rp-answers'),h('summary',null,'성수 가게 응답 · 서울다발광 현장 조사'),sec);
  }

  function buildEnd(s) {
    const end = h('div', 'rp-end');
    const row = h('div', 'rp-end-actions');
    add(row, button('rp-btn rp-btn-quiet', C().header.sources, () => { if (typeof s.opts.onSources === 'function') s.opts.onSources(); }));
    s.again = button('rp-btn rp-btn-main', R().again, () => { if (typeof s.opts.onAgain === 'function') s.opts.onAgain(); });
    add(row, s.again);
    return add(end, row);
  }

  // 마지막 버튼: onAgain이 없으면 빼고, againText가 있으면 그 글자를 쓴다
  function updateEnd(s) {
    const on = typeof s.opts.onAgain === 'function';
    const text = typeof s.opts.againText === 'string' && s.opts.againText ? s.opts.againText : R().again;
    if (s.again.textContent !== text) s.again.textContent = text;
    if (s.again.hidden === on) s.again.hidden = !on;
  }

  function build(host) {
    serial += 1;
    const s = { host, id: 'rp' + serial, opts: {}, night: A.nights.nights.length - 1, table: false, sig: null, tonight: null };
    s.root = h('div', 'rp');
    // 보고서 화면에는 다른 제목이 없으므로 이것이 h1이다
    s.title = h('h1', 'rp-title', R().title);
    s.eyebrow = h('p', 'rp-caption');
    s.live = h('span', 'sr-only');
    s.live.setAttribute('role', 'status');
    s.live.setAttribute('aria-atomic', 'true');
    add(s.root, add(h('header', 'rp-head'), s.eyebrow, s.title), s.live);
    s.real = buildReal(s);
    s.history = add(h('details', 'rp-history'), h('summary', null, '성수의 실제 인구와 결제 기록'), s.real);
    const plan = add(h('details', 'rp-policy'), h('summary', null, '실제 골목에서의 운영 계획'), buildPlan(s));
    s.plan = plan;
    s.switcher=h('div','pilot-nav');
    s.switcher.setAttribute('role','group');
    s.switcher.setAttribute('aria-label','보고서 종류');
    s.shopBtn=button('pilot-shop','가게 손익',()=>switchView(s,false));
    s.opsBtn=button('pilot-open','상인회·자치구',()=>switchView(s,true));
    s.switcher.append(s.shopBtn,s.opsBtn);
    s.panel=A.pilot.dashboard();
    s.root.insertBefore(s.switcher,s.root.firstChild);
    s.answers=buildAnswers(s);
    add(s.root, s.answers, s.history, plan, s.panel, buildEnd(s));
    host.replaceChildren(s.root);
    showTable(s);
    updateNight(s);
    store.set(host, s);
    return s;
  }

  function switchView(s,active) {
    s.operating=active;
    s.shopBtn.setAttribute('aria-pressed',String(!active));
    s.opsBtn.setAttribute('aria-pressed',String(active));
    s.panel.hidden=!active;
    if(s.tonight)s.tonight.hidden=active;
    s.history.hidden=active;
    s.plan.hidden=active;
    if(s.answers)s.answers.hidden=active;
    s.title.textContent=active?'성수 골목 운영 보고서':s.shopTitle;
    s.eyebrow.textContent=active?'제안 단계 · 가상 수치로 보는 무료 시범':s.shopCaption;
    if(!active && s.history.open)updateNight(s);
  }
  function render(host, opts) {
    if (!host || !A.nights || !A.nights.nights || !A.nights.nights.length) return;
    let s = store.get(host);
    if (!s || !host.contains(s.root)) s = build(host);
    s.opts = opts || {};
    // 결정 없이 실제 밤만 보는 보고서에는 그 이름을 쓴다
    const st = s.opts.state;
    const nt = st && st.result && A.alley.night(st,A.finder?.zoneName());
    const area=nt?s.opts.zone:A.finder?.ownerArea?.();
    if(s.selectArea && s.lastArea!==area){ s.selectArea(area);s.lastArea=area; }
    const title = !nt ? R().titleReal : owns(s) ? nt.mine.label + '의 연장 손익' : R().title;
    s.eyebrow.textContent = nt ? (owns(s) ? '가상 시연 · 사장님 보고서 · 22시~23시 30분' : '가상 시연 · 다음 날 보고서') : A.nights.through.slice(0,4)+'년 '+Number(A.nights.through.slice(5,7))+'월 · '+(s.answers?'서울시 기록과 현장 조사':'서울시 기록');
    s.root.classList.toggle('proof-only',!nt);
    if (s.realOnly !== !nt) {
      s.realOnly = !nt;
      s.history.open = !nt;
    }
    if (s.title.textContent !== title) s.title.textContent = title;
    s.shopCaption=s.eyebrow.textContent;
    s.shopTitle=title;
    updateTonight(s);
    s.switcher.hidden=!nt||!owns(s);
    switchView(s,!s.switcher.hidden&&!!s.operating);
    updateEnd(s);
  }

  function destroy(host) {
    const s = host && store.get(host);
    if (!s) return;
    if (s.popChart) s.popChart.destroy();
    if (s.payChart) s.payChart.destroy();
    s.root.remove();
    store.delete(host);
  }

  // ---------- 데이터 출처 ----------
  // 제목 '데이터 출처'는 이 화면을 여는 창이 단다. 여기서는 목록만 그린다
  function renderSources(host) {
    if (!host) return;
    const t = C().sources;
    const root = h('div', 'sv');
    add(root, h('p', 'sv-intro', t.intro));
    const list = h('ul', 'sv-list');
    A.sources.open.forEach((o) => {
      const li = h('li', 'sv-item');
      add(li, add(h('h3', 'sv-name', dataName(o.name) + ' '), h('span', 'sv-id', o.id)));
      const dl = h('dl', 'sv-meta');
      // 기간이 비어 있으면 js/nights.js의 기록 기간을 쓴다
      const period = o.period || R().collected(A.nights);
      add(dl, add(h('div'), h('dt', null, t.period), h('dd', null, period)));
      add(dl, add(h('div'), h('dt', null, t.used), h('dd', null, o.used)));
      const a = h('a', 'sv-link', t.open);
      a.href = o.url;
      a.setAttribute('aria-label',t.open+' · '+o.name+' (새 창)');
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      add(list, add(li, dl, a));
    });
    add(root, list);
    if (A.sources.other && A.sources.other.length) {
      add(root, h('h3', 'sv-sub', t.otherTitle));
      const other = h('ul', 'sv-other');
      A.sources.other.forEach((o) => {
        const a = h('a', 'sv-link', t.open);
        a.href=o.url;
        a.target='_blank';
        a.rel='noopener noreferrer';
        a.setAttribute('aria-label',t.open+' · '+o.name+' (새 창)');
        add(other, add(h('li'), h('span', 'sv-other-name', dataName(o.name)),
          add(h('span', 'sv-other-used'), h('span', null, t.used+' · '), document.createTextNode(o.used)),a));
      });
      add(root, other);
    }
    host.replaceChildren(root);
  }

  A.report = { render, destroy, data };
  A.sourcesView = { render: renderSources };
  if (typeof module !== 'undefined') module.exports = A.report;
})(globalThis.Alley = globalThis.Alley || {});

;

/* js/qr.js */
// QR 코드 만들기. ISO/IEC 18004를 따라 바이트 모드(UTF-8), 버전 1~10, 오류 정정 L·M·Q·H를 만든다.
// 외부 라이브러리 없이 동작한다. 결과는 true(검은 칸)와 false(흰 칸)의 2차원 배열이다.
(function (A) {
  // 오류 정정 수준별 형식 정보 비트와 표 안의 순서
  var LEVELS = { L: { bits: 1, i: 0 }, M: { bits: 0, i: 1 }, Q: { bits: 3, i: 2 }, H: { bits: 2, i: 3 } };

  // 표준 표 9: 버전마다 [L, M, Q, H] 각각 [블록당 정정 코드어 수, 묶음1 블록 수, 묶음1 데이터 수, 묶음2 블록 수, 묶음2 데이터 수]
  var BLOCKS = [null,
    [[7, 1, 19, 0, 0], [10, 1, 16, 0, 0], [13, 1, 13, 0, 0], [17, 1, 9, 0, 0]],
    [[10, 1, 34, 0, 0], [16, 1, 28, 0, 0], [22, 1, 22, 0, 0], [28, 1, 16, 0, 0]],
    [[15, 1, 55, 0, 0], [26, 1, 44, 0, 0], [18, 2, 17, 0, 0], [22, 2, 13, 0, 0]],
    [[20, 1, 80, 0, 0], [18, 2, 32, 0, 0], [26, 2, 24, 0, 0], [16, 4, 9, 0, 0]],
    [[26, 1, 108, 0, 0], [24, 2, 43, 0, 0], [18, 2, 15, 2, 16], [22, 2, 11, 2, 12]],
    [[18, 2, 68, 0, 0], [16, 4, 27, 0, 0], [24, 4, 19, 0, 0], [28, 4, 15, 0, 0]],
    [[20, 2, 78, 0, 0], [18, 4, 31, 0, 0], [18, 2, 14, 4, 15], [26, 4, 13, 1, 14]],
    [[24, 2, 97, 0, 0], [22, 2, 38, 2, 39], [22, 4, 18, 2, 19], [26, 4, 14, 2, 15]],
    [[30, 2, 116, 0, 0], [22, 3, 36, 2, 37], [20, 4, 16, 4, 17], [24, 4, 12, 4, 13]],
    [[18, 2, 68, 2, 69], [26, 4, 43, 1, 44], [24, 6, 19, 2, 20], [28, 6, 15, 2, 16]]
  ];
  var MAX_VERSION = 10;

  // 표준 8.8의 마스크 8가지. r은 행, c는 열이다.
  var MASKS = [
    function (r, c) { return (r + c) % 2 === 0; },
    function (r) { return r % 2 === 0; },
    function (r, c) { return c % 3 === 0; },
    function (r, c) { return (r + c) % 3 === 0; },
    function (r, c) { return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; },
    function (r, c) { return (r * c) % 2 + (r * c) % 3 === 0; },
    function (r, c) { return ((r * c) % 2 + (r * c) % 3) % 2 === 0; },
    function (r, c) { return ((r + c) % 2 + (r * c) % 3) % 2 === 0; }
  ];

  // GF(256) 지수표와 로그표. 원시 다항식은 x^8+x^4+x^3+x^2+1(0x11D)이다.
  var EXP = new Array(512), LOG = new Array(256);
  (function () {
    var x = 1;
    for (var i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11D; }
    for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];
  })();
  function mul(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }

  // 리드-솔로몬 정정 코드어를 만든다. 생성 다항식의 근은 α^0 … α^(n-1)이다.
  function reedSolomon(data, n) {
    var gen = [1];
    for (var i = 0; i < n; i++) {
      var next = new Array(gen.length + 1).fill(0);
      for (var j = 0; j < gen.length; j++) { next[j] ^= gen[j]; next[j + 1] ^= mul(gen[j], EXP[i]); }
      gen = next;
    }
    var rest = new Array(n).fill(0);
    data.forEach(function (byte) {
      var factor = byte ^ rest.shift();
      rest.push(0);
      for (var k = 0; k < n; k++) rest[k] ^= mul(gen[k + 1], factor);
    });
    return rest;
  }

  // 다항식 나눗셈의 나머지로 BCH 검사 비트를 붙인다(형식 정보와 버전 정보).
  function bch(value, poly, polyBits) {
    var r = value << (polyBits - 1);
    for (var b = 31; b >= polyBits - 1; b--) if ((r >>> b) & 1) r ^= poly << (b - polyBits + 1);
    return (value << (polyBits - 1)) | r;
  }

  function dataCodewords(spec) { return spec[1] * spec[2] + spec[3] * spec[4]; }
  function countBits(version) { return version < 10 ? 8 : 16; }

  // 정렬 패턴 중심 좌표. 버전 1은 없다.
  function alignment(version) {
    if (version === 1) return [];
    var n = Math.floor(version / 7) + 2, size = version * 4 + 17;
    var step = Math.ceil((version * 4 + 4) / (n * 2 - 2)) * 2, list = [];
    for (var p = size - 7; list.length < n - 1; p -= step) list.unshift(p);
    return [6].concat(list);
  }

  // 데이터 비트열을 만든다: 모드 0100, 길이, 바이트, 종료 0000, 채움 바이트 0xEC 0x11
  function encodeData(bytes, version, capacity) {
    var bits = [];
    function put(value, length) { for (var i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1); }
    put(4, 4);
    put(bytes.length, countBits(version));
    bytes.forEach(function (b) { put(b, 8); });
    put(0, Math.min(4, capacity * 8 - bits.length));
    put(0, (8 - bits.length % 8) % 8);
    for (var pad = 0xEC; bits.length < capacity * 8; pad ^= 0xEC ^ 0x11) put(pad, 8);
    var out = [];
    for (var i = 0; i < bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    return out;
  }

  // 블록으로 나누고 정정 코드어를 붙여 표준 순서대로 섞는다.
  function interleave(data, spec) {
    var blocks = [], pos = 0;
    for (var g = 0; g < 2; g++) {
      for (var b = 0; b < spec[1 + g * 2]; b++) {
        var part = data.slice(pos, pos + spec[2 + g * 2]);
        pos += part.length;
        blocks.push({ data: part, ec: reedSolomon(part, spec[0]) });
      }
    }
    var out = [], longest = Math.max(spec[2], spec[4]);
    for (var i = 0; i < longest; i++) blocks.forEach(function (bl) { if (i < bl.data.length) out.push(bl.data[i]); });
    for (var j = 0; j < spec[0]; j++) blocks.forEach(function (bl) { out.push(bl.ec[j]); });
    return out;
  }

  // 고정 패턴(파인더, 분리대, 타이밍, 정렬, 검은 칸)을 그리고 형식·버전 자리를 예약한다.
  function base(version) {
    var size = version * 4 + 17;
    var grid = [], fixed = [];
    for (var r = 0; r < size; r++) { grid.push(new Array(size).fill(false)); fixed.push(new Array(size).fill(false)); }
    function set(row, col, dark) { grid[row][col] = dark; fixed[row][col] = true; }
    [[0, 0], [0, size - 7], [size - 7, 0]].forEach(function (p) {
      for (var dr = -1; dr <= 7; dr++) for (var dc = -1; dc <= 7; dc++) {
        var row = p[0] + dr, col = p[1] + dc;
        if (row < 0 || col < 0 || row >= size || col >= size) continue;
        var ring = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
        set(row, col, ring !== 2 && ring !== 4);
      }
    });
    for (var i = 8; i < size - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    var centers = alignment(version), last = size - 7;
    centers.forEach(function (cr) {
      centers.forEach(function (cc) {
        // 파인더와 겹치는 세 모서리는 건너뛴다
        if ((cr === 6 && (cc === 6 || cc === last)) || (cr === last && cc === 6)) return;
        for (var dr = -2; dr <= 2; dr++) for (var dc = -2; dc <= 2; dc++) {
          set(cr + dr, cc + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
        }
      });
    });
    for (var k = 0; k < 9; k++) { fixed[8][k] = fixed[k][8] = true; }
    for (var m = 0; m < 8; m++) { fixed[8][size - 1 - m] = fixed[size - 1 - m][8] = true; }
    set(size - 8, 8, true);
    if (version >= 7) {
      var info = bch(version, 0x1F25, 13);
      for (var b = 0; b < 18; b++) {
        var dark = ((info >>> b) & 1) === 1, a = size - 11 + b % 3, c = Math.floor(b / 3);
        set(c, a, dark);
        set(a, c, dark);
      }
    }
    return { size: size, grid: grid, fixed: fixed };
  }

  // 코드어를 오른쪽 아래부터 두 열씩 지그재그로 채운다. 6번 열(타이밍)은 건너뛴다.
  function place(sym, codewords) {
    var size = sym.size, bit = 0, total = codewords.length * 8, upward = true;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var step = 0; step < size; step++) {
        var row = upward ? size - 1 - step : step;
        for (var d = 0; d < 2; d++) {
          var col = right - d;
          if (sym.fixed[row][col]) continue;
          sym.grid[row][col] = bit < total && ((codewords[bit >>> 3] >>> (7 - (bit & 7))) & 1) === 1;
          bit++;
        }
      }
      upward = !upward;
    }
  }

  // 형식 정보 15비트를 두 군데에 쓴다.
  function drawFormat(grid, levelBits, mask) {
    var size = grid.length, info = bch((levelBits << 3) | mask, 0x537, 11) ^ 0x5412;
    for (var i = 0; i < 15; i++) {
      var dark = ((info >>> i) & 1) === 1;
      if (i < 6) grid[i][8] = dark;
      else if (i < 8) grid[i + 1][8] = dark;
      else if (i === 8) grid[8][7] = dark;
      else grid[8][14 - i] = dark;
      if (i < 8) grid[8][size - 1 - i] = dark;
      else grid[size - 15 + i][8] = dark;
    }
  }

  // 표준 7.8.3의 벌점 네 가지를 더한다.
  function penalty(grid) {
    var size = grid.length, score = 0, dark = 0;
    var lines = [];
    for (var i = 0; i < size; i++) {
      lines.push(grid[i]);
      lines.push(grid.map(function (row) { return row[i]; }));
    }
    lines.forEach(function (line) {
      for (var s = 0; s < size;) {
        var e = s;
        while (e < size && line[e] === line[s]) e++;
        if (e - s >= 5) score += e - s - 2;
        s = e;
      }
      var padded = [false, false, false, false].concat(line, [false, false, false, false]);
      var text = padded.map(function (v) { return v ? '1' : '0'; }).join('');
      for (var p = text.indexOf('1011101'); p !== -1; p = text.indexOf('1011101', p + 1)) {
        if (text.slice(p - 4, p) === '0000') score += 40;
        if (text.slice(p + 7, p + 11) === '0000') score += 40;
      }
    });
    for (var r = 0; r < size; r++) {
      for (var c = 0; c < size; c++) {
        if (grid[r][c]) dark++;
        if (r < size - 1 && c < size - 1 && grid[r][c] === grid[r][c + 1] &&
            grid[r][c] === grid[r + 1][c] && grid[r][c] === grid[r + 1][c + 1]) score += 3;
      }
    }
    return score + Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
  }

  // 글자를 넣을 수 있는 가장 작은 버전을 고르고, 벌점이 가장 낮은 마스크로 그린다.
  function matrix(text, level) {
    var lv = LEVELS[level === undefined ? 'M' : level];
    if (!lv) throw new RangeError('qr: level must be L, M, Q or H');
    var bytes = Array.from(new TextEncoder().encode(String(text)));
    var version = 1;
    while (version <= MAX_VERSION &&
      4 + countBits(version) + bytes.length * 8 > dataCodewords(BLOCKS[version][lv.i]) * 8) version++;
    if (version > MAX_VERSION) {
      var most = Math.floor((dataCodewords(BLOCKS[MAX_VERSION][lv.i]) * 8 - 20) / 8);
      throw new RangeError('qr: text is ' + bytes.length + ' bytes, level ' + (level || 'M') + ' holds at most ' + most);
    }
    var spec = BLOCKS[version][lv.i];
    var sym = base(version);
    place(sym, interleave(encodeData(bytes, version, dataCodewords(spec)), spec));
    var best = null;
    for (var mask = 0; mask < 8; mask++) {
      var grid = sym.grid.map(function (row, r) {
        return row.map(function (v, c) { return sym.fixed[r][c] ? v : v !== MASKS[mask](r, c); });
      });
      drawFormat(grid, lv.bits, mask);
      var score = penalty(grid);
      if (!best || score < best.score) best = { grid: grid, score: score };
    }
    return best.grid;
  }

  function escapeXml(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  // SVG 문자열을 만든다. 검은 칸은 가로로 이어 붙여 path 하나로 그린다.
  function svg(text, opts) {
    var o = opts || {};
    var grid = matrix(text, o.level === undefined ? 'M' : o.level);
    var margin = Number.isFinite(o.margin) ? Math.max(0, Math.floor(o.margin)) : 4;
    var dark = o.dark || '#131D38', light = o.light || '#FFFFFF';
    var full = grid.length + margin * 2, d = '';
    grid.forEach(function (row, r) {
      for (var c = 0; c < row.length;) {
        if (!row[c]) { c++; continue; }
        var e = c;
        while (e < row.length && row[e]) e++;
        d += 'M' + (c + margin) + ' ' + (r + margin) + 'h' + (e - c) + 'v1h-' + (e - c) + 'z';
        c = e;
      }
    });
    var label = o.label === undefined ? '' : ' aria-label="' + escapeXml(o.label) + '"';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + full + ' ' + full + '" role="img"' + label +
      ' shape-rendering="crispEdges"><rect width="' + full + '" height="' + full + '" fill="' + escapeXml(light) + '"/>' +
      '<path fill="' + escapeXml(dark) + '" d="' + d + '"/></svg>';
  }

  A.qr = { matrix: matrix, svg: svg };
  if (typeof module !== 'undefined') module.exports = A.qr;
})(globalThis.Alley = globalThis.Alley || {});
