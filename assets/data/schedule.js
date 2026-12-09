/* ============================================================
   GARUDA Academy Korea — 교육 일정 (단일 원본)
   ------------------------------------------------------------
   원본: ~/Desktop/Garuda-홈페이지/GARUDA-프로그램/GARUDA-교육일정.numbers
   /academy/ · /programs/ · 홈 · /pilates/ · /barre/ 가 이 파일을 읽는다.

   ▸ 정규 과정 일정 (sessions)
     prog   : programs.js 의 과정 id (소개 페이지·과정 정보와 연결)
     cls    : 반 구분 (주중반(집중반) / 주말반 등)
     dates  : 실제 교육일 'YYYY-MM-DD' 전부 (연속되지 않아도 됨)
     time   : 교육 시간 (요일마다 다르면 '토 13:30–17:30 · 일 09:00–13:00')
     place  : 교육 장소
     price  : 이 기수 교육비(원). 비워 두면 courses.js 의 과정 수강료를 쓴다
     early  : 얼리버드 마감 = 교육 시작일 기준 N주 전. 0 이면 얼리버드 없음
     earlyUntil : 얼리버드 마감일을 날짜로 직접 지정 'YYYY-MM-DD' (있으면 early 보다 우선)
     payLink : 이 기수 전용 토스 결제 링크(예약금·사전등록비). 비우면 config.js 의 depositPayLink
     balance : 이 기수의 잔금 안내 문구. 비우면 config.js 의 balanceNotice
              마감일까지는 20% 할인가, 이후에는 자동으로 정상가 표시
     note   : 추가 안내 (선택)

   ▸ 특별 프로그램 (events) — 워크숍·체험 등 정규 과정이 아닌 것
     tiers  : 기간별 가격 [[이 날짜까지, 금액, 토스 결제 링크], ...]. 마지막 금액이 정상가.
              결제 링크가 비어 있는 기간에는 신청서만 받고 결제 링크를 따로 안내한다
     apply  : true 면 홈페이지 신청서(/apply/?e=id)로 신청·결제. 없으면 카카오톡 신청
     payNow : 토스 결제 링크. 있으면 카드에 '결제신청' 버튼 — 신청서 없이 바로 결제(참가자 정보는 토스 상점관리자에서 확인)
              홈페이지 결제(tossClientKey)가 연결되면 그쪽이 우선. payNote 는 결제 링크로 받을 때만 카드에 보이는 안내
     cap    : 정원(명). 있으면 Apps Script 가 결제 승인 직전에 인원을 세어 넘치면 승인하지 않는다(청구 없음).
              정원 관리 대상은 Apps Script(Code.gs) CAPPED 목록에도 같은 id 앞부분·정원·금액이 있어야 한다

   ▸ 원데이 클래스 (oneday) — 한 줄에 한 수업 [날짜, 시작 시간, 과정 id, 표시 이름]
     onedayBase 의 장소·참가비·정원·수업 시간이 모든 줄에 붙고, 화면에서는 특별 프로그램(events)처럼 쓰인다.
     id 는 'oneday-날짜' (같은 날 두 수업이면 'oneday-날짜-시간'). 지난 날짜는 자동으로 숨는다
   ============================================================ */

