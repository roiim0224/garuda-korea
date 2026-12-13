/* ============================================================
   과정 페이지 자주 묻는 질문 — 일본어 페이지(/ja/programs/<id>/)용. faq.js · faq.en.js 와 같은 재료·같은 구성
   faq.js 바로 뒤에 불러 GARUDA_FAQ 를 일본어판으로 바꾼다. 화면과 구조화 데이터(빌드)가 같이 쓴다.
   과정마다 따로 넣는 질문은 programs.ja.js 그 과정에 faq:[['質問','回答'], …], 선행 조건 일본어는 pre
   ============================================================ */
window.GARUDA_FAQ = function (p, f, sessions, X) {
  const krw = n => { n = Number(n); return n % 10000 === 0 ? (n / 10000).toLocaleString('ja-JP') + '万ウォン' : n.toLocaleString('ja-JP') + 'ウォン'; };
  const WD = ['日', '月', '火', '水', '木', '金', '土'];
  const day = s => new Date(s + 'T00:00:00');
  const md = s => { const d = day(s); return `${d.getMonth() + 1}月${d.getDate()}日(${WD[d.getDay()]})`; };
  const range = ds => { const a = day(ds[0]), b = day(ds[ds.length - 1]);
    return (b - a) / 864e5 === ds.length - 1 && ds.length > 2 ? `${md(ds[0])}〜${md(ds[ds.length - 1])}` : ds.map(md).join('・'); };
  const T = s => (window.GARUDA_JA ? window.GARUDA_JA.T(s) : s);
  const FOUNDATION = ['mat-foundation', 'barre-foundation', 'apparatus-a'];
  const EQ = { 'mat-f': 'マット', 'mat-ss': 'マット', 'app-g': 'Garuda Apparatus', 'app-r': 'リフォーマー', 'aux-b': 'バー',
    'aux-d': 'スツールチェア', 'aux-c': 'フォームローラー', 'aux-g': 'ヨガブロック', 'aux-t': 'スリングベルト' };
  const WHO = { 'mat-f': 'ピラティス・ヨガの指導者や指導者を目指す方', 'mat-ss': 'マットレッスンのレパートリーを広げたい指導者',
    'app-g': 'マシンレッスンを行っている指導者・スタジオオーナー', 'app-r': 'リフォーマーレッスンを行っている指導者',
    'aux-b': 'グループレッスンのプログラムを増やしたいスタジオ', 'aux-d': 'リハビリ・高齢者向けレッスンを行う指導者',
    'aux-c': '短いコースで GARUDA を始めたい指導者', 'aux-g': '骨盤安定のプログラムが必要な指導者',
    'aux-t': '牽引・リリースのプログラムを取り入れたいスタジオ' };
  const out = [...(p.faq || [])];
  const d = f ? f.d : p.days, h = f ? f.h : p.hours;
  const eqRaw = String((f && f.eq) || '');

  // 1) 期間・受講料
  if (f) out.push([`${p.name} コースの期間と受講料を教えてください。`,
    `${f.d}日間・合計${f.h}時間で、受講料は${krw(f.c)}です。各期ごとに設定された早期割引期間（通常は開講の2〜3週間前まで）にお申し込みいただくと20%割引になります。`]);
  else if (d) out.push([`${p.name} コースの期間と受講料を教えてください。`,
    `${d}日間・合計${h}時間です。受講料は確定次第このサイトで公開します。`]);

  // 2) 機器
  if (f && f.eq) {
    const note = /정품 구매 가능|購入可|available to buy/.test(eqRaw) ? ' GARUDA 純正品を購入することもできます。'
      : /별도 준비|各自|お持ち|use your own/.test(eqRaw) ? ' 機器は各スタジオでご用意ください。'
      : /확인 필요|ご確認|check your own/.test(eqRaw) ? ' お持ちの機器が使えるかはご相談時に確認します。' : '';
    out.push([`${p.name} のレッスンにはどんな機器が必要ですか？`, `必要な機器は${EQ[f.id] || 'コース指定の機器'}です。${note}`]);
  }

  // 3) 受講対象・前提条件 (p.pre 는 programs.ja.js 가 일본어로 덮어쓴다)
  const pre = p.pre && !/[가-힣]/.test(p.pre) ? p.pre.replace(/。$/, '') : '';
  out.push([`誰が受講できますか？前提条件はありますか？`,
    (p.pre ? (pre ? `前提条件があります（${pre}）。` : '前提となるコースを修了した方が対象です。') : '前提条件はありません。お好きなコースから受講できます。')
    + (f && WHO[f.id] ? `特に${WHO[f.id]}に向いているコースです。` : '')
    + (p.pre ? '' : 'ピラティスの指導経験がなくても受講でき、すべてのレッスンを英語で行うこともできます。')]);

  // 4) 資格
  out.push([`修了すると資格がもらえますか？`,
    '認定試験に合格すると GARUDA の資格証が発行され、米国 PMA（Pilates Method Alliance）の継続教育単位として認められます。発行から2年以内にレビューコースを1回受講すると資格が維持されます。修了後は GARUDA 認定インストラクターとしての掲載を申請できます。'
    + (FOUNDATION.includes(p.id) ? ' このコースは Foundation コース（Mat・Barre・Apparatus）の一つで、オーナーまたは所属インストラクターが3つすべてを修了したスタジオは GARUDA 認定センターになれます。' : '')]);

  // 5) 次回日程・場所
  const list = (sessions || []).filter(s => s.prog === p.id);
  const place = s => (s.place === '서울역센터' || T(s.place) === 'ソウル駅センター' ? 'ボディノックス ソウル駅センター' : T(s.place));
  if (list.length) {
    const one = s => [`${day(s.dates[0]).getFullYear()}年${range(s.dates)}`, `${s.dates.length}日間${s.cls ? '（' + T(s.cls) + '）' : ''}`,
      place(s), T(s.time)].filter(Boolean).join('、');
    out.push([`${p.name} の次回の日程はいつですか？`,
      `予定している期は${list.slice(0, 3).map(x => `「${one(x)}」`).join('')}${list.length > 3 ? `ほか${list.length - 3}件` : ''}です。期を選んでオンラインでお申し込みいただけます。`]);
  } else out.push([`${p.name} の次回の日程はいつですか？`,
    '現在公開している期はありません。WhatsApp でお問い合わせいただければ、次回の日程を優先してご案内します。コースはボディノックス ソウル駅センター（ソウル市龍山区漢江大路366 南山ツインシティ）で行います。']);
  return out;
};
