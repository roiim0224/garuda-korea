#!/usr/bin/env python3
"""모든 페이지의 상단 메뉴·푸터를 같은 내용으로 맞춘다. 메뉴를 바꿀 때 여기만 고치고 실행:
    python3 tools/site-shell.py && node tools/build.mjs
- <header>…</header>, <footer>…</footer> 를 통째로 교체 (여러 번 실행해도 결과 같음)
- assets/css/site.css · assets/js/site.js 를 한 번만 넣는다
- /programs/<id>/ 는 programs/index.html(틀)에서 빌드가 만든다
- 영어 페이지 en/<같은 경로> 도 같이 처리 (HEADER_EN·FOOTER_EN). 언어 버튼은 짝 페이지로 연결
"""
import re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ['index.html', 'experience/index.html', 'pilates/index.html', 'barre/index.html', 'academy/index.html',
         'programs/index.html', 'trial/index.html', 'studios/index.html', 'apply/index.html',
         'apply/success/index.html', 'apply/fail/index.html', 'refund/index.html', 'privacy/index.html',
         'guide/index.html', 'guide/instructor-course-cost/index.html', 'guide/barre-instructor-certification/index.html',
         'guide/pma-continuing-education/index.html']

KAKAO = 'https://pf.kakao.com/_xexjbUT/chat'
IG = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" style="vertical-align:-3px;margin-right:5px"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>'

HEADER_KO = '''<header id="hdr"><div class="wrap hd">
  <a href="/" class="logo"><svg class="lm" viewBox="0 0 508 508" aria-hidden="true"><path d="M417.3 170.8C389.2 161.9 396.9 140.6 396.9 140.6C396.9 140.6 376.8 158.4 386.2 177.4C341.7 192.1 324.1 239.4 324.1 239.4C302.4 158.1 195 53.9 85.7 123.7C158.3 94.2 238.9 126.3 260.7 202C229 188.2 195 190.9 167.9 213.6C215.8 194.1 296.2 228.8 294.8 305.7C293.4 378.6 211.3 457.1 81.8 351.5C152.5 479 323.1 442.2 360.3 331.7C379 283.6 373.4 213.7 409.2 204.5C438.2 197.1 447.4 216.9 447.4 216.9C447.4 216.9 457.2 178.5 417.3 170.8ZM0 254.1C0 113.8 113.7 0.1 253.9 0.1C394.2 0.1 507.9 113.8 507.9 254.1C507.9 394.4 394.2 508 253.9 508C113.7 508 0 394.4 0 254.1"/></svg>GARUDA <span>ACADEMY</span> KOREA</a>
  <nav class="gnav" id="gnav" aria-label="주 메뉴">
    <a href="/#what">가루다란</a><a href="/experience/">체험 수업</a><a href="/programs/">지도자과정</a><a href="/academy/">일정·신청</a><a href="/studios/">인증센터·강사</a>{LANGS}<a href="{KAKAO}" class="gcta" target="_blank" rel="noopener">카톡 문의</a>
  </nav>
  {MLANGS}
  <button type="button" class="menu-btn" aria-controls="gnav" aria-expanded="false" aria-label="메뉴 열기"><svg class="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg><svg class="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
</div></header>'''

