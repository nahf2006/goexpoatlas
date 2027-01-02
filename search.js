// محرّك البحث بكل لغات الموقع الـ14 — أطلس المعارض
// CITIES: مفتاح_المدينة|روسي|صيني|هندي|أردو|ياباني|كوري|أسماء لاتينية ثانية   (العربي والإنجليزي من data.js)
// CONCEPTS: إنجليزي|عربي|فرنسي|إسباني|روسي|صيني|ألماني|تركي|برتغالي|هندي|أردو|إندونيسي|ياباني|كوري   (* = بداية الكلمة تكفي)
window.EXPOSEARCH=(()=>{
const CITIES=`vie|Вена|维也纳|विएना|ویانا|ウィーン|비엔나|Vienne,Viena,Wien,Viyana,Wina
hel|Хельсинки|赫尔辛基|हेलसिंकी|ہیلسنکی|ヘルシンキ|헬싱키|Helsinque
lon|Лондон|伦敦|लंदन|لندن|ロンドン|런던|Londres,Londra
ams|Амстердам|阿姆斯特丹|एम्स्टर्डम|ایمسٹرڈم|アムステルダム|암스테르담|Ámsterdam,Amsterdã
waw|Варшава|华沙|वॉरसॉ|وارسا|ワルシャワ|바르샤바|Varsovie,Varsovia,Warschau,Varşova,Varsóvia,Warsawa
mow|Москва|莫斯科|मॉस्को|ماسکو|モスクワ|모스크바|Moscou,Moscú,Moskau,Moskova,Moskwa
bts|Братислава|布拉迪斯拉发|ब्रातिस्लावा|بریٹِسلاوا|ブラチスラバ|브라티슬라바|
rix|Рига|里加|रीगा|ریگا|リガ|리가|
tyo|Токио|东京|टोक्यो|ٹوکیو|東京|도쿄|Tokio,Tóquio
hkg|Гонконг|香港|हाँग काँग|ہانگ کانگ|香港|홍콩|Hongkong
sel|Сеул|首尔|सिओल|سیئول|ソウル|서울|Séoul,Seúl,Seul
syd|Сидней|悉尼|सिडनी|سڈنی|シドニー|시드니|Sídney,Sidney
mel|Мельбурн|墨尔本|मेलबोर्न|ملبورن|メルボルン|멜버른|
ccu|Калькутта|加尔各答|कोलकाता|کولکاتا|コルカタ|콜카타|Calcutta,Calcuta,Kalkutta,Kalküta,Calcutá,Kolkata
sin|Сингапур|新加坡|सिंगापुर|سنگاپور|シンガポール|싱가포르|Singapour,Singapur,Singapura
kul|Куала-Лумпур|吉隆坡|कुआलालंपुर|کوالا لمپور|クアラルンプール|쿠알라룸푸르|
dac|Дакка|达卡|ढाका|ڈھاکہ|ダッカ|다카|Daca,Dakka,Dacca
pnh|Пномпень|金边|नॉम पेन्ह|پنوم پن|プノンペン|프놈펜|
bkk|Бангкок|曼谷|बैंकॉक|بنکاک|バンコク|방콕|
jkt|Джакарта|雅加达|जकार्ता|جکارتہ|ジャカルタ|자카르타|Yakarta,Cakarta,Jacarta
sgn|Хошимин|胡志明市|हो ची मिन्ह सिटी|ہو چی منہ سٹی|ホーチミン|사이공|Hô-Chi-Minh-Ville,Ciudad Ho Chi Minh,Ho-Chi-Minh-Stadt,Ho Chi Minh Kenti,Cidade de Ho Chi Minh,Ho Chi Minh,Ho Chi Minh City
dtt|Детройт|底特律|डेट्रॉयट|ڈیٹرائٹ|デトロイト|디트로이트|Détroit
yto|Торонто|多伦多|टोरंटो|ٹورنٹو|トロント|토론토|
sao|Сан-Паулу|圣保罗|साओ पाउलो|ساؤ پالو|サンパウロ|상파울루|São Paulo
mty|Монтеррей|蒙特雷|मोंटेरेरी|مونٹیری|モンテレイ|몬테레이|
mex|Мехико|墨西哥城|मेक्सिको सिटी|میکسیکو سٹی|メキシコシティー|멕시코 시티|Mexico,Ciudad de México,Mexiko-Stadt,Cidade do México
jnb|Йоханнесбург|约翰内斯堡|जोहांसबर्ग|جوہانسبرگ|ヨハネスブルグ|요하네스버그|Johannesburgo,Joanesburgo
los|Лагос|拉各斯|लागोस|لاگوس|ラゴス|라고스|
abj|Абиджан|阿比让|अबिदजान|عابدجان|アビジャン|아비장|Abiyán
lfw|Ломе|洛美|लोम|لوم|ロメ|로메|Lomé
acc|Аккра|阿克拉|एक्रा|اکّرا|アクラ|아크라|Acra,Akra
nbo|Найроби|内罗毕|नैरोबी|نیروبی|ナイロビ|나이로비|Nairóbi
add|Аддис-Абеба|亚的斯亚贝巴|अदीस अबाबा|عدیس ابابا|アジスアベバ|아디스아바바|Addis-Abeba,Adís Abeba,Addis Abeba,Adis Abeba
lis|Лиссабон|里斯本|लिस्बन|لسبن|リスボン|리스본|Lisbonne,Lisboa,Lissabon,Lizbon
lju|Любляна|卢布尔雅那|ल्यूबेलजाना|لیوبلیانا|リュブリャナ|류블랴나|Liubliana
vno|Вильнюс|维尔纽斯|विल्नियस|وِلنیئس|ヴィリニュス|빌니우스|Vilna
fru|Бишкек|比什凯克|बिश्केक|بشکیک|ビシュケク|비슈케크|Bichkek,Bischkek,Bişkek
akl|Окленд|奥克兰|ऑकलैंड|آکلینڈ|オークランド|오클랜드|
bne|Брисбен|布里斯班|ब्रिस्बन|برسبین|ブリスベン|브리스베인|
per|Перт|珀斯|पर्थ|پرتھ|パース|퍼스|
mnl|Манила|马尼拉|मनीला|منیلا|マニラ|마닐라|Manille
khi|Карачи|卡拉奇|कराची|کراچی|カラチ|카라치|Karatschi,Karaçi
ktm|Катманду|加德满都|काठमांडू|کاٹھمنڈو|カトマンズ|카트만두|Katmandou,Katmandú,Kathmandu,Katmandu
rgn|Янгон|仰光|रंगून|رنگون|ヤンゴン|랑군|Rangoun,Yangón (Rangún),Rangun,Yangon,Rangum,Rangoon
cmb|Коломбо|科伦坡|कोलंबो|کولمبو|コロンボ|콜롬보|Kolombo
ccs|Каракас|加拉加斯|काराकस|کراکاس|カラカス|카라카스|
sdq|Санто-Доминго|圣多明各|सेंटो डोमिंगो|سانتو ڈومنگو|サントドミンゴ|산토도밍고|Saint-Domingue
bru|Брюссель|布鲁塞尔|ब्रूसेल्स|برسلز|ブリュッセル|브뤼셀|Bruxelles,Bruselas,Brüssel,Brüksel,Bruxelas
lux|Люксембург|卢森堡|लक्ज़मबर्ग|لگژمبرگ|ルクセンブルク|룩셈부르크|Luxemburgo,Luxemburg,Lüksemburg,Luksemburg
zrh|Цюрих|苏黎世|ज़्यूरिख़|زیورخ|チューリッヒ|취리히|Zúrich,Zürich,Zürih,Zurique
cph|Копенгаген|哥本哈根|कोपेनहेगन|کوپن ہیگن|コペンハーゲン|코펜하겐|Copenhague,Kopenhagen,Kopenhag
sto|Стокгольм|斯德哥尔摩|स्टॉकहोम|اسٹاک ہوم|ストックホルム|스톡홀름|Estocolmo,Stokholm
dub|Дублин|都柏林|डबलिन|ڈبلن|ダブリン|더블린|Dublín
mcm|Монако|摩纳哥|मोनाको|موناکو|モナコ|모나코|Mónaco,Monako,Mônaco
sof|София|索非亚|सोफ़िया|صوفیہ|ソフィア|소피아|Sofía,Sofya,Sófia
prg|Прага|布拉格|प्राग|پراگ|プラハ|프라하|Praga,Prag,Praha
zag|Загреб|萨格勒布|ज़ाग्रेब|زیگریب|ザグレブ|자그레브|
tpe|Тайбэй|台北|ताईपेई|تائپے|台北|타이베이|Taipéi,Taipeh
uln|Улан-Батор|乌兰巴托|उलानबातर|اولان باتار|ウランバートル|울란바토르|Oulan-Bator,Ulán Bator,Ulan Batur,Ulan Bator
pom|Порт-Морсби|莫尔兹比港|पोर्ट मोरेस्बी|پورٹ موریسبی|ポートモレスビー|포트모르즈비|
bzv|Браззавиль|布拉柴维尔|ब्राज़ाविले|برازاویلے|ブラザビル|브라자빌|Brazzavil
mpm|Мапуту|马普托|मापुटो|مپوٹو|マプト|마푸토|
kla|Кампала|坎帕拉|कंपाला|کیمپالا|カンパラ|캄팔라|
kgl|Кигали|基加利|किगाली|کگالی|キガリ|키갈리|
dkr|Дакар|达喀尔|डकार|ڈکار|ダカール|다카르|
bud|Будапешт|布达佩斯|बुडापेस्ट|بڈاپسٹ|ブダペスト|부다페스트|Budapeşte,Budapeste
beg|Белград|贝尔格莱德|बेलग्रेड|بلغراد|ベオグラード|베오그라드|Belgrado,Belgrad,Beograd
buh|Бухарест|布加勒斯特|बुख़ारेस्ट|بخارسٹ|ブカレスト|부쿠레슈티|Bucarest,Bukarest,Bükreş,Bucareste
ath|Афины|雅典|एथेंस|ایتھنز|アテネ|아테네|Athènes,Atenas,Athen,Atina,Athena
ala|Алматы|阿拉木图|अल्माटी|الماٹی|アルマトイ|알마티|Alma Ata,Almatı
tas|Ташкент|塔什干|ताशकंद|تاشقند|タシケント|타슈켄트|Tachkent,Taskent,Taschkent,Taşkent
bak|Баку|巴库|बाकु|باکو|バクー|바쿠|Bakou,Bakú,Bakü
evn|Ереван|埃里温|येरेवान|یریوان|エレバン|예레반|Erevan,Ereván,Eriwan,Erivan
mct|Маскат|马斯喀特|मस्कट|مسقط|マスカット|무스카트|Mascate,Maskat,Muskat
bgw|Багдад|巴格达|बगदाद|بغداد|バグダッド|바그다드|Bagdad,Bağdat,Bagdá
amm|Амман|安曼|अम्मान|امّان|アンマン|암만|Ammán,Amã
bey|Бейрут|贝鲁特|बेरुत|بیروت|ベイルート|베이루트|Beyrouth,Beyrut,Beirute
cas|Касабланка|卡萨布兰卡|कासाब्लांका|کیسا بلانکا|カサブランカ|카사블랑카|Kazablanka
alg|Алжир|阿尔及尔|अल्जीयर्स|الجیئرس|アルジェ|알제|Alger,Argel,Algier,Cezayir,Aljir
tun|Тунис|突尼斯|ट्यूनिस|تیونس|チュニス|튀니스|Túnez,Tunus,Túnis
tip|Триполи|的黎波里|त्रिपोली|ٹریپولی|トリポリ|트리폴리|Tripoli (Libye),Trípoli,Tripolis,Trablus
thr|Тегеран|德黑兰|तेहरान|تہران|テヘラン|테헤란|Téhéran,Teherán,Teheran,Tahran,Teerã
scl|Сантьяго|圣地亚哥|सैंटियागो|سنٹیاگو|サンチアゴ|산티아고|Santiago de Chile
bue|Буэнос-Айрес|布宜诺斯艾利斯|ब्यूनस आयरस|بیونس آئرس|ブエノスアイレス|부에노스 아이레스|
bog|Богота|波哥大|बोगोटा|بگوٹا|ボゴタ|보고타|Bogotá
lim|Лима|利马|लीमा|لیما|リマ|리마|
ind|Индианаполис|印第安纳波利斯|इंडियानापोलिस|انڈیاناپولس|インディアナポリス|인디애나폴리스|Indianápolis
dar|Дар-эс-Салам|达累斯萨拉姆|दार अस सलाम|دار السلام|ダルエスサラーム|다르에스살람|Dar es-Salam,Daressalam,Darüsselam
fbm|Лубумбаши|卢本巴希|लुबुमबाशी|لوبمباشی|ルブンバシ|루붐바시|
iev|Киев|基辅|कीव|کیو|キーウ|키예프|Kiev,Kiew,Kyiv
msq|Минск|明斯克|मिंस्क|مِنسک|ミンスク|민스크|
kiv|Кишинев|基希讷乌|चिसीनाउ|چیسیناؤ|キシナウ|키시나우|Chisináu,Kişinev,Kishinev
tll|Таллин|塔林|तेलिन|ٹالن|タリン|탈린|Tallin
asb|Ашхабад|阿什哈巴德|अश्गाबात|اشغبت|アシガバード|아슈하바트|Achgabat,Asjabad,Aşgabat,Aşkabat,Asgabate
pbm|Парамарибо|帕拉马里博|पारामारिबो|پراماریبو|パラマリボ|파라마리보|
pos|Порт-оф-Спейн|西班牙港|पोर्ट ऑफ़ स्पेन|پورٹ آف اسپین|ポートオブスペイン|포트오브스페인|Port-d’Espagne,Puerto España
nas|Нассау|拿骚|नासाउ|نساؤ|ナッソー|나소|
sdf|Луисвилл|路易斯维尔|लुइसविले|لوئس ویلے|ルイビル|루이빌|
svx|Екатеринбург|叶卡捷琳堡|येकातेरिनबर्ग|یکاٹیرِنبرگ|エカテリンブルグ|예카테린부르크|Ekaterinbourg,Ekaterimburgo,Jekaterinburg,Ecaterimburgo
tbs|Тбилиси|第比利斯|टबिलिसी|طبلیسی|トビリシ|트빌리시|Tbilissi,Tiflis
adl|Аделаида|阿德莱德|एडिलेड|ایڈیلیڈ|アデレード|애들레이드|Adélaïde,Adelaida
dam|Дамаск|大马士革|दमास्कस|دمشق|ダマスカス|다마스쿠스|Damas,Damasco,Damaskus,Şam
phx|Финикс|凤凰城|फ़ीनिक्स|فینکس|フェニックス|피닉스|
yvr|Ванкувер|温哥华|वैंकूवर|وینکوور|バンクーバー|벤쿠버|
tnr|Антананариву|安塔那那利佛|एंटानानरीवो|انٹاناناریوو|アンタナナリボ|안타나나리보|
nim|Ниамей|尼亚美|नियामी|نیامی|ニアメ|니아메|
nkc|Нуакшот|努瓦克肖特|नौआकशॉट|نواکشوط|ヌアクショット|누악쇼트|Nuakchot
yqr|Реджайна|里贾纳|रेजिना|ریجینا|レジャイナ|리자이나|
gbe|Габороне|哈博罗内|गाबोरोन|گبرون|ハボローネ|가보로네|
lax|Лос-Анджелес|洛杉矶|लॉस एंजिल्स|لاس اینجلس|ロサンゼルス|로스앤젤레스|Los Ángeles
rek|Рейкьявик|雷克雅未克|रेक्याविक|ریکجاوک|レイキャビク|레이캬비크|Reikiavik,Reyk­ja­vík,Reykjavík
dyu|Душанбе|杜尚别|दुशांबे|دوشانبے|ドゥシャンベ|두샨베|Douchanbé,Dusambé,Duschanbe,Duşanbe,Duchambe
ade|Аден|亚丁|आदेन|عدن|アデン|아덴|Adén,Áden
oua|Уагадугу|瓦加杜古|औगाडोगू|اؤگاڈؤگوو|ワガドゥグー|와가두구|Uagadugú
snt|Сантарен|圣塔伦|सैंटारेम|سنٹارین|サンタレム|산타렘|Santarém
ovb|Новосибирск|新西伯利亚|नोवोसिबिर्स्क|نوووسِبِرسک|ノヴォシビルスク|노보시비르스크|Novossibirsk,Nowosibirsk
cor|Кордова|科尔多瓦|कोर्डोबा|کورڈوبا|コルドバ|코르도바|Córdoba
yeg|Эдмонтон|埃德蒙顿|एडमंटन|ایڈمونٹن|エドモントン|에드먼턴|
cun|Канкун|坎昆|कैनकुन|کنکیون|カンクン|칸쿤|Cancún,Cancun
grz|Грац|格拉茨|ग्राज़|گراتس|グラーツ|그라츠|
szg|Зальцбург|萨尔茨堡|साल्ज़बर्ग|سالزبرگ|ザルツブルク|잘츠부르크|Salzbourg,Salzburgo
wel|Вельс|韦尔斯|वेल्स|ویلز|ヴェルス|벨스|
inn|Инсбрук|因斯布鲁克|इंसब्रुक|انسبرک|インスブルック|인스브루크|
jyv|Ювяскюля|于韦斯屈莱|युवास्कुला|یوواسکولا|ユヴァスキュラ|위베스퀼레|
vrn|Верона|维罗纳|वेरोना|ویرونا|ヴェローナ|베로나|Vérone
flr|Флоренция|佛罗伦萨|फ्लोरेंस|فلورنس|フィレンツェ|피렌체,플로렌스|Firenze,Florencia,Florenz,Floransa,Florença
bhx|Бирмингем|伯明翰|बर्मिंघम|برمنگھم|バーミンガム|버밍엄|
utc|Утрехт|乌得勒支|यूट्रेक्ट|اوتریخت|ユトレヒト|위트레흐트|
rtm|Роттердам|鹿特丹|रॉटरडैम|روٹرڈیم|ロッテルダム|로테르담|Róterdam,Roterdã
mst|Маастрихт|马斯特里赫特|मास्ट्रिख्ट|ماسترخت|マーストリヒト|마스트리흐트|
izm|Измир|伊兹密尔|इज़मिर|ازمیر|イズミル|이즈미르|Izmir,Esmirna,Smyrne
ayt|Анталья,Анталия|安塔利亚|अंताल्या|انطالیہ|アンタルヤ|안탈리아|
kya|Конья|科尼亚|कोन्या|قونیہ|コンヤ|코니아|
gzt|Газиантеп|加济安泰普|गाज़ियांटेप|غازی عینتاب|ガズィアンテプ|가지안테프|
ada|Адана|阿达纳|अदाना|ادانا|アダナ|아다나|
poz|Познань|波兹南|पोज़नान|پوزنان|ポズナン|포즈난|Posen,Poznan
nit|Нитра|尼特拉|नित्रा|نیترا|ニトラ|니트라|
tia|Тирана|地拉那|तिराना|تیرانا|ティラナ|티라나|
chb|Тиба|千叶|चिबा|چیبا|千葉|지바|
ngo|Нагоя|名古屋|नागोया|ناگویا|名古屋|나고야|
bjs|Пекин|北京|बीजिंग|بیجنگ|北京|베이징|Pékin,Pekín,Peking,Pekin,Pequim
szx|Шэньчжэнь|深圳|शेन्ज़ेन|شینزین|深圳,深セン,シンセン|선전|
goy|Коян|高阳|गोयांग|گویانگ|高陽,コヤン|고양|
avv|Авалон|阿瓦隆|एवलॉन|ایوالون|アバロン|아발론|
del|Нью-Дели,Дели|新德里,德里|नई दिल्ली,दिल्ली|نئی دہلی,دہلی|ニューデリー,デリー|뉴델리,델리|Nueva Delhi,Neu-Delhi,Yeni Delhi,Nova Délhi,Nova Deli
bom|Мумбаи|孟买|मुंबई|ممبئی|ムンバイ|뭄바이|Bombay,Bombaim
blr|Бангалор,Бенгалуру|班加罗尔|बेंगलुरु,बैंगलोर|بنگلور,بنگلورو|ベンガルール,バンガロール|벵갈루루,방갈로르|Bangalore
noi|Большая Нойда,Нойда|大诺伊达,诺伊达|ग्रेटर नोएडा,नोएडा|گریٹر نوئیڈا,نوئیڈا|グレーター・ノイダ,ノイダ|그레이터 노이다,노이다|
lgk|Лангкави|兰卡威|लंगकावी|لنکاوی|ランカウイ|랑카위|
tgr|Тангеранг|坦格朗|तांगेरांग|تانگیرانگ|タンゲラン|탕에랑|
hanvn|Ханой|河内|हनोई|ہنوئی|ハノイ|하노이|Hanói,Hanoï
orl|Орландо|奥兰多|ऑरलैंडो|اورلینڈو|オーランド|올랜도|
ana|Анахайм|阿纳海姆|ऐनाहाइम|ایناہائم|アナハイム|애너하임|
ymq|Монреаль|蒙特利尔|मॉन्ट्रियल|مونٹریال|モントリオール|몬트리올|Montréal
yyz|Миссиссога|密西沙加|मिसिसागा|مسی ساگا|ミシサガ|미시소가|
yyc|Калгари|卡尔加里|कैलगरी|کیلگری|カルガリー|캘거리|
uio|Кито|基多|क्वीटो|کیٹو|キト|키토|
gua|Гватемала|危地马拉城,危地马拉|ग्वाटेमाला सिटी|گوئٹے مالا سٹی|グアテマラシティ|과테말라시티|Ciudad de Guatemala,Guatemala-Stadt
rao|Рибейран-Прету|里贝朗普雷图|रिबेराओ प्रेटो|ریبیراو پریٹو|リベイラン・プレト|히베이랑프레투|
esteio|Эстейу|埃斯泰乌|एस्टेयो|ایسٹیو|エステイオ|에스테이우|
rio|Рио-де-Жанейро,Рио|里约热内卢,里约|रियो डी जनेरियो,रियो|ریو ڈی جنیرو,ریو|リオデジャネイロ,リオ|리우데자네이루,리우|Río de Janeiro
gdl|Гвадалахара|瓜达拉哈拉|ग्वाडलजारा|گوادالاہارا|グアダラハラ|과달라하라|
pbc|Пуэбла|普埃布拉|पुएब्ला|پیوبلا|プエブラ|푸에블라|
enh|Инглиш-Харбор|英吉利港|इंग्लिश हार्बर|انگلش ہاربر|イングリッシュ・ハーバー|잉글리시하버|
cpt|Кейптаун|开普敦|केप टाउन|کیپ ٹاؤن|ケープタウン|케이프타운|Le Cap,Ciudad del Cabo,Kapstadt,Cidade do Cabo
dur|Дурбан|德班|डरबन|ڈربن|ダーバン|더반|
swp|Свакопмунд|斯瓦科普蒙德|स्वाकोपमुंड|سواکوپمنڈ|スワコプムント|스바코프문트|
vic|Виченца|维琴察|विचेंज़ा|ویچنزا|ヴィチェンツァ|비첸차|Vicence
rmi|Римини|里米尼|रिमिनी|ریمینی|リミニ|리미니|
nue|Нюрнберг|纽伦堡|नूर्नबर्ग|نیورمبرگ|ニュルンベルク|뉘른베르크|Nürnberg,Núremberg,Nurembergue
ess|Эссен|埃森|एसेन|ایسن|エッセン|에센|
ham|Гамбург|汉堡|हैम्बर्ग|ہیمبرگ|ハンブルク|함부르크|Hambourg,Hamburgo
str|Штутгарт|斯图加特|श्टुटगार्ट,स्टटगार्ट|شٹوٹگارٹ|シュトゥットガルト,シュツットガルト|슈투트가르트|
ceq|Канны|戛纳|कान|کان,کینز|カンヌ|칸|
opo|Порту|波尔图|पोर्टो|پورٹو|ポルト|포르투|Oporto
tql|Та-Кали|塔阿里|ता काली|تا قالی|タ・アリ|타칼리|
prn|Приштина|普里什蒂纳|प्रिस्टिना|پریسٹینا|プリシュティナ|프리슈티나|Prishtina,Pristine,Priştine
kun|Каунас|考纳斯|काउनास|کاوناس|カウナス|카우나스|
pus|Пусан|釜山|बुसान|بوسان|釜山,プサン|부산|Pusan
tae|Тэгу|大邱|डेगू|ڈیگو|大邱,テグ|대구|
wlg|Веллингтон|惠灵顿|वेलिंग्टन|ویلنگٹن|ウェリントン|웰링턴|
chc|Крайстчерч|基督城,克赖斯特彻奇|क्राइस्टचर्च|کرائسٹ چرچ|クライストチャーチ|크라이스트처치|
hlz|Гамильтон|哈密尔顿,汉密尔顿|हैमिल्टन|ہیملٹن|ハミルトン|해밀턴|
fdg|Филдинг|菲尔丁|फील्डिंग|فیلڈنگ|フィールディング|필딩|
osa|Осака|大阪|ओसाका|اوساکا|大阪|오사카|
yok|Иокогама|横滨|योकोहामा|یوکوہاما|横浜|요코하마|
ool|Голд-Кост|黄金海岸|गोल्ड कोस्ट|گولڈ کوسٹ|ゴールドコースト|골드코스트|
gnr|Гандинагар|甘地讷格尔|गांधीनगर|گاندھی نگر|ガンディーナガル|간디나가르|
hyd|Хайдарабад|海得拉巴|हैदराबाद|حیدرآباد|ハイデラバード|하이데라바드|
sdg|Серданг|沙登|सर्डांग|سردانگ|セルダン|세르당|
hulmv|Хулхумале|胡鲁马累|हुलहुमाले|ہلہومالے|フルマーレ|훌루말레|
bwn|Бандар-Сери-Бегаван|斯里巴加湾市,斯里巴加湾|बंदर सेरी बेगावन|بندر سری بگاوان|バンダルスリブガワン|반다르스리브가완|
atl|Атланта|亚特兰大|अटलांटा|اٹلانٹا|アトランタ|애틀랜타|
hou|Хьюстон|休斯敦,休斯顿|ह्यूस्टन|ہیوسٹن|ヒューストン|휴스턴|
sfo|Сан-Франциско|旧金山,三藩市|सैन फ्रांसिस्को|سان فرانسسکو|サンフランシスコ|샌프란시스코|São Francisco
mia|Майами|迈阿密|मियामी|میامی|マイアミ|마이애미|
phl|Филадельфия|费城|फिलाडेल्फिया|فلاڈیلفیا|フィラデルフィア|필라델피아|Philadelphie,Filadelfia,Filadélfia
sertaozinho|Сертанзинью|塞尔唐济纽|सर्ताओज़िन्हो|سرتاوزینیو|セルタンジーニョ|세르탕지뉴|
kjk|Кортрейк|科特赖克|कोर्त्रेइक|کورترائک|コルトレイク|코르트레이크|Courtrai
bsl|Базель|巴塞尔|बासेल|بازل|バーゼル|바젤|Bâle,Basilea,Basileia
gva|Женева|日内瓦|जिनेवा|جنیوا|ジュネーブ,ジュネーヴ|제네바|Genève,Ginebra,Genf,Cenevre,Genebra,Jenewa
brn|Берн|伯尔尼|बर्न|برن|ベルン|베른|Berne,Berna
ach|Санкт-Галлен|圣加仑|सेंट गैलेन|سینٹ گالن|ザンクト・ガレン|장크트갈렌|Sankt Gallen,Saint-Gall,San Galo
herning|Хернинг|海宁|हर्निंग|ہیرننگ|ヘアニング|헤르닝|
got|Гётеборг|哥德堡|गोथेनबर्ग|گوتھنبرگ|ヨーテボリ|예테보리|Göteborg,Gotemburgo
jkg|Йёнчёпинг|延雪平|योनशोपिंग|یونشوپنگ|ヨンショーピング|옌셰핑|
lillestrom|Лиллестрём|利勒斯特伦|लिलेस्ट्रोम|للسٹروم|リレストロム|릴레스트룀|Lillestrom
trd|Тронхейм|特隆赫姆|ट्रॉनहैम|ترونہائم|トロンハイム|트론헤임|
rth|Ратанган|拉桑根|रैथैंगन|رتھینگن|ラサンガン|래생건|
tmp|Тампере|坦佩雷|टाम्परे|تامپیرے|タンペレ|탐페레|
pdv|Пловдив|普罗夫迪夫|प्लोवदिव|پلودیو|プロヴディフ|플로브디프|
bus|Батуми|巴统|बातुमी|باتومی|バトゥミ|바투미|Batoumi
brq|Брно|布尔诺|ब्रनो|برنو|ブルノ|브르노|Brünn
krk|Краков|克拉科夫|क्राकोव|کراکوف|クラクフ|크라쿠프|Cracovie,Cracovia,Krakau,Cracóvia,Cracow
kielce|Кельце|凯尔采|कील्स|کیلتسے|キェルツェ|키엘체|
buq|Булавайо|布拉瓦约|बुलावायो|بلاوایو|ブラワヨ|불라와요|
ark|Аруша|阿鲁沙|अरुशा|اروشا|アルーシャ|아루샤|
sou|Саутгемптон|南安普敦|साउथेम्प्टन|ساؤتھمپٹن|サウサンプトン|사우샘프턴|
trn|Турин|都灵|ट्यूरिन|تورین|トリノ|토리노|Torino,Turín,Turim
skg|Салоники|塞萨洛尼基|थेस्सालोनिकी|تھیسالونیکی|テッサロニキ|테살로니키|Thessalonique,Salónica,Selanik,Salonica
nqz|Астана|阿斯塔纳|अस्ताना|آستانہ|アスタナ|아스타나|Nur-Sultan
limassol|Лимасол|利马索尔|लिमासोल|لیماسول|リマソール|리마솔|
mfm|Макао|澳门|मकाऊ|مکاؤ|マカオ|마카오|Macao
nan|Нади|楠迪|नाडी|نادی|ナンディ|난디|
doh|Доха|多哈|दोहा|دوحہ|ドーハ|도하|
kwi|Эль-Кувейт,Кувейт|科威特城,科威特|कुवैत सिटी|کویت سٹی|クウェートシティ,クウェート|쿠웨이트시티,쿠웨이트|Koweït,Kuveyt
bah|Манама|麦纳麦|मनामा|منامہ|マナーマ|마나마|
ebl|Эрбиль|埃尔比勒|एरबिल|اربیل|アルビール|아르빌|
rak|Марракеш|马拉喀什|मराकेश|مراکش|マラケシュ|마라케시|Marrakesh,Marrakesch,Marakeş
mek|Мекнес|梅克内斯|मेकनेस|مکناس|メクネス|메크네스|Meknès,Mequinez
tlv|Тель-Авив|特拉维夫|तेल अवीव|تل ابیب|テルアビブ|텔아비브|Tel-Aviv
maa|Ченнаи|金奈,钦奈|चेन्नई|چنئی|チェンナイ|첸나이|Madras
aga|Агадир|阿加迪尔|अगादिर|اگادیر|アガディール|아가디르|
sannicolas|Сан-Николас-де-лос-Арройос,Сан-Николас|圣尼古拉斯|सैन निकोलस|سان نکولس|サン・ニコラス|산니콜라스|
armstrong|Армстронг|阿姆斯特朗|आर्मस्ट्रॉन्ग|آرمسٹرانگ|アームストロング|암스트롱|
mde|Медельин|麦德林|मेडेलिन|میڈیلین|メデジン|메데인|
aqp|Арекипа|阿雷基帕|अरेक्विपा|اریکیپا|アレキパ|아레키파|
bos|Бостон|波士顿|बोस्टन|بوسٹن|ボストン|보스턴|
pit|Питтсбург|匹兹堡|पिट्सबर्ग|پٹسبرگ|ピッツバーグ|피츠버그|
tulare|Туларе|图莱里|तुलारे|تولاری|トゥーレアリ|툴레어|
highpoint|Хай-Пойнт|海波因特|हाई पॉइंट|ہائی پوائنٹ|ハイポイント|하이포인트|
cac|Каскавел|卡斯卡韦尔|कास्कावेल|کاسکاویل|カスカヴェウ|카스카베우|
kin|Кингстон|金斯敦|किंग्स्टन|کنگسٹن|キングストン|킹스턴|
ygz|Игуасу|伊瓜苏|इगुआज़ू|یگوازو|イグアス|이구아수|Yguazu,Iguazú
abv|Абуджа|阿布贾|अबुजा|ابوجا|アブジャ|아부자|
gne|Гент|根特|गेंट|گینٹ|ヘント,ゲント|헨트,겐트|Gand,Gante,Gent
tay|Тарту|塔尔图|तार्तू|تارتو|タルトゥ|타르투|
led|Санкт-Петербург,Петербург|圣彼得堡|सेंट पीटर्सबर्ग|سینٹ پیٹرزبرگ|サンクトペテルブルク|상트페테르부르크|Saint-Pétersbourg,San Petersburgo,Sankt Petersburg,St. Petersburg,São Petersburgo
cbr|Канберра|堪培拉|कैनबरा|کینبرا|キャンベラ|캔버라|
rok|Рокгемптон|罗克汉普顿|रॉकहैम्पटन|راکہمپٹن|ロックハンプトン|록햄프턴|
dgr|Даргавилл|达格维尔|डार्गाविल|ڈارگاویل|ダーガビル|다가빌|
elj|Эль-Джадида|杰迪代|एल जदीदा|الجدیدہ|アル・ジャディーダ|엘자디다|
pty|Панама|巴拿马城,巴拿马|पनामा सिटी,पनामा|پاناما سٹی,پاناما|パナマシティ,パナマ|파나마시티,파나마|Ciudad de Panamá,Panama-Stadt,Cidade do Panamá
dav|Давид|戴维|डेविड|ڈیوڈ|ダビ|다비드|
sjo|Сан-Хосе|圣何塞|सैन होज़े|سان ہوزے|サンホセ|산호세|
mercedesuy|Мерседес|梅赛德斯|मर्सिडीज|مرسڈیز|メルセデス|메르세데스|
naometoque|Нан-Ми-Токи|南梅托基|नाओ मी टोके|ناؤ می توکے|ナン・メ・トケ|낭메토키|
rvd|Риу-Верди|里奥韦尔迪|रियो वर्डे|ریو ورڈے|リオ・ヴェルデ|히우베르지|
luiseduardo|Луис-Эдуарду-Магальяйнс|路易斯·爱德华多·马加良斯|लुइस एडुआर्डो मैगलहेस|لوئس ایڈورڈو میگلہیس|ルイス・エドゥアルド・マガリャンイス|루이스에두아르두마갈량이스|
gdn|Гданьск|格但斯克|ग्दान्स्क|گدانسک|グダニスク|그단스크|Danzig,Gdansk
sgd|Сегет-Доньи|塞盖特|सेगेट डोनजी|سیگیٹ ڈونی|セゲト・ドニ|세게트돈지|
guh|Ганнеда|冈尼达|गुनेडा|گنیڈا|ガネダー|거네다|
aan|Эль-Айн,Аль-Айн|艾因|अल ऐन|العین|アル・アイン|알아인|
ben|Бенгази|班加西|बेनगाज़ी|بن غازی|ベンガジ|벵가지|
pdp|Пунта-дель-Эсте|埃斯特角城,埃斯特角|पुंटा डेल एस्टे|پونٹا ڈیل ایسٹے|プンタ・デル・エステ|푼타델에스테|
geo|Джорджтаун|乔治敦|जॉर्जटाउन|جارج ٹاؤن|ジョージタウン|조지타운|
sap|Сан-Педро-Сула|圣佩德罗苏拉|सैन पेड्रो सुला|سان پیڈرو سولا|サン・ペドロ・スーラ|산페드로술라|
bth|Ботавилл|博塔维尔|बोथाविल|بوتھاویل|ボタビル|보타빌|
luz|Люцерн|卢塞恩|ल्यूसर्न|لوسرن|ルツェルン|루체른|Luzern,Lucerna
cel|Целе|采列|सेल्ये|سیلیے|ツェリェ|첼레|
lra|Лариса|拉里萨|लारिसा|لاریسا|ラリサ|라리사|
omo|Мостар|莫斯塔尔|मोस्टार|موستار|モスタル|모스타르|
zen|Зеница|泽尼察|ज़ेनिका|زینیتسا|ゼニツァ|제니차|
bhc|Бихач|比哈奇|बिहाच|بیہاچ|ビハチ|비하치|
yei|Бурса|布尔萨|बर्सा|بورصہ|ブルサ|부르사|
xmn|Сямэнь|厦门|शियामेन|شیامن|廈門,アモイ|샤먼|Amoy
lhe|Лахор|拉合尔|लाहौर|لاہور|ラホール|라호르|
yow|Оттава|渥太华|ओटावा|اوٹاوا|オタワ|오타와|
novohamburgo|Нову-Амбургу|新汉堡|नोवो हैम्बर्गो|نووو ہیمبرگو|ノヴォ・アンブルゴ|노부암부르구|
lej|Лейпциг|莱比锡|लीपज़िग|لائپزگ|ライプツィヒ|라이프치히|
fdh|Фридрихсхафен|腓特烈港,弗里德里希港|फ्रेडरिकशाफेन|فریڈرکس ہافن|フリードリヒスハーフェン|프리드리히스하펜|
ctu|Чэнду|成都|चेंगदू|چینگدو|成都|청두|
twb|Тувумба|图文巴|टूवूम्बा|ٹوومبا|トゥーンバ|투움바|
srz|Санта-Крус|圣克鲁斯|सांता क्रूज़|سانتا کروز|サンタクルス|산타크루스|
msy|Новый Орлеан|新奥尔良|न्यू ऑरलियन्स|نیو اورلینز|ニューオーリンズ|뉴올리언스|La Nouvelle-Orléans,Nueva Orleans,Nova Orleans
dornbirn|Дорнбирн|多恩比恩|डोर्नबिर्न|ڈورنبرن|ドルンビルン|도른비른|
tulln|Тульн|图尔恩|टुल्न|ٹولن|トゥルン|툴른|
slc|Солт-Лейк-Сити|盐湖城|साल्ट लेक सिटी|سالٹ لیک سٹی|ソルトレイクシティ|솔트레이크시티|
msp|Миннеаполис|明尼阿波利斯|मिनियापोलिस|منیاپولس|ミネアポリス|미니애폴리스|
anr|Антверпен|安特卫普|एंटवर्प|اینٹورپ|アントワープ|안트베르펜,앤트워프|Anvers,Amberes,Antwerpen,Antuérpia
klu|Клагенфурт|克拉根福|क्लागेनफर्ट|کلاگن فرٹ|クラーゲンフルト|클라겐푸르트|
stj|Сент-Джулианс|圣朱利安斯|सेंट जूलियन|سینٹ جولینز|セント・ジュリアンズ|세인트줄리언스|San Ġiljan
dvo|Давао|达沃|दावाओ|داواؤ|ダバオ|다바오|
qro|Керетаро|克雷塔罗|क्वेरेटारो|کوئریتارو|ケレタロ|케레타로|
bzo|Больцано|博尔扎诺|बोल्ज़ानो|بولزانو|ボルツァーノ|볼차노|Bozen
rdg|Рива-дель-Гарда|里瓦德尔加尔达|रिवा डेल गार्डा|ریوا ڈیل گارڈا|リーヴァ・デル・ガルダ|리바델가르다|
hty|Хенти|亨蒂|हेंटी|ہینٹی|ヘンティ|헨티|
was|Вашингтон|华盛顿|वाशिंगटन|واشنگٹن|ワシントン|워싱턴|
dsm|Де-Мойн|得梅因|डेस मोइनेस|ڈی موئن|デモイン|디모인|
mea|Макаэ|马卡埃|मकाए|ماکائے|マカエ|마카에|
bentogoncalves|Бенту-Гонсалвис|本图贡萨尔维斯|बेंटो गोंकाल्वेस|بینٹو گونسالویس|ベント・ゴンサウヴェス|벤투곤살베스|
gor|Горинхем|霍林赫姆|गोरिनचेम|خورینخیم|ホリンヘム|호린험|
mef|Марш-ан-Фамен|马尔什昂法梅讷|मार्श एन फामेन|مارش آں فامین|マルシュ＝アン＝ファメンヌ|마르슈앙파멘|
vlc|Валенсия|瓦伦西亚|वेलेंसिया|والنسیا,بلنسیہ|バレンシア|발렌시아|València,Valence
mls|Миллстрит|米尔斯特里特|मिलस्ट्रीट|مل اسٹریٹ|ミルストリート|밀스트리트|
grd|Горня-Радгона|上拉德戈纳|गोर्न्या राडगोना|گورنیا رادگونا|ゴルニャ・ラドゴナ|고르냐라드고나|
kzn|Казань|喀山|कज़ान|کازان,قازان|カザン|카잔|Kasan
bhr|Бхаратпур|巴拉特普尔|भरतपुर|بھرت پور|バラトプル|바라트푸르|
kiw|Китве|基特韦|कित्वे|کیٹوے|キトウェ|키트웨|
tmm|Туамасина|图阿马西纳|तोमासिना|توآماسینا|トアマシナ|토아마시나|Tamatave
tsr|Тимишоара|蒂米什瓦拉|तिमिसोआरा|تیمیشوارا|ティミショアラ|티미쇼아라|Temeswar,Temeşvar
pyx|Паттайя|芭提雅,芭堤雅|पटाया|پتایا|パタヤ|파타야|
aoe|Эскишехир|埃斯基谢希尔|एस्कीशेहिर|اسکی شہر|エスキシェヒル|에스키셰히르|
szr|Стара-Загора|旧扎戈拉|स्टारा ज़ागोरा|ستارا زاگورا|スタラ・ザゴラ|스타라자고라|
tpa|Тампа|坦帕|टाम्पा|ٹیمپا|タンパ|탬파|
sjj|Сараево|萨拉热窝|||サラエヴォ|사라예보|Sarajevo
clj|Клуж-Напока|克卢日-纳波卡|||クルジュ＝ナポカ|클루지나포카|Cluj,Kolozsvár,Klausenburg
dfw|Даллас|达拉斯|||ダラス|댈러스|
dtm|Дортмунд|多特蒙德|||ドルトムント|도르트문트|Dortmunt
pmf|Парма|帕尔马|||パルマ|파르마|Parme,Parma
vaduz|Вадуц|瓦杜兹|||ファドゥーツ|파두츠|Vadúz,Vaduc
rmq|Тайчжун|台中|||台中|타이중|Taizhong,Taichung City
pbi|Уэст-Палм-Бич|西棕榈滩|||ウェストパームビーチ|웨스트팜비치|Palm Beach
/*CITIES-END*/`.replace('\n/*CITIES-END*/','');
const COUNTRY=`sa|السعودية,المملكة,KSA,Saudi,saoudite,саудия,саудовская аравия,沙特,サウジ,사우디,सऊदी
ae|الإمارات,UAE,VAE,BAE,ОАЭ,Эмираты,阿联酋,UAE,यूएई,امارات,エミレーツ,에미리트
us|USA,US,أمريكا,امريكا,أمريكا,EEUU,EUA,ABD,США,америка,America,美国,米国,미국,अमेरिका,امریکہ,امریکا,アメリカ
gb|UK,England,Britain,Great Britain,بريطانيا,إنجلترا,انجلترا,Англия,Британия,Angleterre,Inglaterra,İngiltere,Inggris,英国,イギリス,英国,영국,ब्रिटेन,इंग्लैंड,برطانیہ,انگلینڈ,Großbritannien
kr|كوريا,Korea,Corée,Corea,Корея,韩国,韓国,한국,대한민국,Güney Kore,Coreia,कोरिया,کوریا
cn|الصين,China,中国,中國
tr|Turkey,Turkiye,تركيا,Türkei
cz|التشيك,Czech,Czech Republic,Чехия,捷克
nl|هولندا,Holland,Hollande,Holanda,Голландия,Hollanda,荷兰,オランダ,네덜란드,हॉलैंड,ہالینڈ,Belanda
hk|هونج كونج,هونغ كونغ,Hong Kong,香港,Гонконг,홍콩,हांगकांग,हॉन्ग कॉन्ग,ہانگ کانگ,ホンコン
mo|ماكاو,Macau,Macao,澳门,マカオ,마카오,Макао
ru|روسيا,Россия,俄国
cd|DRC,RDC
ci|Ivory Coast,ساحل العاج
de|Deutschland,المانيا`;
// أسماء مشهورة: نمط الاسم الإنجليزي => أسماؤه بلغات ثانية
const ALIAS=String.raw`canton fair => 广交会,中国进出口商品交易会,معرض كانتون,كانتون,Кантонская ярмарка,広州交易会,캔톤페어
^ces 20 => 国际消费电子展,消费电子展,سي إي إس
hannover messe => 汉诺威工业博览会,汉诺威工业展,هانوفر ميسي,Ганноверская ярмарка,ハノーバーメッセ,하노버메쎄
\bbauma\b => 宝马展,宝马工程机械展,باوما
automechanika => 法兰克福汽配展,汽配展,أوتوميكانيكا
gulfood => 海湾食品展,جلفود,غلفود
frankfurt(er)? (book|buch) => 法兰克福书展
^(mwc|mobile world) => 世界移动通信大会,世界移动大会,المؤتمر العالمي للجوال
^gitex => 海湾信息技术展,جيتكس,جايتكس
big 5 => 五大行业展,بيغ 5,بيج 5,بيج فايف,بيغ فايف,Биг 5,Биг Файв,ビッグ5,ビッグファイブ,빅5,빅 5,빅파이브,बिग 5,बिग फाइव,بگ 5,بگ فائیو
\banuga\b => 科隆食品展,أنوجا
\bsial\b => 西雅国际食品展,西雅展,سيال
cosmoprof => 科莫普罗夫,博洛尼亚美容展,كوزموبروف
intersolar => 国际太阳能展,إنترسولار,インターソーラー
^itb  => 柏林国际旅游展,柏林旅游展
^medica  => 杜塞尔多夫医疗展,ميديكا
^(ism|imm)  => 科隆国际展
semicon => 国际半导体展
^ifa  => 柏林消费电子展,柏林国际电子消费品展
^(auto shanghai) => 上海车展
maison ?& ?objet => 巴黎家居装饰博览会,巴黎时尚家居设计展,ميزون إي أوبجيه,ميزون اوبجيه
salone del mobile => 米兰国际家具展,米兰家具展,ミラノサローネ,밀라노 가구박람회
interzum => 科隆家具配件展
^k 20\d\d => 杜塞尔多夫塑料展
^boot  => 杜塞尔多夫游艇展`;
const CONCEPTS=`book*,libro*,livre*,publishing,publisher*,literature|كتاب,كتب,نشر|livre*,édition,librairie|libro*,editorial*|книг*,книж*,издател*|图书,书展,书籍,书,出版|buch,bücher,buchmesse,verlag*|kitap*,yayın*|livro*,editora*|पुस्तक*,किताब*,प्रकाशन|کتاب*,کتب,پبلشنگ|buku,penerbit*|本,書籍,図書,ブック,出版|도서,책,출판
furniture,muebles,meuble*,mobilier,möbel,mobilya|أثاث,مفروشات,موبيليا|meuble*,mobilier,ameublement|mueble*,mobiliario|мебел*|家具|möbel*|mobilya*|móve*,mobiliário|फर्नीचर|فرنیچر|furnitur,mebel|家具|가구
decor*,interior*,home decor,homeware*,houseware*|ديكور*,تصميم داخلي|décoration,déco,intérieur*|decoracion*,interior*,interiorismo|декор*,интерьер*,дизайн интерьера|装饰,室内设计,家居,装潢|dekoration*,einrichtung*,innenarchitektur|dekorasyon*,iç mimari,iç mekan|decoração,interior*|सजावट,इंटीरियर|سجاوٹ,آرائش,انٹیریئر|dekorasi,interior|インテリア,装飾,室内装飾|인테리어,장식,홈데코
home accessor*,household*,homeware*,houseware*,tableware,kitchenware|أدوات منزلية,مستلزمات منزلية,إكسسوارات المنزل|articles ménagers,arts de la table,articles de maison|artículos para el hogar,menaje,hogar|товары для дома,посуд*|家居用品,家庭用品,餐具|haushaltswaren,wohnaccessoires,geschirr|ev eşyaları,züccaciye,mutfak eşyaları|utilidades domésticas,artigos para o lar|घरेलू सामान,बर्तन|گھریلو سامان,برتن|peralatan rumah tangga|家庭用品,生活雑貨,食器|생활용품,주방용품,식기
kitchen*,cookware|مطبخ,مطابخ|cuisine*|cocina*|кухн*,кухон*|厨房,橱柜,厨具|küche*|mutfak*|cozinha*|रसोई*,किचन|باورچی خانہ,کچن|dapur|キッチン,台所,厨房|주방,부엌
bathroom*,sanitary*|حمام,حمامات,أدوات صحية|salle de bain*,sanitaire*|baño*,sanitario*|ванн*,сантехник*|卫浴,浴室,洁具|bad,badezimmer,sanitär*|banyo*,vitrifiye|banheiro*,sanitário*|बाथरूम,सैनिटरी|باتھ روم,سینیٹری|kamar mandi,saniter|バスルーム,浴室,衛生陶器|욕실,위생도기
light*,lighting,led|إضاءة,إنارة,مصابيح|éclairage*,luminaire*,lumière*|iluminación,luz,luminaria*|освещен*,светотехн*,свет|照明,灯饰,灯光,灯具|licht*,beleuchtung*,leuchten|aydınlatma*,ışık|iluminação,luminária*|प्रकाश,लाइटिंग,रोशनी|روشنی,لائٹنگ|pencahayaan,lampu|照明,ライティング|조명
gift*,souvenir*,giftware|هدايا,هدية|cadeau*|regalo*|подар*,сувенир*|礼品,礼物|geschenk*|hediye*,hediyelik|presente*,brinde*|उपहार*,गिफ्ट|تحائف,تحفہ,گفٹ|hadiah,cinderamata,suvenir|ギフト,贈答品,ギフトショー|선물,기프트
food*,alimentation,alimentaria,alimentos,foodstuff*,grocer*|أغذية,غذاء,طعام,مواد غذائية,مأكولات|alimentation,alimentaire*,agroalimentaire*,nourriture|alimento*,alimentación,alimentaria*,comida|продукт* питания,пищев*,продовольств*,еда,питани*|食品,食物,餐饮|lebensmittel*,nahrung*,essen und trinken|gıda*,yiyecek*|alimento*,alimentação,alimentícia*,comida|खाद्य,खाना,भोजन,फूड|خوراک,غذائی,کھانا,کھانے,فوڈ|makanan,pangan,kuliner|食品,フード,食べ物|식품,음식,푸드
beverage*,drink*,spirits|مشروبات|boisson*,spiritueux|bebida*|напит*|饮料,酒水|getränk*|içecek*|bebida*|पेय|مشروب*|minuman|飲料,ドリンク|음료
coffee,café,cafe,espresso|قهوة,القهوة,كوفي,بن|café*|café*|кофе*|咖啡|kaffee*|kahve*|café*|कॉफी,कॉफ़ी|کافی,قہوہ|kopi|コーヒー,珈琲|커피
tea|شاي|thé|té|чай,чая|茶,茶叶|tee|çay|chá|चाय|چائے|teh|茶,お茶,紅茶|차,홍차
wine*,vin,vino,vinho,wein|نبيذ|vin,vins,viticol*|vino*,vitivinícol*|вино,вина,винодел*|葡萄酒,红酒|wein*|şarap*|vinho*|वाइन|وائن|anggur|ワイン|와인
bakery,baker*,pastry,bread|مخابز,مخبوزات,خبز,معجنات|boulangerie*,pâtisserie*|panadería*,pastelería*|хлеб*,выпеч*,кондитер*,пекар*|烘焙,面包|bäckerei*,backwaren,bäcker*|fırın*,unlu mamul*,pastacılık|padaria*,panificação,confeitaria|बेकरी|بیکری|roti,bakeri|ベーカリー,製パン,パン|베이커리,제과,제빵
confection*,sweets,chocolate*|حلويات,شوكولاتة|confiserie*,chocolat*|confitería*,chocolate*,dulces|кондитерск*,шоколад*,сладост*|糖果,巧克力,甜食|süßwaren,schokolade*|şekerleme*,çikolata*|confeitaria,chocolate*,doces|मिठाई*,चॉकलेट|مٹھائی*,چاکلیٹ|permen,cokelat,kembang gula|菓子,チョコレート,スイーツ|제과,초콜릿,사탕
dairy,milk,cheese*|ألبان,حليب,أجبان|laitier*,lait,fromage*|lácteo*,leche,queso*|молоч*,молоко,сыр,сыры|乳制品,奶制品,奶酪|milch*,molkerei*,käse*|süt,süt ürünleri,peynir*|laticínio*,leite,queijo*|डेयरी,दूध|ڈیری,دودھ|susu,produk susu,keju|乳製品,酪農,チーズ|유제품,낙농,치즈
meat*,poultry|لحوم,لحم,دواجن|viande*,volaille*|carne*,avícola*,avicultura|мяс*,птицевод*|肉类,肉,家禽,禽肉|fleisch*,geflügel*|et ürünleri,et,tavukçuluk,kanatlı*|carne*,avícola*,avicultura|मांस,मुर्गी पालन,पोल्ट्री|گوشت,پولٹری,مرغبانی|daging,unggas|食肉,肉,家禽|육류,고기,가금
seafood,fish,fisher*,aquaculture|أسماك,سمك,مأكولات بحرية,استزراع سمكي|poisson*,fruits de mer,aquaculture,pêche|pescado*,marisco*,acuicultura,pesca|рыб*,морепродукт*,аквакультур*|海鲜,水产,渔业|fisch*,meeresfrüchte,aquakultur|balık*,su ürünleri,deniz ürünleri|pescado*,frutos do mar,aquicultura,pesca|मछली,समुद्री भोजन,मत्स्य|مچھلی,سمندری غذا,ماہی پروری|ikan,makanan laut,perikanan,akuakultur|水産,シーフード,魚,漁業|수산*,해산물,생선
fruit*,vegetable*,produce|فواكه,خضار,خضروات|fruit*,légume*|fruta*,hortaliza*,verdura*|фрукт*,овощ*|水果,蔬菜,果蔬|obst,früchte,gemüse|meyve*,sebze*|fruta*,legume*,verdura*|फल,सब्जी*|پھل,سبزی*|buah,buah-buahan,sayur*|果物,野菜,青果|과일,채소,야채
halal|حلال|halal|halal|халял*|清真|halal|helal|halal|हलाल|حلال|halal|ハラル,ハラール|할랄
organic*|عضوي,عضوية|bio,biologique*|orgánico*,ecológico*|органическ*|有机|bio*,ökologisch*|organik*|orgânico*|जैविक|نامیاتی,آرگینک|organik|オーガニック,有機|유기농
agri*,agro*,farm*,agriculture|زراعة,زراعي,زراعية,مزارع|agricol*,agriculture|agrícola*,agricultura,agropecuari*,agro*|сельск*,сельхоз*,аграрн*,агро*,земледел*|农业,农|landwirtschaft*,agrar*|tarım*|agrícola*,agricultura,agropecuári*,agro*|कृषि,खेती|زراعت,زرعی|pertanian|農業|농업,농기계
livestock,animal*,cattle,veterinary|مواشي,ثروة حيوانية,حيوانات,بيطري,بيطرية|élevage*,bétail,animaux,vétérinaire*|ganader*,ganado,animal*,veterinari*|животновод*,скот*,ветеринар*,животн*|畜牧,牲畜,兽医,动物|vieh*,nutztier*,tiere,tierhaltung,veterinär*|hayvancılık,hayvan*,veteriner*|pecuári*,gado,anima*,veterinári*|पशुधन,पशु*|مویشی,جانور*,ویٹرنری|peternakan,ternak,hewan|畜産,家畜,動物,獣医|축산,가축,동물,수의
garden*,horticulture,landscap*,flower*,plants,floral|حدائق,حديقة,زهور,بستنة,نباتات|jardin*,horticultur*,fleur*,plante*|jardin*,horticultura,flor*,plantas|сад,сады,садовод*,цвет*,ландшафт*|园艺,花卉,园林,花园|garten*,gartenbau,blumen,pflanzen|bahçe*,çiçek*,peyzaj|jardi*,horticultura,flor*,plantas|बागवानी,बगीचा,फूल|باغبانی,باغ*,پھول*|taman,berkebun,hortikultura,bunga|園芸,ガーデン,花,庭園|원예,정원,꽃,조경
beauty,cosmetic*,skincare,make-up,makeup,haircare,hair|تجميل,مستحضرات تجميل,مكياج,جمال,العناية بالبشرة|beauté,cosmétique*|belleza,cosmétic*,estética|красот*,космети*|美容,化妆品,美妆|beauty,kosmetik*,schönheit*|güzellik*,kozmetik*|beleza,cosmétic*,estética|सौंदर्य,कॉस्मेटिक*,ब्यूटी|خوبصورتی,کاسمیٹکس,بیوٹی|kecantikan,kosmetik|美容,化粧品,コスメ,ビューティー|미용,화장품,뷰티
perfume*,fragrance*|عطور,عطر|parfum*|perfum*,fragancia*|парфюм*,духи|香水,香氛|parfüm*,duft,düfte|parfüm*|perfum*,fragrância*|इत्र,परफ्यूम|عطر,عطریات,پرفیوم|parfum,wewangian|香水,フレグランス|향수
fashion,apparel,clothing,garment*,womenswear,menswear,mode|أزياء,ملابس,موضة|mode,habillement,vêtement*,prêt-à-porter|moda,ropa,confección|мод*,одежд*|时装,服装,时尚|mode,bekleidung*|moda,giyim*,hazır giyim|moda,vestuário,roupa*,confecç*|फैशन,वस्त्र,कपड़े,परिधान|فیشن,ملبوسات,کپڑے|mode,fesyen,pakaian,busana|ファッション,アパレル,衣料|패션,의류
textile*,fabric*,yarn*,fibre*,fiber*|منسوجات,أقمشة,نسيج,غزل|textile*,tissu*|textil*,tejido*,telas|текстил*,ткан*|纺织,面料,纱线,布料|textil*,stoffe,garne|tekstil*,kumaş*,iplik*|têxt*,tecido*|वस्त्र,टेक्सटाइल,कपड़ा|ٹیکسٹائل,کپڑا|tekstil,kain|テキスタイル,繊維,生地|섬유,원단,직물
jewel*,gold,diamond*,gemstone*|مجوهرات,ذهب,حلي,ألماس|bijou*,joaillerie,joyau*,or et bijoux|joyer*,joya*,oro|ювелир*,украшен*,золот*|珠宝,首饰,黄金,钻石|schmuck*,juwel*|mücevher*,takı,altın|joalheria,joia*,ouro|आभूषण,ज्वेलरी,सोना,गहने|زیورات,جیولری,سونا|perhiasan,emas|宝飾,ジュエリー,宝石|보석,주얼리,귀금속
watch,watches,clock*|ساعات,ساعة|montre*,horlogerie|reloj*|часы,часов*|钟表,手表|uhr,uhren|saat*|relógio*,relojoaria|घड़ी,घड़ियां|گھڑی,گھڑیاں|jam tangan,arloji|時計,腕時計,ウォッチ|시계
footwear,shoe*|أحذية,حذاء|chaussure*|calzado*,zapato*|обув*|鞋,鞋类|schuh*|ayakkabı*|calçado*,sapato*|जूते,फुटवियर|جوتے,فٹ ویئر|sepatu,alas kaki|靴,シューズ,フットウェア|신발,구두
leather|جلود,جلد|cuir*|cuero*,piel|кож*|皮革|leder*|deri*|couro*|चमड़ा,चमड़े|چمڑا,چمڑے|kulit|皮革,レザー|가죽,피혁
construct*,building*,build,bau,batiment,buildtech,buildex*,buildcon|بناء,تشييد,إنشاءات,مقاولات,مواد بناء|construction*,bâtiment*,btp|construcci*|строител*,строй*|建筑,建材,建设|bau,baustoffe,bauwesen,baumaschinen|inşaat*,yapı|construç*|निर्माण|تعمیر*,تعمیرات|konstruksi,bangunan,pembangunan|建設,建築,建材|건설,건축,건자재
real estate,property,proptech,housing|عقار,عقارات,عقاري,عقارية|immobilier*|inmobiliari*,bienes raíces|недвижим*|房地产,地产,房产|immobilie*|gayrimenkul*,emlak*|imobiliári*,imóve*|रियल एस्टेट,अचल संपत्ति,संपत्ति|رئیل اسٹیٹ,جائیداد|real estat,properti|不動産|부동산
architect*,urban|عمارة,هندسة معمارية,تخطيط عمراني|architectur*|arquitect*|архитектур*|建筑设计,建筑学|architektur*|mimarlık*,mimari|arquitet*|वास्तुकला,आर्किटेक्चर|فن تعمیر,آرکیٹیکچر|arsitektur|建築設計|건축설계,건축
wood*,timber|أخشاب,خشب,نجارة|bois|madera*|древес*,дерево*,деревообр*|木材,木工|holz*|ahşap*,ağaç işleri|madeira*|लकड़ी|لکڑی|kayu|木材,木工|목재,목공
stone,marble,tile*,ceramic*|حجر,رخام,سيراميك,بلاط|pierre*,marbre*,carrelage,céramique*|piedra*,mármol*,cerámic*,azulejo*|камень,камн*,мрамор*,керамик*,плитк*|石材,大理石,陶瓷,瓷砖|naturstein,marmor*,keramik*,fliesen|doğal taş,mermer*,seramik*|pedra*,mármore*,cerâmic*|पत्थर,संगमरमर,सिरेमिक,टाइल*|پتھر,سنگ مرمر,ماربل,سرامک,ٹائل*|batu,marmer,keramik,ubin|石材,大理石,セラミック,タイル|석재,대리석,세라믹,타일
heating,ventilation,hvac,air conditioning,refrigerat*|تكييف,تدفئة,تهوية,تبريد|chauffage*,climatisation,ventilation,réfrigération,froid|climatización,calefacción,ventilación,refrigeración|отоплен*,вентиляц*,кондиционир*,холодил*|暖通,空调,供暖,制冷,通风|heizung*,klima*,lüftung*,kälte*|iklimlendirme*,ısıtma*,klima*,soğutma*,havalandırma*|climatização,aquecimento,ventilação,refrigeração|एयर कंडीशनिंग,हीटिंग,प्रशीतन|ایئر کنڈیشننگ,ہیٹنگ,ریفریجریشن|pendingin,pemanas,ventilasi,tata udara|空調,暖房,換気,冷凍|냉난방,공조,냉동,환기
technolog*,tech|تقنية,تقنيات,تكنولوجيا,التقنية|technologi*|tecnolog*|технолог*|科技,技术|technologie*,technik*|teknoloji*|tecnologi*|प्रौद्योगिकी,तकनीक*,टेक्नोलॉजी|ٹیکنالوجی|teknologi|テクノロジー,技術|기술,테크놀로지
artificial intelligence,ai,machine learning|ذكاء اصطناعي|intelligence artificielle,ia|inteligencia artificial,ia|искусственный интеллект,ии|人工智能|künstliche intelligenz,ki|yapay zeka|inteligência artificial,ia|कृत्रिम बुद्धिमत्ता,एआई|مصنوعی ذہانت,اے آئی|kecerdasan buatan,ai|人工知能|인공지능
electronic*,electronica,semicon*,semiconductor*|إلكترونيات,أشباه الموصلات|électronique*,semi-conducteur*|electrónic*,semiconductor*|электрон*,полупроводник*|电子,半导体,消费电子|elektronik*,halbleiter*|elektronik*,yarı iletken*|eletrônic*,semicondutor*|इलेक्ट्रॉनिक*,सेमीकंडक्टर|الیکٹرانک*,سیمی کنڈکٹر|elektronik,semikonduktor|電子,エレクトロニクス,半導体|전자,반도체
robot*,automat*|روبوتات,روبوت,أتمتة|robot*,automatisation,automatisme*|robot*,automatización|робот*,автоматиз*|机器人,自动化|robot*,automatisierung*,automation|robot*,otomasyon*|robô*,robótic*,automação|रोबोट*,स्वचालन,ऑटोमेशन|روبوٹ*,آٹومیشن|robot*,otomasi,otomatisasi|ロボット,自動化,オートメーション|로봇,자동화
cyber*,cybersecurity|أمن سيبراني,سيبراني|cybersécurité|ciberseguridad|кибербезопасност*|网络安全|cybersicherheit*,it-sicherheit|siber güvenlik|cibersegurança|साइबर सुरक्षा,साइबर|سائبر سیکیورٹی,سائبر|keamanan siber|サイバーセキュリティ|사이버보안,사이버
software,digital,cloud,data,it|برمجيات,رقمي,رقمية,سحابة|logiciel*,numérique*,informatique*|software,digital*,informátic*|программн*,цифров*|软件,数字,数字化,云计算|software,digital*|yazılım*,dijital*,bilişim|software,digital,digitais,informátic*|सॉफ्टवेयर,डिजिटल|سافٹ ویئر,ڈیجیٹل|perangkat lunak,digital|ソフトウェア,デジタル,クラウド|소프트웨어,디지털
telecom*,communications,5g|اتصالات|télécom*|telecomunicac*,telecom*|телеком*,связь|通信,电信|telekommunikation*|telekom*,haberleşme|telecomunicaç*,telecom*|दूरसंचार|ٹیلی کمیونیکیشن,ٹیلی کام|telekomunikasi|通信,テレコム|통신
game,games,gaming,esports|ألعاب إلكترونية,ألعاب الفيديو,قيمنق|jeu*,jeux vidéo,gaming|videojuego*,juego*|игр*,игров*|游戏,电竞|spiel*,gaming,videospiele|oyun*|jogo*,games|गेम*,गेमिंग|گیم*,گیمنگ|game,gim,permainan|ゲーム,eスポーツ|게임,e스포츠
toy*,kids,children*,baby|ألعاب أطفال,ألعاب,أطفال,مواليد|jouet*,enfant*,bébé*,puériculture|juguete*,niño*,infantil*,bebé*|игруш*,детск*,дети|玩具,儿童,婴童,母婴|spielwaren,spielzeug*,kinder*,baby|oyuncak*,çocuk*,bebek*|brinquedo*,criança*,infanti*,bebê*|खिलौने,खिलौना,बच्चे,बच्चों|کھلونے,بچے,بچوں|mainan,anak,anak-anak,bayi|おもちゃ,玩具,子供,ベビー,キッズ|완구,장난감,어린이,유아,아기
stationery,office,paper|قرطاسية,أدوات مكتبية,مكاتب,ورق|papeterie*,bureau*,papier*|papelería*,oficina*,papel|канцеляр*,офис*,бумаг*|文具,办公,纸业,纸张|schreibwaren,papier*,büro*|kırtasiye*,ofis*,kağıt*|papelaria*,escritório*,papel|स्टेशनरी,कार्यालय,कागज|اسٹیشنری,دفتر*,کاغذ|alat tulis,kantor,kertas|文具,オフィス,紙|문구,사무,종이,제지
print*,signage,graphic*,label*|طباعة,لافتات|impression*,imprimerie,signalétique|impresión*,imprenta,rotulación|печат*,полиграф*,реклам*|印刷,标识,广告|druck*,werbetechnik|baskı*,matbaa*,tabela|impressão,gráfic*,sinalização|मुद्रण,प्रिंटिंग|پرنٹنگ,طباعت|percetakan,cetak|印刷,プリント,サイン|인쇄,프린팅,사인
packag*,pack,packtech|تغليف,تعبئة,تعبئة وتغليف|emballage*|envase*,embalaje*|упаков*|包装|verpackung*|ambalaj*|embalage*|पैकेजिंग|پیکیجنگ|kemasan,pengemasan|包装,パッケージ|포장,패키징
plastic*,rubber,polymer*|بلاستيك,مطاط,لدائن|plastique*,caoutchouc|plástico*,caucho|пластмасс*,пластик*,каучук*,резин*|塑料,橡胶|kunststoff*,kautschuk,gummi|plastik*,kauçuk*|plástico*,borracha|प्लास्टिक,रबर|پلاسٹک,ربڑ|plastik,karet|プラスチック,ゴム|플라스틱,고무
chemical*,chemistry,petrochemical*,paint*,coating*|كيماويات,كيميائية,بتروكيماويات,دهانات,طلاء|chimi*,pétrochimi*,peinture*,revêtement*|químic*,petroquímic*,pintura*,recubrimiento*|хими*,нефтехим*,краск*,покрыт*|化工,化学,石化,涂料|chemie*,chemikalien,farben,beschichtung*|kimya*,petrokimya,boya*,kaplama|químic*,petroquímic*,tinta*,revestimento*|रसायन*,पेट्रोकेमिकल*,पेंट*|کیمیکل*,پیٹرو کیمیکل*,پینٹ*|kimia,petrokimia,cat,pelapis|化学,石油化学,塗料|화학,석유화학,도료,페인트
machine*,machinery,machine tool*|آلات,مكائن,ماكينات,معدات|machine*,machines-outils|máquina*,maquinaria*,máquina-herramienta|машин*,станк*,оборудован*|机械,机床,设备|maschine*,werkzeugmaschinen|makine*,takım tezgahları|máquina*,maquinário*|मशीन*,मशीनरी|مشین*,مشینری|mesin,permesinan|機械,工作機械,マシン|기계,공작기계
metal*,steel,alumin*,welding,foundry|معادن,حديد,صلب,ألمنيوم,لحام|métal*,métaux,acier*,aluminium,soudage,fonderie|metal*,acero*,aluminio,soldadura,fundición|металл*,стал*,алюмин*,сварк*|金属,钢铁,铝,焊接,铸造|metall*,stahl*,aluminium,schweißen,gießerei*|metal*,çelik*,alüminyum,kaynak,döküm|metal*,aço*,alumínio,soldagem,fundição|धातु,इस्पात,स्टील,वेल्डिंग|دھات*,اسٹیل,فولاد,ویلڈنگ|logam,baja,aluminium,pengelasan|金属,鉄鋼,アルミ,溶接,鋳造|금속,철강,알루미늄,용접
manufactur*,industr*,factory,produktion|صناعة,صناعي,صناعية,تصنيع,مصانع|industri*,fabrication,usine*|industri*,manufactur*,fabricación|промышлен*,производств*,индустри*|工业,制造,制造业|industrie*,fertigung*,produktion*|sanayi*,endüstri*,imalat*,üretim|industri*,indústria*,manufatura,fabricação|उद्योग*,औद्योगिक,विनिर्माण|صنعت*,صنعتی,مینوفیکچرنگ|industri,manufaktur|工業,産業,製造|산업,공업,제조
hardware,tool,tools|عدد,أدوات,عدد يدوية|outillage*,quincaillerie*,outil*|ferretería*,herramienta*|инструмент*,метиз*|五金,工具|werkzeug*,eisenwaren|hırdavat*,el aletleri|ferramenta*,ferragem,ferragens|हार्डवेयर,औजार|ہارڈویئر,اوزار|perkakas,alat|工具,ハードウェア,金物|공구,하드웨어,철물
energy,power,electric*,energía|طاقة,كهرباء|énergie*,électricité,électrique*|energía*,energétic*,eléctric*,electricidad|энерг*,электр*|能源,电力,电气|energie*,strom,elektro*|enerji*,elektrik*|energia*,energétic*,elétric*,eletricidade|ऊर्जा,बिजली|توانائی,بجلی|energi,listrik|エネルギー,電力,電気|에너지,전력,전기
renewable*,solar,photovoltaic*,wind energy,wind power,pv|طاقة متجددة,طاقة شمسية,شمسية,متجددة|énergies renouvelables,énergie renouvelable,énergie solaire,solaire*,photovoltaïque,éolien*|energías renovables,energía renovable,energía solar,solar,renovable*,fotovoltaic*,eólic*|возобновляем*,солнечн*,ветроэнерг*|可再生能源,新能源,太阳能,光伏,风能|erneuerbare energien,erneuerbar*,solar*,photovoltaik,windenergie|yenilenebilir enerji,yenilenebilir,güneş enerjisi,güneş,rüzgar enerjisi|energias renováveis,energia renovável,energia solar,solar,renováve*,fotovoltaic*,eólic*|नवीकरणीय ऊर्जा,सौर ऊर्जा,सौर,पवन ऊर्जा|قابل تجدید توانائی,شمسی توانائی,شمسی|energi terbarukan,energi surya,tenaga surya,surya|再生可能エネルギー,太陽光,ソーラー,風力|재생에너지,신재생에너지,태양광,태양에너지,풍력
oil,gas,petroleum,lng,oilfield|نفط,غاز,بترول,النفط والغاز|pétrole*,gaz|petróleo*,petroler*,gas|нефт*,газ,газов*|石油,天然气,油气|öl und gas,erdöl,erdgas,gas|petrol*,doğalgaz,gaz|petróleo*,gás|तेल,गैस,पेट्रोलियम|تیل,گیس,پیٹرولیم|minyak,gas,migas|石油,ガス,天然ガス|석유,가스
hydrogen,battery,batteries,energy storage|هيدروجين,بطاريات,تخزين الطاقة|hydrogène,batterie*,stockage d'énergie|hidrógeno,batería*,almacenamiento de energía|водород*,аккумулятор*,батаре*|氢能,氢,电池,储能|wasserstoff*,batterie*,energiespeicher*|hidrojen*,batarya*,pil,enerji depolama|hidrogênio,bateria*,armazenamento de energia|हाइड्रोजन,बैटरी|ہائیڈروجن,بیٹری*|hidrogen,baterai|水素,バッテリー,電池,蓄電|수소,배터리,이차전지
mining,mineral*,mine,mines|تعدين,مناجم|mine*,minier*,exploitation minière|minería*,minero*,minera*|горн*,добыч*|矿业,采矿,矿山|bergbau*|madencilik*,maden*|mineração,mineradora*|खनन|کان کنی,معدنیات|pertambangan,tambang|鉱業,鉱山,採掘|광업,광산
water,wastewater,desalination,irrigation|مياه,تحلية,ري|eau,eaux,irrigation|agua*,riego|вод*,водоснабж*,орошен*|水处理,水务,水,灌溉|wasser*,abwasser*,bewässerung*|su teknolojileri,su arıtma,su,sulama|água*,saneamento,irrigação|जल,पानी,सिंचाई|پانی,آبپاشی|air bersih,pengolahan air,irigasi|水,水処理,灌漑|물,수처리,관개
environment*,waste,recycling,sustainab*,green|بيئة,بيئية,نفايات,تدوير,إعادة التدوير,استدامة|environnement*,déchet*,recyclage*,durable*|medio ambiente,ambiental*,residuos,reciclaje,sostenib*|эколог*,отход*,переработ*,окружающ*|环保,环境,废物,回收,可持续|umwelt*,abfall*,recycling*,nachhaltig*|çevre*,atık*,geri dönüşüm*,sürdürülebilir*|meio ambiente,ambient*,resíduo*,reciclagem,sustentáve*,sustentabilidade|पर्यावरण,कचरा,पुनर्चक्रण|ماحول*,فضلہ,ری سائیکلنگ|lingkungan,limbah,sampah,daur ulang|環境,廃棄物,リサイクル,サステナブル|환경,폐기물,재활용,친환경
health*,medic*,hospital*,healthcare|صحة,صحي,صحية,طب,طبي,طبية,مستشفيات|santé,médic*,hôpital,hospital*|salud*,médic*,medicina,hospital*|здоров*,здравоохранен*,медицин*,больниц*|健康,医疗,医学,医院|gesundheit*,medizin*,krankenhaus*|sağlık*,tıp,tıbbi*,medikal,hastane*|saúde,médic*,medicina,hospita*|स्वास्थ्य,चिकित्सा,मेडिकल,अस्पताल|صحت*,طبی,طب,میڈیکل,ہسپتال|kesehatan,medis,kedokteran,rumah sakit|健康,医療,医学,メディカル,病院|건강,의료,의학,병원
pharma*,drug*|أدوية,صيدلة,صيدلانية,دواء|pharma*,médicament*|farmac*,medicamento*|фарма*,лекарств*|制药,医药,药品|pharma*,arzneimittel|ilaç*,eczacılık|farmac*,medicamento*|दवा*,फार्मा*|دوا*,ادویات,فارما*|farmasi,obat|製薬,医薬品,ファーマ|제약,의약품
dental,dentist*,orthodont*|أسنان,طب الأسنان|dentaire*|dental*,odontolog*|стоматолог*|牙科,口腔|dental*,zahn*|diş hekimliği,dental,dişçilik|odontológic*,odontologia,dental|दंत चिकित्सा,डेंटल|ڈینٹل,دندان سازی|gigi,kedokteran gigi|歯科,デンタル|치과,덴탈
optic*,eyewear,optical,photonics,laser*|بصريات,نظارات,ليزر|optique*,lunette*,photonique*,laser*|óptic*,gafas,fotónica,láser|оптик*,очк*,фотоник*,лазер*|光学,眼镜,光电,激光|optik*,brillen,photonik*,laser*|optik*,gözlük*,lazer*|óptic*,óculos,fotônica,laser|ऑप्टिकल,चश्मा,चश्मे,लेजर|آپٹیکل,چشمہ,چشمے,لیزر|optik,kacamata,laser|光学,メガネ,眼鏡,レーザー|광학,안경,레이저
laborator*,lab,diagnostic*,analytica,biotech*|مختبرات,مختبر,مخبرية,تقنية حيوية|laboratoire*,diagnostic*,biotech*|laboratorio*,diagnóstic*,biotec*|лаборатор*,диагност*,биотех*|实验室,诊断,生物技术|labor,labortechnik,diagnostik,biotech*|laboratuvar*,tanı,biyotek*|laboratório*,diagnóstic*,biotec*|प्रयोगशाला,डायग्नोस्टिक*,जैव प्रौद्योगिकी|لیبارٹری*,تشخیص*,بائیو ٹیکنالوجی|laboratorium,diagnostik,bioteknologi|研究室,ラボ,診断,バイオ|실험실,진단,바이오
car,cars,auto,automotive,motor show,vehicle*,automobil*,autoshow,motorshow|سيارات,سيارة,مركبات,أوتو|automobile*,auto,voiture*,véhicule*|automóvil*,auto,autos,coche*,automotriz,vehículo*|автомоб*,авто*,машины|汽车,车展,车辆|auto,autos,automobil*,fahrzeug*,kfz|otomobil*,otomotiv*,araba*,oto|automóve*,automotiv*,carro*,veículo*|कार,कारें,ऑटो,ऑटोमोबाइल,वाहन|کار,کاریں,گاڑی,گاڑیاں,آٹو|mobil,otomotif,kendaraan|自動車,車,カー,オート|자동차,차량,모터쇼
electric vehicle*,ev,charging,emobility,e-mobility|سيارات كهربائية,مركبات كهربائية|véhicules électriques,voiture électrique|vehículos eléctricos,coche eléctrico|электромобил*|电动汽车,电动车,新能源汽车|elektroauto*,elektromobilität,elektrofahrzeug*|elektrikli araç*,elektrikli araba*|veículos elétricos,carro elétrico|इलेक्ट्रिक वाहन|الیکٹرک گاڑیاں,برقی گاڑیاں|kendaraan listrik,mobil listrik|電気自動車|전기차,전기자동차
motorcycle*,motorbike*,bike*,bicycle*,cycle,cycling,scooter*|دراجات,دراجات نارية,دراجة|moto*,vélo*,cycle*|moto*,motocicleta*,bicicleta*,ciclismo|мотоцикл*,мото*,велосипед*,вело*|摩托车,自行车|motorrad*,motorräder,fahrrad*,fahrräder|motosiklet*,bisiklet*|moto*,motocicleta*,bicicleta*,ciclismo|मोटरसाइकिल,साइकिल,बाइक|موٹر سائیکل,سائیکل|sepeda motor,motor,sepeda|バイク,オートバイ,自転車,サイクル|오토바이,모터사이클,자전거
boat*,yacht*,sailing,marine,boot,nautic*,maritime,ship*|قوارب,يخوت,بحري,بحرية,سفن|bateau*,nautique*,nautisme,yacht*,maritime*,naval*|barco*,náutic*,yate*,marítim*,naval*|лодк*,яхт*,катер*,морск*,судостро*|游艇,船舶,船艇,海事,船|boot,boote,bootsmesse,yacht*,maritim*,schiff*|tekne*,yat,yatçılık,denizcilik*,gemi*|barco*,náutic*,iate*,marítim*,nava*|नाव,नौका,समुद्री,जहाज|کشتی*,یاٹ,بحری,جہاز|kapal,perahu,maritim,kelautan|ボート,ヨット,船舶,海事,船|보트,요트,선박,해양,조선
aviation,airshow,air show,aerospace,aircraft,airport*,aero*,airline*|طيران,طائرات,مطارات,فضاء|aviation,aérospatial*,aéronautique*,aéroport*|aviación,aeroespacial*,aeronáutic*,aeropuerto*|авиа*,аэрокосм*,самолет*,аэропорт*|航空,航天,飞机,机场|luftfahrt*,flugzeug*,flughafen*,raumfahrt|havacılık*,uçak*,havalimanı*,uzay|aviação,aeroespacia*,aeronáutic*,aeroporto*|विमानन,एयरोस्पेस,विमान,हवाई अड्डा|ہوا بازی,ایوی ایشن,طیارے,ہوائی اڈہ|penerbangan,dirgantara,pesawat,bandara|航空,宇宙,飛行機,空港|항공,우주,비행기,공항
rail*,train*|سكك حديدية,قطارات,قطار|ferroviaire*,train*,rail|ferroviari*,ferrocarril*,tren*|железнодорож*,поезд*|铁路,轨道交通,火车|bahn*,schiene*,eisenbahn*,zug,züge|demiryolu*,raylı sistem*,tren*|ferroviári*,ferrovia*,trem,trens|रेलवे,रेल,ट्रेन|ریلوے,ریل,ٹرین|kereta api,perkeretaapian|鉄道,列車|철도,기차
transport*,logistic*,freight,cargo,warehous*,supply chain|نقل,لوجستيات,لوجستية,شحن,مستودعات|transport*,logistique*,fret|transporte*,logístic*,carga|транспорт*,логистик*,груз*,склад*|物流,运输,交通,货运,仓储|transport*,logistik*,fracht|taşımacılık*,lojistik*,ulaşım*,kargo|transporte*,logístic*,carga*|परिवहन,लॉजिस्टिक्स,माल ढुलाई|ٹرانسپورٹ,لاجسٹکس,نقل و حمل|transportasi,logistik,kargo|輸送,物流,ロジスティクス,交通|운송,물류,교통,로지스틱스
truck*,trailer*,commercial vehicle*,bus,buses|شاحنات,مقطورات,حافلات|camion*,poids lourds,bus,autocar*|camion*,remolque*,autobús*|грузовик*,грузов*,автобус*,прицеп*|卡车,货车,客车|lkw,lastwagen,nutzfahrzeuge,bus,busse|kamyon*,tır,otobüs*,treyler*|caminh*,ônibus,reboque*|ट्रक*,बस,बसें|ٹرک*,بس,بسیں|truk,bus|トラック,バス|트럭,버스
travel,tourism,tourisme,turismo,holiday*,vacation*,vakantie*,fitur|سياحة,سفر,سياحي,رحلات|tourisme*,touristique*,voyage*,vacances|turismo*,turístic*,viaje*,vacaciones|туриз*,турист*,путешеств*,отдых*|旅游,旅行,度假|tourismus*,reise*,urlaub*|turizm*,seyahat*,tatil*|turismo*,turístic*,viage*,viagem,férias|पर्यटन,यात्रा|سیاحت*,سفر|pariwisata,wisata,perjalanan,liburan|観光,旅行,ツーリズム|관광,여행
hotel*,hospitality,restaurant*,catering,horeca,foodservice|فنادق,فندقة,ضيافة,مطاعم|hôtel*,restauration,restaurant*,hospitalité|hotel*,hostelería,restaurante*,hospitalidad|гостинич*,отел*,ресторан*,гостеприимств*|酒店,餐厅,餐饮服务,宾馆|hotel*,gastronomie*,gastgewerbe,restaurant*|otel*,otelcilik,restoran*,konaklama|hote*,hotelaria,restaurante*,hospitalidade|होटल*,आतिथ्य,रेस्तरां|ہوٹل*,مہمان نوازی,ریسٹورنٹ|hotel,perhotelan,restoran|ホテル,レストラン,ホスピタリティ,外食|호텔,레스토랑,외식,숙박
caravan*,camping,motorhome*,camper*,outdoor|كرفانات,تخييم,رحلات برية,بيوت متنقلة|caravan*,camping*,camping-car*,plein air|caravan*,camping*,autocaravana*,aire libre|караван*,кемпинг*,автодом*|房车,露营,户外|caravan*,camping*,wohnmobil*,wohnwagen,outdoor|karavan*,kamp*,kampçılık|caravan*,campismo,camping,motorhome*,ar livre|कारवां,कैंपिंग,शिविर|کاروان,کیمپنگ|karavan,berkemah,kemah|キャンピングカー,キャンプ,アウトドア|캠핑카,캠핑,카라반,아웃도어
sport*,fitness|رياضة,رياضي,رياضية,لياقة|sport*,fitness|deport*,fitness|спорт*,фитнес*|体育,运动,健身|sport*,fitness|spor,fitness|esport*,fitness|खेल,फिटनेस|کھیل,کھیلوں,فٹنس|olahraga,kebugaran|スポーツ,フィットネス|스포츠,피트니스,체육
hunting,fishing,jagd,falcon*,equestrian,horse*|صيد,قنص,صقور,خيول,خيل,فروسية|chasse,pêche,cheval,équestre*,équitation|caza,pesca,caballo*,ecuestre*|охот*,рыбал*,лошад*,конн*|狩猎,钓鱼,马术|jagd*,angeln,pferd*,reitsport|av,avcılık*,balıkçılık,at,binicilik|caça,pesca,cavalo*,equestre*|शिकार,मछली पकड़ना,घोड़े|شکار,ماہی گیری,گھوڑے|berburu,memancing,berkuda|狩猟,釣り,フィッシング,乗馬|사냥,낚시,승마
security,safety,fire|أمن,سلامة,حماية,إطفاء,حريق|sécurité*,sûreté,incendie*|seguridad*,incendio*|безопасност*,охран*,пожар*|安全,安防,消防|sicherheit*,brandschutz,feuerwehr*|güvenlik*,yangın*|segurança*,incêndio*|सुरक्षा,अग्नि|سیکیورٹی,تحفظ,حفاظت,آگ|keamanan,keselamatan,kebakaran|セキュリティ,安全,防災,消防|보안,안전,소방
defence,defense,military,army,arms|دفاع,عسكري,عسكرية,أسلحة|défense*,militaire*,armement*|defensa*,militar*|оборон*,военн*,вооружен*|国防,防务,军事|verteidigung*,militär*,rüstung*,wehrtechnik|savunma*,askeri*|defesa*,militar*|रक्षा,सैन्य|دفاع*,فوجی|pertahanan,militer|防衛,軍事|방산,국방,방위
education*,school*,universit*,study*,learning,training,edtech|تعليم,تعليمي,جامعات,مدارس,دراسة,تدريب|éducation*,étudiant*,école*,université*,formation*|educaci*,educativ*,escuela*,universidad*,formación|образован*,учеб*,школ*,университет*,обучен*|教育,学校,大学,留学,培训|bildung*,schule*,universität*,studium,ausbildung*,didacta|eğitim*,okul*,üniversite*|educaç*,educaciona*,escola*,universidade*,formação|शिक्षा,स्कूल,विश्वविद्यालय,प्रशिक्षण|تعلیم*,اسکول,یونیورسٹی*,تربیت|pendidikan,sekolah,universitas,pelatihan|教育,学校,大学,留学,研修|교육,학교,대학,유학
career*,job*,recruitment,employment|وظائف,توظيف,عمل,مهن|emploi*,carrière*,recrutement*,métier*|empleo*,trabajo*,carrera*|работ*,карьер*,ваканси*|招聘,就业,职业,人才|karriere*,jobs,jobmesse,stellen|kariyer*,iş fuarı,istihdam*|emprego*,carreira*|रोजगार,नौकरी,करियर|روزگار,نوکری*,ملازمت,کیریئر|karier,lowongan,pekerjaan|就職,キャリア,求人|취업,채용,커리어
art,arts,arte,kunst,galler*,painting*,sculpture*|فن,فنون,فني,لوحات|art,arts,artistique*,galerie*|arte,artes,artístic*,galería*|искусств*,арт|艺术,美术,画廊|kunst*|sanat*|arte,artes,artístic*,galeria*|कला|فن,فنون,آرٹ|seni|アート,美術,芸術|예술,미술,아트
heritage,cultur*,craft*,handicraft*,antique*|تراث,ثقافة,ثقافي,حرف,حرف يدوية,تحف|patrimoine*,culture*,artisanat*,antiquité*|patrimonio*,cultur*,artesan*,antigüedad*|культур*,наслед*,ремес*,антиквар*|文化,遗产,手工艺,工艺品,古董|kultur*,kulturerbe,handwerk*,antik*|kültür*,miras*,el sanatları,antika*|patrimôni*,cultur*,artesanato*,antiguidade*|संस्कृति,विरासत,हस्तशिल्प|ثقافت*,ورثہ,دستکاری*|budaya,warisan,kerajinan,barang antik|文化,遺産,工芸,手工芸,骨董|문화,유산,공예,골동품
photo*,video*,film*,camera*,broadcast*,audio*,sound,music*|تصوير,أفلام,سينما,بث,صوتيات,موسيقى|photo*,vidéo*,film*,cinéma,audiovisuel*,son,musique*|foto*,vídeo*,cine,audiovisual*,sonido,música*|фото*,видео*,кино*,звук*,музык*|摄影,影视,电影,音响,音乐,广播|foto*,video*,film*,rundfunk,audio*,musik*|fotoğraf*,video*,film*,sinema*,ses,müzik*|foto*,vídeo*,cinema,audiovisua*,som,música*|फोटोग्राफी,फिल्म,संगीत,ऑडियो|فوٹوگرافی,فلم,موسیقی,آڈیو|fotografi,film,musik,audio|写真,映像,映画,音楽,音響|사진,영상,영화,음악,음향
wedding*,bridal|زفاف,أعراس,عرائس|mariage*|boda*,novia*|свадеб*,свадьб*|婚礼,婚纱,婚庆|hochzeit*,braut*|düğün*,gelin*,gelinlik|casamento*,noiva*|शादी,विवाह,दुल्हन|شادی*,دلہن|pernikahan,pengantin|ブライダル,結婚,ウェディング|웨딩,결혼
pet,pets,dog*,cat,cats,petfood|حيوانات أليفة,قطط,كلاب|animaux de compagnie,chien*,chat*|mascota*,perro*,gato*|домашние животные,собак*,кошк*,зоотовар*|宠物|heimtier*,haustier*,hund,hunde,katzen|evcil hayvan*,köpek*,kedi*|animais de estimação,pet,cachorro*,gato*|पालतू पशु,पालतू|پالتو جانور,پالتو|hewan peliharaan,anjing,kucing|ペット,犬,猫|반려동물,펫,애완
finance*,fintech,bank*,investment*,crypto*,blockchain|مال,تمويل,مالية,بنوك,استثمار,تقنية مالية|financ*,banque*,investissement*|finan*,banco*,inversi*|финанс*,банк*,инвест*|金融,银行,投资|finanz*,bank*,investition*|finans*,banka*,yatırım*|finan*,banco*,investimento*|वित्त*,बैंकिंग,निवेश|مالیات*,بینک*,سرمایہ کاری|keuangan,perbankan,investasi|金融,銀行,投資,フィンテック|금융,은행,투자,핀테크
franchis*|امتياز تجاري,فرنشايز,امتياز|franchise*|franquicia*|франшиз*,франчайз*|特许经营,加盟,连锁|franchise*,franchising|franchise*,bayilik*|franquia*|फ्रेंचाइजी|فرنچائز*|waralaba|フランチャイズ|프랜차이즈,가맹
retail,shop,store,ecommerce,e-commerce|تجزئة,متاجر,تجارة إلكترونية|commerce de détail,magasin*,e-commerce,distribution|comercio minorista,minorista*,tienda*,retail|рознич*,ритейл*,магазин*|零售,商店,电商,电子商务|einzelhandel*,handel,laden|perakende*,mağaza*,e-ticaret|varejo*,loja*|खुदरा,रिटेल,ई-कॉमर्स|ریٹیل,خوردہ,ای کامرس|ritel,toko,eceran|小売,リテール,店舗|소매,유통,리테일
trade,import*,export*,commerce,business,sourcing|تجارة,تجاري,استيراد,تصدير,أعمال|commerc*,import*,export*,affaires|comerci*,importaci*,exportaci*,negocio*|торгов*,импорт*,экспорт*,бизнес*|贸易,进出口,商业,商贸|handel*,import,export,geschäft*|ticaret*,ihracat*,ithalat*,iş dünyası|comérci*,comercia*,importaç*,exportaç*,negócio*|व्यापार,आयात,निर्यात|تجارت*,درآمد*,برآمد*,کاروبار|perdagangan,dagang,impor,ekspor,bisnis|貿易,輸出入,ビジネス,商業|무역,수출입,비즈니스,상업
design*|تصميم,تصاميم|design,conception|diseño*|дизайн*|设计|design*,gestaltung|tasarım*|design|डिज़ाइन,डिजाइन|ڈیزائن|desain|デザイン|디자인
smart|ذكية,ذكي|intelligent*,connecté*|inteligente*|умн*|智能,智慧|smart*,intelligent*|akıllı*|inteligente*|स्मार्ट|اسمارٹ|pintar,cerdas|スマート|스마트
drone*,unmanned,uav|طائرات مسيرة,مسيرات,درون|drone*|dron*|дрон*,беспилот*|无人机|drohne*|drone*,insansız hava|drone*|ड्रोन|ڈرون|drone,pesawat nirawak|ドローン|드론
space,satellite*|فضاء,أقمار صناعية|spatial*,espace,satellite*|espacio*,espacial*,satélite*|косм*,спутник*|太空,航天,卫星|raumfahrt,weltraum,satelliten|uzay,uydu*|espaço*,espacia*,satélite*|अंतरिक्ष,उपग्रह|خلا,خلائی,سیٹلائٹ|antariksa,satelit|宇宙,衛星|우주,위성
nail*,spa,wellness,salon equipment|أظافر,سبا,عناية,استرخاء|ongle*,spa,bien-être|uña*,spa,bienestar|ногт*,спа,велнес*|美甲,水疗,养生|nagel*,spa,wellness|tırnak*,spa,wellness|unha*,spa,bem-estar|नाखून,स्पा,वेलनेस|ناخن,سپا|kuku,spa|ネイル,スパ,ウェルネス|네일,스파,웰니스
carpet*,rug*,flooring|سجاد,أرضيات,موكيت|tapis,revêtement* de sol,moquette*|alfombra*,pavimento*,suelo*|ковр*,ковер*,напольн*|地毯,地板,地面材料|teppich*,bodenbelag*,bodenbeläge|halı*,zemin*|tapete*,carpete*,piso*|कालीन,फर्श|قالین*,فرش|karpet,permadani,lantai|カーペット,絨毯,床材|카펫,바닥재
door*,window*,facade*,glass|أبواب,نوافذ,واجهات,زجاج|porte*,fenêtre*,façade*,verre*|puerta*,ventana*,fachada*,vidrio*|двер*,окн*,фасад*,стекл*|门窗,幕墙,玻璃|türen,tür,fenster*,fassade*,glas*|kapı*,pencere*,cephe*,cam|porta*,janela*,fachada*,vidro*|दरवाजे,खिड़की,खिड़कियां,कांच|دروازے,کھڑکی*,شیشہ|pintu,jendela,kaca,fasad|ドア,窓,ガラス,建具|문,창호,창문,유리
engine*,parts,spare part*,aftermarket,tyre*,tire*|قطع غيار,إطارات,محركات|pièces détachées,pièces auto,pneu*,moteur*|repuesto*,autopartes,neumático*,motor*|запчаст*,шин*,двигател*|汽配,零部件,轮胎,发动机|ersatzteile,autoteile,reifen*,motoren|yedek parça*,lastik*,motor*|autopeças,peças,pneu*,motore*|ऑटो पार्ट्स,स्पेयर पार्ट्स,टायर|پرزے,اسپیئر پارٹس,ٹائر|suku cadang,onderdil,ban|部品,自動車部品,タイヤ,エンジン|부품,자동차부품,타이어,엔진
seed*,fertilis*,fertiliz*,crop*,greenhouse*|بذور,أسمدة,محاصيل,بيوت محمية|semence*,engrais,serre*,cultures agricoles|semilla*,fertilizante*,cultivo*,invernadero*|семен*,удобрен*,теплиц*|种子,肥料,化肥,温室|saatgut,dünger,düngemittel,gewächshaus*|tohum*,gübre*,sera,seracılık|semente*,fertilizante*,estufa*|बीज,उर्वरक,ग्रीनहाउस|بیج*,کھاد*,گرین ہاؤس|benih,pupuk,rumah kaca|種子,肥料,温室|종자,비료,온실
comic*,anime,manga|كوميكس,قصص مصورة,أنمي,مانجا|bande dessinée,bd,comics,manga*|cómic*,historieta*,manga|комикс*,аниме,манга|漫画,动漫|comic*,anime,manga|çizgi roman*,anime,manga|quadrinhos,anime,mangá*|कॉमिक्स,एनीमे|کامکس,اینیمے|komik,anime|アニメ,漫画,マンガ,コミック|만화,애니메이션
startup*,innovation*|شركات ناشئة,ابتكار|startup*,start-up*,innovation*|startup*,innovaci*|стартап*,инновац*|创业,创新,初创|startup*,innovation*|girişim*,startup*,inovasyon,yenilik*|startup*,inovaç*|स्टार्टअप*,नवाचार|اسٹارٹ اپ*,جدت|startup,inovasi,rintisan|スタートアップ,イノベーション|스타트업,혁신
cleaning,hygiene,laundry|تنظيف,نظافة,غسيل|nettoyage*,propreté,hygiène|limpieza*,higiene|уборк*,клининг*,гигиен*,чистк*|清洁,卫生,洗涤|reinigung*,hygiene*|temizlik*,hijyen*|limpeza*,higiene|सफाई,स्वच्छता|صفائی,حفظان صحت|kebersihan,pembersih|清掃,クリーニング,衛生|청소,세탁,위생
christmas,festive|عيد الميلاد,كريسماس|noël|navidad*|рождеств*,новогодн*|圣诞|weihnacht*|noel,yılbaşı|natal*|क्रिसमस|کرسمس|natal|クリスマス|크리스마스
tobacco,vape|تبغ,سجائر|tabac*|tabaco*|табак*|烟草|tabak*|tütün*|tabaco*|तंबाकू|تمباکو|tembakau|たばこ,タバコ|담배
amusement,entertainment,theme park*,leisure|ترفيه,ترفيهية,مدن ملاهي|divertissement*,loisirs,attraction*,parc* d'attractions|entretenimiento*,ocio,atraccion*|развлеч*,аттракцион*,досуг*|娱乐,游乐,休闲|unterhaltung*,freizeit*|eğlence*|entretenimento*,lazer|मनोरंजन|تفریح*,انٹرٹینمنٹ|hiburan,rekreasi|エンターテインメント,娯楽,レジャー|엔터테인먼트,오락,레저
concrete,cement|خرسانة,إسمنت|béton*,ciment*|hormigón,concreto*,cemento*|бетон*,цемент*|混凝土,水泥|beton*,zement*|beton*,çimento*|concreto*,cimento*|कंक्रीट,सीमेंट|کنکریٹ,سیمنٹ|beton,semen|コンクリート,セメント|콘크리트,시멘트`.split('\n');
// ---------- المحرّك ----------
const LG=['ar','en','fr','es','ru','zh','de','tr','pt','hi','ur','id','ja','ko'];
// ترتيب أعمدة CONCEPTS: الإنجليزي أولاً ثم العربي ثم الباقي
const CL=['en','ar','fr','es','ru','zh','de','tr','pt','hi','ur','id','ja','ko'];
const FOLD={'ı':'i','ß':'ss','ø':'o','ł':'l','đ':'d','ð':'d','þ':'th','æ':'ae','œ':'oe','ħ':'h','ک':'ك','ی':'ي','ى':'ي','ے':'ي','ہ':'ه','ھ':'ه','ۃ':'ه','ة':'ه','ە':'ه','ں':'ن','ٱ':'ا','ء':'','گ':'گ'};
const DIG=c=>{const n=c.charCodeAt(0);return n>=0x660&&n<=0x669?n-0x660:n>=0x6f0&&n<=0x6f9?n-0x6f0:n>=0x966&&n<=0x96f?n-0x966:c};
function norm(z){
  return String(z==null?'':z).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640\u093c\u200b-\u200f'’‘ʼ`]/g,'')
    .replace(/[ıßøłđðþæœħکیىےہھۃةەںٱء]/g,c=>FOLD[c]).replace(/[٠-٩۰-۹०-९]/g,DIG).normalize('NFC')
    .replace(/[^\p{L}\p{M}\p{N}ー]+/gu,' ').trim().split(' ').map(al).join(' ');
}
// أل التعريف وما يلصق فيها
const al=w=>/^[\u0600-\u06ff]/.test(w)?w.replace(/^(?:و|ب|ف|ك)?ال(?=.{3})/,'').replace(/^لل(?=.{3})/,''):w;
const isCJK=w=>/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(w);
const isLatin=w=>/^[\p{Script=Latin}\p{N}\p{M}]+$/u.test(w);
const norms=(s)=>new Set(s.split(/[\s,]+/).map(norm).filter(Boolean));
const GENERIC=norms('exhibition exhibitions fair fairs tradeshow tradeshows معرض معارض المعرض المعارض معرضا salon salons foire foires exposition expositions feria ferias salón exposición exposiciones exhibición выставка выставки выставку выставок выставке ярмарка ярмарки ярмарку messe messen ausstellung ausstellungen fachmesse fuar fuarı fuarlar fuarları sergi sergisi feira feiras exposição exposições प्रदर्शनी प्रदर्शनियां प्रदर्शनियाँ मेला मेले एक्सपो نمائش نمائشیں میلہ میلے ایکسپو اکسبو إكسبو pameran экспо');
const GCJK=['国际展览会','国際展示会','展览会','博览会','展示会','見本市','展覧会','展会','展览','书展','博覧会','エキスポ','エクスポ','フェア','전시회','박람회','엑스포','전시','페어','展'].filter(x=>x!=='书展').map(norm);
const STOP=norms('the of in at for and a an to on de du des la le les el los las y en del et au aux à der die das und für im dem e do da dos das em no na ve ile di dan untuk yang في من على و الى إلى عن لل в во на из для и по में की का के और पर से में کی کا کے اور پر سے');
const PART=new Set(['の','と','に','で','市','国','及','和','与','的','의','와','과','및','시','在']);

let V=null,WL=null;
const ALR=ALIAS.trim().split('\n').map(r=>{const p=r.split(' => ');return[new RegExp(p[0],'i'),p[1]]});
const add=(m,k,t)=>{if(!k)return;let s=m.get(k);if(!s)m.set(k,s=new Set());s.add(t)};
function vocab(){
  if(V)return V;
  V={ex:LG.map(()=>new Map()),st:LG.map(()=>[]),ph:new Map(),cj:new Map(),cn:{},max:1};
  const put=(li,raw,tag)=>{const star=raw.endsWith('*'),f=norm(raw);if(!f)return;
    if(star&&!f.includes(' '))V.st[li].push([f,tag]);
    {add(V.ex[li],f,tag);if(f.includes(' '))f.split(' ').forEach(w=>{if(w.length>1&&!STOP.has(w))add(V.ph,w,tag)});if(isCJK(f)){const g=f.replace(/ /g,'');add(V.cj,g,tag);V.max=Math.max(V.max,g.length)}}};
  // الدول بكل اللغات
  const cs=new Set(H.countries());
  LG.forEach((l,li)=>{let d;try{d=new Intl.DisplayNames([l],{type:'region'})}catch(e){return}cs.forEach(c=>{try{const n=d.of(c.toUpperCase());if(n&&n.toLowerCase()!==c){(V.cn[c]=V.cn[c]||[]).push(n);put(li,n,'c:'+c)}}catch(e){}})});
  COUNTRY.trim().split('\n').forEach(r=>{const[c,f]=r.split('|');f.split(',').forEach(x=>{(V.cn[c]=V.cn[c]||[]).push(x);LG.forEach((_,li)=>put(li,x,'c:'+c))})});
  // المدن
  H.cities().forEach(([k,s])=>{const p=s.split('|');if(p.length>=LG.length)p.forEach((n,li)=>put(li,n,'v:'+k));else p.forEach((n,i)=>LG.forEach((_,li)=>put(li,n,'v:'+k)))});
  CITIES.trim().split('\n').forEach(r=>{const p=r.split('|'),t='v:'+p[0];[4,5,9,10,12,13].forEach((li,i)=>(p[i+1]||'').split(',').forEach(n=>n&&put(li,n,t)));(p[7]||'').split(',').forEach(n=>n&&LG.forEach((_,li)=>put(li,n,t)))});
  // القطاعات
  H.types().forEach((s,i)=>s.split('|').forEach((n,li)=>put(li,n,'t:'+i)));
  // الكلمات
  CONCEPTS.forEach((r,i)=>r.split('|').forEach((c,j)=>c.split(',').forEach(f=>put(LG.indexOf(CL[j]),f,'k:'+i))));
  ALR.forEach((r,i)=>{r[1].split(',').forEach(f=>LG.forEach((_,li)=>put(li,f,'a:'+i)))});
  return V;
}
// قاموس وسم المعارض: الكلمات الإنجليزية (وفي الاسم: الفرنسية والإسبانية والألمانية والبرتغالية كذلك)
let TG=null;
function tagger(){
  if(TG)return TG;const mk=js=>{const ex=new Map(),st=new Map(),mx={n:1};CONCEPTS.forEach((r,i)=>{const c=r.split('|');js.forEach(j=>c[j].split(',').forEach(raw=>{const f=norm(raw);if(!f)return;if(raw.endsWith('*')&&!f.includes(' ')){add(st,f,'k:'+i)}else{add(ex,f,'k:'+i);mx.n=Math.max(mx.n,f.split(' ').length)}if(raw.endsWith('*')&&f.includes(' '))add(ex,f+'s','k:'+i)}))});return{ex,st,mx}};
  const run=(g,txt,out)=>{const w=txt.split(' ');for(let i=0;i<w.length;i++){for(let n=1;n<=g.mx.n&&i+n<=w.length;n++){const s=g.ex.get(w.slice(i,i+n).join(' '));if(s)s.forEach(t=>out.add(t))}for(let l=3;l<=w[i].length;l++){const s=g.st.get(w[i].slice(0,l));if(s)s.forEach(t=>out.add(t))}}};
  const E=mk([0]),N=mk([0,2,3,6,8]);
  return TG={en:(t,o)=>run(E,t,o),name:(t,o)=>run(N,t,o)};
}
// بطاقة كل معرض (تنحسب مرة وحدة)
const pad=s=>' '+s+' ';
function card(x,cc){
  if(x.__s)return x.__s;const d=x.x||{},T=H.types(),pe=(d.prod||'').split('|'),de=(d.desc||'').split('|');
  const name=norm(H.name(x)),org=norm(d.org||''),prod=norm((d.prod||'').replace(/\|/g,' ')),desc=norm((d.desc||'').replace(/\|/g,' '));
  const tags=new Set(['c:'+cc,'v:'+x.ci,'t:'+x.ti]),g=tagger(),ty=norm(T[x.ti].split('|')[1]);
  g.name(name,tags);g.en(ty,tags);g.en(norm(pe[1]||pe[0]||''),tags);if(!d.prod&&de[1])g.en(norm(de[1]),tags);
  ALR.forEach((r,i)=>{if(r[0].test(H.name(x)))tags.add('a:'+i)});
  return x.__s={name,tags,core:pad(name),mid:pad(name+' '+org+' '+prod),all:pad(name+' '+org+' '+prod+' '+desc),nw:name.split(' ').filter(w=>w.length>1&&!/^\d+$/.test(w)),org};
}
// ---------- مطابقة النطق: كلمة بحروف غير لاتينية مع اسم لاتيني ----------
const VOW='aeiou';
function latinPh(w){ // كلمة لاتينية -> أصوات
  w=w.replace(/beauty/g,'biuti').replace(/tion/g,'Jon').replace(/sch/g,'J').replace(/tsch/g,'J').replace(/ch/g,'C').replace(/sh/g,'J').replace(/ph/g,'f').replace(/th/g,'t').replace(/ck/g,'k').replace(/x/g,'ks').replace(/qu/g,'kw').replace(/q/g,'k').replace(/c(?=[eiy])/g,'s').replace(/c/g,'k').replace(/g(?=[eiy])/g,'G').replace(/y/g,'i');
  w=w.replace(/(.)\1+/g,'$1');const v=w.replace(/eau|au/g,'o').replace(/ai|ei/g,'e').replace(/ou/g,'u').replace(/ea/g,'i').replace(/rl/g,'r');return v===w?[w]:[w,v]}
const latinOo=w=>w.replace(/oo/g,'u').replace(/ee/g,'i');
const AR={'ا':'a','ب':'b','پ':'b','ت':'t','ث':'s','ج':'G','چ':'J','ح':'h','خ':'k','د':'t','ذ':'s','ر':'r','ز':'s','ژ':'J','س':'s','ش':'J','ص':'s','ض':'t','ط':'t','ظ':'s','ع':'a','غ':'k','ف':'f','ڤ':'f','ق':'k','ك':'k','گ':'k','ڨ':'k','ل':'l','م':'m','ن':'n','ه':'h','و':'w','ي':'i','ٹ':'t','ڈ':'t','ڑ':'r'};
const RU={а:'a',б:'b',в:'v',г:'k',д:'t',е:'e',ж:'J',з:'s',и:'i',к:'k',л:'l',м:'m',н:'n',о:'o',п:'b',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'s',ч:'J',ш:'J',щ:'J',ъ:'',ы:'i',ь:'',э:'e',ю:'u',я:'a'};
const HI={'अ':'a','आ':'a','इ':'i','ई':'i','उ':'u','ऊ':'u','ए':'e','ऐ':'e','ओ':'o','औ':'o','ऑ':'o','ऍ':'e','ऋ':'ri','ा':'a','ि':'i','ी':'i','ु':'u','ू':'u','े':'e','ै':'e','ो':'o','ौ':'o','ॉ':'o','ॅ':'e','ृ':'ri','ं':'n','ँ':'n','ः':'','्':'','क':'k','ख':'k','ग':'k','घ':'k','ङ':'n','च':'J','छ':'J','ज':'G','झ':'J','ञ':'n','ट':'t','ठ':'t','ड':'t','ढ':'t','ण':'n','त':'t','थ':'t','द':'t','ध':'t','न':'n','प':'b','फ':'f','ब':'b','भ':'b','म':'m','य':'i','र':'r','ल':'l','व':'v','श':'J','ष':'J','स':'s','ह':'h','ळ':'l'};
const KA={};('ア a イ i ウ u エ e オ o ァ a ィ i ゥ u ェ e ォ o カ ka キ ki ク ku ケ ke コ ko サ sa シ Ji ス su セ se ソ so タ ta チ Ji ツ su テ te ト to ナ na ニ ni ヌ nu ネ ne ノ no ハ ha ヒ hi フ fu ヘ he ホ ho マ ma ミ mi ム mu メ me モ mo ヤ ia ユ iu ヨ io ャ a ュ u ョ o ラ ra リ ri ル ru レ re ロ ro ワ wa ヲ o ン n ヴ vu ガ ka ギ ki グ ku ゲ ke ゴ ko ザ sa ジ Gi ズ su ゼ se ゾ so ダ ta ヂ Gi ヅ su デ te ド to バ ba ビ bi ブ bu ベ be ボ bo パ ba ピ bi プ bu ペ be ポ bo ッ  ー ').split(' ').reduce((a,b,i,r)=>{if(i%2===0)KA[b]=r[i+1]||'';return a},0);
const KL=['k','k','n','t','t','r','m','b','b','s','s','','G','J','J','k','t','b','h'],KV=['a','e','ia','ie','o','e','io','ie','o','wa','we','we','io','u','wo','we','wi','iu','u','ui','i'],KT=['','k','k','k','n','n','n','t','l','l','l','l','l','l','l','l','m','b','b','t','t','n','t','t','k','t','b','h'];
function foreignPh(w){
  let s='',o='';const c0=w.charAt(0);
  if(/[\u0600-\u06ff]/.test(c0)){s='ar';for(const c of w)o+=AR[c]!==undefined?AR[c]:/[a-z0-9]/.test(c)?c:''}
  else if(/[\u0400-\u04ff]/.test(c0)){s='ru';for(const c of w.replace(/дж/g,'G').replace(/кс/g,'ks'))o+=RU[c]!==undefined?RU[c]:c}
  else if(/[\u0900-\u097f]/.test(c0)){s='hi';for(const c of w)o+=HI[c]!==undefined?HI[c]:''}
  else if(/[\u3040-\u30ff]/.test(c0)){s='ja';w=w.replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96));for(let i=0;i<w.length;i++){const c=w[i];if(/[ァィゥェォャュョ]/.test(c)&&o)o=o.replace(/[aeiou]$/,'');o+=KA[c]||''}}
  else if(/[\uac00-\ud7af]/.test(c0)){s='ko';for(const c of w){const n=c.charCodeAt(0)-0xac00;if(n<0||n>11171)continue;o+=KL[n/588|0]+KV[(n%588)/28|0]+KT[n%28]}}
  return s?[s,o.replace(/(.)\1+/g,'$1')]:null}
