/* ============================================================
   GARUDA Academy Korea — SEO 빌드
   ------------------------------------------------------------
   데이터(courses.js · programs.js · schedule.js)나 tools/seo.json 을 바꾼 뒤 실행:

     python3 -m http.server 8000      (다른 창에서 로컬 서버 실행)
     node tools/build.mjs

   하는 일
   1. /programs/<과정id>/ 과정별 페이지 생성 (검색엔진이 과정마다 따로 색인)
   2. 모든 페이지 <head> 의 SEO 블록 갱신: 제목·설명·canonical·공유 미리보기(OG)·
      구조화 데이터(JSON-LD)·구글/네이버 소유 확인
   3. 자바스크립트로 그리는 페이지(과정 소개·교육 일정)를 크롬으로 미리 그려 HTML 에 저장
      → 네이버 검색로봇처럼 JS 를 잘 실행하지 않는 크롤러도 내용을 읽을 수 있다
   4. sitemap.xml · robots.txt 생성
   ============================================================ */
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');  // 한글 경로에서도 동작
const LOCAL = process.env.LOCAL || 'http://localhost:8000';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SEO = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/seo.json'), 'utf8'));
const SITE = SEO.site;
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clip = (s, n) => { s = String(s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).replace(/[\s,.·]+\S*$/, '') + '…' : s; };

/* ── 데이터 불러오기 (브라우저와 같은 파일) ── */
const ctx = { window: {}, Date, Math, JSON, console }; vm.createContext(ctx);
for (const f of ['assets/data/courses.js', 'assets/data/programs.js', 'assets/data/schedule.js', 'assets/data/faq.js']) vm.runInContext(read(f), ctx);
const C = Object.fromEntries(ctx.window.GARUDA_COURSES.map(c => [c.id, c]));
const PG = ctx.window.GARUDA_PROGRAMS, X = ctx.window.GARUDA_SCHED;
const SES = X.upcoming(X.D.sessions);
/* 영어 페이지(/en/…)용 데이터 — en.js 가 장소·반 이름·과정 소개를 영어로 바꾼 상태 */
const ctxE = { window: {}, Date, Math, JSON, console, navigator: { userAgent: 'build' } }; vm.createContext(ctxE);
for (const f of ['assets/data/courses.js', 'assets/data/programs.js', 'assets/data/programs.en.js', 'assets/data/schedule.js',
  'assets/data/faq.js', 'assets/data/faq.en.js', 'assets/data/en.js']) vm.runInContext(read(f), ctxE);
const CE = Object.fromEntries(ctxE.window.GARUDA_COURSES.map(c => [c.id, c]));
const PGE = ctxE.window.GARUDA_PROGRAMS, XE = ctxE.window.GARUDA_SCHED;
const SESE = XE.upcoming(XE.D.sessions);
/* 일본어 페이지(/ja/…)용 데이터 — ja.js 가 일본어로 바꾼 상태 */
const ctxJ = { window: {}, Date, Math, JSON, console, navigator: { userAgent: 'build' } }; vm.createContext(ctxJ);
for (const f of ['assets/data/courses.js', 'assets/data/programs.js', 'assets/data/programs.ja.js', 'assets/data/schedule.js',
  'assets/data/faq.js', 'assets/data/faq.ja.js', 'assets/data/ja.js']) vm.runInContext(read(f), ctxJ);
const CJ = Object.fromEntries(ctxJ.window.GARUDA_COURSES.map(c => [c.id, c]));
const PGJ = ctxJ.window.GARUDA_PROGRAMS, XJ = ctxJ.window.GARUDA_SCHED;
const SESJ = XJ.upcoming(XJ.D.sessions);