FOOTER_KO = '''<footer>
  <div class="wrap">
    <div class="fnav">
      <div><h4>체험 수업</h4>
        <a href="/experience/#oneday">원데이 클래스</a><a href="/experience/#gateway">Gateway</a><a href="/trial/">단체·상시 체험수업</a></div>
      <div><h4>지도자과정</h4>
        <a href="/programs/">전체 과정 소개</a><a href="/academy/">교육 일정·신청</a><a href="/academy/#notes">자격·인증 안내</a><a href="/pilates/">필라테스 스튜디오 도입</a><a href="/barre/">바레 스튜디오 도입</a><a href="/guide/">지도자과정 안내 글</a></div>
      <div><h4>GARUDA</h4>
        <a href="/#what">가루다란</a><a href="/#founder">창시자 인터뷰</a><a href="/studios/">인증센터·강사</a><a href="https://www.thegaruda.net/" rel="noopener">영국 본사 사이트</a>{FLANGS}</div>
      <div><h4>문의</h4>
        <a href="{KAKAO}" target="_blank" rel="noopener">카카오톡 상담</a><a href="https://www.instagram.com/garuda.korea" target="_blank" rel="noopener">{IG}Instagram</a><a href="tel:01023644499">전화 010-2364-4499</a></div>
    </div>
    <div class="fbot">
      <span>GARUDA Academy Korea &amp; Asia</span>
      <span>The Garuda Method는 D'Silva Ltd.의 등록상표입니다.</span>
    </div>
  </div>
<div class="bizinfo" style="max-width:1140px;margin:18px auto 0;padding:14px clamp(16px,4vw,60px) 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;line-height:1.8;color:rgba(255,255,255,.5)"><b style="color:rgba(255,255,255,.72);font-weight:600">주식회사 바디녹스인터내셔널</b> · 대표 임용호 · 사업자등록번호 884-81-01065 · 통신판매업 신고 제2021-서울용산-0111호 · 전화 <a href="tel:01023644499" style="color:inherit">010-2364-4499</a><br>서울시 용산구 한강대로 366, 남산트윈시티 B동 104호 · 이메일 <a href="mailto:roiim@naver.com" style="color:inherit">roiim@naver.com</a><br><a href="/refund/" style="color:rgba(255,255,255,.72);text-decoration:underline">취소·환불 규정</a> · <a href="/privacy/" style="color:rgba(255,255,255,.72);text-decoration:underline;font-weight:600">개인정보처리방침</a> · <a href="{KAKAO}" target="_blank" rel="noopener" style="color:inherit">카카오톡 채널 문의</a></div>
</footer>'''

# ── 영어 페이지 (/en/…) — 한국어 페이지와 같은 구성. {KO_HREF} = 짝이 되는 한국어 페이지
WA = 'https://wa.me/821023644499?text=Hello%20GARUDA%20Academy%20Korea%2C%20I%27d%20like%20to%20ask%20about%20your%20classes.'
HEADER_EN = '''<header id="hdr"><div class="wrap hd">
  <a href="/en/" class="logo"><svg class="lm" viewBox="0 0 508 508" aria-hidden="true"><path d="M417.3 170.8C389.2 161.9 396.9 140.6 396.9 140.6C396.9 140.6 376.8 158.4 386.2 177.4C341.7 192.1 324.1 239.4 324.1 239.4C302.4 158.1 195 53.9 85.7 123.7C158.3 94.2 238.9 126.3 260.7 202C229 188.2 195 190.9 167.9 213.6C215.8 194.1 296.2 228.8 294.8 305.7C293.4 378.6 211.3 457.1 81.8 351.5C152.5 479 323.1 442.2 360.3 331.7C379 283.6 373.4 213.7 409.2 204.5C438.2 197.1 447.4 216.9 447.4 216.9C447.4 216.9 457.2 178.5 417.3 170.8ZM0 254.1C0 113.8 113.7 0.1 253.9 0.1C394.2 0.1 507.9 113.8 507.9 254.1C507.9 394.4 394.2 508 253.9 508C113.7 508 0 394.4 0 254.1"/></svg>GARUDA <span>ACADEMY</span> KOREA</a>
  <nav class="gnav" id="gnav" aria-label="Main menu">
    <a href="/en/#what">About GARUDA</a><a href="/en/experience/">Taster classes</a><a href="/en/programs/">Instructor courses</a><a href="/en/academy/">Dates &amp; booking</a><a href="/en/studios/">Certified studios</a>{LANGS}<a href="{WA}" class="gcta" target="_blank" rel="noopener">WhatsApp us</a>
  </nav>
  {MLANGS}
  <button type="button" class="menu-btn" aria-controls="gnav" aria-expanded="false" aria-label="Open menu"><svg class="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg><svg class="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
</div></header>'''

