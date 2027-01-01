// «Как вы сказали» → «Правильное название». Названия и слова составлены для этого сайта.
// Строка: номер: [раздел, ответы на вопросы, слова (должны найтись все), [французский, русский, украинский, румынский], вес]
const W = {
  leak: /теч|капа|протек|протік|льётся|льется|ллється|fuit|goutt|coul(e|er|ait)(?![a-zà-ÿ])|curge|pic[uă]r|scurge/i,
  sink: /раковин|мойк|умываль|умивальн|évier|evier|lavabo|chiuvet/i, tap: /кран(?!овщ)|смесител|змішувач|robinet|mitigeur/i,
  pipe: /труб|tuyau|[țt]eav/i, wc: /унитаз|унітаз|туалет|бачок|бачк|toilet|chasse d|(^|\W)wc(\W|$)|toalet/i,
  ceil: /потол|стел[іяюі]|plafond|tavan/i, clog: /забил|засор|забит|засміт|забив|не уходит|bouch|[îi]nfund/i,
  change: /помен|замен|замін|поміня|смен|chang|remplac|schimb|[îi]nlocu/i, put: /постав|устан|встан|повес|повіс|install|pos(e|er|ez)(?![a-z])|mont|accroch|fix(er|e)(?![a-z])|ag[ăa][țt]|prind/i,
  fresh: /нов|добав|додат|ajout|nouvel|nouveau|adaug|(^|\s)nou/i, fix: /слом|почин|ремонт|поламал|зламал|полаг|лагод|не работ|не прац|répar|cass|panne|ne marche|stric|repar|nu merge|nu func/i,
  rad: /батаре(?!йк)|радиатор|радіатор|radiateur|calorifer/i, boiler: /кот[её]л|котл|chaudi|central[ăa]/i,
  furn: /мебел|мебл|шкаф|шаф|кроват|ліжк|кухн|стол(?!б)|стіл|стул|комод|диван|meuble|armoire|(^|\W)lit(\W|$)|cuisine|(^|\W)table|mobil[ăaie]|dulap|(^|\W)pat(\W|$)|ikea|икеа|ікеа/i,
  sock: /розет|(^|[^a-z])prises?(?![a-z])|priz[ăae]/i, clean: /убор|убра|прибир|прибра|чистк|почист|ménage|nettoy|cur[ăa][țt]/i,
  paint: /крас(ит|ка|ки|ку|им)|фарб|маляр|peint|peindre|vops|zugr/i, mass: /масс?аж|mass(age|eu)|masaj|maseu/i, weld: /свар|звар|soud|sud(ur|at|ez|or)/i,
  gate: /ворот|калитк|хвіртк|забор|паркан|portail|clôture|poart|(^|\W)gard(?! viu)(ul)?(\W|$)/i,
  pc: /компьют|комп.ютер|ноутбук|ordinateur|calculator|laptop|(^|\W)pc(\W|$)/i, dead: /не включ|не вмик|не запуск|не завод|allume pas|démarre pas|nu porne/i
};
const RENT = /аренд|оренд|прокат|(^|\W)(lou(er|e|é|ation)|location)(\W|$)|[îi]nchiri/i;
const NAMES = {
  sink_leak: ['tap', { job: 'leak', from: 'sink' }, [W.leak, W.sink], ['Fuite du siphon sous l’évier', 'Протечка сифона под раковиной', 'Протікання сифона під раковиною', 'Scurgere la sifonul de sub chiuvetă']],
  tap_leak: ['tap', { job: 'leak', from: 'tap' }, [W.leak, W.tap], ['Robinet qui fuit', 'Протекает кран (смеситель)', 'Протікає кран (змішувач)', 'Robinet care curge']],
  pipe_leak: ['tap', { job: 'leak', from: 'pipe' }, [W.leak, W.pipe], ['Fuite sur un tuyau', 'Протечка трубы', 'Протікання труби', 'Țeavă care curge']],
  clog: ['tap', { job: 'clog' }, [W.clog], ['Évacuation bouchée', 'Засор раковины или трубы', 'Засмічення раковини або труби', 'Scurgere înfundată']],
  wc_run: ['tap', { job: 'wc', wc: 'run' }, [W.wc, W.leak], ['Chasse d’eau qui coule', 'Течёт бачок унитаза', 'Тече бачок унітаза', 'Rezervorul de la toaletă curge']],
  wc_clog: ['tap', { job: 'clog', where: 'wc' }, [W.wc, W.clog], ['Toilettes bouchées', 'Засор унитаза', 'Засмічення унітаза', 'Toaletă înfundată']],
  wc_new: ['tap', { job: 'wc', wc: 'new' }, [W.wc, W.change], ['Remplacement des toilettes', 'Замена унитаза', 'Заміна унітаза', 'Înlocuirea toaletei']],
  tap_new: ['tap', { job: 'new' }, [W.tap, new RegExp(W.change.source + '|' + W.put.source + '|' + W.fresh.source, 'i')], ['Remplacement d’un robinet', 'Замена крана', 'Заміна крана', 'Schimbarea robinetului']],
  hot: ['tap', { job: 'hot' }, [/горяч\S* вод|гаряч\S* вод|бойлер|водонагрев|eau chaude|chauffe-eau|ap[ăa] cald/i], ['Panne d’eau chaude', 'Нет горячей воды (водонагреватель)', 'Немає гарячої води (водонагрівач)', 'Lipsă apă caldă (boiler)']],
  wall_leak: ['tap', { job: 'leak', from: 'wall' }, [W.leak, W.ceil], ['Fuite d’eau au plafond', 'Протечка с потолка', 'Протікання зі стелі', 'Infiltrație din tavan']],
  meter_leak: ['tap', { job: 'leak', from: 'pipe' }, [W.leak, /сч[её]тчик|лічильник|compteur|contor/i], ['Fuite près du compteur d’eau', 'Протечка у счётчика воды', 'Протікання біля лічильника води', 'Scurgere la contorul de apă']],

  flood: ['urgent', { job: 'water' }, [/залива|заливает|затоп|inond|inund/i], ['Inondation dans le logement', 'Заливает водой', 'Заливає водою', 'Inundație în locuință']],
  nopower: ['urgent', { job: 'el' }, [/(пропал|нет|зник|немає|погас|отключил)\S* (свет|світл|электрич|електр|ток)|(свет|світло|электричество) (пропал|погас|зник)|plus de courant|panne de courant|plus d.électricité|s-a luat curentul|nu (e|am|este) curent/i], ['Plus de courant', 'Пропало электричество', 'Зникла електрика', 'Pană de curent']],
  spark: ['urgent', { job: 'spark' }, [/искр|іскр|étincell|sc[âa]ntei|горел\S* провод|паленим|brûlé|a ars/i], ['Étincelles ou odeur de brûlé', 'Искрит или пахнет гарью', 'Іскрить або пахне горілим', 'Scântei sau miros de ars']],
  u_door: ['urgent', { job: 'lock' }, null, ['Je ne peux pas entrer chez moi', 'Не могу войти домой', 'Не можу зайти додому', 'Nu pot intra în casă']],
  u_cold: ['urgent', { job: 'cold' }, null, ['Plus de chauffage', 'Пропало отопление', 'Зникло опалення', 'Nu mai e căldură']],

  socket_fix: ['light', { job: 'socket' }, [W.sock], ['Réparation d’une prise', 'Ремонт розетки', 'Ремонт розетки', 'Repararea unei prize']],
  socket_new: ['light', { job: 'newsock' }, [W.sock, new RegExp(W.fresh.source + '|' + W.put.source, 'i')], ['Nouvelle prise', 'Установка новой розетки', 'Встановлення нової розетки', 'Montarea unei prize noi']],
  lamp_new: ['light', { job: 'lamp' }, [/люстр|светильник|світильник|(^|\W)(лампу|lustre|plafonnier|lustr|lampes?|lamp[ăa])(?![a-zа-я])/i], ['Pose d’un luminaire', 'Установка светильника', 'Встановлення світильника', 'Montarea unei lămpi']],
  breaker: ['light', { job: 'panel' }, [/выбива|вибива|автомат(?!ич)|пробк|щит(ок|к)|disjonct|siguran[țt]/i], ['Disjoncteur qui saute', 'Выбивает автомат в щитке', 'Вибиває автомат у щитку', 'Sare siguranța']],

  rad_cold: ['heat', { job: 'cold' }, [W.rad, /холод|не гре|не грі|froid|chauffe (pas|plus)|rece|reci|nu se [îi]nc[ăa]lz/i], ['Radiateur froid', 'Не греет батарея', 'Не гріє батарея', 'Calorifer rece']],
  rad_leak: ['heat', { job: 'leak' }, [W.rad, W.leak], ['Fuite de radiateur', 'Течёт батарея', 'Тече батарея', 'Calorifer care curge']],
  boiler: ['heat', { job: 'boiler' }, [W.boiler], ['Dépannage de chaudière', 'Ремонт котла', 'Ремонт котла', 'Repararea centralei']],
  boiler_serv: ['heat', { job: 'serv' }, [W.boiler, /обслуж|проверк|перевірк|чистк|entretien|contrôle|revizi|verific/i], ['Entretien annuel de chaudière', 'Ежегодное обслуживание котла', 'Щорічне обслуговування котла', 'Revizia anuală a centralei']],

  shelves: ['shelf', { job: 'shelf' }, [/полк|полиц[іюяь](?!\S*й)|étag[eè]r|etager|raft/i], ['Pose d’étagères', 'Установка полок', 'Встановлення полиць', 'Montarea rafturilor']],
  furn_build: ['shelf', { job: 'build' }, [/собр|зібра|склас|сбор|складан|mont(er|age)|asambl|montat|montez/i, W.furn], ['Montage de meubles', 'Сборка мебели', 'Складання меблів', 'Asamblarea mobilei']],
  tv: ['shelf', { job: 'hang', obj: 'tv' }, [/телевиз|телевіз|télévis|(^|\W)(tv|télé|televizor\S*)(\W|$)/i], ['Fixation d’une télé au mur', 'Крепление телевизора на стену', 'Кріплення телевізора на стіну', 'Montarea televizorului pe perete']],
  furn_fix: ['shelf', { job: 'fix' }, [W.furn, W.fix], ['Réparation de meubles', 'Ремонт мебели', 'Ремонт меблів', 'Repararea mobilei']],

  picture: ['small', { job: 'pic' }, [/картин|зеркал|дзеркал|tableaux?(?! [ée]lec)|miroir|tablou|oglind/i], ['Accrocher un tableau ou un miroir', 'Повесить картину или зеркало', 'Повісити картину або дзеркало', 'Agățarea unui tablou sau a unei oglinzi']],
  curtain: ['small', { job: 'cur' }, [/штор|карниз|занавес|гардин|фіранк|rideau|tringle|perdele|perdea/i], ['Pose de rideaux et tringle', 'Установка карниза и штор', 'Встановлення карниза і штор', 'Montarea galeriei și a perdelelor']],
  bulb: ['small', { job: 'bulb' }, [/лампочк|ampoule|(^|\W)bec(ul|uri)?(\W|$)/i], ['Changement d’ampoule', 'Замена лампочки', 'Заміна лампочки', 'Schimbarea becului']],
  handle: ['small', { job: 'handle' }, [/ручк|poignée|clan[țt]|m[âa]ner/i], ['Réparation de poignée', 'Ремонт дверной ручки', 'Ремонт дверної ручки', 'Repararea clanței']],
  seal: ['small', { job: 'seal' }, [/силикон|силікон|silicon|герметик/i], ['Joint en silicone à refaire', 'Замена силиконового шва', 'Заміна силіконового шва', 'Refacerea siliconului']],

  tile_new: ['tiles', { job: 'tile' }, [/плитк|кафел|кахл|carrel|faïence|gresie|faian/i], ['Pose de carrelage', 'Укладка плитки', 'Укладання плитки', 'Montarea gresiei sau faianței']],
  grout: ['tiles', { job: 'grout' }, [/затирк|швы|шви(?![а-я])|joints? (de|du) carrel|(^|\W)chit|rosturi/i], ['Joints de carrelage à refaire', 'Обновление швов плитки', 'Оновлення швів плитки', 'Refacerea rosturilor']],
  drywall: ['tiles', { job: 'dry' }, [/гипсокарт|гіпсокарт|placo|gips/i], ['Pose de placo', 'Монтаж гипсокартона', 'Монтаж гіпсокартону', 'Montarea gips-cartonului']],
  floor: ['tiles', { job: 'floor' }, [/ламинат|ламінат|паркет|parquet|stratifié|parchet|laminat/i], ['Pose de parquet ou stratifié', 'Укладка ламината или паркета', 'Укладання ламінату або паркету', 'Montarea parchetului']],
  hole: ['tiles', { job: 'hole' }, [/дыр|дірк|дірок|трещин|тріщин|(^|\W)trous?(\W|$)|fissure|g[ăa]uri|gaur[ăa]|cr[ăa]p[ăa]/i], ['Reboucher trous et fissures', 'Заделка дыр и трещин', 'Закладення дірок і тріщин', 'Astuparea găurilor și crăpăturilor']],

  car_start: ['auto', { job: 'start' }, [/не заводит|не заводиться|démarre (pas|plus)|nu porne/i], ['La voiture ne démarre pas', 'Машина не заводится', 'Машина не заводиться', 'Mașina nu pornește']],
  battery: ['auto', { job: 'start' }, [/аккумулят|акумулят|batterie|baterie|bateria/i], ['Remplacement de la batterie', 'Замена аккумулятора', 'Заміна акумулятора', 'Schimbarea bateriei']],
  brakes: ['auto', { job: 'brake' }, [/тормоз(?!ит)|гальм|frein|fr[âa]n[eă]|plaquette/i], ['Réparation des freins', 'Ремонт тормозов', 'Ремонт гальм', 'Repararea frânelor']],
  oil: ['auto', { job: 'oil' }, [/масл[оа]|мастил|оливу|vidange|ulei/i], ['Vidange et filtres', 'Замена масла и фильтров', 'Заміна масла і фільтрів', 'Schimb de ulei și filtre']],
  tyres: ['auto', { job: 'tyre' }, [/(^|[^а-яіїє])шин[аыуи]?(?![а-яіїє])|покрышк|колес|pneu|anvelop|cauciuc/i], ['Changement de pneus', 'Замена шин', 'Заміна шин', 'Schimbarea anvelopelor']],
  dash: ['auto', { job: 'lamp' }, [/(горит|світиться|мигает) \S* ?(чек|check|на прибор)|voyant|martor/i], ['Voyant allumé : diagnostic', 'Горит лампочка на приборах: диагностика', 'Горить лампочка на приладах: діагностика', 'Martor aprins în bord: diagnostic']],
  body: ['auto', { job: 'body' }, [/кузов|вмятин|вм.ятин|царапин|подряпин|carross|(^|\W)bosse|rayure|caroser|zg[âa]ri/i], ['Réparation de carrosserie', 'Ремонт кузова', 'Ремонт кузова', 'Reparații caroserie']],

  washer: ['appl', { job: 'wash' }, [/стирал|пральн|lave-linge|machine [àa] laver|ma[sș]in[aăi] de sp[aă]lat(?! vase)/i], ['Réparation de lave-linge', 'Ремонт стиральной машины', 'Ремонт пральної машини', 'Repararea mașinii de spălat']],
  dish: ['appl', { job: 'dish' }, [/посудом|lave-vaisselle|sp[aă]lat vase/i], ['Réparation de lave-vaisselle', 'Ремонт посудомойки', 'Ремонт посудомийки', 'Repararea mașinii de spălat vase']],
  fridge: ['appl', { job: 'fridge' }, [/холодильн|морозил|frigo|réfrig|congélat|frigider|congelator/i], ['Réparation de réfrigérateur', 'Ремонт холодильника', 'Ремонт холодильника', 'Repararea frigiderului']],
  oven: ['appl', { job: 'oven' }, [/духов|плит[аыиу](?![а-яі])|варочн|(^|\W)four(\W|$)|cuptor|aragaz|plaque de cuisson|gazini[èe]re/i], ['Réparation de four ou plaque', 'Ремонт духовки или плиты', 'Ремонт духовки або плити', 'Repararea cuptorului sau a plitei']],

  clean_home: ['clean', { job: 'flat' }, [W.clean], ['Ménage du logement', 'Уборка жилья', 'Прибирання житла', 'Curățenie în locuință'], .6],
  clean_after: ['clean', { job: 'after' }, [W.clean, /ремонт|travaux|chantier|renov/i], ['Nettoyage après travaux', 'Уборка после ремонта', 'Прибирання після ремонту', 'Curățenie după renovare']],
  windows: ['clean', { job: 'windows' }, [/мыть|помы|мойк|мити|поми|lav(er|age)|nettoy|sp[ăa]l|cur[ăa][țt]/i, /окн|окон|вікн|вікон|vitre|fenêtre|geam/i], ['Lavage de vitres', 'Мытьё окон', 'Миття вікон', 'Spălarea geamurilor']],
  sofa: ['clean', { job: 'sofa' }, [W.clean, /диван|ков[её]р|килим|canapé|tapis|canapea|covor/i], ['Nettoyage de canapé ou tapis', 'Чистка дивана или ковра', 'Чищення дивана або килима', 'Curățarea canapelei sau covorului']],

  relax: ['well', { job: 'mass' }, [W.mass], ['Massage bien-être', 'Массаж для расслабления', 'Масаж для розслаблення', 'Masaj de relaxare']],
  back: ['well', { job: 'mass', mass: 'back' }, [W.mass, /спин|ше[ияюй]|ши[їяю]|(^|\W)dos(\W|$)|nuque|spate|g[âa]t/i], ['Massage bien-être du dos', 'Расслабляющий массаж спины и шеи', 'Розслаблювальний масаж спини і шиї', 'Masaj relaxant de spate și gât']],
  m_sport: ['well', { job: 'mass', mass: 'sport' }, [W.mass, /спорт|sport/i], ['Massage après le sport', 'Массаж после спорта', 'Масаж після спорту', 'Masaj după sport']],
  coach: ['well', { job: 'coach' }, [/тренер|тренир|тренув|фитнес|фітнес|спортмастер|coach|fitness|musculation|antrenor|antrenament/i], ['Coach sportif', 'Личный тренер', 'Особистий тренер', 'Antrenor personal']],
  yoga: ['well', { job: 'yoga' }, [/йог[аиуо]|yoga|пилатес|пілатес|pilates|растяжк|розтяжк|étirement|stretching/i], ['Cours de yoga ou étirements', 'Йога или растяжка', 'Йога або розтяжка', 'Yoga sau stretching']],
  nutri: ['well', { job: 'nutri' }, [/нутриц|нутрило|диетолог|дієтолог|похуд|схудн|(правильн|совет|порад|план)\S*( по| з| щодо)? ?(питани|харчуванн)|nutrition|diétét|perdre du poids|nutri[țt]i|dietetic|sl[ăa]bi/i], ['Conseils en nutrition', 'Советы по питанию (нутрициолог)', 'Поради щодо харчування (нутриціолог)', 'Sfaturi de nutriție']],
  reflex: ['well', { job: 'reflex' }, [/рефлексо|réflexo|reflexo/i], ['Réflexologie plantaire', 'Рефлексология стоп', 'Рефлексологія стоп', 'Reflexologie plantară']],
  calm: ['well', { job: 'calm' }, [/софрол|sophro|sofrolog|медитац|méditation|medita[țt]ie|стресс|стрес(?!с)|stress|relaxation/i], ['Séance de relaxation (sophrologie)', 'Занятие для расслабления (софрология)', 'Заняття для розслаблення (софрологія)', 'Ședință de relaxare (sofrologie)']],

  hair: ['beauty', { job: 'hair' }, [/волос|парикмах|перукар|причёс|причес|зачіск|(стриж|стричь|стригти)(?!.*(газон|трав|куст|кущ|собак|кош|дерев|изгород|живопл))|coiff|cheveux|frizer|coaf|(^|\W)p[ăa]r(ul)?(\W|$)/i], ['Coiffure à domicile', 'Парикмахер: стрижка и причёска', 'Перукар: стрижка і зачіска', 'Coafor: tuns și coafat'], 1.3],
  hair_color: ['beauty', { job: 'hair', hair: 'color' }, [/крас|фарб|мелир|мелір|color|balayage|mèches|vops/i, /волос|cheveux|(^|\W)p[ăa]r(ul)?(\W|$)/i], ['Coloration des cheveux', 'Окрашивание волос', 'Фарбування волосся', 'Vopsirea părului'], 1.3],
  nails: ['beauty', { job: 'nails' }, [/ногт|нігт|маник|манік|педик|гель.?лак|ongle|manucure|pédicure|unghi|manichiur|pedichiur/i], ['Manucure ou pédicure', 'Маникюр или педикюр', 'Манікюр або педикюр', 'Manichiură sau pedichiură'], 1.3],
  makeup: ['beauty', { job: 'make' }, [/макияж|макіяж|визаж|візаж|мейк|майкап|накрас|maquill|machiaj|make.?up/i], ['Maquillage', 'Макияж (визажист)', 'Макіяж (візажист)', 'Machiaj'], 1.3],
  brows: ['beauty', { job: 'brow' }, [/ресниц|бров|(^|\s)вії|(^|\W)cils|sourcil|(^|\W)gene(\W|$)|spr[âa]ncen/i], ['Cils et sourcils', 'Ресницы и брови', 'Вії та брови', 'Gene și sprâncene'], 1.3],
  epil: ['beauty', { job: 'epil' }, [/эпиляц|епіляц|шугаринг|épil|epil(are|at|ez)/i], ['Épilation', 'Эпиляция', 'Епіляція', 'Epilare'], 1.3],
  face: ['beauty', { job: 'face' }, [/косметолог|(уход|догляд|чист|масс?аж)\S* (за |для )?(лиц|обличч)|visage|esthéticien|cosmetic[ăa]|cosmetolog|tratament facial/i], ['Soin du visage', 'Уход за лицом', 'Догляд за обличчям', 'Tratament facial'], 1.3],
  beard: ['beauty', { job: 'beard' }, [/бород|барбер|barbier|(^|\W)barbe(\W|$)|(^|\W)barb[ăa](\W|$)/i], ['Taille de barbe', 'Стрижка бороды (барбер)', 'Стрижка бороди (барбер)', 'Aranjarea bărbii'], 1.4],

  helper: ['rent', { job: 'help' }, [/помощник|помічник|разнорабоч|різнороб|подсобн|(аренд|оренд)\S* (человек|людин|работник|рабоч|робітник)|(человек|людин|рабоч|робітник)\S* на (один |1 )?(день|дня)|manœuvre|journalier|(aide|personne|quelqu'un) pour (la|une|1) journée|zilier|(ajutor|persoan[ăa]|om) pe(ntru)? o zi/i], ['Une aide pour la journée', 'Помощник на день', 'Помічник на день', 'Ajutor pentru o zi'], 2.2],
  r_tool: ['rent', { job: 'tool' }, [RENT, /инструмент|інструмент|дрел|дрил|перфорат|болгарк|outil|perceuse|ponceuse|unelt|bormașin/i], ['Location d’outils', 'Аренда инструмента', 'Оренда інструменту', 'Închiriere de unelte'], 1.5],
  r_mach: ['rent', { job: 'mach' }, [RENT, /техник|технік|экскаватор|екскаватор|трактор|леса|риштуван|бетономеш|бетоноз|échafaud|pelle|engin|bétonnière|utilaj|excavator|schel[ăa]/i], ['Location d’engins ou d’échafaudage', 'Аренда техники или лесов', 'Оренда техніки або риштувань', 'Închiriere de utilaje sau schelă'], 1.5],
  r_car: ['rent', { job: 'car' }, [RENT, /машин|авто|фургон|грузовик|вантажів|прицеп|причеп|voiture|camion|fourgon|utilitaire|remorque|ma[sș]in|dub[ăa]|remorc/i], ['Location de voiture ou camion', 'Аренда машины или грузовика', 'Оренда машини або вантажівки', 'Închiriere de mașină sau camion'], 1.5],
  r_place: ['rent', { job: 'place' }, [/(аренд|оренд|снять|сдам|сдаю|зняти|здам|lou(er|e)|location|[îi]nchiri)/i, /гараж|склад|(^|\s)зал|помещен|приміщен|мастерск|майстерн|комнат|кімнат|квартир|garage|salle|local(?!i)|entrepôt|appartement|chambre|garaj|depozit|sal[ăa]|spa[țt]iu|apartament|camer/i], ['Location d’un lieu', 'Аренда помещения или места', 'Оренда приміщення або місця', 'Închirierea unui loc'], 1.5],
  r_party: ['rent', { job: 'party' }, [RENT, /праздник|свят|стол|стіл|стул|стіл[ьц]|шат[её]р|колонк|fête|tables?|chaises?|tente|sono|petrecere|mese|scaune|cort/i], ['Location pour une fête', 'Аренда для праздника', 'Оренда для свята', 'Închiriere pentru petrecere'], 1.4],
  s_sell: ['sale', { job: 'sell' }, [/прода(м|ю|ть)|продаж|(^|\W)(vend(s|re)|v[âa]nd|vinde)(\W|$)/i], ['Vendre un objet', 'Продать вещь', 'Продати річ', 'Vând un obiect'], 2.2],
  s_buy: ['sale', { job: 'buy' }, [/куп(ить|лю|ити)|(^|\W)(achet(er|e)|cump[ăa]r)(\W|$)/i], ['Acheter un objet', 'Купить вещь', 'Купити річ', 'Cumpăr un obiect'], 2.2],
  s_give: ['sale', { job: 'give' }, [/отдам|віддам|отдать даром|donne (un|une|des|mon|ma)|(^|\W)donez(\W|$)/i], ['Donner un objet', 'Отдать вещь даром', 'Віддати річ безкоштовно', 'Donez un obiect'], 2.2],

  gate: ['weld', { job: 'gate' }, [W.gate], ['Réparation de portail ou clôture en métal', 'Ремонт металлических ворот или забора', 'Ремонт металевих воріт або паркану', 'Repararea porții sau gardului metalic']],
  rail: ['weld', { job: 'rail' }, [/перил|поручн|решётк|решетк|ґрат|rampe|garde-corps|balustrad|grilaj/i], ['Garde-corps ou rampe en métal', 'Металлические перила или решётка', 'Металеві перила або ґрати', 'Balustradă sau grilaj metalic']],
  weld_part: ['weld', { job: 'part' }, [W.weld], ['Travaux de soudure', 'Сварочные работы', 'Зварювальні роботи', 'Lucrări de sudură'], .6],

  open_door: ['lock', { job: 'out' }, [/захлоп|зачинил|не могу (войти|открыть)|не можу (увійти|зайти|відкрити|відчинити)|porte claqu|ouvrir (la |ma )?porte|nu pot (intra|deschide)|потерял\S* ключ|загуби\S* ключ|perdu (mes|les|ma|la) clé|pierdut chei/i], ['Ouverture de porte claquée', 'Открыть захлопнувшуюся дверь', 'Відчинити двері, що захлопнулися', 'Deblocarea ușii închise']],
  lock_change: ['lock', { job: 'change' }, [/замок|замк(?!н)|serrur|[îi]ncuiet|yal[ăe]/i], ['Remplacement de serrure', 'Замена замка', 'Заміна замка', 'Schimbarea încuietorii']],
  key: ['lock', { job: 'key' }, [/ключ|clés?|chei[ea]/i, /слом|застр|зламал|cass|coinc|rupt|bloc/i], ['Clé cassée ou coincée', 'Сломан или застрял ключ', 'Зламаний або застряглий ключ', 'Cheie ruptă sau blocată']],
  shutter: ['lock', { job: 'shutter' }, [/ставн|жалюзи|жалюзі|ролет|рольстав|volet|jaluzel|rulou/i], ['Réparation de volet', 'Ремонт ставней', 'Ремонт віконниць', 'Repararea jaluzelelor']],

  putty: ['paint', { job: 'walls' }, [/шпакл|шпатл|штукатур|enduit|plâtr|gle[tț]|tencui/i], ['Enduit des murs', 'Шпаклёвка стен', 'Шпаклювання стін', 'Gletuirea pereților']],
  door: ['small', {}, [/^(?!.*(ручк|зам[ок]|ключ|откры|відкр|відчин|захлоп|зачин|войти|зайти|увійти|машин|авто|шкаф|шаф|poignée|serrur|clé|clef|claqu|ouvrir|garage|voiture|meuble|clan[țt]|m[âa]ner|ncuiet|yal|deschid|intra|ma[sș]in)).*(двер|(^|\W)portes?(\W|$)|(^|\W)u[sș](i|[ăa])(\W|$))/is], ['Pose ou réparation de porte', 'Установка или ремонт двери', 'Встановлення або ремонт дверей', 'Montarea sau repararea ușii']],
  p_walls: ['paint', { job: 'walls' }, [W.paint], ['Peinture des murs', 'Покраска стен', 'Фарбування стін', 'Vopsirea pereților']],
  p_ceil: ['paint', { job: 'ceiling' }, [W.paint, W.ceil], ['Peinture du plafond', 'Покраска потолка', 'Фарбування стелі', 'Vopsirea tavanului']],
  p_doors: ['paint', { job: 'doors' }, [W.paint, /двер|окн|вікн|(^|\W)portes?(\W|$)|fenêtre|volet|u[sș]i|u[sș][ăa]|geam/i], ['Peinture de portes ou fenêtres', 'Покраска дверей или окон', 'Фарбування дверей або вікон', 'Vopsirea ușilor sau ferestrelor']],
  p_out: ['paint', { job: 'out' }, [W.paint, /фасад|забор|паркан|façade|clôture|fa[țt]ad|(^|\W)gard(ul)?(\W|$)/i], ['Peinture de façade ou clôture', 'Покраска фасада или забора', 'Фарбування фасаду або паркану', 'Vopsirea fațadei sau gardului']],

  grass: ['garden', { job: 'grass' }, [/газон|трав[аыуи]|pelouse|tond(re|euse)|gazon|iarb/i], ['Tonte de pelouse', 'Стрижка газона', 'Стрижка газону', 'Tunderea gazonului']],
  hedge: ['garden', { job: 'hedge' }, [/куст|кущ|изгород|живопл|haie|gard viu/i], ['Taille de haie', 'Стрижка кустов и живой изгороди', 'Стрижка кущів і живоплоту', 'Tunderea gardului viu']],
  tree: ['garden', { job: 'tree' }, [/дерев(?!ян)|abattre|arbre|élag|copac/i], ['Abattage ou élagage d’arbre', 'Спил или обрезка дерева', 'Спилювання або обрізка дерева', 'Tăierea unui copac']],
  yard: ['garden', { job: 'yard' }, [W.clean, /двор|двір|участ|ділянк|(^|\s)сад|terrain|jardin|curte|gr[ăa]din/i], ['Nettoyage du terrain', 'Уборка двора или сада', 'Прибирання двору або саду', 'Curățarea curții sau grădinii']],

  moving: ['move', { job: 'all' }, [/переезд|переезж|переїзд|переїжд|déménag|mutare|m[ăa] mut/i], ['Déménagement', 'Переезд', 'Переїзд', 'Mutare']],
  carry: ['move', { job: 'some' }, [/перевез|перевіз|перевест|грузчик|вантажник|перетащ|transport/i], ['Transport de meubles et cartons', 'Перевозка вещей и мебели', 'Перевезення речей і меблів', 'Transport de mobilă și lucruri']],
  dump: ['move', { job: 'dump' }, [/вывез|вивез|выброс|викину|свалк|хлам|débarras|encombrant|arunc|debaras/i], ['Évacuation de vieux objets', 'Вывоз старых вещей', 'Вивезення старих речей', 'Evacuarea lucrurilor vechi']],

  pc_slow: ['pc', { job: 'slow', dev: 'pc' }, [W.pc, /медлен|тормозит|зависа|повільн|гальмує|(^|\W)lent|rame|[îi]ncet/i], ['Ordinateur lent', 'Медленный компьютер', 'Повільний комп’ютер', 'Calculator lent']],
  pc_dead: ['pc', { job: 'dead', dev: 'pc' }, [W.pc, new RegExp(W.dead.source + '|' + W.fix.source, 'i')], ['Réparation d’ordinateur', 'Ремонт компьютера', 'Ремонт комп’ютера', 'Repararea calculatorului']],
  net: ['pc', { job: 'net' }, [/интернет|інтернет|wi-?fi|вай.?фай|internet/i], ['Panne d’Internet ou de Wi-Fi', 'Не работает интернет или Wi-Fi', 'Не працює інтернет або Wi-Fi', 'Nu merge internetul sau Wi-Fi']],
  printer: ['pc', { job: 'inst', dev: 'pr' }, [/принтер|imprimant/i], ['Installation d’imprimante', 'Настройка принтера', 'Налаштування принтера', 'Instalarea imprimantei']],
  phone_fix: ['pc', { job: 'dead', dev: 'ph' }, [/телефон|téléphone|telefon/i, new RegExp(W.dead.source + '|' + W.fix.source, 'i')], ['Réparation de téléphone', 'Ремонт телефона', 'Ремонт телефону', 'Repararea telefonului']],

  walk: ['pets', { job: 'walk', who: 'dog' }, [/выгул|погул|гулят|вигул|promen(er|ade)|plimb/i], ['Promenade de chien', 'Выгул собаки', 'Вигул собаки', 'Plimbarea câinelui']],
  feed: ['pets', { job: 'feed' }, [/корми|кормл|годува|нагоду|nourrir|hr[ăa]n/i], ['Nourrir un animal en votre absence', 'Кормить животное, пока вас нет', 'Годувати тварину, поки вас немає', 'Hrănirea animalului în lipsa dvs.']],
  keep: ['pets', { job: 'keep' }, [/передерж|перетрим|присмотр|догляну|garder? (mon|ma|mes|un)|pension|[îi]ngrij/i], ['Garde d’animal', 'Передержка животного', 'Перетримка тварини', 'Găzduirea animalului']]
};
const nameIc = { helper: 'helper', r_tool: 'tool', r_mach: 'digger', r_car: 'move', r_place: 'garage', r_party: 'party', s_sell: 'sale', s_buy: 'bag', s_give: 'well', wc_run: 'wc', wc_clog: 'wc', wc_new: 'wc', hot: 'shower', tyres: 'wheel', tv: 'pc', sofa: 'sofa', bulb: 'light', net: 'net', phone_fix: 'phone', relax: 'massage', back: 'massage', m_sport: 'massage', coach: 'dumb', yoga: 'yoga', nutri: 'apple', reflex: 'foot', calm: 'leaf', hair: 'hair', hair_color: 'hair', nails: 'nails', makeup: 'lips', brows: 'eye', epil: 'leaf', face: 'me', beard: 'razor', u_door: 'lock', u_cold: 'heat', nopower: 'light', flood: 'tap' };
const namesOf = c => Object.keys(NAMES).filter(k => NAMES[k][0] === c);
// Все названия, которые подходят к фразе лучше всего. Одно: сайт уверен. Несколько: человек выбирает сам.
function matchNames(s) {
  s = s.replace(/[’ʼ]/g, "'"); let best = 0, r = [];
  for (const k in NAMES) { const [, , re, , w = 1] = NAMES[k]; if (!re || !re.every(x => x.test(s))) continue; const n = re.length * w; if (n > best) { best = n; r = []; } if (n === best) r.push(k); }
  return r;
}
for (const k in NAMES) I['n_' + k] = NAMES[k][3];

/* ---------- уточнения, одинаковые для разных работ ---------- */
const PLACE = { id: 'where', t: 'q_where', o: [['kit', 'r_kit', 'pot'], ['bath', 'r_bath', 'bath'], ['wc', 'wc', 'wc'], ['liv', 'r_liv', 'sofa'], ['bed', 'r_bed', 'bed'], ['out', 'outside', 'garden'], ['gar', L('Garage ou cave', 'Гараж или подвал', 'Гараж або підвал', 'Garaj sau pivniță'), 'garage'], ['dk', 'dk', 'ask']] };
const inside = a => ['kit', 'bath', 'wc', 'liv', 'bed', 'gar'].includes(a.where);
const WHERE2 = L('Où exactement ?', 'Где именно?', 'Де саме?', 'Unde anume?');
const PART = { id: 'part', when: inside, t: WHERE2, o: [['wall', L('Mur', 'Стена', 'Стіна', 'Perete'), 'tiles'], ['ceil', 'ceiling', 'light'], ['floor', L('Sol', 'Пол', 'Підлога', 'Podea'), 'shelf'], ['door', 'doors', 'lock']] };
const PART_KIT = { id: 'part', when: a => a.where === 'kit' && a.from !== 'sink', t: WHERE2, o: [['sink', L('Évier', 'Мойка', 'Мийка', 'Chiuvetă'), 'tap'], ['dish', L('Lave-vaisselle', 'Посудомойка', 'Посудомийка', 'Mașină de spălat vase'), 'appl'], ['else', 'something', 'ask']] };
const PART_BATH = { id: 'part', when: a => a.where === 'bath' && a.from !== 'sink', t: WHERE2, o: [['basin', L('Lavabo', 'Раковина', 'Раковина', 'Lavoar'), 'tap'], ['shower', L('Douche', 'Душ', 'Душ', 'Duș'), 'shower'], ['tub', L('Baignoire', 'Ванна', 'Ванна', 'Cadă'), 'bath'], ['wash', L('Lave-linge', 'Стиральная машина', 'Пральна машина', 'Mașină de spălat'), 'appl']] };
const CARPART = { id: 'part', t: L('Quelle partie de la voiture ?', 'Какая часть машины?', 'Яка частина машини?', 'Ce parte a mașinii?'), o: [['eng', L('Moteur', 'Мотор', 'Мотор', 'Motor'), 'other'], ['whe', L('Roues', 'Колёса', 'Колеса', 'Roți'), 'wheel'], ['cab', L('Intérieur', 'Салон', 'Салон', 'Interior'), 'sofa'], ['ext', L('Extérieur', 'Снаружи', 'Зовні', 'Exterior'), 'auto'], ['dk', 'dk', 'ask']] };
const MAT = { id: 'mat', t: L('Matériel et outils ?', 'Материал и инструмент?', 'Матеріал та інструмент?', 'Materiale și unelte?'), o: [['have', L('Déjà acheté', 'Куплено', 'Куплено', 'Cumpărate'), 'ok'], ['none', L('Pas acheté', 'Не куплено', 'Не куплено', 'Necumpărate'), 'x'], ['part', L('J’en ai une partie', 'Часть есть', 'Частина є', 'Am o parte'), 'half'], ['buy', L('L’artisan achète', 'Пусть купит мастер', 'Нехай купить майстер', 'Cumpără meșterul'), 'bag']] };
const WITH_PLACE = ['light', 'heat', 'small', 'shelf', 'paint', 'clean', 'tiles', 'weld', 'appl', 'other'];
const WITH_PART = ['light', 'small', 'tiles', 'other'];
const WITH_MAT = ['tap', 'light', 'heat', 'small', 'shelf', 'paint', 'tiles', 'weld', 'appl', 'lock', 'garden', 'auto'];
// Вопросы для заявки: где, что сделать, материал. То, что уже понятно из названия, не спрашиваем
function questions(d) {
  const set = d.pb ? NAMES[d.pb][1] : {}, own = CATS[d.cat].filter(q => !['have', 'bought', 'where'].includes(q.id)), q = [];
  if (!d.pb) q.push(own.shift()); // раздел без точного названия: сначала «что случилось»
  if (WITH_PLACE.includes(d.cat) || d.cat === 'tap' && CATS.tap.some(x => x.id === 'where' && x.when(d.ans))) q.push(PLACE);
  if (d.cat === 'tap') q.push(PART_KIT, PART_BATH); else if (WITH_PART.includes(d.cat)) q.push(PART); else if (d.cat === 'auto' && !d.pb) q.push(CARPART);
  q.push(...own); if (WITH_MAT.includes(d.cat)) q.push(MAT);
  return q.filter(x => !(x.id in set) && (!x.when || x.when(d.ans)));
}
Object.assign(I, {
  h_say: ['Dites ce qui est cassé', 'Скажите, что сломалось', 'Скажіть, що зламалося', 'Spuneți ce s-a stricat'],
  h_hear: ['Je vous écoute…', 'Слушаю вас…', 'Слухаю вас…', 'Vă ascult…'],
  h_type: ['Ou écrivez ici', 'Или напишите здесь', 'Або напишіть тут', 'Sau scrieți aici'],
  h_pick: ['Ou choisissez vous-même', 'Или выберите сами', 'Або виберіть самі', 'Sau alegeți singur'],
  u_h: ['Nous avons compris', 'Мы поняли так', 'Ми зрозуміли так', 'Am înțeles așa'],
  u_said: ['Vos mots', 'Как вы сказали', 'Як ви сказали', 'Cum ați spus'],
  u_name: ['Le bon nom', 'Правильное название', 'Правильна назва', 'Denumirea corectă'],
  u_both: ['L’artisan verra les deux textes.', 'Мастер увидит оба текста.', 'Майстер побачить обидва тексти.', 'Meșterul va vedea ambele texte.'],
  u_both2: ['Les autres verront les deux textes.', 'Люди увидят оба текста.', 'Люди побачать обидва тексти.', 'Ceilalți vor vedea ambele texte.'],
  u_not: ['Ce n’est pas ça', 'Это не то', 'Це не те', 'Nu este asta'],
  u_which: ['Qu’est-ce qui correspond ?', 'Что подходит?', 'Що підходить?', 'Ce se potrivește?'],
  u_own: ['Envoyer avec mes mots', 'Отправить моими словами', 'Надіслати моїми словами', 'Trimite cu cuvintele mele'],
  u_own_h: ['Votre demande', 'Ваша заявка', 'Ваша заявка', 'Cererea dvs.'],
  u_own_p: ['Tous les artisans verront vos mots.', 'Ваши слова увидят все мастера.', 'Ваші слова побачать усі майстри.', 'Toți meșterii vor vedea cuvintele dvs.'],
  u_fix: ['Corriger', 'Исправить', 'Виправити', 'Corectează'], u_resay: ['Redire', 'Сказать заново', 'Сказати заново', 'Spune din nou'], u_ready: ['C’est bon', 'Готово', 'Готово', 'Gata'],
  u_none: ['Rien ne correspond', 'Ничего не подходит', 'Нічого не підходить', 'Nimic nu se potrivește'],
  u_cat: ['Choisir un autre service', 'Выбрать другой раздел', 'Вибрати інший розділ', 'Alege alt serviciu'],
  u_now: ['Envoyer tout de suite', 'Отправить сразу', 'Надіслати одразу', 'Trimite imediat'],
  u_more: ['Ajouter des précisions', 'Добавить уточнения', 'Додати уточнення', 'Adaugă detalii'],
  u_more_p: ['Quelques questions simples. Vous pouvez en passer.', 'Несколько простых вопросов. Любой можно пропустить.', 'Кілька простих питань. Будь-яке можна пропустити.', 'Câteva întrebări simple. Puteți sări peste oricare.'],
  skip: ['Passer', 'Пропустить', 'Пропустити', 'Sari peste'],
  month: ['Ce mois-ci', 'В этом месяце', 'Цього місяця', 'Luna aceasta'], date: ['Choisir une date', 'Выбрать дату', 'Вибрати дату', 'Alege data'],
  date_l: ['Quel jour ?', 'Какого числа?', 'Якого числа?', 'În ce zi?'],
  ph_h: ['Une photo aide l’artisan', 'Фото помогает мастеру', 'Фото допомагає майстру', 'O poză îl ajută pe meșter'],
  cat_h: ['Choisissez une ou plusieurs lignes', 'Выберите одно или несколько', 'Виберіть одне або кілька', 'Alegeți una sau mai multe'],
  add: ['Ajouter', 'Добавить', 'Додати', 'Adaugă'], added: ['Ajouté', 'Добавлено', 'Додано', 'Adăugat'],
  cart: ['Mon choix : {n}', 'Мой выбор: {n}', 'Мій вибір: {n}', 'Alegerea mea: {n}'], goon: ['Continuer', 'Продолжить', 'Продовжити', 'Continuă'],
  own_words: ['Pas dans la liste ? Dites-le avec vos mots', 'Нет в списке? Скажите своими словами', 'Немає в списку? Скажіть своїми словами', 'Nu e în listă? Spuneți cu vorbele dvs.'],
  cart_h: ['Vos demandes', 'Ваши заявки', 'Ваші заявки', 'Cererile dvs.'], del: ['Supprimer', 'Удалить', 'Видалити', 'Șterge'],
  pub_all: ['Tout publier ({n})', 'Опубликовать всё ({n})', 'Опублікувати все ({n})', 'Publică tot ({n})'],
  sent: ['C’est envoyé.', 'Отправлено.', 'Надіслано.', 'Trimis.'], client_said: ['Le client a dit', 'Клиент сказал', 'Клієнт сказав', 'Clientul a spus']
});
