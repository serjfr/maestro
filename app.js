'use strict';
// Maestro, тестовая версия. Без сервера данные лежат только в браузере (localStorage). С сервером работает cloud.js.
const KEY = 'maestro-test';
const ICON = {
  pen: '<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',
  tap: '<path d="M4 10h9a5 5 0 0 1 5 5v1h-4v-1a1 1 0 0 0-1-1H4zM9 10V6M6 5h6M16 19v2"/>',
  light: '<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-.8.8-1 1.500-1 2H9c0-.5-.2-1.200-1-2z"/>',
  shelf: '<path d="M3 9h18M3 18h18M6 9V4h3v5M11 9V5h3v4M15 18v-5h4v5M5 9v3M19 9v1M5 18v3M19 18v3"/>',
  paint: '<path d="M4 4h13v5H4zM17 6h3v5h-8v3M10 14h4v7h-4z"/>',
  clean: '<path d="M14 3l-4 9M6 12h9l2 9H4zM8 21v-4M12 21v-4"/>',
  garden: '<path d="M12 21v-9M12 12c0-4 3-7 8-7 0 5-3 7-8 7zM12 15c0-3-2-5-7-5 0 4 3 5 7 5zM5 21h14"/>',
  other: '<path d="M14.500 6.500a4 4 0 0 1 5-4l-2.500 2.500 2 2L21.500 4.500a4 4 0 0 1-5 5L8 18a2.100 2.100 0 0 1-3-3z"/>',
  bath: '<path d="M3 12h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM6 12V6a2 2 0 0 1 4 0M7 19v2M17 19v2"/>',
  bed: '<path d="M3 19v-12M3 15h18v4M21 15v-2a3 3 0 0 0-3-3H9v5M6 12h.01"/>',
  sofa: '<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v6H3zM6 18v2M18 18v2"/>',
  aim: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',
  home: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
  list: '<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"/>',
  chat: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
  me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.500-6 8-6s8 2 8 6"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  ear: '<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',
  cam: '<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
  pin: '<path d="M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>',
  send: '<path d="M4 12l17-8-6 17-3-7z"/>', ok: '<path d="M4 12l5 6L20 6"/>',
  star: '<path d="M12 3l2.700 5.800 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.800z"/>',
  lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  gas: '<path d="M12 3l10 18H2zM12 10v5M12 18h.01"/>',
  phone: '<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  urgent: '<path d="M7 18v-6a5 5 0 0 1 10 0v6M4 18h16v3H4zM12 2v2M3 6l2 1.500M21 6l-2 1.500"/>',
  heat: '<path d="M5 8v11M9 8v11M13 8v11M17 8v11M3 10h18M3 17h18M8 2c-1 1 1 2 0 3M14 2c-1 1 1 2 0 3"/>',
  small: '<path d="M4 4h10v5H4zM14 6c3 0 5 1 6 4M8 9v12h3V9"/>',
  lock: '<path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2"/>',
  weld: '<path d="M3 20h18M14 3l-8 8 3 3 8-8M9 14l-2 3M16 12l1 2M19 11l2 1M15 16v1"/>',
  tiles: '<path d="M4 4h16v16H4zM4 12h16M12 4v16"/>',
  appl: '<path d="M4 3h16v18H4zM4 7h16M7 5h.01"/><circle cx="12" cy="14" r="4"/>',
  auto: '<path d="M3 17v-5l3-6h12l3 6v5zM3 12h18M6 17v3M18 17v3M7 14.500h.01M17 14.500h.01"/>',
  move: '<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  pc: '<path d="M4 4h16v11H4zM2 20h20M9 15v5M15 15v5"/>',
  pets: '<circle cx="6" cy="10" r="1.700"/><circle cx="10" cy="6" r="1.700"/><circle cx="14" cy="6" r="1.700"/><circle cx="18" cy="10" r="1.700"/><path d="M12 11c-3 0-5 4-5 6a2.500 2.500 0 0 0 3 2.500h4A2.500 2.500 0 0 0 17 17c0-2-2-6-5-6z"/>',
  massage: '<circle cx="5" cy="13" r="2"/><path d="M8 14h13M3 18h18M9 13c2-3 5-3 7-1M12 4v4M12 8l-2 2M12 8l3 2"/>',
  all: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  pic: '<path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5"/><circle cx="16" cy="9" r="1.500"/>',
  well: '<path d="M12 21C7 17 3 13.500 3 9a4.500 4.500 0 0 1 9-1.500A4.500 4.500 0 0 1 21 9c0 4.500-4 8-9 12z"/><path d="M6 12h3l1.500-3 2.500 6 1.500-3H18"/>',
  beauty: '<path d="M9 21h6v-7H9zM10 14V9l4-5v10"/><path d="M4 5v4M2 7h4M19 15v4M17 17h4"/>',
  rent: '<path d="M4 9a8 8 0 0 1 14-3l2 2M20 3v5h-5M20 15a8 8 0 0 1-14 3l-2-2M4 21v-5h5"/><path d="M9.500 12h5M12 9.500v5"/>',
  sale: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.500" cy="8.500" r="1.500"/><path d="M11 15l4-4"/>',
  helper: '<circle cx="9" cy="7" r="4"/><path d="M2 21c0-5 3-8 7-8s7 3 7 8M19 8v6M16 11h6"/>',
  tool: '<path d="M14 6a5 5 0 0 1 6.500-3L17 6.500 18 9l2.500.500L22 7a5 5 0 0 1-7 5l-8 9-4-4 9-8a5 5 0 0 1 2-3z"/>',
  digger: '<path d="M3 17h11v3H3zM4 17v-6h6v6M10 12l5-7 5 5M20 10l1 5-5 1z"/>',
  party: '<path d="M4 21l5-13 7 7zM13 4c2 0 2 3 4 3M16 11c2-1 3 1 5 0M19 3v.010M21 6v.010M12 8c1-2 0-4 2-6"/>',
  dumb: '<path d="M7 12h10M7 7v10M4 9v6M17 7v10M20 9v6M2 11v2M22 11v2"/>',
  yoga: '<circle cx="12" cy="5" r="2.200"/><path d="M12 8v6M12 10l-7 5M12 10l7 5M12 14l-7 5h14z"/>',
  apple: '<path d="M12 8c-2-2-8-1-8 5 0 5 3 8 5 8 1.500 0 2-.700 3-.700s1.500.700 3 .700c2 0 5-3 5-8 0-6-6-7-8-5zM12 8c0-3 1-5 4-5"/>',
  foot: '<path d="M8 10c-1 4 2 5 2 8a3 3 0 0 0 6 0c0-4 2-5 1-9-1-3-8-4-9 1z"/><circle cx="7" cy="6" r="1"/><circle cx="10" cy="4" r="1"/><circle cx="13.500" cy="3.500" r="1"/><circle cx="17" cy="4.500" r="1"/>',
  leaf: '<path d="M5 19C4 10 10 4 20 4c0 10-6 16-15 15zM5 19l8-8"/>',
  hair: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.500 7.800L21 17M8.500 16.200L21 7"/>',
  nails: '<path d="M7 11h10v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2zM10 11V3h4v8M7 15h10"/>',
  lips: '<path d="M3 12c3-4 6-6 7.500-6L12 7l1.500-1C15 6 18 8 21 12c-3 4-6 6-9 6s-6-2-9-6zM3 12c4 1 14 1 18 0"/>',
  eye: '<path d="M2 14c5-7 15-7 20 0-5 6-15 6-20 0zM4 9L2.500 7M9 6.500L8.500 4M15 6.500l.500-2.500M20 9l1.500-2"/><circle cx="12" cy="13.500" r="2.800"/>',
  razor: '<path d="M6 3h12v5H6zM6 5.500h12M12 8v13M10.500 12h3"/>',
  pot: '<path d="M4 9h16M5 9v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V9M2 12h3M19 12h3M12 9V6M10 6h4"/>',
  wc: '<path d="M6 3h5v7H6zM6 10h13a6 6 0 0 1-6 6h-3a4 4 0 0 1-4-4zM9 16v5h7v-5"/>',
  shower: '<path d="M4 21V6a3 3 0 0 1 6 0v2M6 8h9v3H6zM7 14v2M11 14v2M15 14v2M9 18v2M13 18v2"/>',
  garage: '<path d="M3 21V9l9-6 9 6v12M7 21v-9h10v9M7 15h10M7 18h10"/>',
  wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>',
  bag: '<path d="M5 8h14l1 13H4zM9 8V6a3 3 0 0 1 6 0v2"/>', half: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 8h7M12 12h9M12 16h7"/>',
  cal: '<path d="M4 5h16v16H4zM4 10h16M8 3v4M16 3v4"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
  ask: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 17h.01"/>',
  net: '<path d="M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.500 16.500a5 5 0 0 1 7 0M12 20h.01"/>',
  minus: '<path d="M5 12h14"/>', plus: '<path d="M5 12h14M12 5v14"/>', x: '<path d="M5 5l14 14M19 5L5 19"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
// Вымышленные люди, на сайте всегда с пометкой «Пример»
const PEOPLE = {
  p1: { name: 'Andrei', native: 'ro', fluent: ['fr'], lat: 43.433, lon: 6.737, city: 'Fréjus', dep: '83' },
  p2: { name: 'Oleh', native: 'uk', fluent: ['ru'], lat: 43.704, lon: 7.262, city: 'Nice', dep: '06' },
  p3: { name: 'Julien', native: 'fr', fluent: [], lat: 45.758, lon: 4.835, city: 'Lyon', dep: '69' },
  k1: { name: 'Claire', native: 'fr', cat: 'tap', pb: 'tap_leak', lat: 43.309, lon: 6.638, city: 'Sainte-Maxime', dep: '83' },
  k2: { name: 'Taras', native: 'uk', cat: 'light', pb: 'socket_fix', lat: 48.857, lon: 2.352, city: 'Paris', dep: '75' },
  k3: { name: 'Irina', native: 'ru', cat: 'shelf', pb: 'shelves', lat: 43.425, lon: 6.768, city: 'Saint-Raphaël', dep: '83' },
  k4: { name: 'Maria', native: 'ro', cat: 'paint', pb: 'p_walls', lat: 43.296, lon: 5.37, city: 'Marseille', dep: '13' },
  k5: { name: 'Hugo', native: 'fr', cat: 'clean', pb: 'clean_after', lat: 48.39, lon: -4.486, city: 'Brest', dep: '29' },
  k6: { name: 'Louise', native: 'fr', cat: 'garden', pb: 'grass', lat: 43.54, lon: 6.47, city: 'Draguignan', dep: '83' },
  k7: { name: 'Ion', native: 'ro', cat: 'lock', pb: 'lock_change', lat: 43.433, lon: 6.737, city: 'Fréjus', dep: '83' },
  k8: { name: 'Serge', native: 'fr', cat: 'weld', pb: 'gate', lat: 43.27, lon: 6.58, city: 'Cogolin', dep: '83' },
  k9: { name: 'Olena', native: 'uk', cat: 'tiles', pb: 'tile_new', lat: 43.704, lon: 7.262, city: 'Nice', dep: '06' },
  k10: { name: 'Nadia', native: 'ru', cat: 'appl', pb: 'washer', lat: 43.552, lon: 7.017, city: 'Cannes', dep: '06' },
  k11: { name: 'Paul', native: 'fr', cat: 'auto', pb: 'car_start', lat: 43.124, lon: 5.928, city: 'Toulon', dep: '83' },
  k12: { name: 'Elena', native: 'ro', cat: 'move', pb: 'carry', lat: 45.758, lon: 4.835, city: 'Lyon', dep: '69' },
  k13: { name: 'Jeanne', native: 'fr', cat: 'pc', pb: 'pc_slow', lat: 43.58, lon: 7.12, city: 'Antibes', dep: '06' },
  k14: { name: 'Viktor', native: 'ru', cat: 'pets', pb: 'walk', lat: 43.604, lon: 1.444, city: 'Toulouse', dep: '31' },
  k15: { name: 'Alice', native: 'fr', cat: 'well', pb: 'back', lat: 43.272, lon: 6.64, city: 'Saint-Tropez', dep: '83' },
  k16: { name: 'Roman', native: 'uk', cat: 'other', lat: 47.218, lon: -1.554, city: 'Nantes', dep: '44' },
  k17: { name: 'Lucie', native: 'fr', cat: 'urgent', pb: 'wall_leak', lat: 43.308, lon: 6.64, city: 'Sainte-Maxime', dep: '83' },
  k18: { name: 'Anna', native: 'ru', cat: 'heat', pb: 'rad_cold', lat: 45.188, lon: 5.724, city: 'Grenoble', dep: '38' },
  k19: { name: 'Mihai', native: 'ro', cat: 'small', pb: 'picture', lat: 43.39, lon: 6.72, city: 'Roquebrune-sur-Argens', dep: '83' },
  k21: { name: 'Sorin', native: 'ro', cat: 'rent', pb: 'helper', lat: 43.43, lon: 6.74, city: 'Fréjus', dep: '83' },
  k22: { name: 'Camille', native: 'fr', cat: 'sale', pb: 's_sell', lat: 43.31, lon: 6.64, city: 'Sainte-Maxime', dep: '83' },
  k20: { name: 'Olena', native: 'uk', cat: 'beauty', pb: 'nails', lat: 43.552, lon: 7.017, city: 'Cannes', dep: '06' }
};

const fresh = () => ({ v: 2, lang: '', look: '2', native: '', fluent: [], learning: [], reqs: [], chats: {}, draft: null, cart: [], cartAddr: null, pro: { addr: null, all: true, km: 30, cats: [] }, prof: { name: '', addr: null, photo: '', bg: null, kind: '', last: '', tel: '' } });
let S = fresh();
try {
  const old = JSON.parse((localStorage.getItem(KEY) || '{}').replace(/"massage"/g, '"well"')); // раздел «Массаж» стал «Здоровье и спорт»
  // Владелец выбрал голосовую главную (01.01.2027): в старых данных вид меняется один раз
  if (old.v !== 2) Object.assign(old, { v: 2, look: '2', draft: null });
  S = Object.assign(fresh(), old);
} catch (e) { /* хранилище закрыто: работаем без него */ }
if (!S.lang) { const l = new URLSearchParams(location.search).get('l'); if (LANGS.includes(l)) S.lang = S.native = l; }
const BORN = S.lang; // язык, с которым страница открылась
document.documentElement.lang = BORN;

function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch (e) { toast(t('storage_err')); return false; } }

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function t(k, v, lang) { let s = I[k][LANGS.indexOf(lang || S.lang || 'fr')]; for (const n in v || {}) s = s.replace(`{${n}}`, v[n]); return s.replace(/ ([?!:;€])/g, '\u00a0$1'); }
let toastT;
function toast(s) { const e = $('#toast'); e.textContent = s; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 4500); }
function dist(a, b) {
  if (!a || !b || a.lat == null || b.lat == null) return null;
  const r = Math.PI / 180, h = Math.sin((b.lat - a.lat) * r / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin((b.lon - a.lon) * r / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.sqrt(h)));
}
// Запах газа: слова «газон» и «gazon» сюда не попадают
const GAS = /(запах|пахн\S*|воня\S*|утечк\S*|витік|витоку)\s+(\S+\s+)?газ(а|ом|у)?(?![а-яёіїєґ])|(odeur|sent|fuite|miros|miroase|scurgere)\s+(\S+\s+){0,2}gaz(?![a-zà-ÿ])/i;
const guess = s => (GUESS.find(g => g[1].test(s)) || ['other'])[0];
// В профиле только город, точный адрес человек пишет в заявке
const lastAddr = () => (S.prof.addr && !S.prof.addr.town ? S.prof.addr : null) || (S.reqs[0] && S.reqs[0].addr) || null;
const newDraft = (cat, ans, text, pb) => ({ cat, pb: pb || '', ans: { ...(pb ? NAMES[pb][1] : {}), ...ans }, text: text || '', photos: [], addr: lastAddr(), when: '', date: '', step: 0, ...(S.to ? { to: S.to.id, toName: S.to.name } : {}) });
// Заявка своими словами: вместо «Другое» показываем начало слов
const named = x => !x.pb && x.cat === 'other' && x.text ? esc(x.text.length > 50 ? x.text.slice(0, 50) + '…' : x.text) : title(x);
const brandTop = () => cityTop(S.prof, `<span>Maestro</span><a class="btn auto" style="margin:0;font-size:16px" href="#/lang">${ic('lang')}${LANG_NAMES[S.lang]}</a>`);
const title = x => t(x.pb && NAMES[x.pb] ? 'n_' + x.pb : 'c_' + x.cat);
const picOf = x => x.pb && nameIc[x.pb] || x.cat;
const whenTxt = r => r.when === 'date' ? (r.date ? new Date(r.date + 'T12:00').toLocaleDateString(VOICE[S.lang], { day: 'numeric', month: 'long' }) : '') : r.when ? t(r.when) : '';
const gasIn = d => d.ans.job === 'gas' && d.cat === 'urgent' || GAS.test([d.text, ...Object.values(d.ans)].join(' . '));
const go = h => { if (location.hash === h) render(); else location.hash = h; };