/* ── 구조화 데이터 ── */
const ORG = {
  '@type': 'EducationalOrganization', '@id': SITE + '/#org', name: SEO.siteName,
  alternateName: ['가루다 아카데미 코리아', 'GARUDA Method Korea', '가루다 메소드 코리아'],
  url: SITE + '/', logo: SITE + '/assets/img/logo/icon-192.png',
  description: 'The GARUDA Method 공식 아시아 교육인증센터. 필라테스·바레·기구 지도자 자격과정 운영. 한국에서는 바디녹스만 가루다 교육 권한이 있다.',
  parentOrganization: { '@type': 'Organization', name: 'The GARUDA Method', alternateName: '가루다 메소드', url: 'https://www.thegaruda.net/',
    founder: { '@type': 'Person', name: "James D'Silva", alternateName: '제임스 디실바', jobTitle: '현대무용가 · GARUDA Method 창시자' } },
  location: { '@type': 'Place', name: '바디녹스 서울역센터', url: 'https://seoul.bodynox.co.kr/',
    address: { '@type': 'PostalAddress', streetAddress: '한강대로 366 남산트윈시티 B동 1층 104호', addressLocality: '용산구', addressRegion: '서울특별시', addressCountry: 'KR' } },
  employee: [{ '@type': 'Person', name: '임용호', alternateName: 'Yong Ho Lim', jobTitle: 'GARUDA Master trainer for South Korea', sameAs: ['https://www.thegaruda.net/teachers/yong-ho-lim/'] },
    { '@type': 'Person', name: '홍지영', alternateName: 'Hong Ji Young', jobTitle: 'GARUDA Master trainer for South Korea', sameAs: ['https://www.thegaruda.net/teachers/hong-ji-young/'] }],
  availableLanguage: ['ko', 'en'],
  sameAs: ['https://pf.kakao.com/_xexjbUT', 'https://www.instagram.com/garuda.korea/', 'https://seoul.bodynox.co.kr/']
};
/* 자주 묻는 질문 — seo.json 의 faq 로 화면(<!--faq:start-->…<!--faq:end-->)과 FAQPage 를 같은 글자로 만든다 */
const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const faqLD = (url, list) => ({ '@type': 'FAQPage', '@id': SITE + url + '#faq',
  mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
const faqHTML = (list, head = ['FAQ · 자주 묻는 질문', '자주 묻는 질문']) => ['<!--faq:start (tools/build.mjs 가 tools/seo.json 의 faq 로 생성 — 직접 고치지 말 것)-->',
  '<section class="gfaq" id="faq">', '  <div class="wrap">',
  `    <div class="sec-head rise"><p class="eyebrow">${head[0]}</p><h2>${head[1]}</h2></div>`,
  '    <div class="faq rise">', ...list.map(([q, a]) => `      <details><summary>${q}</summary>\n        <p>${a}</p></details>`),
  '    </div>', '  </div>', '</section>', '<!--faq:end-->'].join('\n');
const faqFromPage = html => [...html.matchAll(/<details><summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p><\/details>/g)].map(m => [m[1], m[2]]);
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const place = p => p === '서울역센터'
  ? { '@type': 'Place', name: '바디녹스 서울역센터', address: ORG.location.address }
  : { '@type': 'Place', name: p, address: { '@type': 'PostalAddress', addressLocality: p === 'Jakarta' ? 'Jakarta' : '서울', addressCountry: p === 'Jakarta' ? 'ID' : 'KR' } };
function courseLD(p) {
  const f = C[p.ref];
  const inst = SES.filter(s => s.prog === p.id).map(s => {
    const pr = X.price(s, f && f.c);
    return { '@type': 'CourseInstance', courseMode: 'Onsite', startDate: s.dates[0], endDate: s.dates[s.dates.length - 1], location: place(s.place),
      courseSchedule: { '@type': 'Schedule', repeatFrequency: 'P1D', repeatCount: s.dates.length },
      ...(pr.regular ? { offers: { '@type': 'Offer', price: pr.now, priceCurrency: 'KRW', availability: 'https://schema.org/InStock', url: `${SITE}/apply/?c=${p.id}&s=${s.dates[0]}`, category: 'Paid', ...(pr.until ? { priceValidUntil: ymd(pr.until) } : {}) } } : {}) };
  });
  return { '@type': 'Course', '@id': `${SITE}/programs/${p.id}/#course`, name: `${p.name} 지도자 과정 (${p.kr})`, description: descOf(p),
    url: `${SITE}/programs/${p.id}/`, provider: { '@id': SITE + '/#org' }, inLanguage: 'ko', courseCode: p.id,
    ...(f ? { timeRequired: `PT${f.h}H`, offers: { '@type': 'Offer', price: f.c, priceCurrency: 'KRW', category: 'Paid' } } : {}),
    ...(inst.length ? { hasCourseInstance: inst } : {}) };
}
const KST = (d, t) => t ? `${d}T${t}:00+09:00` : d;
const addMin = (t, m) => { const [h, mm] = t.split(':').map(Number), x = h * 60 + mm + m; return `${String(Math.floor(x / 60)).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`; };
function eventLD(e) {
  const now = e.tiers ? X.tierPrice(e).now : e.price;
  const slots = e.slots || [], t0 = slots[0] && slots[0][0], tl = slots.length && slots[slots.length - 1][0];
  const prog = slots[0] && slots[0][2];
  const img = prog && fs.existsSync(path.join(ROOT, `assets/img/og/${prog}.jpg`)) ? `/assets/img/og/${prog}.jpg` : SEO.defaultImage;
  const desc = e.desc ? e.desc.join(' ')
    : `GARUDA 마스터가 진행하는 ${e.mins || 50}분 ${e.sub} 원데이 클래스. 정원 ${e.cap}명 · 참가비 ${Math.round(now / 10000)}만원 · ${e.place === '서울역센터' ? '바디녹스 서울역센터' : e.place}. 지도자 과정 전에 가루다 움직임을 직접 경험해 볼 수 있습니다.`;
  return { '@type': 'Event', name: `${e.title} — ${e.sub}`, startDate: KST(e.dates[0], t0), endDate: KST(e.dates[e.dates.length - 1], tl && addMin(tl, e.mins || 50)),
    image: [SITE + img], inLanguage: 'ko',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', eventStatus: 'https://schema.org/EventScheduled',
    location: place(e.place), organizer: { '@id': SITE + '/#org' }, description: desc,
    offers: { '@type': 'Offer', price: now, priceCurrency: 'KRW', availability: 'https://schema.org/InStock', url: e.page ? SITE + e.page : e.apply ? `${SITE}/apply/?e=${e.id}` : `${SITE}/academy/#events` } };
}
/* 영어판 Course·Event (en 데이터) */
const ADDR_EN = { '@type': 'PostalAddress', streetAddress: 'B-104, 1F, Namsan Twin City, 366 Hangang-daero', addressLocality: 'Yongsan-gu', addressRegion: 'Seoul', addressCountry: 'KR' };
const placeEn = p => (p === 'Seoul Station Centre' || p === '서울역센터')
  ? { '@type': 'Place', name: 'Bodynox Seoul Station Centre', address: ADDR_EN }
  : { '@type': 'Place', name: p, address: { '@type': 'PostalAddress', addressLocality: p === 'Jakarta' ? 'Jakarta' : 'Seoul', addressCountry: p === 'Jakarta' ? 'ID' : 'KR' } };
function descOfEn(p) {
  const f = CE[p.ref], body = (p.intro || []).filter(t => !t.startsWith('### ')).join(' ');
  const facts = f ? ` ${f.d} days, ${f.h} hours · KRW ${f.c.toLocaleString('en-US')}.` : '';
  return clip((p.ready && body ? body : `The ${p.name} instructor course introduction is being prepared.`), 160 - facts.length) + facts;
}
function courseLDen(p) {
  const f = CE[p.ref];
  const inst = SESE.filter(s => s.prog === p.id).map(s => {
    const pr = XE.price(s, f && f.c);
    return { '@type': 'CourseInstance', courseMode: 'Onsite', startDate: s.dates[0], endDate: s.dates[s.dates.length - 1], location: placeEn(s.place),
      courseSchedule: { '@type': 'Schedule', repeatFrequency: 'P1D', repeatCount: s.dates.length },
      ...(pr.regular ? { offers: { '@type': 'Offer', price: pr.now, priceCurrency: 'KRW', availability: 'https://schema.org/InStock', url: `${SITE}/en/apply/?c=${p.id}&s=${s.dates[0]}`, category: 'Paid', ...(pr.until ? { priceValidUntil: ymd(pr.until) } : {}) } } : {}) };
  });
  return { '@type': 'Course', '@id': `${SITE}/en/programs/${p.id}/#course`, name: `${p.name} Instructor Course`, description: descOfEn(p),
    url: `${SITE}/en/programs/${p.id}/`, provider: { '@id': SITE + '/#org' }, inLanguage: 'en', courseCode: p.id,
    ...(f ? { timeRequired: `PT${f.h}H`, offers: { '@type': 'Offer', price: f.c, priceCurrency: 'KRW', category: 'Paid' } } : {}),
    ...(inst.length ? { hasCourseInstance: inst } : {}) };
}
function eventLDen(e) {
  const now = e.tiers ? XE.tierPrice(e).now : e.price;
  const slots = e.slots || [], t0 = slots[0] && slots[0][0], tl = slots.length && slots[slots.length - 1][0];
  const prog = slots[0] && slots[0][2];
  const img = prog && fs.existsSync(path.join(ROOT, `assets/img/og/${prog}.jpg`)) ? `/assets/img/og/${prog}.jpg` : SEO.defaultImage;
  const desc = e.desc ? e.desc.join(' ')
    : `A ${e.mins || 50}-minute GARUDA ${e.sub} One Day class led by a GARUDA master. Up to ${e.cap} people · KRW ${now.toLocaleString('en-US')} · ${e.place === 'Seoul Station Centre' ? 'Bodynox Seoul Station Centre, Seoul' : e.place}. Experience GARUDA movement before an instructor course. Can be taught in English.`;
  return { '@type': 'Event', name: `${e.title} — ${e.sub}`, startDate: KST(e.dates[0], t0), endDate: KST(e.dates[e.dates.length - 1], tl && addMin(tl, e.mins || 50)),
    image: [SITE + img], inLanguage: 'en',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', eventStatus: 'https://schema.org/EventScheduled',
    location: placeEn(e.place), organizer: { '@id': SITE + '/#org' }, description: desc,
    offers: { '@type': 'Offer', price: now, priceCurrency: 'KRW', availability: 'https://schema.org/InStock', url: e.apply ? `${SITE}/en/apply/?e=${e.id}` : `${SITE}/en/academy/#events` } };
}
function metaOfEn(p) {
  const f = CE[p.ref], d = f ? f.d : p.days, h = f ? f.h : p.hours;
  const title = `${p.name} Instructor Course | GARUDA Academy Korea`;
  const facts = d ? `${d} days, ${h} hours${f ? ` · KRW ${f.c.toLocaleString('en-US')}` : ''}. ` : '';
  const description = p.ready
    ? `GARUDA ${p.name} instructor course in Seoul. ${facts}Curriculum, dates, photos and video. Can be taught in English.`
    : `The GARUDA ${p.name} instructor course introduction is being prepared. Ask us on WhatsApp about dates.`;
  return { title, description };
}
/* 일본어판 Course·Event (ja 데이터) */
const manJ = v => v % 10000 === 0 ? (v / 10000).toLocaleString('ja-JP') + '万ウォン' : v.toLocaleString('ja-JP') + 'ウォン';
const placeJa = p => (p === 'ソウル駅センター' || p === '서울역센터')
  ? { '@type': 'Place', name: 'ボディノックス ソウル駅センター', address: ADDR_EN }
  : { '@type': 'Place', name: p, address: { '@type': 'PostalAddress', addressLocality: p === 'ジャカルタ' ? 'Jakarta' : 'Seoul', addressCountry: p === 'ジャカルタ' ? 'ID' : 'KR' } };
function descOfJa(p) {
  const f = CJ[p.ref], body = (p.intro || []).filter(t => !t.startsWith('### ')).join('');
  const facts = f ? `${f.d}日間・${f.h}時間・受講料${manJ(f.c)}。` : '';
  return clip((p.ready && body && !/[가-힣]/.test(body) ? body : `${p.name} 指導者コースの紹介を準備しています。`), 120 - facts.length) + facts;
}
function courseLDja(p) {
  const f = CJ[p.ref];
  const inst = SESJ.filter(s => s.prog === p.id).map(s => {
    const pr = XJ.price(s, f && f.c);
    return { '@type': 'CourseInstance', courseMode: 'Onsite', startDate: s.dates[0], endDate: s.dates[s.dates.length - 1], location: placeJa(s.place),
      courseSchedule: { '@type': 'Schedule', repeatFrequency: 'P1D', repeatCount: s.dates.length },
      ...(pr.regular ? { offers: { '@type': 'Offer', price: pr.now, priceCurrency: 'KRW', availability: 'https://schema.org/InStock', url: `${SITE}/ja/apply/?c=${p.id}&s=${s.dates[0]}`, category: 'Paid', ...(pr.until ? { priceValidUntil: ymd(pr.until) } : {}) } } : {}) };
  });
  return { '@type': 'Course', '@id': `${SITE}/ja/programs/${p.id}/#course`, name: `${p.name} 指導者コース`, description: descOfJa(p),
    url: `${SITE}/ja/programs/${p.id}/`, provider: { '@id': SITE + '/#org' }, inLanguage: 'ja', courseCode: p.id,
    ...(f ? { timeRequired: `PT${f.h}H`, offers: { '@type': 'Offer', price: f.c, priceCurrency: 'KRW', category: 'Paid' } } : {}),
    ...(inst.length ? { hasCourseInstance: inst } : {}) };
}
function eventLDja(e) {
  const now = e.tiers ? XJ.tierPrice(e).now : e.price;
  const slots = e.slots || [], t0 = slots[0] && slots[0][0], tl = slots.length && slots[slots.length - 1][0];
  const prog = slots[0] && slots[0][2];
  const img = prog && fs.existsSync(path.join(ROOT, `assets/img/og/${prog}.jpg`)) ? `/assets/img/og/${prog}.jpg` : SEO.defaultImage;
  const desc = e.desc ? e.desc.join('')
    : `GARUDA マスターが指導する${e.mins || 50}分の GARUDA ${e.sub} One Day クラス。定員${e.cap}名・${manJ(now)}・${e.place === 'ソウル駅センター' ? 'ボディノックス ソウル駅センター（ソウル）' : e.place}。指導者コースの前に GARUDA の動きを体験できます。英語でも受講できます。`;
  return { '@type': 'Event', name: `${e.title} — ${e.sub}`, startDate: KST(e.dates[0], t0), endDate: KST(e.dates[e.dates.length - 1], tl && addMin(tl, e.mins || 50)),
    image: [SITE + img], inLanguage: 'ja',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', eventStatus: 'https://schema.org/EventScheduled',
    location: placeJa(e.place), organizer: { '@id': SITE + '/#org' }, description: desc,
    offers: { '@type': 'Offer', price: now, priceCurrency: 'KRW', availability: 'https://schema.org/InStock', url: e.apply ? `${SITE}/ja/apply/?e=${e.id}` : `${SITE}/ja/academy/#events` } };
}
function metaOfJa(p) {
  const f = CJ[p.ref], d = f ? f.d : p.days, h = f ? f.h : p.hours;
  const title = `${p.name} 指導者コース | GARUDA Academy Korea`;
  const facts = d ? `${d}日間・${h}時間${f ? `・受講料${manJ(f.c)}` : ''}。` : '';
  const description = p.ready
    ? `ソウルで受講できる GARUDA ${p.name} 指導者コース。${facts}カリキュラム・日程・写真と動画。英語でも受講できます。`
    : `GARUDA ${p.name} 指導者コースの紹介を準備しています。日程は WhatsApp でお問い合わせください。`;
  return { title, description };
}
/* 한글이 남은 영어 페이지 경고 (머리말·스크립트·주석·폼 값 제외, 강사가 직접 입력한 명단은 예외로 볼 것) */
function checkHangul(url, html) {
  let b = html.replace(/<head>[\s\S]*<\/head>/, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '').replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<header\b[\s\S]*?<\/header>/, '').replace(/<footer\b[\s\S]*?<\/footer>/, '').replace(/\svalue="[^"]*"/g, '');
  const hits = (b.match(/[^<>]{0,25}[가-힣][^<>]{0,25}/g) || []).map(x => x.trim()).filter(Boolean);
  if (hits.length) console.warn(`  ⚠ ${url} 한글 ${hits.length}곳: ${hits.slice(0, 4).join(' | ')}`);
}
const crumbs = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url })) });
const ld = graph => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;

