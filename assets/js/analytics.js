/* 구글 애널리틱스(GA4) + 네이버 애널리틱스 — 모든 페이지 <head> 에서 불러온다.
   실제 주소(garudakorea.com)에서만 기록한다. 로컬 확인 중에는 ?ga_debug 를 붙이면 기록.
   페이지에서 행동을 기록할 때는 gaEvent('이벤트이름', {항목}) 를 쓴다. */
(function () {
  var ID = 'G-ZSDCG1RDPK';
  var live = /(^|\.)garudakorea\.com$/.test(location.hostname) || /[?&]ga_debug/.test(location.search);

  /* ---------- Meta 픽셀 (2026-12-09 추가) ----------
     픽셀 '가루다' 1496570828552489 — 바디녹스 비즈니스 포트폴리오 소속, 광고 계정 877197163504179 에서 사용.
     GA4 이벤트를 아래 표대로 Meta 이벤트로 옮겨 함께 보낸다(gaEvent 한 번이면 둘 다 기록).
       (모든 페이지)         → PageView
       /programs/<과정>/ 열람 → ViewContent   (content_ids = 과정 id)
       apply_click          → ApplyClick    (사용자 정의: 신청 버튼 클릭)
       kakao_click          → Contact
       generate_lead        → Lead          (신청서 접수 완료)
       begin_checkout       → InitiateCheckout (토스 결제 링크로 이동. 결제 '시작'일 뿐)
       purchase             → Purchase      (홈페이지 안 토스 결제 승인 완료 화면에서만)
     정규 과정 예약금은 토스 결제 링크(외부)라 완료 신호가 오지 않는다. 그래서 정규 과정은 Lead 가 최종 전환이다.
     이름·연락처·이메일 등 입력값은 보내지 않는다. 자동 고급 매칭도 켜지 않았다(개인정보처리방침 7번 항목 기준). */
  var PIXEL = '1496570828552489';
  var fbReady = false;
  if (live) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('set', 'autoConfig', false, PIXEL); /* Meta 자동 버튼·페이지 정보 수집 끔 — 위 표의 이벤트만 보낸다 */
    window.fbq('init', PIXEL);
    window.fbq('track', 'PageView');
    fbReady = true;
    var pm = location.pathname.match(/^\/programs\/([\w-]+)\/?$/);
    if (pm) window.fbq('track', 'ViewContent', { content_ids: [pm[1]], content_type: 'product', content_category: '지도자과정' });
  }
  var lastSent = {};
  function metaSend(name, p) {
    if (!fbReady) return;
    p = p || {};
    /* 같은 클릭을 공통 코드와 페이지 코드가 함께 보내는 경우가 있어 1.5초 안 같은 이벤트는 한 번만 */
    var now = Date.now(); if (lastSent[name] && now - lastSent[name] < 1500) return; lastSent[name] = now;
    var money = p.value ? { value: Number(p.value) || 0, currency: p.currency || 'KRW' } : {};
    var base = { content_name: p.course || '', content_category: p.from || p.page_path || '' };
    function merge(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
    try {
      switch (name) {
        case 'apply_click': window.fbq('trackCustom', 'ApplyClick', base); break;
        case 'kakao_click': window.fbq('track', 'Contact', { content_category: '카카오톡' }); break;
        case 'generate_lead': window.fbq('track', 'Lead', merge(base, money)); break;
        case 'begin_checkout': window.fbq('track', 'InitiateCheckout', merge(base, money)); break;
        case 'purchase': window.fbq('track', 'Purchase', merge(base, money), p.transaction_id ? { eventID: 'order_' + p.transaction_id } : undefined); break;
      }
    } catch (e) {}
  }

  window.gaEvent = function (name, params) {
    metaSend(name, params);
    try { if (window.gtag) window.gtag('event', name, params || {}); } catch (e) {}
  };
  if (!live) return;
  var s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID);

  /* 네이버 애널리틱스 (사이트 ID 123773d6fb95e90) */
  window.wcs_add = window.wcs_add || {};
  window.wcs_add['wa'] = '123773d6fb95e90';
  var nv = document.createElement('script'); nv.async = true;
  nv.src = 'https://wcs.pstatic.net/wcslog.js';
  nv.onload = function () { if (window.wcs) window.wcs_do(); };
  document.head.appendChild(nv);

  /* 모든 페이지 공통: 카카오톡 상담·신청 버튼 클릭 */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('pf.kakao.com') > -1) window.gaEvent('kakao_click', { link_text: (a.textContent || '').trim().slice(0, 40), page_path: location.pathname });
    else if (href.indexOf('/apply/') === 0) { var cid = ''; try { cid = new URL(href, location.href).searchParams.get('c') || ''; } catch (x) {} window.gaEvent('apply_click', { link_url: href, page_path: location.pathname, course: cid }); }
    else if (href.indexOf('/trial/') === 0) window.gaEvent('trial_click', { link_text: (a.textContent || '').trim().slice(0, 40), page_path: location.pathname });
  }, true);
})();
