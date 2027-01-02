// Голос и автоперевод. Порядок языков: fr, ru, uk, ro
Object.assign(I, {
  speak: ['Écrire avec la voix', 'Писать голосом', 'Писати голосом', 'Scrie cu vocea'],
  v_stop: ['Terminé', 'Готово, стоп', 'Готово, стоп', 'Gata, stop'],
  v_lang: ['Langue de la voix', 'Язык голоса', 'Мова голосу', 'Limba vocii'],
  v_allow: ['Autorisez le micro pour ce site dans le navigateur.', 'Разрешите сайту микрофон в браузере.', 'Дозвольте сайту мікрофон у браузері.', 'Permiteți site-ului microfonul în browser.'],
  no_mic: ['La voix ne marche pas dans ce navigateur. Touchez le micro du clavier de votre téléphone.', 'В этом браузере голос не работает. Нажмите микрофон на клавиатуре телефона.', 'У цьому браузері голос не працює. Натисніть мікрофон на клавіатурі телефона.', 'Vocea nu funcționează în acest browser. Apăsați microfonul de pe tastatura telefonului.'],
  auto_on: ['Désactiver la traduction automatique', 'Отключить автоперевод', 'Вимкнути автопереклад', 'Oprește traducerea automată'],
  auto_off: ['Activer la traduction automatique', 'Включить автоперевод', 'Увімкнути автопереклад', 'Pornește traducerea automată'],
  x_get: ['Télécharger la traduction {p} (une seule fois)', 'Скачать перевод {p} (один раз)', 'Завантажити переклад {p} (один раз)', 'Descarcă traducerea {p} (o singură dată)'],
  x_load: ['Traduction en cours…', 'Перевожу…', 'Перекладаю…', 'Se traduce…'],
  x_pc: ['Téléchargement : {n} %', 'Скачиваю перевод: {n} %', 'Завантажую переклад: {n} %', 'Se descarcă traducerea: {n} %'],
  x_no: ['Ce téléphone ne sait pas encore traduire. Voici le texte d’origine.', 'Этот телефон пока не умеет переводить. Это оригинал.', 'Цей телефон поки не вміє перекладати. Це оригінал.', 'Acest telefon nu știe încă să traducă. Acesta este textul original.']
});
/* ---------- голос: слова сразу появляются в поле, сами не отправляются ---------- */
let REC = null;
const vLang = () => S.vl || S.native || S.lang || 'fr';
const vlB = () => `<label class="vl"><span>${t('v_lang')}</span><select data-vl>${LANGS.map(l => `<option value="${l}" ${l === vLang() ? 'selected' : ''}>${LANG_NAMES[l]}</option>`).join('')}</select></label>`;
const micB = id => { const on = !!REC && REC.id === id; return `<div class="mic"><button class="btn ${on ? 'on' : ''}" data-a="mic" data-v="${id}" aria-pressed="${on}">${ic('mic')}<span>${t(on ? 'v_stop' : 'speak')}</span></button>${vlB()}</div>`; };
function recUi() {
  document.querySelectorAll('[data-a=mic]').forEach(b => { const on = !!REC && REC.id === b.dataset.v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.lastElementChild.textContent = t(on ? 'v_stop' : 'speak'); });
  document.querySelectorAll('.live').forEach(e => e.classList.remove('live')); const f = REC && document.getElementById(REC.id); if (f) f.classList.add('live');
  const b = $('.bigmic'), on = !!REC && REC.id === 'say'; if (b) { b.classList.toggle('on', on); b.lastElementChild.textContent = t(on ? 'h_hear' : 'h_say'); }
}
function stopRec() { const r = REC; if (!r) return; REC = null; try { r.rec.abort(); } catch (e) { /* уже остановлен */ } recUi(); }
// done: что сделать, когда человек договорил. fresh: начать поле заново
function listen(id, done, fresh) {
  if (REC && REC.id === id) { REC.end = 1; try { REC.rec.stop(); } catch (e) { stopRec(); } return; }
  stopRec(); const R = window.SpeechRecognition || window.webkitSpeechRecognition, f0 = document.getElementById(id);
  if (!R) { toast(t('no_mic')); if (f0) f0.focus(); return; }
  const me = { id, end: 0 }; let any = false;
  const run = () => {
    const rec = new R(), f1 = document.getElementById(id), base = fresh && !any ? '' : f1 ? f1.value : ''; let got = false; me.rec = rec; rec.lang = VOICE[vLang()]; rec.interimResults = true;
    rec.onresult = e => {
      if (REC !== me) return; const f = document.getElementById(id); if (!f) return; let s = '';
      for (const r of Array.from(e.results)) { const x = r[0].transcript.trim(); s = s && x.toLowerCase().startsWith(s.toLowerCase()) ? x : `${s} ${x}`.trim(); } // некоторые телефоны повторяют начало
      if (!s) return; got = any = true; f.value = `${base} ${s}`.trim(); if (!f.classList.contains('live')) recUi();
      if (f.tagName === 'TEXTAREA') { f.style.height = 'auto'; f.style.height = Math.min(f.scrollHeight + 4, innerHeight * .4) + 'px'; f.scrollTop = f.scrollHeight; }
      f.dispatchEvent(new Event('input', { bubbles: true }));
    };
    rec.onerror = e => { if (e.error === 'not-allowed') toast(t('v_allow')); else if (!['no-speech', 'aborted'].includes(e.error)) toast(t('no_mic')); if (e.error !== 'no-speech') me.end = 1; };
    rec.onend = () => { if (REC !== me) return; if (got && !me.end && !done) { try { return run(); } catch (e) { /* второй раз не вышло */ } } REC = null; recUi(); if (any && done) done(); };
    rec.start();
  };
  REC = me; try { run(); recUi(); if (f0) f0.scrollIntoView({ block: 'center' }); toast(t('speaking')); } catch (e) { REC = null; recUi(); toast(t('no_mic')); }
}
addEventListener('hashchange', stopRec);
document.addEventListener('change', e => { if ('vl' in e.target.dataset) { S.vl = e.target.value; save(); stopRec(); document.querySelectorAll('[data-vl]').forEach(x => { x.value = S.vl; }); } });