/* ---------- куски страниц ---------- */
const hear = k => `<button class="hear" data-a="hear" data-v="${esc(k)}">${ic('ear')}${t('listen')}</button>`;
const backB = (h = '#/home') => `<a class="btn auto" style="display:inline-flex" href="${h}">${ic('back')}${t('back')}</a>`;
// Настоящие люди приходят с сервера, остальные помечены словом «Пример»
const exTag = u => u && u.real ? '' : `<span class="tag ex">${t('example')}</span>`;
const head = (k, h) => `${h === false ? '' : backB(h)}<div class="qh"><h1>${t(k)}</h1>${hear(t(k))}</div>`;
const allB = () => `<a class="btn" href="#/all">${ic('all')}${t('all_jobs')}</a>`;
const catTile = (c, extra = '') => `<button class="tile" data-a="cat" data-v="${c}" ${extra}>${ic(c)}<span>${t('c_' + c)}</span></button>`;

function qHtml(q, d) {
  const v = d.ans[q.id];
  let b;
  if (q.txt) b = `<div class="field"><input type="text" maxlength="120" data-ans="${q.id}" aria-label="${t(q.t)}" placeholder="${t(q.txt)}" value="${esc(v)}"></div>`;
  else if (q.num) {
    const n = typeof v === 'number' ? v : 1;
    b = `<div class="num"><button class="btn" data-a="num" data-q="${q.id}" data-v="-1">${ic('minus')}${t('minus')}</button><output>${v === 'dk' ? '?' : n}</output><button class="btn" data-a="num" data-q="${q.id}" data-v="1">${ic('plus')}${t('plus')}</button></div>
      <div class="opts"><button class="opt" data-a="ans" data-q="${q.id}" data-v="dk" aria-pressed="${v === 'dk'}">${t('dk')}</button></div>`;
    if (q.draw && q.draw(d.ans) && v !== 'dk') {
      let s = ''; for (let i = 0; i < n; i++) s += `<rect x="20" y="${18 + i * 26}" width="160" height="7" rx="2" fill="#9A5B2E"/><path d="M40 ${25 + i * 26}v7M160 ${25 + i * 26}v7" stroke="#5B3417" stroke-width="3"/>`;
      b += `<svg class="shelves" viewBox="0 0 200 ${24 + n * 26}" aria-hidden="true"><rect width="200" height="100%" rx="8" fill="var(--tile)"/>${s}</svg>`;
    }
  } else b = `<div class="opts">${q.o.map(([x, k, i]) => `<button class="opt ${i ? 'pic' : ''}" data-a="ans" data-q="${q.id}" data-v="${x}" aria-pressed="${v === x}">${i ? ic(i) : ''}<span>${t(k)}</span></button>`).join('')}</div>`;
  const tip = q.tip && q.tip(d.ans);
  return `<section class="q"><div class="qh"><h2>${t(q.t)}</h2>${hear(t(q.t))}</div>${b}${tip ? `<div class="${tip[0]}" role="alert">${t(tip[1])}</div>` : ''}</section>`;
}
const detailsHtml = d => `<section class="q"><div class="qh"><h2>${t('ph_h')}</h2>${hear(t('ph_h'))}</div><p class="mut">${t('photos')}</p><div class="photos">${d.photos.map((p, i) => `<figure><img src="${p}" alt="${t('photos')} ${i + 1}"><button data-a="delphoto" data-v="${i}">${t('del_photo')}</button></figure>`).join('')}</div>
  ${d.photos.length < 5 ? `<button class="btn" data-a="photo">${ic('cam')}${t('add_photo')}</button>` : ''}
  <h2>${t('details')}</h2><div class="field"><textarea id="text" data-f="text" aria-label="${t('details')}" placeholder="${t('details_ph')}">${esc(d.text)}</textarea></div>${micB('text')}</section>`;
