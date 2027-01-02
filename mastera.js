// Мастера рядом, страница мастера и личная заявка. Порядок языков: fr, ru, uk, ro
Object.assign(I, {
  nav_men: ['Artisans', 'Мастера', 'Майстри', 'Meșteri'],
  ms_h: ['Artisans près de vous', 'Мастера рядом с вами', 'Майстри поруч з вами', 'Meșteri lângă dvs.'],
  ms_ph: ['Ex. : carrelage, électricien, prénom', 'Например: плитка, электрик, имя', 'Наприклад: плитка, електрик, ім’я', 'Ex.: gresie, electrician, nume'],
  ms_cnt: ['{a} particuliers, {b} professionnels', 'Частных: {a}, профи: {b}', 'Приватних: {a}, профі: {b}', 'Particulari: {a}, profesioniști: {b}'],
  ms_all: ['Voir tous', 'Посмотреть всех', 'Переглянути всіх', 'Vezi toți'], ms_any: ['Tous travaux', 'На все руки', 'На всі руки', 'Bun la toate'],
  ms_none: ['Personne pour l’instant. Publiez une demande : les artisans la verront.', 'Пока никого нет. Отправьте заявку, и мастера её увидят.', 'Поки нікого немає. Надішліть заявку, і майстри її побачать.', 'Deocamdată nimeni. Trimiteți o cerere și meșterii o vor vedea.'],
  ms_old: ['La liste arrive bientôt : la base de données doit être mise à jour.', 'Список скоро появится: владельцу нужно обновить базу.', 'Список скоро з’явиться: власнику треба оновити базу.', 'Lista apare în curând: baza de date trebuie actualizată.'],
  ms_load: ['Chargement…', 'Загружаю…', 'Завантажую…', 'Se încarcă…'],
  ms_rev: ['{n} avis', 'отзывов: {n}', 'відгуків: {n}', 'recenzii: {n}'], ms_norev: ['Pas encore d’avis', 'Отзывов пока нет', 'Відгуків поки немає', 'Încă fără recenzii'],
  sn_now: ['En ligne', 'Сейчас на сайте', 'Зараз на сайті', 'Acum pe site'], sn_min: ['En ligne il y a {n} min', 'На сайте {n} мин назад', 'На сайті {n} хв тому', 'Pe site acum {n} min'], sn_h: ['En ligne il y a {n} h', 'На сайте {n} ч назад', 'На сайті {n} год тому', 'Pe site acum {n} h'], sn_d: ['En ligne le {n}', 'На сайте {n}', 'На сайті {n}', 'Pe site pe {n}'],
  tb_about: ['Présentation', 'О мастере', 'Про майстра', 'Prezentare'], tb_photos: ['Photos', 'Фото работ', 'Фото робіт', 'Poze'], tb_rev: ['Avis', 'Отзывы', 'Відгуки', 'Recenzii'], tb_act: ['Activité', 'Активность', 'Активність', 'Activitate'],
  ms_ask: ['Demander à cette personne', 'Попросить этого мастера', 'Попросити цього майстра', 'Cere acestui meșter'],
  ms_to: ['Demande privée, seulement pour {n}', 'Личная заявка, только для: {n}', 'Особиста заявка, лише для: {n}', 'Cerere privată, doar pentru {n}'], ms_toall: ['Montrer à tous', 'Показать всем мастерам', 'Показати всім майстрам', 'Arată tuturor'], ms_forme: ['Demande privée pour vous', 'Личная заявка для вас', 'Особиста заявка для вас', 'Cerere privată pentru dvs.'],
  ms_serv: ['Services', 'Что делает', 'Що робить', 'Servicii'], ms_since: ['Inscrit depuis le {n}', 'На сайте с {n}', 'На сайті з {n}', 'Înscris din {n}'], ms_links: ['Mises en relation : {n}', 'С кем связывался: {n}', 'З ким зв’язувався: {n}', 'Persoane contactate: {n}'], ms_done: ['Travaux terminés : {n}', 'Сделано работ: {n}', 'Зроблено робіт: {n}', 'Lucrări terminate: {n}'],
  ms_noab: ['Pas encore de présentation.', 'Мастер пока не написал о себе.', 'Майстер поки не написав про себе.', 'Încă nu există prezentare.'], ms_noph: ['Pas encore de photos.', 'Фото пока нет.', 'Фото поки немає.', 'Încă nu sunt poze.'],
  me_proh: ['Pour votre travail', 'Для вашей работы мастером', 'Для вашої роботи майстром', 'Pentru munca dvs.'],
  me_craft: ['Votre métier', 'Ваша профессия', 'Ваша професія', 'Meseria dvs.'], me_craft_ph: ['Ex. : plombier, carreleur', 'Например: сантехник, плиточник', 'Наприклад: сантехнік, плиточник', 'Ex.: instalator, faianțar'],
  me_about: ['Parlez de vous', 'Расскажите о себе', 'Розкажіть про себе', 'Povestiți despre dvs.'], me_about_ph: ['Votre expérience, vos travaux…', 'Опыт, какие работы делаете…', 'Досвід, які роботи робите…', 'Experiența, ce lucrări faceți…'],
  me_works: ['Photos de vos travaux', 'Фото ваших работ', 'Фото ваших робіт', 'Poze cu lucrările dvs.'], me_wadd: ['Ajouter une photo', 'Добавить фото', 'Додати фото', 'Adaugă o poză'],
  me_cap: ['Ce que vous avez fait', 'Что сделано', 'Що зроблено', 'Ce ați făcut'],
  me_fill: ['Profil rempli à {n} %', 'Профиль заполнен на {n} %', 'Профіль заповнено на {n} %', 'Profil completat {n} %'], me_view: ['Voir mon profil comme les autres', 'Посмотреть, как меня видят', 'Подивитися, як мене бачать', 'Vezi cum mă văd ceilalți'],
  me_pub: ['Ces informations sont visibles par toutes les personnes inscrites.', 'Это видят все, кто зарегистрировался.', 'Це бачать усі, хто зареєструвався.', 'Acestea sunt vizibile pentru toți cei înregistrați.']
});
ICON.men = '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 2.800-6.500 6.500-6.500s6.500 2.500 6.500 6.500"/><path d="M15.500 4.800a3.500 3.500 0 0 1 0 6.400M17.500 14c2.500.7 4 2.800 4 6"/>';
const MEN = { list: null, at: 0, busy: 0, err: 0, full: {}, tab: 'about', who: '', q: '', works: null };
const pics = a => (Array.isArray(a) ? a : []).filter(x => /^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(x.data || x.thumb || '')), proKind = m => m.kind === 'auto' || m.kind === 'firm';
const master = p => ({ ...human(p), id: p.id, craft: p.craft || '', about: p.about || '', cats: (Array.isArray(p.cats) ? p.cats : []).filter(c => Object.hasOwn(CATS, c)), seen: p.seen, stars: p.stars || { n: 0, c: 0 }, works: pics(p.works), reviews: Array.isArray(p.reviews) ? p.reviews : [], since: p.since, links: p.links || 0, done: p.done || 0, pro: p.pro !== false });
const dayTxt = s => new Date(s).toLocaleDateString(VOICE[S.lang], { day: 'numeric', month: 'long', year: 'numeric' });
const seenTxt = s => { if (!s) return ''; const m = Math.floor((Date.now() - new Date(s)) / 6e4); return m < 6 ? t('sn_now') : m < 60 ? t('sn_min', { n: m }) : m < 1440 ? t('sn_h', { n: Math.floor(m / 60) }) : t('sn_d', { n: dayTxt(s) }); };
const starTxt = s => s.c ? `<span class="st">${ic('star')}<b>${(Math.round(s.n * 10) / 10).toLocaleString(VOICE[S.lang])}/5</b></span> <span class="mut">${t('ms_rev', { n: s.c })}</span>` : `<span class="mut">${t('ms_norev')}</span>`;
const ava = m => `<div class="av">${m.photo ? `<img src="${m.photo}" alt="">` : `<span>${initials(m.name)}</span>`}</div>`;
function manCard(m) {
  const d = dist(S.prof.addr, m);
  return `<a class="plain man1" href="#/person/${m.id}"><div class="mtop">${ava(m)}<div><b>${esc(m.name) || t('pf_noname')}</b>${m.craft ? `<span>${esc(m.craft)}</span>` : ''}<span class="mut">${esc(m.city)}${d == null ? '' : ' · ' + t('km', { n: d })}</span></div></div>
    <p>${m.real ? kindTag(m.kind) : exTag(m)}${m.seen ? `<span class="mut"> ${seenTxt(m.seen)}</span>` : ''}</p>${m.works.length ? `<div class="two2">${m.works.slice(0, 2).map(w => `<img src="${w.thumb || w.data}" alt="${t('tb_photos')}">`).join('')}</div>` : ''}<p class="stl">${starTxt(m.stars)}</p></a>`;
}
function menHtml(cat) {
  if (!MEN.list) return `<p>${t('ms_load')}</p>`; if (MEN.err) return `<div class="hint">${t(MEN.err === 2 ? 'ms_old' : 'e_net')}</div>`;
  const near = [...MEN.list].sort((a, b) => (dist(S.prof.addr, a) ?? 9e9) - (dist(S.prof.addr, b) ?? 9e9)), q = MEN.q.trim().toLowerCase(), none = `<div class="hint">${t('ms_none')}</div><a class="btn main" href="#/home">${ic('plus')}${t('new_req')}</a>`;
  if (q) { const nm = matchNames(q), g = nm.length ? NAMES[nm[0]][0] : guess(q), l = near.filter(m => [m.name, m.craft, m.about, m.city, ...m.cats.map(c => t('c_' + c))].join(' ').toLowerCase().includes(q) || g !== 'other' && (m.cats.includes(g) || !m.cats.length)); return l.length ? `<div class="mcol">${l.map(manCard).join('')}</div>` : none; }
  if (cat) { const l = near.filter(m => !m.cats.length || m.cats.includes(cat)); return l.length ? `<div class="mcol">${l.map(manCard).join('')}</div>` : none; }
  const part = (h, l, c) => l.length ? `<section class="msec"><h2>${h}</h2><p class="mut">${t('ms_cnt', { a: l.filter(m => !proKind(m)).length, b: l.filter(proKind).length })}</p><div class="hs" tabindex="0" role="group" aria-label="${h}">${l.slice(0, 12).map(manCard).join('')}</div>${c && l.length > 1 ? `<a class="btn" href="#/masters/${c}">${ic('men')}${t('ms_all')}</a>` : ''}</section>` : '';
  return ORDER.map(c => part(t('c_' + c), near.filter(m => m.cats.includes(c)), c)).join('') + part(t('ms_any'), near.filter(m => !m.cats.length)) || none;
}
const menDraw = () => { const e = $('#mlist'); if (e) e.innerHTML = menHtml(location.hash.split('/')[2]); };
async function loadMen() {
  if (MEN.busy || MEN.list && !MEN.err && Date.now() - MEN.at < 6e4) return; MEN.busy = 1;
  try { MEN.list = ON ? (await rpc('m_people', {})).map(master) : ['p1', 'p2', 'p3'].map((k, i) => ({ ...PEOPLE[k], id: k, cats: [['tap', 'small'], ['light', 'small'], []][i], craft: '', about: '', works: [], stars: { n: 0, c: 0 }, reviews: [] })); MEN.err = 0; for (const m of MEN.list) if (!PEOPLE[m.id]) PEOPLE[m.id] = m; }
  catch (e) { MEN.list = MEN.list || []; MEN.err = e.st === 404 ? 2 : 1; } MEN.busy = 0; MEN.at = Date.now(); menDraw();
}
P.masters = cat => { if (!Object.hasOwn(CATS, cat || '')) cat = ''; setTimeout(loadMen); return `${cat ? backB('#/masters') : ''}<div class="qh"><h1>${cat ? t('c_' + cat) : t('ms_h')}</h1>${hear(cat ? t('c_' + cat) : t('ms_h'))}</div><input type="text" id="mfind" autocomplete="off" aria-label="${t('ms_ph')}" placeholder="${t('ms_ph')}" value="${esc(MEN.q)}">${micB('mfind')}
  ${cat ? '' : `<div class="hs cats" tabindex="0" role="group" aria-label="${t('all_jobs')}">${ORDER.map(c => `<a class="plain" href="#/masters/${c}">${ic(c)}<span>${t('c_' + c)}</span></a>`).join('')}</div>`}<div id="mlist">${menHtml(cat)}</div>`; };