/* ── 과정별 메타 ── */
function descOf(p) {
  const f = C[p.ref], body = (p.intro || []).filter(t => !t.startsWith('### ')).join(' ');
  const facts = f ? ` ${f.d}일 ${f.h}시간 · 수강료 ${(f.c / 10000)}만원.` : '';
  return clip((p.ready ? body : `${p.name} 지도자 과정 소개를 준비하고 있습니다.`), 130 - facts.length) + facts;
}
function metaOf(p) {
  const f = C[p.ref], d = f ? f.d : p.days, h = f ? f.h : p.hours;
  const title = `${p.name} 지도자 과정 | 가루다 아카데미`;
  const facts = d ? `${d}일 ${h}시간${f ? `·수강료 ${f.c / 10000}만원` : ''}. ` : '';
  const description = p.ready
    ? `${p.kr} 지도자 과정. ${facts}커리큘럼·교육 일정·현장 사진과 영상을 확인하세요.`
    : `${p.kr} 지도자 과정 소개를 준비하고 있습니다. 교육 일정과 상담은 카카오톡으로 문의하세요.`;
  return { title, description };
}
const LIM = SEO.limits || { title: 40, description: 80 };
function checkLen(url, title, description) {
  if (title.length > LIM.title) console.warn(`  ⚠ ${url} 제목 ${title.length}자 (권장 ${LIM.title}자 이내)`);
  if (description.length > LIM.description) console.warn(`  ⚠ ${url} 설명 ${description.length}자 (권장 ${LIM.description}자 이내)`);
}
function ogImage(p) { const f = `assets/img/og/${p.id}.jpg`; return fs.existsSync(path.join(ROOT, f)) ? '/' + f : SEO.defaultImage; }