// Сначала мастера и услуги, ниже отдельной группой аренда и торговля
const tilesB = () => `<div class="tiles">${ORDER.filter(c => !EXTRA.includes(c)).map(c => catTile(c)).join('')}</div><h2 class="or">${t('extra_h')}</h2><div class="tiles">${EXTRA.map(c => catTile(c)).join('')}</div>`;
// Шаги уточнений: вопросы, когда, фото и слова
const stepsOf = d => [...questions(d).map(q => ({ q, h: () => qHtml(q, d) })), ...(d.cat === 'sale' ? [] : [{ h: () => whenHtml(d) }]), { h: () => detailsHtml(d) }];
const svc = k => { const on = S.cart.includes(k); return `<button class="svc" data-a="add" data-v="${k}" aria-pressed="${on}">${ic(nameIc[k] || NAMES[k][0])}<span>${t('n_' + k)}</span><b>${ic(on ? 'ok' : 'plus')}${t(on ? 'added' : 'add')}</b></button>`; };
const gasB = () => `<button class="btn" data-a="gas">${ic('gas')}${t('gas_btn')}</button>`;
const addrBox = (a, kind, label, town) => `<div class="field"><input type="text" id="addr" data-kind="${kind}" ${town ? 'data-town="1"' : ''} autocomplete="off" aria-label="${label}" placeholder="${t(town ? 'tw_ph' : 'addr_ph')}" value="${esc(a ? a.label : '')}"></div>
  <div id="sugg"></div>${a ? `<div class="picked">${ic('ok')}<span>${esc(a.label)}</span></div>${town ? townPic(a) : ''}` : ''}
  <button class="btn" style="margin-top:12px" data-a="geo" data-v="${kind}" ${town ? 'data-town="1"' : ''}>${ic('aim')}${t(town ? 'tw_geo' : 'addr_where')}</button>`;
const townBox = (a, kind, label) => addrBox(a, kind, label, 1);
const whereHtml = d => `<section class="q"><div class="qh"><h2>${t('addr_h')}</h2>${hear(t('addr_h'))}</div>${addrBox(d.addr, 'draft', t('addr_h'))}
  <p class="mut">${t('addr_note')}</p><div class="warn" id="adderr" role="alert"></div></section>`;
const whenHtml = d => `<section class="q"><div class="qh"><h2>${t('when')}</h2>${hear(t('when'))}</div><div class="opts">${[['today', 'urgent'], ['week', 'clock'], ['month', 'cal'], ['date', 'pin']].map(([w, i]) => `<button class="opt pic" data-a="when" data-v="${w}" aria-pressed="${d.when === w}">${ic(w === 'date' ? 'cal' : i)}<span>${t(w)}</span></button>`).join('')}</div>
  ${d.when === 'date' ? `<div class="field"><label>${t('date_l')}<input type="date" data-f="date" min="${new Date().toISOString().slice(0, 10)}" value="${esc(d.date)}"></label></div>` : ''}</section>`;

const tk = (k, lang) => [].concat(k).map(x => t(x, null, lang)).join(' ');

/* ---------- автоперевод, правило из раздела 7 инструкции ---------- */
function view(m, chat) {
  const auto = !chat || chat.auto, known = [S.native, ...S.fluent];
  if (m.k) return m.my || !auto || known.includes(m.lang) ? { text: tk(m.k, m.lang) } : { text: tk(m.k, S.native), from: m.lang, orig: tk(m.k, m.lang), learn: S.learning.includes(m.lang) };
  const from = m.my || !auto || !m.text ? '' : textLang(m.text, m.lang); if (!from || known.includes(from) || !S.native) return { text: m.text };
  const x = autoTr(m.text, from, S.native); return x.text ? { text: x.text, from, orig: m.text, learn: S.learning.includes(from) } : { text: m.text, st: x.st };
}
function msgHtml(v, id) {
  if (!v.from) return `<div>${esc(v.text)}</div>${v.st === 'load' ? `<small class="xst">${t('x_load')}</small>` : v.st === 'no' ? `<small class="xst">${t('x_no')}</small>` : ''}`;
  return `<div>${esc(v.text)}</div><button data-a="orig" data-v="${id}" aria-expanded="${v.learn}">${t('tr_' + v.from)}</button><div class="orig" id="o${id}" lang="${v.from}" ${v.learn ? '' : 'hidden'}>${esc(v.orig)}</div>`;
}
const hello = c => ['a_hi', 'ask_' + c];
function openChat(pid, rid) {
  const id = pid + (rid ? '-' + rid : '');
  if (!S.chats[id]) S.chats[id] = { pid, rid: rid || '', auto: true, msgs: pid[0] === 'p' ? [{ k: hello((S.reqs.find(r => r.id === rid) || { cat: 'other' }).cat), lang: PEOPLE[pid].native }] : [{ k: 'd_' + PEOPLE[pid].cat, lang: PEOPLE[pid].native }, { my: 1, k: 'm_hello', lang: S.lang }] };
  save(); return id;
}

let leave = () => `<button class="btn" data-a="wipe">${ic('x')}${t('wipe')}</button>`;
let needAddr = false, catWhere = '', pfOpen = '', pfKind = '', jobsOpen = false, ctype = 'bad';

/* ---------- то, что с сервером работает иначе (замены в cloud.js) ---------- */
let publish = async list => { const was = S.reqs; S.reqs = [...list, ...was]; if (save()) { S.to = null; save(); return true; } S.reqs = was; return false; };
let setReq = async (r, act, who, rev) => { if (act === 'choose') { r.pro = who; r.status = 'chosen'; } else if (act === 'review') { r.review = rev; r.status = 'closed'; } else r.status = act; save(); return true; };
let answers = r => ['p1', 'p2', 'p3'].map(p => ({ p, d: dist(r.addr, PEOPLE[p]), k: hello(r.cat) })).sort((a, b) => a.d - b.d);
let orders = () => Object.keys(PEOPLE).filter(k => PEOPLE[k].cat).map(k => ({ ...PEOPLE[k], id: k, k: 'd_' + PEOPLE[k].cat }));
let amClient = c => c.pid[0] === 'p';
const ansHtml = r => questions(r).filter(q => r.ans[q.id] != null && r.ans[q.id] !== '').map(q => { const v = r.ans[q.id], o = (q.o || []).find(x => x[0] === v); return `<p><b>${t(q.t)}</b> ${o ? t(o[1]) : v === 'dk' ? t('dk') : esc(v)}</p>`; }).join('');
const langsOf = u => [u.native, ...(u.fluent || [])].filter(l => LANG_NAMES[l]).map(l => LANG_NAMES[l]).join(', ');

