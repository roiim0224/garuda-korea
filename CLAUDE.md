# GARUDA Academy Korea — 홈페이지

영국 GARUDA Method 본사(thegaruda.net)의 공식 아시아 아카데미 한국 홈페이지.
정적 사이트(HTML/CSS/JS만 사용). 빌드 도구·프레임워크 없음. GitHub Pages 배포.

---

## 이 사이트가 하는 일

**단 하나의 목표: 지도자 자격과정 문의 및 등록.**

설득이 아니라 **불확실성 제거**가 이 사이트의 역할이다.
방문자(대부분 스튜디오 원장)는 이미 "이게 좋은가"보다 **"얼마나 걸리고 얼마가 드는가"**를 먼저 묻는다.
따라서 기간·비용·일정·조건을 숨기지 않고 먼저 공개한다.

작업할 때 이 원칙을 깨지 말 것:

- 숫자를 감추고 "문의주세요"로 유도하지 않는다
- 근거 없는 매출 증가를 주장하지 않는다. 시뮬레이터는 **방문자가 자기 숫자를 입력**해 스스로 계산하게 한다
- 시뮬레이터 결과에는 항상 가정·제외 항목을 명시한다 (고정비 제외, 가정값임 등)
- 경쟁 브랜드(자이로토닉 등)를 실명으로 비교하지 않는다. 가루다 조건만 공개하고 비교는 방문자에게 맡긴다
  (단, 가루다의 뿌리를 설명할 때 영향받은 기법으로 "자이로토닉"을 언급하는 것은 괜찮다 — 영국 본사도 같은 설명을 씀. 2026-12-13 대표 확인. 비교·우열 표현만 금지)

---

## 페이지 구조

| 경로 | 파일 | 대상 | 역할 |
|---|---|---|---|
| `/` | `index.html` | 검색·추천 유입 | 후킹(첫 화면) → 가루다란 → 체험 수업 → 창시자 → 지도자과정 → 자격 → 문의 |
| `/experience/` | `experience/index.html` | **인스타 광고 전용 착지** | 체험 수업(원데이·Gateway) 일정·잔여석·결제 → 프로그램 → 안내·환불 → 다음 단계(지도자과정) |
| `/pilates/` | `pilates/index.html` | 필라테스 스튜디오 원장 | **SNS 광고 A 전용 랜딩.** 투자 회수 시뮬레이터 |
| `/barre/` | `barre/index.html` | 바레 스튜디오 원장 | **SNS 광고 B 전용 랜딩.** 재등록률 시뮬레이터 + 원데이 워크숍 |
| `/academy/` | `academy/index.html` | 공통 종착지 | 9개 코스 일정·신청·결제 대시보드 |
| `/programs/` | `programs/index.html` | 공통 | 전체 과정 개요 (분야별 카드) |
| `/programs/<id>/` | 빌드가 생성 | 공통 | 과정별 소개·커리큘럼·핵심가치·영상·현장 사진·일정·신청. 예전 `/programs/#id` 는 자동 이동 |
| `/apply/` | `apply/index.html` | 공통 | 교육 신청서 + 예약금 30만원 결제 (success/·fail/ 포함, 검색 제외) |
| `/studios/` | `studios/index.html` | 공통 | **인증센터 · 인증강사** 탭 2개 + 지도로 찾기 + 인증강사 등록·수정·삭제 요청서(`#join`) |
| `/en/…` | `en/<같은 경로>/index.html` | 해외(영어) 방문자 | **영어 사이트 전체**(2026-12-13). 한국어 페이지마다 같은 구성의 영어판. 아래 '영어 사이트' 참고 |
| `/ja/…` | `ja/<같은 경로>/index.html` | 일본 방문자 | **일본어 사이트 전체**(2026-12-13). 영어판과 같은 방식. 아래 '일본어 사이트' 참고 |

**전환 경로 (2026-12-09 개편):** 인스타 광고 → `/experience/` → 원데이·Gateway 홈페이지 결제 → (체험 후) `/programs/`·`/academy/` 지도자과정.
스튜디오 원장 대상 광고를 따로 돌릴 때는 `/pilates/`·`/barre/` → `/academy/` → 결제

