/* Ngày lễ Việt Nam: thứ tự khớp với lehoi.js (giải thích, phong tục, chuẩn bị) */
(() => { const c = NgonNgu.cot, H = LeHoi;
c(H.map(x => x.ten),
'Lunar New Year (Tết)|End of Tết, lowering the pole|Wealth God’s day|First Full Moon|Cold Food Festival|Hùng Kings’ Day|Thanh minh (tomb sweeping)|Buddha’s Birthday|Đoan Ngọ Festival|Thất tịch (Double Seventh)|Vu Lan (Ghost Festival)|Mid-Autumn Festival|Double Ninth|New Rice Festival|Kitchen Gods’ Day|Year-end meal and New Year’s Eve|New Year’s Day|International Women’s Day|Reunification Day|Labour Day|Children’s Day|Vietnamese Family Day|War Invalids and Martyrs’ Day|National Day|Vietnamese Women’s Day|Vietnamese Teachers’ Day|Vietnamese Culture Day|People’s Army Day|Gióng Festival|Perfume Pagoda Festival|Yên Tử Spring Festival|Lim Festival|Trần Temple Seal Opening|Lồng Tồng, Tày and Nùng|Gầu Tào, Mông|Chôl Chnăm Thmây, Khmer|Lady of Sam Mountain Festival|Nghinh Ông, coastal fishers|Sen Đôn Ta, Khmer|Katê Festival, Chăm|Ok Om Bok, Khmer|New Rice, Central Highlands',
'春节|开夏、降旗杆|财神日|元宵节|寒食节|雄王祭祖节|清明节|佛诞节|端午节|七夕|盂兰盆节、中元节|中秋节|重阳节|新米节、重十|灶神节|年终饭与除夕|元旦|国际妇女节|国家统一日|国际劳动节|国际儿童节|越南家庭日|荣军烈士节|国庆节|越南妇女节|越南教师节|越南文化日|人民军建军节|扶董（圣熀）庙会|香寺庙会|安子山春会|Lim 庙会|陈庙开印|下田节（岱族、侬族）|花山节（蒙族）|高棉新年 Chôl Chnăm Thmây|山姆山主处圣母庙会|迎鲸节（沿海渔民）|高棉祭祖节 Sen Đôn Ta|占族 Katê 节|高棉拜月节 Ok Om Bok|西原新米节',
'설날(뗏)|설 마무리, 장대 내리기|재신의 날|정월대보름|한식|흥왕 기일|청명절|부처님 오신 날|단오|칠석|우란분절(백중)|추석(중추절)|중양절|햅쌀 명절|부엌신의 날|송년 식사와 섣달그믐|신정|세계 여성의 날|통일의 날|노동절|어린이날|베트남 가족의 날|상이군인과 열사의 날|국경일|베트남 여성의 날|베트남 스승의 날|베트남 문화의 날|인민군 창건일|종(Gióng) 축제|흐엉 사원 축제|옌뜨 봄 축제|림 축제|쩐 사원 개인식|롱똥, 따이족과 눙족|거우따오, 몽족|쫄츠남트마이, 크메르족|삼산 여신 축제|고래신 맞이, 해안 어민|센돈따, 크메르족|까떼 축제, 참족|옥옴복, 크메르족|햅쌀 축제, 중부 고원',
'Nouvel An lunaire (Têt)|Fin du Têt, descente du mât|Jour du dieu de la Richesse|Première pleine lune|Fête des mets froids|Fête des rois Hùng|Fête de Thanh minh|Naissance du Bouddha|Fête de Đoan Ngọ|Thất tịch (double sept)|Vu Lan (fête des âmes)|Fête de la mi-automne|Double Neuf|Fête du riz nouveau|Génies du foyer|Repas de fin d’année et réveillon|Jour de l’An|Journée des femmes|Jour de la réunification|Fête du Travail|Journée des enfants|Journée de la famille|Journée des invalides et martyrs|Fête nationale|Journée des femmes vietnamiennes|Journée des enseignants|Journée de la culture|Journée de l’Armée populaire|Fête de Gióng|Fête de la pagode des Parfums|Fête de printemps de Yên Tử|Fête de Lim|Ouverture du sceau au temple Trần|Lồng Tồng, Tày et Nùng|Gầu Tào, Mông|Chôl Chnăm Thmây, Khmers|Fête de la Dame du mont Sam|Nghinh Ông, pêcheurs côtiers|Sen Đôn Ta, Khmers|Fête Katê, Chăm|Ok Om Bok, Khmers|Riz nouveau, Hauts Plateaux',
'旧正月（テト）|テト明け、幟竿おろし|財神の日|小正月（旧暦1月15日）|寒食節|フン王の命日|清明節|仏誕節|端午節|七夕|盂蘭盆節|中秋節|重陽節|新米祭|かまど神の日|年越しの食事と大みそか|元日|国際女性デー|南北統一の日|メーデー|国際こどもの日|ベトナム家族の日|傷病兵・烈士の日|建国記念日|ベトナム女性の日|ベトナム教師の日|ベトナム文化の日|人民軍創立記念日|ゾン祭り|香寺の祭り|イエントゥの春祭り|リム祭り|チャン廟の開印式|ロントン（タイー族・ヌン族）|ガウタオ（モン族）|チョルチュナムトマイ（クメール族）|サム山の女神祭|鯨神祭（沿岸漁民）|センドンタ（クメール族）|カテ祭（チャム族）|オックオムボック（クメール族）|新米祭（中部高原）');
const B = H.flatMap(x => [x.mo, x.tuc, x.cb]);
c(B,
`Vietnam’s biggest festival, opening the lunar year: a time for family reunion, remembering ancestors and hoping for a good year.|New Year’s Eve rites, first visitor, greetings, lucky money, pagoda visits. As the saying goes: day 1 for father, day 2 for mother, day 3 for teachers.|Clean the home and altar, wrap bánh chưng or bánh tét, buy blossoms, kumquat, five fruits and red envelopes. Shop before the 28th of the last month.|
The day Tết traditionally ends. The New Year pole is taken down and people return to work.|Many temples lower the pole and open the spring festivals. Many families have already seen off the ancestors between days 3 and 7.|A small meal, incense and flowers. City families usually just burn incense.|
Business people pray for good trade. The custom has spread strongly in recent decades, first in the South.|Morning offering, opening shop; some buy a little gold for luck.|Flowers, fruit, water and the three-item set. Buying gold is optional.|
The first full moon of the year. A saying ranks it above a whole year of prayers.|Pagoda visits for peace, a feast for ancestors. Vietnam Poetry Day is held in many places.|Vegetarian tray for Buddha, a cooked meal for ancestors, flowers, fruit, sticky rice and sweet soup.|
The name means eating cold food. Vietnamese made it a festival of floating and vegetarian rice cakes for the ancestors, without banning cooking.|The family makes the cakes together, offers them, then eats.|Glutinous flour, cane sugar, mung beans, sesame, pomelo-flower water, incense and flowers.|
The nation remembers the Hùng Kings who founded the country. Their worship in Phú Thọ was listed by UNESCO in 2012.|Festival at Hùng Temple: processions, incense, rice-cake contests, xoan singing. Workers get a day off.|At home, a family meal with bánh chưng, bánh dày, incense and flowers.|
Clear weather in early April, when families care for ancestors’ graves.|Sweep graves, clear weeds, burn incense, meet relatives.|Incense, flowers, fruit, cakes, cleaning tools. Choose a dry day and avoid strong sun.|
Celebrates the Buddha’s birth, a major day held by many pagodas during the week of the fourth full moon.|Bathing the Buddha, flower floats, lanterns, vegetarian food, releasing animals, good deeds.|Lotus, fresh fruit, a vegetarian tray. Release only native species in their own habitat.|
Mid-year festival of rice growers, known as the “killing insects” day, wishing for good crops and health.|Eat fermented rice, plums, lychees and ash cakes in the morning, pick herbs at noon, visit parents.|Fermented rice, ash cakes, summer fruit, incense. Central and South add sweet soup and duck.|
Tied to the Cowherd and Weaver Girl who meet once a year. The rain is said to be their tears.|Young people pray for love; lately many eat red bean sweet soup.|No set offering. Incense, flowers or fruit if you like.|
A season to honour parents, also the day of pardon for lost souls in folk belief.|Pagoda visits, a rose on the chest, offerings to ancestors and to wandering souls outdoors, good deeds.|A tray for Buddha, one for ancestors, and a separate outdoor one for wandering souls. Visit your parents.|
Moon-watching and reunion festival, a joy for children in mid-autumn.|Lantern parades, lion dance, sharing the feast, moon-gazing, gifts of cakes.|Baked and soft mooncakes, pomelo, persimmon, young rice, star lanterns, masks, folk toys.|
On the 9th of the 9th month scholars once climbed hills, drank chrysanthemum wine and wrote poems. The custom faded in the early 20th century.|Today some use the day to visit and honour the elderly.|Chrysanthemums, tea, a meal with grandparents. No special rite.|
Thanks to heaven, earth and ancestors after harvest. Healers also honour their founder on this day.|Cook new rice, make cakes, give to parents and doctors. Many ethnic groups hold new rice rites on other dates.|New rice or sticky rice, boiled chicken, soup, incense and flowers.|
The Kitchen Gods go to heaven to report on the household. It starts the Tết preparations.|Offer in the kitchen or at the altar, release carp, then clean the altar.|Paper hats and robes, carp, a meal or vegetarian offering. In the North finish before noon on the 23rd.|
The meal that closes the old year and the moment the new one begins. In some years the last month has only 29 days.|Year-end meal, herbal bath, outdoor then indoor rites, fireworks, picking lucky buds.|Year-end meal, outdoor and family offerings, new clothes, red envelopes.|
First day of the international calendar. Workers get a day off.|Fireworks, friends, short trips.|No special rite. Many families burn incense and share a meal.|
Honours women worldwide; in Vietnam it also recalls the Trưng Sisters’ uprising.|Flowers and wishes for grandmothers, mothers, wives, sisters, colleagues.|Flowers, a card, and someone else cooking dinner.|
Marks 30 April 1975, the end of the war and the country’s reunification.|Flags, ceremonies, trips home, travel over the long holiday.|Hang the national flag. Book tickets and rooms early.|
A day for workers worldwide, a day off right after 30 April.|Rest, union activities, sports.|Plan leave and shifts from mid-April.|
A day for children, reminding adults to care for and protect them.|Gifts, outings, parties at school and in the neighbourhood.|A small gift, an outing, water and hats for the heat.|
Celebrates family affection and care, held since 2001.|Share a meal, take a family photo, call those far away.|A meal with everyone, perhaps the grandparents’ favourite dish.|
Remembers fallen soldiers and thanks the wounded and those with merit, since 1947.|Visit cemeteries, light candles, visit families of merit.|Incense, flowers, candles. Families of martyrs often make an ancestral meal.|
Marks 2 September 1945, when President Hồ Chí Minh read the Declaration of Independence at Ba Đình Square.|Flags, ceremonies, family reunions. Some places call it Independence Tết.|Hang the national flag and prepare a family meal.|
Marks the founding of the Vietnam Women’s Union in 1930 and honours Vietnamese women.|Flowers, gatherings, good wishes.|Flowers, a card, a gift she would like.|
Honours teachers and learning, held since 1982.|Visit teachers, give flowers, school performances.|Flowers, a handwritten card, a word to former teachers.|
Recalls the first National Culture Conference on 24 November 1946. From 2026 it is a paid day off.|Visit museums and monuments, watch traditional arts.|Go to a museum together, wear áo dài or ethnic costume.|
Marks the founding in 1944 of the Vietnam Propaganda Liberation Army unit; also National Defence Day.|Meet veterans, visit museums and cemeteries.|Wishes or flowers for relatives who served.|
Honours Saint Gióng, who fought invaders; UNESCO-listed in 2010. At Sóc Temple from the 6th of the first month, at Phù Đổng from the 7th to 9th of the fourth.|Bamboo-flower procession at Sóc Temple, battle re-enactment at Phù Đổng, Hà Nội.|Dress simply, come early, do not push for lucky items.|
The North’s longest pilgrimage season, in Hà Nội, from the 6th of the first month to the end of the third.|Boat on Yến stream, prayers in Hương Tích cave, climbing.|Shoes with grip, raincoat, vegetarian offerings, small change. Avoid early weekends.|
Pilgrimage to where King Trần Nhân Tông became a monk and founded Trúc Lâm Zen. Opens on the 10th of the first month, in Quảng Ninh.|Climb or take the cable car to Đồng Pagoda.|Warm clothes, water, vegetarian offerings.|
Festival of Bắc Ninh quan họ singing, 12th to 14th of the first month, main day the 13th.|Hear singers on the hill, in boats and old houses; swings, wrestling.|Come early and keep quiet during the songs.|
Rite on the night of the 14th at Trần Temple, Nam Định area, honouring the Trần dynasty and opening the working year.|Procession, seal opening, incense.|The night is very crowded; consider coming later.|
The name means going down to the fields: it opens the farming season in the northern mountains and asks for good weather.|Offering to the God of Agriculture, first furrow, throwing the còn ball, then and lượn singing.|Each family brings a tray of coloured sticky rice, chicken, cakes and meat.|
The Mông of Lào Cai, Hà Giang and nearby thank heaven and earth and ask for luck, children and health.|Raise a pole on open ground, khèn dance, love songs, crossbow shooting, stick pushing.|Ask before photographing rites.|
New year of the southern Khmer, when the dry season turns to rain.|Procession of the new calendar, food for monks, sand mounds, bathing the Buddha, splashing water.|Incense, candles, flowers, fruit, young rice. Dress modestly and take off shoes.|
A major festival in Châu Đốc, An Giang, 23rd to 27th of the fourth month, UNESCO-listed in 2024.|Bathing the Lady, bringing the royal decree, drum rite, classical opera.|Flowers and fruit are enough. Beware of touts and paid prayer services.|
Thanks to the Whale God who protects seafarers. In Cần Giờ it is the 16th of the eighth month; other places have their own dates.|Decorated boats escort the Whale at sea, offerings at the shrine, classical opera.|The fishing guild prepares offerings. Visitors on boats wear life jackets.|
Ancestor festival of the southern Khmer, close in meaning to Vu Lan.|Welcome ancestors home, hear prayers at the pagoda, see them off. Ox races in Bảy Núi.|A meal, bánh tét, flowers and fruit, gifts for the pagoda.|
The greatest festival of the Brahman Chăm in former Ninh Thuận and Bình Thuận, honouring gods, kings and ancestors.|Carry robes to the tower, bathe and dress the statue, fan dance, drums and saranai horns.|Goat, chicken, rice, fruit, betel, eggs, wine.|
Moon offering in thanks for the harvest, on the 14th and 15th of the tenth month, largest around Sóc Trăng and Trà Vinh.|Feeding flattened rice, floating lanterns, ngo boat races.|Flattened rice, banana, coconut, sweet potato, sugarcane under a bamboo gate.|
The Ba Na, Ê Đê, Gia Rai and others thank the rice and earth spirits. The gong culture of the Central Highlands is UNESCO-listed.|Gongs, xoang dance around the pole, rice wine from jars.|Chicken, pork, jar wine, new rice. Guests follow the village elder.`,
`越南人最大的节日，农历新年之始：全家团圆、缅怀祖先、祈盼好年。|除夕祭祀、首访、拜年、压岁钱、上寺庙、走亲戚。俗语说初一拜父、初二拜母、初三拜师。|打扫房屋供桌，包方粽或圆粽，买桃花、梅花、金桔、五果和红包。宜在腊月二十八前买齐。|
旧俗春节结束之日，降下年底立的旗杆，大家恢复劳作。|许多庙亭降杆，开启春季庙会。多数家庭在初三到初七已送祖。|小桌饭菜、香和花。城市家庭多只上香。|
生意人祈求买卖兴隆。近几十年盛行，先起于南方。|早晨供财神、开市，有人买点黄金讨吉利。|花、果、水、三牲。买金随意，并非必需。|
一年首个月圆夜，又称元宵、上元。俗语说终年礼佛不如正月十五。|上寺祈安，设宴祭祖。多地举办越南诗歌日。|供佛素席，祭祖荤席，花果、糯米饭、甜汤。|
寒食意为吃冷食。越南人改为汤圆、素饼之节以念祖先，并不禁火。|全家一起做汤圆、素饼，上供后同吃。|糯米粉、片糖、绿豆、芝麻、柚花水、香花。|
全国纪念建国的雄王。富寿省的雄王信仰2012年列入联合国教科文组织名录。|雄王庙会：抬轿、上香、包方粽比赛、捣糍饼、唱春曲。劳动者放假一天。|在家可备方粽、糍饼、香花祭祖。|
公历四月初天气清明，子孙照料祖坟。|扫墓、除草、上香、亲族相聚。|香花、水果、糕饼、清扫工具。选干爽日子，避开烈日。|
纪念佛陀诞生，佛教大节，许多寺院在农历四月十五前后一周举行。|浴佛、花车、放花灯、吃素、放生、行善。|莲花、鲜果、素席。放生选本地物种，放归原生地。|
稻农的年中节，俗称“杀虫节”，祈求丰收健康。|早上吃酒酿、李子、荔枝、灰水粽，午时采药，看望双方父母。|酒酿、灰水粽、夏季水果、香花。中部和南部加甜汤、鸭肉。|
与牛郎织女一年一会的故事相关，七月的雨喻为重逢之泪。|年轻人到寺庙求姻缘，近年流行吃红豆甜汤。|无专门供品，可上香献花果。|
报答父母的季节，民间也视为赦免亡魂之日。|上寺、胸前别玫瑰、祭祖、户外祭孤魂、行善。|供佛席、祭祖席，孤魂供品另摆户外。抽时间看望父母。|
赏月团圆之节，孩子们仲秋的欢乐日。|提灯、舞狮、分享供品、赏月、送月饼。|烤月饼、冰皮月饼、柚子、柿子、青米、星灯、面具、民间玩具。|
农历九月初九，古时文人登高、饮菊花酒、作诗。二十世纪初后已不普遍。|如今有人借此看望长者、祝寿。|菊花、茶、与祖父母吃饭。无需专门祭祀。|
收获后感谢天地祖先。医药业也以此日纪念祖师。|煮新米饭、做糕点，送给父母和医生。许多民族在其他日子庆新米。|新米饭或糯米饭、白切鸡、汤、香花。|
灶神上天汇报家中一年之事，开启春节准备。|在厨房或供桌祭祀，放鲤鱼，然后清理供桌香炉。|纸衣帽、鲤鱼、荤席或素供。北方在二十三中午前完成。|
辞旧岁的饭和跨入新年的时刻。有的年份腊月只有29天，除夕即在二十九晚。|吃年终饭、香草沐浴、先户外后室内祭祀、看烟花、折枝纳福。|年终饭、户外供品、祖先供品、新衣、红包。|
国际历法的新年首日，劳动者放假一天。|看烟花、会友、短途旅行。|无专门祭祀。许多家庭上香并聚餐。|
全球向女性致敬，在越南也纪念二征夫人起义。|送花，祝福奶奶、母亲、妻子、姐妹、同事。|鲜花、贺卡，以及别人下厨的一餐。|
纪念1975年4月30日战争结束、国家统一。|挂国旗、观看纪念活动、回乡、长假旅行。|挂国旗。早订车票和住宿，此时非常拥挤。|
全球劳动者的节日，4月30日后接着放假一天。|休息、工会活动、体育活动。|四月中旬起安排休假和值班。|
儿童的节日，提醒大人关心保护孩子。|送礼、带孩子出游、学校和街区联欢。|小礼物、一次出游、水和帽子防晒。|
弘扬家庭亲情和互相关爱，始于2001年。|一起吃饭、拍全家福、给远方亲人打电话。|人人到齐的一餐，可做祖父母爱吃的菜。|
缅怀烈士，感谢伤残军人和有功者，始于1947年。|到烈士陵园祭扫、点烛、看望优抚家庭。|香、花、蜡烛。烈士家庭常备祭祖饭。|
纪念1945年9月2日胡志明主席在巴亭广场宣读《独立宣言》。|挂国旗、观看纪念活动、回乡团聚。有些地方称为独立节。|挂国旗，准备家庭聚餐。|
纪念1930年越南妇女联合会成立，向越南妇女致敬。|送花、聚会、祝福。|鲜花、贺卡、合意的礼物。|
尊师重道、感谢老师的日子，始于1982年。|看望老师、送花、学校文艺演出。|鲜花、手写贺卡、问候昔日老师。|
与1946年11月24日第一次全国文化会议有关。自2026年起带薪休假一天。|参观博物馆、古迹，观看传统艺术。|全家去博物馆，穿奥黛或民族服装。|
纪念1944年越南解放军宣传队成立，也是全民国防日。|与老兵见面，参观博物馆，祭扫陵园。|给曾参军的亲人送上祝福或鲜花。|
纪念抗敌护国的圣熀，2010年列入教科文名录。朔山庙会自正月初六，扶董庙会在四月初七至初九。|朔山庙竹花巡游，河内扶董的战阵表演。|轻装早到，不要拥挤抢福物。|
北方最长的朝圣季，在河内，正月初六开始至三月底。|乘船游燕溪，香迹洞礼佛，登山。|防滑鞋、雨衣、素供、少量零钱。避开季初周末。|
前往陈仁宗出家创立竹林禅派之地朝圣。正月初十开始，在广宁省。|登山或乘缆车上铜寺。|保暖衣物、水、素供。|
北宁官贺民歌之会，正月十二至十四，正日十三。|听男女歌手在山上、船上、古屋里对唱，荡秋千、摔跤。|早到，听歌时保持安静。|
正月十四夜在南定地区陈庙的仪式，纪念陈朝功业，开启新年工作。|抬轿、开印、上香。|开印夜非常拥挤，可改在之后几天去。|
意为“下田”，北部山区开耕之礼，祈求风调雨顺。|祭神农、犁第一道田、抛绣球、唱天曲和轮歌。|每家出一桌：五色糯米饭、鸡、糕、肉。|
老街、河江及周边蒙族谢天地，祈福、求子、求健康。|空地立杆、芦笙舞、对歌、射弩、推杆。|拍摄仪式前应先询问。|
南部高棉人的新年，旱季转雨季之时。|迎新历、供僧饭、堆沙山、浴佛、泼水祝福。|香、烛、花、水果、青米。入寺衣着端庄，脱鞋。|
安江省朱笃的大型庙会，四月二十三至二十七，2024年列入教科文名录。|为圣母沐浴、请敕封、开场鼓礼、唱㗰剧。|花果即可。警惕代祭和拉客服务。|
感谢护佑渔民的鲸神。芹耶为八月十六，其他地方各有日期。|花船海上迎鲸神，在鲸庙祭祀，唱㗰剧。|供品由渔会准备。游客上船须穿救生衣。|
南部高棉人祭祖之节，含义近似盂兰盆。|迎祖回家，寺中听经，送祖。七山地区有赛牛。|饭菜、圆粽、花果、寺院供品。|
原宁顺、平顺信婆罗门教的占族最大节日，纪念神、王和祖先。|送圣衣上塔、浴像、为像更衣、扇舞、鼓和唢呐。|羊、鸡、饭、水果、槟榔、蛋、酒。|
拜月谢丰收，十月十四夜与十五，朔庄、茶荣一带最盛。|喂扁米、放水灯、赛龙舟。|扁米、香蕉、椰子、薯、甘蔗，摆在院中竹门下。|
巴拿、埃地、嘉莱等民族谢稻神地神。西原锣钲文化空间列入教科文名录。|敲锣钲，绕杆跳舞，喝坛酒。|鸡、猪、坛酒、新饭。客人听从村老引导。`,
`베트남 최대 명절로 음력 새해의 시작입니다. 가족이 모이고 조상을 기리며 좋은 한 해를 빕니다.|섣달그믐 제례, 첫 손님, 세배, 세뱃돈, 사찰 방문, 친척 방문. 첫날은 아버지, 둘째 날은 어머니, 셋째 날은 스승이라는 말이 있습니다.|집과 제단 청소, 바인쯩이나 바인뗏 싸기, 꽃, 금귤, 다섯 과일, 세뱃돈 봉투 준비. 섣달 28일 전에 장을 마치세요.|
옛 풍속으로 설이 끝나는 날입니다. 세워 둔 장대를 내리고 일로 돌아갑니다.|많은 사당에서 장대를 내리고 봄 축제를 엽니다. 많은 집은 3일에서 7일 사이 조상을 배웅했습니다.|작은 상, 향과 꽃. 도시 가정은 보통 향만 피웁니다.|
장사하는 이들이 번창을 비는 날입니다. 최근 수십 년간 남부에서 먼저 널리 퍼졌습니다.|아침에 재신에게 올리고 가게를 열며, 행운으로 금을 조금 사기도 합니다.|꽃, 과일, 물, 세 가지 제물. 금 구입은 선택입니다.|
한 해의 첫 보름입니다. 일 년 내내 절하는 것보다 정월 보름이 낫다는 말이 있습니다.|절에 가서 평안을 빌고 조상상을 차립니다. 여러 곳에서 베트남 시의 날을 엽니다.|부처님께 채식상, 조상께 음식상, 꽃과 과일, 찰밥과 단팥죽.|
찬 음식을 먹는다는 뜻입니다. 베트남에서는 조상을 기리는 경단과 떡의 명절이 되었고 불을 금하지 않습니다.|온 가족이 경단을 빚어 제단에 올린 뒤 함께 먹습니다.|찹쌀가루, 사탕수수 설탕, 녹두, 깨, 자몽꽃 물, 향과 꽃.|
온 나라가 건국한 흥왕들을 기립니다. 푸토의 흥왕 신앙은 2012년 유네스코에 등재되었습니다.|흥왕 사당 축제: 가마 행렬, 분향, 떡 만들기 대회, 쏘안 노래. 근로자는 하루 쉽니다.|집에서는 바인쯩, 바인자이, 향과 꽃으로 조상상을 차립니다.|
양력 4월 초 맑은 때, 자손이 조상의 묘를 돌봅니다.|성묘, 벌초, 분향, 친척 모임.|향과 꽃, 과일, 떡, 청소 도구. 마른 날을 고르고 뙤약볕을 피하세요.|
부처님 탄생을 기리는 큰 명절로 많은 절이 음력 4월 보름 주간에 엽니다.|관불식, 꽃차, 연등, 채식, 방생, 선행.|연꽃, 신선한 과일, 채식상. 방생은 토종을 원래 서식지에 하세요.|
벼농사 민족의 한여름 명절로 벌레 잡는 날이라 부르며 풍년과 건강을 빕니다.|아침에 술밥, 자두, 리치, 잿물떡을 먹고 정오에 약초를 따며 양가 부모를 찾습니다.|술밥, 잿물떡, 여름 과일, 향과 꽃. 중부와 남부는 단팥죽, 오리고기를 더합니다.|
일 년에 한 번 만나는 견우직녀 이야기와 이어집니다. 7월의 비는 재회의 눈물이라 합니다.|젊은이들이 절에서 인연을 빌고, 요즘은 팥죽을 먹는 유행이 있습니다.|정해진 상이 없습니다. 원하면 향과 꽃, 과일을 올리세요.|
부모에게 효도하는 계절이자 민간에서는 망자를 용서하는 날입니다.|절 방문, 가슴에 장미, 조상 제례, 야외 영혼 제례, 선행.|부처님상, 조상상, 영혼을 위한 상은 밖에 따로. 부모님을 찾아뵈세요.|
달맞이와 가족이 모이는 명절, 가을 한가운데 아이들의 즐거운 날입니다.|등불 행렬, 사자춤, 음식 나누기, 달구경, 월병 선물.|구운 월병과 흰 월병, 자몽, 감, 풋쌀, 별 등, 가면, 민속 장난감.|
음력 9월 9일, 옛 선비들이 산에 올라 국화주를 마시고 시를 지었습니다. 20세기 초 이후 드물어졌습니다.|요즘은 어르신을 찾아 장수를 비는 사람도 있습니다.|국화, 차, 조부모와의 식사. 따로 제례는 없습니다.|
추수 뒤 천지와 조상께 감사합니다. 의약인은 시조를 기리는 날로 여깁니다.|햅쌀밥과 떡을 만들어 부모와 의사에게 드립니다. 많은 민족이 다른 날 햅쌀 축제를 엽니다.|햅쌀밥이나 찰밥, 삶은 닭, 국, 향과 꽃.|
부엌신이 하늘에 올라 집안일을 아뢰는 날로 설 준비가 시작됩니다.|부엌이나 제단에 올리고 잉어를 놓아준 뒤 제단을 청소합니다.|종이 모자와 옷, 잉어, 음식상이나 채식. 북부는 23일 정오 전에 마칩니다.|
묵은해를 보내는 식사와 새해로 넘어가는 순간입니다. 섣달이 29일뿐인 해도 있습니다.|송년 식사, 약초 목욕, 야외 뒤 실내 제례, 불꽃놀이, 복가지 꺾기.|송년상, 야외 제물, 조상 제물, 새 옷, 세뱃돈 봉투.|
국제 달력의 첫날로 근로자는 하루 쉽니다.|불꽃놀이, 친구 모임, 짧은 여행.|따로 제례는 없습니다. 많은 집이 향을 피우고 함께 식사합니다.|
전 세계 여성을 기리는 날로 베트남에서는 쯩 자매 봉기도 기억합니다.|할머니, 어머니, 아내, 자매, 동료에게 꽃과 축하.|꽃, 카드, 다른 사람이 차린 식사.|
1975년 4월 30일 전쟁이 끝나고 나라가 통일된 날을 기념합니다.|국기 게양, 기념식, 귀향, 연휴 여행.|국기를 다세요. 매우 붐비니 표와 숙소를 일찍 예약하세요.|
전 세계 근로자의 날로 4월 30일에 이어 쉽니다.|휴식, 노조 활동, 체육 활동.|4월 중순부터 휴가와 당직을 정하세요.|
어린이를 위한 날로 어른에게 아이를 돌보고 지키라고 일깨웁니다.|선물, 나들이, 학교와 동네 잔치.|작은 선물, 나들이, 더위에 물과 모자.|
가족의 사랑과 서로 돌보는 생활을 기리며 2001년부터 있습니다.|함께 식사, 가족사진, 먼 가족에게 전화.|모두 모인 식사, 조부모가 좋아하는 음식.|
열사를 추모하고 상이군인과 유공자에게 감사하며 1947년부터 있습니다.|열사 묘지 참배, 촛불, 유공자 가족 방문.|향, 꽃, 초. 열사 가정은 조상상을 차립니다.|
1945년 9월 2일 호찌민 주석이 바딘 광장에서 독립선언서를 낭독한 날을 기념합니다.|국기 게양, 기념식, 귀향. 독립 설이라 부르는 곳도 있습니다.|국기를 달고 가족 식사를 준비하세요.|
1930년 베트남 여성연맹 창립을 기념하고 베트남 여성을 기립니다.|꽃, 모임, 축하.|꽃, 카드, 마음에 드는 선물.|
스승을 공경하고 감사하는 날로 1982년부터 있습니다.|스승 방문, 꽃, 학교 공연.|꽃, 손글씨 카드, 옛 스승께 안부.|
1946년 11월 24일 제1차 전국문화회의와 관련됩니다. 2026년부터 유급 휴일입니다.|박물관과 유적 방문, 전통 예술 관람.|가족과 박물관에 가고 아오자이나 민속 의상을 입으세요.|
1944년 베트남 해방군 선전대 창설을 기념하며 전 국민 국방의 날이기도 합니다.|참전 용사 만남, 박물관과 묘지 방문.|군에 복무한 가족에게 인사나 꽃.|
외적을 물리친 종 성인을 기리며 2010년 유네스코에 등재되었습니다. 속 사당은 정월 6일부터, 푸동은 4월 7일에서 9일까지입니다.|속 사당의 대나무꽃 행렬, 하노이 푸동의 전투 재현.|간편한 옷, 일찍 도착, 복물을 얻으려 밀지 마세요.|
북부에서 가장 긴 순례 철로 하노이에서 정월 6일부터 3월 말까지입니다.|옌 계곡 뱃길, 흐엉띡 동굴 예불, 등산.|미끄럼 방지 신발, 비옷, 채식 제물, 잔돈. 초기 주말은 피하세요.|
쩐년똥 왕이 출가해 죽림선파를 세운 곳으로의 순례입니다. 정월 10일 꽝닌에서 시작합니다.|등산이나 케이블카로 동 사원에 오릅니다.|따뜻한 옷, 물, 채식 제물.|
박닌 꽌호 민요 축제로 정월 12–14일, 본날은 13일입니다.|언덕, 배, 고택에서 노래를 듣고 그네와 씨름을 즐깁니다.|일찍 가고 노래할 때 조용히 하세요.|
정월 14일 밤 남딘 지역 쩐 사당의 의식으로 쩐 왕조를 기리고 새해 업무를 엽니다.|가마 행렬, 개인식, 분향.|밤에 매우 붐비니 이후 날에 가도 됩니다.|
들로 내려간다는 뜻으로 북부 산간의 농사를 열며 순조로운 날씨를 빕니다.|신농 제사, 첫 고랑 갈기, 공 던지기, 텐과 르언 노래.|집마다 색찰밥, 닭, 떡, 고기 상을 냅니다.|
라오까이, 하장 일대 몽족이 천지에 감사하고 복, 자녀, 건강을 빕니다.|너른 터에 장대를 세우고 켄 춤, 사랑 노래, 쇠뇌, 막대 밀기.|의식 촬영 전에 물어보세요.|
남부 크메르족의 새해로 건기가 우기로 바뀌는 때입니다.|새 달력 행렬, 스님 공양, 모래산 쌓기, 관불, 물 뿌리기.|향, 초, 꽃, 과일, 풋쌀. 절에서는 단정히 입고 신을 벗으세요.|
안장 쩌우독의 큰 축제로 음력 4월 23–27일, 2024년 유네스코에 등재되었습니다.|여신 목욕, 칙서 모시기, 북 의식, 전통극.|꽃과 과일이면 충분합니다. 대리 제사와 호객을 조심하세요.|
뱃사람을 지키는 고래신에게 감사합니다. 껀저는 음력 8월 16일이며 다른 곳은 날짜가 다릅니다.|꽃배로 바다에서 고래신을 맞고 사당에 제사, 전통극.|제물은 어민 조합이 준비합니다. 배에 오르면 구명조끼를 입으세요.|
남부 크메르족의 조상 제례로 우란분절과 뜻이 가깝습니다.|조상을 집에 모시고 절에서 독경을 듣고 배웅합니다. 바이누이에서는 소 경주가 있습니다.|음식상, 바인뗏, 꽃과 과일, 절에 올릴 예물.|
옛 닌투언, 빈투언의 브라만계 참족 최대 축제로 신, 왕, 조상을 기립니다.|탑으로 의복 운반, 신상 목욕과 옷 입히기, 부채춤, 북과 사라나이.|염소, 닭, 밥, 과일, 빈랑, 달걀, 술.|
수확에 감사하는 달맞이 제사로 음력 10월 14–15일, 속짱과 짜빈이 가장 큽니다.|납작쌀 먹이기, 물등 띄우기, 응오 배 경주.|납작쌀, 바나나, 코코넛, 고구마, 사탕수수를 대나무 문 아래 차립니다.|
바나, 에데, 자라이 등 여러 민족이 벼와 땅의 신에게 감사합니다. 중부 고원 징 문화는 유네스코에 등재되었습니다.|징을 치고 장대를 돌며 춤추고 항아리 술을 마십니다.|닭, 돼지, 항아리 술, 햅쌀밥. 손님은 마을 어른을 따르세요.`,
`La plus grande fête du Vietnam, début de l’année lunaire : réunion de famille, souvenir des ancêtres, vœux de bonheur.|Rites du réveillon, premier visiteur, vœux, étrennes, pagodes, visites. On dit : le 1er pour le père, le 2 pour la mère, le 3 pour le maître.|Nettoyer la maison et l’autel, préparer bánh chưng ou bánh tét, fleurs, kumquat, cinq fruits, enveloppes. Faire ses achats avant le 28 du dernier mois.|
Jour où le Têt s’achève selon l’usage. On descend le mât et chacun reprend le travail.|Beaucoup de temples ouvrent les fêtes de printemps. Souvent les ancêtres ont été raccompagnés entre le 3 et le 7.|Petit repas, encens et fleurs. En ville on se contente d’encens.|
Les commerçants prient pour de bonnes affaires. L’usage s’est répandu ces dernières décennies, d’abord au Sud.|Offrande le matin, ouverture du magasin ; certains achètent un peu d’or.|Fleurs, fruits, eau, trois mets. L’or est facultatif.|
Première pleine lune de l’année. Le dicton la place au-dessus d’une année entière de prières.|Prier à la pagode, festin pour les ancêtres. Journée de la poésie en de nombreux lieux.|Plateau végétarien pour le Bouddha, repas pour les ancêtres, fleurs, fruits, riz gluant, dessert.|
Le nom veut dire manger froid. Les Vietnamiens en ont fait la fête des boulettes de riz pour les ancêtres, sans interdire le feu.|La famille façonne les gâteaux, les offre puis les mange.|Farine gluante, sucre de canne, haricots mungo, sésame, eau de fleur de pamplemoussier, encens.|
Le pays honore les rois Hùng fondateurs. Leur culte à Phú Thọ est inscrit à l’UNESCO depuis 2012.|Fête au temple Hùng : processions, encens, concours de gâteaux, chants xoan. Un jour férié.|À la maison, repas avec bánh chưng, bánh dày, encens et fleurs.|
Ciel clair de début avril, temps de soigner les tombes des ancêtres.|Nettoyer les tombes, brûler de l’encens, retrouver la parenté.|Encens, fleurs, fruits, gâteaux, outils. Choisir un jour sec, éviter le grand soleil.|
Naissance du Bouddha, grande fête célébrée la semaine de la pleine lune du quatrième mois.|Bain du Bouddha, chars fleuris, lanternes, repas végétarien, libération d’animaux, bonnes actions.|Lotus, fruits frais, plateau végétarien. Ne libérer que des espèces locales dans leur milieu.|
Fête de mi-année des riziculteurs, dite « des insectes », pour de bonnes récoltes et la santé.|Le matin, riz fermenté, prunes, litchis, gâteaux à la cendre ; cueillir des plantes à midi, voir ses parents.|Riz fermenté, gâteaux à la cendre, fruits d’été, encens. Au Centre et au Sud, dessert et canard.|
Liée au Bouvier et à la Tisserande qui se voient une fois l’an. La pluie serait leurs larmes.|Les jeunes prient pour l’amour ; depuis peu, on mange un dessert aux haricots rouges.|Pas d’offrande fixe. Encens, fleurs ou fruits si l’on veut.|
Saison de la piété filiale, et jour de pardon des âmes selon la croyance populaire.|Pagode, rose sur la poitrine, offrandes aux ancêtres et, dehors, aux âmes errantes, bonnes actions.|Un plateau pour le Bouddha, un pour les ancêtres, un dehors pour les âmes. Rendre visite à ses parents.|
Fête de la lune et des retrouvailles, joie des enfants en plein automne.|Lanternes, danse du lion, partage du festin, contempler la lune, offrir des gâteaux.|Gâteaux de lune, pamplemousse, kaki, jeune riz, lanternes étoiles, masques, jouets.|
Le 9 du 9e mois, les lettrés gravissaient les monts, buvaient du vin de chrysanthème et écrivaient. L’usage s’est perdu au début du XXe siècle.|Certains en profitent pour honorer les aînés.|Chrysanthèmes, thé, repas avec les grands-parents. Pas de rite.|
Merci au ciel, à la terre et aux ancêtres après la moisson. Les guérisseurs y honorent leur fondateur.|Cuire le riz nouveau, offrir des gâteaux aux parents et médecins. Plusieurs ethnies ont d’autres dates.|Riz nouveau ou gluant, poulet bouilli, soupe, encens et fleurs.|
Les génies du foyer montent au ciel rendre compte de l’année. Les préparatifs du Têt commencent.|Offrande à la cuisine ou à l’autel, carpes relâchées, puis nettoyage de l’autel.|Chapeaux et habits de papier, carpes, repas ou offrande végétarienne. Au Nord, finir avant midi le 23.|
Le repas qui clôt l’année et l’instant du passage. Certaines années le dernier mois n’a que 29 jours.|Repas, bain d’herbes, rites dehors puis dedans, feux d’artifice, rameaux porte-bonheur.|Repas, offrandes dehors et aux ancêtres, habits neufs, enveloppes.|
Premier jour du calendrier international, férié.|Feux d’artifice, amis, courts voyages.|Pas de rite particulier. Beaucoup brûlent de l’encens et partagent un repas.|
Honore les femmes du monde ; au Vietnam, rappelle aussi la révolte des sœurs Trưng.|Fleurs et vœux aux grands-mères, mères, épouses, sœurs, collègues.|Des fleurs, une carte, un repas cuisiné par un autre.|
Marque le 30 avril 1975, fin de la guerre et réunification du pays.|Drapeaux, cérémonies, retour au pays, voyages.|Hisser le drapeau. Réserver tôt billets et chambres.|
Fête des travailleurs, fériée juste après le 30 avril.|Repos, activités syndicales, sport.|Organiser congés et permanences dès la mi-avril.|
Jour des enfants, rappel aux adultes de les protéger.|Cadeaux, sorties, fêtes à l’école et au quartier.|Un petit cadeau, une sortie, de l’eau et un chapeau.|
Célèbre l’affection et l’entraide familiales, depuis 2001.|Partager un repas, une photo de famille, appeler les absents.|Un repas au complet, avec le plat préféré des grands-parents.|
Hommage aux soldats morts et aux blessés de guerre, depuis 1947.|Cimetières, bougies, visites aux familles méritantes.|Encens, fleurs, bougies. Les familles de martyrs font un repas aux ancêtres.|
Marque le 2 septembre 1945, lecture de la Déclaration d’indépendance par Hồ Chí Minh place Ba Đình.|Drapeaux, cérémonies, réunions de famille. Parfois appelé Têt de l’Indépendance.|Hisser le drapeau, préparer un repas de famille.|
Fondation de l’Union des femmes du Vietnam en 1930 ; hommage aux Vietnamiennes.|Fleurs, rencontres, vœux.|Fleurs, carte, cadeau à son goût.|
Jour de gratitude envers les enseignants, depuis 1982.|Visiter ses professeurs, fleurs, spectacles scolaires.|Fleurs, carte manuscrite, un mot aux anciens maîtres.|
Rappelle la première Conférence nationale de la culture, le 24 novembre 1946. Férié et payé depuis 2026.|Musées, monuments, arts traditionnels.|Aller au musée en famille, en áo dài ou costume ethnique.|
Création en 1944 de l’unité de propagande de l’Armée de libération ; aussi Journée de la défense nationale.|Rencontres d’anciens combattants, musées, cimetières.|Des vœux ou des fleurs à un proche ayant servi.|
Honore saint Gióng, défenseur du pays ; UNESCO 2010. Temple Sóc dès le 6 du 1er mois, Phù Đổng du 7 au 9 du 4e.|Procession des fleurs de bambou à Sóc, bataille jouée à Phù Đổng, Hà Nội.|Tenue simple, venir tôt, ne pas se bousculer.|
Plus long pèlerinage du Nord, à Hà Nội, du 6 du 1er mois à la fin du 3e.|Barque sur le Yến, prières à la grotte Hương Tích, marche.|Chaussures antidérapantes, imperméable, offrandes végétariennes, monnaie. Éviter les premiers week-ends.|
Pèlerinage où le roi Trần Nhân Tông se fit moine et fonda le zen Trúc Lâm. Dès le 10 du 1er mois, à Quảng Ninh.|Monter à pied ou en téléphérique à la pagode Đồng.|Vêtements chauds, eau, offrandes végétariennes.|
Fête des chants quan họ de Bắc Ninh, du 12 au 14 du 1er mois, jour principal le 13.|Chants sur la colline, en barque, dans les vieilles maisons ; balançoire, lutte.|Venir tôt, garder le silence.|
Rite la nuit du 14 au temple Trần, région de Nam Định, en l’honneur de la dynastie Trần ; ouvre l’année de travail.|Procession, ouverture du sceau, encens.|La nuit est bondée ; venir les jours suivants.|
« Descendre aux champs » : ouvre les labours dans les montagnes du Nord et demande un bon climat.|Offrande au génie de l’agriculture, premier sillon, lancer de balle còn, chants then et lượn.|Chaque famille apporte riz gluant coloré, poulet, gâteaux, viande.|
Les Mông de Lào Cai, Hà Giang et alentour remercient ciel et terre, demandent bonheur, enfants, santé.|Mât dressé, danse du khèn, chants d’amour, arbalète, poussée de bâton.|Demander avant de photographier les rites.|
Nouvel An des Khmers du Sud, au passage de la saison sèche aux pluies.|Cortège du calendrier, repas aux bonzes, monticules de sable, bain du Bouddha, aspersion.|Encens, bougies, fleurs, fruits, jeune riz. Tenue discrète, pieds nus.|
Grande fête à Châu Đốc, An Giang, du 23 au 27 du 4e mois, UNESCO 2024.|Bain de la Dame, cortège du brevet, tambours, théâtre classique.|Fleurs et fruits suffisent. Méfiez-vous des rabatteurs.|
Merci à la Baleine, protectrice des marins. À Cần Giờ le 16 du 8e mois ; ailleurs d’autres dates.|Cortège de bateaux fleuris en mer, offrandes au sanctuaire, théâtre classique.|La corporation prépare les offrandes. Gilet de sauvetage à bord.|
Fête des ancêtres des Khmers du Sud, proche de Vu Lan.|Accueillir les ancêtres, prières à la pagode, les raccompagner. Courses de bœufs à Bảy Núi.|Repas, bánh tét, fleurs et fruits, dons à la pagode.|
Plus grande fête des Chăm brahmanistes (ex-Ninh Thuận, Bình Thuận), pour les dieux, rois et ancêtres.|Porter les habits à la tour, baigner et vêtir la statue, danse des éventails, tambours, saranai.|Chèvre, poulet, riz, fruits, bétel, œufs, alcool.|
Offrande à la lune pour la récolte, les 14 et 15 du 10e mois, surtout à Sóc Trăng et Trà Vinh.|Riz aplati, lanternes sur l’eau, courses de pirogues ngo.|Riz aplati, banane, coco, patate douce, canne, sous un portique de bambou.|
Les Ba Na, Ê Đê, Gia Rai et d’autres remercient les génies du riz et de la terre. Les gongs des Hauts Plateaux sont à l’UNESCO.|Gongs, danse xoang autour du mât, alcool de jarre.|Poulet, porc, alcool de jarre, riz nouveau. Suivre l’ancien du village.`,
`ベトナム最大の祭りで旧暦の年の始まり。家族が集まり、祖先をしのび、良い年を願います。|大みそかの儀式、初訪問客、年始の挨拶、お年玉、寺参り、親戚回り。「1日は父、2日は母、3日は師」と言います。|家と祭壇を掃除し、バインチュンやバインテトを包み、花・金柑・五果・お年玉袋を用意。旧暦12月28日までに買い物を。|
昔の習わしでテトが終わる日。年末に立てた竿を下ろし、仕事に戻ります。|多くの社で竿を下ろし春祭りが始まります。3日から7日に祖先を送った家も多いです。|小さな膳と線香、花。都市の家庭は線香だけが普通です。|
商売人が繁盛を祈る日。ここ数十年で南部から広まりました。|朝に財神へ供え、店を開け、縁起物の金を少し買う人もいます。|花、果物、水、三種の供物。金の購入は任意です。|
年の最初の満月。「一年の礼拝より正月十五日」と言われます。|寺で平安を祈り、祖先に膳を供えます。各地でベトナム詩の日も。|仏に精進の膳、祖先に料理の膳、花と果物、おこわと甘いチェー。|
冷たい物を食べるという意味。ベトナムでは祖先をしのぶ団子の節句となり、火は禁じません。|家族で団子を作り、供えてから一緒に食べます。|もち粉、黒糖、緑豆、ごま、文旦の花水、線香と花。|
国を建てたフン王を全国でしのびます。フートの信仰は2012年ユネスコ登録。|フン王廟の祭り：神輿、焼香、ちまき作り大会、ソアン唱。労働者は1日休み。|家ではバインチュン、バインザイ、線香と花で祖先の膳を。|
新暦4月初めの澄んだ季節、祖先の墓を手入れします。|墓掃除、草取り、線香、親族の集まり。|線香と花、果物、菓子、掃除道具。乾いた日を選び、強い日差しを避けて。|
釈迦の誕生を祝う大祭で、旧暦4月の満月の週に多くの寺で行われます。|灌仏、花車、灯籠流し、精進料理、放生、善行。|蓮、新鮮な果物、精進の膳。放生は在来種を本来の生息地に。|
稲作民の年の中ほどの節句。「虫退治の節句」と呼び、豊作と健康を願います。|朝に発酵もち米、すもも、ライチ、灰汁ちまきを食べ、正午に薬草を摘み、両親を訪ねます。|発酵もち米、灰汁ちまき、夏の果物、線香と花。中部・南部はチェーや鴨肉も。|
年に一度会う牽牛と織女の物語にちなみます。7月の雨は再会の涙と言われます。|若者は寺で縁結びを願い、近年は小豆チェーが流行。|決まった供物はありません。線香や花、果物をお好みで。|
親孝行の季節で、民間では亡者を赦す日でもあります。|寺参り、胸にバラ、祖先の供養、屋外で無縁仏の供養、善行。|仏の膳、祖先の膳、無縁仏の供物は屋外に別に。両親を訪ねましょう。|
月見と団らんの節句、秋の子どもの楽しい日です。|提灯行列、獅子舞、ごちそう、月見、月餅の贈り物。|焼き月餅と白い月餅、文旦、柿、若い米、星形灯籠、お面、民芸玩具。|
旧暦9月9日、昔の文人は山に登り菊酒を飲み詩を作りました。20世紀初めから廃れました。|今は高齢者を訪ね長寿を祝う人もいます。|菊、お茶、祖父母との食事。特別な儀式は不要。|
収穫後に天地と祖先へ感謝。医薬に携わる人は祖師の日とします。|新米を炊き、餅を作り、両親や医師に贈ります。多くの民族は別の日に新米祭を。|新米のご飯かおこわ、ゆで鶏、汁、線香と花。|
かまど神が天に上り家の一年を報告する日。テトの準備が始まります。|台所か祭壇に供え、鯉を放ち、祭壇を清めます。|紙の冠と衣、鯉、膳か精進。北部は23日の正午前に終えます。|
旧年を締める食事と新年に移る瞬間。12月が29日だけの年もあります。|年越しの食事、薬草風呂、屋外のあと屋内の儀式、花火、縁起枝。|年越しの膳、屋外の供物、祖先の供物、新しい服、お年玉袋。|
国際暦の元日。労働者は1日休み。|花火、友人との集い、短い旅行。|特別な儀式はなし。線香をあげ食事を囲む家が多いです。|
世界の女性をたたえる日。ベトナムではハイ・バ・チュンの蜂起もしのびます。|祖母、母、妻、姉妹、同僚に花とお祝い。|花、カード、別の人が作る食事。|
1975年4月30日、戦争終結と国の統一を記念します。|国旗掲揚、記念式典、帰省、連休の旅行。|国旗を掲げましょう。混むので切符や宿は早めに。|
世界の労働者の日。4月30日に続く休日です。|休養、労組の活動、スポーツ。|4月中旬から休暇と当番を調整。|
子どもの日。大人に子どもを守ることを思い起こさせます。|贈り物、お出かけ、学校や地域の催し。|小さな贈り物、お出かけ、暑いので水と帽子。|
家族の愛情と支え合いをたたえる日。2001年から。|一緒に食事、家族写真、遠くの家族に電話。|全員そろった食事、祖父母の好物を。|
戦没者をしのび、傷病兵と功労者に感謝する日。1947年から。|烈士墓地の参拝、ろうそく、功労者家族の訪問。|線香、花、ろうそく。遺族は祖先の膳を作ります。|
1945年9月2日、ホー・チ・ミン主席がバーディン広場で独立宣言を読んだ日を記念。|国旗掲揚、記念式典、帰省。「独立のテト」と呼ぶ地方も。|国旗を掲げ、家族の食事を用意。|
1930年のベトナム女性連盟創立を記念し、ベトナム女性をたたえます。|花、集い、お祝い。|花、カード、好みの贈り物。|
師を敬い感謝する日。1982年から。|先生を訪ね、花を贈り、学校で発表会。|花、手書きのカード、恩師へのひと言。|
1946年11月24日の第1回全国文化会議にちなみます。2026年から有給休日。|博物館や史跡の見学、伝統芸能の鑑賞。|家族で博物館へ。アオザイや民族衣装で。|
1944年のベトナム解放軍宣伝隊の創設を記念。全国民国防の日でもあります。|退役軍人との交流、博物館や墓地の訪問。|従軍した家族に言葉や花を。|
敵を退けた聖ゾンをしのび、2010年ユネスコ登録。ソック廟は旧正月6日から、フードンは4月7～9日。|ソック廟の竹花行列、ハノイのフードンで合戦の再現。|軽装で早めに。福物を奪い合わないこと。|
北部で最も長い巡礼の季節。ハノイで旧正月6日から3月末まで。|イエン川の舟、フオンティック洞の参拝、登山。|滑りにくい靴、雨具、精進の供物、小銭。初めの週末は避けて。|
陳仁宗が出家し竹林禅派を開いた地への巡礼。旧正月10日から、クアンニン省。|徒歩かロープウェイで銅寺へ。|暖かい服、水、精進の供物。|
バクニンのクアンホ民謡の祭り。旧正月12～14日、本祭は13日。|丘や舟、古民家で歌を聴き、ぶらんこや相撲。|早めに行き、歌の間は静かに。|
旧正月14日夜、ナムディン地域のチャン廟の儀式。陳朝をしのび仕事始めとします。|神輿、開印、焼香。|夜は大混雑。後日でも大丈夫です。|
「田に下りる」という意味で、北部山地の農始めの祭り。順調な天候を祈ります。|神農への供え、最初の畝、コン投げ、テンやルオンの歌。|各家が色おこわ、鶏、餅、肉の膳を出します。|
ラオカイ、ハザンなどのモン族が天地に感謝し、福・子宝・健康を祈ります。|広場に竿を立て、ケンの舞、恋歌、弩、棒押し。|儀式の撮影は先に尋ねましょう。|
南部クメール族の新年。乾季から雨季へ移る頃。|新しい暦の行列、僧への食事、砂山、灌仏、水かけ。|線香、ろうそく、花、果物、若い米。寺では控えめな服で履物を脱ぎます。|
アンザン省チャウドックの大祭。旧暦4月23～27日、2024年ユネスコ登録。|女神の沐浴、勅書迎え、太鼓の儀、古典劇。|花と果物で十分。代行参拝や客引きに注意。|
海の民を守る鯨神への感謝。カンザーは旧暦8月16日、他は別の日。|花で飾った船で海上に迎え、廟で供え、古典劇。|供物は漁師組合が用意。乗船時は救命胴衣を。|
南部クメール族の祖先祭。ヴーランに近い意味です。|祖先を家に迎え、寺で経を聞き、見送ります。バイヌイでは牛の競走も。|膳、バインテト、花と果物、寺への供物。|
旧ニントゥアン、ビントゥアンのバラモン系チャム族最大の祭り。神・王・祖先をしのびます。|衣装を塔へ運び、像を清めて着せ、扇の舞、太鼓とサラナイ。|山羊、鶏、ご飯、果物、ビンロウ、卵、酒。|
収穫に感謝する月の祭り。旧暦10月14～15日、ソクチャンとチャヴィンが最大。|平たい米を食べさせ、灯籠流し、ゴー舟の競漕。|平たい米、バナナ、ココナツ、芋、さとうきびを竹の門の下に。|
バナ、エデ、ジャライなどが稲と土地の神に感謝。中部高原のゴング文化はユネスコ登録。|ゴングを鳴らし、竿の周りで踊り、壺酒を飲みます。|鶏、豚、壺酒、新米。客は村の長老に従います。`);
c(H.filter(x => x.khi).map(x => x.khi),
'First lunar month, each village on its own day|Early days of spring, by region|Mid-April, about three days|About the 29th of the 8th to the 1st of the 9th lunar month|1st of the 7th Chăm month, about late September to early October|After harvest, usually from year end to early next year',
'农历正月，各村日期不同|初春，因地而异|公历四月中旬，约三天|约农历八月二十九至九月初一|占历七月初一，约公历九月底至十月初|收割后，通常年底至次年初',
'음력 정월, 마을마다 다른 날|초봄, 지역마다 다름|양력 4월 중순, 약 사흘|음력 8월 29일에서 9월 1일경|참력 7월 1일, 양력 9월 말에서 10월 초|추수 뒤, 보통 연말에서 이듬해 초',
'Premier mois lunaire, un jour par village|Premiers jours du printemps, selon la région|Mi-avril, environ trois jours|Vers le 29 du 8e au 1er du 9e mois lunaire|1er du 7e mois chăm, fin septembre à début octobre|Après la moisson, souvent de la fin d’année au début de la suivante',
'旧暦1月、村ごとに異なる日|春の初め、地域による|新暦4月中旬、約3日間|旧暦8月29日頃～9月1日|チャム暦7月1日、新暦9月末～10月初め頃|収穫後、年末から翌年初め頃');
})();