const isV=c=>VOW.includes(c);
function sub(a,b,s){ // a: صوت من الطلب، b: صوت من الاسم اللاتيني
  if(a===b)return 0;const A=isV(a),B=isV(b);
  if(A&&B)return s==='ar'?(a==='a'?.12:b==='i'||b==='e'?.06:.35):(a==='i'&&b==='e'||a==='e'&&b==='i'||a==='o'&&b==='u'||a==='u'&&b==='o')?.12:.25;
  const n={d:'t',p:'b',z:'s',g:'k',j:'G'};b=n[b]||b;if(a===b)return 0;
  const P=a+b;
  if(b==='G')return a==='k'||a==='J'?.05:1;if(a==='G')return b==='k'?(s==='ar'?.1:.5):b==='J'?.1:b==='s'?(s==='ko'||s==='hi'||s==='ja'?.15:.6):1;
  if(b==='C')return a==='J'||a==='k'||a==='h'?.08:a==='s'&&(s==='ko'||s==='ja')?.12:1;
  if(b==='w')return a==='v'||a==='u'||a==='o'?.1:1;if(a==='w')return B?.12:b==='v'?.12:1;
  if((a==='r'&&b==='l')||(a==='l'&&b==='r'))return s==='ja'||s==='ko'?.08:1;
  if(b==='v')return a==='f'||a==='b'?.12:a==='u'?.3:1;if(a==='v')return b==='f'?.35:b==='b'?.6:1;
  if(b==='f')return s==='ko'&&(a==='b'||a==='h')||s==='ja'&&a==='h'||s==='hi'&&a==='b'?.12:1;if(a==='f'&&b==='h')return s==='ja'?.1:1;if(a==='f'&&b==='b')return s==='hi'?.15:1;
  if(P==='nm'||P==='mn')return .4;if(P==='sJ'||P==='Js')return s==='ja'||s==='ko'?.15:.45;if(P==='st'||P==='ts')return s==='ja'?.4:.7;if(P==='Jt'||P==='tJ')return .5;
  if(P==='hk')return .3;return 1}