광고는 `/experience/`(체험)로 보낸다. 홈은 검색·직접 유입용이지만 첫 화면에 다음 체험 수업과 [체험 수업 신청] 버튼을 둔다.
모든 페이지 첫 화면은 **후킹 문장 + 구체적 숫자(날짜·가격·정원) + 버튼 1~2개**. 모바일에는 하단 고정 버튼(`.sbar`)을 둔다.

랜딩끼리는 본문에서 서로 링크하지 않는다(전환 흐름이 끊김). 푸터에만 둔다.

---

## 타깃별 메시지 (섞지 말 것)

**필라테스 원장** — 문제: "옆 센터와 똑같아 보인다"
→ 핵심 문구: "매트 한 장에서 시작하는 차별화"
→ 진입 상품: 차크라·그라하 (3일 120만원)
→ 증명: 투자 회수 시뮬레이터

**바레 원장** — 문제: "3개월차 회원이 빠져나간다" + 강사 콘텐츠 부족
→ 핵심 문구: "바를 새로 들이지 않아도 됩니다" (보유 장비로 시작 = 최강 카드)
→ 진입 상품: Garuda Barre (6일 250만원, 추가 장비 0원)
→ 증명: 재등록률 시뮬레이터
→ 주의: 원장의 운영을 탓하는 표현 금지. "바레가 지루한 게 아니라 레퍼토리가 멈춘 것"

---

## 데이터 위치

세 파일이 역할을 나눠 갖는다. 모든 페이지가 이 파일들을 읽으며, HTML에 날짜·가격을 직접 쓰지 않는다.

### `assets/data/courses.js` — 과정 기본 정보
과정별 확정 값만: `{id, cat, en, kr, d(일수), h(시간), c(수강료), eq(필요장비), who(수강대상)}`.
기간·수강료가 표시되는 모든 곳(소개·일정·시뮬레이터)이 이 값을 쓴다.

### `assets/data/schedule.js` — 교육 일정
원본은 `~/Desktop/Garuda-홈페이지/GARUDA-프로그램/GARUDA-교육일정.numbers`.
- `sessions` — 정규 과정 기수. 실제 교육일 전부(`dates`), 반 구분, 시간, 장소, 기수 가격(`price`, 비면 과정 수강료)
- `early` — 교육 시작일 N주 전까지 20% 얼리버드. 날짜가 지나면 **자동으로 정상가** 표시
- `events` — Gateway 체험 같은 특별 프로그램. `tiers`는 기간별 가격. `cap`(정원)+`apply:true`면 정원 관리 대상
- `oneday` — 원데이 클래스. 한 줄 `[날짜, 시간, 과정id, 표시이름]`, 공통값은 `onedayBase`. 화면에서는 `events`(kind:'oneday')로 펼쳐진다
- 지난 일정은 자동으로 숨는다. 정규 과정에는 정원·잔여석 데이터가 없다(표시하지 않음)
- **정원 있는 행사(원데이·Gateway)만** 잔여석을 표시한다: Apps Script `?action=seats` 가 결제완료+15분 안 신청 인원을 돌려주고,
  결제 승인 직전 정원 초과면 승인하지 않는다. 금액·정원은 `apps-script/Code.gs` 의 `CAPPED` 와 반드시 같게 유지
- 읽는 곳: `/academy/` 전체, `/programs/` 과정별 일정, 홈·`/pilates/` 개강 임박, `/barre/` 체험 수업

### `assets/data/programs.js` — 교육과정 소개
`/programs/`가 읽는다. 분류 → 과정 순서(`categories`)와 과정별 소개 내용(`programs`).
원본은 같은 폴더의 Pages 문서(과정별)와 사진 폴더(과정별 5장).
- 기간·수강료는 여기 쓰지 않는다. `ref`로 `courses.js`와 연결. 확정 값이 없는 과정은 `ref:null`
  (`days`·`hours`만 적으면 수강료는 "확정 후 공개"로 표시)
- `ready:false`인 과정은 "소개 준비중" + 카톡 상담만 표시. `curr`·`values`가 비면 그 섹션만 준비중
- 사진은 `/assets/img/programs/<id>/1~5.webp` (긴 변 1600px). `reel:true`면 유튜브 대신 사진을 영상처럼 넘김
- 섹션 제목(커리큘럼·교육의 핵심가치)은 템플릿이 붙인다. 문서의 제목 줄("Barre Foundation Curriculum" 등)은 옮기지 않는다
- Pages 문서는 앱 없이 파싱한다(zip 안 `Index/Document.iwa` = snappy 압축 protobuf)