/* ── <head> SEO 블록 ── */
function seoBlock({ url, title, description, image, robots, graph, type = 'website', locale = 'ko_KR', alternates = null }) {
  const img = SITE + (image || SEO.defaultImage);
  return [
    '<!--seo:start (tools/build.mjs 가 생성 — 직접 고치지 말 것)-->',
    `<link rel="canonical" href="${SITE}${url}">`,
    // 한국어·영어 페이지 짝 (seo.json 의 alternates: {"ko":"/","en":"/en/"}) — x-default 는 한국어
    ...(alternates ? [...Object.entries(alternates).map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${u}">`),
      `<link rel="alternate" hreflang="x-default" href="${SITE}${alternates.ko || url}">`] : []),
    robots ? `<meta name="robots" content="${robots}">` : '',
    SEO.googleVerification ? `<meta name="google-site-verification" content="${esc(SEO.googleVerification)}">` : '',
    SEO.naverVerification ? `<meta name="naver-site-verification" content="${esc(SEO.naverVerification)}">` : '',
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:site_name" content="${esc(SEO.siteName)}">`,
    `<meta property="og:locale" content="${locale}">`,
    `<meta property="og:url" content="${SITE}${url}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:image" content="${img}">`,
    `<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    graph ? ld(graph) : '',
    '<!--seo:end-->'
  ].filter(Boolean).join('\n');
}
function applyHead(html, { title, description, block }) {
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(description)}">`);
  html = html.replace(/\n?<meta name="robots"[^>]*>/g, '').replace(/\n?<link rel="canonical"[^>]*>/g, '');
  html = html.replace(/\n?<!--seo:start[\s\S]*?<!--seo:end-->/, '');
  return html.replace(/(<meta name="description"[^>]*>)/, `$1\n${block}`);
}