const del=(b,s)=>isV(b)?(s==='ar'?.1:s==='hi'?.15:.3):b==='h'?.15:b==='w'?.3:b==='r'&&(s==='ja'||s==='ko')?.3:1; // صوت لاتيني غير موجود في الطلب
const ins=(a,s)=>isV(a)?(s==='ja'||s==='ko'?.12:s==='ar'?.2:.3):a==='h'?.25:a==='w'?.25:1;
function dist(a,b,s,lim){let p=[0];for(let j=1;j<=b.length;j++)p[j]=p[j-1]+del(b[j-1],s);
  for(let i=1;i<=a.length;i++){const q=[p[0]+ins(a[i-1],s)];let m=q[0];for(let j=1;j<=b.length;j++){q[j]=Math.min(p[j-1]+sub(a[i-1],b[j-1],s),p[j]+ins(a[i-1],s),q[j-1]+del(b[j-1],s));if(q[j]<m)m=q[j]}if(m>lim)return 9;p=q}
  return p[b.length]}
const cons=w=>[...w].filter(c=>!isV(c)&&c!=='h'&&c!=='w').length;
function words(){ // كل كلمات أسماء المعارض، وكل كلمتين متجاورتين ملتصقة
  if(WL)return WL;const m=new Map();H.fairs().forEach(({x,cc})=>{const w=card(x,cc).nw.filter(isLatin);w.forEach((a,i)=>{m.set(a,latinPh(latinOo(a)));if(w[i+1])m.set(a+' '+w[i+1],latinPh(latinOo(a+w[i+1])))});});return WL=[...m]}