### 확정된 실제 데이터 (변경 금지)

9개 과정 — 선행조건 없음(Advanced 과정 제외), 전 과정 미국 PMA 보수교육 학점 인정,
인증시험 합격 시 자격증 발급, 발급 후 2년 이내 리뷰 과정 1회로 자격 유지.

| 분류 | 과정 | 일수 | 시간 | 수강료 | 장비 |
|---|---|---|---|---|---|
| Mat | Mat Foundation | 6 | 24 | 250만 | 매트(정품 구매 가능) |
| Mat | Seated & Standing Matwork | 6 | 24 | 230만 | 매트(정품 구매 가능) |
| Apparatus | Garuda Apparatus | 6 | 24 | 250만 | Garuda Apparatus(정품 구매 가능) |
| Apparatus | Garuda Reformer | 6 | 24 | 250만 | 리포머(구매 현황 미확인) |
| Auxiliary | Garuda Barre | 6 | 24 | 250만 | Bar(별도 준비) |
| Auxiliary | Dhara (Chair) | 4 | 16 | 150만 | 스툴 체어(별도 준비) |
| Auxiliary | Chakra (Foam Roller) | 3 | 12 | 120만 | 폼롤러(정품 구매 가능) |
| Auxiliary | Graha (Brick) | 3 | 12 | 120만 | 요가 블록(별도 준비) |
| Auxiliary | Tara (Sling) | 3 | 12 | 120만 | 슬링 벨트(정품 구매 가능) |

Mat Foundation 수강료는 2026-09-27 교육일정표 기준으로 230만 → 250만으로 변경.

**인증센터 · 인증강사** — 2018년 인증 시작. 2026-12-12 기준을 둘로 나눔 (`/studios/`).
- **가루다 인증센터**: 원장 또는 소속 강사가 **Foundation 과정 (Mat, Barre, Apparatus)을 모두** 이수한 스튜디오.
  화면 표기는 항상 "Foundation 과정 (Mat, Barre, Apparatus)" (Apparatus Foundation = Apparatus A 과정). 명단은 본사가 자료를 받아 `assets/data/centers.js` 에 직접 적는다(홈페이지 신청 없음, 카톡 문의).
  인증 시 가루다 로고와 공식 수업 명칭 사용 가능.
- **가루다 인증강사**: 가루다 지도자 과정을 **하나 이상** 수료한 강사. 강사가 `/studios/#join` 에서 등록·수정·삭제를 **요청**하고,
  본사가 수료 기록과 대조해 시트 '인증강사' 탭에서 줄을 선택 → [가루다 관리 → 인증강사: 선택한 요청 승인/반려]. 승인된 최신 내용만 공개.
  서버는 `apps-script/Instructors.gs` (Code.gs 와 같은 프로젝트). 공개 명단 `?action=instructors` (5분 캐시, 비공개 칸 제외).
  수정 요청은 이름+본인 연락처로 기존 강사를 찾고 빈 칸은 기존 값 유지. 승인 때 주소(없으면 시·군·구)를 지도 좌표로 변환.
  강사 사진은 받지 않는다. 강사가 적은 값은 화면에 넣을 때 반드시 이스케이프(누구나 입력 가능).
- 지도: Leaflet + OpenStreetMap (키 불필요). 개인정보처리방침 1·2·5·6·9번에 반영함.
가루다는 D'Silva Ltd.의 등록상표이며 인증 없이 명칭을 사용할 수 없다.

---

## ⚠ 예시 데이터 — 반드시 실제 값으로 교체

아래는 전부 임의로 만든 값이다. 실제 운영 정보가 아니다.

- ~~공식 스튜디오 예시 목록~~ — 2026-12-12 삭제. 인증센터는 `centers.js`(비어 있음)에 실제 명단만 넣는다.
  게재 전 각 스튜디오에서 **게재 동의**를 받을 것. 명단이 생기면 `tools/seo.json` 의 `/studios/` robots 줄 삭제
- **예약금 30만원**, **환불 규정**(개강 14일 전 전액 / 7일 전 50%)
- **시뮬레이터 기본값** — 회당 수강료, 반 인원, 회원 수, 이탈률 등
- **공식 스튜디오 혜택** — 제도가 실제로 운영되기 전에는 페이지에 약속하지 말 것