FOOTER_EN = '''<footer>
  <div class="wrap">
    <div class="fnav">
      <div><h4>Taster classes</h4>
        <a href="/en/experience/#oneday">One Day classes</a><a href="/en/experience/#gateway">Gateway</a><a href="/en/trial/">Group &amp; private taster classes</a></div>
      <div><h4>Instructor courses</h4>
        <a href="/en/programs/">All courses</a><a href="/en/academy/">Dates &amp; booking</a><a href="/en/academy/#notes">Certification</a><a href="/en/pilates/">For Pilates studios</a><a href="/en/barre/">For barre studios</a><a href="/en/guide/">Guides</a></div>
      <div><h4>GARUDA</h4>
        <a href="/en/#what">About GARUDA</a><a href="/en/#founder">Founder interview</a><a href="/en/studios/">Certified studios &amp; instructors</a><a href="https://www.thegaruda.net/" rel="noopener">The GARUDA Method (London)</a>{FLANGS}</div>
      <div><h4>Contact</h4>
        <a href="{WA}" target="_blank" rel="noopener">WhatsApp +82 10-2364-4499</a><a href="https://www.instagram.com/garuda.korea" target="_blank" rel="noopener">{IG}Instagram</a><a href="{KAKAO}" target="_blank" rel="noopener">KakaoTalk</a></div>
    </div>
    <div class="fbot">
      <span>GARUDA Academy Korea &amp; Asia</span>
      <span>The Garuda Method is a registered trademark of D'Silva Ltd.</span>
    </div>
  </div>
<div class="bizinfo" style="max-width:1140px;margin:18px auto 0;padding:14px clamp(16px,4vw,60px) 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;line-height:1.8;color:rgba(255,255,255,.5)"><b style="color:rgba(255,255,255,.72);font-weight:600">Bodynox International Co., Ltd.</b> · CEO Yong Ho Lim · Business registration 884-81-01065 · Mail-order business registration 2021-Seoul Yongsan-0111 · Tel <a href="tel:+821023644499" style="color:inherit">+82 10-2364-4499</a><br>B-104, Namsan Twin City, 366 Hangang-daero, Yongsan-gu, Seoul, Korea · Email <a href="mailto:roiim@naver.com" style="color:inherit">roiim@naver.com</a><br><a href="/en/refund/" style="color:rgba(255,255,255,.72);text-decoration:underline">Cancellation &amp; refunds</a> · <a href="/en/privacy/" style="color:rgba(255,255,255,.72);text-decoration:underline;font-weight:600">Privacy policy</a> · <a href="{WA}" target="_blank" rel="noopener" style="color:inherit">WhatsApp</a></div>
</footer>'''

# ── 일본어 페이지 (/ja/…) — 영어판과 같은 구성
WA_JA = 'https://wa.me/821023644499?text=%E3%81%93%E3%82%93%E3%81%AB%E3%81%A1%E3%81%AF%E3%80%81GARUDA%20Academy%20Korea%20%E3%81%AE%E3%83%AC%E3%83%83%E3%82%B9%E3%83%B3%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E5%95%8F%E3%81%84%E5%90%88%E3%82%8F%E3%81%9B%E3%81%9F%E3%81%84%E3%81%A7%E3%81%99%E3%80%82'
HEADER_JA = '''<header id="hdr"><div class="wrap hd">
  <a href="/ja/" class="logo"><svg class="lm" viewBox="0 0 508 508" aria-hidden="true"><path d="M417.3 170.8C389.2 161.9 396.9 140.6 396.9 140.6C396.9 140.6 376.8 158.4 386.2 177.4C341.7 192.1 324.1 239.4 324.1 239.4C302.4 158.1 195 53.9 85.7 123.7C158.3 94.2 238.9 126.3 260.7 202C229 188.2 195 190.9 167.9 213.6C215.8 194.1 296.2 228.8 294.8 305.7C293.4 378.6 211.3 457.1 81.8 351.5C152.5 479 323.1 442.2 360.3 331.7C379 283.6 373.4 213.7 409.2 204.5C438.2 197.1 447.4 216.9 447.4 216.9C447.4 216.9 457.2 178.5 417.3 170.8ZM0 254.1C0 113.8 113.7 0.1 253.9 0.1C394.2 0.1 507.9 113.8 507.9 254.1C507.9 394.4 394.2 508 253.9 508C113.7 508 0 394.4 0 254.1"/></svg>GARUDA <span>ACADEMY</span> KOREA</a>
  <nav class="gnav" id="gnav" aria-label="メインメニュー">
    <a href="/ja/#what">GARUDAとは</a><a href="/ja/experience/">体験レッスン</a><a href="/ja/programs/">指導者コース</a><a href="/ja/academy/">日程・申込</a><a href="/ja/studios/">認定センター</a>{LANGS}<a href="{WA}" class="gcta" target="_blank" rel="noopener">WhatsAppで相談</a>
  </nav>
  {MLANGS}
  <button type="button" class="menu-btn" aria-controls="gnav" aria-expanded="false" aria-label="メニューを開く"><svg class="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg><svg class="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
</div></header>'''