const PC=new Map();
const nameHit=(w,c)=>{let d=0;for(let i=0;i<c.nw.length;i++){for(const k of[c.nw[i],c.nw[i]+' '+c.nw[i+1]])if(w.has(k))d=Math.max(d,1.01-w.get(k))}return d};
function phon(tok){
  if(PC.has(tok))return PC.get(tok);const f=foreignPh(tok);let r=null;
  if(f&&f[1].length>1){const[s,a]=f,k=cons(a),n=k+.25*(a.length-k);if(k>=1&&a.length>=2){const cap=Math.min(k>=4?.16:k===3?.13:k===2?.09:.05,.16)*n+(.05),c=[];let best=9;
    words().forEach(([w,B])=>{if(Math.abs(cons(B[0])-k)>(s==='ja'||s==='ko'?2:1))return;const d=Math.min(...B.map(b=>dist(a,b,s,cap)));if(d<=cap){c.push([w,d]);if(d<best)best=d}});
    const g=c.filter(z=>z[1]<=best+(k<3?.06:.13));if(g.length)r={w:new Map(g),d:best/n}}
    // كلمة عادية موجودة في أوصاف معارض أسماؤها ما تشبهها: مو اسم معرض
    if(r){let a=0,b=0;H.fairs().forEach(({x,cc})=>{const c=card(x,cc);if(c.all.includes(' '+tok+' ')){a++;if(nameHit(r.w,c))b++}});if(a>2&&b/a<.34)r=null}}
  PC.set(tok,r);return r}