/* ---------- страницы ---------- */
// Один аккаунт на всё: человек просит помощь или ищет работу. Выбор помним (S.pro.on), поменять можно в любой момент.
const sides = v => `<div class="opts sides"><button class="opt" data-a="side" data-v="help" aria-pressed="${v === 'help'}">${t('i_need')}</button><button class="opt" data-a="side" data-v="pro" aria-pressed="${v === 'pro'}">${t('i_am_pro')}</button></div>`;
const KINDS = { part: 'me', auto: 'other', firm: 'home' }; // частное лицо, самозанятый, фирма
const P = {
  lang: () => `${hero(S.prof.addr)}<h1 class="logo">Maestro</h1>${LANGS.map(l => `<button class="btn" lang="${l}" style="min-height:72px;font-size:22px" data-a="lang" data-v="${l}">${LANG_NAMES[l]}</button>`).join('')}`,
  home() {
    const top = `${brandTop()}${sides('help')}${toBar()}`;
    const pro = `<div class="links"><a href="#/how">${t('how')}</a><a href="#/contact">${t('contact')}</a><a href="#/data">${t('data_h')}</a><a href="#/terms">${t('tr_h')}</a><a href="#/legal">${t('legal')}</a></div>`;
    const h = `<div class="qh"><h1>${t('h1_' + S.look)}</h1>${hear(t('h1_' + S.look))}</div><p class="mut">${t('sub_home')}</p>`;
    const say = `<a class="btn main" href="#/say">${ic('mic')}${t('say_voice')}</a>`;
    if (S.look === '2') return `${top}${h}<button class="bigmic" data-a="saygo">${ic('mic')}<span>${t('h_say')}</span></button>${vlB()}
      <label class="or" for="say">${t('h_type')}</label><textarea id="say" class="short" rows="2" placeholder="${t('say_ph')}"></textarea><button class="btn main" style="margin-top:12px" data-a="saynext">${t('next')}${ic('next')}</button>
      <h2 class="or">${t('h_pick')}</h2>${tilesB()}${pro}`;
    if (S.look === '3') return `${top}${h}<div class="house"><div class="roof"></div><div class="rooms">${['bath', 'bed', 'kit', 'liv'].map(r => `<button class="room" data-a="room" data-v="${r}">${ic(ROOMS[r].ic)}<span>${t('r_' + r)}</span></button>`).join('')}</div><button class="room yard" data-a="room" data-v="yard">${ic('garden')}<span>${t('r_yard')}</span></button></div>${allB()}${say}${pro}`;
    return `${top}${h}<input type="text" id="find" autocomplete="off" aria-label="${t('find_ph')}" placeholder="${t('find_ph')}">${micB('find')}<p id="nofind" role="status" style="margin:0"></p>${tilesB()}${say}${pro}`;
  },
  all: () => `${head('all_jobs')}<input type="text" id="find" autocomplete="off" aria-label="${t('find_ph')}" placeholder="${t('find_ph')}">${micB('find')}<p id="nofind" role="status"></p>${tilesB()}`,
  room(r) { if (!ROOMS[r]) return P.home(); return `${backB()}<div class="qh"><h1>${t('r_' + r)}</h1></div><p>${t('q_what')}</p><div class="tiles">${ROOMS[r].c.map(c => catTile(c, `data-room="${r}"`)).join('')}</div>`; },
  say: () => `${head('say_h')}<div class="field"><textarea id="say" aria-label="${t('say_h')}" placeholder="${t('say_ph')}"></textarea></div>${micB('say')}<button class="btn main" data-a="saynext">${t('next')}${ic('next')}</button>`,
  // Сайт показывает, как понял человека: его слова и правильное название
  under() {
    const d = S.draft; if (!d) return P.home();
    const own = !d.opts && !d.pb && d.cat === 'other', edit = d.edit || own && !d.text;
    const said = edit ? `<div class="card"><label for="said" class="mut">${t('u_said')}</label><textarea id="said" data-f="text" placeholder="${t('say_ph')}">${esc(d.text)}</textarea><div class="row said"><button class="btn" data-a="resay">${ic('mic')}${t('u_resay')}</button><button class="btn main" data-a="saidok">${ic('ok')}${t('u_ready')}</button></div></div>`
      : d.text ? `<div class="card"><p class="mut">${t('u_said')}</p><p class="big">«${esc(d.text)}»</p><div class="row said"><button class="btn" data-a="fixsaid">${ic('pen')}${t('u_fix')}</button><button class="btn" data-a="resay">${ic('mic')}${t('u_resay')}</button></div></div>` : '';
    if (d.opts) return `${backB()}<div class="qh"><h1>${t('u_which')}</h1>${hear([t('u_which'), ...d.opts.map(k => t('n_' + k))].join('. '))}</div>${said}
      <div class="guess">${d.opts.map(k => `<button class="svc" data-a="pick" data-v="${k}">${ic(nameIc[k] || NAMES[k][0])}<span>${t('n_' + k)}</span>${ic('next')}</button>`).join('')}</div>
      <button class="btn main" data-a="own">${ic('send')}${t('u_own')}</button><p class="mut" style="text-align:center">${t('u_own_p')}</p><button class="btn" data-a="repick">${ic('all')}${t('u_cat')}</button>${gasB()}`;
    if (own) return `${backB()}<div class="qh"><h1>${t('u_own_h')}</h1>${hear(t('u_own_h') + '. ' + d.text)}</div>${said}<p class="mut">${t('u_own_p')}</p>${whereHtml(d)}
      <button class="btn main" data-a="submit">${ic('send')}${t('u_now')}</button><button class="btn" data-a="more">${ic('plus')}${t('u_more')}</button><button class="btn" data-a="repick">${ic('all')}${t('u_cat')}</button>${gasB()}`;
    return `${backB()}<div class="qh"><h1>${t('u_h')}</h1>${hear(t('u_h') + '. ' + title(d))}</div>${said}
      <div class="card named"><p class="mut">${t('u_name')}</p><div class="nm">${ic(picOf(d))}<div><h2>${title(d)}</h2>${d.pb ? `<span class="mut">${t('c_' + d.cat)}</span>` : ''}</div></div><button class="btn" style="margin-top:12px" data-a="notit">${ic('x')}${t('u_not')}</button></div>
      ${d.text ? `<p class="mut">${t(EXTRA.includes(d.cat) ? 'u_both2' : 'u_both')}</p>` : ''}${whereHtml(d)}
      <button class="btn main" data-a="submit">${ic('send')}${t('u_now')}</button><button class="btn" data-a="more">${ic('plus')}${t('u_more')}</button><p class="mut" style="text-align:center">${t('u_more_p')}</p>${gasB()}`;
  },
  cat(c) {
    if (!CATS[c] || c === 'other') return P.say();
    return `${backB()}<div class="qh"><h1>${t('c_' + c)}</h1>${hear([t('c_' + c), t('cat_h')].join('. '))}</div><p>${t('cat_h')}</p>${['urgent', 'tap', 'heat', 'appl'].includes(c) ? gasB() : ''}
      <div class="guess">${namesOf(c).map(svc).join('')}</div><a class="btn" href="#/say">${ic('mic')}${t('own_words')}</a>
      ${S.cart.length ? `<div class="bottom"><button class="btn main" data-a="cartgo">${t('cart', { n: S.cart.length })} · ${t('goon')}${ic('next')}</button></div>` : ''}`;
  },
  cart() {
    if (!S.cart.length) return P.home();
    return `${backB('#/cat/' + NAMES[S.cart[S.cart.length - 1]][0])}<div class="qh"><h1>${t('cart_h')}</h1>${hear([t('cart_h'), ...S.cart.map(k => t('n_' + k))].join('. '))}</div>
      ${S.cart.map(k => `<div class="card"><div class="nm">${ic(nameIc[k] || NAMES[k][0])}<div><h2>${t('n_' + k)}</h2><span class="mut">${t('c_' + NAMES[k][0])}</span></div></div><button class="btn" style="margin-top:12px" data-a="add" data-v="${k}">${ic('x')}${t('del')}</button></div>`).join('')}
      <a class="btn" href="#/all">${ic('plus')}${t('add')}</a><section class="q"><div class="qh"><h2>${t('addr_h')}</h2>${hear(t('addr_h'))}</div>${addrBox(S.cartAddr || lastAddr(), 'cart', t('addr_h'))}<p class="mut">${t('addr_note')}</p><div class="warn" id="adderr" role="alert"></div></section>
      <button class="btn main" data-a="puball">${ic('send')}${t('pub_all', { n: S.cart.length })}</button>`;
  },
  new() {
    const d = S.draft; if (!d) return P.home();
    const st = stepsOf(d); d.step = Math.max(0, Math.min(d.step, st.length - 1));
    const last = d.step === st.length - 1, q = st[d.step].q, done = q ? d.ans[q.id] != null && d.ans[q.id] !== '' || q.num : d.when || last;
    return `<p class="mut" style="margin:0">${t('step', { a: d.step + 1, b: st.length })}</p><div class="prog"><i style="width:${(d.step + 1) / st.length * 100}%"></i></div><p class="nmline">${ic(picOf(d))}<b>${title(d)}</b></p>${st[d.step].h()}
      <div class="row"><button class="btn" data-a="step" data-v="-1">${ic('back')}${t('back')}</button>${last ? '' : `<button class="btn" data-a="skip">${t('skip')}</button>`}</div>${done && !last ? `<button class="btn" data-a="step" data-v="1">${t('next')}${ic('next')}</button>` : ''}
      <div class="bottom"><button class="btn main" data-a="submit">${ic('send')}${t('send')}</button></div>`;
  },
  gas: () => `<div class="card" style="border-color:#B3261E;margin-top:12px"><h1>${t('gas_h')}</h1><p>${t('gas_p')}</p><a class="btn red" style="margin-bottom:12px" href="tel:18">${ic('phone')}${t('call', { n: 18 })}</a><a class="btn red" href="tel:112">${ic('phone')}${t('call', { n: 112 })}</a></div>${backB()}`,
  reqs: () => `<h1>${t('my_req')}</h1>${S.reqs.length ? S.reqs.map(r => `<a class="plain card" href="#/req/${r.id}"><div class="top"><h2>${named(r)}</h2><span class="tag">${t('s_' + r.status)}</span></div><p class="mut">${r.pb ? t('c_' + r.cat) + ' · ' : ''}${esc(r.addr.city)}${whenTxt(r) ? ' · ' + whenTxt(r) : ''}</p></a>`).join('') : `<p>${t('no_req')}</p>`}<a class="btn main" href="#/home">${ic('plus')}${t('new_req')}</a>`,
  req(id) {
    const r = S.reqs.find(x => x.id === id); if (!r) return P.reqs();
    const ans = ansHtml(r), open = r.status === 'open';
    const people = answers(r).filter(x => open || x.p === r.pro)
      .map(({ p, d, k, m }) => { const u = PEOPLE[p], v = view(m || { k, lang: u.native }); return `<div class="card"><div class="top"><div><h2><a class="who" href="#/person/${p}">${esc(u.name) || t('pf_noname')}</a></h2><span class="mut">${esc(u.city)}${d == null ? '' : ' · ' + t('km', { n: d })}</span></div>${exTag(u)}</div><p class="mut">${t('speaks')}: ${langsOf(u)}</p><p>${esc(v.text)}</p>${v.from ? `<p class="mut">${t('tr_' + v.from)}</p>` : ''}
        ${r.pro === p ? `<span class="tag">✓ ${t('chosen')}</span>` : ''}${r.status === 'cancel' ? '' : `<div class="row"><button class="btn" data-a="chat" data-v="${p}" data-r="${r.id}">${ic('chat')}${t('write')}</button>${open ? `<button class="btn main" data-a="choose" data-v="${p}" data-r="${r.id}">${ic('ok')}${t('choose')}</button>` : ''}</div>`}</div>`; }).join('');
    const star = n => `<button data-a="star" data-v="${n}" aria-label="${t('stars', { n })}">${ic('star')}</button>`;
    let act = '';
    if (r.status === 'chosen') act = `<button class="btn main" data-a="done" data-r="${r.id}">${ic('ok')}${t('mark_done')}</button>`;
    if (open || r.status === 'chosen') act += `<button class="btn" data-a="cancel" data-r="${r.id}">${ic('x')}${t('cancel')}</button>`;
    if (r.status === 'done') act = `<div class="card"><h2>${t('review_h')}</h2><div class="stars">${[1, 2, 3, 4, 5].map(star).join('')}</div><textarea id="review" aria-label="${t('review_ph')}" placeholder="${t('review_ph')}"></textarea>${micB('review')}<button class="btn main" style="margin-top:12px" data-a="review" data-r="${r.id}">${ic('send')}${t('review_send')}</button></div>`;
    if (r.review) act = `<div class="card"><h2>${t('review_yours')}</h2><p>${t('stars', { n: r.review.n })}</p><p>${esc(r.review.text)}</p></div>`;
    return `${backB('#/reqs')}<div class="top"><h1>${title(r)}</h1><span class="tag">${t('s_' + r.status)}</span></div>${r.pb ? `<p class="mut">${t('c_' + r.cat)}</p>` : ''}${r.to ? `<div class="hint">${t('ms_to', { n: esc(r.toName) })}${ON && open ? `<button class="btn" style="margin-top:8px" data-a="rpub" data-v="${r.id}">${ic('men')}${t('ms_toall')}</button>` : ''}</div>` : ''}<div class="card">${r.text ? `<p class="mut">${t('u_said')}</p><p class="big">«${esc(r.text)}»</p>` : ''}${ans}<p class="mut">${esc(r.addr.label)}${whenTxt(r) ? ' · ' + whenTxt(r) : ''}${r.budget ? ' · ' + esc(r.budget) + ' €' : ''}</p>${r.photos.length ? `<div class="photos">${r.photos.map(p => `<figure><img src="${p}" alt="${t('photos')}"></figure>`).join('')}</div>` : ''}</div>
      ${people ? `<h2 style="margin:20px 0 12px">${t(open ? 'who' : 's_chosen')}</h2>${people}` : open ? `<div class="hint">${t('wait_ans')}</div>` : ''}${act}`;
  },
  msgs() { const ids = Object.keys(S.chats).reverse(); return `<h1>${t('nav_msg')}</h1>${ids.length ? ids.map(id => { const c = S.chats[id]; return `<a class="plain card" href="#/chat/${id}"><div class="top"><h2>${esc(PEOPLE[c.pid].name) || t('pf_noname')}</h2>${c.fresh ? `<span class="tag new">${t('new_msg')}</span>` : exTag(PEOPLE[c.pid])}</div>${c.r ? `<p class="mut">${named(c.r)}</p>` : ''}<p class="mut">${c.msgs.length ? esc(view(c.msgs[c.msgs.length - 1], c).text) : ''}</p></a>`; }).join('') : `<p>${t('no_msg')}</p>`}`; },
  chat(id) {
    const c = S.chats[id]; if (!c) return P.msgs();
    c.msgs.forEach(m => view(m, c)); const u = PEOPLE[c.pid], q = amClient(c) ? ['p_when', 'p_price', 'p_ok'] : ['ask_' + (c.r ? c.r.cat : u.cat), 'p_when2', 'p_price2', 'p_ok'];
    return `${backB(c.rid && amClient(c) ? '#/req/' + c.rid : '#/msgs')}<div class="top"><div><h1><a class="who" href="#/person/${c.pid}">${esc(u.name) || t('pf_noname')}</a></h1><p class="mut">${t('native_of')}: ${LANG_NAMES[u.native] || ''}</p></div>${exTag(u)}</div>${c.r ? `<a class="plain card" href="#/${amClient(c) ? 'req' : 'job'}/${c.rid}"><div class="top"><h2>${named(c.r)}</h2><span class="tag">${t('s_' + c.r.status)}</span></div>${c.r.addrTxt ? `<p>${ic('pin')}${esc(c.r.addrTxt)}</p>` : ''}</a>` : ''}
      <button class="btn" role="switch" aria-checked="${c.auto}" data-a="auto" data-v="${id}">${ic('lang')}${t(c.auto ? 'auto_on' : 'auto_off')}</button>${c.auto ? chatNeed(c) : ''}<p class="mut">${t('chat_note')}</p>
      <div class="chat" aria-live="polite">${c.msgs.map((m, i) => `<div class="m ${m.my ? 'my' : ''} ${m.wait ? 'wait' : ''}">${msgHtml(view(m, c), i)}</div>`).join('')}</div>
      <div class="chips">${q.map(k => `<button class="btn" data-a="quick" data-v="${k}">${t(k)}</button>`).join('')}</div>
      <textarea id="msg" aria-label="${t('msg_ph')}" placeholder="${t('msg_ph')}"></textarea>${micB('msg')}<button class="btn main" data-a="sendmsg">${ic('send')}${t('send')}</button>`;
  },
  pro() {
    const a = S.pro.addr;
    const list = orders().filter(u => u.personal || !S.pro.cats.length || S.pro.cats.includes(u.cat) || u.cat === 'other').map(u => ({ u, d: dist(a, u) })).filter(x => x.u.personal || S.pro.all || x.d == null || x.d <= S.pro.km).sort((x, y) => !!y.u.personal - !!x.u.personal || (x.d ?? 0) - (y.d ?? 0));
    const jobs = `<div class="card"><h2>${t('pro_jobs')}</h2><p>${S.pro.cats.length ? S.pro.cats.map(c => t('c_' + c)).join(', ') : t('pro_all')}</p><button class="btn" data-a="jobs" aria-expanded="${jobsOpen}">${ic('all')}${t('choose')}</button>${jobsOpen ? `<div class="opts">${ORDER.map(c => `<button class="opt" data-a="job" data-v="${c}" aria-pressed="${S.pro.cats.includes(c)}">${t('c_' + c)}</button>`).join('')}</div>` : ''}</div>`;
    return `${brandTop()}${sides('pro')}<div class="qh"><h1>${t('pro_h')}</h1>${hear(t('pro_h'))}</div>${jobs}<div class="card"><h2>${t('pro_place')}</h2>${addrBox(a, 'pro', t('pro_place'))}${a ? `<div class="opts"><button class="opt" data-a="all" data-v="1" aria-pressed="${S.pro.all}">${t('all_fr')}</button><button class="opt" data-a="all" data-v="" aria-pressed="${!S.pro.all}">${t('my_km')}</button></div>${S.pro.all ? '' : `<div class="field"><label>${t('km_l')}<input type="number" id="km" min="1" inputmode="numeric" value="${S.pro.km}"></label></div>`}` : `<p class="mut">${t('pro_place_need')}</p>`}</div>
      <div id="prolist">${list.length ? list.map(({ u, d }) => `<div class="card"><div class="top"><div><h2>${title(u)}</h2><span class="mut">${t('c_' + u.cat)} · ${esc(u.city)}${d == null ? '' : ' · ' + t('km', { n: d })}</span></div>${u.personal ? `<span class="tag new">${t('ms_forme')}</span>` : exTag(u)}</div>${u.k || u.text ? `<p class="mut" style="margin-bottom:0">${t('client_said')}</p><div style="margin:4px 0 10px" class="m">${msgHtml(view({ k: u.k, text: u.text, lang: u.lang || u.native }), u.id)}</div>` : ''}${u.real ? `<a class="btn main" href="#/job/${u.id}">${ic('list')}${t('see_job')}</a>` : `<button class="btn main" data-a="chat" data-v="${u.id}" data-r="">${ic('chat')}${t('answer')}</button>`}</div>`).join('') : `<p>${t('none_near')}</p>`}</div>`;
  },
  me() {
    const pick = (a, arr, skip) => `<div class="opts">${LANGS.filter(l => !skip || !skip.includes(l)).map(l => `<button class="opt" lang="${l}" data-a="${a}" data-v="${l}" aria-pressed="${arr.includes(l)}">${LANG_NAMES[l]}</button>`).join('')}</div>`;
    const f = S.prof;
    return `${profCard(f)}${meBar()}<button class="btn" data-a="pfedit" aria-expanded="${pfOpen === 'edit'}">${ic('me')}${t('pf_edit')}</button>
      ${pfOpen === 'edit' ? `<div class="card"><label><b>${t('pf_name')}</b><input type="text" maxlength="40" data-prof="name" value="${esc(f.name)}"></label><label class="field" style="display:block"><b>${t('a_last')}</b><input type="text" maxlength="60" autocomplete="family-name" data-prof="last" value="${esc(f.last)}"></label><label><b>${t('a_tel')}</b><input type="tel" maxlength="30" autocomplete="tel" data-prof="tel" value="${esc(f.tel)}"></label><p class="mut" style="margin-top:8px">${t('a_hid')}</p><h2 style="margin-top:16px">${t('pf_addr')}</h2>${townBox(f.addr, 'prof', t('pf_addr'))}<p class="mut">${t('pf_see')}</p><button class="btn" data-a="pfile" data-v="photo">${ic('cam')}${t('pf_photo')}</button><h2 style="margin-top:16px">${t('kd_me')}</h2><div class="opts" style="grid-template-columns:1fr">${Object.keys(KINDS).map(k => `<button class="opt" data-a="kind" data-v="${k}" aria-pressed="${f.kind === k}">${t('kd_' + k)}</button>`).join('')}</div>${meMore()}</div>` : ''}
      <button class="btn" data-a="pfbg" aria-expanded="${pfOpen === 'bg'}">${ic('pic')}${t('pf_bg')}</button>
      ${pfOpen === 'bg' ? `<div class="card"><h2>${t('pf_gal')}</h2><div class="gal">${Object.keys(FONY).filter(k => FONY[k].ready).map(k => `<button data-a="bg" data-v="${k}" aria-pressed="${!(f.bg && f.bg.own) && k === (f.bg && f.bg.key || cityFon(f.addr))}"><img loading="lazy" src="${fonUrl(k)}" alt=""><span>${fonName(k)}</span></button>`).join('')}</div><button class="btn" data-a="pfile" data-v="bg">${ic('cam')}${t('pf_own')}</button>${f.bg ? `<button class="btn main" data-a="bgback">${ic('back')}${t('pf_back')}</button>` : ''}</div>` : ''}<section class="q"><h2>${t('me_look')}</h2><div class="opts" style="grid-template-columns:1fr">${['1', '2', '3'].map(v => `<button class="opt" data-a="look" data-v="${v}" aria-pressed="${S.look === v}">${v}. ${t('v' + v)}</button>`).join('')}</div></section>
      <section class="q"><h2>${t('me_site')}</h2>${pick('sitelang', [S.lang])}</section><section class="q"><h2>${t('me_native')}</h2>${pick('native', [S.native])}</section>
      <section class="q"><h2>${t('me_fluent')}</h2>${pick('fluent', S.fluent, [S.native])}</section><section class="q"><h2>${t('me_learn')}</h2>${pick('learning', S.learning, [S.native])}</section>
      <section class="q"><a class="btn" href="#/how">${ic('ok')}${t('how')}</a><a class="btn" href="#/contact">${ic('chat')}${t('contact')}</a><a class="btn" href="#/data">${ic('lock')}${t('data_h')}</a><a class="btn" href="#/terms">${ic('list')}${t('tr_h')}</a><a class="btn" href="#/legal">${ic('list')}${t('legal')}</a>${leave()}</section>`;
  },
  person(id) { const u = PEOPLE[id]; if (!u) return P.home(); return `<button class="btn auto" data-a="goback" style="display:inline-flex">${ic('back')}${t('back')}</button>${profCard({ name: u.name, addr: u.city ? u : null, photo: u.photo })}<p>${exTag(u)}${kindTag(u.kind)}</p>${u.city ? `<h2>${t('tw_from')}</h2>${mapBox(u)}` : ''}<p>${t('native_of')}: <b>${LANG_NAMES[u.native] || ''}</b></p>${u.fluent && u.fluent.length ? `<p>${t('speaks')}: <b>${langsOf({ fluent: u.fluent })}</b></p>` : ''}`; },
  contact: () => `${head('contact')}<p>${t('ct_p')}</p><div class="opts">${['bad', 'idea', 'ask', 'good'].map(k => `<button class="opt" data-a="ctype" data-v="${k}" aria-pressed="${ctype === k}">${t('ct_' + k)}</button>`).join('')}</div>
    <div class="field"><textarea id="ctext" aria-label="${t('ct_ph')}" placeholder="${t('ct_ph')}"></textarea></div>${micB('ctext')}<button class="btn main" data-a="csend">${ic('send')}${t('send')}</button>${SITE_MAIL ? `<p class="mut">${t('ct_mail')} <a href="mailto:${esc(SITE_MAIL)}">${esc(SITE_MAIL)}</a></p>` : `<div class="hint">${t('ct_soon')}</div>`}`,
  how: () => `${head('how')}<ol class="steps">${[1, 2, 3, 4].map(n => `<li><span>${t('how' + n)}</span></li>`).join('')}</ol><a class="btn main" href="#/home">${ic('home')}${t('nav_home')}</a>`,
  data: () => dataPage(),
  legal: () => `${backB()}<h1>${t('legal')}</h1><p>${t('legal_p')}</p><p>${t('legal_d')}</p>${S.lang === 'fr' ? '' : `<hr><p class="mut">${t('legal_fr')}</p><div lang="fr"><p>${t('legal_p', null, 'fr')}</p><p>${t('legal_d', null, 'fr')}</p></div>`}`
};
let lastRoute = null, gate = r => r, badge = () => '';
function render() {
  const [, r0, arg] = (location.hash || '#/home').split('/');
  const r = !S.lang ? 'lang' : gate(P[r0] ? r0 : 'home');
  const y = scrollY, same = lastRoute === location.hash;
  const act = same && document.activeElement && document.activeElement.dataset ? { ...document.activeElement.dataset } : null;
  document.documentElement.lang = S.lang;
  document.documentElement.dataset.look = S.look;
  document.body.classList.toggle('first', r === 'lang' || r === 'join'); // первая страница: фон на весь экран, без нижнего меню
  $('#bar').textContent = t('test_bar');
  $('#app').innerHTML = P[r](arg);
  const cur = { home: 'home', say: 'home', under: 'home', cat: 'home', cart: 'home', new: 'home', room: 'home', all: 'home', reqs: 'reqs', req: 'reqs', msgs: 'msgs', chat: 'msgs', me: 'me', contact: 'me', data: 'me', person: 'masters', masters: 'masters', pro: 'home', job: 'home' }[r];
  $('#nav').innerHTML = S.lang ? [['home', 'home', 'nav_home'], ['masters', 'men', 'nav_men'], ['reqs', 'list', 'nav_req'], ['msgs', 'chat', 'nav_msg'], ['me', 'me', 'nav_me']].map(([h, i, k]) => `<a href="#/${h === 'home' && S.pro.on ? 'pro' : h}" ${cur === h ? 'aria-current="page"' : ''}>${ic(i)}<span>${t(k)}</span>${badge(h)}</a>`).join('') : '';
  if (same) {
    scrollTo(0, y);
    if (act && act.a) { const b = [...document.querySelectorAll('#app [data-a]')].find(e => e.dataset.a === act.a && e.dataset.q === act.q && e.dataset.v === act.v); if (b) b.focus({ preventScroll: true }); }
  } else { scrollTo(0, 0); $('#app').focus({ preventScroll: true }); }
  lastRoute = location.hash;
  if (needAddr) { needAddr = false; const e = $('#adderr'); if (e) { e.textContent = t('addr_err'); e.scrollIntoView({ block: 'center' }); } }
}

