/* ============================================================
   GARUDA 인증강사 — 등록·수정·삭제 요청과 공개 명단 (2026-12-12 추가)
   ------------------------------------------------------------
   Code.gs 와 같은 Apps Script 프로젝트에 "파일 추가"로 넣는다 (전역 함수 공유).
   흐름: 강사가 /studios/#join 에서 요청 → '인증강사' 탭에 '검토 대기' 줄 + 관리자 메일
         → 관리자가 수료 명단과 대조 후 줄을 선택하고 [가루다 관리 → 인증강사 요청 승인/반려]
         → 승인된 최신 내용만 ?action=instructors 로 공개 (비공개 칸은 절대 내보내지 않음)
   - 한 강사 = 강사번호(GI-0001) 하나. 수정·삭제 요청은 이름 + 본인 연락처로 기존 강사를 찾는다
   - 수정 요청의 빈 칸은 기존 값을 유지한다
   - 승인 때 주소(없으면 시·군·구)를 지도 좌표로 바꿔 둔다 (Apps Script 내장 Maps 서비스)
   - '수료 과정' 칸은 과정마다 수료 연도를 함께 적는다: "Mat Foundation:2018, Sling (Tara):2020"
     (연도 없이 과정 이름만 있어도 된다. 시트에서 직접 고칠 때도 같은 형식)
   ============================================================ */

const SHEET_INST = '인증강사';
const INST_HEADERS = ['요청번호', '요청일시', '요청', '처리상태', '강사번호', '이름', '영문 이름', '수료 과정', '수료 연도',
  '소속 스튜디오', '시·도', '시·군·구', '스튜디오 주소', '인스타그램', '수업 문의 연락처',
  '본인 연락처(비공개)', '이메일(비공개)', '공개 동의', '요청 메모', '위도', '경도', '처리일시', '관리자 메모'];
const IC = Object.fromEntries(INST_HEADERS.map((h, i) => [h, i + 1]));
const IST = { WAIT: '검토 대기', OK: '승인', NO: '반려' };
const IREQ = { NEW: '등록', EDIT: '수정', DEL: '삭제' };
const INST_PUBLIC = ['이름', '영문 이름', '수료 과정', '수료 연도', '소속 스튜디오', '시·도', '시·군·구', '스튜디오 주소', '인스타그램', '수업 문의 연락처'];
const INST_CACHE = 'instructors_v1';

/* ── 웹 앱: 강사 요청 접수 (doPost action:'instructor') ── */
function instructorRequest(b) {
  if (b.website) return { ok: true };                          // 스팸 봇용 숨은 칸
  const kind = { new: IREQ.NEW, edit: IREQ.EDIT, del: IREQ.DEL }[b.kind];
  const name = clean(b.name), phone = String(b.phone || '').replace(/\D/g, '');
  if (!kind || !name || phone.length < 9) return { ok: false, error: '이름과 본인 연락처를 확인해 주세요.' };
  if (kind === IREQ.NEW) {
    if (!clean(b.courses) || !clean(b.studio) || !clean(b.sido)) return { ok: false, error: '수료 과정·소속 스튜디오·지역을 입력해 주세요.' };
    if (!clean(b.email)) return { ok: false, error: '검토 결과를 받을 이메일을 입력해 주세요.' };
  }
  if (kind !== IREQ.DEL && !b.consent) return { ok: false, error: '공개 동의가 필요합니다.' };

  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = instSheet(), now = new Date();
    const found = kind === IREQ.NEW ? null : findInstructor(sh, name, phone);
    const id = found ? found.id : '';
    const reqNo = 'GR' + Utilities.formatDate(now, 'Asia/Seoul', 'yyMMddHHmmss') + Math.floor(Math.random() * 90 + 10);
    const v = k => clean(b[k]);
    const row = {
      '요청번호': reqNo, '요청일시': now, '요청': kind, '처리상태': IST.WAIT, '강사번호': id,
      '이름': name, '영문 이름': v('en'), '수료 과정': v('courses'), '수료 연도': v('year'),
      '소속 스튜디오': v('studio'), '시·도': v('sido'), '시·군·구': v('sigungu'), '스튜디오 주소': v('address'),
      '인스타그램': v('ig').replace(/^@/, ''), '수업 문의 연락처': v('contact'),
      '본인 연락처(비공개)': "'" + phone, '이메일(비공개)': v('email'), '공개 동의': b.consent ? '동의' : '',
      '요청 메모': v('memo'), '관리자 메모': (kind !== IREQ.NEW && !found) ? '⚠ 이름·연락처가 일치하는 승인된 강사 없음 — 확인 필요' : ''
    };
    sh.appendRow(INST_HEADERS.map(h => row[h] == null ? '' : row[h]));
    notifyAdmin(`[가루다] 인증강사 ${kind} 요청 · ${name}`,
      `요청번호: ${reqNo}\n요청: ${kind}${id ? ' (' + id + ')' : ''}\n이름: ${name}\n수료 과정: ${row['수료 과정'] || '-'}\n소속: ${row['소속 스튜디오'] || '-'} · ${row['시·도']} ${row['시·군·구']}\n메모: ${row['요청 메모'] || '-'}\n${row['관리자 메모']}\n\n수료 명단과 대조한 뒤 '${SHEET_INST}' 탭에서 줄을 선택하고 [가루다 관리 → 인증강사 요청 승인] 또는 [반려]를 눌러 주세요.`);
    return { ok: true, reqNo };
  } finally { lock.releaseLock(); }
}