// ---------- تحليل الطلب ----------
function find(tok,li){ // معاني الكلمة: لغة الصفحة والإنجليزي أولاً ثم باقي اللغات
  const v=vocab(),ord=[[li],[1],LG.map((_,i)=>i)],get=(fn)=>{for(const L of ord){const s=new Set();L.forEach(i=>fn(i,s));if(s.size)return s}return null};
  let sl=0;let s=get((i,o)=>{const e=v.ex[i].get(tok);if(e)e.forEach(t=>o.add(t))});if(s)return{s,k:'ex'};
  s=get((i,o)=>{let b=0;v.st[i].forEach(([f,t])=>{if(tok.startsWith(f)){if(f.length>b){b=f.length;sl=b;o.clear()}if(f.length===b)o.add(t)}})});if(s)return{s,k:'st',sl};
  return null}
function split(tok){ // تقطيع الصيني والياباني والكوري
  const v=vocab(),out=[];let i=0,r='';const fl=()=>{if(r)out.push([r,null]);r=''};
  while(i<tok.length){let hit=0;for(let n=Math.min(v.max,tok.length-i);n>=2;n--){const f=tok.slice(i,i+n),s=v.cj.get(f);if(s){fl();out.push([f,s]);i+=n;hit=1;break}}if(!hit){r+=tok[i];i++}}
  fl();return out}
