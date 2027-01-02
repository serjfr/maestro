'use strict';
// Связь с сервером: вход по почте и паролю (код из письма один раз, при регистрации), заявки, ответы и сообщения между телефонами.
// Работает, только если в config.js указаны SB_URL и SB_KEY.
Object.assign(I, {
  wait_ans: ['Votre demande est envoyée. Les réponses apparaîtront ici.', 'Заявка отправлена. Ответы появятся здесь.', 'Заявку надіслано. Відповіді з’являться тут.', 'Cererea este trimisă. Răspunsurile vor apărea aici.'],
  new_msg: ['Nouveau', 'Новое', 'Нове', 'Nou'], see_job: ['Voir la demande', 'Открыть заявку', 'Відкрити заявку', 'Vezi cererea'],
  cl_bar: ['Version d’essai pour les amis.', 'Пробная версия для друзей.', 'Пробна версія для друзів.', 'Versiune de probă pentru prieteni.'],
  cl_note: ['Votre message arrive vraiment. Si l’autre personne écrit dans une autre langue, le site traduit tout seul.', 'Сообщение придёт по-настоящему. Если человек пишет на другом языке, сайт переведёт сам.', 'Повідомлення прийде по-справжньому. Якщо людина пише іншою мовою, сайт перекладе сам.', 'Mesajul ajunge cu adevărat. Dacă cealaltă persoană scrie în altă limbă, site-ul traduce singur.'],
  h_goo: ['Continuer avec Google', 'Продолжить с Google', 'Продовжити з Google', 'Continuă cu Google'], h_fb: ['Continuer avec Facebook', 'Продолжить с Facebook', 'Продовжити з Facebook', 'Continuă cu Facebook'],
  h_or: ['ou', 'или', 'або', 'sau'], h_mail: ['S’inscrire avec un e-mail', 'Зарегистрироваться по почте', 'Зареєструватися поштою', 'Înregistrare cu e-mail'], h_in: ['Déjà inscrit ? Entrer', 'Уже есть аккаунт? Войти', 'Уже є акаунт? Увійти', 'Aveți deja cont? Intrați'], h_x: ['Fermer', 'Закрыть', 'Закрити', 'Închide'],
  h_bad: ['Ça n’a pas marché. Réessayez ou entrez avec votre e-mail.', 'Не получилось. Попробуйте ещё раз или войдите по почте.', 'Не вийшло. Спробуйте ще раз або увійдіть поштою.', 'Nu a mers. Încercați din nou sau intrați cu e-mailul.'],
  d_ext: ['Si vous entrez avec Google ou Facebook, ce service nous transmet votre e-mail, votre nom et l’adresse de votre photo. Votre mot de passe Google ou Facebook ne nous est jamais transmis.', 'Если вы входите через Google или Facebook, они сообщают нам вашу почту, имя и адрес фото. Пароль от Google или Facebook мы не получаем.', 'Якщо ви входите через Google або Facebook, вони повідомляють нам вашу пошту, ім’я та адресу фото. Пароль від Google або Facebook ми не отримуємо.', 'Dacă intrați cu Google sau Facebook, ei ne transmit e-mailul, numele și adresa pozei. Parola Google sau Facebook nu ne este transmisă.'],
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
  j_see: ['Les autres voient votre prénom et votre ville. Jamais votre e-mail.', 'Другие видят ваше имя, город и индекс. Почту не видит никто.', 'Інші бачать ваше ім’я, місто та індекс. Пошту не бачить ніхто.', 'Ceilalți văd prenumele, orașul și codul poștal. E-mailul nu îl vede nimeni.'],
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
  d_keep_l: ['Votre e-mail et votre prénom.|Votre nom et votre téléphone, si vous les ajoutez.|Votre statut : particulier, auto-entrepreneur ou entreprise.|Votre mot de passe, sous forme chiffrée : personne ne peut le lire.|Votre photo, votre ville, votre adresse et vos langues, si vous les ajoutez.|Vos demandes : texte, photos, adresse.|Vos réponses, messages et avis.|La date où vous avez accepté les conditions, et votre choix pour les e-mails des partenaires.|Si vous travaillez comme artisan : métier, présentation, photos de travaux.|La dernière fois que vous étiez en ligne.', 'Почту и имя.|Фамилию и телефон, если вы их добавили.|Кто вы: частное лицо, самозанятый или фирма.|Пароль в зашифрованном виде: прочитать его не может никто.|Фото, город, адрес и языки, если вы их добавили.|Ваши заявки: текст, фото, адрес.|Ваши ответы, сообщения и отзывы.|Дату, когда вы приняли условия, и ваш выбор о письмах партнёров.|Если вы мастер: профессия, рассказ о себе, фото работ.|Когда вы последний раз были на сайте.', 'Пошту та ім’я.|Прізвище й телефон, якщо ви їх додали.|Хто ви: приватна особа, самозайнятий чи фірма.|Пароль у зашифрованому вигляді: прочитати його не може ніхто.|Фото, місто, адресу й мови, якщо ви їх додали.|Ваші заявки: текст, фото, адресу.|Ваші відповіді, повідомлення та відгуки.|Дату, коли ви прийняли умови, і ваш вибір про листи партнерів.|Якщо ви майстер: професія, розповідь про себе, фото робіт.|Коли ви востаннє були на сайті.', 'E-mailul și prenumele.|Numele de familie și telefonul, dacă le-ați adăugat.|Cine sunteți: persoană fizică, independent sau firmă.|Parola, în formă criptată: nimeni nu o poate citi.|Poza, orașul, adresa și limbile, dacă le-ați adăugat.|Cererile: text, poze, adresă.|Răspunsurile, mesajele și recenziile.|Data la care ați acceptat condițiile și alegerea dvs. despre e-mailurile partenerilor.|Dacă sunteți meșter: meseria, prezentarea, pozele lucrărilor.|Ultima dată când ați fost pe site.'],
  d_who: ['Qui voit quoi', 'Кто что видит', 'Хто що бачить', 'Cine ce vede'],
  d_who_l: ['E-mail, nom et téléphone : aucun autre utilisateur.|Votre ville, son code postal et votre statut (particulier, auto-entrepreneur, entreprise) : toutes les personnes inscrites.|Demande ouverte : toutes les personnes inscrites, avec la ville et le prénom, sans l’adresse exacte.|Adresse exacte : seulement l’artisan que vous choisissez.|Messages : seulement vous et votre interlocuteur.|Le responsable du site d’essai a un accès technique à la base pour réparer les pannes.|Artisans : métier, présentation, photos de travaux, avis avec le prénom du client, dernière connexion : toutes les personnes inscrites.|Demande privée : seulement l’artisan à qui vous l’envoyez.', 'Почту, фамилию и телефон: никто из других пользователей.|Ваш город, индекс и кто вы (частное лицо, самозанятый, фирма): все, кто зарегистрировался.|Открытую заявку: все, кто зарегистрировался, с городом и именем, без точного адреса.|Точный адрес: только мастер, которого вы выбрали.|Сообщения: только вы и ваш собеседник.|У владельца пробного сайта есть технический доступ к базе, чтобы чинить поломки.|У мастеров профессию, рассказ о себе, фото работ, отзывы с именем клиента и когда были на сайте: все, кто зарегистрировался.|Личную заявку: только мастер, которому вы её отправили.', 'Пошту, прізвище й телефон: ніхто з інших користувачів.|Ваше місто, індекс і хто ви (приватна особа, самозайнятий, фірма): усі, хто зареєструвався.|Відкриту заявку: усі, хто зареєструвався, з містом та ім’ям, без точної адреси.|Точну адресу: лише майстер, якого ви обрали.|Повідомлення: лише ви та ваш співрозмовник.|Власник пробного сайту має технічний доступ до бази, щоб лагодити поломки.|У майстрів професію, розповідь про себе, фото робіт, відгуки з ім’ям клієнта і коли були на сайті: усі, хто зареєструвався.|Особисту заявку: лише майстер, якому ви її надіслали.', 'E-mailul, numele de familie și telefonul: niciun alt utilizator.|Orașul, codul poștal și cine sunteți (persoană fizică, independent, firmă): toți cei înscriși.|Cererea deschisă: toți cei înscriși, cu orașul și prenumele, fără adresa exactă.|Adresa exactă: doar meșterul ales.|Mesajele: doar dvs. și interlocutorul.|Responsabilul site-ului de probă are acces tehnic la bază pentru reparații.|La meșteri, meseria, prezentarea, pozele, recenziile cu prenumele clientului și ultima conectare: toți cei înregistrați.|Cererea privată: doar meșterul căruia i-ați trimis-o.'],
  d_where: ['Où sont les données', 'Где лежат данные', 'Де лежать дані', 'Unde sunt datele'],
  d_goo: ['Carte de la ville : Google Maps. Google voit votre adresse IP quand une carte s’affiche.', 'Карта города: Google Карты. Когда карта открывается, Google видит ваш IP-адрес.', 'Карта міста: Google Карти. Коли карта відкривається, Google бачить вашу IP-адресу.', 'Harta orașului: Google Maps. Când se deschide harta, Google vede adresa dvs. IP.'],
  d_where_l: ['Base de données : Supabase, serveur à Paris. Il voit votre adresse IP.|E-mails avec le code : Gmail (Google).|Pages du site : GitHub, qui voit votre adresse IP.|Adresse que vous tapez et carte de la ville : services de l’État français (Géoplateforme, IGN, geo.api.gouv.fr).|Dictée vocale : votre navigateur ou son éditeur.|Pas de publicité, pas de suivi.|Traduction des messages : votre navigateur, directement sur votre appareil. Le texte ne quitte pas votre appareil.', 'База: Supabase, сервер в Париже. Он видит ваш IP-адрес.|Письма с кодом: Gmail (Google).|Страницы сайта: GitHub, он видит ваш IP-адрес.|Адрес, который вы пишете, и карта города: государственная служба Франции (Géoplateforme, IGN, geo.api.gouv.fr).|Голосовой ввод: ваш браузер или его разработчик.|Рекламы и слежки нет.|Перевод сообщений: ваш браузер, прямо на вашем телефоне. Текст никуда не отправляется.', 'База: Supabase, сервер у Парижі. Він бачить вашу IP-адресу.|Листи з кодом: Gmail (Google).|Сторінки сайту: GitHub, він бачить вашу IP-адресу.|Адреса, яку ви пишете, і карта міста: державна служба Франції (Géoplateforme, IGN, geo.api.gouv.fr).|Голосове введення: ваш браузер або його розробник.|Реклами та стеження немає.|Переклад повідомлень: ваш браузер, прямо на вашому телефоні. Текст нікуди не надсилається.', 'Baza de date: Supabase, server la Paris. Vede adresa dvs. IP.|E-mailurile cu cod: Gmail (Google).|Paginile site-ului: GitHub, care vă vede adresa IP.|Adresa pe care o scrieți și harta orașului: serviciile statului francez (Géoplateforme, IGN, geo.api.gouv.fr).|Dictarea vocală: browserul sau producătorul lui.|Fără reclame, fără urmărire.|Traducerea mesajelor: browserul dvs., direct pe telefon. Textul nu este trimis nicăieri.'],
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
// Подсказка о надёжном пароле. Только совет: сервер принимает любой пароль от 6 знаков
function pwTips(v) {
  const four = [['pw_up', /\p{Lu}/u], ['pw_low', /\p{Ll}/u], ['pw_num', /\d/], ['pw_sp', /[^\p{L}\d\s]/u]].map(([k, r]) => [k, r.test(v)]), len = [...v].length >= 8;
  const li = ([k, y]) => `<li class="${y ? 'y' : ''}">${y ? '✓' : '○'} ${t(k)}</li>`, good = len && four.filter(x => x[1]).length >= 3;
  return `<b>${good ? '✓ ' + t('pw_ok') : t('pw_h')}</b><ul>${li(['pw_len', len])}</ul><span>${t('pw_3')}</span><ul>${four.map(li).join('')}</ul>`;
}
const BLANK = () => ({ role: '', kind: '', fam: '', tel: '', addr: null, ok: false, news: false }); // что человек выбрал при регистрации, до входа
const CL = { ...BLANK(), ids: {}, feed: null, photos: {}, last: 0, rev: '', ready: false, sent: '', step: 'who', ext: {}, mail: '', name: '', pass: '', got: null, mode: Z || was() ? 'old' : 'new', to: '', again: 0, prof: '' };
const fromAuth = j => ({ a: j.access_token, r: j.refresh_token, exp: Date.now() + (j.expires_in - 60) * 1000, id: j.user.id, mail: j.user.email });
async function http(path, body, token, method) {
  let r; try { r = await fetch(SB_URL + path, { method: method || 'POST', headers: { apikey: SB_KEY, 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, ...(method === 'GET' ? {} : { body: JSON.stringify(body || {}) }) }); } catch (e) { throw { net: 1 }; }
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
function drop() { keep(null); const { lang, look } = S; S = Object.assign(fresh(), { lang, look }); Object.keys(PEOPLE).forEach(k => delete PEOPLE[k]); if (typeof MEN !== 'undefined') Object.assign(MEN, { list: null, full: {}, works: null, q: '' }); DONE.clear(); Object.assign(CL, { feed: null, photos: {}, last: 0, rev: '', ready: false, step: 'who', ...BLANK(), mode: was() ? 'old' : 'new', pass: '', got: null, prof: '' }); save(); render(); }

/* ---------- данные с сервера: лишнее и непонятное отбрасываем ---------- */
const okK = k => { const a = [].concat(k || []); return a.length && a.every(x => typeof x === 'string' && Object.hasOwn(I, x)) ? a : null; };
const clean = r => { const cat = Object.hasOwn(CATS, r.cat) ? r.cat : 'other'; return { ...r, cat, pb: Object.hasOwn(NAMES, r.pb) && NAMES[r.pb][0] === cat ? r.pb : '', ans: r.ans && typeof r.ans === 'object' ? r.ans : {}, when: ['today', 'week', 'month', 'date'].includes(r.when) ? r.when : '', text: r.text || '', photos: CL.photos[r.id] || [] }; };
const human = p => ({ name: p.name || '', native: p.native, fluent: Array.isArray(p.fluent) ? p.fluent : [], city: p.city || '', zip: p.zip || '', kind: p.kind || '', dep: p.dep, lat: p.lat, lon: p.lon, photo: /^data:image\//.test(p.photo) ? p.photo.replace(/"/g, '') : '', real: 1 });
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
  for (const c of j.chats) { PEOPLE[c.other.id] = human(c.other); S.chats[c.id] = { pid: c.other.id, rid: c.req, client: c.client, auto: auto[c.id] !== false && !(S.noauto || {})[c.id], r: { ...clean(c.r), addrTxt: c.r.addr || '' }, msgs: wait[c.id] || [] }; }
  CL.last = 0; let list = p.msgs; while (list.length) { takeMsgs(list); list = list.length < 1000 ? [] : (await rpc('m_pulse', { after: CL.last })).msgs; }
  CL.rev = p.rev; CL.ready = true; marks(); save();
}
// Профиль хранится на сервере: на другом телефоне он тот же
const profNow = () => ({ name: S.prof.name, native: S.native, fluent: S.fluent, photo: S.prof.photo, mine: { addr: S.prof.addr, bg: S.prof.bg, kind: S.prof.kind || '', last: S.prof.last || '', tel: S.prof.tel || '', craft: S.prof.craft || '', about: S.prof.about || '', terms: S.prof.terms || null, news: S.prof.news || null, pro: S.pro, learning: S.learning, look: S.look } });
async function loadMe() {
  const m = await rpc('m_me', {});
  if (m.native || m.name) { const x = m.mine || {}; S.native = LANGS.includes(m.native) ? m.native : S.native || S.lang; S.fluent = m.fluent || []; S.learning = x.learning || []; S.prof = { name: m.name, addr: x.addr || null, photo: m.photo || '', bg: x.bg || null, kind: Object.hasOwn(KINDS, x.kind || '') ? x.kind : '', last: x.last || '', tel: x.tel || '', craft: x.craft || '', about: x.about || '', terms: x.terms || null, news: x.news || null }; if (x.pro) S.pro = x.pro; if (x.look) S.look = x.look; }
  if (CL.name && !S.prof.name) S.prof.name = CL.name;
  if (!S.native) S.native = S.lang; CL.prof = m.native || m.name ? JSON.stringify(profNow()) : ''; if (CL.role) S.pro.on = CL.role === 'pro'; for (const [k, v] of [['kind', CL.kind], ['last', CL.fam], ['tel', CL.tel], ['addr', CL.addr]]) if (v) S.prof[k] = v; if (CL.ok) agree(); save();
}
// Согласие: версия условий и дата. Письма партнёров: только если человек сам поставил галочку
const agree = () => { S.prof.terms = { v: TERMS_V, at: new Date().toISOString() }; if (CL.news) S.prof.news = { at: S.prof.terms.at }; };
const chk = (id, on, x) => `<label class="chk"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}><span>${x}</span></label>`, newsChk = (id, on) => chk(id, on, `${t('tr_news')}<small>${t('tr_opt')}</small>`);
const okBox = () => newsChk('jnews', CL.news) + chk('jok', CL.ok, `${t('tr_ok')} <a href="#/terms">${t('tr_ok2')}</a>`);
let profT, enter;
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
  try { await loadMe(); await loadAll(); await saveMe(); seenNow(); render(); } catch (e) { fail(e); if (Z) setTimeout(() => { if (Z && !CL.ready) start(); }, 5000); }
}
async function photosOf(id, n) { if (!n || CL.photos[id]) return; CL.photos[id] = []; try { CL.photos[id] = (await rpc('m_photos', { i: id })).filter(p => /^data:image\/(jpeg|png|webp);base64,[\w+/=]+$/.test(p)); const r = S.reqs.find(x => x.id === id); if (r) r.photos = CL.photos[id]; soft(); } catch (e) { delete CL.photos[id]; } }

function dataPage() {
  const ul = k => `<h2 style="margin-top:20px">${t(k)}</h2><ul class="data">${t(k + '_l').split('|').map(x => `<li>${x}</li>`).join('')}</ul>`;
  const head0 = `${backB(Z || !ON ? '#/me' : '#/home')}<div class="qh"><h1>${t('d_title')}</h1></div>`;
  if (!ON) return `${head0}<p>${t('d_local')}</p>`;
  const h = k => `<h2 style="margin-top:20px">${t(k)}</h2>`, mail = SITE_MAIL ? `<a href="mailto:${esc(SITE_MAIL)}">${esc(SITE_MAIL)}</a>` : '';
  return `${head0}${OWNER_NAME ? `${h('d_us')}<p><b>${esc(OWNER_NAME)}</b>${mail ? '<br>' + mail : ''}</p>` : ''}${h('d_try')}<p>${t('d_try_p')}</p>${ul('d_keep')}${ul('d_why')}${ul('d_who')}${ul('d_where')}${GOOGLE_KEY ? `<p>${t('d_goo')}</p>` : ''}${CL.ext.google || CL.ext.facebook ? `<p>${t('d_ext')}</p>` : ''}<h2 style="margin-top:20px">${t('d_del')}</h2><p>${t('d_del_p')}</p>${Z ? `<button class="btn" data-a="dget">${ic('list')}${t('d_get')}</button><button class="btn red" data-a="dkill">${ic('x')}${t('d_kill')}</button>` : `<p class="hint">${t('d_login')}</p>`}${mail ? `<p>${t('d_ask')} ${mail}</p>` : ''}`;
}

if (ON) {
  I.test_bar = I.cl_bar; I.chat_note = I.cl_note; I.legal_d = ['Données gardées, accès et suppression : page « Mes données ».', 'Какие данные хранятся, кто их видит и как удалить: страница «Мои данные».', 'Які дані зберігаються, хто їх бачить і як видалити: сторінка «Мої дані».', 'Ce date se păstrează, cine le vede și cum se șterg: pagina „Datele mele”.'];
  Object.keys(PEOPLE).forEach(k => delete PEOPLE[k]);
  const baseSave = save;
  save = () => { // фото с сервера в память телефона не пишем
    const full = S.reqs; S.reqs = Z ? [] : full; const ch = S.chats; if (Z) S.chats = {}; const r = baseSave(); S.reqs = full; S.chats = ch;
    if (CL.ready) { clearTimeout(profT); profT = setTimeout(saveMe, 1200); } return r;
  };
  const known = () => S.prof.name && S.prof.addr; // имя и город обязательны (решение владельца 02.01.2027)
  gate = r => ['join', 'loading', 'name'].includes(r) && Z && CL.ready && known() ? 'home' : ['lang', 'how', 'legal', 'terms', 'data', 'gas'].includes(r) ? r : !Z ? 'join' : !CL.ready ? 'loading' : !known() ? 'name' : r;
  badge = h => { const n = h === 'msgs' ? Object.values(S.chats).filter(c => c.fresh).length : 0; return n ? `<b class="dot">${n}</b>` : ''; };
  amClient = c => c.client;
  answers = r => Object.values(S.chats).filter(c => c.rid === r.id).map(c => ({ p: c.pid, d: dist(r.addr, PEOPLE[c.pid]), m: c.msgs.find(m => !m.my) || { text: '' } })).sort((a, b) => (a.d ?? 9e9) - (b.d ?? 9e9));
  orders = () => (CL.feed || []).map(r => ({ ...r, real: 1 }));
  leave = () => `<h2 style="margin-top:20px">${t('my_acc')}</h2><p class="mut">${esc(Z && Z.mail)}</p>${newsChk('menews', S.prof.news)}<button class="btn" data-a="out">${ic('x')}${t('out')}</button>`;
  publish = async list => { try { for (const r of list) { const k = JSON.stringify({ ...r, id: 0 }); r.id = CL.ids[k] = CL.ids[k] || crypto.randomUUID(); } for (const r of list) { await rpc('m_req_add', { r: { ...r, lang: S.lang } }); CL.photos[r.id] = r.photos; } CL.ids = {}; S.to = null; await loadAll(); return true; } catch (e) { return fail(e); } };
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
      const top = `${hero(CL.addr)}<div class="htop"><a class="btn auto" href="#/lang">${ic('lang')}${LANG_NAMES[S.lang]}</a></div>`;
      const foot = `<div class="links"><a href="#/data">${t('d_title')}</a><a href="#/how">${t('how')}</a><a href="#/terms">${t('tr_h')}</a><a href="#/legal">${t('legal')}</a></div>`, sheet = x => `${top}<div class="sheet">${x}</div>${foot}`;
      // Кнопки Google и Facebook видны, только если владелец включил их в Supabase
      const soc = (CL.ext.google ? `<button class="btn soc" data-a="jext" data-v="google"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.500 0 6.700 1.200 9.200 3.600l6.900-6.900C35.900 2.400 30.500 0 24 0 14.600 0 6.500 5.400 2.600 13.200l8 6.200C12.400 13.700 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M47 24.500c0-1.600-.2-3.100-.4-4.500H24v9h12.900c-.6 3-2.200 5.500-4.800 7.200l7.700 6C44.400 38 47 31.800 47 24.500z"/><path fill="#FBBC05" d="M10.500 28.600a14.500 14.500 0 0 1 0-9.200l-8-6.200a24 24 0 0 0 0 21.600l8-6.200z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.500-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z"/></svg>${t('h_goo')}</button>` : '')
        + (CL.ext.facebook ? `<button class="btn soc" data-a="jext" data-v="facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1877F2" d="M24 12a12 12 0 1 0-13.900 11.900v-8.400H7.100V12h3V9.400c0-3 1.800-4.700 4.500-4.700 1.300 0 2.700.2 2.700.2v3h-1.500c-1.500 0-2 .9-2 1.900V12h3.400l-.5 3.500h-2.800v8.400A12 12 0 0 0 24 12z"/></svg>${t('h_fb')}</button>` : '');
      const or = soc ? `<div class="orl">${t('h_or')}</div>` : '';
      const pop = (x, back) => `<div class="veil"><div class="pop" role="dialog" aria-modal="true" aria-labelledby="poph"><div class="htop">${back ? `<button class="x" style="margin:0" data-a="jstep" data-v="${back}">${ic('back')}${t('back')}</button>` : ''}<button class="x" data-a="jfirst">${ic('x')}${t('h_x')}</button></div>${x}</div></div>`;
      const kinds = () => pop(`<div class="qh"><h1 id="poph">${t('kd_h')}</h1>${hear([t('kd_h'), ...Object.keys(KINDS).map(k => t('kd_' + k) + '. ' + t('kd_' + k + '_p'))].join('. '))}</div>
        <div class="guess">${Object.keys(KINDS).map(k => `<button class="svc" data-a="jkind" data-v="${k}" aria-pressed="${CL.kind === k}">${ic(KINDS[k])}<span>${t('kd_' + k)}<small>${t('kd_' + k + '_p')}</small></span>${ic('next')}</button>${k === 'part' ? `<div class="orl" style="margin:2px 0">${t('h_or')}</div>` : ''}`).join('')}</div><p class="mut" style="text-align:center;margin:0">${t('kd_step', { n: 1 })}</p>`, 'how');
      if (['who', 'how', 'kind'].includes(CL.step)) return `${top}<h1 class="logo">Maestro</h1><p class="slog">${t('slog')}</p><p class="slog2">${t('slog2')}</p><div class="two"><button class="btn main" data-a="jreg">${ic('pen')}${t('j_reg')}</button><button class="btn" data-a="jwho" data-v="">${ic('me')}${t('c_in')}</button></div>${foot}${CL.step === 'who' ? '' : CL.step === 'kind' ? kinds() : pop(`<div class="qh"><h1 id="poph">${t('w_h')}</h1>${hear([t('w_h'), t('i_need'), t('i_am_pro'), t('w_both')].join('. '))}</div>
        <div class="opts">${[['help', 'i_need'], ['pro', 'i_am_pro']].map(([v, k]) => `<button class="opt" data-a="jwho" data-v="${v}" aria-pressed="${CL.role === v}">${t(k)}</button>`).join('')}</div><p style="margin:12px 0 4px">${t(CL.role === 'pro' ? 'w_pro' : 'w_help')}</p><p class="mut">${t('w_both')}</p>
        ${soc}${or}<button class="btn main" data-a="jform" data-v="new">${ic('send')}${t('h_mail')}</button><button class="btn" data-a="jform" data-v="old">${ic('me')}${t('h_in')}</button>`)}`;
      const pass = k => `<div class="field"><label><b>${t(k)}</b><input type="password" id="jpass" maxlength="72" autocomplete="${k === 'j_pass' ? 'current' : 'new'}-password" autocapitalize="none" spellcheck="false" value="${esc(CL.pass)}"></label><button class="btn" data-a="jshow">${ic('eye')}<span>${t('j_show')}</span></button>${k === 'j_pass' ? '' : `<div class="pw" id="pw">${pwTips(CL.pass)}</div>`}</div>`, warn = '<div class="warn" id="jerr" role="alert"></div>';
      if (CL.step === 'load') return sheet(`<p style="text-align:center;margin:30px 0">${t('load')}</p>`);
      if (CL.step === 'pass') return sheet(`<div class="qh"><h1>${t('l_h')}</h1>${hear(t('l_h'))}</div>${pass('j_passn')}${warn}<button class="btn main" data-a="jsave">${ic('ok')}${t('j_save')}</button>`);
      if (CL.step === 'code') return sheet(`<div class="qh"><h1>${t('c_h')}</h1>${hear(t('c_h'))}</div><p>${t('c_sent')} <b>${esc(CL.mail)}</b></p><div class="field"><input type="text" id="code" inputmode="numeric" autocomplete="one-time-code" maxlength="20" aria-label="${t('c_h')}"></div>${warn}
        <button class="btn main" data-a="jcode">${ic('ok')}${t('c_ok')}</button><p class="mut">${t('c_spam')}</p>${codeB()}<button class="btn" data-a="jback">${ic('back')}${t('c_other')}</button>`);
      const o = CL.mode === 'old', l = CL.mode === 'lost', h = t(o ? 'j_h' : l ? 'l_h' : 'n_h'), p = t(o ? 'o_p' : l ? 'l_p' : 'j_p');
      return sheet(`<button class="btn auto" data-a="jstep" data-v="${CL.mode === 'new' ? 'kind' : l ? 'mail' : 'who'}" style="display:inline-flex">${ic('back')}${t('back')}</button><div class="qh"><h1>${h}</h1>${hear(h + '. ' + p)}</div>${CL.mode === 'new' && CL.role ? `<p><b>${t(CL.role === 'pro' ? 'w_rp' : 'w_rh')}</b></p>` : ''}<p>${p}</p>${o ? soc + or : ''}${CL.mode !== 'new' ? '' : `<div class="field"><label><b>${t('j_name')}</b><input type="text" id="jname" maxlength="40" autocomplete="given-name" value="${esc(CL.name)}"></label></div><div class="field"><label><b>${t('a_last')}</b> <span class="mut">(${t('a_opt')})</span><input type="text" id="jlast" maxlength="60" autocomplete="family-name" value="${esc(CL.fam)}"></label></div>
        <b>${t('tw_l')}</b>${townBox(CL.addr, 'join', t('tw_l'))}<div class="field"><label><b>${t('a_tel')}</b> <span class="mut">(${t('a_opt')})</span><input type="tel" id="jtel" maxlength="30" autocomplete="tel" value="${esc(CL.tel)}"></label></div><p class="mut">${t('a_hid')}</p>`}
        <div class="field"><label><b>${t('j_mail')}</b><input type="email" id="jmail" maxlength="200" autocomplete="username" inputmode="email" value="${esc(CL.mail)}"></label></div>${pass(o ? 'j_pass' : 'j_passn')}${CL.mode === 'new' ? okBox() : ''}${warn}
        ${o ? `<button class="btn main" data-a="jlogin">${ic('ok')}${t('c_in')}</button><button class="btn" data-a="jmode" data-v="lost">${ic('lock')}${t('j_lost')}</button>` : `<button class="btn main" data-a="jget">${ic('send')}${t(l ? 'j_get' : 'j_reg')}</button>`}<button class="btn" data-a="jmode" data-v="${o ? 'new' : 'old'}">${ic('me')}${t(o ? 'j_new' : 'j_old')}</button>${CL.mode === 'new' ? `<p class="mut">${t('j_see')}</p><p class="mut" style="text-align:center;margin:0">${t('kd_step', { n: 2 })}</p>` : ''}`);
    },
    name: () => `<h1>${t(S.prof.name ? 'tw_l' : 'j_name')}</h1>${S.prof.name ? '' : `<div class="field"><input type="text" id="jname" maxlength="40" autocomplete="given-name" aria-label="${t('j_name')}" value="${esc(CL.name)}"></div>`}${S.prof.addr ? '' : `${S.prof.name ? '' : `<h2>${t('tw_l')}</h2>`}${townBox(CL.addr, 'join', t('tw_l'))}<p class="mut">${t('pf_see')}</p>`}${S.prof.terms ? '' : okBox()}<div class="warn" id="jerr" role="alert"></div><button class="btn main" data-a="jname">${ic('ok')}${t('next')}</button>`,
    job(id) {
      const c = Object.values(S.chats).find(x => x.rid === id && !x.client), r = (CL.feed || []).find(x => x.id === id) || c && c.r; if (!r) return CL.feed ? `${backB('#/pro')}<p>${t('e_gone')}</p>` : P.loading();
      const u = c ? PEOPLE[c.pid] : r, d = dist(S.pro.addr || S.prof.addr, u); photosOf(id, r.np);
      const from = c ? u : r.home, far = from && from.city && from.city !== r.city, where = from && from.city ? `<h2>${t('tw_from')}</h2><p style="margin:0">${kindTag(from.kind)}</p>${mapBox(from)}${far ? `<p class="hint">${t('tw_where')}: <b>${esc(r.city)}</b></p>` : ''}` : `<h2>${t('tw_where')}</h2>${mapBox(r)}`;
      return `${backB('#/pro')}<h1>${title(r)}</h1>${r.personal ? `<span class="tag new">${t('ms_forme')}</span>` : ''}${r.pb ? `<p class="mut">${t('c_' + r.cat)}</p>` : ''}<div class="card">${r.text ? `<p class="mut">${t('client_said')}</p><div class="m">${msgHtml(view({ text: r.text, lang: r.lang || u.native }), 'j')}</div>${needB()}` : ''}${ansHtml(r)}<p class="mut">${esc(u.name) || t('pf_noname')} · ${esc(r.city)}${d == null ? '' : ' · ' + t('km', { n: d })}${whenTxt(r) ? ' · ' + whenTxt(r) : ''}</p>${r.addrTxt ? `<p>${ic('pin')}<b>${esc(r.addrTxt)}</b></p>` : `<p class="mut">${t('j_hid')}</p>`}${(CL.photos[id] || []).length ? `<div class="photos">${CL.photos[id].map(p => `<figure><img src="${p}" alt="${t('photos')}"></figure>`).join('')}</div>` : ''}${r.review ? `<p><b>${t('stars', { n: r.review.n })}</b> ${esc(r.review.text)}</p>` : ''}</div>${where}<button class="btn main" data-a="janswer" data-v="${id}">${ic('chat')}${t(c || r.chat ? 'write' : 'answer')}</button>`;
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
  const readTown = async () => { const f = $('#addr'); if (!CL.addr) CL.addr = await townOf(f.value); if (!CL.addr) { err('tw_err'); if ($('#addr')) $('#addr').focus(); } return !!CL.addr; };
  enter = async z => { keep(z); Object.assign(CL, { step: 'who', pass: '', got: null }); render(); await start(); const h = location.hash, r = CL.role; if (CL.ready) Object.assign(CL, BLANK()); jobsOpen = S.pro.on && !S.pro.cats.length; go(r || !h || ['#/lang', '#/home'].includes(h) ? S.pro.on ? '#/pro' : '#/home' : h); render(); };
  // Почта подтверждена кодом: сохраняем пароль и только потом впускаем. Не сохранился: человек повторяет на месте, новый код не нужен.
  const setPass = async () => {
    if (busy) return; busy = true;
    try { await http('/auth/v1/user', { password: CL.pass }, CL.got.a, 'PUT'); } catch (e) {
      if (e.code !== 'same_password') { busy = false; console.warn('пароль:', e); CL.step = e.st === 401 || e.st === 403 ? 'mail' : 'pass'; render(); return err(e.net ? 'e_net' : e.st === 429 ? 'e_often' : e.st === 400 || e.st === 422 ? 'e_weak' : 'e_fail'); }
    }
    busy = false; await enter(CL.got);
  };
  Object.assign(A, {
    jwho: v => { CL.role = v; if (!v) return A.jform('old'); CL.step = 'how'; render(); const b = $('.pop .opt[aria-pressed=true]'); if (b) b.focus(); },
    jreg: () => A.jwho(CL.role || 'help'),
    jform: v => { CL.mode = v; if (v === 'new') return A.jstep('kind'); CL.kind = ''; A.jstep('mail'); },
    jkind: v => { CL.kind = v; CL.mode = 'new'; A.jstep('mail'); },
    jstep: v => { if (v === 'mail' && CL.mode === 'lost') CL.mode = 'old'; CL.step = v; render(); scrollTo(0, 0); const b = $('.pop .svc'); if (b) b.focus(); },
    // Google и Facebook: уходим на их страницу, обратно человек приходит с ключом входа в адресе
    jext: v => { try { localStorage.setItem(SKEY + '-go', JSON.stringify({ t: Date.now(), role: CL.role })); } catch (e) { return toast(t('h_bad')); } location.href = `${SB_URL}/auth/v1/authorize?provider=${v}&redirect_to=${encodeURIComponent(location.origin + location.pathname)}`; },
    jfirst: () => { CL.step = 'who'; CL.pass = ''; render(); },
    jmode: v => { CL.mail = $('#jmail').value.trim(); if ($('#jname')) CL.name = $('#jname').value.trim(); CL.pass = ''; if (v === 'new') return A.jreg(); CL.mode = v; CL.kind = ''; render(); },
    jshow: (v, b) => { const i = $('#jpass'), on = i.type === 'password'; i.type = on ? 'text' : 'password'; b.lastElementChild.textContent = t(on ? 'j_hide' : 'j_show'); },
    jlogin: async () => {
      if (!readMail()) return; CL.pass = $('#jpass').value; if (!CL.pass) { err('e_pass'); return $('#jpass').focus(); } if (busy) return; busy = true;
      try { const z = fromAuth(await http('/auth/v1/token?grant_type=password', { email: CL.mail, password: CL.pass })); busy = false; Object.assign(CL, BLANK(), { name: '', role: CL.role }); await enter(z); } catch (e) { busy = false; console.warn('вход:', e); err(e.net ? 'e_net' : e.st === 429 ? 'e_often' : e.st === 400 ? 'e_pass' : 'e_fail'); }
    },
    jget: async () => {
      const n = $('#jname'); err(''); if (n) { CL.name = n.value.trim(); if (!CL.name) { err('j_ename'); return n.focus(); } CL.fam = $('#jlast').value.trim(); CL.tel = $('#jtel').value.trim(); if (!CL.addr && !await readTown()) return; } else Object.assign(CL, BLANK(), { name: '', role: CL.role });
      if (!readMail()) return; const same = CL.mail === CL.to && CL.again > Date.now(); CL.pass = $('#jpass').value; if ([...CL.pass].length < 6) { err('e_short'); return $('#jpass').focus(); } if (n && !CL.ok) { err('tr_err'); return $('#jok').focus(); }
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
    jname: async () => { const n = $('#jname'), v = n ? n.value.trim() : S.prof.name; err(''); if (!v) { err('j_ename'); return n.focus(); } if (!S.prof.addr && !CL.addr && !await readTown()) return; if (!S.prof.terms) { if (!CL.ok) { err('tr_err'); return $('#jok').focus(); } agree(); } S.prof.name = v; if (!S.prof.addr) S.prof.addr = CL.addr; Object.assign(CL, BLANK()); save(); render(); },
    janswer: async v => { const r = (CL.feed || []).find(x => x.id === v), c = Object.keys(S.chats).find(k => S.chats[k].rid === v && !S.chats[k].client); if (c) return go('#/chat/' + c); if (busy || !r) return; busy = true; try { const id = await rpc('m_answer', { i: v, k: ['m_hello'], lang: S.lang }); await loadAll(); CL.feed = null; go('#/chat/' + id); } catch (e) { if (e.code === '22023') { CL.feed = null; toast(t('e_gone')); go('#/pro'); } else fail(e); } finally { busy = false; } },
    chat: (v, b) => { const id = Object.keys(S.chats).find(k => S.chats[k].pid === v && S.chats[k].rid === b.dataset.r); if (id) go('#/chat/' + id); },
    rdel: async v => { if (confirm(t('r_delq')) && await setReq({ id: v }, 'delete')) go('#/reqs'); },
    out: async () => { await saveMe(); const a = Z && Z.a; if (a) http('/auth/v1/logout?scope=local', {}, a).catch(() => 0); drop(); go('#/home'); },
    dget: async () => { try { const j = await rpc('m_export'), u = URL.createObjectURL(new Blob([JSON.stringify(j, null, 2)], { type: 'application/json' })), l = document.createElement('a'); l.href = u; l.download = 'maestro.json'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 9000); } catch (e) { fail(e); } },
    dkill: async () => { if (!confirm(t('d_killq'))) return; try { await rpc('m_delete'); try { localStorage.removeItem(SKEY + '-seen'); } catch (e) { /* нечего стирать */ } was(0); drop(); go('#/home'); toast(t('d_gone')); } catch (e) { fail(e); } }
  });
  // Написанное не пропадает, когда страница обновляется (например, после выбора адреса)
  document.addEventListener('input', e => { const k = (!Z || e.target.id === 'jname') && { jname: 'name', jlast: 'fam', jtel: 'tel', jmail: 'mail', jpass: 'pass' }[e.target.id]; if (k) CL[k] = e.target.value; if (k === 'pass' && $('#pw')) $('#pw').innerHTML = pwTips(CL.pass); });
  document.addEventListener('change', e => { const i = e.target.id, on = e.target.checked; if (i === 'jok') CL.ok = on; if (i === 'jnews') CL.news = on; if (i === 'menews') { S.prof.news = on ? { at: new Date().toISOString() } : null; save(); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !Z && ['how', 'kind'].includes(CL.step)) return A.jfirst(); if (e.key !== 'Enter') return; const go1 = CL.step === 'pass' ? 'jsave' : CL.mode === 'old' ? 'jlogin' : 'jget', a = { jmail: go1, jpass: go1, jlast: go1, jtel: go1, jname: $('#jmail') ? go1 : 'jname', code: 'jcode' }[e.target.id]; if (a) { e.preventDefault(); A[a](); } });
  addEventListener('hashchange', () => { if (!Z) return; marks(); if (location.hash === '#/pro') CL.feed = null; $$nav(); pulse(); if (location.hash.startsWith('#/chat/')) scrollTo(0, document.body.scrollHeight); });
  addEventListener('storage', e => { if (e.key === SKEY) { const z = JSON.parse(e.newValue || 'null'); if (!z || !Z || z.id !== Z.id) location.reload(); else Z = z; } });
  document.addEventListener('visibilitychange', () => { marks(); pulse(); });
  setInterval(pulse, 4000);
  setInterval(() => { const b = $('#again'); if (!b) return; const s = Math.ceil((CL.again - Date.now()) / 1000); b.disabled = s > 0; b.lastElementChild.textContent = s > 0 ? t('c_wait', { n: s }) : t('c_again'); }, 1000);
}
// Возвращение от Google или Facebook. Чужой ключ из присланной ссылки не берём: вход должен начаться на этом телефоне.
async function comeBack() {
  const q = new URLSearchParams(location.hash.slice(1)), a = q.get('access_token'), bad = q.get('error') || new URLSearchParams(location.search).get('error'); if (!a && !bad) return;
  history.replaceState(null, '', location.pathname); let g = null; try { g = JSON.parse(localStorage.getItem(SKEY + '-go')); localStorage.removeItem(SKEY + '-go'); } catch (e) { /* вход начат не здесь */ }
  if (Z) return; if (!g || Date.now() - g.t > 36e5) return; if (!a) return toast(t('h_bad'));
  CL.role = g.role; CL.step = 'load'; render();
  try { const u = await http('/auth/v1/user', null, a, 'GET'), m = u.user_metadata || {}; CL.name = String(m.given_name || m.full_name || m.name || '').trim().split(/\s+/)[0].slice(0, 40); await enter({ a, r: q.get('refresh_token'), exp: Date.now() + ((+q.get('expires_in') || 3600) - 60) * 1000, id: u.id, mail: u.email || '' }); }
  catch (e) { console.warn('вход:', e); CL.step = 'who'; render(); toast(t(e.net ? 'e_net' : 'h_bad')); }
}
if (ON) { comeBack(); http('/auth/v1/settings', null, null, 'GET').then(j => { CL.ext = j.external || {}; if (!Z && ['who', 'how', 'kind'].includes(CL.step) && (location.hash.split('/')[1] || 'home') !== 'data') render(); }, () => 0); }
render(); if (ON && Z) start().then(() => { if (Z && !location.hash && S.pro.on) go('#/pro'); });