/* ── 크롬으로 미리 그리기 ── */
function prerender(url) {
  const out = execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--virtual-time-budget=6000', '--dump-dom', LOCAL + url],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 << 20 });
  if (!out.includes('</html>')) throw new Error('prerender 실패: ' + url);
  // 빈 줄이 실행할 때마다 늘어나지 않도록 정리 (여러 번 빌드해도 결과가 같게)
  return '<!DOCTYPE html>\n' + out.trim().replace(/\n[ \t]*\n(?:[ \t]*\n)+/g, '\n\n') + '\n';
}
const keepHead = (fresh, rendered) => rendered.replace(/<head>[\s\S]*<\/head>/, fresh.match(/<head>[\s\S]*<\/head>/)[0]);

const TPL = read('programs/index.html');   // 과정 페이지 틀 (개요 페이지를 미리 그리기 전에 읽어 둔다)
const TPL_EN = fs.existsSync(path.join(ROOT, 'en/programs/index.html')) ? read('en/programs/index.html') : null;   // 영어 과정 페이지 틀
const TPL_JA = fs.existsSync(path.join(ROOT, 'ja/programs/index.html')) ? read('ja/programs/index.html') : null;   // 일본어 과정 페이지 틀
/* 한국어 /x/ ↔ 영어 /en/x/ ↔ 일본어 /ja/x/ 짝 — seo.json 에 둘 이상 있으면 hreflang 을 자동으로 붙인다 */
const pairOf = url => { const ko = /^\/(en|ja)\//.test(url) ? url.slice(3) : url;
  const alt = {}; for (const [l, u] of [['ko', ko], ['en', '/en' + ko], ['ja', '/ja' + ko]]) if (SEO.pages[u]) alt[l] = u;
  return Object.keys(alt).length > 1 ? alt : null; };
/* 과정 페이지 짝 (틀이 있는 언어만) */
const progAlt = id => ({ ko: `/programs/${id}/`, ...(TPL_EN ? { en: `/en/programs/${id}/` } : {}), ...(TPL_JA ? { ja: `/ja/programs/${id}/` } : {}) });

/* 안내 글(/guide/…) — Article + 이동 경로. seo.json 의 article(제목), published·modified(날짜) */
const GUIDE_LABEL = { ko: ['홈', '안내 글'], en: ['Home', 'Guides'], ja: ['ホーム', 'ガイド記事'] };
function articleGraph(url, pg, lang) {
  const pre = lang === 'ko' ? '' : '/' + lang, [h, gl] = GUIDE_LABEL[lang];
  return [crumbs([[h, pre + '/'], [gl, pre + '/guide/'], [pg.article, url]]),
    { '@type': 'Article', '@id': SITE + url + '#article', headline: pg.article, description: pg.description, inLanguage: lang,
      datePublished: pg.published, dateModified: pg.modified || pg.published, image: [SITE + (pg.image || SEO.defaultImage)],
      author: { '@id': SITE + '/#org' }, publisher: { '@id': SITE + '/#org' }, mainEntityOfPage: SITE + url, isPartOf: { '@id': SITE + '/#site' } }];
}
/* 일본어 페이지 구조화 데이터 — 영어판과 같은 종류, 글자는 일본어 */
function jaGraph(url, pg, faqList) {
  const page = { '@type': 'WebPage', '@id': SITE + url + '#page', url: SITE + url, name: pg.title, inLanguage: 'ja',
    about: { '@id': SITE + '/#org' }, isPartOf: { '@id': SITE + '/#site' } };
  const home = ['ホーム', '/ja/'];
  let g = [ORG, page];
  if (url === '/ja/') g = [ORG, { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: SEO.siteName, inLanguage: ['ko', 'en', 'ja'], publisher: { '@id': SITE + '/#org' } }, page];
  if (url === '/ja/programs/') g.push(crumbs([home, ['全コース紹介', url]]),
    { '@type': 'ItemList', itemListElement: PGJ.programs.filter(p => p.ready).map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/ja/programs/${p.id}/`, name: p.name })) });
  if (url === '/ja/academy/') g.push(crumbs([home, ['日程・申込', url]]),
    ...PGJ.programs.filter(p => SESJ.some(s => s.prog === p.id)).map(courseLDja), ...XJ.upcoming(XJ.D.events).map(eventLDja));
  if (pg.courses) g.push(crumbs([home, [pg.title.split(' | ')[0], url]]), ...pg.courses.map(id => PGJ.programs.find(p => p.id === id)).filter(Boolean).map(courseLDja));
  if (pg.service) g.push(crumbs([home, ['随時体験レッスン', url]]),
    { '@type': 'Service', '@id': SITE + url + '#service', name: 'GARUDA 随時体験レッスン', serviceType: 'ピラティス・Barre 体験レッスン',
      description: pg.description, provider: { '@id': SITE + '/#org' }, areaServed: { '@type': 'City', name: 'Seoul' }, url: SITE + url, availableLanguage: ['en', 'ko'] });
  if (pg.article) g.push(...articleGraph(url, pg, 'ja'));
  if (faqList && faqList.length) g.push(faqLD(url, faqList));
  return g;
}
/* 영어 페이지 구조화 데이터 — 한국어와 같은 종류, 글자는 영어 */
function enGraph(url, pg, faqList) {
  const page = { '@type': 'WebPage', '@id': SITE + url + '#page', url: SITE + url, name: pg.title, inLanguage: 'en',
    about: { '@id': SITE + '/#org' }, isPartOf: { '@id': SITE + '/#site' } };
  const home = ['Home', '/en/'];
  let g = [ORG, page];
  if (url === '/en/') g = [ORG, { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: SEO.siteName, inLanguage: ['ko', 'en', 'ja'], publisher: { '@id': SITE + '/#org' } }, page];
  if (url === '/en/programs/') g.push(crumbs([home, ['All courses', url]]),
    { '@type': 'ItemList', itemListElement: PGE.programs.filter(p => p.ready).map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/en/programs/${p.id}/`, name: p.name })) });
  if (url === '/en/academy/') g.push(crumbs([home, ['Dates & booking', url]]),
    ...PGE.programs.filter(p => SESE.some(s => s.prog === p.id)).map(courseLDen), ...XE.upcoming(XE.D.events).map(eventLDen));
  if (pg.courses) g.push(crumbs([home, [pg.title.split(' | ')[0], url]]), ...pg.courses.map(id => PGE.programs.find(p => p.id === id)).filter(Boolean).map(courseLDen));
  if (pg.service) g.push(crumbs([home, ['Taster sessions', url]]),
    { '@type': 'Service', '@id': SITE + url + '#service', name: 'GARUDA taster sessions on request', serviceType: 'Pilates and barre taster class',
      description: pg.description, provider: { '@id': SITE + '/#org' }, areaServed: { '@type': 'City', name: 'Seoul' }, url: SITE + url, availableLanguage: ['en', 'ko'] });
  if (pg.article) g.push(...articleGraph(url, pg, 'en'));
  if (faqList && faqList.length) g.push(faqLD(url, faqList));
  return g;
}