const QC=new Map();
function parse(q,lang){
  const key=lang+'|'+q;if(QC.has(key))return QC.get(key);if(QC.size>300)QC.clear();
  const li=Math.max(0,LG.indexOf(lang)),n=norm(q);let U=[];
  let T=n.split(' ').filter(Boolean);
  // عبارات من أكثر من كلمة أولاً (أبوظبي، real estate، معرض الكتاب...)
  const v=vocab(),used=[];
  for(let i=0;i<T.length;){let h=0;for(let k=Math.min(8,T.length-i);k>=2;k--){const p=T.slice(i,i+k).join(' ');let s=null;for(const L of [[li],[1],LG.map((_,z)=>z)]){const o=new Set();L.forEach(z=>{const e=v.ex[z].get(p);if(e)e.forEach(t=>o.add(t))});if(o.size){s=o;break}}if(s){used.push({t:p,s,k:'ex'});i+=k;h=1;break}}if(!h){used.push({t:T[i]});i++}}
  const GN=t=>GENERIC.has(t)&&!(lang==='pt'&&t==='ferias');
  const real=used.filter(u=>u.s||!(GN(u.t)||STOP.has(u.t)));
  const L=real.length?real:used.filter(u=>!STOP.has(u.t)).length?used.filter(u=>!STOP.has(u.t)):used;
  L.forEach((u,ix)=>{let t=u.t;
    if(u.s){U.push(u);return}
    if(GN(t)&&!real.length){U.push({all:1});return}
    if(isCJK(t)){const f0=find(t,li);if(f0){U.push({t,...f0});return}
      let b=t;for(const g of GCJK)if(b.endsWith(g)){b=b.slice(0,-g.length);break}
      if(!b){U.push({all:1});return}
      const f1=find(b,li);if(f1){U.push({t:b,...f1});return}
      if(b.length>3&&/[\u3040-\u30ff\uac00-\ud7af]/.test(b)){const w=phon(b);if(w&&w.d<(cons(foreignPh(b)[1])>3?.15:.08)&&[...w.w.keys()].some(z=>!z.includes(' '))){U.push({t:b,s:null,p:w.w,lit:1});return}}
      const P=split(b),kn=P.some(p=>p[1]);P.forEach(([w,s])=>{if(s)U.push({t:w,s,k:'ex'});else if(!(kn&&(PART.has(w)||GCJK.includes(w))))U.push({t:w,s:null})});return}
    const f=find(t,li);U.push(f?{t,...f}:{t,s:null})});
  // كلمتين مفصولة لاسم واحد (سيتي سكيب = Cityscape)
  for(let i=0;i+1<U.length;i++){const a=U[i],b=U[i+1];if(!a.t||!b.t||isLatin(a.t)||isLatin(b.t)||a.k==='ex'&&[...a.s].some(z=>z[0]==='c'||z[0]==='v')||b.k==='ex'&&[...b.s].some(z=>z[0]==='c'||z[0]==='v')||a.t.includes(' ')||b.t.includes(' '))continue;if(a.s&&b.s)continue;const j=phon(a.t+b.t);if(j&&j.d<.12&&[...j.w.keys()].some(w=>!w.includes(' ')))U.splice(i,2,{t:a.t+' '+b.t,s:null,p:j.w,lit:1})}
  U.forEach(u=>{if(u.all||u.p)return;
    if(u.k!=='ex'&&!isLatin(u.t)){const p=phon(u.t);if(p){u.p=p.w;const g=tagger();if(u.k==='st'&&p.d<.1&&u.t.length-u.sl>3&&[...p.w.keys()].every(w=>{const o=new Set();g.name(w,o);return ![...o].some(t=>u.s.has(t))})){u.s=null;u.k='';u.b=1}}}
    if(!u.s&&!u.b){ // كلمة لسا ما اكتملت، أو جزء من عبارة
      const w=v.ph.get(u.t);let s=w?new Set(w):null;
      if(!s&&(u.t.length>=3||isCJK(u.t))){s=new Set();const L=isLatin(u.t)?[li,1]:LG.map((_,i)=>i);new Set(L).forEach(i=>{v.ex[i].forEach((g,f)=>{if(f.startsWith(u.t))g.forEach(t=>s.add(t))});v.st[i].forEach(([f,t])=>{if(f.startsWith(u.t))s.add(t)})})}
      if(s&&s.size)u.s=s}
    if(u.s)u.place=u.k==='ex'&&[...u.s].every(t=>t[0]==='c'||t[0]==='v')});
  const R={U,n,w:n.split(' ')};QC.set(key,R);return R}
