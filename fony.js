// Фоны профиля. Новый город: положить картинку в папку fony и добавить строку в FONY.
// dep: номера департаментов. Имя города сверяется вместе с департаментом, потому что города с одинаковыми именами бывают в разных местах.
const FONY = {
  nice: { file: 'nice.webp', city: 'Nice', dep: ['06'], ready: true },
  paris: { file: 'paris.webp', city: 'Paris', dep: ['75'], ready: true },
  'sainte-maxime': { file: 'sainte-maxime.webp', city: 'Sainte-Maxime', dep: ['83'], ready: true },
  france: { file: 'france.svg', name: 'bg_france', ready: true }
};
Object.assign(I, {
  bg_france: ['France', 'Франция', 'Франція', 'Franța'],
  pf_h: ['Mon profil', 'Мой профиль', 'Мій профіль', 'Profilul meu'],
  pf_name: ['Votre prénom', 'Ваше имя', 'Ваше ім’я', 'Prenumele dvs.'],
  pf_noname: ['Sans nom', 'Имя не указано', 'Ім’я не вказано', 'Fără nume'],
  pf_nocity: ['Ajoutez votre adresse : le fond changera tout seul.', 'Добавьте адрес, и фон сменится сам.', 'Додайте адресу, і фон зміниться сам.', 'Adăugați adresa și fundalul se va schimba singur.'],
  pf_addr: ['Votre adresse', 'Ваш адрес', 'Ваша адреса', 'Adresa dvs.'],
  pf_see: ['Les autres voient seulement la ville.', 'Другие видят только город.', 'Інші бачать лише місто.', 'Ceilalți văd doar orașul.'],
  pf_photo: ['Changer la photo', 'Сменить фото', 'Змінити фото', 'Schimbă poza'],
  pf_bg: ['Changer le fond', 'Сменить фон', 'Змінити фон', 'Schimbă fundalul'],
  pf_gal: ['Choisissez un fond', 'Выберите фон', 'Виберіть фон', 'Alegeți un fundal'],
  pf_own: ['Mettre ma propre image', 'Загрузить свой фон', 'Завантажити свій фон', 'Încarcă imaginea mea'],
  pf_back: ['Remettre le fond de ma ville', 'Вернуть фон моего города', 'Повернути фон мого міста', 'Revino la fundalul orașului meu'],
  pf_edit: ['Modifier le profil', 'Изменить профиль', 'Змінити профіль', 'Modifică profilul'],
  pf_bad: ['Impossible de lire cette image. Essayez-en une autre.', 'Эта картинка не открылась. Попробуйте другую.', 'Це зображення не відкрилося. Спробуйте інше.', 'Imaginea nu s-a deschis. Încercați alta.']
});
const plain = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/^ste?[ -]/, m => m[2] === 'e' ? 'sainte-' : 'saint-').replace(/[^a-z]+/g, '-');
// Сначала город, потом регион, потом вся Франция
function cityFon(a) {
  const ok = Object.keys(FONY).filter(k => FONY[k].ready), d = a && a.dep;
  return a && (ok.find(k => FONY[k].city && plain(FONY[k].city) === plain(a.city) && (!d || FONY[k].dep.includes(d))) || ok.find(k => !FONY[k].city && FONY[k].dep && FONY[k].dep.includes(d))) || 'france';
}
const fonUrl = k => 'fony/' + FONY[FONY[k] ? k : 'france'].file;
const fonName = k => FONY[k].city || t(FONY[k].name);
const initials = n => esc((n || '?').trim().slice(0, 1).toUpperCase());
function profCard(p) {
  const src = p.bg && p.bg.own ? p.bg.own : fonUrl(p.bg && p.bg.key || cityFon(p.addr));
  return `<div class="prof"><img class="cover" src="${src}" alt=""><div class="ava">${p.photo ? `<img src="${p.photo}" alt="">` : `<span>${initials(p.name)}</span>`}</div><div class="pinfo"><h1>${esc(p.name) || t('pf_noname')}</h1><p class="mut">${p.addr ? ic('pin') + esc(p.addr.city) : t('pf_nocity')}</p></div></div>`;
}
