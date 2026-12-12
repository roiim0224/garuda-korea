/* ============================================================
   과정 페이지 자주 묻는 질문 — 확정 데이터에서 자동으로 만든다 (지어낸 내용 없음)
   ------------------------------------------------------------
   - 화면(/programs/<id>/ 의 '자주 묻는 질문')과 구조화 데이터(FAQPage, tools/build.mjs)가
     이 함수 하나를 같이 쓴다 → 두 곳의 글자가 항상 같다
   - 재료: courses.js(기간·수강료·장비·대상) · programs.js(이름·선행 조건) · schedule.js(다가오는 기수)
   - 일정 답변은 빌드한 날 기준이다. 일정을 바꾸면 node tools/build.mjs 를 다시 실행
   - 과정마다 따로 넣고 싶은 질문은 programs.js 그 과정에 faq:[['질문','답'], …] 로 적으면 맨 앞에 붙는다
   ============================================================ */
window.GARUDA_FAQ = function (p, f, sessions, X) {
  const won = n => (n / 10000).toLocaleString('ko-KR') + '만원';
  // '이에요/예요' — 마지막 한글 글자에 받침이 있으면 '이에요'
  const ieyo = w => { const c = String(w).trim().slice(-1).charCodeAt(0); return w + (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? '이에요' : '예요'); };
  const FOUNDATION = ['mat-foundation', 'barre-foundation', 'apparatus-a'];
  const out = [...(p.faq || [])];
  const d = f ? f.d : p.days, h = f ? f.h : p.hours;

  // 1) 기간·수강료
  if (f) out.push([`${p.name} 과정은 기간과 수강료가 어떻게 되나요?`,
    `${f.d}일 동안 총 ${f.h}시간 교육하고, 수강료는 ${won(f.c)}이에요. 기수마다 정한 얼리버드 기간(보통 교육 시작 2~3주 전까지)에 신청하면 20% 할인된 금액이 적용돼요.`]);
  else if (d) out.push([`${p.name} 과정은 기간과 수강료가 어떻게 되나요?`,
    `${d}일 동안 총 ${h}시간 교육해요. 수강료는 확정되는 대로 홈페이지에 공개해요.`]);

  // 2) 장비
  if (f && f.eq) {
    const base = f.eq.replace(/\s*[(—].*$/, '').trim();
    const note = /정품 구매 가능/.test(f.eq) ? ' 가루다 정품을 구매할 수도 있어요.'
      : /별도 준비/.test(f.eq) ? ' 장비는 스튜디오에서 따로 준비해요.'
      : /확인 필요/.test(f.eq) ? ' 보유한 장비가 맞는지는 상담 때 확인해 드려요.' : '';
    out.push([`${p.name} 수업을 하려면 어떤 장비가 필요한가요?`, `필요한 장비는 ${ieyo(base)}.${note}`]);
  }

  // 3) 수강 대상·선행 조건
  out.push([`누가 들을 수 있나요? 선행 조건이 있나요?`,
    (p.pre ? `${ieyo(p.pre)}.` : '선행 조건은 없어요. 원하는 과정부터 들을 수 있어요. ')
    + (f && f.who ? `특히 ${f.who}에게 맞는 과정이에요. ` : '')
    + (p.pre ? '' : '필라테스 지도 경험이 없어도 수강할 수 있고, 모든 수업을 영어로도 진행할 수 있어요.')]);

  // 4) 자격·인증
  out.push([`수료하면 자격증이 나오나요?`,
    '인증시험에 합격하면 가루다 자격증이 발급되고, 미국 PMA 보수교육 학점으로 인정돼요. 발급 후 2년 안에 리뷰 과정을 1회 들으면 자격이 유지돼요. 수료 후에는 가루다 인증강사로 등록을 요청할 수 있어요.'
    + (FOUNDATION.includes(p.id) ? ' 이 과정은 Foundation 과정 (Mat, Barre, Apparatus) 중 하나로, 세 과정을 모두 이수하면 스튜디오가 가루다 인증센터가 될 수 있어요.' : '')]);

  // 5) 다음 일정·장소
  const list = (sessions || []).filter(s => s.prog === p.id);
  if (list.length) {
    const one = s => [`${X.day(s.dates[0]).getFullYear()}년 ${X.rangeText(s.dates)}`, `${s.dates.length}일 ${s.cls || ''}`.trim(),
      s.place === '서울역센터' ? '바디녹스 서울역센터' : s.place, s.time].filter(Boolean).join(', ');
    out.push([`${p.name} 다음 교육 일정은 언제인가요?`,
      `예정된 기수는 ${list.slice(0, 3).map(x => `‘${one(x)}’`).join(', ')}${list.length > 3 ? ` 외 ${list.length - 3}개` : ''}예요. 기수를 골라 홈페이지에서 바로 신청할 수 있어요.`]);
  } else out.push([`${p.name} 다음 교육 일정은 언제인가요?`,
    '지금 공개된 기수는 없어요. 카카오톡 채널로 문의하시면 다음 일정을 먼저 안내해 드려요. 교육은 바디녹스 서울역센터(서울 용산구 한강대로 366 남산트윈시티)에서 해요.']);
  return out;
};