window.GARUDA_SCHEDULE = {
  earlyRate: 0.2,

  events: [
    /* 1/30 Gateway: 카드 한 장, 정원 10명. 룸 2개에서 조를 나눠 진행하고 조(수업 순서)는 현장에서 배정 (2026-12-09 결정)
       정원을 바꾸면 apps-script/Code.gs 의 CAPPED 도 같이 바꾸고 새 버전으로 배포할 것 */
    {
      id: 'gateway-2027-01-30',
      title: 'GARUDA Gateway',
      sub: 'Barre · Reformer · 정원 10명',
      dates: ['2027-01-30'],
      place: '서울역센터',
      price: 90000,
      cap: 10,
      apply: true,
      slots: [
        ['14:00', 'GARUDA Barre', 'barre-foundation'],
        ['15:00', 'GARUDA Reformer', 'reformer']
      ],
      desc: [
        '이 프로그램은 GARUDA 정규과정 전에 GARUDA 움직임원리와 특징을 경험하고 자신들만의 도입방향을 설계할 수 있는 시간입니다.',
        '두 개의 룸에서 조를 나눠 진행하며, 수업 순서(Barre·Reformer)는 현장에서 배정합니다. 각 수업은 50분이며, 모든 참가자가 2가지 수업을 모두 참가합니다.'
      ]
    }
  ],

  onedayBase: { title: 'GARUDA One Day', place: '서울역센터', price: 50000, cap: 5, mins: 50 },
  oneday: [
    ['2026-12-19', '17:30', 'barre-foundation', 'Barre'],
    ['2026-12-23', '15:00', 'sling', 'Sling'],
    ['2026-12-30', '15:00', 'barre-foundation', 'Barre'],
    ['2027-01-06', '15:00', 'reformer', 'Reformer'],
    ['2027-01-08', '15:00', 'barre-foundation', 'Barre'],
    ['2027-01-13', '15:00', 'barre-foundation', 'Barre'],
    ['2027-01-15', '15:00', 'sling', 'Sling'],
    ['2027-01-20', '15:00', 'reformer', 'Reformer'],
    ['2027-01-22', '15:00', 'brick-ghara', 'Brick'],
    ['2027-01-27', '15:00', 'mat-foundation', 'Mat'],
    ['2027-01-29', '15:00', 'chakra', 'Chakra']
  ],

  sessions: [
    {prog: 'barre-foundation', cls: '주중반(집중반)', dates: ['2026-10-26','2026-10-27','2026-10-28','2026-10-29','2026-10-30'],
     time: '13:00–17:30', place: '서울역센터', price: 2500000, early: 2},
    {prog: 'barre-foundation', cls: '주말반', dates: ['2026-11-21','2026-11-22','2026-11-28','2026-11-29','2026-12-05','2026-12-06'],
     time: '토 13:30–17:30 · 일 09:00–13:00', place: '광화문센터', price: 2500000, early: 3},
    {prog: 'sling', cls: '주말반', dates: ['2026-12-12','2026-12-13','2026-12-19'],
     time: '토 13:30–17:30 · 일 09:00–13:00', place: '서울역센터', price: 1200000, early: 3},
    /* 1월 주말반: Reformer 주말반(1/9·10·16·17·30·31)을 Barre Foundation 으로 변경 (2026-12-08 결정) */
    {prog: 'barre-foundation', cls: '주말반', dates: ['2027-01-09','2027-01-10','2027-01-16','2027-01-17','2027-01-23','2027-01-24'],
     time: '토 14:00–18:00 · 일 09:00–13:00', place: '서울역센터', price: 2500000, earlyUntil: '2027-01-03',
     payLink: 'https://buy.tosspayments.com/products/ZmBnLpyPpM',   // 토스 상품 'GARUDA Barre_1월교육 사전등록비' 30만원
     balance: '사전등록비 30만원을 결제하고, 잔금은 교육 첫날 현장에서 결제합니다.',
     note: '사전등록비 30만원 · 잔금은 교육 첫날 현장 결제'},
    {prog: 'reformer', cls: '주중반(집중반)', dates: ['2027-01-18','2027-01-19','2027-01-20','2027-01-21','2027-01-22','2027-01-23'],
     time: '09:00–13:00', place: 'Jakarta', price: 2500000, early: 3, note: 'Jakarta 에 위치한 RAIA Pilates Studio 에서 진행됩니다.'},
    {prog: 'barre-foundation', cls: '주중반(집중반)', dates: ['2027-01-18','2027-01-19','2027-01-20','2027-01-21','2027-01-22','2027-01-23'],
     time: '14:00–18:00', place: 'Jakarta', price: 2500000, early: 3, note: 'Jakarta 에 위치한 RAIA Pilates Studio 에서 진행됩니다.'},
    {prog: 'mat-foundation', cls: '주중반(집중반)', dates: ['2027-02-15','2027-02-16','2027-02-17','2027-02-18','2027-02-19','2027-02-20'],
     time: '09:00–13:00', place: '서울역센터', price: 2500000, early: 3},
    {prog: 'apparatus-a', cls: '주중반(집중반)', dates: ['2027-02-15','2027-02-16','2027-02-17','2027-02-18','2027-02-19','2027-02-20'],
     time: '14:00–18:00', place: '서울역센터', price: 2500000, early: 3},
    {prog: 'sling', cls: '토·일·월', dates: ['2027-02-27','2027-02-28','2027-03-01'],
     time: '09:00–13:00', place: '서울역센터', price: null, early: 3},
    {prog: 'brick-ghara', cls: '토·일·월', dates: ['2027-02-27','2027-02-28','2027-03-01'],
     time: '14:00–18:00', place: '서울역센터', price: null, early: 3},
    {prog: 'barre-foundation', cls: '주중반(집중반)', dates: ['2027-03-15','2027-03-16','2027-03-17','2027-03-18','2027-03-19'],
     time: '13:00–17:30', place: '서울역센터', price: null, early: 3},
    {prog: 'chair-dhara', cls: '주말반', dates: ['2027-03-20','2027-03-21','2027-03-27','2027-03-28'],
     time: '09:00–13:00', place: '서울역센터', price: null, early: 3},
    /* 일정표에는 3/20·21·27·28 4일로 적혀 있으나 과정이 3일 12시간이므로 3일로 게시 (2026-09-27 결정) */
    {prog: 'chakra', cls: '주말반', dates: ['2027-03-20','2027-03-21','2027-03-27'],
     time: '14:00–18:00', place: '서울역센터', price: null, early: 3}
  ]
};