/* ── 웹 앱: 공개 명단 (doGet action=instructors) ── */
function instructorsPublic() {
  const cache = CacheService.getScriptCache(), hit = cache.get(INST_CACHE);
  if (hit) return JSON.parse(hit);
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET_INST);
  const out = { ok: true, list: [] };
  if (sh && sh.getLastRow() > 1) {
    const cur = currentInstructors(sh);
    out.list = Object.keys(cur).sort().map(id => {
      const r = cur[id]; if (r['요청'] === IREQ.DEL) return null;
      const o = { id };
      INST_PUBLIC.forEach(h => o[h] = String(r[h] || ''));
      const lat = Number(r['위도']), lng = Number(r['경도']);
      const courses = parseCourses(o['수료 과정']);
      const years = courses.map(c => Number(c.y)).filter(Boolean);
      return {
        id, name: o['이름'], en: o['영문 이름'], courses,
        year: o['수료 연도'] || (years.length ? String(Math.min(...years)) : ''), studio: o['소속 스튜디오'], sido: o['시·도'], sigungu: o['시·군·구'], address: o['스튜디오 주소'],
        ig: o['인스타그램'], contact: o['수업 문의 연락처'], lat: isFinite(lat) && lat ? lat : null, lng: isFinite(lng) && lng ? lng : null
      };
    }).filter(Boolean);
  }
  cache.put(INST_CACHE, JSON.stringify(out), 300);
  return out;
}

/* "Mat Foundation:2018, Sling (Tara):2020" → [{n:'Mat Foundation', y:'2018'}, …] (연도순) */
function parseCourses(v) {
  return String(v || '').split(/\s*,\s*/).filter(Boolean).map(x => {
    const m = x.match(/^(.*?)\s*[:：]\s*(\d{4})$/);
    return m ? { n: m[1].trim(), y: m[2] } : { n: x.trim(), y: '' };
  }).sort((a, b) => (a.y || '9999').localeCompare(b.y || '9999'));
}

/* 강사번호별 '지금 공개 중인 내용' = 승인된 요청을 차례로 덮어쓴 결과 (빈 칸은 이전 값 유지) */
function currentInstructors(sh) {
  const vals = sh.getRange(2, 1, sh.getLastRow() - 1, INST_HEADERS.length).getValues(), cur = {};
  vals.forEach(r => {
    const g = h => r[IC[h] - 1];
    if (g('처리상태') !== IST.OK || !g('강사번호')) return;
    const id = g('강사번호'), prev = cur[id] || {}, next = Object.assign({}, prev);
    INST_HEADERS.forEach(h => { const x = g(h); if (x !== '' && x != null) next[h] = x; });
    next['요청'] = g('요청');
    if (g('요청') === IREQ.DEL) { cur[id] = { '요청': IREQ.DEL, '이름': prev['이름'] || g('이름'), '본인 연락처(비공개)': prev['본인 연락처(비공개)'] }; return; }
    cur[id] = next;
  });
  return cur;
}
function findInstructor(sh, name, phone) {
  if (sh.getLastRow() < 2) return null;
  const cur = currentInstructors(sh);
  for (const id in cur) {
    const r = cur[id];
    if (r['요청'] !== IREQ.DEL && String(r['이름']).trim() === name && String(r['본인 연락처(비공개)']).replace(/\D/g, '') === phone) return { id };
  }
  return null;
}

