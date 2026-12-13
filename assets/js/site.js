/* 모든 페이지 공통 — 모바일 메뉴 열고 닫기, 현재 메뉴 표시, 하단 고정 버튼 */
(function () {
  const hdr = document.querySelector('header');
  const nav = document.getElementById('gnav');
  const btn = document.querySelector('.menu-btn');

  /* 현재 페이지 메뉴 표시 (/programs/xxx/ 도 '지도자과정'으로) */
  if (nav) {
    const path = location.pathname;
    nav.querySelectorAll('a[href^="/"]').forEach(a => {
      const h = a.getAttribute('href');
      if (h.indexOf('#') > -1 || h === '/') return;
      if (path === h || path.indexOf(h) === 0) a.setAttribute('aria-current', 'page');
    });
  }

  /* 모바일 메뉴 */
  if (hdr && nav && btn) {
    const set = open => { hdr.classList.toggle('menu-open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); };
    btn.addEventListener('click', () => set(!hdr.classList.contains('menu-open')));
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  }

  /* 하단 고정 버튼: 첫 화면을 지나면 나타나고, 푸터가 보이면 숨는다 */
  const bar = document.querySelector('.sbar');
  if (bar) {
    document.body.classList.add('has-sbar');
    const foot = document.querySelector('footer');
    let footIn = false;
    if (foot && 'IntersectionObserver' in window) new IntersectionObserver(es => { footIn = es[0].isIntersecting; tick(); }).observe(foot);
    function tick() { const on = scrollY > innerHeight * 0.55 && !footIn && !(hdr && hdr.classList.contains('menu-open')); bar.classList.toggle('show', on); document.body.classList.toggle('sbar-on', on); }
    addEventListener('scroll', tick, { passive: true }); tick();
    bar.addEventListener('click', e => { const a = e.target.closest('a'); if (a && window.gaEvent) window.gaEvent('sticky_cta_click', { link_text: a.textContent.trim().slice(0, 40), page_path: location.pathname }); });
  }

  /* 언어 안내 띠: 브라우저 언어가 이 페이지와 다르면 같은 페이지의 일본어·영어판을 권한다 (자동 이동은 하지 않음)
     브라우저 첫 언어가 일본어 → 日本語판, 한국어·일본어가 아닌 외국어 → English판. 닫으면 다시 뜨지 않는다 */
  try {
    const cur = (document.documentElement.lang || 'ko').slice(0, 2);
    const first = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
    const want = first.startsWith('ja') ? 'ja' : (first && !first.startsWith('ko') ? 'en' : '');
    const KEY = 'garuda-lang-hint';
    const twin = want && want !== cur && !(want === 'en' && cur === 'ja') && document.querySelector(`.glang a[hreflang="${want}"]`);
    if (twin && !localStorage.getItem(KEY)) {
      const T = { ja: ['このページは日本語でもご覧いただけます', '日本語で見る', '閉じる'],
                  en: ['This page is also available in English', 'View in English', 'Close'] }[want];
      const box = document.createElement('div');
      box.className = 'lhint'; box.setAttribute('role', 'region'); box.setAttribute('lang', want); box.setAttribute('aria-label', T[0]);
      box.innerHTML = `<span>${T[0]}</span><a href="${twin.getAttribute('href')}" hreflang="${want}">${T[1]} →</a><button type="button" aria-label="${T[2]}">✕</button>`;
      const close = () => { localStorage.setItem(KEY, '1'); box.remove(); };
      box.querySelector('button').addEventListener('click', close);
      box.querySelector('a').addEventListener('click', () => { localStorage.setItem(KEY, '1'); if (window.gaEvent) window.gaEvent('lang_hint_click', { lang: want, page_path: location.pathname }); });
      document.body.appendChild(box);
      requestAnimationFrame(() => box.classList.add('show'));
    }
  } catch (e) { /* localStorage 차단 등 — 띠를 띄우지 않음 */ }
})();