/* ── 공통 계산 (각 페이지에서 사용) ───────────────────────────── */
window.GARUDA_SCHED = (function () {
  const D = window.GARUDA_SCHEDULE;
  /* 원데이 클래스 → 특별 프로그램 형식으로 펼친다 (신청서 /apply/?e=id 와 결제가 그대로 동작) */
  if (D.oneday && !D._onedayDone) {
    const B = D.onedayBase || {}, seen = {};
    D.oneday.forEach(([date, time, prog, name]) => {
      let id = 'oneday-' + date; if (seen[id]) id += '-' + time.replace(':', ''); seen[id] = 1;
      D.events.push({ id, kind: 'oneday', title: B.title || 'GARUDA One Day', sub: name, dates: [date], place: B.place,
        price: B.price, cap: B.cap, mins: B.mins || 50, apply: true, slots: [[time, 'GARUDA ' + name, prog]] });
    });
    D._onedayDone = true;
  }
  const W = '일월화수목금토';
  const day = s => new Date(s + 'T00:00:00');
  const today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const md = s => { const d = day(s); return `${d.getMonth() + 1}.${d.getDate()}`; };
  const wd = s => W[day(s).getDay()];

  /* '10.24(토) 25(일) 31(토) · 11.1(일) 7(토) 8(일)' — 같은 달은 날짜만 */
  function datesText(ds) {
    const out = []; let m = -1;
    ds.forEach(s => {
      const d = day(s);
      if (d.getMonth() !== m) { m = d.getMonth(); out.push(`${m + 1}.${d.getDate()}(${wd(s)})`); }
      else out.push(`${d.getDate()}(${wd(s)})`);
    });
    return out.join(' ');
  }
  /* 연속된 날짜면 '1.18(월) – 1.23(토)' 로 짧게 */
  function rangeText(ds) {
    const a = day(ds[0]), b = day(ds[ds.length - 1]);
    const consecutive = (b - a) / 864e5 === ds.length - 1;
    return consecutive && ds.length > 2 ? `${md(ds[0])}(${wd(ds[0])}) – ${md(ds[ds.length - 1])}(${wd(ds[ds.length - 1])})` : datesText(ds);
  }
  function earlyEnd(x) {
    if (x.earlyUntil) return day(x.earlyUntil);
    if (!x.early) return null;
    const d = day(x.dates[0]); d.setDate(d.getDate() - x.early * 7); return d;
  }
  /* 기수 가격: {regular, now, until(Date|null)} */
  function price(x, courseFee) {
    const regular = x.price || courseFee || null;
    const end = earlyEnd(x);
    const on = regular && end && today() <= end;
    return { regular, now: on ? Math.round(regular * (1 - D.earlyRate)) : regular, until: on ? end : null };
  }
  function tierPrice(ev) {
    const t = today();
    for (const [until, amt, link] of ev.tiers) if (!until || t <= day(until)) return { now: amt, until: until ? day(until) : null, link: link || '' };
  }
  const upcoming = list => list.filter(x => day(x.dates[x.dates.length - 1]) >= today())
                                .sort((a, b) => a.dates[0] < b.dates[0] ? -1 : a.dates[0] > b.dates[0] ? 1 : 0);
  /* 정원 있는 행사의 신청 인원 {행사id: 인원} — Apps Script 에서 받아 온다.
     연결 설정(config.js)이 없거나, 빌드용 크롬(미리 그리기)이면 null → 화면은 '정원 N명'만 표시 */
  let seatsP = null;
  function seats() {
    const C = window.GARUDA_CONFIG;
    if (!C || !C.applyEndpoint || /HeadlessChrome/.test(navigator.userAgent)) return Promise.resolve(null);
    return seatsP || (seatsP = fetch(C.applyEndpoint + '?action=seats').then(r => r.json()).then(j => j && j.ok ? j.taken : null).catch(() => null));
  }
  /* 온라인 결제로 정원 관리가 되는 행사인지 (결제위젯 키가 있어야 승인 직전 정원 확인이 가능) */
  const online = e => !!(e.apply && e.cap && window.GARUDA_CONFIG && window.GARUDA_CONFIG.applyEndpoint && window.GARUDA_CONFIG.tossClientKey);
  /* 원데이 클래스 목록 (홈·/academy/ 공통). 각 페이지 CSS 의 .odlist 규칙으로 모양을 잡는다 */
  const KAKAO = (window.GARUDA_PROGRAMS && window.GARUDA_PROGRAMS.kakao) || 'https://pf.kakao.com/_xexjbUT/chat';
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  function onedayHTML(list) {
    return list.map(e => {
      const [t, name, pid] = e.slots[0];
      const go = online(e) ? `<a class="od-b" href="/apply/?e=${esc(e.id)}" data-od="${esc(e.id)}">신청·결제</a>`
                           : `<a class="od-b" href="${KAKAO}" target="_blank" rel="noopener" data-od="${esc(e.id)}">카톡 신청</a>`;
      return `<li class="odr"><span class="od-d"><b>${md(e.dates[0])}</b> (${wd(e.dates[0])})<i>${esc(t)}</i></span>` +
        `<span class="od-n">${pid ? `<a href="/programs/${esc(pid)}/">${esc(name)}</a>` : esc(name)}<small>${e.mins || 50}분 · ${esc(e.place)} · ${(e.price / 10000).toLocaleString('ko-KR')}만원</small></span>` +
        `<span class="od-s"${online(e) ? ` data-seat="${esc(e.id)}" data-cap="${e.cap || ''}"` : ''}>${e.cap ? `정원 ${e.cap}명` : ''}</span>${go}</li>`;
    }).join('');
  }
  /* 남은 자리 표시: 'data-seat' 칸을 '잔여 N석' / '마감'으로 바꾸고, 마감이면 버튼을 막는다.
     data-seat 는 홈페이지 결제(online)인 행사에만 붙인다 — 결제 링크·카카오톡 신청은 시트에 안 쌓여 숫자가 맞지 않기 때문 */
  /* 특별 프로그램(Gateway) 강조 카드 — 홈·/experience/ 공통. 원데이 목록과 헷갈리지 않게 모양을 다르게 한다 */
  function gatewayHTML(e) {
    const won = v => v.toLocaleString('ko-KR') + '원', man = v => (v / 10000).toLocaleString('ko-KR') + '만원';
    const d = day(e.dates[0]), slots = e.slots || [];
    const end = (() => { const t = (slots[slots.length - 1] || [])[0]; if (!t) return ''; const [h, m] = t.split(':').map(Number), x = h * 60 + m + 50; return `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`; })();
    const kakao = 'https://pf.kakao.com/_xexjbUT/chat';
    const go = online(e) ? `<a class="gf-btn" href="/apply/?e=${esc(e.id)}" data-od="${esc(e.id)}">Gateway 신청하고 결제하기 · ${won(e.price)}</a>`
      : `<a class="gf-btn" href="${kakao}" target="_blank" rel="noopener">카카오톡으로 Gateway 신청하기 · ${won(e.price)}</a>`;
    return `<article class="gwfeat">
      <div class="gf-l">
        <p class="gf-badge">Special · 단 하루 진행</p>
        <h3>${esc(e.title)}</h3>
        <p class="gf-sub">하루에 ${slots.length}가지 프로그램을 연달아 경험하는 특별 프로그램</p>
        <dl class="gf-facts">
          <div><dt>날짜</dt><dd>${d.getMonth() + 1}.${d.getDate()}(${wd(e.dates[0])})</dd></div>
          <div><dt>시간</dt><dd>${slots[0] ? slots[0][0] : ''}${end ? '–' + end : ''}</dd></div>
          <div><dt>참가비</dt><dd>${man(e.price)}</dd></div>
          <div><dt>정원</dt><dd><span${e.cap && online(e) ? ` data-seat="${esc(e.id)}" data-cap="${e.cap}"` : ''}>${e.cap ? e.cap + '명' : '-'}</span></dd></div>
        </dl>
        ${e.desc ? `<p class="gf-desc">${esc(e.desc[e.desc.length - 1])}</p>` : ''}
      </div>
      <div class="gf-r">
        <ol class="gf-tl">${slots.map(([t, n], i) => `<li><span class="t">${esc(t)}</span><span class="n">${esc(n)}<small>${i + 1}교시 · 50분</small></span></li>`).join('')}</ol>
        ${go}
        <p class="gf-note">${esc(e.place)} · ${slots.length}가지 수업 모두 참가</p>
      </div>
    </article>`;
  }
  function fillSeats(root) {
    return seats().then(taken => {
      if (!taken || !root) return;
      root.querySelectorAll('[data-seat]').forEach(el => {
        const cap = Number(el.dataset.cap); if (!cap) return;
        const left = Math.max(0, cap - (taken[el.dataset.seat] || 0));
        el.textContent = left ? `잔여 ${left}석` : ''; el.classList.toggle('few', left > 0 && left <= 2); el.classList.toggle('full', !left);
        const b = root.querySelector(`[data-od="${el.dataset.seat}"]`);
        if (b && !left) { const x = document.createElement('span'); x.className = b.className + ' off'; x.textContent = '마감'; b.replaceWith(x); }
      });
    });
  }
  return { D, day, iso, md, wd, datesText, rangeText, price, tierPrice, upcoming, earlyEnd, seats, online, onedayHTML, gatewayHTML, fillSeats };
})();
