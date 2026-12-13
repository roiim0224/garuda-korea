/* ============================================================
   GARUDA Academy Korea — 일본어 페이지(/ja/…) 공통 사전
   ------------------------------------------------------------
   en.js 와 같은 역할·같은 구조. 일본어 페이지는 데이터 파일 뒤에
     programs.ja.js(과정 소개) · faq.ja.js(과정 FAQ, faq.js 뒤) · ja.js 를 더 읽는다.
   → 일정·수강료를 바꾸면 일본어 페이지도 자동으로 바뀐다. 한국어·영어 페이지는 이 파일을 읽지 않는다.
   schedule.js 에 새 장소·반 이름 등을 쓰면 아래 WORDS 에 일본어를 추가할 것 (빠지면 한국어 그대로 보이고, 빌드가 경고)
   금액: 만 단위로 떨어지면 '250万ウォン', 아니면 '68,800ウォン' / 날짜: '1月9日(土)'
   ============================================================ */
(function () {
  const W = window;

  /* ── 1. 데이터에 나오는 한국어 값 → 일본어 ─────────────────────── */
  const WORDS = {
    '서울역센터': 'ソウル駅センター',
    '광화문센터': '光化門センター',
    'GARUDA Korea Center (바디녹스 서울역센터)': 'GARUDA Korea Center（ボディノックス ソウル駅センター）',
    '바디녹스 광화문 센터': 'ボディノックス 光化門センター',
    'Jakarta': 'ジャカルタ',
    '주중반(집중반)': '平日集中クラス',
    '주말반': '週末クラス',
    '토·일·월': '土・日・月',
    'Jakarta 에 위치한 RAIA Pilates Studio 에서 진행됩니다.': 'ジャカルタの RAIA Pilates Studio で開催します。',
    '사전등록비 30만원 · 잔금은 교육 첫날 현장 결제': '事前登録費 30万ウォン・残金は初日に現地でお支払い',
    '사전등록비 30만원을 결제하고, 잔금은 교육 첫날 현장에서 결제합니다.': '事前登録費 30万ウォンをお支払いいただき、残金は初日に現地でお支払いください。',
    '예약금 결제가 확인되면 1영업일 이내에 잔금 결제 링크를 문자와 이메일로 보내드립니다.': '予約金のお支払いを確認後、1営業日以内に残金のお支払いリンクをSMSとメールでお送りします。',
    'Barre · Reformer · 정원 10명': 'Barre・Reformer・定員10名',
    '이 프로그램은 GARUDA 정규과정 전에 GARUDA 움직임원리와 특징을 경험하고 자신들만의 도입방향을 설계할 수 있는 시간입니다.':
      'GARUDA の正規コースを受講する前に、GARUDA の動きの原理と特徴を体験し、ご自身のレッスンへの取り入れ方を考える時間です。',
    '두 개의 룸에서 조를 나눠 진행하며, 수업 순서(Barre·Reformer)는 현장에서 배정합니다. 각 수업은 50분이며, 모든 참가자가 2가지 수업을 모두 참가합니다.':
      '2つのルームに分かれて行い、レッスンの順番（Barre・Reformer）は当日決まります。各レッスンは50分で、参加者全員が2つのレッスンをどちらも受けます。',
    '매트': 'マット', '소도구': '小道具', '기구': 'マシン'
  };
  const DAYS = { '일': '日', '월': '月', '화': '火', '수': '水', '목': '木', '금': '金', '토': '土' };
  function T(s) {
    if (s == null) return s;
    s = String(s);
    if (WORDS[s] != null) return WORDS[s];
    return s.replace(/(^|[\s·(])([일월화수목금토])(?=[\s·)]|$)/g, (m, a, d) => a + DAYS[d]);
  }

  /* ── 2. 과정 기본 정보 (courses.js) ─────────────────────────── */
  const COURSE = {
    'mat-f':  { eq: 'マット（GARUDA 純正品を購入可）', who: 'ピラティス・ヨガの指導者および指導者を目指す方' },
    'mat-ss': { eq: 'マット（GARUDA 純正品を購入可）', who: 'マットレッスンのレパートリーを広げたい指導者' },
    'app-g':  { eq: 'Garuda Apparatus（GARUDA 純正品を購入可）', who: 'マシンレッスンを行っている指導者・スタジオオーナー' },
    'app-r':  { eq: 'リフォーマー（お持ちの機器をご確認ください）', who: 'リフォーマーレッスンを行っている指導者' },
    'aux-b':  { eq: 'バー — お持ちのものを使用', who: 'グループレッスンのプログラムを増やしたいスタジオ' },
    'aux-d':  { eq: 'スツールチェア — 各自でご用意', who: 'リハビリ・高齢者向けレッスンを行う指導者' },
    'aux-c':  { eq: 'フォームローラー（GARUDA 純正品を購入可）', who: '短いコースで GARUDA を始めたい指導者' },
    'aux-g':  { eq: 'ヨガブロック — 各自でご用意', who: '骨盤安定のプログラムが必要な指導者' },
    'aux-t':  { eq: 'スリングベルト（GARUDA 純正品を購入可）', who: '牽引・リリースのプログラムを取り入れたいスタジオ' }
  };
  (W.GARUDA_COURSES || []).forEach(c => {
    const e = COURSE[c.id] || {};
    c.ko = c.kr; c.kr = c.en;
    if (e.eq) c.eq = e.eq;
    if (e.who) c.who = e.who;
  });

  /* ── 3. 과정 소개 (programs.js ← programs.ja.js) ─────────────── */
  const P = W.GARUDA_PROGRAMS, PJ = W.GARUDA_PROGRAMS_JA;
  if (P) {
    (P.categories || []).forEach(c => { c.ko = c.kr; c.kr = (PJ && PJ.categories && PJ.categories[c.key]) || T(c.kr); });
    (P.programs || []).forEach(p => {
      p.ko = p.kr; p.kr = p.name;
      const e = PJ && PJ.programs && PJ.programs[p.id];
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
  /* 상시 체험(trial.js) 장소 */
  if (W.GARUDA_TRIAL && W.GARUDA_TRIAL.places) W.GARUDA_TRIAL.places = W.GARUDA_TRIAL.places.map(T);

  /* ── 5. 날짜·금액 표기 ─────────────────────────────────────── */
  const MON = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
  const WD = ['日', '月', '火', '水', '木', '金', '土'];
  const day = s => new Date(s + 'T00:00:00');
  const krw = v => { v = Number(v); return v % 10000 === 0 ? (v / 10000).toLocaleString('ja-JP') + '万ウォン' : v.toLocaleString('ja-JP') + 'ウォン'; };
  const md = s => { const d = day(s); return `${d.getMonth() + 1}月${d.getDate()}日`; };
  const wd = s => WD[day(s).getDay()];
  const dmy = d => `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
  /* '1月9日(土)・10日(日)・16日(土) / 2月1日(月)' */
  function datesText(ds) {
    const out = []; let m = -1;
    ds.forEach(s => {
      const d = day(s);
      if (d.getMonth() !== m) { m = d.getMonth(); out.push(`${m + 1}月${d.getDate()}日(${wd(s)})`); }
      else out.push(`${d.getDate()}日(${wd(s)})`);
    });
    return out.join('・');
  }
  function rangeText(ds) {
    const a = day(ds[0]), b = day(ds[ds.length - 1]);
    const consecutive = (b - a) / 864e5 === ds.length - 1;
    return consecutive && ds.length > 2 ? `${md(ds[0])}(${wd(ds[0])})〜${md(ds[ds.length - 1])}(${wd(ds[ds.length - 1])})` : datesText(ds);
  }

  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const KAKAO = (P && P.kakao) || 'https://pf.kakao.com/_xexjbUT/chat';
  const WA = 'https://wa.me/821023644499?text=' + encodeURIComponent('こんにちは、GARUDA Academy Korea のレッスンについて問い合わせたいです。');

  if (S) {
    const online = S.online;
    S.onedayHTML = function (list) {
      return list.map(e => {
        const [t, name, pid] = e.slots[0];
        const go = online(e) ? `<a class="od-b" href="/ja/apply/?e=${esc(e.id)}" data-od="${esc(e.id)}">申込・決済</a>`
                             : `<a class="od-b" href="${WA}" target="_blank" rel="noopener" data-od="${esc(e.id)}">WhatsAppで申込</a>`;
        return `<li class="odr"><span class="od-d"><b>${md(e.dates[0])}</b> (${wd(e.dates[0])})<i>${esc(t)}</i></span>` +
          `<span class="od-n">${pid ? `<a href="/ja/programs/${esc(pid)}/">${esc(name)}</a>` : esc(name)}<small>${e.mins || 50}分・${esc(e.place)}・${krw(e.price)}</small></span>` +
          `<span class="od-s"${online(e) ? ` data-seat="${esc(e.id)}" data-cap="${e.cap || ''}"` : ''}>${e.cap ? `定員${e.cap}名` : ''}</span>${go}</li>`;
      }).join('');
    };
    S.gatewayHTML = function (e) {
      const d = day(e.dates[0]), slots = e.slots || [];
      const end = (() => { const t = (slots[slots.length - 1] || [])[0]; if (!t) return ''; const [h, m] = t.split(':').map(Number), x = h * 60 + m + 50; return `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`; })();
      const go = online(e) ? `<a class="gf-btn" href="/ja/apply/?e=${esc(e.id)}" data-od="${esc(e.id)}">Gateway に申し込んで決済する・${krw(e.price)}</a>`
        : `<a class="gf-btn" href="${WA}" target="_blank" rel="noopener">WhatsApp で Gateway に申し込む・${krw(e.price)}</a>`;
      return `<article class="gwfeat">
      <div class="gf-l">
        <p class="gf-badge">Special・1日限定</p>
        <h3>${esc(e.title)}</h3>
        <p class="gf-sub">1日で${slots.length}つのプログラムを続けて体験できる特別プログラム</p>
        <dl class="gf-facts">
          <div><dt>日付</dt><dd>${d.getMonth() + 1}月${d.getDate()}日(${wd(e.dates[0])})</dd></div>
          <div><dt>時間</dt><dd>${slots[0] ? slots[0][0] : ''}${end ? '〜' + end : ''}</dd></div>
          <div><dt>参加費</dt><dd>${krw(e.price)}</dd></div>
          <div><dt>定員</dt><dd><span${e.cap && online(e) ? ` data-seat="${esc(e.id)}" data-cap="${e.cap}"` : ''}>${e.cap ? e.cap + '名' : '-'}</span></dd></div>
        </dl>
        ${e.desc ? `<p class="gf-desc">${esc(e.desc[e.desc.length - 1])}</p>` : ''}
      </div>
      <div class="gf-r">
        <ol class="gf-tl">${slots.map(([t, n], i) => `<li><span class="t">${esc(t)}</span><span class="n">${esc(n)}<small>${i + 1}コマ目・50分</small></span></li>`).join('')}</ol>
        ${go}
        <p class="gf-note">${esc(e.place)}・${slots.length}つのレッスンすべてに参加</p>
      </div>
    </article>`;
    };
    S.fillSeats = function (root) {
      return S.seats().then(taken => {
        if (!taken || !root) return;
        root.querySelectorAll('[data-seat]').forEach(el => {
          const cap = Number(el.dataset.cap); if (!cap) return;
          const left = Math.max(0, cap - (taken[el.dataset.seat] || 0));
          el.textContent = left ? `残り${left}席` : ''; el.classList.toggle('few', left > 0 && left <= 2); el.classList.toggle('full', !left);
          const b = root.querySelector(`[data-od="${el.dataset.seat}"]`);
          if (b && !left) { const x = document.createElement('span'); x.className = b.className + ' off'; x.textContent = '満席'; b.replaceWith(x); }
        });
      });
    };
    S.md = md; S.wd = wd; S.datesText = datesText; S.rangeText = rangeText;
  }

  /* ── 6. 일본어 페이지 스크립트가 쓰는 도구 (en.js 의 GARUDA_EN 과 같은 이름) ── */
  W.GARUDA_JA = { T, WORDS, MON, WD, krw, md, wd, dmy, datesText, rangeText, esc, WA, KAKAO,
    href: u => (/^\/(?!ja\/|en\/)/.test(u) ? '/ja' + u : u) };
})();
