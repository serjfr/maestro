'use strict';
// Связь с сервером: вход по почте и паролю (код из письма один раз, при регистрации), заявки, ответы и сообщения между телефонами.
// Работает, только если в config.js указаны SB_URL и SB_KEY.
Object.assign(I, {
  wait_ans: ['Votre demande est envoyée. Les réponses apparaîtront ici.', 'Заявка отправлена. Ответы появятся здесь.', 'Заявку надіслано. Відповіді з’являться тут.', 'Cererea este trimisă. Răspunsurile vor apărea aici.'],
  new_msg: ['Nouveau', 'Новое', 'Нове', 'Nou'], see_job: ['Voir la demande', 'Открыть заявку', 'Відкрити заявку', 'Vezi cererea'],
  cl_bar: ['Version d’essai pour les amis.', 'Пробная версия для друзей.', 'Пробна версія для друзів.', 'Versiune de probă pentru prieteni.'],
  cl_note: ['Votre message arrive vraiment. Seules les phrases toutes prêtes sont traduites pour l’instant.', 'Сообщение придёт по-настоящему. Пока переводятся только готовые фразы.', 'Повідомлення прийде по-справжньому. Поки перекладаються лише готові фрази.', 'Mesajul ajunge cu adevărat. Deocamdată se traduc doar frazele gata făcute.'],
  w_h: ['Que cherchez-vous ?', 'Что вам нужно?', 'Що вам потрібно?', 'Ce căutați?'],
  w_help: ['Dites ce qui est cassé ou ce qu’il faut faire. Les artisans vous répondront.', 'Расскажите, что сломалось или что нужно сделать. Мастера вам ответят.', 'Розкажіть, що зламалося або що треба зробити. Майстри вам відповідять.', 'Spuneți ce s-a stricat sau ce trebuie făcut. Meșterii vă vor răspunde.'],
  w_pro: ['Regardez les demandes et répondez aux clients.', 'Смотрите заявки людей и отвечайте им.', 'Дивіться заявки людей і відповідайте їм.', 'Vedeți cererile oamenilor și răspundeți-le.'],
  w_both: ['Un seul compte pour tout : un artisan peut aussi demander de l’aide. Vous pouvez changer à tout moment.', 'Аккаунт один на всё: мастер тоже может попросить помощь. Поменять выбор можно в любой момент.', 'Акаунт один на все: майстер теж може попросити допомогу. Змінити вибір можна будь-коли.', 'Un singur cont pentru tot: și un meșter poate cere ajutor. Puteți schimba oricând.'],
  w_rh: ['Vous vous inscrivez pour trouver de l’aide.', 'Вы регистрируетесь, чтобы найти помощь.', 'Ви реєструєтеся, щоб знайти допомогу.', 'Vă înregistrați ca să găsiți ajutor.'], w_rp: ['Vous vous inscrivez comme artisan.', 'Вы регистрируетесь как мастер.', 'Ви реєструєтеся як майстер.', 'Vă înregistrați ca meșter.'],
  j_h: ['Entrez dans Maestro', 'Вход в Maestro', 'Вхід у Maestro', 'Intrați în Maestro'],
  j_p: ['Choisissez un mot de passe. Nous vérifions votre e-mail avec un code, une seule fois. Ensuite, vous entrez avec votre e-mail et votre mot de passe.', 'Придумайте пароль. Почту проверим кодом один раз. Потом входите по почте и паролю.', 'Придумайте пароль. Пошту перевіримо кодом один раз. Потім входьте за поштою та паролем.', 'Alegeți o parolă. Verificăm e-mailul cu un cod, o singură dată. Apoi intrați cu e-mailul și parola.'],
  n_h: ['Inscription à Maestro', 'Регистрация в Maestro', 'Реєстрація в Maestro', 'Înregistrare în Maestro'], o_p: ['Écrivez votre e-mail et votre mot de passe.', 'Напишите почту и пароль.', 'Напишіть пошту та пароль.', 'Scrieți e-mailul și parola.'],
  l_h: ['Nouveau mot de passe', 'Новый пароль', 'Новий пароль', 'Parolă nouă'], l_p: ['Choisissez un nouveau mot de passe. Nous enverrons un code par e-mail pour vérifier que c’est bien vous.', 'Придумайте новый пароль. Мы пришлём код на почту, чтобы проверить, что это вы.', 'Придумайте новий пароль. Ми надішлемо код на пошту, щоб перевірити, що це ви.', 'Alegeți o parolă nouă. Vă trimitem un cod pe e-mail ca să verificăm că sunteți dvs.'],
  j_pass: ['Mot de passe', 'Пароль', 'Пароль', 'Parola'], j_passn: ['Choisissez un mot de passe (6 caractères ou plus)', 'Придумайте пароль (6 знаков или больше)', 'Придумайте пароль (6 знаків або більше)', 'Alegeți o parolă (6 caractere sau mai mult)'],
  j_show: ['Voir le mot de passe', 'Показать пароль', 'Показати пароль', 'Arată parola'], j_hide: ['Cacher le mot de passe', 'Скрыть пароль', 'Сховати пароль', 'Ascunde parola'],
  j_reg: ['S’inscrire', 'Зарегистрироваться', 'Зареєструватися', 'Înregistrare'], j_lost: ['Mot de passe oublié ou pas encore créé', 'Забыли пароль или его ещё нет', 'Забули пароль або його ще немає', 'Ați uitat parola sau nu o aveți încă'], j_save: ['Enregistrer le mot de passe', 'Сохранить пароль', 'Зберегти пароль', 'Salvează parola'], c_ok: ['Confirmer', 'Подтвердить', 'Підтвердити', 'Confirmă'],
  e_short: ['Mot de passe : 6 caractères ou plus.', 'В пароле нужно 6 знаков или больше.', 'У паролі потрібно 6 знаків або більше.', 'Parola: 6 caractere sau mai mult.'], e_weak: ['Ce mot de passe n’a pas été accepté. Choisissez-en un autre.', 'Этот пароль не подошёл. Придумайте другой.', 'Цей пароль не підійшов. Придумайте інший.', 'Această parolă nu a fost acceptată. Alegeți alta.'],
  e_pass: ['E-mail ou mot de passe incorrect. Pas encore de mot de passe ? Appuyez sur « Mot de passe oublié ».', 'Почта или пароль не подходят. Если пароля ещё нет, нажмите «Забыли пароль».', 'Пошта або пароль не підходять. Якщо пароля ще немає, натисніть «Забули пароль».', 'E-mailul sau parola nu se potrivesc. Nu aveți încă parolă? Apăsați „Ați uitat parola”.'],
  j_name: ['Votre prénom', 'Ваше имя', 'Ваше ім’я', 'Prenumele dvs.'], j_mail: ['Votre e-mail', 'Ваша почта (email)', 'Ваша пошта (email)', 'E-mailul dvs.'],
  j_get: ['Recevoir le code', 'Получить код', 'Отримати код', 'Primește codul'], j_old: ['J’ai déjà un compte', 'У меня уже есть аккаунт', 'У мене вже є акаунт', 'Am deja cont'], j_new: ['Je suis nouveau', 'Я здесь впервые', 'Я тут уперше', 'Sunt nou aici'],
  j_see: ['Les autres voient votre prénom et votre ville. Jamais votre e-mail.', 'Другие видят ваше имя и город. Почту не видит никто.', 'Інші бачать ваше ім’я та місто. Пошту не бачить ніхто.', 'Ceilalți văd prenumele și orașul. E-mailul nu îl vede nimeni.'],
  j_ename: ['Écrivez votre prénom.', 'Напишите имя.', 'Напишіть ім’я.', 'Scrieți prenumele.'], j_email: ['Vérifiez l’adresse e-mail.', 'Проверьте адрес почты.', 'Перевірте адресу пошти.', 'Verificați adresa de e-mail.'],
  c_h: ['Code reçu par e-mail', 'Код из письма', 'Код із листа', 'Codul din e-mail'], c_sent: ['Nous avons écrit à', 'Мы написали на', 'Ми написали на', 'Am scris la'], c_spam: ['Rien reçu ? Regardez dans « Spam ».', 'Письма нет? Посмотрите в папке «Спам».', 'Листа немає? Подивіться в теці «Спам».', 'Nu a venit? Verificați în „Spam”.'],
  c_in: ['Entrer', 'Войти', 'Увійти', 'Intră'], c_again: ['Renvoyer le code', 'Прислать код ещё раз', 'Надіслати код ще раз', 'Trimite codul din nou'], c_wait: ['Nouveau code possible dans {n} s', 'Новый код можно через {n} с', 'Новий код можна через {n} с', 'Cod nou posibil peste {n} s'], c_other: ['Une autre adresse', 'Другая почта', 'Інша пошта', 'Altă adresă'],
  c_bad: ['Code faux ou trop ancien. Réessayez.', 'Код неверный или устарел. Попробуйте ещё раз.', 'Код неправильний або застарів. Спробуйте ще раз.', 'Cod greșit sau expirat. Încercați din nou.'],
  e_often: ['Trop d’essais. Attendez un peu.', 'Слишком часто. Подождите немного.', 'Занадто часто. Зачекайте трохи.', 'Prea des. Așteptați puțin.'], e_send: ['L’e-mail n’est pas parti. Réessayez plus tard.', 'Письмо не отправилось. Попробуйте позже.', 'Лист не надіслано. Спробуйте пізніше.', 'E-mailul nu a plecat. Încercați mai târziu.'],
  e_net: ['Pas de connexion. Rien n’est perdu, réessayez.', 'Нет связи. Ничего не пропало, попробуйте ещё раз.', 'Немає зв’язку. Нічого не пропало, спробуйте ще раз.', 'Fără conexiune. Nimic nu s-a pierdut, încercați din nou.'], e_fail: ['Ça n’a pas marché. Réessayez.', 'Не получилось. Попробуйте ещё раз.', 'Не вийшло. Спробуйте ще раз.', 'Nu a mers. Încercați din nou.'],
  e_gone: ['Cette demande n’est plus ouverte.', 'Эта заявка уже закрыта.', 'Ця заявка вже закрита.', 'Cererea nu mai este deschisă.'], e_out: ['Entrez à nouveau, s’il vous plaît.', 'Войдите ещё раз, пожалуйста.', 'Увійдіть ще раз, будь ласка.', 'Intrați din nou, vă rugăm.'],
  load: ['Chargement…', 'Загружаю…', 'Завантажую…', 'Se încarcă…'], my_acc: ['Mon compte', 'Мой аккаунт', 'Мій акаунт', 'Contul meu'], out: ['Sortir du compte', 'Выйти из аккаунта', 'Вийти з акаунта', 'Ieși din cont'], r_del: ['Supprimer la demande', 'Удалить заявку', 'Видалити заявку', 'Șterge cererea'], r_delq: ['Supprimer la demande et ses messages ?', 'Удалить заявку вместе с перепиской?', 'Видалити заявку разом із листуванням?', 'Ștergeți cererea și mesajele ei?'],
  j_hid: ['L’adresse exacte sera visible si le client vous choisit.', 'Точный адрес откроется, если клиент выберет вас.', 'Точна адреса відкриється, якщо клієнт обере вас.', 'Adresa exactă apare dacă clientul vă alege.'],
  data_h: ['Mes données', 'Мои данные', 'Мої дані', 'Datele mele'],
  d_title: ['Qui sommes-nous et vos données', 'Кто мы и ваши данные', 'Хто ми та ваші дані', 'Cine suntem și datele dvs.'],
  d_us: ['Qui s’occupe du site', 'Кто ведёт сайт', 'Хто веде сайт', 'Cine se ocupă de site'],
  d_try: ['C’est une version d’essai', 'Это пробная версия', 'Це пробна версія', 'Este o versiune de probă'],
  d_try_p: ['Le site est gratuit et réservé aux amis et aux testeurs. Il peut y avoir des erreurs ou des pauses. Dans les demandes et les messages, n’écrivez rien de secret : codes, mots de passe, documents.', 'Сайт бесплатный, он для друзей и тех, кто помогает его проверять. Возможны ошибки и перерывы. Не пишите в заявках и сообщениях ничего секретного: коды, пароли, документы.', 'Сайт безкоштовний, він для друзів і тих, хто допомагає його перевіряти. Можливі помилки та перерви. Не пишіть у заявках і повідомленнях нічого секретного: коди, паролі, документи.', 'Site-ul este gratuit și destinat prietenilor și celor care îl testează. Pot apărea erori sau pauze. În cereri și mesaje nu scrieți nimic secret: coduri, parole, documente.'],
  d_why: ['Pourquoi', 'Зачем это нужно', 'Навіщо це потрібно', 'De ce'],
  d_why_l: ['E-mail : pour vous envoyer le code et ouvrir votre compte.|Prénom, ville, langues : pour que les gens sachent à qui ils écrivent.|Demandes et messages : pour les transmettre aux autres téléphones.|Nous ne vendons pas vos données.', 'Почта: чтобы прислать код и открыть ваш аккаунт.|Имя, город, языки: чтобы люди знали, кому пишут.|Заявки и сообщения: чтобы они доходили до других телефонов.|Мы не продаём ваши данные.', 'Пошта: щоб надіслати код і відкрити ваш акаунт.|Ім’я, місто, мови: щоб люди знали, кому пишуть.|Заявки та повідомлення: щоб вони доходили до інших телефонів.|Ми не продаємо ваші дані.', 'E-mailul: pentru a vă trimite codul și a deschide contul.|Prenumele, orașul, limbile: pentru ca oamenii să știe cui scriu.|Cererile și mesajele: pentru a ajunge pe alte telefoane.|Nu vindem datele dvs.'],
  d_ask: ['Vous n’arrivez pas à entrer ? Écrivez-nous depuis l’adresse de votre compte et demandez de le supprimer :', 'Не получается войти? Напишите нам с почты вашего аккаунта и попросите его удалить:', 'Не виходить увійти? Напишіть нам із пошти вашого акаунта й попросіть його видалити:', 'Nu reușiți să intrați? Scrieți-ne de pe adresa contului și cereți ștergerea lui:'],
  d_keep: ['Ce que le site garde', 'Что сохраняет сайт', 'Що зберігає сайт', 'Ce păstrează site-ul'],
  d_keep_l: ['Votre e-mail et votre prénom.|Votre mot de passe, sous forme chiffrée : personne ne peut le lire.|Votre photo, votre ville, votre adresse et vos langues, si vous les ajoutez.|Vos demandes : texte, photos, adresse.|Vos réponses, messages et avis.', 'Почту и имя.|Пароль в зашифрованном виде: прочитать его не может никто.|Фото, город, адрес и языки, если вы их добавили.|Ваши заявки: текст, фото, адрес.|Ваши ответы, сообщения и отзывы.', 'Пошту та ім’я.|Пароль у зашифрованому вигляді: прочитати його не може ніхто.|Фото, місто, адресу й мови, якщо ви їх додали.|Ваші заявки: текст, фото, адресу.|Ваші відповіді, повідомлення та відгуки.', 'E-mailul și prenumele.|Parola, în formă criptată: nimeni nu o poate citi.|Poza, orașul, adresa și limbile, dacă le-ați adăugat.|Cererile: text, poze, adresă.|Răspunsurile, mesajele și recenziile.'],
  d_who: ['Qui voit quoi', 'Кто что видит', 'Хто що бачить', 'Cine ce vede'],
  d_who_l: ['E-mail : aucun autre utilisateur.|Demande ouverte : toutes les personnes inscrites, avec la ville et le prénom, sans l’adresse exacte.|Adresse exacte : seulement l’artisan que vous choisissez.|Messages : seulement vous et votre interlocuteur.|Le responsable du site d’essai a un accès technique à la base pour réparer les pannes.', 'Почту: никто из других пользователей.|Открытую заявку: все, кто зарегистрировался, с городом и именем, без точного адреса.|Точный адрес: только мастер, которого вы выбрали.|Сообщения: только вы и ваш собеседник.|У владельца пробного сайта есть технический доступ к базе, чтобы чинить поломки.', 'Пошту: ніхто з інших користувачів.|Відкриту заявку: усі, хто зареєструвався, з містом та ім’ям, без точної адреси.|Точну адресу: лише майстер, якого ви обрали.|Повідомлення: лише ви та ваш співрозмовник.|Власник пробного сайту має технічний доступ до бази, щоб лагодити поломки.', 'E-mailul: niciun alt utilizator.|Cererea deschisă: toți cei înscriși, cu orașul și prenumele, fără adresa exactă.|Adresa exactă: doar meșterul ales.|Mesajele: doar dvs. și interlocutorul.|Responsabilul site-ului de probă are acces tehnic la bază pentru reparații.'],
  d_where: ['Où sont les données', 'Где лежат данные', 'Де лежать дані', 'Unde sunt datele'],
  d_where_l: ['Base de données : Supabase, serveur à Paris. Il voit votre adresse IP.|E-mails avec le code : Gmail (Google).|Pages du site : GitHub, qui voit votre adresse IP.|Adresse que vous tapez : service d’adresses de l’État français.|Dictée vocale : votre navigateur ou son éditeur.|Pas de publicité, pas de suivi.', 'База: Supabase, сервер в Париже. Он видит ваш IP-адрес.|Письма с кодом: Gmail (Google).|Страницы сайта: GitHub, он видит ваш IP-адрес.|Адрес, который вы пишете: государственная служба адресов Франции.|Голосовой ввод: ваш браузер или его разработчик.|Рекламы и слежки нет.', 'База: Supabase, сервер у Парижі. Він бачить вашу IP-адресу.|Листи з кодом: Gmail (Google).|Сторінки сайту: GitHub, він бачить вашу IP-адресу.|Адреса, яку ви пишете: державна служба адрес Франції.|Голосове введення: ваш браузер або його розробник.|Реклами та стеження немає.', 'Baza de date: Supabase, server la Paris. Vede adresa dvs. IP.|E-mailurile cu cod: Gmail (Google).|Paginile site-ului: GitHub, care vă vede adresa IP.|Adresa pe care o scrieți: serviciul de adrese al statului francez.|Dictarea vocală: browserul sau producătorul lui.|Fără reclame, fără urmărire.'],
  d_del: ['Comment tout supprimer', 'Как всё удалить', 'Як усе видалити', 'Cum ștergeți tot'],
  d_del_p: ['Entrez dans votre compte et ouvrez cette page. Le bouton « Supprimer mon compte et tout » efface tout de suite votre e-mail, votre profil, vos demandes, vos photos et toutes vos conversations, aussi chez l’autre personne. Les copies techniques de l’hébergeur peuvent rester un peu plus longtemps.', 'Войдите в аккаунт и откройте эту страницу. Кнопка «Удалить аккаунт и всё моё» сразу стирает вашу почту, профиль, заявки, фото и всю переписку, у собеседника тоже. Технические копии у хостинга могут храниться немного дольше.', 'Увійдіть в акаунт і відкрийте цю сторінку. Кнопка «Видалити акаунт і все моє» одразу стирає вашу пошту, профіль, заявки, фото й усе листування, у співрозмовника теж. Технічні копії в хостингу можуть зберігатися трохи довше.', 'Intrați în cont și deschideți această pagină. Butonul „Șterge contul și tot” șterge imediat e-mailul, profilul, cererile, pozele și toate conversațiile, și la interlocutor. Copiile tehnice ale găzduirii pot rămâne puțin mai mult.'],
  d_login: ['Entrez dans votre compte pour voir ou supprimer vos données.', 'Войдите в аккаунт, чтобы скачать или удалить данные.', 'Увійдіть в акаунт, щоб завантажити або видалити дані.', 'Intrați în cont pentru a descărca sau șterge datele.'],
  d_get: ['Télécharger mes données', 'Скачать мои данные', 'Завантажити мої дані', 'Descarcă datele mele'], d_kill: ['Supprimer mon compte et tout', 'Удалить аккаунт и всё моё', 'Видалити акаунт і все моє', 'Șterge contul și tot'], d_killq: ['Tout effacer pour toujours ? On ne pourra pas revenir en arrière.', 'Стереть всё навсегда? Вернуть будет нельзя.', 'Стерти все назавжди? Повернути буде не можна.', 'Ștergeți tot definitiv? Nu se poate reveni.'], d_gone: ['Tout est effacé.', 'Всё удалено.', 'Усе видалено.', 'Totul este șters.'],
  d_local: ['Version sans serveur : tout reste dans ce navigateur. Pour effacer : « Moi », puis « Effacer mes données de test ».', 'Версия без сервера: всё остаётся в этом браузере. Стереть: «Я», потом «Стереть мои пробные данные».', 'Версія без сервера: усе лишається в цьому браузері. Стерти: «Я», потім «Стерти мої пробні дані».', 'Versiune fără server: totul rămâne în acest browser. Pentru ștergere: „Eu”, apoi „Șterge datele mele de test”.']
});
const ON = !!(SB_URL && SB_KEY), SKEY = KEY + '-login';
let Z = null;                       // вход: { a, r, exp, id, mail }
try { Z = JSON.parse(localStorage.getItem(SKEY) || 'null'); } catch (e) { /* без хранилища вход не запомнится */ }
const was = v => { try { if (v === 1) localStorage.setItem(SKEY + '-was', '1'); else if (v === 0) localStorage.removeItem(SKEY + '-was'); return !!localStorage.getItem(SKEY + '-was'); } catch (e) { return false; } };
const keep = z => { Z = z; if (z) was(1); try { z ? localStorage.setItem(SKEY, JSON.stringify(z)) : localStorage.removeItem(SKEY); } catch (e) { /* вход до закрытия страницы */ } };
const CL = { ids: {}, feed: null, photos: {}, last: 0, rev: '', ready: false, sent: '', step: 'who', role: '', mail: '', name: '', pass: '', got: null, mode: Z || was() ? 'old' : 'new', to: '', again: 0, prof: '' };
const fromAuth = j => ({ a: j.access_token, r: j.refresh_token, exp: Date.now() + (j.expires_in - 60) * 1000, id: j.user.id, mail: j.user.email });
async function http(path, body, token, method) {
  let r; try { r = await fetch(SB_URL + path, { method: method || 'POST', headers: { apikey: SB_KEY, 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: JSON.stringify(body || {}) }); } catch (e) { throw { net: 1 }; }
  const s = await r.text(); let j = null; try { j = s ? JSON.parse(s) : null; } catch (e) { /* ответ не JSON */ }
  if (!r.ok) throw { st: r.status, code: j && (j.error_code || j.code), msg: j && (j.msg || j.message) }; return j;
}
// Ключ входа живёт час, потом обновляется сам. Две вкладки делают это по очереди.
async function token(force) {
  if (!Z) throw { st: 401 };
  if (!force && Date.now() < Z.exp) return Z.a;
  const old = Z.a, work = async () => {
    try { const q = JSON.parse(localStorage.getItem(SKEY) || 'null'); if (q && q.a !== old && Date.now() < q.exp) { Z = q; return Z.a; } } catch (e) { /* читать нечего */ }
    try { keep(fromAuth(await http('/auth/v1/token?grant_type=refresh_token', { refresh_token: Z.r }))); } catch (e) { if (e.net || e.st >= 500 || e.st === 429) throw e; drop(); toast(t('e_out')); throw { st: 401, out: 1 }; }
    return Z.a;
  };
  return navigator.locks ? navigator.locks.request(SKEY, work) : work();
}
async function rpc(fn, args) {
  const a = await token();
  try { return await http('/rest/v1/rpc/' + fn, args, a); } catch (e) {
    if (e.code === '42501' && e.msg === 'login') { drop(); toast(t('e_out')); throw { st: 401, out: 1 }; } // аккаунт удалён на другом телефоне
    if (e.st !== 401) throw e; return http('/rest/v1/rpc/' + fn, args, await token(true));
  }
}
const fail = e => { if (!e || e.out) return false; console.warn('сервер:', e); toast(t(e.net ? 'e_net' : e.code === '54000' ? 'e_often' : 'e_fail')); return false; };
function drop() { keep(null); const { lang, look } = S; S = Object.assign(fresh(), { lang, look }); Object.keys(PEOPLE).forEach(k => delete PEOPLE[k]); Object.assign(CL, { feed: null, photos: {}, last: 0, rev: '', ready: false, step: 'who', role: '', mode: was() ? 'old' : 'new', pass: '', got: null, prof: '' }); save(); render(); }

/* ---------- данные с сервера: лишнее и непонятное отбрасываем ---------- */
const okK = k => { const a = [].concat(k || []); return a.length && a.every(x => typeof x === 'string' && Object.hasOwn(I, x)) ? a : null; };
const clean = r => { const cat = Object.hasOwn(CATS, r.cat) ? r.cat : 'other'; return { ...r, cat, pb: Object.hasOwn(NAMES, r.pb) && NAMES[r.pb][0] === cat ? r.pb : '', ans: r.ans && typeof r.ans === 'object' ? r.ans : {}, when: ['today', 'week', 'month', 'date'].includes(r.when) ? r.when : '', text: r.text || '', photos: CL.photos[r.id] || [] }; };
const human = p => ({ name: p.name || '', native: p.native, fluent: Array.isArray(p.fluent) ? p.fluent : [], city: p.city || '', dep: p.dep, lat: p.lat, lon: p.lon, photo: /^data:image\//.test(p.photo) ? p.photo.replace(/"/g, '') : '', real: 1 });
function takeMsgs(list) {
  let n = 0;
  for (const m of list) {
    CL.last = Math.max(CL.last, m.id); const c = S.chats[m.chat]; if (!c || c.msgs.some(x => x.id === m.id)) continue;
    const k = okK(m.k), i = m.my ? c.msgs.findIndex(x => x.wait && x.text === m.text && JSON.stringify(x.k || null) === JSON.stringify(k)) : -1, o = { id: m.id, my: m.my ? 1 : 0, text: m.text, lang: LANGS.includes(m.lang) ? m.lang : S.native, ...(k ? { k } : {}) };
    if (i >= 0) c.msgs[i] = o; else { const w = c.msgs.findIndex(x => x.wait); w < 0 ? c.msgs.push(o) : c.msgs.splice(w, 0, o); }
    n++;
  }
  return n;
}
const seen = () => { try { return JSON.parse(localStorage.getItem(SKEY + '-seen') || '{}'); } catch (e) { return {}; } };
function marks() {
  const s = seen(), here = location.hash.startsWith('#/chat/') && !document.hidden ? location.hash.split('/')[2] : '';
  for (const id in S.chats) { const c = S.chats[id], l = c.msgs.filter(m => !m.my && m.id).pop(); if (l && id === here && s[id] !== l.id) { s[id] = l.id; try { localStorage.setItem(SKEY + '-seen', JSON.stringify(s)); } catch (e) { /* пометки не сохранятся */ } } c.fresh = !!l && (s[id] || 0) < l.id; }
}
async function loadAll() {
  const [j, p] = [await rpc('m_load'), await rpc('m_pulse', { after: 0 })], auto = Object.fromEntries(Object.entries(S.chats).map(([k, c]) => [k, c.auto])), wait = Object.fromEntries(Object.entries(S.chats).map(([k, c]) => [k, c.msgs.filter(m => m.wait)]));
  S.reqs = j.reqs.map(clean); S.chats = {};
  for (const c of j.chats) { PEOPLE[c.other.id] = human(c.other); S.chats[c.id] = { pid: c.other.id, rid: c.req, client: c.client, auto: auto[c.id] !== false, r: { ...clean(c.r), addrTxt: c.r.addr || '' }, msgs: wait[c.id] || [] }; }
  CL.last = 0; let list = p.msgs; while (list.length) { takeMsgs(list); list = list.length < 1000 ? [] : (await rpc('m_pulse', { after: CL.last })).msgs; }
  CL.rev = p.rev; CL.ready = true; marks(); save();
}
// Профиль хранится на сервере: на другом телефоне он тот же
const profNow = () => ({ name: S.prof.name, native: S.native, fluent: S.fluent, photo: S.prof.photo, mine: { addr: S.prof.addr, bg: S.prof.bg, pro: S.pro, learning: S.learning, look: S.look } });
async function loadMe() {
  const m = await rpc('m_me', {});
  if (m.native || m.name) { const x = m.mine || {}; S.native = LANGS.includes(m.native) ? m.native : S.native || S.lang; S.fluent = m.fluent || []; S.learning = x.learning || []; S.prof = { name: m.name, addr: x.addr || null, photo: m.photo || '', bg: x.bg || null }; if (x.pro) S.pro = x.pro; if (x.look) S.look = x.look; }
  if (CL.name && !S.prof.name) S.prof.name = CL.name;
  if (!S.native) S.native = S.lang; CL.prof = m.native || m.name ? JSON.stringify(profNow()) : ''; if (CL.role) S.pro.on = CL.role === 'pro'; save();
}
let profT;
const saveMe = async () => { const s = JSON.stringify(profNow()); if (!Z || !CL.ready || !S.prof.name || s === CL.prof) return; /* без имени не сохраняем: вторая вкладка стёрла бы имя */ try { await rpc('m_me', { d: JSON.parse(s) }); CL.prof = s; } catch (e) { fail(e); } };
const typing = () => { const e = document.activeElement; return e && /^(INPUT|TEXTAREA)$/.test(e.tagName) && $('#app').contains(e); };
// Обновить страницу и не потерять то, что человек сейчас пишет
function soft() {
  const e = document.activeElement, id = typing() ? e.id : '', f = id && { v: e.value, a: e.selectionStart, b: e.selectionEnd }, ms = $('#msg'), mv = ms && ms.value, rv = $('#review') && $('#review').value, st = stars;
  const end = innerHeight + scrollY > document.body.scrollHeight - 220; render(); if (mv && $('#msg')) $('#msg').value = mv; if (rv && $('#review')) { $('#review').value = rv; A.star(st); }
  const n = id && document.getElementById(id); if (n) { n.value = f.v; n.focus({ preventScroll: true }); try { n.setSelectionRange(f.a, f.b); } catch (x) { /* у этого поля нет курсора */ } }
  if (end && location.hash.startsWith('#/chat/')) scrollTo(0, document.body.scrollHeight);
}
const LIVE = ['reqs', 'req', 'msgs', 'chat', 'pro', 'job'];
let pulsing = false, tick = 0;
async function pulse() {
  if (!ON || !Z || !CL.ready || pulsing || document.hidden) return; pulsing = true;
  try {
    const p = await rpc('m_pulse', { after: CL.last }), route = location.hash.split('/')[1] || ''; let ch = p.rev !== CL.rev || p.msgs.some(m => !S.chats[m.chat]);
    if (ch) { await loadAll(); } else if (takeMsgs(p.msgs)) { marks(); save(); ch = true; }
    if (route === 'pro' && ++tick % 3 === 0) { const a = JSON.stringify(CL.feed); CL.feed = (await rpc('m_feed')).map(clean); ch = ch || a !== JSON.stringify(CL.feed) && !typing(); }
    if (ch && LIVE.includes(route) && !(typing() && !['msg', 'review'].includes(document.activeElement.id))) soft(); else if (ch) $$nav();
  } catch (e) { if (!e.net && !e.out) console.warn('сервер:', e); } finally { pulsing = false; }
}
const $$nav = () => document.querySelectorAll('#nav a').forEach(a => { const d = a.querySelector('.dot'); if (d) d.remove(); a.insertAdjacentHTML('beforeend', badge(a.getAttribute('href').slice(2))); });
async function start() {
  try { await loadMe(); await loadAll(); await saveMe(); render(); } catch (e) { fail(e); if (Z) setTimeout(() => { if (Z && !CL.ready) start(); }, 5000); }
}
async function photosOf(id, n) { if (!n || CL.photos[id]) return; CL.photos[id] = []; try { CL.photos[id] = (await rpc('m_photos', { i: id })).filter(p => /^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(p)); const r = S.reqs.find(x => x.id === id); if (r) r.photos = CL.photos[id]; soft(); } catch (e) { delete CL.photos[id]; } }

function dataPage() {
  const ul = k => `<h2 style="margin-top:20px">${t(k)}</h2><ul class="data">${t(k + '_l').split('|').map(x => `<li>${x}</li>`).join('')}</ul>`;
  const head0 = `${backB(Z || !ON ? '#/me' : '#/home')}<div class="qh"><h1>${t('d_title')}</h1></div>`;
  if (!ON) return `${head0}<p>${t('d_local')}</p>`;
  const h = k => `<h2 style="margin-top:20px">${t(k)}</h2>`, mail = SITE_MAIL ? `<a href="mailto:${esc(SITE_MAIL)}">${esc(SITE_MAIL)}</a>` : '';
  return `${head0}${OWNER_NAME ? `${h('d_us')}<p><b>${esc(OWNER_NAME)}</b>${mail ? '<br>' + mail : ''}</p>` : ''}${h('d_try')}<p>${t('d_try_p')}</p>${ul('d_keep')}${ul('d_why')}${ul('d_who')}${ul('d_where')}<h2 style="margin-top:20px">${t('d_del')}</h2><p>${t('d_del_p')}</p>${Z ? `<button class="btn" data-a="dget">${ic('list')}${t('d_get')}</button><button class="btn red" data-a="dkill">${ic('x')}${t('d_kill')}</button>` : `<p class="hint">${t('d_login')}</p>`}${mail ? `<p>${t('d_ask')} ${mail}</p>` : ''}`;
}

if (ON) {
  I.test_bar = I.cl_bar; I.chat_note = I.cl_note; I.legal_d = ['Données gardées, accès et suppression : page « Mes données ».', 'Какие данные хранятся, кто их видит и как удалить: страница «Мои данные».', 'Які дані зберігаються, хто їх бачить і як видалити: сторінка «Мої дані».', 'Ce date se păstrează, cine le vede și cum se șterg: pagina „Datele mele”.'];
  Object.keys(PEOPLE).forEach(k => delete PEOPLE[k]);
  const baseSave = save;
  save = () => { // фото с сервера в память телефона не пишем
    const full = S.reqs; S.reqs = Z ? [] : full; const ch = S.chats; if (Z) S.chats = {}; const r = baseSave(); S.reqs = full; S.chats = ch;
    if (CL.ready) { clearTimeout(profT); profT = setTimeout(saveMe, 1200); } return r;
  };
  gate = r => ['join', 'loading', 'name'].includes(r) && Z && CL.ready && S.prof.name ? 'home' : ['lang', 'how', 'legal', 'data', 'gas'].includes(r) ? r : !Z ? 'join' : !CL.ready ? 'loading' : !S.prof.name ? 'name' : r;
  badge = h => { const n = h === 'msgs' ? Object.values(S.chats).filter(c => c.fresh).length : 0; return n ? `<b class="dot">${n}</b>` : ''; };
  amClient = c => c.client;
  answers = r => Object.values(S.chats).filter(c => c.rid === r.id).map(c => ({ p: c.pid, d: dist(r.addr, PEOPLE[c.pid]), m: c.msgs.find(m => !m.my) || { text: '' } })).sort((a, b) => (a.d ?? 9e9) - (b.d ?? 9e9));
  orders = () => (CL.feed || []).map(r => ({ ...r, real: 1 }));
  leave = () => `<h2 style="margin-top:20px">${t('my_acc')}</h2><p class="mut">${esc(Z && Z.mail)}</p><button class="btn" data-a="out">${ic('x')}${t('out')}</button>`;
  publish = async list => { try { for (const r of list) { const k = JSON.stringify({ ...r, id: 0 }); r.id = CL.ids[k] = CL.ids[k] || crypto.randomUUID(); } for (const r of list) { await rpc('m_req_add', { r: { ...r, lang: S.lang } }); CL.photos[r.id] = r.photos; } CL.ids = {}; await loadAll(); return true; } catch (e) { return fail(e); } };
  setReq = async (r, act, who, rev) => { if (busy) return false; busy = true; try { await rpc('m_req_set', { i: r.id, act, who: who || null, rev: rev || null }); await loadAll(); return true; } catch (e) { return fail(e); } finally { busy = false; } };
  post = async (id, m) => {
    const c = S.chats[id]; if (!c) return; const o = { my: 1, lang: S.lang, wait: 1, text: '', ...m, ...(m.k ? { k: [].concat(m.k) } : {}) }; c.msgs.push(o); render(); scrollTo(0, document.body.scrollHeight);
    try { await rpc('m_send', { c: id, text: o.text, k: o.k || null, lang: o.lang }); await pulse(); if (o.wait && S.chats[id].msgs.includes(o)) { await new Promise(r => setTimeout(r, 600)); pulse(); } }
    catch (e) { const q = S.chats[id]; if (q) q.msgs = q.msgs.filter(x => x !== o); fail(e); soft(); if (o.text && $('#msg') && !$('#msg').value) $('#msg').value = o.text; }
  };
  const codeB = () => { const s = Math.ceil((CL.again - Date.now()) / 1000); return `<button class="btn" id="again" data-a="jagain" ${s > 0 ? 'disabled' : ''}>${ic('send')}<span>${s > 0 ? t('c_wait', { n: s }) : t('c_again')}</span></button>`; };
  Object.assign(P, {
    loading: () => `<p style="text-align:center;margin-top:60px">${t('load')}</p>`,
    join() {
      const top = `<div class="brand"><span>Maestro</span><a class="btn auto" style="margin:0;font-size:16px" href="#/lang">${ic('lang')}${LANG_NAMES[S.lang]}</a></div>`, foot = `<div class="links"><a href="#/how">${t('how')}</a><a href="#/legal">${t('legal')}</a></div>`;
      const choice = (v, i, h, p) => `<button class="choice" data-a="jwho" data-v="${v}">${ic(i)}<span><b>${t(h)}</b>${t(p)}</span></button>`;
      if (CL.step === 'who') return `${top}<div class="qh"><h1>${t('w_h')}</h1>${hear([t('w_h'), t('i_need'), t('i_am_pro'), t('w_both')].join('. '))}</div>${choice('help', 'chat', 'i_need', 'w_help')}${choice('pro', 'other', 'i_am_pro', 'w_pro')}<p class="mut">${t('w_both')}</p><button class="btn" data-a="jwho" data-v="">${ic('me')}${t('j_old')}</button><a class="btn" href="#/data">${ic('lock')}${t('d_title')}</a>${foot}`;
      const pass = k => `<div class="field"><label><b>${t(k)}</b><input type="password" id="jpass" maxlength="72" autocomplete="${k === 'j_pass' ? 'current' : 'new'}-password" autocapitalize="none" spellcheck="false" value="${esc(CL.pass)}"></label><button class="btn" data-a="jshow">${ic('eye')}<span>${t('j_show')}</span></button></div>`, warn = '<div class="warn" id="jerr" role="alert"></div>';
      if (CL.step === 'pass') return `${top}<div class="qh"><h1>${t('l_h')}</h1>${hear(t('l_h'))}</div>${pass('j_passn')}${warn}<button class="btn main" data-a="jsave">${ic('ok')}${t('j_save')}</button>`;
      if (CL.step === 'code') return `${top}<div class="qh"><h1>${t('c_h')}</h1>${hear(t('c_h'))}</div><p>${t('c_sent')} <b>${esc(CL.mail)}</b></p><div class="field"><input type="text" id="code" inputmode="numeric" autocomplete="one-time-code" maxlength="20" aria-label="${t('c_h')}"></div><div class="warn" id="jerr" role="alert"></div>
        <button class="btn main" data-a="jcode">${ic('ok')}${t('c_ok')}</button><p class="mut">${t('c_spam')}</p>${codeB()}<button class="btn" data-a="jback">${ic('back')}${t('c_other')}</button>`;
      const o = CL.mode === 'old', l = CL.mode === 'lost', h = t(o ? 'j_h' : l ? 'l_h' : 'n_h'), p = t(o ? 'o_p' : l ? 'l_p' : 'j_p');
      return `${top}<button class="btn auto" data-a="jfirst" style="display:inline-flex">${ic('back')}${t('back')}</button><div class="qh"><h1>${h}</h1>${hear(h + '. ' + p)}</div>${CL.mode === 'new' && CL.role ? `<p><b>${t(CL.role === 'pro' ? 'w_rp' : 'w_rh')}</b></p>` : ''}<p>${p}</p>${CL.mode !== 'new' ? '' : `<div class="field"><label><b>${t('j_name')}</b><input type="text" id="jname" maxlength="40" autocomplete="given-name" value="${esc(CL.name)}"></label></div>`}
        <div class="field"><label><b>${t('j_mail')}</b><input type="email" id="jmail" maxlength="200" autocomplete="username" inputmode="email" value="${esc(CL.mail)}"></label></div>${pass(o ? 'j_pass' : 'j_passn')}${warn}
        ${o ? `<button class="btn main" data-a="jlogin">${ic('ok')}${t('c_in')}</button><button class="btn" data-a="jmode" data-v="lost">${ic('lock')}${t('j_lost')}</button>` : `<button class="btn main" data-a="jget">${ic('send')}${t(l ? 'j_get' : 'j_reg')}</button>`}<button class="btn" data-a="jmode" data-v="${o ? 'new' : 'old'}">${ic('me')}${t(o ? 'j_new' : 'j_old')}</button>${CL.mode === 'new' ? `<p class="mut">${t('j_see')}</p>` : ''}<a class="btn" href="#/data">${ic('lock')}${t('d_title')}</a>${foot}`;
    },
    name: () => `<h1>${t('j_name')}</h1><div class="field"><input type="text" id="jname" maxlength="40" autocomplete="given-name" aria-label="${t('j_name')}"></div><div class="warn" id="jerr" role="alert"></div><button class="btn main" data-a="jname">${ic('ok')}${t('next')}</button>`,
    job(id) {
      const c = Object.values(S.chats).find(x => x.rid === id && !x.client), r = (CL.feed || []).find(x => x.id === id) || c && c.r; if (!r) return CL.feed ? `${backB('#/pro')}<p>${t('e_gone')}</p>` : P.loading();
      const u = c ? PEOPLE[c.pid] : r, d = dist(S.pro.addr || S.prof.addr, u); photosOf(id, r.np);
      return `${backB('#/pro')}<h1>${title(r)}</h1>${r.pb ? `<p class="mut">${t('c_' + r.cat)}</p>` : ''}<div class="card">${r.text ? `<p class="mut">${t('client_said')}</p><p class="big">«${esc(r.text)}»</p>` : ''}${ansHtml(r)}<p class="mut">${esc(u.name) || t('pf_noname')} · ${esc(r.city)}${d == null ? '' : ' · ' + t('km', { n: d })}${whenTxt(r) ? ' · ' + whenTxt(r) : ''}</p>${r.addrTxt ? `<p>${ic('pin')}<b>${esc(r.addrTxt)}</b></p>` : `<p class="mut">${t('j_hid')}</p>`}${(CL.photos[id] || []).length ? `<div class="photos">${CL.photos[id].map(p => `<figure><img src="${p}" alt="${t('photos')}"></figure>`).join('')}</div>` : ''}${r.review ? `<p><b>${t('stars', { n: r.review.n })}</b> ${esc(r.review.text)}</p>` : ''}</div><button class="btn main" data-a="janswer" data-v="${id}">${ic('chat')}${t(c || r.chat ? 'write' : 'answer')}</button>`;
    }
  });
  const req0 = P.req, pro0 = P.pro;
  P.req = id => { const r = S.reqs.find(x => x.id === id); if (r) photosOf(id, r.np); return req0(id) + (r ? `<button class="btn" data-a="rdel" data-v="${id}">${ic('x')}${t('r_del')}</button>` : ''); };
  P.pro = () => { if (!S.pro.addr && S.prof.addr) S.pro.addr = S.prof.addr; if (!CL.feed) rpc('m_feed').then(f => { CL.feed = f.map(clean); soft(); }, fail); return pro0(); };
  const err = k => { const e = $('#jerr'); if (e) e.textContent = k ? t(k) : ''; else if (k) toast(t(k)); };
  const sendCode = async () => {
    if (busy) return false; busy = true;
    try { await http('/auth/v1/otp', { email: CL.mail, create_user: true }); CL.again = Date.now() + 60000; CL.to = CL.mail; return true; }
    catch (e) { console.warn('код:', e); err(e.net ? 'e_net' : e.st === 429 ? 'e_often' : e.code === 'email_address_invalid' || e.code === 'validation_failed' ? 'j_email' : 'e_send'); return false; } finally { busy = false; }
  };
  const readMail = () => { const m = $('#jmail').value.trim().toLowerCase(); err(''); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) { err('j_email'); $('#jmail').focus(); return false; } CL.mail = m; return true; };
  const enter = async z => { keep(z); Object.assign(CL, { step: 'who', pass: '', got: null }); render(); await start(); const h = location.hash, r = CL.role; CL.role = ''; jobsOpen = S.pro.on && !S.pro.cats.length; go(r || !h || ['#/lang', '#/home'].includes(h) ? S.pro.on ? '#/pro' : '#/home' : h); render(); };
  // Почта подтверждена кодом: сохраняем пароль и только потом впускаем. Не сохранился: человек повторяет на месте, новый код не нужен.
  const setPass = async () => {
    if (busy) return; busy = true;
    try { await http('/auth/v1/user', { password: CL.pass }, CL.got.a, 'PUT'); } catch (e) {
      if (e.code !== 'same_password') { busy = false; console.warn('пароль:', e); CL.step = e.st === 401 || e.st === 403 ? 'mail' : 'pass'; render(); return err(e.net ? 'e_net' : e.st === 429 ? 'e_often' : e.st === 400 || e.st === 422 ? 'e_weak' : 'e_fail'); }
    }
    busy = false; await enter(CL.got);
  };
  Object.assign(A, {
    jwho: v => { CL.role = v; CL.mode = !v || was() ? 'old' : 'new'; CL.step = 'mail'; render(); scrollTo(0, 0); },
    jfirst: () => { CL.step = 'who'; CL.pass = ''; render(); },
    jmode: v => { CL.mail = $('#jmail').value.trim(); if ($('#jname')) CL.name = $('#jname').value.trim(); CL.pass = ''; CL.mode = v; render(); },
    jshow: (v, b) => { const i = $('#jpass'), on = i.type === 'password'; i.type = on ? 'text' : 'password'; b.lastElementChild.textContent = t(on ? 'j_hide' : 'j_show'); },
    jlogin: async () => {
      if (!readMail()) return; CL.pass = $('#jpass').value; if (!CL.pass) { err('e_pass'); return $('#jpass').focus(); } if (busy) return; busy = true;
      try { const z = fromAuth(await http('/auth/v1/token?grant_type=password', { email: CL.mail, password: CL.pass })); busy = false; CL.name = ''; await enter(z); } catch (e) { busy = false; console.warn('вход:', e); err(e.net ? 'e_net' : e.st === 429 ? 'e_often' : e.st === 400 ? 'e_pass' : 'e_fail'); }
    },
    jget: async () => {
      const n = $('#jname'); err(''); if (n) { CL.name = n.value.trim(); if (!CL.name) { err('j_ename'); return n.focus(); } } else CL.name = '';
      if (!readMail()) return; const same = CL.mail === CL.to && CL.again > Date.now(); CL.pass = $('#jpass').value; if ([...CL.pass].length < 6) { err('e_short'); return $('#jpass').focus(); }
      if (same || await sendCode()) { CL.step = 'code'; render(); $('#code').focus(); }
    },
    jsave: async () => { CL.pass = $('#jpass').value; err(''); if ([...CL.pass].length < 6) { err('e_short'); return $('#jpass').focus(); } await setPass(); },
    jagain: async () => { err(''); if (CL.again <= Date.now() && await sendCode()) render(); },
    jback: () => { CL.step = 'mail'; render(); },
    jcode: async () => {
      const c = $('#code').value.replace(/\D/g, ''); err(''); if (c.length < 6) { err('c_bad'); return $('#code').focus(); } if (busy) return; busy = true;
      try { CL.got = fromAuth(await http('/auth/v1/verify', { type: 'email', email: CL.mail, token: c })); } catch (e) { busy = false; return err(e.net ? 'e_net' : e.st === 429 ? 'e_often' : 'c_bad'); }
      busy = false; CL.again = 0; await setPass();
    },
    jname: () => { const v = $('#jname').value.trim(); if (!v) return err('j_ename'); S.prof.name = v; save(); render(); },
    janswer: async v => { const r = (CL.feed || []).find(x => x.id === v), c = Object.keys(S.chats).find(k => S.chats[k].rid === v && !S.chats[k].client); if (c) return go('#/chat/' + c); if (busy || !r) return; busy = true; try { const id = await rpc('m_answer', { i: v, k: ['m_hello'], lang: S.lang }); await loadAll(); CL.feed = null; go('#/chat/' + id); } catch (e) { if (e.code === '22023') { CL.feed = null; toast(t('e_gone')); go('#/pro'); } else fail(e); } finally { busy = false; } },
    chat: (v, b) => { const id = Object.keys(S.chats).find(k => S.chats[k].pid === v && S.chats[k].rid === b.dataset.r); if (id) go('#/chat/' + id); },
    rdel: async v => { if (confirm(t('r_delq')) && await setReq({ id: v }, 'delete')) go('#/reqs'); },
    out: async () => { await saveMe(); const a = Z && Z.a; if (a) http('/auth/v1/logout?scope=local', {}, a).catch(() => 0); drop(); go('#/home'); },
    dget: async () => { try { const j = await rpc('m_export'), u = URL.createObjectURL(new Blob([JSON.stringify(j, null, 2)], { type: 'application/json' })), l = document.createElement('a'); l.href = u; l.download = 'maestro.json'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 9000); } catch (e) { fail(e); } },
    dkill: async () => { if (!confirm(t('d_killq'))) return; try { await rpc('m_delete'); try { localStorage.removeItem(SKEY + '-seen'); } catch (e) { /* нечего стирать */ } was(0); drop(); go('#/home'); toast(t('d_gone')); } catch (e) { fail(e); } }
  });
  document.addEventListener('keydown', e => { if (e.key !== 'Enter') return; const go1 = CL.step === 'pass' ? 'jsave' : CL.mode === 'old' ? 'jlogin' : 'jget', a = { jmail: go1, jpass: go1, jname: $('#jmail') ? go1 : 'jname', code: 'jcode' }[e.target.id]; if (a) { e.preventDefault(); A[a](); } });
  addEventListener('hashchange', () => { if (!Z) return; marks(); if (location.hash === '#/pro') CL.feed = null; $$nav(); pulse(); if (location.hash.startsWith('#/chat/')) scrollTo(0, document.body.scrollHeight); });
  addEventListener('storage', e => { if (e.key === SKEY) { const z = JSON.parse(e.newValue || 'null'); if (!z || !Z || z.id !== Z.id) location.reload(); else Z = z; } });
  document.addEventListener('visibilitychange', () => { marks(); pulse(); });
  setInterval(pulse, 4000);
  setInterval(() => { const b = $('#again'); if (!b) return; const s = Math.ceil((CL.again - Date.now()) / 1000); b.disabled = s > 0; b.lastElementChild.textContent = s > 0 ? t('c_wait', { n: s }) : t('c_again'); }, 1000);
}
render(); if (ON && Z) start().then(() => { if (Z && !location.hash && S.pro.on) go('#/pro'); });