/* ── 1) 기본 페이지 ── */
const sitemap = [];
const homeGraph = [ORG, { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: SEO.siteName, inLanguage: 'ko', publisher: { '@id': SITE + '/#org' } }];
for (const [url, pg] of Object.entries(SEO.pages)) {
  let graph = null;
  if (url === '/') graph = homeGraph;
  if (url === '/programs/') graph = [ORG, crumbs([['홈', '/'], ['교육과정 소개', '/programs/']]),
    { '@type': 'ItemList', itemListElement: PG.programs.filter(p => p.ready).map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/programs/${p.id}/`, name: p.name })) }];
  if (url === '/academy/') graph = [ORG, crumbs([['홈', '/'], ['교육 일정', '/academy/']]),
    ...PG.programs.filter(p => SES.some(s => s.prog === p.id)).map(courseLD), ...X.upcoming(X.D.events).map(eventLD)];
  if (pg.event) { const ev = X.D.events.find(e => e.id === pg.event);
    // 끝난 행사에는 Event 구조화 데이터를 붙이지 않는다 (지난 Event 는 구글이 경고·무시)
    if (ev) graph = [ORG, crumbs([['홈', '/'], ['교육 일정', '/academy/'], [ev.title, url]]), ...(X.upcoming([ev]).length ? [eventLD(ev)] : [])]; }
  if (pg.courses) graph = [ORG, crumbs([['홈', '/'], [pg.title.split(' | ')[0], url]]),
    ...pg.courses.map(id => PG.programs.find(p => p.id === id)).filter(Boolean).map(courseLD)];
  if (pg.service) graph = [ORG, crumbs([['홈', '/'], ['상시 체험수업', url]]),
    { '@type': 'Service', '@id': SITE + url + '#service', name: 'GARUDA 상시 체험수업', serviceType: '필라테스·바레 체험수업',
      description: pg.description, provider: { '@id': SITE + '/#org' }, areaServed: { '@type': 'City', name: '서울' }, url: SITE + url }];
  if (pg.article && !/^\/(en|ja)\//.test(url)) graph = [ORG, ...articleGraph(url, pg, 'ko')];
  let src = read(pg.file);
  if (pg.faq) {
    if (!src.includes('<!--faq:start')) throw new Error('faq 자리(<!--faq:start--><!--faq:end-->)가 없음: ' + pg.file);
    src = src.replace(/<!--faq:start[\s\S]*?<!--faq:end-->/, faqHTML(pg.faq, pg.faqHead));
  }
  const faqList = pg.faq || (pg.faqFromPage ? faqFromPage(src) : null);
  if (faqList && faqList.length) graph = [...(graph || [ORG]), faqLD(url, faqList)];
  if (!pg.locale || pg.locale === 'ko_KR') checkLen(url, pg.title, pg.description);   // 글자 수 기준은 한국어용
  if (url.startsWith('/en/')) graph = enGraph(url, pg, faqList);
  if (url.startsWith('/ja/')) graph = jaGraph(url, pg, faqList);
  const block = seoBlock({ url, title: pg.title, description: pg.description, image: pg.image, robots: pg.robots, graph,
    locale: pg.locale, alternates: pg.alternates || pairOf(url) });
  let html = applyHead(src, { title: pg.title, description: pg.description, block });
  write(pg.file, html);
  if (pg.prerender) { const r = prerender(url); write(pg.file, keepHead(html, r)); }
  if (/^\/(en|ja)\//.test(url)) checkHangul(url, pg.prerender ? read(pg.file) : prerender(url));
  if (!pg.robots) sitemap.push([url, pg.priority]);
  console.log('✓', url);
}

/* ── 2) 과정별 페이지 /programs/<id>/ ── */
for (const p of PG.programs) {
  const url = `/programs/${p.id}/`, f = C[p.ref];
  const { title, description } = metaOf(p); checkLen(url, title, description);
  const graph = [ORG, crumbs([['홈', '/'], ['교육과정 소개', '/programs/'], [p.name, url]]), courseLD(p)];
  // 과정 FAQ — 화면과 같은 함수(assets/data/faq.js)로 만든다. 소개 준비중 과정은 화면에 FAQ가 없으므로 넣지 않는다
  if (p.ready) graph.push(faqLD(url, ctx.window.GARUDA_FAQ(p, f, SES, X)));
  const alt = progAlt(p.id);
  const block = seoBlock({ url, title, description, image: ogImage(p), robots: p.ready ? '' : 'noindex, follow', graph, alternates: alt });
  // 언어 버튼은 과정 페이지끼리 짝으로 (틀에는 /en/programs/ 로 들어 있음)
  const html = applyHead(TPL, { title, description, block }).replaceAll('href="/en/programs/"', `href="/en/programs/${p.id}/"`).replaceAll('href="/ja/programs/"', `href="/ja/programs/${p.id}/"`);
  const file = `programs/${p.id}/index.html`;
  write(file, html);
  write(file, keepHead(html, prerender(url)));
  if (p.ready) sitemap.push([url, '0.8']);
  console.log('✓', url, p.ready ? '' : '(noindex: 소개 준비중)');
}

/* ── 2-en) 영어 과정 페이지 /en/programs/<id>/ — en/programs/index.html(틀)에서 ── */
if (TPL_EN) for (const p of PGE.programs) {
  const url = `/en/programs/${p.id}/`, f = CE[p.ref];
  const { title, description } = metaOfEn(p);
  const graph = [ORG, crumbs([['Home', '/en/'], ['All courses', '/en/programs/'], [p.name, url]]), courseLDen(p)];
  if (p.ready) graph.push(faqLD(url, ctxE.window.GARUDA_FAQ(p, f, SESE, XE)));
  const block = seoBlock({ url, title, description, image: ogImage(p), robots: p.ready ? '' : 'noindex, follow', graph,
    locale: 'en_US', alternates: progAlt(p.id) });
  const html = applyHead(TPL_EN, { title, description, block }).replaceAll('href="/programs/"', `href="/programs/${p.id}/"`).replaceAll('href="/ja/programs/"', `href="/ja/programs/${p.id}/"`);
  const file = `en/programs/${p.id}/index.html`;
  write(file, html);
  const r = keepHead(html, prerender(url)); write(file, r); checkHangul(url, r);
  if (p.ready) sitemap.push([url, '0.6']);
  console.log('✓', url, p.ready ? '' : '(noindex: 소개 준비중)');
}

/* ── 2-ja) 일본어 과정 페이지 /ja/programs/<id>/ — ja/programs/index.html(틀)에서 ── */
if (TPL_JA) for (const p of PGJ.programs) {
  const url = `/ja/programs/${p.id}/`, f = CJ[p.ref];
  const { title, description } = metaOfJa(p);
  const graph = [ORG, crumbs([['ホーム', '/ja/'], ['全コース紹介', '/ja/programs/'], [p.name, url]]), courseLDja(p)];
  if (p.ready) graph.push(faqLD(url, ctxJ.window.GARUDA_FAQ(p, f, SESJ, XJ)));
  const block = seoBlock({ url, title, description, image: ogImage(p), robots: p.ready ? '' : 'noindex, follow', graph,
    locale: 'ja_JP', alternates: progAlt(p.id) });
  const html = applyHead(TPL_JA, { title, description, block }).replaceAll('href="/programs/"', `href="/programs/${p.id}/"`).replaceAll('href="/en/programs/"', `href="/en/programs/${p.id}/"`);
  const file = `ja/programs/${p.id}/index.html`;
  write(file, html);
  const r = keepHead(html, prerender(url)); write(file, r); checkHangul(url, r);
  if (p.ready) sitemap.push([url, '0.6']);
  console.log('✓', url, p.ready ? '' : '(noindex: 紹介準備中)');
}

/* ── 3) 캐시 무효화: 데이터·스크립트 파일 주소에 내용 기반 버전(?v=)을 붙인다 ──
   파일이 바뀌면 주소가 바뀌어 방문자 브라우저가 옛 파일(최대 10분 저장)을 쓰지 않는다 */
const crypto = await import('node:crypto');
const ver = {};
for (const dir of ['assets/data', 'assets/js', 'assets/css']) for (const f of fs.readdirSync(path.join(ROOT, dir)).filter(f => /\.(js|css)$/.test(f)))
  ver['/' + dir + '/' + f] = crypto.createHash('md5').update(read(dir + '/' + f)).digest('hex').slice(0, 8);
const htmlFiles = [];
(function walk(d) { for (const e of fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })) {
  if (e.name.startsWith('.') || ['node_modules', 'apps-script', 'tools', 'assets'].includes(e.name)) continue;
  const p = d ? d + '/' + e.name : e.name;
  if (e.isDirectory()) walk(p); else if (e.name.endsWith('.html')) htmlFiles.push(p);
} })('');
let bumped = 0;
for (const f of htmlFiles) {
  const src = read(f);
  const out = src.replace(/(src|href)="(\/assets\/(?:data|js|css)\/[\w.-]+\.(?:js|css))(?:\?v=[\w]+)?"/g, (m, k, u) => ver[u] ? `${k}="${u}?v=${ver[u]}"` : m);
  if (out !== src) { write(f, out); bumped++; }
}
console.log(`✓ 파일 버전 표시 갱신 (${bumped}개 페이지)`);

/* ── 4) sitemap.xml · robots.txt ── */
const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  sitemap.map(([u, pr]) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join('\n') + '\n</urlset>\n');
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /apply/\nDisallow: /en/apply/\nDisallow: /ja/apply/\nDisallow: /apps-script/\nDisallow: /tools/\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`✓ sitemap.xml (${sitemap.length}개 주소) · robots.txt`);

/* ── 5) llms.txt — AI 검색(ChatGPT·Claude·Perplexity 등)이 읽는 요약. 데이터에서 자동 생성 ── */
const won = n => n ? Math.round(n / 10000) + '만원' : '확정 후 공개';
const L = [];
L.push(`# ${SEO.siteName} (가루다 아카데미 코리아)`, '',
  "> 영국 The GARUDA Method(가루다 메소드, 창시자 제임스 디실바 James D'Silva) 본사의 공식 아시아 교육인증센터입니다. 필라테스·바레·기구 지도자 자격과정을 운영하며, 모든 과정의 기간·수강료·일정을 홈페이지에 공개합니다. 한국에서는 바디녹스만 가루다 교육 권한이 있습니다.", '',
  '## 기본 정보',
  `- 홈페이지: ${SITE}/`,
  '- 교육 장소: 바디녹스 서울역센터 (서울 용산구 한강대로 366 남산트윈시티 B동 1층 104호, https://seoul.bodynox.co.kr/). 직접 연결된 해외 교육센터 자카르타·방콕에서도 한국 마스터가 직접 교육',
  '- 교육 언어: 한국어. 모든 수업(지도자 과정·원데이 클래스·Gateway) 영어로 진행 가능',
  "- 한국 마스터 트레이너 (영국 본사 등록, Master trainer for South Korea): 임용호 Yong Ho Lim (https://www.thegaruda.net/teachers/yong-ho-lim/), 홍지영 Hong Ji Young (https://www.thegaruda.net/teachers/hong-ji-young/)",
  '- 인스타그램: https://www.instagram.com/garuda.korea/',
  '- 문의: 카카오톡 채널 https://pf.kakao.com/_xexjbUT',
  '- 운영: 주식회사 바디녹스인터내셔널',
  "- 본사: The GARUDA Method https://www.thegaruda.net/ (Garuda는 D'Silva Ltd.의 등록상표)", '',
  '## 공통 조건',
  '- 선행조건 없음 (Advanced 과정 제외)',
  '- 전 과정 미국 PMA 보수교육 학점 인정',
  '- 인증시험 합격 시 자격증 발급, 발급 후 2년 이내 리뷰 과정 1회로 자격 유지',
  '- 교육 시작 일정 기준 얼리버드 20% 할인 (기간은 교육 일정 페이지 참고)',
  `- 취소·환불 규정: ${SITE}/refund/`, '',
  '## 지도자 과정 (기간 · 수강료 · 필요 장비)');
L.push(`- 총 ${PG.programs.length}개 과정 (아래 목록)`);
for (const p of PG.programs) {
  const f = C[p.ref];
  L.push(`- ${p.name} (${p.kr}): ${f ? `${f.d}일 ${f.h}시간 · ${won(f.c)} · 장비: ${f.eq}` : p.days ? `${p.days}일 ${p.hours}시간 · 수강료 확정 후 공개` : '기간·수강료 확정 후 공개'}${p.ready ? '' : ' (소개 준비중)'} — ${SITE}/programs/${p.id}/`);
}
L.push('', '## 가루다 인증 (2018년 시작)',
  '- 가루다 인증센터: 원장 또는 소속 강사가 Foundation 과정 (Mat, Barre, Apparatus)을 모두 이수한 스튜디오. 본사가 이수 기록을 확인해 명단에 올림. 가루다 공식 로고·수업 명칭 사용 가능',
  '- 가루다 인증강사: 가루다 지도자 과정을 하나 이상 수료하고 인증시험에 합격한 강사. 강사가 홈페이지에서 등록을 요청하면 본사가 승인',
  `- 인증센터·인증강사 찾기(지도): ${SITE}/studios/`);
L.push('', `## 교육 일정 (${today} 기준, 진행 중·예정)`);
const upS = SES.filter(s => PG.programs.some(p => p.id === s.prog && p.ready));
if (!upS.length) L.push('- 현재 공개된 일정 없음');
for (const s of upS) { const p = PG.programs.find(p => p.id === s.prog);
  L.push(`- ${s.dates[0]} ${s.dates[0] < today ? '시작 (진행 중)' : '시작'} · ${p.name} · ${s.dates.length}일 · ${s.place}${s.time ? ' · ' + s.time : ''}`); }
const upE = X.upcoming(X.D.events);
if (upE.length) { L.push('', '## 특별 프로그램'); for (const e of upE) L.push(`- ${e.dates[0]} · ${e.title} — ${e.sub}${e.page ? ' · ' + SITE + e.page : ''}`); }
if (SEO.pages['/'].faq) { L.push('', '## 자주 묻는 질문'); for (const [q, a] of SEO.pages['/'].faq) L.push(`- ${strip(q)} ${strip(a)}`); }
L.push('', '## English summary',
  "- GARUDA Academy Korea is the official Asian training centre of The GARUDA Method (London, founder James D'Silva). Instructor courses run in Seoul (Bodynox Seoul Station Centre, 366 Hangang-daero, Yongsan-gu) and the Korean master also teaches at partner centres in Jakarta and Bangkok.",
  `- ${PG.programs.length} instructor courses, 3–6 days (12–24 hours), KRW 1.2M–2.5M. No prerequisites except Advanced courses. PMA continuing education credits. Certificate after passing the exam; renew with one review course within 2 years.`,
  '- Every class can be taught in English (instructor courses and taster classes). Contact in English: WhatsApp +82 10-2364-4499 (https://wa.me/821023644499), Instagram @garuda.korea or KakaoTalk channel https://pf.kakao.com/_xexjbUT',
  `- English site (same content as the Korean site): ${SITE}/en/ · courses ${SITE}/en/programs/ · dates & booking ${SITE}/en/academy/ · taster classes ${SITE}/en/experience/ · certified studios & instructors ${SITE}/en/studios/ · Pilates studios ${SITE}/en/pilates/ · barre studios ${SITE}/en/barre/ · refunds ${SITE}/en/refund/`);
L.push('', '## 페이지 안내',
  `- 필라테스 지도자 과정: ${SITE}/pilates/`,
  `- 바레 강사 교육: ${SITE}/barre/`,
  `- 전체 교육과정: ${SITE}/programs/`,
  `- 교육 일정·수강 신청: ${SITE}/academy/`,
  `- 상시 체험수업: ${SITE}/trial/`,
  `- 인증센터·인증강사 찾기: ${SITE}/studios/`,
  `- 안내 글: ${SITE}/guide/`,
  ...Object.entries(SEO.pages).filter(([u, p]) => p.article && u.startsWith('/guide/')).map(([u, p]) => `  - ${p.article}: ${SITE}${u}`),
  `- English: ${SITE}/en/`,
  `- 日本語: ${SITE}/ja/`,
  `- 취소·환불 규정: ${SITE}/refund/`, '');
write('llms.txt', L.join('\n'));
console.log(`✓ llms.txt (과정 ${PG.programs.length}개 · 일정 ${upS.length}개)`);