시뮬레이터 기본값은 **보수적으로** 유지한다. 결과가 지나치게 장밋빛이면 광고처럼 읽혀
신뢰를 잃는다. (현재 필라테스 2개월 14일 / 바레 3개월 14일 수준)

---

## 미구현 — 해야 할 일

1. **히어로 배경 영상** — 5개 페이지 모두 `<video>`가 비어 있다.
   SNS 광고에 쓴 영상과 **같은 장면**을 넣어야 한다(메시지 일치).
   바레 페이지는 반드시 **바를 잡고 하는 동작** 영상.
2. **결제 연동** — `/academy/`의 결제 모달은 화면 흐름만 있다.
   토스페이먼츠 외부 결제 링크로 연결할 것.
3. **문의·신청 처리** — 폼이 제출만 하고 아무 데도 보내지 않는다.
   구글폼 + 구글시트로 시작하기로 함. 카카오톡 채널 URL도 미연결.
4. **원데이 워크숍 신청 페이지** — 미제작
5. **유입 경로 추적** — 모든 폼에 UTM·유입 랜딩을 히든 필드로 기록.
   어느 광고가 등록으로 이어지는지 모르면 예산 배분을 못 한다.
6. **CSS 중복 제거** — 5개 페이지가 같은 디자인 토큰·공통 스타일을 각자 복사해 갖고 있다.
   `assets/css/base.css`로 추출하고 각 페이지는 page-specific 규칙만 남길 것.
7. ~~헤더·푸터 통일~~ — 2026-12-09 완료. 메뉴·푸터는 `tools/site-shell.py` 한 곳에서 정하고 실행하면 모든 페이지에 들어간다
   (공통 스타일·동작: `assets/css/site.css`, `assets/js/site.js` — 모바일 메뉴, 현재 메뉴 표시, 하단 고정 버튼).
   새 페이지를 만들면 `site-shell.py` 의 PAGES 에 넣고 다시 실행할 것. 페이지 HTML의 `<header>`·`<footer>` 는 직접 고치지 말 것(덮어씀)
8. **SEO** — 페이지별 주제를 선명히 분리.
   `/pilates/`는 "필라테스 지도자 자격증", `/barre/`는 "바레 강사 교육" 계열 키워드.
   내용이 겹치면 검색엔진이 하나만 노출시킨다. 네이버 대응 별도 필요.

---

## 디자인 시스템

색과 서체는 5개 페이지가 공유한다. 임의로 바꾸지 말 것.

런던 본사(thegaruda.net) 테마 CSS에서 가져온 색이다. (2026-09 변경)

```css
--ink:#32383E     /* 본사 차콜(로고·푸터 색). 헤더·히어로·다크 섹션 */
--paper:#F4F5F5   /* 본사 라이트 그레이. 본문 배경 */
--card:#FFFFFF    /* 카드 배경 */
--line:#D6D6D6
--text:#222222  --soft:#62686D
--accent:#EC008C     /* 본사 마젠타. 버튼 배경·선·포커스 */
--accent-tx:#C8007A  /* 밝은 배경 위 포인트 글자 (마젠타 원색은 대비 부족) */
--accent-lt:#FF7AC2  /* 어두운 배경 위 포인트 글자 */
/* 분류별 색 — 본사 톤에서 파생. 흰 배경 글자 대비 4.5:1 이상 */
--mat:#5C6E67   /* 세이지 (본사 #869791을 어둡게) */
--app:#4A6072   /* 슬레이트 (본사 차콜에 청색) */
--aux:#8E4A72   /* 플럼 (본사 마젠타를 차분하게). 바레 페이지 --barre도 같은 값 */
```

포인트 글자는 항상 `color:var(--accent-tx)`로 쓴다. 각 페이지 `:root` 바로 아래에
다크 섹션 선택자 목록이 `--accent-tx`를 `--accent-lt`로 바꿔주므로,
**새 다크 섹션을 추가하면 그 목록에도 선택자를 넣을 것.**
버튼은 마젠타 배경 + 흰 글자(대비 4.25:1, 본사와 동일).

