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
    function tick() { bar.classList.toggle('show', scrollY > innerHeight * 0.55 && !footIn && !(hdr && hdr.classList.contains('menu-open'))); }
    addEventListener('scroll', tick, { passive: true }); tick();
    bar.addEventListener('click', e => { const a = e.target.closest('a'); if (a && window.gaEvent) window.gaEvent('sticky_cta_click', { link_text: a.textContent.trim().slice(0, 40), page_path: location.pathname }); });
  }
})();