const cjkOr=(h,t)=>isCJK(t)?h.includes(t):t.length<4?h.includes(' '+t):h.includes(t);
function hitU(u,c){
  if(u.all)return true;
  if(u.s){for(const t of u.s)if(c.tags.has(t))return true}
  if(u.p&&nameHit(u.p,c))return true;
  if(u.place)return c.core.includes(' '+u.t+' ');
  if(u.k==='ex'||u.k==='st')return isCJK(u.t)?c.mid.includes(u.t):u.t.length<4?c.mid.includes(' '+u.t+' '):c.mid.includes(' '+u.t);
  return cjkOr(c.all,u.t)}
let H=null;
return{
  init(h){H=h;V=WL=TG=null;PC.clear();QC.clear()},norm,
  match(x,cc,q,lang){const P=parse(q,lang);if(!P.U.length)return true;const c=card(x,cc);return P.U.every(u=>hitU(u,c))},
  // 0 = الاسم نفسه، 1 = كل الكلمات في الاسم، 2 = غير كذا
  rank(x,cc,q,lang){const P=parse(q,lang),c=card(x,cc);if(P.n&&c.core.includes(' '+P.n+' '))return 0;return P.U.every(u=>!u.all&&(u.t&&cjkOr(c.core,u.t)||u.p&&nameHit(u.p,c)))?1+P.U.reduce((z,u)=>Math.max(z,u.p?1-nameHit(u.p,c):0),0)*.9:2},
  warm(l){parse('a',l);words()}, // تجهيز القاموس قبل أول بحث
  countryNames(cc){vocab();return norm((V.cn[cc]||[]).join(' '))},
  _parse:parse,_card:card,_phon:phon};
})();