FOOTER_JA = '''<footer>
  <div class="wrap">
    <div class="fnav">
      <div><h4>体験レッスン</h4>
        <a href="/ja/experience/#oneday">One Day クラス</a><a href="/ja/experience/#gateway">Gateway</a><a href="/ja/trial/">グループ・随時体験レッスン</a></div>
      <div><h4>指導者コース</h4>
        <a href="/ja/programs/">全コース紹介</a><a href="/ja/academy/">日程・申込</a><a href="/ja/academy/#notes">資格・認定について</a><a href="/ja/pilates/">ピラティススタジオの方へ</a><a href="/ja/barre/">Barreスタジオの方へ</a><a href="/ja/guide/">ガイド記事</a></div>
      <div><h4>GARUDA</h4>
        <a href="/ja/#what">GARUDAとは</a><a href="/ja/#founder">創始者インタビュー</a><a href="/ja/studios/">認定センター・インストラクター</a><a href="https://www.thegaruda.net/" rel="noopener">英国本部サイト</a>{FLANGS}</div>
      <div><h4>お問い合わせ</h4>
        <a href="{WA}" target="_blank" rel="noopener">WhatsApp +82 10-2364-4499</a><a href="https://www.instagram.com/garuda.korea" target="_blank" rel="noopener">{IG}Instagram</a><a href="{KAKAO}" target="_blank" rel="noopener">KakaoTalk</a></div>
    </div>
    <div class="fbot">
      <span>GARUDA Academy Korea &amp; Asia</span>
      <span>The Garuda Method は D'Silva Ltd. の登録商標です。</span>
    </div>
  </div>
<div class="bizinfo" style="max-width:1140px;margin:18px auto 0;padding:14px clamp(16px,4vw,60px) 0;border-top:1px solid rgba(255,255,255,.1);font-size:12px;line-height:1.8;color:rgba(255,255,255,.5)"><b style="color:rgba(255,255,255,.72);font-weight:600">株式会社ボディノックスインターナショナル（Bodynox International Co., Ltd.）</b>・代表 イム・ヨンホ（Yong Ho Lim）・事業者登録番号 884-81-01065・通信販売業申告 第2021-ソウル龍山-0111号・電話 <a href="tel:+821023644499" style="color:inherit">+82 10-2364-4499</a><br>韓国ソウル市龍山区漢江大路366 南山ツインシティ B棟1階104号・メール <a href="mailto:roiim@naver.com" style="color:inherit">roiim@naver.com</a><br><a href="/ja/refund/" style="color:rgba(255,255,255,.72);text-decoration:underline">キャンセル・返金規定</a>・<a href="/ja/privacy/" style="color:rgba(255,255,255,.72);text-decoration:underline;font-weight:600">個人情報保護方針</a>・<a href="{WA}" target="_blank" rel="noopener" style="color:inherit">WhatsApp</a></div>
</footer>'''
# 일본어 글꼴 (영어·한국어 글꼴에 없는 가나·한자)
FONT_JA = '<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+JP:wght@400;500;600;700&family=Shippori+Mincho:wght@500;700&display=swap" rel="stylesheet">'