/* ---------- страница мастера ---------- */
async function loadMan(id) { if (!ON || !Z || id in MEN.full) return; MEN.full[id] = null; try { MEN.full[id] = master(await rpc('m_person', { p: id })); } catch (e) { if (e.net) delete MEN.full[id]; else MEN.full[id] = 0; } if (location.hash === '#/person/' + id) render(); }
const person0 = P.person;
P.person = id => {
  if (MEN.who !== id) { MEN.who = id; MEN.tab = 'about'; if (MEN.full[id]) { const x = id; delete MEN.full[x]; } } loadMan(id);
  const f = MEN.full[id] || MEN.list && MEN.list.find(m => m.id === id); if (!f || !f.pro) return PEOPLE[id] ? person0(id) : MEN.full[id] === null ? `<p>${t('ms_load')}</p>` : P.home();
  const me = ON && Z && Z.id === id, chat = Object.keys(S.chats).find(k => S.chats[k].pid === id), d = dist(S.prof.addr, f), tx = (s, l) => `<div class="m">${msgHtml(view({ text: s, lang: l }), 'ab')}</div>`;
  const tab = { about: () => `<p class="stl">${starTxt(f.stars)}</p>${f.about ? tx(f.about, f.native) : `<p class="mut">${t('ms_noab')}</p>`}<h2>${t('ms_serv')}</h2><p>${f.cats.length ? f.cats.map(c => `<span class="tag">${t('c_' + c)}</span>`).join(' ') : t('ms_any')}</p><p>${t('speaks')}: <b>${langsOf(f)}</b></p>${f.city ? `<h2>${t('tw_from')}</h2>${mapBox(f)}` : ''}`,
    photos: () => f.works.length ? `<div class="photos">${f.works.map(w => `<figure><img src="${w.data || w.thumb}" alt="${esc(w.cap) || t('tb_photos')}">${w.cap ? `<figcaption>${esc(w.cap)}</figcaption>` : ''}</figure>`).join('')}</div>` : `<p class="mut">${t('ms_noph')}</p>`,
    rev: () => `<p class="stl">${starTxt(f.stars)}</p>${f.reviews.map((r, i) => `<div class="card"><p class="stl"><span class="st">${ic('star')}<b>${+r.n}/5</b></span> ${esc(r.name)} <span class="mut">${r.at ? dayTxt(r.at) : ''}</span></p>${r.text ? `<div class="m">${msgHtml(view({ text: String(r.text), lang: r.lang }), 'rv' + i)}</div>` : ''}</div>`).join('')}`,
    act: () => `<div class="card">${f.seen ? `<p>${seenTxt(f.seen)}</p>` : ''}${f.since ? `<p>${t('ms_since', { n: dayTxt(f.since) })}</p>` : ''}<p>${t('ms_links', { n: f.links || 0 })}</p><p>${t('ms_done', { n: f.done || 0 })}</p></div>` };
  return `<button class="btn auto" data-a="goback" style="display:inline-flex">${ic('back')}${t('back')}</button>${profCard({ name: f.name, addr: f.city ? f : null, photo: f.photo })}<div class="minfo">${f.craft ? `<p class="big">${esc(f.craft)}</p>` : ''}<p>${f.real ? kindTag(f.kind) : exTag(f)} <span class="mut">${[seenTxt(f.seen), d == null ? '' : t('km', { n: d })].filter(Boolean).join(' · ')}</span></p></div>
    ${me ? `<a class="btn" href="#/me">${ic('pen')}${t('pf_edit')}</a>` : `<button class="btn main" data-a="ask" data-v="${id}">${ic('send')}${t('ms_ask')}</button>${chat ? `<a class="btn" href="#/chat/${chat}">${ic('chat')}${t('write')}</a>` : ''}`}
    <div class="tabs" role="tablist">${Object.keys(tab).map(k => `<button role="tab" data-a="mtab" data-v="${k}" aria-selected="${MEN.tab === k}">${t('tb_' + k)}</button>`).join('')}</div>${needB()}${tab[MEN.tab]()}`;
};
/* ---------- личная заявка ---------- */
const toBar = () => S.to ? `<div class="hint toone">${ic('me')}<span>${t('ms_to', { n: esc(S.to.name) })}</span><button class="btn" data-a="toall">${t('ms_toall')}</button></div>` : '';
/* ---------- мой профиль мастера ---------- */
const myWorks = () => ON ? MEN.works || [] : S.works || [];
async function loadWorks() { if (!ON || !Z || MEN.works) return; MEN.works = []; try { MEN.works = pics((await rpc('m_person', { p: Z.id })).works); if (location.hash === '#/me' && !typing()) soft(); } catch (e) { /* база ещё старая */ } }
const meBar = () => { if (!S.pro.on) return ''; setTimeout(loadWorks); const f = S.prof, a = [f.name, f.photo, f.addr, f.kind, f.craft, f.about, S.pro.cats.length, myWorks().length], n = Math.round(a.filter(Boolean).length / a.length * 100); return `<div class="card"><p><b>${t('me_fill', { n })}</b></p><div class="prog"><i style="width:${n}%"></i></div>${ON && Z ? `<a class="btn" href="#/person/${Z.id}">${ic('eye')}${t('me_view')}</a>` : ''}</div>`; };
const meMore = () => !S.pro.on ? '' : `<h2 style="margin-top:20px">${t('me_proh')}</h2><p class="mut">${t('me_pub')}</p><label><b>${t('me_craft')}</b><input type="text" id="craft" maxlength="80" data-prof="craft" placeholder="${t('me_craft_ph')}" value="${esc(S.prof.craft)}"></label>${micB('craft')}<label class="field" style="display:block"><b>${t('me_about')}</b><textarea id="about" maxlength="1500" data-prof="about" placeholder="${t('me_about_ph')}">${esc(S.prof.about)}</textarea></label>${micB('about')}
  <h2 style="margin-top:20px">${t('me_works')}</h2><div class="photos">${myWorks().map(w => `<figure><img src="${w.thumb || w.data}" alt="${t('tb_photos')}"><input type="text" maxlength="200" data-wcap="${w.id}" aria-label="${t('me_cap')}" placeholder="${t('me_cap')}" value="${esc(w.cap)}"><button data-a="wdel" data-v="${w.id}">${t('del_photo')}</button></figure>`).join('')}</div>${myWorks().length < 12 ? `<button class="btn" data-a="pfile" data-v="work">${ic('cam')}${t('me_wadd')}</button>` : ''}`;