/* ---------- автоперевод: переводит сам Chrome на телефоне, текст никуда не уходит ---------- */
// Другой переводчик (сервер) ставится сюда: engine с функциями state и make
const engine = {
  state: (a, b) => 'Translator' in window ? Translator.availability({ sourceLanguage: a, targetLanguage: b }) : 'unavailable',
  make: (a, b, step) => Translator.create({ sourceLanguage: a, targetLanguage: b, monitor: m => m.addEventListener('downloadprogress', e => step(Math.round(e.loaded * 100))) })
};
const PAIR = {}, DONE = new Map();
// Язык самого сообщения, а не профиля
function textLang(s, hint) {
  if (!/\p{L}/u.test(s)) return ''; if (/[а-яёіїєґ]/i.test(s)) return /[іїєґ]/i.test(s) ? 'uk' : /[ыэъё]/i.test(s) ? 'ru' : ['ru', 'uk'].includes(hint) ? hint : 'ru';
  const n = r => (s.toLowerCase().match(r) || []).length, ro = n(/[ășțşţ]/g) * 2 + n(/(?<!\p{L})(și|si|să|sa|nu|este|pentru|vreau|bună|buna|vă|va|cu|sunt|mulțumesc|unde|cât|când|ziua|mâine|azi)(?!\p{L})/gu), fr = n(/[éèêàçœù]/g) + n(/(?<!\p{L})(le|la|les|je|j|vous|est|pas|pour|bonjour|merci|un|une|des|et|dans|avec|chez|mon|ma|quand|demain)(?!\p{L})/gu);
  return ro > fr ? 'ro' : fr > ro ? 'fr' : ['fr', 'ro'].includes(hint) ? hint : 'fr';
}
let againT; const again = () => { clearTimeout(againT); againT = setTimeout(() => { if (/^#\/(chat|msgs|job|pro|person|req)/.test(location.hash)) soft(); }, 60); };
const digits = s => s.replace(/\D/g, '').split('').sort().join(''); // цены, даты и телефоны должны остаться теми же
function pairOf(a, b) {
  const k = a + '>' + b; if (PAIR[k]) return PAIR[k]; const p = PAIR[k] = { a, b, st: 'check', tr: null, pc: 0, wait: new Set() };
  (async () => { try { const s = await engine.state(a, b); if (s === 'available') return makePair(p); p.st = s === 'unavailable' ? 'no' : 'need'; } catch (e) { p.st = 'no'; } again(); })(); return p;
}
async function makePair(p) {
  const was = p.st; p.st = 'load';
  try { p.tr = await engine.make(p.a, p.b, n => { p.pc = n; const e = $('#xpc'); if (e) e.textContent = t('x_pc', { n }); }); p.st = 'ok'; for (const s of [...p.wait]) await one(p, s); }
  catch (e) { console.warn('перевод:', e); p.st = was === 'check' && e && e.name === 'NotAllowedError' ? 'need' : 'no'; } again();
}
async function one(p, s) { const k = `${p.a}>${p.b}|${s}`; p.wait.delete(s); if (DONE.has(k)) return; DONE.set(k, null); try { const x = (await p.tr.translate(s)).trim(); DONE.set(k, x && digits(x) === digits(s) ? x : ''); } catch (e) { DONE.set(k, ''); } again(); }
// Возвращает { text } или { st }: load (ещё переводит), need (надо скачать), no (не умеет)
function autoTr(s, a, b) {
  const k = `${a}>${b}|${s}`, x = DONE.get(k); if (x) return { text: x }; if (x === '') return { st: 'no' }; if (x === null) return { st: 'load' };
  const p = pairOf(a, b); if (p.st === 'ok') { one(p, s); return { st: 'load' }; } p.wait.add(s); return { st: p.st === 'check' ? 'load' : p.st };
}
const chatNeed = c => { const l = new Set(c.msgs.filter(m => !m.my && m.text && !m.k).map(m => textLang(m.text, m.lang))); return needB(l); };
const needB = l => Object.entries(PAIR).filter(([, p]) => (!l || l.has(p.a)) && p.b === S.native && p.wait.size && (p.st === 'need' || p.st === 'load' && p.pc)).map(([k, p]) => p.st === 'need' ? `<button class="btn main" data-a="xget" data-v="${k}">${ic('lang')}${t('x_get', { p: `${LANG_NAMES[p.a]} → ${LANG_NAMES[p.b]}` })}</button>` : `<p class="hint" id="xpc" role="status">${t('x_pc', { n: p.pc })}</p>`).join('');