# ── 언어 전환: 지금 페이지의 다른 언어 짝으로 ─────────────────────────
LANG_NAME = {'ko': ('한국어', 'KO'), 'en': ('English', 'EN'), 'ja': ('日本語', 'JA')}
LANG_PREFIX = {'ko': '', 'en': '/en', 'ja': '/ja'}
GLOBE = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" style="vertical-align:-3px;margin-right:5px"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
GLOBE_S = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'
def langs(cur, path):
    others = [l for l in ('ko', 'en', 'ja') if l != cur]
    a = lambda l, short: f'<a href="{LANG_PREFIX[l]}{path}" hreflang="{l}" lang="{l}">{LANG_NAME[l][1 if short else 0]}</a>'
    return (f'<span class="glang">{GLOBE}' + '<i>·</i>'.join(a(l, False) for l in others) + '</span>',
            f'<span class="mlang">{GLOBE_S}' + '<i>·</i>'.join(a(l, True) for l in others) + '</span>',
            ''.join(a(l, False) for l in others))

CSS = '<link rel="stylesheet" href="/assets/css/site.css">'
JS = '<script src="/assets/js/site.js" defer></script>'
# 파비콘 = 가루다 공식 마크 (assets/img/logo/ — 원본: Garuda_bird_spot_431U.eps.pdf)
ICON = ('<link rel="icon" href="/assets/img/logo/favicon.svg" type="image/svg+xml">\n'
        '<link rel="icon" href="/assets/img/logo/icon-48.png" sizes="48x48" type="image/png">\n'
        '<link rel="apple-touch-icon" href="/assets/img/logo/apple-touch-icon.png">')

def url_of(rel):            # 'academy/index.html' → '/academy/'
    return '/' + rel[:-len('index.html')]

def fill(t, **kw):
    for k, v in kw.items(): t = t.replace('{' + k + '}', v)
    return t

def shell(lang, rel):
    path = url_of(rel)
    L, M, F = langs(lang, path)
    H, Fo = {'ko': (HEADER_KO, FOOTER_KO), 'en': (HEADER_EN, FOOTER_EN), 'ja': (HEADER_JA, FOOTER_JA)}[lang]
    wa = WA_JA if lang == 'ja' else WA
    kw = dict(KAKAO=KAKAO, IG=IG, WA=wa, LANGS=L, MLANGS=M, FLANGS=F)
    return (LANG_PREFIX[lang][1:] + '/' + rel if lang != 'ko' else rel), fill(H, **kw), fill(Fo, **kw)

JOBS = [shell(l, rel) for l in ('ko', 'en', 'ja') for rel in PAGES]

for rel, HEADER, FOOTER in JOBS:
    p = ROOT / rel
    if not p.exists():
        print('  (없음)', rel); continue
    s = p.read_text(encoding='utf-8')
    s, nh = re.subn(r'<header\b.*?</header>', lambda m: HEADER, s, count=1, flags=re.S)
    s, nf = re.subn(r'<footer\b.*?</footer>', lambda m: FOOTER, s, count=1, flags=re.S)
    if rel.startswith('ja/') and 'IBM+Plex+Sans+JP' not in s: s = s.replace('</head>', FONT_JA + '\n</head>', 1)
    if '/assets/css/site.css' not in s: s = s.replace('</head>', CSS + '\n</head>', 1)
    if '/assets/img/logo/favicon.svg' not in s: s = s.replace('</head>', ICON + '\n</head>', 1)
    if '/assets/js/site.js' not in s: s = s.replace('</body>', JS + '\n</body>', 1)
    p.write_text(s, encoding='utf-8')
    print('✓', rel, '' if nh else '(header 없음)', '' if nf else '(footer 없음)')