async function addWork(f) {
  let data, thumb; try { data = await shrink(f, 900); thumb = await shrink(f, 260); } catch (e) { return toast(t('pf_bad')); }
  if (!ON) { S.works = [...myWorks(), { id: Date.now(), data: thumb, thumb }]; if (!save()) S.works.pop(); return render(); }
  try { const id = await rpc('m_work_add', { data, thumb }); MEN.works = [...myWorks(), { id, data, thumb }]; render(); } catch (e) { if (e.st === 404) toast(t('ms_old')); else fail(e); }
}
Object.assign(A, {
  mtab: v => { MEN.tab = v; render(); },
  ask: v => { const m = MEN.full[v] || (MEN.list || []).find(x => x.id === v) || PEOPLE[v]; S.to = { id: v, name: m.name || '' }; S.draft = null; S.cart = []; save(); go('#/home'); render(); },
  toall: () => { S.to = null; if (S.draft) { delete S.draft.to; delete S.draft.toName; } save(); render(); },
  wdel: async v => { if (!ON) { S.works = myWorks().filter(w => w.id != v); save(); return render(); } try { await rpc('m_work_del', { i: +v }); MEN.works = myWorks().filter(w => w.id != v); render(); } catch (e) { fail(e); } },
  rpub: async v => { await setReq({ id: v }, 'public'); render(); },
  xget: v => { const p = PAIR[v]; if (p) { p.pc = 1; makePair(p); soft(); } }
});
document.addEventListener('input', e => { if (e.target.id === 'mfind') { MEN.q = e.target.value; menDraw(); } });
document.addEventListener('change', async e => { const i = e.target.dataset.wcap; if (!i) return; const w = myWorks().find(x => x.id == i); if (!w) return; w.cap = e.target.value.trim(); if (!ON) return save(); try { await rpc('m_work_cap', { i: +i, c: w.cap }); } catch (x) { fail(x); } });
// Отметка «был на сайте»
const seenNow = () => { if (ON && Z && CL.ready && !document.hidden) rpc('m_seen', {}).catch(() => 0); }; setInterval(seenNow, 24e4);
/* ---------- нажал на фото: оно открывается на весь экран ---------- */
let zoomBack = null;
const zoomOff = () => { const z = $('#zoom'); if (!z) return; z.remove(); if (zoomBack && zoomBack.isConnected) zoomBack.focus({ preventScroll: true }); zoomBack = null; };
function zoomOn(img) {
  zoomOff(); zoomBack = img.closest('button') || img; const w = myWorks().find(x => x.thumb === img.src), z = document.createElement('div');
  z.id = 'zoom'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-modal', 'true'); z.setAttribute('aria-label', img.alt || t('z_big'));
  z.innerHTML = `<button class="btn auto" data-a="zoomx">${ic('x')}${t('h_x')}</button><img alt="">`; z.lastChild.src = w ? w.data : img.src; z.lastChild.alt = img.alt;
  document.body.append(z); z.firstChild.focus(); history.pushState({ zoom: 1 }, ''); // кнопка «Назад» на телефоне закрывает фото
}
A.zoom = (v, b) => zoomOn(b.querySelector('img'));
A.zoomx = () => { if (history.state && history.state.zoom) history.back(); else zoomOff(); };
addEventListener('popstate', zoomOff); addEventListener('hashchange', zoomOff);
document.addEventListener('keydown', e => { if (!$('#zoom')) return; if (e.key === 'Escape') { e.stopImmediatePropagation(); A.zoomx(); } if (e.key === 'Tab') { e.preventDefault(); $('#zoom button').focus(); } }, true);
document.addEventListener('click', e => { if (e.target.closest('#zoom')) { if (!e.target.closest('button')) A.zoomx(); } else if (e.target.matches('.photos img')) zoomOn(e.target); });
