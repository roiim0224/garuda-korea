/* ============================================================
   GARUDA Academy Korea — 영어 페이지(/en/…) 공통 사전
   ------------------------------------------------------------
   영어 페이지는 한국어 페이지와 같은 데이터 파일(courses.js · schedule.js · programs.js · config.js)을 읽고,
   그 뒤에 이 파일을 불러 화면에 나오는 한국어 데이터 값을 영어로 바꾼다.
   → 일정·수강료를 바꾸면 영어 페이지도 자동으로 같이 바뀐다. 한국어 페이지는 이 파일을 읽지 않는다.

   불러오는 순서 (영어 페이지 <head> 또는 본문 스크립트 앞):
     courses.js → programs.js → programs.en.js → schedule.js → config.js → faq.js(선택) → faq.en.js(선택) → en.js

   새 장소·반 이름 등을 schedule.js 에 쓰면 아래 WORDS 에 영어를 추가할 것.
   (빠진 값은 한국어 그대로 보인다 — 빌드가 /en/ 페이지에 한글이 남으면 경고한다)
   ============================================================ */
(function () {
  const W = window;

  /* ── 1. 데이터에 나오는 한국어 값 → 영어 ─────────────────────── */
  const WORDS = {
    /* 장소 */
    '서울역센터': 'Seoul Station Centre',
    '광화문센터': 'Gwanghwamun Centre',
    'GARUDA Korea Center (바디녹스 서울역센터)': 'GARUDA Korea Center (Bodynox Seoul Station Centre)',
    '바디녹스 광화문 센터': 'Bodynox Gwanghwamun Centre',
    /* 반 구분 */
    '주중반(집중반)': 'Weekday intensive',
    '주말반': 'Weekend course',
    '토·일·월': 'Sat · Sun · Mon',
    /* 일정 메모·잔금 안내 */
    'Jakarta 에 위치한 RAIA Pilates Studio 에서 진행됩니다.': 'Held at RAIA Pilates Studio in Jakarta.',
    '사전등록비 30만원 · 잔금은 교육 첫날 현장 결제': 'Pre-registration fee KRW 300,000 · balance paid on the first day',
    '사전등록비 30만원을 결제하고, 잔금은 교육 첫날 현장에서 결제합니다.': 'Pay the KRW 300,000 pre-registration fee now; the balance is paid on site on the first day.',
    '예약금 결제가 확인되면 1영업일 이내에 잔금 결제 링크를 문자와 이메일로 보내드립니다.': 'Once your deposit is confirmed, we send the balance payment link by text and email within one business day.',
    /* 특별 프로그램 */
    'Barre · Reformer · 정원 10명': 'Barre · Reformer · up to 10 people',
    '이 프로그램은 GARUDA 정규과정 전에 GARUDA 움직임원리와 특징을 경험하고 자신들만의 도입방향을 설계할 수 있는 시간입니다.':
      'Before committing to a full GARUDA course, experience the principles and character of GARUDA movement and plan how you might bring it into your own teaching.',
    '두 개의 룸에서 조를 나눠 진행하며, 수업 순서(Barre·Reformer)는 현장에서 배정합니다. 각 수업은 50분이며, 모든 참가자가 2가지 수업을 모두 참가합니다.':
      'Participants are split into two groups across two rooms; the order (Barre or Reformer first) is assigned on the day. Each class is 50 minutes and everyone takes both classes.',
    /* 과정 분류 */
    '매트': 'Mat', '소도구': 'Small equipment', '기구': 'Apparatus'
  };
  const DAYS = { '일': 'Sun', '월': 'Mon', '화': 'Tue', '수': 'Wed', '목': 'Thu', '금': 'Fri', '토': 'Sat' };
  /* 문장 그대로 있으면 사전, 아니면 '토 13:30–17:30 · 일 09:00–13:00' 같은 요일 글자만 바꾼다 */
  function T(s) {
    if (s == null) return s;
    s = String(s);
    if (WORDS[s] != null) return WORDS[s];
    return s.replace(/(^|[\s·(])([일월화수목금토])(?=[\s·)]|$)/g, (m, a, d) => a + DAYS[d]);
  }

  /* ── 2. 과정 기본 정보 (courses.js) ─────────────────────────── */
  const COURSE = {
    'mat-f':  { eq: 'Mat (official GARUDA mat available to buy)', who: 'Pilates and yoga teachers, and teachers in training' },
    'mat-ss': { eq: 'Mat (official GARUDA mat available to buy)', who: 'Teachers who want to widen their mat repertoire' },
    'app-g':  { eq: 'Garuda Apparatus (official equipment available to buy)', who: 'Teachers and studio owners running apparatus classes' },
    'app-r':  { eq: 'Reformer (please check your own equipment)', who: 'Teachers running reformer classes' },
    'aux-b':  { eq: 'Barre — use your own', who: 'Studios that want to add group class programmes' },
    'aux-d':  { eq: 'Stool chair — use your own', who: 'Teachers working with rehabilitation and older clients' },
    'aux-c':  { eq: 'Foam roller (official GARUDA roller available to buy)', who: 'Teachers who want a short first course in GARUDA' },
    'aux-g':  { eq: 'Yoga blocks — use your own', who: 'Teachers who need a pelvic stability programme' },
    'aux-t':  { eq: 'Sling belt (official GARUDA sling available to buy)', who: 'Studios introducing traction and release work' }
  };
  (W.GARUDA_COURSES || []).forEach(c => {
    const e = COURSE[c.id] || {};
    c.ko = c.kr; c.kr = c.en;          /* 화면이 kr 을 쓰는 곳도 영어 이름이 나오게 */
    if (e.eq) c.eq = e.eq;
    if (e.who) c.who = e.who;
  });

  /* ── 3. 과정 소개 (programs.js ← programs.en.js) ─────────────── */
  const P = W.GARUDA_PROGRAMS, PE = W.GARUDA_PROGRAMS_EN;
  if (P) {
    (P.categories || []).forEach(c => { c.ko = c.kr; c.kr = (PE && PE.categories && PE.categories[c.key]) || T(c.kr); });
    (P.programs || []).forEach(p => {
      p.ko = p.kr; p.kr = p.name;
      const e = PE && PE.programs && PE.programs[p.id];
      if (e) Object.keys(e).forEach(k => { p[k] = e[k]; });
    });
  }

  /* ── 4. 일정 (schedule.js) ─────────────────────────────────── */
  const D = W.GARUDA_SCHEDULE, S = W.GARUDA_SCHED;
  if (D) {
    const fix = x => ['cls', 'time', 'place', 'note', 'balance', 'sub', 'title'].forEach(k => { if (x[k] != null) x[k] = T(x[k]); });
    (D.sessions || []).forEach(fix);
    (D.events || []).forEach(e => { fix(e); if (e.desc) e.desc = e.desc.map(T); });
    if (D.onedayBase) fix(D.onedayBase);
  }
  if (W.GARUDA_CONFIG && W.GARUDA_CONFIG.balanceNotice) W.GARUDA_CONFIG.balanceNotice = T(W.GARUDA_CONFIG.balanceNotice);

  /* ── 5. 날짜·금액 표기 ─────────────────────────────────────── */
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const day = s => new Date(s + 'T00:00:00');
  const krw = v => 'KRW ' + Number(v).toLocaleString('en-US');
  const md = s => { const d = day(s); return `${MON[d.getMonth()]} ${d.getDate()}`; };
  const wd = s => WD[day(s).getDay()];
  const dmy = d => `${MON[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;   /* Date → 'Jan 3, 2027' */
  /* 'Jan 9 (Sat), 10 (Sun), 16 (Sat) · Feb 1 (Mon)' — 같은 달은 날짜만 */
  function datesText(ds) {
    const out = []; let m = -1;
    ds.forEach(s => {
      const d = day(s);
      if (d.getMonth() !== m) { m = d.getMonth(); out.push(`${MON[m]} ${d.getDate()} (${wd(s)})`); }
      else out.push(`${d.getDate()} (${wd(s)})`);
    });
    return out.join(', ');
  }
  /* 연속된 날짜면 'Jan 18 (Mon) – Jan 23 (Sat)' */
  function rangeText(ds) {
    const a = day(ds[0]), b = day(ds[ds.length - 1]);
    const consecutive = (b - a) / 864e5 === ds.length - 1;
    return consecutive && ds.length > 2 ? `${md(ds[0])} (${wd(ds[0])}) – ${md(ds[ds.length - 1])} (${wd(ds[ds.length - 1])})` : datesText(ds);
  }

  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const KAKAO = (P && P.kakao) || 'https://pf.kakao.com/_xexjbUT/chat';
  const WA = 'https://wa.me/821023644499?text=' + encodeURIComponent("Hello GARUDA Academy Korea, I'd like to book a class.");

  if (S) {
    const online = S.online;
    /* 원데이 클래스 목록 — 한국어판 onedayHTML 과 같은 마크업, 문구만 영어. 문의는 WhatsApp */
    S.onedayHTML = function (list) {
      return list.map(e => {
        const [t, name, pid] = e.slots[0];
        const go = online(e) ? `<a class="od-b" href="/en/apply/?e=${esc(e.id)}" data-od="${esc(e.id)}">Book &amp; pay</a>`
                             : `<a class="od-b" href="${WA}" target="_blank" rel="noopener" data-od="${esc(e.id)}">Book on WhatsApp</a>`;
        return `<li class="odr"><span class="od-d"><b>${md(e.dates[0])}</b> (${wd(e.dates[0])})<i>${esc(t)}</i></span>` +
          `<span class="od-n">${pid ? `<a href="/en/programs/${esc(pid)}/">${esc(name)}</a>` : esc(name)}<small>${e.mins || 50} min · ${esc(e.place)} · ${krw(e.price)}</small></span>` +
          `<span class="od-s"${online(e) ? ` data-seat="${esc(e.id)}" data-cap="${e.cap || ''}"` : ''}>${e.cap ? `Up to ${e.cap}` : ''}</span>${go}</li>`;
      }).join('');
    };
    S.gatewayHTML = function (e) {
      const d = day(e.dates[0]), slots = e.slots || [];
      const end = (() => { const t = (slots[slots.length - 1] || [])[0]; if (!t) return ''; const [h, m] = t.split(':').map(Number), x = h * 60 + m + 50; return `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`; })();
      const go = online(e) ? `<a class="gf-btn" href="/en/apply/?e=${esc(e.id)}" data-od="${esc(e.id)}">Book &amp; pay for Gateway · ${krw(e.price)}</a>`
        : `<a class="gf-btn" href="${WA}" target="_blank" rel="noopener">Book Gateway on WhatsApp · ${krw(e.price)}</a>`;
      return `<article class="gwfeat">
      <div class="gf-l">
        <p class="gf-badge">Special · One day only</p>
        <h3>${esc(e.title)}</h3>
        <p class="gf-sub">A special programme: ${slots.length} classes back to back in one day</p>
        <dl class="gf-facts">
          <div><dt>Date</dt><dd>${MON[d.getMonth()]} ${d.getDate()} (${wd(e.dates[0])})</dd></div>
          <div><dt>Time</dt><dd>${slots[0] ? slots[0][0] : ''}${end ? '–' + end : ''}</dd></div>
          <div><dt>Fee</dt><dd>${krw(e.price)}</dd></div>
          <div><dt>Places</dt><dd><span${e.cap && online(e) ? ` data-seat="${esc(e.id)}" data-cap="${e.cap}"` : ''}>${e.cap ? e.cap + ' people' : '-'}</span></dd></div>
        </dl>
        ${e.desc ? `<p class="gf-desc">${esc(e.desc[e.desc.length - 1])}</p>` : ''}
      </div>
      <div class="gf-r">
        <ol class="gf-tl">${slots.map(([t, n], i) => `<li><span class="t">${esc(t)}</span><span class="n">${esc(n)}<small>Class ${i + 1} · 50 min</small></span></li>`).join('')}</ol>
        ${go}
        <p class="gf-note">${esc(e.place)} · everyone takes all ${slots.length} classes</p>
      </div>
    </article>`;
    };
    S.fillSeats = function (root) {
      return S.seats().then(taken => {
        if (!taken || !root) return;
        root.querySelectorAll('[data-seat]').forEach(el => {
          const cap = Number(el.dataset.cap); if (!cap) return;
          const left = Math.max(0, cap - (taken[el.dataset.seat] || 0));
          el.textContent = left ? `${left} left` : ''; el.classList.toggle('few', left > 0 && left <= 2); el.classList.toggle('full', !left);
          const b = root.querySelector(`[data-od="${el.dataset.seat}"]`);
          if (b && !left) { const x = document.createElement('span'); x.className = b.className + ' off'; x.textContent = 'Full'; b.replaceWith(x); }
        });
      });
    };
    S.md = md; S.wd = wd; S.datesText = datesText; S.rangeText = rangeText;
  }

  /* ── 6. 영어 페이지 스크립트가 쓰는 도구 ─────────────────────── */
  W.GARUDA_EN = { T, WORDS, MON, WD, krw, md, wd, dmy, datesText, rangeText, esc, WA, KAKAO,
    /* '/academy/' → '/en/academy/' (이미 /en/ 이면 그대로) */
    href: u => (/^\/(?!en\/)/.test(u) ? '/en' + u : u) };
})();
