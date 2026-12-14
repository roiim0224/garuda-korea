/* ============================================================
   GARUDA Academy Korea — 신청·결제 연결 설정
   ------------------------------------------------------------
   applyEndpoint  : Google Apps Script 웹 앱 URL
                    (apps-script/SETUP.md 의 "배포" 단계에서 받은 https://script.google.com/macros/s/…/exec)
   depositPayLink : 토스페이먼츠 결제 링크(예약금 30만원 상품). 값이 있으면 이 링크로 결제하고,
                    신청서는 한 번에 과정 하나만 받는다. 결제 확인은 토스 상점관리자에서 직접.
   tossClientKey  : 홈페이지 안에서 결제받을 때의 토스페이먼츠 "클라이언트 키". 두 종류 모두 된다:
                    결제위젯 연동 키 test_gck_… / live_gck_… → 페이지 안 결제위젯
                    API 개별 연동 키 test_ck_… / live_ck_…   → 토스 결제창(카드·간편결제)
                    시크릿 키는 같은 종류의 키(gsk ↔ gck, sk ↔ ck)를 Apps Script 에 넣어야 승인된다
                    ※ test_ 키를 넣은 채로 배포하면 실제 고객 결제가 '테스트 결제'(입금 없음)가 된다. 오픈 때는 반드시 live_ 키
                    원데이·Gateway(정원 있는 행사)는 이 키만 있으면 온라인 결제. 정규 과정 예약금은 depositPayLink 가 있으면 결제 링크
                    ※ 시크릿 키는 절대 여기 넣지 않는다. Apps Script 스크립트 속성에만 저장.
   deposit        : 과정당 예약금(원). 신청서와 함께 결제
   paypalClientKey: 해외 방문자용 PayPal(토스 해외간편결제) 클라이언트 키 — PayPal 전용 상점(MID bodyno1uhe)의 live_ck_.
                    비어 있으면 PayPal 버튼이 보이지 않는다. 영어·일본어 신청서의 정규 과정 예약금에만 쓴다(원데이·Gateway 제외).
                    Apps Script 스크립트 속성 TOSS_PAYPAL_SECRET_KEY 에 같은 MID 의 live_sk_ 가 있어야 승인된다
   paypalDepositUSD: PayPal 예약금(미국 달러). Apps Script 속성 DEPOSIT_USD 와 같게 (기본 200)
   balanceNotice  : 잔금 안내 문구

   applyEndpoint 가 비어 있으면 신청 내용은 카카오톡으로 보내도록 안내한다(시트 저장 없음).
   applyEndpoint 와 depositPayLink 가 모두 비어 있으면 신청 페이지는 카카오톡 신청만 안내한다.
   ============================================================ */
window.GARUDA_CONFIG = {
  applyEndpoint: 'https://script.google.com/macros/s/AKfycbyjrMFhYV9UvC65tP4z_Uc0TndZyUU2HsNvAKdW2h7jdVVUVdT_qbv6CS76u9C7W8My/exec',
  depositPayLink: 'https://buy.tosspayments.com/products/yUBm1V6H5w',
  tossClientKey: 'live_ck_mBZ1gQ4YVXb9yLGyRE2x8l2KPoqN',   // API 개별 연동 키 → 토스 결제창 (MID link_bhomenaan, 광화문 체험권과 같은 상점). Apps Script TOSS_SECRET_KEY 는 같은 MID 의 live_sk_ 여야 승인됨
  // 이전: 결제위젯 키 live_gck_LlDJaYngro1mY2pp97Gv3ezGdRpX (MID bodynomi22) — 바디녹스 공통 결제 가이드에 따라 결제창 방식으로 변경 (2026-12-12)
  deposit: 300000,
  paypalClientKey: 'live_ck_24xLea5zVAmGKmABlBZ0VQAMYNwW',   // PayPal 해외간편결제 MID bodyno1uhe (2026-12-14 켬). Apps Script TOSS_PAYPAL_SECRET_KEY 는 같은 MID 의 live_sk_
  paypalDepositUSD: 200,
  balanceNotice: '예약금 결제가 확인되면 1영업일 이내에 잔금 결제 링크를 문자와 이메일로 보내드립니다.'
};