// Поиск: по названию работы, по её вопросам и по обычным словам
function filterCats(s) {
  s = s.trim().toLowerCase(); const g = guess(s);
  const hit = c => !s || c === g && g !== 'other' || [t('c_' + c), ...(CATS[c][0].o || []).map(o => t(o[1]))].some(x => x.toLowerCase().includes(s));
  let list = Object.keys(CATS).filter(hit); const none = !list.length; if (none) list = ['other'];
  document.querySelectorAll('.tile').forEach(b => { b.hidden = !list.includes(b.dataset.v); });
  $('#nofind').textContent = none ? t('not_found') : '';
}

/* ---------- голос, адрес, фото ---------- */
function say(text) {
  if (!('speechSynthesis' in window)) return toast(t('no_voice'));
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = VOICE[S.lang]; speechSynthesis.speak(u);
}
const GEO = 'https://data.geopf.fr/geocodage/';
const toAddr = f => ({ label: f.properties.label, city: f.properties.city || f.properties.label, dep: f.properties.depcode || (f.properties.context || '').split(',')[0].trim(), lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0] });
const setAddr = (kind, a) => { if (kind === 'pro') S.pro.addr = a; else if (kind === 'prof') S.prof.addr = a; else if (kind === 'join') CL.addr = a; else if (kind === 'cart') S.cartAddr = a; else S.draft.addr = a; save(); };
// Город вместо точного адреса: точка в центре города
const toTown = f => { const p = f.properties; return { label: `${p.postcode} ${p.city}`, city: p.city, zip: p.postcode || '', dep: p.depcode || (p.context || '').split(',')[0].trim(), lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0], town: 1 }; };
const towns = async (q, more = '') => ((await (await fetch(`${GEO}search?limit=5&type=municipality&q=${encodeURIComponent(q)}${more}`)).json()).features || []).map(toTown);
// Человек написал город, но не нажал на список: берём точное совпадение. Служба не отвечает: верим написанному «83120 Sainte-Maxime»
async function townOf(s) {
  s = String(s || '').trim(); const zip = (s.match(/\b\d{5}\b/) || [''])[0], name = s.replace(zip, '').replace(/[(),]/g, ' ').trim(); if (s.length < 2) return null;
  try { const l = (await towns(name || zip)).concat(name && zip ? await towns(zip) : []), ok = l.filter(x => (!zip || x.zip === zip) && (!name || plain(x.city) === plain(name))); return ok.length && (name || ok.length === 1) ? ok[0] : null; }
  catch (e) { return zip && name ? { label: `${zip} ${name}`, city: name, zip, dep: /^9[78]/.test(zip) ? zip.slice(0, 3) : zip.slice(0, 2), lat: null, lon: null, town: 1 } : null; }
}
// Карта города: смайлик в центре и граница города или села. Карта IGN и границы geo.api.gouv.fr государственные, без ключа
const SMILE = '<circle cx="20" cy="20" r="18" fill="#FFD84D" stroke="#fff" stroke-width="2.500"/><circle cx="13.500" cy="17" r="2.600" fill="#1B2559"/><circle cx="26.500" cy="17" r="2.600" fill="#1B2559"/><path d="M11 24c4 7 14 7 18 0" fill="none" stroke="#1B2559" stroke-width="2.800" stroke-linecap="round"/>';
const CONT = {}, MAP_H = 280, px = (lon, lat, z) => { const n = 256 * 2 ** z, r = lat * Math.PI / 180; return [(lon + 180) / 360 * n, (1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 * n]; };
function mapIn(u, rings) {
  let z = 12, [x, y] = px(u.lon, u.lat, z), brd = ''; const [h, w] = [MAP_H / 2, 304];
  if (rings) { // масштаб такой, чтобы вся граница поместилась даже на телефоне
    const all = rings.flat(), lo = all.map(p => p[0]), la = all.map(p => p[1]), box = q => { const a = px(Math.min(...lo), Math.max(...la), q), b = px(Math.max(...lo), Math.min(...la), q); return [a[0], a[1], b[0], b[1]]; };
    for (z = 14; z > 7; z--) { const b = box(z); if (b[2] - b[0] <= 300 && b[3] - b[1] <= MAP_H - 24) break; }
    const b = box(z); x = (b[0] + b[2]) / 2; y = (b[1] + b[3]) / 2;
    const d = rings.map(r => { let last = ''; return 'M' + r.map(p => { const q = px(p[0], p[1], z); return `${Math.round(q[0] - x + w)} ${Math.round(q[1] - y + h)}`; }).filter(q => q !== last && (last = q)).join('L') + 'Z'; }).join('');
    brd = `<svg class="brd" viewBox="0 0 ${2 * w} ${MAP_H}" aria-hidden="true"><path d="${d}" fill="rgba(234,67,53,.07)" fill-rule="evenodd" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#EA4335" stroke-width="2.500" stroke-dasharray="7 5" stroke-linejoin="round"/></svg>`;
  }
  const im = [], m = px(u.lon, u.lat, z);
  for (let i = Math.floor((x - w) / 256); i <= Math.floor((x + w) / 256); i++) for (let k = Math.floor((y - h) / 256); k <= Math.floor((y + h) / 256); k++) im.push(`<img alt="" src="https://data.geopf.fr/wmts?SERVICE=WMTS&amp;REQUEST=GetTile&amp;VERSION=1.0.0&amp;LAYER=GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2&amp;STYLE=normal&amp;FORMAT=image/png&amp;TILEMATRIXSET=PM&amp;TILEMATRIX=${z}&amp;TILEROW=${k}&amp;TILECOL=${i}" style="left:calc(50% + ${Math.round(i * 256 - x)}px);top:${Math.round(h + k * 256 - y)}px">`);
  return `${im.join('')}${brd}<svg class="man" style="left:calc(50% + ${Math.round(m[0] - x - 12)}px);top:${Math.round(m[1] - y + h - 36)}px" viewBox="0 0 40 40" aria-hidden="true">${SMILE}</svg><small>© IGN</small>`;
}
async function border(u, key) { // граница приходит чуть позже карты. Не пришла: карта остаётся без неё
  if (key in CONT) return; CONT[key] = null;
  try {
    const l = await (await fetch(`https://geo.api.gouv.fr/communes?nom=${encodeURIComponent(u.city)}${u.dep ? '&codeDepartement=' + encodeURIComponent(u.dep) : ''}&fields=nom,contour&limit=10`)).json(), f = l.find(x => plain(x.nom) === plain(u.city)); if (!f) return;
    CONT[key] = f.contour.type === 'Polygon' ? f.contour.coordinates : f.contour.coordinates.flat();
    if (GM[key]) gBorder(key); drawMaps(key);
  } catch (e) { delete CONT[key]; }
}
// Карта Google: одна на город, при обновлении страницы переставляем готовую, чтобы не тратить показы
const GM = {}, MU = {}; let gState = GOOGLE_KEY ? 0 : 3; // 0 не начали, 1 грузится, 2 готова, 3 её нет: показываем IGN
window.gm_authFailure = () => { gState = 3; drawMaps(); }; window.gReady = () => { if (gState === 1) gState = 2; drawMaps(); };
function gLoad() { if (gState) return; gState = 1; const ce = console.error; console.error = (...x) => { ce.apply(console, x); if (/^Google Maps JavaScript API error/.test(x[0])) setTimeout(window.gm_authFailure); }; /* неверный ключ или кончились показы */ const s = document.createElement('script'); s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_KEY)}&language=${S.lang}&region=FR&loading=async&callback=gReady`; s.onerror = window.gm_authFailure; document.head.append(s); setTimeout(() => { if (gState === 1) window.gm_authFailure(); }, 12000); }
function gBorder(key) { // граница красным пунктиром
  const { map } = GM[key], G = google.maps, b = new G.LatLngBounds(), ways = CONT[key].map(r => r.map(p => { const q = { lat: p[1], lng: p[0] }; b.extend(q); return q; }));
  new G.Polygon({ map, paths: ways, strokeWeight: 0, fillColor: '#EA4335', fillOpacity: .07, clickable: false });
  ways.forEach(path => new G.Polyline({ map, path, strokeOpacity: 0, clickable: false, icons: [{ icon: { path: 'M 0,-1 0,1', strokeOpacity: 1, strokeColor: '#EA4335', strokeWeight: 2.5, scale: 2 }, offset: '0', repeat: '9px' }] })); map.fitBounds(b, 12);
}
function gMap(u, key) {
  if (GM[key]) return GM[key].el; const el = document.createElement('div'), c = { lat: u.lat, lng: u.lon }, G = google.maps; el.className = 'gmap';
  const map = new G.Map(el, { center: c, zoom: 12, disableDefaultUI: true, zoomControl: true, clickableIcons: false, gestureHandling: 'cooperative' }); GM[key] = { el, map };
  new G.Marker({ map, position: c, clickable: false, icon: { url: 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 40 40">${SMILE}</svg>`), anchor: new G.Point(12, 36) } });
  if (CONT[key]) gBorder(key); return el;
}
function drawMaps(only) { document.querySelectorAll('.map').forEach(e => { const k = e.dataset.k, u = MU[k]; if (!u || only && k !== only) return; if (gState === 2) { const el = gMap(u, k); if (el.parentNode !== e) e.replaceChildren(el); } else if (gState === 3) e.innerHTML = mapIn(u, CONT[k]); }); }
function mapBox(u) {
  if (!u || !u.city) return ''; const cap = `<p class="mapcap">${ic('pin')}<b>${esc(u.city)}${u.zip ? ', ' + esc(u.zip) : u.dep ? ` (${esc(u.dep)})` : ''}</b></p>`; if (typeof u.lat !== 'number' || typeof u.lon !== 'number') return cap;
  const key = `${u.dep || ''}|${u.city}`; MU[key] = u; border(u, key); gLoad(); if (gState < 3) setTimeout(drawMaps, 0, key);
  return `${cap}<div class="map" data-k="${esc(key)}" role="img" aria-label="${t('tw_map')}: ${esc(u.city)}">${gState === 3 ? mapIn(u, CONT[key]) : ''}</div>`;
}
const kindTag = k => k && KINDS[k] ? `<span class="tag">${t('kd_' + k)}</span>` : '';
let addrT, addrN = 0, found = [];
function searchAddr(el) {
  clearTimeout(addrT); const n = ++addrN, q = el.value.trim(), box = $('#sugg');
  if (q.length < 3) { box.innerHTML = ''; return; }
  addrT = setTimeout(async () => {
    try {
      const town = el.dataset.town, l = town ? await towns(q) : ((await (await fetch(`${GEO}search?limit=5&q=${encodeURIComponent(q)}`)).json()).features || []).map(toAddr);
      if (n !== addrN || !$('#sugg')) return;
      found = l;
      $('#sugg').innerHTML = found.length ? `<ul class="sugg">${found.map((a, i) => `<li><button data-a="addr" data-v="${i}" data-kind="${el.dataset.kind}">${esc(a.label)}</button></li>`).join('')}</ul>` : `<p class="mut">${t(el.dataset.town ? 'tw_none' : 'addr_none')}</p>`;
    } catch (e) { if (n === addrN) toast(t('addr_fail')); }
  }, 350);
}
function whereAmI(kind, town) {
  if (!navigator.geolocation) return toast(t('geo_fail'));
  navigator.geolocation.getCurrentPosition(async p => {
    try { const j = await (await fetch(`${GEO}reverse?limit=1&lon=${p.coords.longitude}&lat=${p.coords.latitude}`)).json(); if (!j.features.length) throw 0; const p0 = j.features[0].properties, a = town ? (await towns(p0.city, p0.citycode ? '&citycode=' + p0.citycode : ''))[0] : toAddr(j.features[0]); if (!a) throw 0; setAddr(kind, a); render(); } catch (e) { toast(t('geo_fail')); }
  }, () => toast(t('geo_fail')), { enableHighAccuracy: false, maximumAge: 600000, timeout: 15000 }); // приблизительного места хватает
}
// Фото уменьшается и пересохраняется: координаты съёмки при этом пропадают
async function shrink(file, max = 800) {
  const b = await createImageBitmap(file), k = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement('canvas');
  c.width = Math.round(b.width * k); c.height = Math.round(b.height * k);
  c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.65);
}