/* ── 관리자 메뉴 ── */
function approveInstructorRequests() { decideInstructorRequests(true); }
function rejectInstructorRequests() { decideInstructorRequests(false); }
function decideInstructorRequests(ok) {
  const ui = SpreadsheetApp.getUi(), sh = SpreadsheetApp.getActiveSheet();
  if (sh.getName() !== SHEET_INST) return ui.alert(`'${SHEET_INST}' 탭에서 처리할 줄을 선택해 주세요.`);
  const rows = selectedRows(sh).filter(i => sh.getRange(i, IC['처리상태']).getValue() === IST.WAIT);
  if (!rows.length) return ui.alert('선택한 줄 중 검토 대기 요청이 없습니다.');
  let why = '';
  if (!ok) { const p = ui.prompt('반려 사유 (강사에게 메일로 전달됩니다)', ui.ButtonSet.OK_CANCEL); if (p.getSelectedButton() !== ui.Button.OK) return; why = p.getResponseText(); }
  else if (ui.alert(`${rows.length}건을 승인할까요?\n승인하면 5분 안에 홈페이지 인증강사 명단에 반영되고, 강사에게 결과 메일이 갑니다.`, ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  const skip = [];
  try {
    rows.forEach(i => {
      const r = sh.getRange(i, 1, 1, INST_HEADERS.length).getValues()[0], g = h => r[IC[h] - 1];
      const kind = g('요청'); let id = g('강사번호');
      if (ok && kind !== IREQ.NEW && !id) return skip.push(`${i}행: 강사번호가 비어 있음 (어느 강사의 ${kind}인지 '강사번호' 칸에 적은 뒤 다시 승인)`);
      if (ok && kind === IREQ.NEW && !id) { id = nextInstructorId(sh); sh.getRange(i, IC['강사번호']).setValue(id); }
      const base = (id && currentInstructors(sh)[id]) || {};
      if (ok && kind !== IREQ.DEL) {
        const pick = h => g(h) || base[h] || '';
        const q = pick('스튜디오 주소') || [pick('시·도'), pick('시·군·구')].join(' ').trim();
        const pt = q ? geocodeKR(q) : null;
        if (pt) sh.getRange(i, IC['위도'], 1, 2).setValues([[pt.lat, pt.lng]]);
      }
      sh.getRange(i, IC['처리상태']).setValue(ok ? IST.OK : IST.NO);
      sh.getRange(i, IC['처리일시']).setValue(new Date());
      if (why) sh.getRange(i, IC['관리자 메모']).setValue('반려: ' + why);
      const to = g('이메일(비공개)') || base['이메일(비공개)'];
      if (to) MailApp.sendEmail({
        to, name: 'GARUDA Academy Korea',
        subject: ok ? `[GARUDA] 인증강사 ${kind} 요청이 승인되었습니다` : `[GARUDA] 인증강사 ${kind} 요청 검토 결과`,
        body: ok
          ? `${g('이름')}님, 인증강사 ${kind} 요청이 승인되었습니다.\n강사번호: ${id}\n\n` + (kind === IREQ.DEL ? '홈페이지 인증강사 명단에서 내려졌습니다.' : '몇 분 안에 홈페이지 인증강사 명단에 반영됩니다.\nhttps://garudakorea.com/studios/#instructors') + `\n\n수정·삭제가 필요하면 같은 페이지에서 요청해 주세요 (이름과 본인 연락처로 확인합니다).\n문의: 카카오톡 채널 "바디녹스필라테스&가루다"`
          : `${g('이름')}님, 인증강사 ${kind} 요청을 검토했으나 이번에는 반영하지 못했습니다.\n사유: ${why || '-'}\n\n궁금한 점은 카카오톡 채널 "바디녹스필라테스&가루다"로 문의해 주세요.`
      });
    });
  } finally { lock.releaseLock(); CacheService.getScriptCache().remove(INST_CACHE); }
  ui.alert(`${rows.length - skip.length}건 ${ok ? '승인' : '반려'}했습니다.` + (skip.length ? `\n\n처리하지 않음:\n${skip.join('\n')}` : ''));
}
function nextInstructorId(sh) {
  const ids = sh.getRange(2, IC['강사번호'], Math.max(1, sh.getLastRow() - 1), 1).getValues().map(r => Number(String(r[0]).replace(/\D/g, '')) || 0);
  return 'GI-' + String(Math.max(0, ...ids) + 1).padStart(4, '0');
}
function geocodeKR(q) {
  try {
    const res = Maps.newGeocoder().setRegion('kr').setLanguage('ko').geocode(q);
    const loc = res && res.results && res.results[0] && res.results[0].geometry.location;
    return loc ? { lat: Math.round(loc.lat * 1e5) / 1e5, lng: Math.round(loc.lng * 1e5) / 1e5 } : null;
  } catch (e) { console.warn('geocode', q, e); return null; }
}

/** 처음 한 번: '인증강사' 탭과 머리글·드롭다운 만들기 (가루다 관리 메뉴) */
function setupInstructors() {
  const sh = instSheet();
  sh.getRange(1, 1, 1, INST_HEADERS.length).setValues([INST_HEADERS]).setFontWeight('bold').setBackground('#32383E').setFontColor('#FFFFFF');
  sh.setFrozenRows(1); sh.setFrozenColumns(6);
  sh.getRange('B:B').setNumberFormat('yyyy-mm-dd hh:mm');
  sh.getRange(1, IC['처리일시'], sh.getMaxRows()).setNumberFormat('yyyy-mm-dd hh:mm');
  const rule = l => SpreadsheetApp.newDataValidation().requireValueInList(l, true).setAllowInvalid(false).build();
  sh.getRange(2, IC['처리상태'], 999).setDataValidation(rule(Object.values(IST)));
  sh.getRange(2, IC['요청'], 999).setDataValidation(rule(Object.values(IREQ)));
  sh.getRange(1, IC['본인 연락처(비공개)'], 1, 2).setBackground('#8E4A72');
  SpreadsheetApp.getUi().alert(`'${SHEET_INST}' 탭을 준비했습니다. 보라색 칸(본인 연락처·이메일)은 홈페이지에 공개되지 않습니다.`);
}
function instSheet() {
  const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName(SHEET_INST);
  if (!sh) { sh = ss.insertSheet(SHEET_INST); sh.getRange(1, 1, 1, INST_HEADERS.length).setValues([INST_HEADERS]); }
  return sh;
}
