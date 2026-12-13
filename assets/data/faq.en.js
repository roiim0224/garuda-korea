/* ============================================================
   과정 페이지 자주 묻는 질문 — 영어 페이지(/en/programs/<id>/)용. faq.js 와 같은 재료·같은 구성
   ------------------------------------------------------------
   faq.js 바로 뒤에 불러 GARUDA_FAQ 를 영어판으로 바꾼다. 화면과 구조화 데이터(빌드)가 같이 쓴다.
   en.js 가 먼저 돌았든 아니든 동작하도록 장소·반 이름은 여기서도 영어로 바꾼다.
   과정마다 따로 넣는 질문은 programs.en.js 그 과정에 faq:[['Question','Answer'], …], 선행 조건 영어는 pre
   ============================================================ */
window.GARUDA_FAQ = function (p, f, sessions, X) {
  const krw = n => 'KRW ' + Number(n).toLocaleString('en-US');
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const day = s => new Date(s + 'T00:00:00');
  const md = s => { const d = day(s); return `${MON[d.getMonth()]} ${d.getDate()} (${WD[d.getDay()]})`; };
  const range = ds => { const a = day(ds[0]), b = day(ds[ds.length - 1]);
    return (b - a) / 864e5 === ds.length - 1 && ds.length > 2 ? `${md(ds[0])} – ${md(ds[ds.length - 1])}` : ds.map(md).join(', '); };
  const T = s => (window.GARUDA_EN ? window.GARUDA_EN.T(s) : s);
  const FOUNDATION = ['mat-foundation', 'barre-foundation', 'apparatus-a'];
  const EQ = { 'mat-f': 'a mat', 'mat-ss': 'a mat', 'app-g': 'the Garuda Apparatus', 'app-r': 'a reformer', 'aux-b': 'a barre',
    'aux-d': 'a stool chair', 'aux-c': 'a foam roller', 'aux-g': 'yoga blocks', 'aux-t': 'a sling belt' };
  const WHO = { 'mat-f': 'Pilates and yoga teachers and teachers in training', 'mat-ss': 'teachers who want to widen their mat repertoire',
    'app-g': 'teachers and studio owners running apparatus classes', 'app-r': 'teachers running reformer classes',
    'aux-b': 'studios that want to add group class programmes', 'aux-d': 'teachers working with rehabilitation and older clients',
    'aux-c': 'teachers who want a short first course in GARUDA', 'aux-g': 'teachers who need a pelvic stability programme',
    'aux-t': 'studios introducing traction and release work' };
  const out = [...(p.faq || [])];
  const d = f ? f.d : p.days, h = f ? f.h : p.hours;
  const eqRaw = String((f && f.eq) || '');

  // 1) duration & fee
  if (f) out.push([`How long is the ${p.name} course and how much does it cost?`,
    `${f.d} days, ${f.h} hours in total. The fee is ${krw(f.c)}. Book within the early-bird period set for each intake (usually until 2–3 weeks before the start) and you get 20% off.`]);
  else if (d) out.push([`How long is the ${p.name} course and how much does it cost?`,
    `${d} days, ${h} hours in total. The fee will be published here as soon as it is confirmed.`]);

  // 2) equipment
  if (f && f.eq) {
    const note = /정품 구매 가능|available to buy/.test(eqRaw) ? ' You can also buy official GARUDA equipment.'
      : /별도 준비|use your own/.test(eqRaw) ? ' Studios provide this equipment themselves.'
      : /확인 필요|check your own/.test(eqRaw) ? ' We check with you that your equipment is suitable when we talk.' : '';
    out.push([`What equipment do I need to teach ${p.name}?`, `You need ${EQ[f.id] || 'the course equipment'}.${note}`]);
  }

  // 3) who can take it / prerequisites (p.pre 는 programs.en.js 가 영어로 덮어쓴다)
  const pre = p.pre && !/[가-힣]/.test(p.pre) ? p.pre.replace(/\.$/, '') : '';
  out.push([`Who can take it? Are there any prerequisites?`,
    (p.pre ? `${pre || 'This course is for those who have completed the prerequisite course'}. ` : 'There are no prerequisites — you can start with any course. ')
    + (f && WHO[f.id] ? `It suits ${WHO[f.id]} especially well. ` : '')
    + (p.pre ? '' : 'You don’t need Pilates teaching experience, and every class can be taught in English.')]);

  // 4) certificate
  out.push([`Do I get a certificate when I finish?`,
    'Pass the certification exam and you receive a GARUDA certificate, recognised for PMA (Pilates Method Alliance, USA) continuing education credits. Take one review course within two years of certification to keep it current. After completing a course you can ask to be listed as a GARUDA Certified Instructor.'
    + (FOUNDATION.includes(p.id) ? ' This is one of the Foundation courses (Mat, Barre, Apparatus); a studio whose owner or instructors complete all three can become a GARUDA Certified Center.' : '')]);

  // 5) next dates & place
  const list = (sessions || []).filter(s => s.prog === p.id);
  const place = s => (s.place === '서울역센터' || T(s.place) === 'Seoul Station Centre' ? 'Bodynox Seoul Station Centre' : T(s.place));
  if (list.length) {
    const one = s => [`${range(s.dates)}, ${day(s.dates[0]).getFullYear()}`, `${s.dates.length} days${s.cls ? ' (' + T(s.cls) + ')' : ''}`,
      place(s), T(s.time)].filter(Boolean).join(', ');
    out.push([`When is the next ${p.name} course?`,
      `Upcoming intakes: ${list.slice(0, 3).map(x => `“${one(x)}”`).join('; ')}${list.length > 3 ? ` and ${list.length - 3} more` : ''}. Choose an intake and book online.`]);
  } else out.push([`When is the next ${p.name} course?`,
    'No intake is published right now. Message us on WhatsApp and we will tell you about the next dates first. Courses are held at Bodynox Seoul Station Centre (Namsan Twin City, 366 Hangang-daero, Yongsan-gu, Seoul).']);
  return out;
};