/* ---------- нажатия ---------- */
let busy = false;
// Chrome запоминает язык страницы при открытии и переводит с него, даже если человек потом выбрал другой: русский текст «переводился» с французского («туннель купе»).
// Поэтому новый язык открывает новую страницу с этим языком в адресе. Переводить её Chrome по-прежнему может.
const retell = () => { if (S.lang !== BORN) location.replace(location.pathname + '?l=' + S.lang + location.hash); };
let post = (id, m) => {
  const c = S.chats[id]; c.msgs.push({ my: 1, lang: S.lang, ...m }); save(); render();
  const pro = c.pid[0] === 'p';
  const k = String(m.k).startsWith('ask_') ? m.k.replace('ask_', 'rep_') : { p_when: 'a_when', p_price: 'a_price', p_when2: 'k_when', p_price2: 'k_price', p_ok: 'a_ok' }[m.k] || (pro ? 'a_free' : 'p_ok');
  setTimeout(() => { if (S.chats[id] !== c) return; c.msgs.push({ k, lang: PEOPLE[c.pid].native }); save(); if (location.hash === '#/chat/' + id) { const v = $('#msg').value; render(); $('#msg').value = v; } }, 1200);
};
let stars = 0;
const req = b => S.reqs.find(r => r.id === b.dataset.r);
const toggle = (arr, v) => arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v];
const A = {
  hear: v => say(v),
  side: v => { S.pro.on = v === 'pro'; save(); go(S.pro.on ? '#/pro' : '#/home'); render(); },
  lang: v => { S.lang = v; if (!S.native) S.native = v; save(); go('#/home'); retell(); },
  sitelang: v => { S.lang = v; save(); render(); retell(); },
  native: v => { S.native = v; S.fluent = S.fluent.filter(x => x !== v); S.learning = S.learning.filter(x => x !== v); save(); render(); },
  fluent: v => { S.fluent = toggle(S.fluent, v); S.learning = S.learning.filter(x => x !== v); save(); render(); },
  learning: v => { S.learning = toggle(S.learning, v); S.fluent = S.fluent.filter(x => x !== v); save(); render(); },
  look: v => { S.look = v; save(); render(); },
  room: v => go('#/room/' + v),
  cat: (v, b) => { catWhere = b.dataset.room && ROOMS[b.dataset.room].where || ''; go('#/cat/' + v); },
  saygo: () => listen('say', () => A.saynext()),
  add: v => { if (S.draft && S.draft.repick) return A.pick(v); S.cart = toggle(S.cart, v); save(); render(); },
  cartgo: () => { if (S.cart.length > 1) return go('#/cart'); const k = S.cart[0]; S.draft = newDraft(NAMES[k][0], catWhere ? { where: catWhere } : {}, '', k); S.cart = []; save(); go('#/under'); },
  puball: async () => {
    const a = S.cartAddr || lastAddr(); if (!a) { const e = $('#adderr'); e.textContent = t('addr_err'); e.scrollIntoView({ block: 'center' }); return; }
    if (busy) return; busy = true; const n = Date.now();
    const ok = await publish(S.cart.map((k, i) => { const { step, ...r } = newDraft(NAMES[k][0], {}, '', k); return { ...r, addr: a, id: (n + i).toString(36), status: 'open' }; })); busy = false;
    if (!ok) return; S.cart = []; S.cartAddr = null; save(); go('#/reqs'); toast(t('sent'));
  },
  pick: v => { const d = S.draft, o = newDraft(v ? NAMES[v][0] : d.cat, {}, d.text, v); S.draft = { ...o, addr: d.addr, photos: d.photos }; save(); go('#/under'); },
  notit: () => { const d = S.draft; d.opts = namesOf(d.cat).filter(k => k !== d.pb).slice(0, 3); save(); render(); scrollTo(0, 0); },
  repick: () => { S.draft.repick = true; S.cart = []; save(); go('#/all'); },
  more: () => { if (gasIn(S.draft)) return go('#/gas'); S.draft.step = S.draft.cat === 'other' && S.draft.text ? 1 : 0; save(); go('#/new'); },
  skip: () => { const q = stepsOf(S.draft)[S.draft.step].q; if (q) delete S.draft.ans[q.id]; else S.draft.when = ''; S.draft.step++; save(); render(); scrollTo(0, 0); },
  mic: v => listen(v),
  saynext: () => { const s = $('#say').value.trim(); if (!s) return toast(t('say_err')); if (GAS.test(s)) return go('#/gas'); const m = matchNames(s); S.draft = m.length === 1 ? newDraft(NAMES[m[0]][0], {}, s, m[0]) : newDraft(m.length ? NAMES[m[0]][0] : guess(s), {}, s); if (m.length !== 1) { const o = (m.length ? m : namesOf(S.draft.cat)).slice(0, 3); if (o.length) S.draft.opts = o; } save(); go('#/under'); },
  // Исправить свои слова: после правки название подбирается заново, адрес и фото остаются
  fixsaid: () => { S.draft.edit = true; save(); render(); const f = $('#said'); f.focus(); f.setSelectionRange(f.value.length, f.value.length); },
  resay: () => { S.draft.edit = true; save(); render(); listen('said', () => A.saidok(), true); },
  saidok: () => {
    const f = $('#said'), s = f ? f.value.trim() : ''; if (!s) { toast(t('say_err')); return f && f.focus(); } if (GAS.test(s)) return go('#/gas');
    const { addr, photos, when, date } = S.draft, m = matchNames(s), c = m.length ? NAMES[m[0]][0] : guess(s), o = (m.length ? m : namesOf(c)).slice(0, 3);
    S.draft = { ...newDraft(c, {}, s, m.length === 1 ? m[0] : ''), addr, photos, when, date }; if (m.length !== 1 && o.length) S.draft.opts = o; save(); render(); scrollTo(0, 0);
  },
  // Отправить своими словами: раздел «Другое», его видят все мастера
  own: () => { const { text, addr, photos, when, date } = S.draft; S.draft = { ...newDraft('other', {}, text), addr, photos, when, date }; save(); render(); scrollTo(0, 0); },
  // Ответ сразу ведёт к следующему вопросу, если сайту нечего подсказать
  ans: (v, b) => { const d = S.draft, q = stepsOf(d)[d.step].q; d.ans[b.dataset.q] = v; const stop = q && q.tip && q.tip(d.ans); if (!stop) d.step++; save(); render(); if (!stop) scrollTo(0, 0); },
  num: (v, b) => { const q = b.dataset.q, n = S.draft.ans[q]; S.draft.ans[q] = Math.max(1, Math.min(10, (typeof n === 'number' ? n : 1) + Number(v))); save(); render(); },
  when: v => { S.draft.when = v; if (v !== 'date') { S.draft.date = ''; S.draft.step++; } save(); render(); if (v !== 'date') scrollTo(0, 0); },
  gas: () => go('#/gas'),
  photo: () => $('#file').click(),
  delphoto: v => { S.draft.photos.splice(+v, 1); save(); render(); },
  addr: (v, b) => { setAddr(b.dataset.kind, found[v]); render(); },
  geo: (v, b) => whereAmI(v, b.dataset.town),
  step: v => {
    const d = S.draft, q = stepsOf(d)[d.step].q;
    if (v === '1' && gasIn(d)) return go('#/gas');
    if (v === '-1' && d.step === 0) return go('#/under');
    if (v === '1' && q && q.num && d.ans[q.id] == null) d.ans[q.id] = 1;
    d.step += Number(v); save(); render(); scrollTo(0, 0);
  },
  submit: async () => {
    const d = S.draft; if (!d || busy) return; if (gasIn(d)) return go('#/gas');
    if (d.cat === 'other' && !d.pb && !(d.text || d.ans.what || '').trim()) { toast(t('say_err')); if (location.hash === '#/under') { const f = $('#said'); if (f) f.focus(); } else go('#/under'); return; }
    if (!d.addr) { needAddr = true; if (location.hash === '#/under') render(); else go('#/under'); return; }
    const known = questions(d).map(q => q.id), set = d.pb ? NAMES[d.pb][1] : {};
    d.ans = Object.fromEntries(Object.entries(d.ans).filter(([k, v]) => (known.includes(k) || k in set) && v !== ''));
    const { step, opts, repick, edit, ...r } = d; r.id = Date.now().toString(36); r.status = 'open';
    busy = true; const ok = await publish([r]); busy = false; if (!ok) return;
    S.draft = null; S.cart = []; save(); go('#/req/' + r.id); toast(t('sent'));
  },
  choose: async (v, b) => { if (await setReq(req(b), 'choose', v)) render(); },
  done: async (v, b) => { stars = 0; if (await setReq(req(b), 'done')) render(); },
  cancel: async (v, b) => { if (await setReq(req(b), 'cancel')) render(); },
  star: v => { stars = +v; document.querySelectorAll('.stars button').forEach((e, i) => e.classList.toggle('on', i < stars)); },
  review: async (v, b) => { if (!stars) return toast(t('review_err')); if (await setReq(req(b), 'review', null, { n: stars, text: $('#review').value.trim() })) { stars = 0; render(); } },
  chat: (v, b) => go('#/chat/' + openChat(v, b.dataset.r)),
  auto: v => { const c = S.chats[v]; c.auto = !c.auto; S.noauto = { ...S.noauto, [v]: c.auto ? 0 : 1 }; save(); render(); },
  orig: v => { const e = document.getElementById('o' + v); e.hidden = !e.hidden; },
  quick: v => post(location.hash.split('/')[2], { k: v }),
  sendmsg: () => { const f = $('#msg'), s = f.value.trim(); if (!s) return f.focus(); stopRec(); f.value = ''; post(location.hash.split('/')[2], { text: s }); },
  ctype: v => { ctype = v; const x = $('#ctext').value; render(); $('#ctext').value = x; },
  csend: () => {
    const x = $('#ctext').value.trim(); if (!x) { toast(t('ct_err')); return $('#ctext').focus(); }
    if (!SITE_MAIL) return toast(t('ct_soon'));
    location.href = `mailto:${SITE_MAIL}?subject=${encodeURIComponent('Maestro: ' + t('ct_' + ctype))}&body=${encodeURIComponent(x)}`;
  },
  goback: () => { if (history.length > 1) history.back(); else go('#/home'); },
  pfedit: () => { pfOpen = pfOpen === 'edit' ? '' : 'edit'; render(); },
  kind: v => { S.prof.kind = v; save(); render(); },
  pfbg: () => { pfOpen = pfOpen === 'bg' ? '' : 'bg'; render(); },
  pfile: v => { pfKind = v; $('#pfile').click(); },
  bg: v => { S.prof.bg = { key: v }; save(); render(); },
  bgback: () => { S.prof.bg = null; save(); render(); },
  jobs: () => { jobsOpen = !jobsOpen; render(); },
  job: v => { S.pro.cats = toggle(S.pro.cats, v); save(); render(); },
  all: v => { S.pro.all = !!v; save(); render(); },
  wipe: () => { if (!confirm(t('wipe_ask'))) return; S = fresh(); try { localStorage.removeItem(KEY); } catch (e) { /* нечего стирать */ } go('#/home'); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a](b.dataset.v, b); });