**로고 (2026-12-12)** — 본사 원본 벡터(iCloud `Bodynox /Logo/Garuda_*_spot_431U.eps.pdf`)를 SVG로 옮긴 파일이 `assets/img/logo/`에 있다.
`garuda-mark(-white).svg`(원형 새 마크), `garuda-logo(-white).svg`(GARUDA + 슬로건), 파비콘(`favicon.svg`·`icon-48/192.png`·`apple-touch-icon.png`).
헤더 마크·파비콘은 `site-shell.py` 가 넣는다. `/studios/` 는 마크를 `<symbol id="gmark">` 로 한 번 정의해 히어로 인증 마크·카드 배지·지도 핀·인증 기준에 쓴다.
로고 모양·비율을 바꾸거나 다시 그리지 말 것(D'Silva Ltd. 등록상표). 공식 회색은 Pantone 431 ≈ `#5B6770`.

- 제목: `Gowun Batang` (고운바탕, 한글 명조)
- 본문·UI: `IBM Plex Sans KR`
- **모든 숫자: `IBM Plex Mono`** + `font-variant-numeric: tabular-nums`
  (기간·비용·잔여석이 표처럼 정렬되어야 한다. 이 사이트의 핵심 장치)

국내 필라테스 스튜디오가 흔히 쓰는 베이지·화이트 톤과 의도적으로 구분한 팔레트다.

### 지켜야 할 것

- `word-break: keep-all` — 한글이 단어 중간에서 잘리지 않게. 모든 페이지 `body`에 적용됨
- `prefers-reduced-motion` 대응 — 등장 애니메이션·트랜지션 전부 차단
- `.rise` 클래스는 IntersectionObserver로 등장. 새 섹션 추가 시 동일 패턴 사용
- **`<button>` 안에 `<button>`을 넣지 말 것** — 브라우저가 중첩을 풀어버려 레이아웃이 깨진다
  (`/academy/`의 행이 이 버그로 한 번 깨졌음. 현재는 `div[role=button]`으로 수정됨)
- 모바일 우선. SNS 광고 유입의 대부분이 모바일이다

---

## 경로 주의

모든 내부 링크가 `/pilates/` 형태의 **절대 경로**다.
사이트가 도메인 루트에 있어야 동작한다.

배포 대상은 커스텀 도메인 **`garudakorea.com`** (루트 서비스이므로 절대 경로 정상 동작).
`CNAME` 파일과 `tools/seo.json` 의 `site`(canonical·OG·sitemap 주소)에 설정되어 있다. 도메인을 바꾸면 두 곳을 같이 고치고 빌드할 것.
예전 주소 `garuda.bodynox.com` 은 더 이상 쓰지 않는다(DNS 없음). 같은 계정의 `bpm.bodynox.com` 은 별도 저장소.

`<username>.github.io/<repo>/` 형태로 배포하면 모든 링크가 깨진다.
그 방식이 필요하면 전부 상대 경로로 바꿀 것.

## 신청·결제 (Google Apps Script + 토스페이먼츠)

- 신청서 `/apply/` → `apps-script/Code.gs`(웹 앱) → 구글 시트 "신청" 탭. 한 과정 = 한 줄, 과정별 현황은 QUERY 로 자동 집계
- 예약금: 과정당 30만원 (`config.js` `deposit`). 잔금 링크는 관리자가 시트 메뉴로 발송
- **현재 결제 방식: 토스 결제 링크** (`config.js` `depositPayLink`, 30만원 상품). 신청서 한 장 = 과정 하나.
  결제 결과가 자동으로 오지 않으므로 담당자가 토스 상점관리자 확인 후 시트 메뉴 '예약금 결제완료 처리'.
  시트 연결 전(`applyEndpoint` 비어 있음)에는 신청 내용을 카카오톡으로 보내도록 안내
- 연결 값은 `assets/data/config.js` — `applyEndpoint`(웹 앱 URL), `tossClientKey`(클라이언트 키).
  **토스 시크릿 키는 Apps Script 스크립트 속성에만.** 비어 있으면 신청서는 카톡 안내로 대체되고 `/academy/` 신청 버튼도 카톡 창을 연다
- 설치·운영 방법: `apps-script/SETUP.md`
- `assets/js/track.js` 가 모든 페이지에서 첫 유입(UTM·랜딩)을 저장 → 신청서와 함께 시트에 기록

## SEO 빌드 — 데이터를 바꾸면 반드시 실행

```bash
python3 -m http.server 8000   # 다른 창
node tools/build.mjs
```
- `tools/seo.json`: 페이지별 제목·설명·공유 이미지, 구글/네이버 소유확인 코드
- 생성물: `/programs/<id>/` 페이지, 각 페이지 `<head>` 의 `<!--seo:start … seo:end-->` 블록(canonical·OG·JSON-LD),
  미리 그린 본문(과정 소개·교육 일정), `sitemap.xml`, `robots.txt`
- **seo 블록과 `/programs/<id>/` 파일은 직접 고치지 말 것** — 다음 빌드에서 덮어씀. 과정 페이지는 `programs/index.html`(틀)을 고친다
- 공유 이미지 `assets/img/og/<id>.jpg` (1200×630). 새 과정은 이미지가 없으면 기본 이미지 사용
- 소개 준비중 과정과 `/studios/`(예시 데이터), `/apply/` 는 검색 제외(noindex)
- `llms.txt`(AI 검색용 요약)도 빌드가 데이터에서 만든다 (2026-12-05 추가). 직접 고치지 말 것. 일정이 바뀌면 빌드만 다시 돌리면 된다
- seo.json 페이지 옵션 (2026-12-05 추가): `courses`(그 페이지에 Course 구조화 데이터로 넣을 과정 id 목록, /pilates/·/barre/), `service`(/trial/ 체험수업 Service), `event`(끝난 행사는 Event 구조화 데이터를 자동으로 뺌)

## 로컬 확인

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

`file://`로 직접 열면 `/assets/data/courses.js`를 못 읽어 `/academy/`가 빈 화면이 된다.
반드시 로컬 서버로 확인할 것.

---

## 영어 사이트 /en/ (2026-12-13)

- 한국어 페이지 13개마다 `en/<같은 경로>/index.html` 영어판이 있다(같은 HTML 구조·CSS, 글자만 영어). 과정 페이지 `/en/programs/<id>/` 는 빌드가 `en/programs/index.html` 틀로 만든다
- **한국어 페이지를 고치면 영어판도 같은 곳을 고칠 것** (자동 번역 아님). 일정·수강료·정원은 공통 데이터라 자동으로 따라간다
- 영어 페이지는 데이터 파일 뒤에 `programs.en.js`(과정 소개 영어), `faq.en.js`(과정 FAQ 영어), `en.js`(공통 사전)를 더 읽는다.
  `en.js` 가 장소·반 이름·시간 표기·과정 장비/대상을 영어로 바꾸고, 날짜(Jan 9 (Sat))·금액(KRW 2,500,000)·원데이/Gateway 카드를 영어로 그린다.
  **schedule.js 에 새 장소·반 이름·메모를 쓰면 en.js 의 WORDS 에 영어를 추가**할 것. programs.js 를 고치면 programs.en.js 도 같이
- 머리말·꼬리말: `site-shell.py` 의 HEADER_EN·FOOTER_EN. 언어 버튼(EN/KO)은 지금 페이지의 짝으로 이동. 영어판 문의는 WhatsApp(+82 10-2364-4499) 우선
- 검색: seo.json 에 `/en/…` 항목(locale en_US). 한국어·영어 둘 다 있으면 빌드가 hreflang 짝을 자동으로 붙인다. 빌드는 영어 페이지에 한글이 남으면 ⚠ 경고
- 신청서(/en/apply/)는 한국어판과 같은 값을 Apps Script 로 보낸다(시트·메일은 한국어 그대로). 환불·개인정보 영어판은 번역본이며 한국어판이 우선

## 일본어 사이트 /ja/ (2026-12-13)

- 영어판과 같은 구조: 페이지 13개 `ja/<같은 경로>/index.html` + 빌드가 만드는 `/ja/programs/<id>/`(틀 `ja/programs/index.html`)
- 데이터 뒤에 `programs.ja.js`·`faq.ja.js`·`ja.js` 를 읽는다. `ja.js` = 일본어 사전(WORDS)·날짜 `1月9日(土)`·금액 `250万ウォン`(엔화 환산 안 함)
- **한국어 페이지를 고치면 영어판·일본어판 둘 다 같은 곳을 고칠 것.** schedule.js 에 새 장소·반 이름을 쓰면 `en.js`·`ja.js` WORDS 둘 다, programs.js 를 고치면 `programs.en.js`·`programs.ja.js` 둘 다
- 머리말·꼬리말: `site-shell.py` 의 HEADER_JA·FOOTER_JA. 언어 전환은 세 언어 모두 지금 페이지의 짝으로(`langs()`). 일본어 글꼴(IBM Plex Sans JP·Shippori Mincho)은 site-shell 이 일본어 페이지에만 넣는다
- `site.css`: `html[lang="ja"]` 는 한국어용 `keep-all` 줄바꿈을 끈다(일본어는 띄어쓰기가 없어 넘침)
- 수업은 **영어로 진행 가능**(일본어 진행은 없음 — 약속하지 말 것). 문의는 WhatsApp 우선
- 검색: seo.json 에 `/ja/…` 항목(locale ja_JP, FAQ 일본어). 빌드가 ko·en·ja hreflang 짝을 자동으로 붙이고, 일본어 페이지에 한글이 남으면 ⚠ 경고
- 신청서(/ja/apply/)는 한국어판과 같은 값을 보낸다(시트·메일은 한국어). 환불·개인정보 일본어판은 번역본이며 한국어판이 우선
- **언어 안내 띠**(2026-12-13, `site.js`·`site.css` 의 `.lhint`): 브라우저 첫 언어가 일본어면 日本語판, 한국어·일본어가 아닌 외국어면 English판을 화면 아래 띠로 권한다. 자동 이동은 하지 않는다(검색 노출·해외 거주 한국인 때문). 짝 주소는 머리말 `.glang` 링크에서 읽고, 닫거나 누르면 localStorage `garuda-lang-hint` 로 다시 안 뜬다

## 안내 글 /guide/ (2026-12-13)

- 검색 질문에 답하는 글: `guide/<slug>/index.html` (+ `en/guide/…`, `ja/guide/…` 같은 구성). 목록은 `guide/index.html`
- **숫자는 HTML에 쓰지 않는다** — `data-c`·`data-agg`·`data-table`·`data-sessions` 를 `assets/js/guide.js` 가 공통 데이터로 채운다(세 언어 지원). 디자인은 `assets/css/guide.css`
- 제목·설명·FAQ·발행일은 `tools/seo.json` (`article`=제목, `published`/`modified`, `prerender:true`). 빌드가 Article·이동경로·FAQPage 구조화 데이터를 만든다
- 새 글: 페이지 3개(ko·en·ja) + seo.json 3항목 + `site-shell.py` PAGES + 목록·관련 글 링크. 사실은 이 문서의 확정 데이터만 쓰고, 경쟁 브랜드 비교·근거 없는 효과 주장 금지

## 자주 묻는 질문 · AEO (2026-12-12)

- 홈·`/barre/`·`/pilates/` FAQ 는 `tools/seo.json` 의 `faq` 에 쓴다. `node tools/build.mjs` 가 화면(`<!--faq:start-->…<!--faq:end-->`)과
  FAQPage JSON-LD 를 같은 글자로 만든다. 페이지 HTML 의 FAQ 를 직접 고치지 말 것(덮어씀). 홈 FAQ 는 llms.txt 에도 들어간다
- `/experience/` 는 화면의 기존 `<details>` 를 읽어 FAQPage 만 만든다(`faqFromPage`)
- 과정 페이지 FAQ(2026-12-12): `assets/data/faq.js` 가 확정 데이터로 만들고 화면·FAQPage 가 같은 함수를 쓴다. 과정별 추가 질문은 programs.js 에 `faq:[[질문,답]]`
- 대표 확인 사실(2026-12-12): 과정 수 **12개**(소개 준비중 과정 포함, 대표 결정) · 브릭 과정 영문 표기 **Graha** · 필라테스 지도 경험 없어도 수강 가능 · **모든 수업 영어 진행 가능**(지도자 과정·원데이·Gateway) ·
  한국에서는 바디녹스만 교육 권한 · 해외 교육센터 자카르타·방콕(한국 마스터 직접 교육) · 인스타 @garuda.korea ·
  환불 FAQ 는 /refund/ 공개 규정을 그대로 옮김 (대표가 수정 없이 FAQ 에 포함, 위 "예시 데이터" 표시는 확인 후 정리할 것)
- Organization JSON-LD 에 창시자(제임스 디실바)·한국 마스터 트레이너 2명(임용호·홍지영, 영국 본사 프로필 링크 — 홈 '#masters' 섹션에도 표시)·서울역센터 위치·사용 언어(ko·en)를 넣었다. 서울역 사이트와 서로 링크
