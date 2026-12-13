/* ============================================================
   안내 글(/guide/…, /en/guide/…, /ja/guide/…) — 기간·수강료·일정을 공통 데이터에서 채운다
   HTML 에 숫자를 직접 쓰지 않기 위한 장치. 데이터(courses.js·programs.js·schedule.js)를 바꾸면 글도 자동으로 바뀐다.
   (영어·일본어 페이지는 en.js / ja.js 를 먼저 읽어 장소·반 이름·날짜·금액 표기가 그 언어로 바뀐 상태)
   쓰는 법:
     <span data-c="aux-b" data-k="c"></span>     수강료   (k: c 수강료 · e 얼리버드가 · d 일수 · h 시간 · eq 장비)
     <span data-agg="fee"></span>                 수강료 범위 (fee · days · hours · count 과정 수 · rate 얼리버드 %)
     <tbody data-table="courses"></tbody>         과정 전체 표 (분야 · 과정 · 기간 · 수강료 · 장비)
     <ul data-sessions="barre-foundation" data-max="4"></ul>   다가오는 기수 ('*' = 전체)
   ============================================================ */
(function () {
  const W = window, lang = (document.documentElement.lang || 'ko').slice(0, 2);
  const L = {
    ko: { days: d => `${d}일`, hours: h => `${h}시간`, tbd: '확정 후 공개', soon: '소개 준비중', none: '공개된 일정이 없습니다. 카카오톡으로 문의해 주세요.',
          early: '얼리버드', until: d => `${d}까지`, more: '전체 일정 보기', pre: '선행 과정 필요', range: (a, b) => `${a}~${b}`, count: n => `${n}개` },
    en: { days: d => `${d} days`, hours: h => `${h} hours`, tbd: 'Announced once confirmed', soon: 'Introduction coming soon', none: 'No dates published yet — ask us on WhatsApp.',
          early: 'Early-bird', until: d => `until ${d}`, more: 'See all dates', pre: 'Prerequisite course required', range: (a, b) => `${a}–${b}`, count: n => `${n}` },
    ja: { days: d => `${d}日間`, hours: h => `${h}時間`, tbd: '確定次第公開', soon: '紹介準備中', none: '公開中の日程はありません。WhatsApp でお問い合わせください。',
          early: '早期割引', until: d => `${d}まで`, more: 'すべての日程を見る', pre: '前提コースの修了が必要', range: (a, b) => `${a}〜${b}`, count: n => `${n}` }
  }[lang] || {};
  const X = W.GARUDA_JA || W.GARUDA_EN || null;               // 영어·일본어 도구 (krw·md·rangeText·T)
  const S = W.GARUDA_SCHED, D = W.GARUDA_SCHEDULE;
  const pre = lang === 'ko' ? '' : '/' + lang;
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const won = v => { v = Number(v); return X ? X.krw(v) : (v % 10000 === 0 ? (v / 10000).toLocaleString('ko-KR') + '만원' : v.toLocaleString('ko-KR') + '원'); };
  const C = Object.fromEntries((W.GARUDA_COURSES || []).map(c => [c.id, c]));
  const P = W.GARUDA_PROGRAMS || { programs: [], categories: [] };
  const rate = D ? D.earlyRate : 0.2;
  const early = c => Math.round(c * (1 - rate));

  /* 1) 과정 하나의 값 */
  document.querySelectorAll('[data-c][data-k]').forEach(el => {
    const c = C[el.dataset.c]; if (!c) return;
    const k = el.dataset.k;
    el.textContent = k === 'c' ? won(c.c) : k === 'e' ? won(early(c.c)) : k === 'd' ? L.days(c.d) : k === 'h' ? L.hours(c.h) : k === 'eq' ? c.eq : '';
  });

  /* 2) 범위·개수 */
  const fixed = Object.values(C);
  const mm = a => [Math.min(...a), Math.max(...a)];
  document.querySelectorAll('[data-agg]').forEach(el => {
    const k = el.dataset.agg;
    if (k === 'fee') {   // 120만~250만원 · 120万〜250万ウォン · KRW 1,200,000–2,500,000
      const [a, b] = mm(fixed.map(c => c.c));
      el.textContent = lang === 'en' ? L.range(won(a), won(b).replace(/^KRW\s*/, '')) : L.range(won(a).replace(/(원|ウォン)$/, ''), won(b));
    }
    if (k === 'days') { const [a, b] = mm(fixed.map(c => c.d)); el.textContent = lang === 'ko' ? `${a}~${b}일` : lang === 'ja' ? `${a}〜${b}日間` : `${a}–${b} days`; }
    if (k === 'hours') { const [a, b] = mm(fixed.map(c => c.h)); el.textContent = lang === 'ko' ? `${a}~${b}시간` : lang === 'ja' ? `${a}〜${b}時間` : `${a}–${b} hours`; }
    if (k === 'count') el.textContent = L.count(P.programs.length);
    if (k === 'rate') el.textContent = Math.round(rate * 100) + '%';
  });

  /* 3) 과정 전체 표 */
  document.querySelectorAll('[data-table="courses"]').forEach(tb => {
    const rows = [];
    P.categories.forEach(cat => cat.courses.forEach(id => {
      const p = P.programs.find(x => x.id === id); if (!p) return;
      const c = C[p.ref];
      const dur = c ? `${L.days(c.d)} · ${L.hours(c.h)}` : p.days ? `${L.days(p.days)} · ${L.hours(p.hours)}` : L.tbd;
      const fee = c ? won(c.c) : L.tbd;
      const note = c ? c.eq : p.ready ? (p.pre ? L.pre : '') : L.soon;
      rows.push(`<tr><td>${esc(cat.kr)}</td><td><a href="${pre}/programs/${esc(p.id)}/">${esc(p.name)}</a></td><td${c || p.days ? ' class="n"' : ''}>${esc(dur)}</td><td${c ? ' class="n"' : ''}>${esc(fee)}</td><td>${esc(note)}</td></tr>`);
    }));
    tb.innerHTML = rows.join('');
  });

  /* 4) 다가오는 기수 */
  const dateText = ds => (S && S.rangeText ? S.rangeText(ds) : ds.join(', '));
  const dmd = d => (X ? X.md(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`) : `${d.getMonth() + 1}월 ${d.getDate()}일`);
  document.querySelectorAll('[data-sessions]').forEach(ul => {
    if (!S || !D) return;
    const want = ul.dataset.sessions, max = Number(ul.dataset.max) || 6;
    const list = S.upcoming(D.sessions).filter(s => want === '*' || s.prog === want).slice(0, max);
    if (!list.length) { ul.innerHTML = `<li class="none">${esc(L.none)}</li>`; return; }
    ul.innerHTML = list.map(s => {
      const p = P.programs.find(x => x.id === s.prog) || { name: s.prog };
      const c = C[p.ref];
      const pr = S.price(s, c && c.c);
      const year = new Date(s.dates[0] + 'T00:00:00').getFullYear();
      const price = pr.regular ? (pr.until ? `<b>${esc(won(pr.now))}</b> <s>${esc(won(pr.regular))}</s> <em>${esc(L.early)} ${esc(L.until(dmd(pr.until)))}</em>` : `<b>${esc(won(pr.now))}</b>`) : '';
      return `<li><a href="${pre}/programs/${esc(s.prog)}/"><strong>${esc(p.name)}</strong></a>` +
        `<span class="d">${year} · ${esc(dateText(s.dates))} · ${esc(L.days(s.dates.length))}</span>` +
        `<span class="m">${[s.cls, s.time, s.place].filter(Boolean).map(esc).join(' · ')}</span>` +
        (price ? `<span class="p">${price}</span>` : '') + '</li>';
    }).join('');
  });
})();