document.addEventListener('input', e => {
  const f = e.target;
  if (f.dataset.prof) { S.prof[f.dataset.prof] = f.value; save(); const h = f.dataset.prof === 'name' && $('.pinfo h1'); if (h) h.textContent = f.value.trim() || t('pf_noname'); }
  if (f.dataset.ans && S.draft) { S.draft.ans[f.dataset.ans] = f.value; save(); }
  if (f.id === 'find') filterCats(f.value);
  if (f.dataset.f && S.draft) { S.draft[f.dataset.f] = f.value; save(); }
  if (f.id === 'addr') { if (['draft', 'cart', 'join'].includes(f.dataset.kind)) setAddr(f.dataset.kind, null); const p = document.querySelector('.picked'); if (p) p.remove(); const i = document.querySelector('.tpic'); if (i) i.remove(); searchAddr(f); }
});
document.addEventListener('change', async e => {
  if (e.target.id === 'km') { S.pro.km = Math.max(1, +e.target.value || 1); save(); render(); }
  if (e.target.id === 'pfile') {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return; if (pfKind === 'work') return addWork(f);
    const old = JSON.stringify(S.prof), isBg = pfKind === 'bg';
    try { const d = await shrink(f, isBg ? 1200 : 400); if (isBg) S.prof.bg = { own: d }; else S.prof.photo = d; } catch (x) { return toast(t('pf_bad')); }
    if (!save()) S.prof = JSON.parse(old); render();
  }
  if (e.target.id === 'file') {
    const fs = [...e.target.files]; e.target.value = '';
    for (const f of fs) { if (S.draft.photos.length >= 5) break; try { S.draft.photos.push(await shrink(f)); } catch (x) { continue; } if (!save()) { S.draft.photos.pop(); break; } }
    render();
  }
});
addEventListener('hashchange', render);
// Первый показ страницы делает cloud.js
