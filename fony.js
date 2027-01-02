// Фоны профиля. Новый город: положить картинку в папку fony и добавить строку в FONY.
// near: департаменты рядом, которым подходит этот фон, пока у их города нет своего. pos: какую часть картинки видно на узком телефоне.
// dep: номера департаментов. Имя города сверяется вместе с департаментом, потому что города с одинаковыми именами бывают в разных местах.
const FONY = {
  nice: { file: 'nice.webp', city: 'Nice', dep: ['06'], near: ['06'], pos: '42%', ready: true },
  paris: { file: 'paris.webp', city: 'Paris', dep: ['75'], near: ['75', '77', '78', '91', '92', '93', '94', '95'], pos: '46%', ready: true },
  'sainte-maxime': { file: 'sainte-maxime.webp', city: 'Sainte-Maxime', dep: ['83'], near: ['83'], pos: '38%', ready: true },
  marseille: { file: 'marseille.webp', city: 'Marseille', dep: ['13'], near: ['13'], pos: '66%', ready: true },
  lyon: { file: 'lyon.webp', city: 'Lyon', dep: ['69'], near: ['69'], pos: '27%', ready: true },
  toulouse: { file: 'toulouse.webp', city: 'Toulouse', dep: ['31'], near: ['31'], pos: '62%', ready: true },
  bordeaux: { file: 'bordeaux.webp', city: 'Bordeaux', dep: ['33'], near: ['33'], pos: '52%', ready: true },
  lille: { file: 'lille.webp', city: 'Lille', dep: ['59'], near: ['59', '62'], pos: '58%', ready: true },
  france: { file: 'france.svg', name: 'bg_france', ready: true }
};
Object.assign(I, {
  bg_france: ['France', 'Франция', 'Франція', 'Franța'],
  pf_h: ['Mon profil', 'Мой профиль', 'Мій профіль', 'Profilul meu'],
  pf_name: ['Votre prénom', 'Ваше имя', 'Ваше ім’я', 'Prenumele dvs.'],
  pf_noname: ['Sans nom', 'Имя не указано', 'Ім’я не вказано', 'Fără nume'],
  pf_nocity: ['Ajoutez votre ville : le fond changera tout seul.', 'Добавьте город, и фон сменится сам.', 'Додайте місто, і фон зміниться сам.', 'Adăugați orașul și fundalul se va schimba singur.'],
  pf_addr: ['Votre ville', 'Ваш город', 'Ваше місто', 'Orașul dvs.'],
  pf_see: ['Les autres voient la ville et le code postal.', 'Другие видят город и индекс.', 'Інші бачать місто та індекс.', 'Ceilalți văd orașul și codul poștal.'],
  pf_photo: ['Changer la photo', 'Сменить фото', 'Змінити фото', 'Schimbă poza'],
  pf_bg: ['Changer le fond', 'Сменить фон', 'Змінити фон', 'Schimbă fundalul'],
  pf_gal: ['Choisissez un fond', 'Выберите фон', 'Виберіть фон', 'Alegeți un fundal'],
  pf_own: ['Mettre ma propre image', 'Загрузить свой фон', 'Завантажити свій фон', 'Încarcă imaginea mea'],
  pf_back: ['Remettre le fond de ma ville', 'Вернуть фон моего города', 'Повернути фон мого міста', 'Revino la fundalul orașului meu'],
  pf_edit: ['Modifier le profil', 'Изменить профиль', 'Змінити профіль', 'Modifică profilul'],
  z_big: ['Agrandir la photo', 'Увеличить фото', 'Збільшити фото', 'Mărește poza'],
  pf_bad: ['Impossible de lire cette image. Essayez-en une autre.', 'Эта картинка не открылась. Попробуйте другую.', 'Це зображення не відкрилося. Спробуйте інше.', 'Imaginea nu s-a deschis. Încercați alta.']
});
const plain = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/^ste?[ -]/, m => m[2] === 'e' ? 'sainte-' : 'saint-').replace(/[^a-z]+/g, '-');
// Сначала город, потом регион, потом вся Франция
function cityFon(a) {
  const ok = Object.keys(FONY).filter(k => FONY[k].ready), d = a && a.dep;
  return a && (ok.find(k => FONY[k].city && plain(FONY[k].city) === plain(a.city) && (!d || FONY[k].dep.includes(d))) || ok.find(k => !FONY[k].city && FONY[k].dep && FONY[k].dep.includes(d)) || ok.find(k => (FONY[k].near || []).includes(d))) || 'france';
}
const fonUrl = k => 'fony/' + FONY[FONY[k] ? k : 'france'].file;
const fonName = k => FONY[k].city || t(FONY[k].name);
const posOf = k => FONY[k] && FONY[k].pos || '50%';
// Фон на весь экран при регистрации: город человека. Пока город не выбран: Сен-Максим
const hero = a => { const k = a ? cityFon(a) : 'sainte-maxime'; return `<div class="hero" data-fon="${k}"><img src="${fonUrl(k)}" alt="" style="object-position:${posOf(k)} center"></div>`; };
// Полоса с городом человека сверху на главной и в ленте мастера. Свой фон из профиля главнее
const cityTop = (p, inner) => { if (!p.addr) return `<div class="brand">${inner}</div>`; const k = p.bg && p.bg.key || cityFon(p.addr), own = p.bg && p.bg.own; return `<div class="ctop" data-fon="${own ? 'own' : k}"><img src="${own || fonUrl(k)}" alt="" style="object-position:${own ? '50%' : posOf(k)} 60%"><div class="brand">${inner}</div><p>${ic('pin')}${esc(p.addr.city)}</p></div>`; };
const townPic = a => { const k = cityFon(a); return k === 'france' ? '' : `<img class="tpic" src="${fonUrl(k)}" alt="" style="object-position:${posOf(k)} 10%">`; };
const initials = n => esc((n || '?').trim().slice(0, 1).toUpperCase());
function profCard(p) {
  const src = p.bg && p.bg.own ? p.bg.own : fonUrl(p.bg && p.bg.key || cityFon(p.addr));
  return `<div class="prof"><img class="cover" src="${src}" alt="">${p.photo ? `<button class="ava" data-a="zoom" aria-label="${t('z_big')}"><img src="${p.photo}" alt=""></button>` : `<div class="ava"><span>${initials(p.name)}</span></div>`}<div class="pinfo"><h1>${esc(p.name) || t('pf_noname')}</h1><p class="mut">${p.addr ? ic('pin') + esc(p.addr.city) : t('pf_nocity')}</p></div></div>`;
}
