/* Nghiên cứu con người: 5 trụ. Mỗi dòng chữ: mã~việt|anh|trung|hàn|pháp|nhật
   Trụ 3 dùng Mini-IPIP (Donnellan và cộng sự, 2006; câu hỏi thuộc phạm vi công cộng, bản dịch của app).
   Trụ 1, 2 và phần khuôn mặt của trụ 4 chỉ là tham khảo văn hóa, KHÔNG cộng vào điểm năng lực. */
window.ConNguoi = (() => {
const DONG = `
t3_1~Tôi là người khuấy động không khí ở chỗ đông người|I am the life of the party|聚会中我是活跃气氛的人|나는 모임의 분위기를 띄우는 사람이다|Je suis l’âme de la fête|集まりを盛り上げる方だ
t3_2~Tôi thông cảm với cảm xúc của người khác|I sympathise with others’ feelings|我体谅他人的感受|나는 다른 사람의 감정에 공감한다|Je compatis aux sentiments des autres|人の気持ちに同情する
t3_3~Tôi làm việc nhà, việc vặt ngay, không để dồn|I get chores done right away|我会马上做完杂务|나는 집안일을 바로 끝낸다|Je fais mes tâches sans attendre|雑用はすぐに片づける
t3_4~Tâm trạng của tôi hay lên xuống thất thường|I have frequent mood swings|我的情绪经常起伏|나는 기분이 자주 바뀐다|Mon humeur change souvent|気分の浮き沈みが多い
t3_5~Tôi có trí tưởng tượng phong phú|I have a vivid imagination|我的想象力很丰富|나는 상상력이 풍부하다|J’ai une imagination vive|想像力が豊かだ
t3_6~Tôi ít nói|I don’t talk a lot|我话不多|나는 말이 많지 않다|Je parle peu|あまり話さない
t3_7~Tôi không quan tâm đến chuyện khó của người khác|I am not interested in other people’s problems|我对别人的难处不感兴趣|나는 남의 문제에 관심이 없다|Les problèmes des autres ne m’intéressent pas|他人の問題に関心がない
t3_8~Tôi hay quên cất đồ về đúng chỗ|I often forget to put things back in their proper place|我常忘记把东西放回原处|나는 물건을 제자리에 두는 것을 자주 잊는다|J’oublie souvent de ranger les choses|物を元の場所に戻し忘れることが多い
t3_9~Phần lớn thời gian tôi thấy thư thái|I am relaxed most of the time|我大部分时间都很放松|나는 대체로 편안하다|Je suis détendu(e) la plupart du temps|たいていリラックスしている
t3_10~Tôi không hứng thú với những ý tưởng trừu tượng|I am not interested in abstract ideas|我对抽象的想法不感兴趣|나는 추상적인 생각에 흥미가 없다|Les idées abstraites ne m’intéressent pas|抽象的な考えに興味がない
t3_11~Ở chỗ đông người, tôi trò chuyện với nhiều người khác nhau|I talk to a lot of different people at parties|聚会时我会和许多不同的人交谈|모임에서 나는 여러 사람과 이야기한다|En soirée, je parle avec beaucoup de gens|集まりでいろいろな人と話す
t3_12~Tôi cảm nhận được cảm xúc của người khác|I feel others’ emotions|我能感受到别人的情绪|나는 다른 사람의 감정을 느낀다|Je ressens les émotions des autres|人の感情を感じ取る
t3_13~Tôi thích sự ngăn nắp|I like order|我喜欢井井有条|나는 질서 있는 것을 좋아한다|J’aime l’ordre|整っているのが好きだ
t3_14~Tôi dễ bực bội, buồn phiền|I get upset easily|我容易心烦|나는 쉽게 속상해한다|Je me contrarie facilement|すぐ動揺する
t3_15~Tôi thấy khó hiểu những ý tưởng trừu tượng|I have difficulty understanding abstract ideas|我难以理解抽象的想法|나는 추상적인 생각을 이해하기 어렵다|J’ai du mal à comprendre les idées abstraites|抽象的な考えを理解しにくい
t3_16~Tôi thường đứng phía sau, ít nổi bật|I keep in the background|我习惯待在幕后|나는 뒤에 물러나 있는 편이다|Je reste en retrait|目立たない所にいる
t3_17~Tôi không thật sự quan tâm đến người khác|I am not really interested in others|我对别人并不真正感兴趣|나는 다른 사람에게 별로 관심이 없다|Je ne m’intéresse pas vraiment aux autres|他人にあまり関心がない
t3_18~Tôi hay làm mọi thứ bừa bộn, rối lên|I make a mess of things|我常把事情弄得一团糟|나는 일을 엉망으로 만들곤 한다|Je mets du désordre partout|物事を散らかしてしまう
t3_19~Tôi ít khi buồn chán|I seldom feel blue|我很少感到忧郁|나는 우울할 때가 드물다|J’ai rarement le cafard|落ち込むことはめったにない
t3_20~Trí tưởng tượng của tôi không tốt|I do not have a good imagination|我的想象力不好|나는 상상력이 좋지 않다|Je n’ai pas beaucoup d’imagination|想像力はあまりない
t3_21~Tôi gọi tên được cảm xúc của mình ngay khi nó đến|I can name my feelings as they arise|情绪出现时我能说出是什么情绪|감정이 생길 때 그것이 무엇인지 말할 수 있다|Je sais nommer mes émotions quand elles arrivent|感情が起きた時、それが何か言葉にできる
t3_22~Tôi biết điều gì dễ làm mình nổi nóng|I know what tends to make me angry|我知道什么容易让自己生气|무엇이 나를 화나게 하는지 안다|Je sais ce qui me met facilement en colère|何に怒りやすいか分かっている
t3_23~Khi nóng giận, tôi dừng lại được trước khi nói|When angry, I can pause before speaking|生气时我能先停一下再说话|화가 나도 말하기 전에 멈출 수 있다|En colère, je sais m’arrêter avant de parler|怒っても話す前に一呼吸おける
t3_24~Sau chuyện không vui, tôi trở lại làm việc bình thường khá nhanh|After a setback I get back to normal fairly quickly|遇到不快后我较快恢复正常|안 좋은 일이 있어도 꽤 빨리 평소로 돌아온다|Après une contrariété, je me remets assez vite|嫌なことの後も比較的早く立ち直る
t3_25~Tôi nhận ra người khác không vui dù họ không nói|I notice when someone is unhappy even if they don’t say so|别人不说我也能看出他不开心|말하지 않아도 상대가 언짢은 것을 알아챈다|Je remarque qu’une personne va mal même si elle ne le dit pas|言われなくても相手の不機嫌に気づく
t3_26~Trước khi phản đối, tôi cố hiểu vì sao người kia nghĩ vậy|Before disagreeing, I try to understand why they think so|反对之前我会先了解对方为何这样想|반대하기 전에 상대가 왜 그렇게 생각하는지 이해하려 한다|Avant de contredire, je cherche à comprendre l’autre|反対する前に相手の考えの理由を理解しようとする
t3_27~Tôi góp ý được chuyện khó mà hai bên vẫn giữ tôn trọng|I can raise hard issues while keeping mutual respect|我能谈棘手问题而仍保持相互尊重|어려운 이야기를 해도 서로 존중을 지킬 수 있다|Je peux aborder un sujet délicat dans le respect|難しい話をしても互いの敬意を保てる
t3_28~Người quen thường tìm đến tôi khi họ có xích mích|People I know come to me when they have a conflict|熟人有矛盾时常来找我|아는 사람들이 갈등이 있을 때 나를 찾는다|Mes proches viennent me voir en cas de conflit|知人がもめ事の時に相談に来る
t3_29~Tôi đổi ý khi có bằng chứng tốt hơn|I change my mind when there is better evidence|有更好的证据时我会改变看法|더 나은 증거가 있으면 생각을 바꾼다|Je change d’avis devant de meilleures preuves|より良い証拠があれば考えを変える
t3_30~Trước việc lớn, tôi viết ra lý do nên làm và không nên làm|Before a big decision I write down reasons for and against|做大决定前我会写下利弊|큰 결정 전에 찬반 이유를 적어 본다|Avant une grande décision, j’écris le pour et le contre|大きな決断の前に賛否の理由を書き出す
t3_31~Tôi kiểm tra nguồn tin trước khi tin hoặc chia sẻ|I check the source before believing or sharing|相信或转发前我会核实来源|믿거나 공유하기 전에 출처를 확인한다|Je vérifie la source avant de croire ou partager|信じたり広めたりする前に出典を確かめる
t3_32~Khi có lỗi, tôi tìm nguyên nhân gốc chứ không chỉ sửa phần ngọn|When something fails I look for the root cause, not just a quick fix|出错时我找根本原因，而不只是表面修补|문제가 생기면 겉만 고치지 않고 근본 원인을 찾는다|En cas d’erreur, je cherche la cause profonde|問題が起きたら表面でなく根本原因を探す
c1~Một quyển sổ và một cây bút giá 55 nghìn. Sổ đắt hơn bút 50 nghìn. Cây bút giá bao nhiêu?|A notebook and a pen cost # in total. The notebook costs # more than the pen. How much is the pen?|一本笔记本和一支笔共#元，笔记本比笔贵#元。笔多少钱？|공책과 펜이 합쳐 #입니다. 공책이 펜보다 # 비쌉니다. 펜은 얼마입니까?|Un cahier et un stylo coûtent # au total. Le cahier coûte # de plus. Combien coûte le stylo ?|ノートとペンは合わせて#。ノートはペンより#高い。ペンはいくら？
c2~3 người sơn 3 phòng hết 3 giờ. 9 người sơn 9 phòng như vậy hết mấy giờ?|# people paint # rooms in # hours. How many hours do # people need for # such rooms?|#人#小时粉刷#间房。#人粉刷#间同样的房要几小时？|#명이 방 #개를 #시간에 칠합니다. #명이 같은 방 #개를 칠하면 몇 시간 걸립니까?|# personnes peignent # pièces en # heures. Combien d’heures pour # personnes et # pièces ?|#人が#部屋を#時間で塗る。#人が同じ#部屋を塗ると何時間？
c3~Đám bèo mỗi ngày rộng gấp đôi, ngày thứ 20 thì phủ kín hồ. Ngày thứ mấy nó phủ nửa hồ?|A patch of duckweed doubles each day and covers the lake on day #. On which day did it cover half?|浮萍每天扩大一倍，第#天盖满湖面。第几天盖住一半？|개구리밥이 매일 두 배로 늘어 #일째에 호수를 덮습니다. 절반을 덮은 날은?|Une plante d’eau double chaque jour et couvre le lac le jour #. Quel jour en couvrait-elle la moitié ?|浮草は毎日2倍に広がり、#日目に湖を覆う。半分を覆ったのは何日目？
c4~Doanh thu tăng 20% rồi giảm 20%. So với ban đầu thì thế nào?|Revenue rises #% then falls #%. How does it compare with the start?|营收先增#%再减#%，与最初相比如何？|매출이 #% 늘었다가 #% 줄었습니다. 처음과 비교하면?|Le chiffre d’affaires monte de #% puis baisse de #%. Par rapport au départ ?|売上が#%増えた後#%減った。最初と比べると？
c4a~Bằng ban đầu|The same|与最初相同|처음과 같다|Identique|最初と同じ
c4b~Thấp hơn 4%|#% lower|低#%|#% 낮다|#% de moins|#%低い
c4c~Cao hơn 4%|#% higher|高#%|#% 높다|#% de plus|#%高い
c4d~Không tính được|Cannot be known|无法计算|알 수 없다|Impossible à dire|計算できない
t4_1~Nhìn về phía người đang nói chuyện với mình|Faces the person they are talking with|交谈时面向对方|대화 상대를 바라본다|Se tourne vers son interlocuteur|話し相手の方を見る
t4_2~Tươi tỉnh, tư thế thoải mái|Looks fresh, with an easy posture|精神饱满，姿态自然|생기 있고 자세가 편안하다|Air reposé, posture détendue|生き生きとして姿勢が自然
t4_3~Ăn mặc gọn gàng, hợp hoàn cảnh|Dresses neatly and suitably|穿着整洁得体|단정하고 상황에 맞게 입는다|Tenue soignée et adaptée|身なりが整い場に合っている
t4_4~Nghe hết câu rồi mới trả lời|Lets others finish before answering|听完再回答|끝까지 듣고 대답한다|Écoute jusqu’au bout avant de répondre|最後まで聞いてから答える
t4_5~Nói được ý chính trong một, hai câu|Can state the main point in a sentence or two|能用一两句话说清要点|한두 문장으로 핵심을 말한다|Résume l’essentiel en une ou deux phrases|要点を一、二文で言える
t4_6~Hỏi lại khi chưa hiểu, không đoán|Asks when unclear instead of guessing|不明白就问，不乱猜|모르면 짐작하지 않고 되묻는다|Demande quand ce n’est pas clair|分からない時は推測せず聞き返す
t4_7~Đúng giờ, đúng hẹn|Is on time and keeps appointments|守时守约|시간과 약속을 지킨다|Ponctuel, tient ses rendez-vous|時間と約束を守る
t4_8~Làm đúng điều đã hứa, trễ thì báo trước|Delivers what was promised, warns early if late|说到做到，若延误提前告知|약속한 대로 하고 늦으면 미리 알린다|Tient parole, prévient en cas de retard|約束を果たし、遅れる時は先に知らせる
t4_9~Tự bắt tay vào việc, không đợi nhắc|Starts work without being reminded|主动动手，不等催促|시키지 않아도 일을 시작한다|Se met au travail sans rappel|言われなくても取りかかる
t4_10~Bị phản bác vẫn giữ giọng bình tĩnh|Stays calm when challenged|被反驳时仍语气平和|반박을 받아도 차분하다|Reste calme face à la contradiction|反論されても落ち着いている
t4_11~Nhận lỗi của mình và sửa|Admits mistakes and fixes them|承认并改正错误|잘못을 인정하고 고친다|Reconnaît ses erreurs et les corrige|自分の誤りを認めて直す
t4_12~Lịch sự với mọi người, kể cả người không giúp được gì cho mình|Is polite to everyone, including those who cannot help them|对所有人都有礼，包括帮不上自己的人|도움이 안 되는 사람에게도 예의를 지킨다|Poli avec tous, même sans intérêt à l’être|自分の得にならない人にも礼儀正しい
t5_1~Đặt mục tiêu chung và làm cho mọi người hiểu|Set a shared goal and make everyone understand it|制定共同目标并让大家理解|공동 목표를 세우고 모두가 이해하게 하기|Fixer un but commun et le faire comprendre|共通の目標を定め皆に理解させる
t5_2~Giao việc đúng người, không ôm việc|Delegate to the right people|把工作交给合适的人，不包揽|알맞은 사람에게 맡기고 혼자 떠안지 않기|Déléguer aux bonnes personnes|適任者に任せ、抱え込まない
t5_3~Góp ý thẳng với cấp dưới hoặc đồng đội|Give direct feedback to staff or teammates|直接给下属或同伴反馈|팀원에게 솔직하게 피드백하기|Donner un retour franc à son équipe|部下や仲間に率直に助言する
t5_4~Quyết định khi thiếu thông tin và chịu trách nhiệm|Decide with incomplete information and own the result|信息不足时决断并承担责任|정보가 부족해도 결정하고 책임지기|Décider malgré l’incertitude et assumer|情報不足でも決断し責任を負う
t5_5~Lập kế hoạch có mốc thời gian và người phụ trách|Plan with deadlines and owners|制定有时间点和负责人的计划|기한과 담당자가 있는 계획 세우기|Planifier avec échéances et responsables|期限と担当者のある計画を立てる
t5_6~Theo dõi công việc bằng số liệu|Track work with numbers|用数据跟踪工作|숫자로 일을 관리하기|Suivre le travail avec des chiffres|数字で仕事を管理する
t5_7~Xây quy trình để việc vẫn chạy khi mình vắng|Build processes that run without you|建立自己不在也能运转的流程|내가 없어도 돌아가는 절차 만들기|Créer des procédures qui tournent sans soi|自分がいなくても回る手順を作る
t5_8~Tuyển và đào tạo người mới|Recruit and train new people|招聘并培训新人|사람을 뽑고 가르치기|Recruter et former|新人を採用し育てる
t5_9~Đọc báo cáo lãi lỗ và dòng tiền|Read profit-and-loss and cash-flow reports|看懂损益表和现金流|손익과 현금흐름 보고서 읽기|Lire un compte de résultat et la trésorerie|損益とキャッシュフローを読む
t5_10~Lập ngân sách và giữ trong ngân sách|Set a budget and keep to it|制定预算并控制在内|예산을 세우고 지키기|Établir un budget et s’y tenir|予算を立てて守る
t5_11~Tính điểm hòa vốn của một việc|Work out the break-even point|计算盈亏平衡点|손익분기점 계산하기|Calculer un seuil de rentabilité|損益分岐点を計算する
t5_12~Giữ quỹ dự phòng đủ vài tháng chi tiêu|Keep a few months of expenses in reserve|保有数月开支的备用金|몇 달치 비상금 유지하기|Garder quelques mois de dépenses en réserve|数か月分の予備資金を保つ
t5_13~Tìm hiểu nhu cầu khách bằng cách nói chuyện trực tiếp|Learn what customers need by talking to them|直接交谈了解客户需求|고객과 직접 대화해 필요를 알아내기|Comprendre les clients en leur parlant|直接話して顧客のニーズを知る
t5_14~Bán hàng, thương lượng và chốt|Sell, negotiate and close|销售、谈判并成交|판매, 협상, 계약 성사|Vendre, négocier, conclure|販売・交渉・成約
t5_15~Thử nhỏ trước khi bỏ vốn lớn|Test small before investing big|先小试再大投入|크게 투자하기 전에 작게 시험하기|Tester petit avant d’investir gros|大きく投資する前に小さく試す
t5_16~Giữ được khách cũ quay lại|Keep customers coming back|留住老客户|기존 고객이 다시 오게 하기|Fidéliser les clients|既存客にまた来てもらう
t5_17~Theo một mục tiêu khó hơn một năm|Pursue a hard goal for over a year|坚持一个困难目标一年以上|어려운 목표를 일 년 넘게 이어가기|Poursuivre un but difficile plus d’un an|難しい目標を一年以上追う
t5_18~Học kỹ năng mới và dùng được vào việc|Learn a new skill and use it at work|学会新技能并用于工作|새 기술을 배워 일에 쓰기|Apprendre une compétence et l’appliquer|新しい技能を学び仕事に使う
t5_19~Làm lại sau thất bại, có rút bài học|Start again after failure with lessons learned|失败后总结经验重新开始|실패 후 교훈을 얻고 다시 하기|Repartir après un échec en tirant des leçons|失敗から学んでやり直す
t5_20~Giữ giờ ngủ, nghỉ và sức khỏe ổn định khi bận|Keep sleep, rest and health steady when busy|忙碌时保持睡眠、休息和健康|바빠도 수면, 휴식, 건강 유지하기|Préserver sommeil et santé en période chargée|忙しくても睡眠・休息・健康を保つ
E~Hướng ngoại|Extraversion|外向|외향성|Extraversion|外向性
A~Hòa hợp|Agreeableness|宜人|친화성|Agréabilité|協調性
C~Kỷ luật|Conscientiousness|尽责|성실성|Rigueur|誠実性
S~Ổn định cảm xúc|Emotional stability|情绪稳定|정서 안정|Stabilité émotionnelle|情緒安定
O~Cởi mở, tưởng tượng|Openness, imagination|开放与想象|개방성, 상상력|Ouverture, imagination|開放性・想像力
Q~EQ|EQ|情商|감성지능|Intelligence émotionnelle|感情知性
D~Tư duy|Thinking|思维|사고력|Réflexion|思考力
P~Thần thái|Presence|神态|인상|Présence|印象
G~Giao tiếp|Communication|沟通|소통|Communication|対話力
H~Đáng tin, chủ động|Reliability, initiative|可靠与主动|신뢰와 주도성|Fiabilité, initiative|信頼性・主体性
B~Ứng xử khi căng|Conduct under pressure|压力下的表现|압박 속 태도|Tenue sous pression|緊張時の対応
L~Lãnh đạo|Leadership|领导力|리더십|Leadership|リーダーシップ
M~Quản trị|Management|管理|관리|Gestion|管理
F~Tài chính|Finance|财务|재무|Finances|財務
K~Kinh doanh|Business|经营|사업|Commerce|ビジネス
R~Bền bỉ, học hỏi|Persistence, learning|毅力与学习|끈기와 배움|Persévérance, apprentissage|粘り強さ・学び
E1~Có năng lượng khi gặp người, dễ mở quan hệ mới|Gains energy from people, opens new contacts easily|与人接触充满活力，易拓展关系|사람을 만나면 힘이 나고 새 관계를 쉽게 연다|Tire son énergie des autres, noue des contacts|人と会うと元気が出て、関係を広げやすい
E0~Hợp làm việc sâu, một mình; cần chừa sức cho chỗ đông|Suited to deep solo work; save energy for crowds|适合独立深度工作；人多场合需留体力|혼자 깊이 일하기에 맞음. 많은 사람 앞에서는 힘을 아낄 것|À l’aise dans le travail solitaire ; ménager son énergie en groupe|一人で深く働くのに向く。人の多い場では余力を残す
E2~Mỗi tuần chủ động trò chuyện với một người mới trong nghề|Each week, start one conversation with someone new in your field|每周主动与一位同行新朋友交谈|매주 같은 분야의 새로운 사람과 대화하기|Chaque semaine, parler à une nouvelle personne du métier|毎週、同業の新しい人一人と話す
E3~Kể một lần bạn phải làm quen và hợp tác với người hoàn toàn xa lạ|Tell me about a time you had to work with complete strangers|请讲一次与完全陌生的人合作的经历|전혀 모르는 사람과 협력했던 경험을 말해 주세요|Racontez une fois où vous avez dû coopérer avec des inconnus|全く知らない人と協力した経験を教えてください
A1~Dễ hợp tác, người khác thấy an tâm|Easy to work with, puts others at ease|易合作，让人安心|협력하기 쉽고 남을 편안하게 한다|Coopératif, met les autres en confiance|協力しやすく、人に安心感を与える
A0~Thẳng và độc lập; dễ bị hiểu là lạnh lùng|Direct and independent; may seem cold|直接独立，易被误解为冷淡|솔직하고 독립적이며 차갑게 보일 수 있다|Direct, indépendant ; peut paraître froid|率直で独立的。冷たく見られることも
A2~Trước khi góp ý, nói một điều người kia làm tốt|Before giving feedback, name one thing the person did well|提意见前先说对方做得好的一点|의견을 주기 전에 상대가 잘한 점을 하나 말하기|Avant une critique, citer un point réussi|助言の前に相手の良い点を一つ伝える
A3~Kể một lần bạn bất đồng với đồng nghiệp và cách hai bên giải quyết|Describe a disagreement with a colleague and how you resolved it|请讲一次与同事意见不合及解决过程|동료와 의견이 달랐던 일과 해결 방법을 말해 주세요|Racontez un désaccord avec un collègue et sa résolution|同僚と意見が対立した時、どう解決しましたか
C1~Làm việc có nề nếp, ít bỏ dở|Organised, seldom leaves things unfinished|做事有条理，少半途而废|체계적이고 일을 끝까지 한다|Organisé, va au bout des choses|几帳面で途中で投げ出さない
C0~Linh hoạt nhưng dễ trễ hẹn, sót việc|Flexible but prone to delays and missed tasks|灵活但易拖延、遗漏|유연하지만 늦거나 빠뜨리기 쉽다|Souple mais sujet aux retards et oublis|柔軟だが遅れや抜けが出やすい
C2~Mỗi tối ghi ba việc của ngày mai, làm việc khó nhất trước|Each evening list three tasks for tomorrow; do the hardest first|每晚写下明天三件事，先做最难的|매일 저녁 내일 할 일 세 가지를 적고 어려운 것부터 하기|Chaque soir, noter trois tâches et commencer par la plus dure|毎晩、明日の三つの仕事を書き、難しいものから始める
C3~Kể một dự án nhiều đầu việc bạn đã giữ đúng hạn như thế nào|How did you keep a complex project on schedule?|您如何让多任务项目按时完成？|할 일이 많은 프로젝트를 어떻게 기한에 맞췄나요?|Comment avez-vous tenu les délais d’un projet complexe ?|作業の多い案件をどう期限内に収めましたか
S1~Giữ được bình tĩnh, ít bị cảm xúc kéo đi|Stays calm, seldom carried away by emotion|冷静，少受情绪左右|차분하고 감정에 잘 휩쓸리지 않는다|Calme, peu emporté par l’émotion|落ち着いていて感情に流されにくい
S0~Nhạy cảm với áp lực; cần nhịp nghỉ đều|Sensitive to pressure; needs regular rest|对压力敏感，需规律休息|압박에 민감하며 규칙적인 휴식이 필요하다|Sensible à la pression ; besoin de repos régulier|圧力に敏感。規則的な休息が必要
S2~Ngủ đủ, đi bộ 30 phút mỗi ngày, ghi lại điều làm mình lo|Sleep enough, walk # minutes a day, write down worries|睡足、每天步行#分钟、写下担忧|충분히 자고 하루 #분 걷고 걱정을 적기|Dormir assez, marcher # minutes par jour, noter ses soucis|十分眠り、毎日#分歩き、心配事を書き出す
S3~Kể một giai đoạn áp lực nhất và cách bạn vượt qua|Describe your most stressful period and how you coped|请讲压力最大的时期及您如何度过|가장 힘들었던 시기와 극복 방법을 말해 주세요|Décrivez votre période la plus stressante et comment vous l’avez traversée|最も重圧のあった時期と乗り越え方を教えてください
O1~Nhiều ý tưởng, thích cái mới|Full of ideas, enjoys new things|点子多，喜欢新事物|아이디어가 많고 새로운 것을 좋아한다|Plein d’idées, aime la nouveauté|発想が豊かで新しいものを好む
O0~Thực tế, hợp việc rõ ràng; có thể bỏ lỡ cách làm mới|Practical, suits clear tasks; may miss new ways|务实，适合明确的工作；可能错过新方法|현실적이고 분명한 일에 맞으나 새 방법을 놓칠 수 있다|Pratique, aime les tâches claires ; peut rater du nouveau|現実的で明確な仕事向き。新しい方法を逃すことも
O2~Mỗi tháng đọc một cuốn ngoài ngành và thử một cách làm mới|Each month read one book outside your field and try one new method|每月读一本行外书并尝试一种新做法|매달 다른 분야 책 한 권을 읽고 새 방법 하나 시도하기|Chaque mois, lire un livre hors métier et essayer une méthode|毎月、専門外の本を一冊読み、新しい方法を一つ試す
O3~Kể một cải tiến do bạn đề xuất và kết quả đo được|Tell me about an improvement you proposed and its measured result|请讲您提出的一项改进及可衡量的结果|직접 제안한 개선과 측정된 결과를 말해 주세요|Citez une amélioration que vous avez proposée et son résultat mesuré|あなたが提案した改善と、測定できた結果を教えてください
Q1~Hiểu mình, hiểu người, gỡ được chuyện khó|Understands self and others, can untangle conflict|知己知人，善于化解难题|자신과 남을 이해하고 갈등을 푼다|Se comprend et comprend les autres, dénoue les conflits|自分と人を理解し、難しい話を解ける
Q0~Dễ bỏ qua tín hiệu cảm xúc của mình hoặc người khác|May miss emotional signals, own or others’|易忽略自己或他人的情绪信号|자신이나 남의 감정 신호를 놓치기 쉽다|Peut ignorer les signaux émotionnels|自分や人の感情の合図を見落としやすい
Q2~Khi nóng, chờ 10 phút rồi mới trả lời tin nhắn|When upset, wait # minutes before replying|生气时等#分钟再回复消息|화가 나면 #분 기다렸다가 답장하기|En colère, attendre # minutes avant de répondre|腹が立ったら#分待ってから返信する
Q3~Kể một lần bạn hiểu sai cảm xúc của ai đó và đã sửa ra sao|Describe a time you misread someone’s feelings and how you fixed it|请讲一次误解他人感受及如何补救|누군가의 감정을 잘못 이해했던 일과 바로잡은 방법은?|Racontez une fois où vous avez mal compris quelqu’un et rectifié|誰かの気持ちを読み違えた時、どう直しましたか
D1~Suy xét kỹ, chịu kiểm chứng|Thinks things through and checks facts|思考周密，愿意求证|깊이 생각하고 검증한다|Réfléchit et vérifie|よく考え、確かめる
D0~Hay quyết theo cảm giác đầu tiên|Often decides on first impression|常凭第一感觉决定|첫 느낌으로 결정하는 일이 많다|Décide souvent à la première impression|最初の感覚で決めがち
D2~Trước quyết định lớn, viết ra điều gì sẽ chứng minh mình sai|Before a big decision, write what would prove you wrong|做大决定前写下什么能证明自己错了|큰 결정 전에 내가 틀렸음을 보여 줄 것을 적기|Avant une grande décision, noter ce qui prouverait le contraire|大きな決断の前に、何があれば自分が誤りと分かるかを書く
D3~Kể một quyết định sai và điều bạn đã đổi sau đó|Describe a wrong decision and what you changed afterwards|请讲一个错误决定及之后的改变|잘못된 결정과 그 뒤 바꾼 점을 말해 주세요|Racontez une mauvaise décision et ce que vous avez changé|誤った決断と、その後変えたことを教えてください
G1~Nghe kỹ, nói rõ|Listens well, speaks clearly|善听，表达清楚|잘 듣고 분명히 말한다|Écoute bien, parle clairement|よく聞き、明確に話す
G0~Dễ ngắt lời hoặc nói vòng|May interrupt or ramble|易打断或绕弯|말을 끊거나 돌려 말하기 쉽다|Interrompt ou s’égare parfois|話をさえぎるか回りくどくなりやすい
G2~Nhắc lại ý người kia bằng một câu trước khi đáp|Repeat the other person’s point in one sentence before answering|回答前用一句话复述对方的意思|대답하기 전에 상대의 말을 한 문장으로 되짚기|Reformuler en une phrase avant de répondre|答える前に相手の要点を一文で言い直す
G3~Giải thích một việc phức tạp bạn làm cho người ngoài ngành hiểu|Explain something complex from your work to an outsider|请向外行解释您工作中的一件复杂事|하시는 복잡한 일을 비전문가에게 설명해 보세요|Expliquez à un profane une tâche complexe de votre métier|仕事の複雑なことを専門外の人に説明してください
H1~Nói được làm được|Does what they say|说到做到|말한 대로 한다|Fait ce qu’il dit|言ったことを実行する
H0~Cần người nhắc hoặc hay trễ hẹn|Needs reminders or is often late|需要提醒或常迟到|독촉이 필요하거나 자주 늦는다|A besoin de rappels ou est souvent en retard|催促が必要、または遅れがち
H2~Chỉ hứa việc đã có giờ trong lịch; trễ thì báo trước|Promise only what has a slot in your calendar; warn early if late|只承诺已排入日程的事，延误提前告知|일정에 넣은 일만 약속하고 늦으면 미리 알리기|Ne promettre que ce qui est planifié ; prévenir en cas de retard|予定に入れたことだけ約束し、遅れる時は先に知らせる
H3~Kể một lần bạn có nguy cơ trễ hẹn và đã xử lý thế nào|Describe a time you risked missing a deadline and what you did|请讲一次可能逾期时您如何处理|기한을 넘길 뻔했을 때 어떻게 했나요?|Racontez une fois où vous risquiez un retard et votre réaction|期限に遅れそうになった時、どう対応しましたか
B1~Giữ tử tế khi căng thẳng, dám nhận lỗi|Stays decent under stress, admits mistakes|紧张时仍友善，敢于认错|긴장해도 예의를 지키고 잘못을 인정한다|Reste correct sous tension, admet ses torts|緊張しても礼を保ち、誤りを認める
B0~Khi căng dễ gắt hoặc đổ lỗi|May snap or blame others under stress|紧张时易急躁或推责|긴장하면 날카로워지거나 탓하기 쉽다|Sous tension, s’irrite ou accuse|緊張すると苛立つか人のせいにしがち
B2~Sau mỗi lần căng thẳng, tự hỏi: phần lỗi của mình là gì|After each tense moment, ask: what was my part in it?|每次紧张后自问：我的责任是什么|긴장된 일 뒤에 내 책임은 무엇인지 묻기|Après chaque tension, se demander : quelle est ma part ?|緊張の後、自分の非は何かを問う
B3~Kể một lần bạn bị chỉ trích không đúng và đã phản ứng ra sao|Describe a time you were unfairly criticised and how you reacted|请讲一次受到不公批评时的反应|부당한 비판을 받았을 때 어떻게 반응했나요?|Racontez une critique injuste et votre réaction|不当に批判された時、どう反応しましたか
L1~Dẫn được người khác tới kết quả|Can lead others to results|能带领他人取得成果|사람들을 결과로 이끈다|Sait mener les autres au résultat|人を成果へ導ける
L0~Chưa có nhiều dịp dẫn dắt|Few chances to lead so far|带领经验尚少|이끌어 본 경험이 적다|Peu d’occasions de diriger|人を率いた経験が少ない
L2~Nhận dẫn một việc nhỏ 3–5 người trong 4 tuần, xin góp ý khi xong|Lead a small task with #–# people for # weeks and ask for feedback|带#–#人做一件小事#周，结束后征求反馈|#–#명과 작은 일을 #주 이끌고 피드백 받기|Mener une petite tâche à #–# personnes pendant # semaines, puis demander un avis|#～#人の小さな仕事を#週間率い、終わったら意見をもらう
L3~Kể một mục tiêu bạn đã dẫn cả nhóm đạt được, vai trò của riêng bạn là gì|Describe a goal your team reached under your lead. What was your own part?|请讲您带队达成的一个目标，您个人的作用是什么|팀을 이끌어 이룬 목표와 본인의 역할을 말해 주세요|Citez un objectif atteint par votre équipe. Quel était votre rôle ?|チームを率いて達成した目標と、あなた自身の役割は
M1~Việc chạy có kế hoạch, có số đo|Runs work with plans and measures|工作有计划、有数据|계획과 수치로 일을 운영한다|Travail planifié et mesuré|計画と数字で仕事を回す
M0~Việc còn phụ thuộc vào trí nhớ, làm theo sự vụ|Work still relies on memory and firefighting|仍靠记忆、疲于应付|기억과 임기응변에 의존한다|Travail encore fondé sur la mémoire et l’urgence|記憶頼みで場当たり的
M2~Viết quy trình một trang cho việc lặp lại nhiều nhất|Write a one-page procedure for your most repeated task|为最常重复的工作写一页流程|가장 자주 반복하는 일의 한 쪽짜리 절차 쓰기|Écrire une procédure d’une page pour la tâche la plus répétée|最も繰り返す仕事の手順を一枚にまとめる
M3~Bạn theo dõi công việc của nhóm bằng những con số nào|Which numbers do you use to track your team?|您用哪些数据跟踪团队工作|팀의 일을 어떤 숫자로 관리하나요?|Quels chiffres suivez-vous pour votre équipe ?|チームの仕事をどんな数字で管理していますか
F1~Hiểu tiền vào, tiền ra và rủi ro|Understands cash in, cash out and risk|懂收支与风险|들어오고 나가는 돈과 위험을 안다|Comprend entrées, sorties et risques|お金の出入りとリスクを理解している
F0~Chưa nắm chắc dòng tiền|Cash flow not yet under control|尚未掌握现金流|현금흐름을 확실히 파악하지 못함|Trésorerie mal maîtrisée|資金の流れを把握しきれていない
F2~Ghi thu chi đủ 90 ngày, lập quỹ dự phòng trước khi đầu tư|Record income and spending for # days; build a reserve before investing|完整记账#天，先建备用金再投资|#일 동안 수입과 지출을 적고 투자 전에 비상금 만들기|Noter recettes et dépenses # jours ; constituer une réserve avant d’investir|#日間収支を記録し、投資の前に予備資金を作る
F3~Một việc bạn phụ trách có ngân sách bao nhiêu và kết thúc lệch bao nhiêu|What budget did you manage, and how far off did it end?|您负责的项目预算是多少，最终偏差多少|맡았던 예산은 얼마였고 최종 차이는 얼마였나요?|Quel budget avez-vous géré et quel fut l’écart final ?|担当した予算額と、最終的な差はどのくらいでしたか
K1~Hiểu khách, bán được, giữ được khách|Knows customers, sells and keeps them|懂客户、能成交、能留客|고객을 알고 팔고 지킨다|Connaît, convainc et garde ses clients|顧客を知り、売り、つなぎ留める
K0~Chưa va chạm nhiều với khách và thương lượng|Little contact with customers or negotiation|与客户和谈判接触不多|고객과 협상 경험이 적다|Peu d’expérience des clients et de la négociation|顧客対応や交渉の経験が少ない
K2~Nói chuyện với 10 khách trước khi sửa sản phẩm hay bỏ thêm vốn|Talk to # customers before changing the product or adding money|改产品或加资金前先与#位客户交谈|제품을 바꾸거나 돈을 더 쓰기 전에 고객 #명과 대화하기|Parler à # clients avant de modifier l’offre ou d’investir|製品変更や追加投資の前に#人の顧客と話す
K3~Kể một khách khó bạn đã thuyết phục được, bằng cách nào|Tell me how you won over a difficult customer|请讲您如何说服一位难缠的客户|까다로운 고객을 어떻게 설득했나요?|Comment avez-vous convaincu un client difficile ?|難しい顧客をどう説得しましたか
R1~Theo việc tới cùng, học từ thất bại|Follows through and learns from failure|坚持到底，从失败中学习|끝까지 해내고 실패에서 배운다|Persévère et apprend de ses échecs|最後までやり抜き、失敗から学ぶ
R0~Dễ đổi hướng giữa chừng hoặc quá sức|May change course midway or overwork|易中途改变或过度劳累|중간에 방향을 바꾸거나 무리하기 쉽다|Change de cap en route ou se surmène|途中で方向を変えるか無理をしがち
R2~Chọn một mục tiêu 12 tuần, mỗi tuần ghi tiến độ một lần|Pick one #-week goal and log progress weekly|选一个#周目标，每周记录一次进度|#주 목표 하나를 정하고 매주 진행 상황 적기|Choisir un objectif de # semaines et noter les progrès chaque semaine|#週間の目標を一つ選び、毎週進み具合を記録する
R3~Kể việc khó nhất bạn theo đuổi hơn một năm, điều gì giữ bạn lại|What is the hardest thing you pursued for over a year, and what kept you going?|您坚持一年以上最难的事是什么，是什么支撑您|일 년 넘게 이어온 가장 어려운 일과 버티게 한 것은?|Le but le plus dur poursuivi plus d’un an, et ce qui vous a fait tenir ?|一年以上続けた最も難しいことと、続けられた理由は
v0~Lãnh đạo, điều hành|Executive leadership|领导与经营|경영, 지휘|Direction générale|経営・統率
v1~Quản lý vận hành, hành chính, nhân sự|Operations, administration, HR|运营、行政、人事管理|운영, 총무, 인사 관리|Opérations, administration, RH|運営・総務・人事
v2~Bán hàng, phát triển kinh doanh|Sales and business development|销售与业务拓展|영업, 사업 개발|Vente et développement|営業・事業開発
v3~Tài chính, kế toán, kiểm soát|Finance, accounting, control|财务、会计、内控|재무, 회계, 통제|Finance, comptabilité, contrôle|財務・会計・統制
v4~Tự kinh doanh, khởi nghiệp|Own business, start-up|自主创业|창업, 자영업|Création d’entreprise|起業・自営
v5~Chuyên gia, nghiên cứu, sáng tạo|Expert, research, creative work|专家、研究、创意|전문가, 연구, 창작|Expertise, recherche, création|専門家・研究・創作
h0~Dẫn dắt|Leading|引领|이끌기|Diriger|統率
h1~Kết nối|Connecting|联结|연결|Relier|つながり
h2~Nền nếp|Discipline|条理|질서|Ordre|規律
h3~Sáng tạo|Creating|创造|창의|Créer|創造
h4~Đồng cảm|Empathy|共情|공감|Empathie|共感
h5~Bền bỉ|Persistence|坚韧|끈기|Ténacité|粘り強さ
n1~Độc lập, thích tự mở đường. Nên học cách nhờ giúp đỡ.|Independent, likes to open the way. Learn to ask for help.|独立，喜欢自己开路。应学会求助。|독립적이며 스스로 길을 연다. 도움을 청하는 법을 배울 것.|Indépendant, aime ouvrir la voie. Apprendre à demander de l’aide.|独立心があり自ら道を開く。助けを求めることを学ぶと良い。
n2~Tinh tế, hợp tác, giỏi hỗ trợ. Nên nói rõ nhu cầu của mình.|Tactful and cooperative, a good supporter. State your own needs.|细腻、合作，善于支持他人。应说出自己的需要。|섬세하고 협력적이며 돕기를 잘한다. 자신의 필요를 말할 것.|Délicat, coopératif, bon soutien. Dire ses propres besoins.|繊細で協力的、支えるのが得意。自分の要望も伝えて。
n3~Nhanh trí, vui, giỏi diễn đạt. Nên làm xong rồi mới mở việc mới.|Quick, cheerful, expressive. Finish before starting something new.|机敏开朗，善于表达。做完再开新事。|재치 있고 밝으며 표현을 잘한다. 끝내고 나서 새 일을 시작할 것.|Vif, gai, expressif. Finir avant de recommencer.|機転が利き明るく表現上手。終えてから次へ。
n4~Thực tế, có phương pháp, đáng tin. Nên chừa chỗ cho thay đổi.|Practical, methodical, dependable. Leave room for change.|务实、有方法、可靠。应为变化留余地。|현실적이고 체계적이며 믿음직하다. 변화의 여지를 둘 것.|Pratique, méthodique, fiable. Laisser place au changement.|現実的で計画的、頼れる。変化の余地を残して。
n5~Yêu tự do, thích trải nghiệm. Nên giữ một vài nền nếp cố định.|Loves freedom and experience. Keep a few fixed routines.|热爱自由与体验。宜保留几项固定习惯。|자유와 경험을 사랑한다. 몇 가지 규칙은 지킬 것.|Aime la liberté et l’expérience. Garder quelques habitudes fixes.|自由と体験を愛する。いくつかの習慣は固定して。
n6~Có trách nhiệm, chăm lo, có mắt thẩm mỹ. Nên bớt lo thay người khác.|Responsible, caring, with taste. Worry less on behalf of others.|负责、关怀、有审美。少替别人操心。|책임감 있고 돌보며 미적 감각이 있다. 남 걱정을 줄일 것.|Responsable, attentionné, sens esthétique. S’inquiéter moins pour autrui.|責任感があり世話好きで美的感覚も。人の心配をしすぎないで。
n7~Thích tự trải nghiệm để hiểu sâu. Nên nghe lời khuyên sớm hơn.|Learns deeply through own experience. Listen to advice sooner.|喜欢亲身经历以求深知。宜早些听取建议。|직접 겪으며 깊이 배운다. 조언을 더 일찍 들을 것.|Apprend en profondeur par l’expérience. Écouter les conseils plus tôt.|自ら体験して深く学ぶ。助言を早めに聞いて。
n8~Mạnh mẽ, tự lập, chú ý kết quả. Nên bày tỏ tình cảm nhiều hơn.|Strong, self-reliant, result-minded. Show more affection.|坚强自立，重结果。宜多表达情感。|강하고 자립적이며 결과를 중시한다. 감정을 더 표현할 것.|Fort, autonome, tourné vers le résultat. Montrer plus d’affection.|強く自立し結果を重んじる。気持ちをもっと表して。
n9~Có lý tưởng, có trách nhiệm với việc chung. Nên thực tế về tiền bạc.|Idealistic, cares for the common good. Be realistic about money.|有理想，关心公共事务。在金钱上宜务实。|이상이 있고 공익을 생각한다. 돈에는 현실적일 것.|Idéaliste, soucieux du bien commun. Être réaliste sur l’argent.|理想があり公のことを思う。お金には現実的に。
n10~Tự tin, dễ thích nghi, được quý mến. Nên đào sâu một thế mạnh.|Confident, adaptable, well liked. Deepen one strength.|自信、适应力强、受喜爱。宜深耕一项专长。|자신 있고 적응을 잘하며 사랑받는다. 한 가지 강점을 깊게 할 것.|Sûr de lui, souple, apprécié. Approfondir un point fort.|自信があり順応的で好かれる。一つの強みを深めて。
n11~Nhạy, giàu trực giác, sống vì giá trị. Nên đặt việc nhỏ xuống đất.|Sensitive, intuitive, value-driven. Ground ideas in small steps.|敏锐、直觉强、重价值。宜落实到小事。|예민하고 직관적이며 가치를 따른다. 작은 일로 옮길 것.|Sensible, intuitif, guidé par ses valeurs. Concrétiser à petits pas.|鋭敏で直感的、価値観を重んじる。小さな行動に落として。
n22~Nghĩ lớn và làm được việc lớn nếu có tổ chức. Nên tránh ôm hết.|Thinks big and can build big with organisation. Avoid doing it all.|志向大，有组织即可成大事。勿包揽一切。|크게 생각하고 조직이 있으면 크게 이룬다. 혼자 떠안지 말 것.|Voit grand et bâtit grand avec de l’organisation. Ne pas tout porter.|大きく考え、組織があれば大きく成せる。抱え込まないで。
y1~Khởi đầu: gieo việc mới, tự quyết nhiều hơn|Beginning: start new things, decide for yourself|开端：播下新事，多自主|시작: 새 일을 심고 스스로 정하기|Début : semer du neuf, décider par soi-même|始まり：新しいことを始め、自分で決める
y2~Hợp tác: chậm lại, vun quan hệ|Cooperation: slow down, tend relationships|合作：放慢，经营关系|협력: 속도를 늦추고 관계 가꾸기|Coopération : ralentir, soigner les liens|協力：ゆっくり関係を育てる
y3~Thể hiện: học, viết, nói, gặp người|Expression: learn, write, speak, meet people|表达：学习、写作、发言、会友|표현: 배우고 쓰고 말하고 만나기|Expression : apprendre, écrire, parler, rencontrer|表現：学び、書き、話し、会う
y4~Xây nền: làm đều, giữ sức khỏe|Foundation: steady work, mind your health|筑基：稳步做事，保重健康|기초: 꾸준히 일하고 건강 지키기|Fondations : régularité et santé|土台：着実に、健康を大切に
y5~Thay đổi: thử cái mới, đừng vội cam kết|Change: try new things, do not rush to commit|变化：尝试新事，勿急于承诺|변화: 새로운 시도, 성급한 약속은 금물|Changement : essayer sans s’engager trop vite|変化：試す、急いで約束しない
y6~Gia đình: trách nhiệm, chăm sóc|Family: responsibility and care|家庭：责任与照顾|가족: 책임과 돌봄|Famille : responsabilité et soin|家庭：責任と世話
y7~Nhìn lại: học sâu, nghỉ ngơi|Reflection: study deeply, rest|回顾：深入学习、休息|돌아봄: 깊이 배우고 쉬기|Bilan : étudier, se reposer|振り返り：深く学び休む
y8~Kết quả: tiền bạc, vị trí, đàm phán|Results: money, position, negotiation|成果：钱财、地位、谈判|결과: 돈, 지위, 협상|Résultats : argent, position, négociation|成果：お金、地位、交渉
y9~Khép lại: dọn việc cũ, cho đi|Closing: clear old matters, give|收尾：清理旧事，付出|마무리: 옛일을 정리하고 베풀기|Clôture : régler l’ancien, donner|締めくくり：古いことを片づけ、与える
z0~Bạch Dương|Aries|白羊座|양자리|Bélier|牡羊座
z1~Kim Ngưu|Taurus|金牛座|황소자리|Taureau|牡牛座
z2~Song Tử|Gemini|双子座|쌍둥이자리|Gémeaux|双子座
z3~Cự Giải|Cancer|巨蟹座|게자리|Cancer|蟹座
z4~Sư Tử|Leo|狮子座|사자자리|Lion|獅子座
z5~Xử Nữ|Virgo|处女座|처녀자리|Vierge|乙女座
z6~Thiên Bình|Libra|天秤座|천칭자리|Balance|天秤座
z7~Bọ Cạp|Scorpio|天蝎座|전갈자리|Scorpion|蠍座
z8~Nhân Mã|Sagittarius|射手座|사수자리|Sagittaire|射手座
z9~Ma Kết|Capricorn|摩羯座|염소자리|Capricorne|山羊座
z10~Bảo Bình|Aquarius|水瓶座|물병자리|Verseau|水瓶座
z11~Song Ngư|Pisces|双鱼座|물고기자리|Poissons|魚座
zz0~Nhanh, thẳng, thích đi đầu; dễ nóng vội|Fast, direct, likes to go first; may rush|快、直接、爱争先；易急躁|빠르고 솔직하며 앞장선다. 성급할 수 있다|Rapide, direct, aime être premier ; parfois pressé|素早く率直で先頭に立つ。せっかちなことも
zz1~Kiên nhẫn, chắc chắn, quý sự ổn định; ngại đổi|Patient, solid, values stability; slow to change|耐心踏实，重稳定；不喜改变|참을성 있고 든든하며 안정을 중시한다. 변화를 꺼린다|Patient, solide, aime la stabilité ; change peu|忍耐強く堅実で安定を好む。変化は苦手
zz2~Lanh lợi, ham biết, giỏi nói; dễ phân tán|Quick-witted, curious, talkative; easily scattered|机灵好学，善言；易分心|영리하고 호기심 많고 말을 잘한다. 산만해지기 쉽다|Vif, curieux, bavard ; se disperse|機敏で好奇心旺盛、話し上手。気が散りやすい
zz3~Giàu tình cảm, bảo vệ người thân; dễ tủi|Caring, protective of family; easily hurt|重感情，护家人；易受伤|정이 많고 가족을 지킨다. 상처받기 쉽다|Affectueux, protecteur ; vite blessé|情が深く家族を守る。傷つきやすい
zz4~Tự tin, hào phóng, thích được ghi nhận|Confident, generous, likes recognition|自信慷慨，喜欢被认可|자신 있고 너그러우며 인정받기를 좋아한다|Confiant, généreux, aime être reconnu|自信があり気前が良く、認められたい
zz5~Tỉ mỉ, biết phân tích, thích có ích; dễ cầu toàn|Careful, analytical, helpful; may be a perfectionist|细致善分析，乐于助人；易苛求完美|꼼꼼하고 분석적이며 도움이 되려 한다. 완벽주의 경향|Minutieux, analytique, serviable ; perfectionniste|細やかで分析的、役立ちたい。完璧主義の面も
zz6~Khéo léo, công bằng, thích hài hòa; hay do dự|Diplomatic, fair, likes harmony; may hesitate|圆融公正，爱和谐；易犹豫|원만하고 공정하며 조화를 좋아한다. 망설이기 쉽다|Diplomate, juste, aime l’harmonie ; hésite|如才なく公平で調和を好む。迷いがち
zz7~Sâu sắc, tập trung, trung thành; hay giữ kín|Deep, focused, loyal; keeps things inside|深刻专注，忠诚；爱藏心事|깊고 집중하며 충성스럽다. 속을 잘 드러내지 않는다|Profond, concentré, loyal ; secret|深く集中し忠実。秘めがち
zz8~Lạc quan, thích đi xa và học rộng; hay hứa nhiều|Optimistic, loves travel and learning; may overpromise|乐观，爱远行与博学；易许诺过多|낙천적이고 여행과 배움을 좋아한다. 약속이 많을 수 있다|Optimiste, aime voyager et apprendre ; promet trop|楽観的で旅と学びを好む。約束しすぎることも
zz9~Có mục tiêu, bền, biết chờ; dễ khô khan|Goal-driven, enduring, patient; may seem dry|有目标、能坚持、能等待；易显严肃|목표가 있고 끈기 있게 기다린다. 딱딱해 보일 수 있다|Déterminé, endurant, patient ; paraît sec|目標があり粘り強く待てる。堅く見えることも
zz10~Độc đáo, nghĩ trước thời, trọng tự do; đôi khi xa cách|Original, forward-thinking, free; sometimes distant|独特前瞻，重自由；有时疏离|독창적이고 앞서 생각하며 자유를 중시한다. 때로 거리감|Original, en avance, libre ; parfois distant|独創的で先を読み自由を重んじる。時に距離を置く
zz11~Nhạy cảm, giàu tưởng tượng, thương người; dễ mơ hồ|Sensitive, imaginative, kind; may be vague|敏感富想象，善良；易模糊|예민하고 상상력이 풍부하며 다정하다. 모호해지기 쉽다|Sensible, imaginatif, bon ; parfois flou|繊細で想像力豊か、優しい。曖昧になりがち
f0~Mặt hành Kim: vuông, trắng, nét rõ. Tục nói quyết đoán, trọng nguyên tắc.|Metal face: square, fair, clear features. Said to be decisive and principled.|金形脸：方、白、轮廓分明。俗说果断重原则。|금형 얼굴: 각지고 희며 윤곽이 뚜렷함. 속설로 결단력과 원칙.|Visage Métal : carré, clair, traits nets. On le dit décidé et droit.|金形の顔：四角く白く輪郭がはっきり。俗に決断力と原則。
f1~Mặt hành Mộc: dài, cao. Tục nói nhân hậu, thích học.|Wood face: long and tall. Said to be kind and fond of learning.|木形脸：长而高。俗说仁厚好学。|목형 얼굴: 길고 높음. 속설로 어질고 배우기를 좋아함.|Visage Bois : long, haut. On le dit bon et studieux.|木形の顔：長く高い。俗に情け深く学問好き。
f2~Mặt hành Thủy: tròn, đầy. Tục nói khéo léo, mềm mỏng.|Water face: round and full. Said to be tactful and flexible.|水形脸：圆而丰满。俗说圆融灵活。|수형 얼굴: 둥글고 넉넉함. 속설로 유연하고 원만함.|Visage Eau : rond, plein. On le dit habile et souple.|水形の顔：丸くふくよか。俗に如才なく柔軟。
f3~Mặt hành Hỏa: trên nhọn dưới rộng, sắc hồng. Tục nói nhiệt tình, nóng tính.|Fire face: narrow top, wide base, ruddy. Said to be ardent and hot-tempered.|火形脸：上尖下宽、面红。俗说热情急性。|화형 얼굴: 위가 좁고 아래가 넓으며 붉음. 속설로 열정적이고 급함.|Visage Feu : haut étroit, bas large, teint rosé. On le dit ardent et vif.|火形の顔：上が細く下が広く赤み。俗に情熱的で短気。
f4~Mặt hành Thổ: dày, rộng, chắc. Tục nói điềm đạm, đáng tin.|Earth face: thick, broad, solid. Said to be steady and dependable.|土形脸：厚、宽、实。俗说稳重可靠。|토형 얼굴: 두텁고 넓고 단단함. 속설로 침착하고 믿음직함.|Visage Terre : épais, large, solide. On le dit posé et fiable.|土形の顔：厚く広くどっしり。俗に落ち着き頼れる。
u_ten~Nghiên cứu con người|Understanding people|人物研究|사람 연구|Étude de la personne|人物研究
u_ngan~Đánh giá con người|Know a person|人物评估|사람 평가|Évaluer une personne|人物評価
u_mota~5 trụ, trắc nghiệm, báo cáo, tư vấn|# pillars, tests, report, advice|#大支柱、测评、报告、建议|#가지 기둥, 검사, 보고서, 조언|# piliers, tests, rapport, conseils|#つの柱、テスト、報告、助言
p1~Mệnh lý phương Đông|Eastern destiny studies|东方命理|동양 명리|Destinée orientale|東洋の命理
p1m~Tử vi, bát tự, ngũ hành, vận trình|Tử vi, four pillars, elements, life course|紫微、八字、五行、运程|자미두수, 사주, 오행, 운의 흐름|Tử vi, piliers, éléments, parcours|紫微斗数・四柱・五行・運の流れ
p2~Chiêm tinh và thần số học|Astrology and numerology|占星与数字命理|점성술과 수비학|Astrologie et numérologie|占星術と数秘術
p2m~Xu hướng, động lực, chu kỳ|Tendencies, motivation, cycles|倾向、动力、周期|성향, 동기, 주기|Tendances, motivation, cycles|傾向・動機・周期
p3~Tâm lý học|Psychology|心理学|심리학|Psychologie|心理学
p3m~Tính cách, EQ, tư duy|Personality, EQ, thinking|性格、情商、思维|성격, 감성지능, 사고|Personnalité, émotions, réflexion|性格・感情知性・思考
p4~Nhân tướng và hành vi|Appearance and behaviour|相貌与行为|인상과 행동|Apparence et comportement|人相と行動
p4m~Thần thái, giao tiếp, hành động|Presence, communication, action|神态、沟通、行动|인상, 소통, 행동|Présence, communication, action|印象・対話・行動
p5~Năng lực thực tế|Real-world ability|实际能力|실제 능력|Compétences réelles|実際の能力
p5m~Lãnh đạo, quản trị, tài chính, kinh doanh|Leadership, management, finance, business|领导、管理、财务、经营|리더십, 관리, 재무, 사업|Leadership, gestion, finances, commerce|統率・管理・財務・ビジネス
g0~Tham khảo văn hóa, không tính điểm|Cultural reference, not scored|文化参考，不计分|문화 참고, 점수 없음|Référence culturelle, non notée|文化的参考、採点なし
g1~Có cơ sở nghiên cứu, tính điểm|Research-based, scored|有研究依据，计分|연구 근거 있음, 점수 반영|Fondé sur la recherche, noté|研究に基づき採点
g2~Hành vi tính điểm, nét mặt thì không|Behaviour is scored, faces are not|行为计分，面相不计|행동은 점수 반영, 얼굴은 제외|Comportement noté, visage non|行動は採点、顔は対象外
g3~Bằng chứng công việc, tính điểm|Work evidence, scored|工作证据，计分|업무 근거, 점수 반영|Preuves de travail, noté|仕事の証拠で採点
u_xem~Tính sẵn từ ngày sinh|Worked out from the birth date|由出生日期算出|생년월일로 계산됨|Calculé d’après la naissance|生年月日から算出
u_lam~Làm bài|Start|开始作答|시작하기|Commencer|始める
u_tiep~Làm tiếp|Continue|继续作答|이어서 하기|Continuer|続ける
u_lai~Làm lại|Redo|重新作答|다시 하기|Refaire|やり直す
u_xong~Đã xong|Done|已完成|완료|Terminé|完了
u_kq~Kết quả|Results|结果|결과|Résultats|結果
u_bao~Báo cáo tổng hợp|Full report|综合报告|종합 보고서|Rapport complet|総合レポート
u_baom~Ghép 5 trụ, tìm điểm mạnh, việc hợp, việc cần rèn|Combines the # pillars: strengths, suitable roles, what to train|综合#大支柱：强项、适合方向、需锻炼之处|#가지 기둥을 합쳐 강점, 맞는 역할, 보완점 찾기|Réunit les # piliers : atouts, rôles adaptés, points à travailler|#つの柱を合わせ、強み・向く役割・鍛える点を示す
u_tu~Tự chấm|Self-rating|自评|스스로 평가|Auto-évaluation|自己評価
u_ng~Người khác chấm|Rated by someone else|他人评分|다른 사람 평가|Évalué par un tiers|他者評価
u_tum~Người được đánh giá tự trả lời|The person answers about themselves|由本人作答|본인이 직접 답합니다|La personne répond elle-même|本人が回答します
u_ngm~Người quen biết rõ, như cấp trên, đồng nghiệp, người nhà|Someone who knows them well: manager, colleague, family|熟悉此人的上级、同事或家人|잘 아는 사람: 상사, 동료, 가족|Quelqu’un qui la connaît bien : chef, collègue, proche|よく知る人：上司・同僚・家族
s1~Rất sai|Very inaccurate|非常不符|전혀 아니다|Très inexact|全く当てはまらない
s2~Hơi sai|Somewhat inaccurate|不太符合|아닌 편이다|Plutôt inexact|あまり当てはまらない
s3~Ở giữa|In between|介于中间|보통이다|Entre les deux|どちらでもない
s4~Hơi đúng|Somewhat accurate|比较符合|그런 편이다|Plutôt exact|やや当てはまる
s5~Rất đúng|Very accurate|非常符合|매우 그렇다|Très exact|非常に当てはまる
b1~Hầu như không|Almost never|几乎从不|거의 없음|Presque jamais|ほとんどない
b2~Ít khi|Rarely|很少|드물게|Rarement|まれに
b3~Thỉnh thoảng|Sometimes|有时|가끔|Parfois|時々
b4~Thường xuyên|Often|经常|자주|Souvent|よくある
b5~Gần như luôn luôn|Almost always|几乎总是|거의 항상|Presque toujours|ほぼいつも
e1~Chưa từng làm|Never done it|从未做过|해 본 적 없음|Jamais fait|やったことがない
e2~Làm được khi có người kèm|Can do it with guidance|有人指导可以做|도움을 받으면 가능|Possible avec un guide|指導があればできる
e3~Tự làm được|Can do it alone|能独立完成|혼자 할 수 있음|Le fait seul(e)|一人でできる
e4~Làm tốt, có kết quả đo được|Does it well, with measured results|做得好，有可衡量成果|잘하며 측정된 결과가 있음|Le fait bien, résultats mesurés|うまくでき、測れる成果がある
e5~Dạy được người khác làm|Can teach others|能教别人做|남을 가르칠 수 있음|Peut l’enseigner|人に教えられる
u_hoi3~Câu này đúng với bạn tới mức nào?|How accurate is this for you?|这句话有多符合您？|이 문장이 얼마나 맞습니까?|Cette phrase vous correspond-elle ?|どのくらい当てはまりますか？
u_hoi4~Việc này xảy ra thường xuyên thế nào?|How often does this happen?|这种情况多久发生一次？|얼마나 자주 그렇습니까?|À quelle fréquence ?|どのくらいの頻度ですか？
u_hoi5~Việc này đang ở mức nào?|What level is this at?|目前处于什么水平？|지금 어느 수준입니까?|Quel est le niveau actuel ?|今どの段階ですか？
u_hoic~Câu đố ngắn|Short puzzle|小谜题|짧은 문제|Petite énigme|短い問題
u_that~Trả lời theo thực tế, không theo điều mình mong muốn. Không có câu trả lời tốt hay xấu.|Answer as things are, not as you wish. There are no good or bad answers.|按实际作答，而非希望的样子。答案无好坏。|바라는 모습이 아니라 사실대로 답하세요. 좋고 나쁜 답은 없습니다.|Répondez selon la réalité, pas selon vos souhaits. Il n’y a pas de bonne réponse.|理想ではなく実際のとおりに。良い答え・悪い答えはありません。
u_bc~Chọn mức "có kết quả đo được" chỉ khi kể ra được một việc thật và một con số.|Choose “measured results” only if you can name a real case and a number.|只有能举出真实事例和数字时才选“有可衡量成果”。|실제 사례와 숫자를 댈 수 있을 때만 "측정된 결과"를 고르세요.|Choisissez « résultats mesurés » seulement avec un cas réel et un chiffre.|実例と数字を挙げられる時だけ「測れる成果」を選んでください。
u_luu~Câu trả lời tự lưu, có thể dừng và làm tiếp sau.|Answers save themselves; stop and continue any time.|答案自动保存，可随时暂停再继续。|답은 자동 저장되며 언제든 이어서 할 수 있습니다.|Réponses enregistrées ; reprenez quand vous voulez.|回答は自動保存。いつでも中断・再開できます。
u_dy~Người này đã biết và đồng ý được đánh giá|This person knows and agrees to be assessed|此人已知情并同意接受评估|이 사람은 평가에 대해 알고 동의했습니다|Cette personne est informée et d’accord|この人は評価を知り、同意しています
u_dym~Đánh giá người khác cần họ đồng ý. App không gửi kết quả cho ai, bạn xóa được bất cứ lúc nào.|Assessing someone needs their consent. The app sends the results to no one, and you can delete them any time.|评估他人须经其同意。本应用不会将结果发送给任何人，可随时删除。|다른 사람을 평가하려면 동의가 필요합니다. 앱은 결과를 누구에게도 보내지 않으며 언제든 지울 수 있습니다.|Évaluer quelqu’un exige son accord. L’application n’envoie les résultats à personne ; supprimables à tout moment.|他人の評価には同意が必要です。結果は誰にも送信されず、いつでも削除できます。
u_tre~Trẻ còn thay đổi nhiều, nên app không chấm tâm lý và năng lực cho người dưới 16 tuổi.|Children change a lot, so the app does not score psychology or ability under age #.|孩子变化大，本应用不对#岁以下评测心理与能力。|아이는 많이 변하므로 #세 미만은 심리와 능력을 평가하지 않습니다.|Les enfants changent beaucoup : pas de notation avant # ans.|子どもは大きく変わるため、#歳未満の心理・能力は採点しません。
u_goc1~Đây là góc nhìn văn hóa, chưa có bằng chứng khoa học. App không cộng phần này vào điểm năng lực.|This is a cultural view without scientific proof. The app does not add it to ability scores.|这是文化视角，尚无科学证据。本应用不将其计入能力分。|문화적 관점이며 과학적 근거는 없습니다. 능력 점수에 더하지 않습니다.|Regard culturel sans preuve scientifique. Non compté dans les scores.|文化的な見方で科学的根拠はありません。能力の点数には加えません。
u_bai3~Phần tính cách dùng bộ 20 câu Mini-IPIP, công bố năm 2006, được dùng rộng rãi trong nghiên cứu. Phần EQ, tư duy do app soạn, chưa được kiểm định.|Personality uses the #-item Mini-IPIP published in #, widely used in research. The EQ and thinking parts were written for this app and are not validated.|性格部分采用#年发表的#题 Mini-IPIP，研究中广泛使用。情商与思维部分由本应用编写，未经检验。|성격은 연구에 널리 쓰이는 Mini-IPIP(#문항, #년)를 씁니다. 감성지능과 사고는 앱이 만든 것으로 검증되지 않았습니다.|La personnalité utilise le Mini-IPIP (# questions, #), courant en recherche. Émotions et réflexion : questions de l’application, non validées.|性格は#問のMini-IPIP（#年発表、研究で広く使用）。感情知性と思考は本アプリ作成で、検証されていません。
u_mat~Khuôn mặt theo dân gian|Face shapes in folklore|民间面相|민간의 얼굴형|Le visage selon la tradition|民間の顔相
u_matm~Chỉ để biết người xưa nói gì. Nét mặt không cho biết năng lực hay đạo đức, nên không tính điểm.|Only to know what people used to say. A face does not show ability or character, so it is not scored.|仅供了解古人说法。面相不能反映能力或品德，故不计分。|옛사람의 말을 알기 위한 것입니다. 얼굴은 능력이나 인품을 보여 주지 않아 점수에 넣지 않습니다.|Pour connaître la tradition. Un visage ne montre ni compétence ni morale : non noté.|昔の人の言い伝えです。顔は能力や人柄を示さないため採点しません。
u_than~Ánh mắt, dáng vẻ khác nhau theo văn hóa, sức khỏe và tính người. Thần thái chỉ cho biết ấn tượng ban đầu, không cộng vào mức hợp việc.|Eye contact and posture vary with culture, health and temperament. Presence shows only a first impression and does not count toward role fit.|目光和姿态因文化、健康和性情而异。神态只反映第一印象，不计入岗位契合度。|눈빛과 자세는 문화, 건강, 기질에 따라 다릅니다. 인상은 첫인상일 뿐 역할 적합도에 넣지 않습니다.|Regard et posture varient selon culture, santé et tempérament. La présence ne compte pas pour l’adéquation.|視線や姿勢は文化・健康・気質で異なります。印象は第一印象にすぎず、適性には加えません。
u_sao~Số chủ đạo|Life path number|主命数|인생수|Chemin de vie|主数
u_sng~Số ngày sinh|Birthday number|生日数|생일수|Nombre du jour|誕生数
u_ste~Số tên|Name number|姓名数|이름수|Nombre du nom|名前数
u_sln~Số linh hồn|Soul number|灵魂数|영혼수|Nombre de l’âme|魂の数
u_mt~Mặt Trời|Sun|太阳|태양|Soleil|太陽
u_mtr~Mặt Trăng|Moon|月亮|달|Lune|月
u_mtm~Cách thể hiện mình|How you show yourself|展现自我的方式|자신을 드러내는 방식|Manière de se montrer|自分の表し方
u_mtrm~Nhu cầu cảm xúc|Emotional needs|情感需求|정서적 욕구|Besoins affectifs|感情の欲求
u_gan~Sát ranh giới hai cung, cần giờ sinh đúng để chắc chắn.|Close to the border of two signs; an exact birth time is needed.|接近两宫交界，需准确出生时间。|두 별자리의 경계에 가까워 정확한 시각이 필요합니다.|Proche de la limite de deux signes ; heure exacte nécessaire.|二つの星座の境目に近く、正確な時刻が必要です。
u_nam~Chu kỳ 9 năm|Nine-year cycle|九年周期|9년 주기|Cycle de neuf ans|9年周期
u_dinh~Bốn đỉnh phát triển|Four development peaks|四个发展高峰|네 번의 성장 정점|Quatre sommets|四つの成長の頂
u_luoi~Biểu đồ ngày sinh|Birth chart grid|生日数字图|생일 숫자표|Grille de naissance|誕生日の数字表
u_thieu~Số chưa có|Missing numbers|缺少的数字|없는 숫자|Nombres absents|ない数字
u_tenl~Số tên chỉ tính được với chữ cái Latinh.|Name numbers need Latin letters.|姓名数仅适用于拉丁字母。|이름수는 라틴 문자만 계산합니다.|Les nombres du nom exigent des lettres latines.|名前数はラテン文字のみ計算できます。
u_cach~Cách tính: cộng các chữ số ngày sinh dương lịch tới khi còn từ 2 đến 11, giữ số 22. Trường phái khác có thể ra số khác.|Method: add the digits of the solar birth date until #–# remain, keeping #. Other schools may differ.|算法：公历生日各数字相加至#到#之间，保留#。其他流派可能不同。|계산: 양력 생일 숫자를 더해 #~#이 될 때까지, #는 유지. 다른 학파는 다를 수 있습니다.|Méthode : additionner les chiffres de la date jusqu’à #–#, en gardant #. D’autres écoles diffèrent.|計算法：新暦の誕生日の数字を足し#～#にし、#は残す。流派で異なる場合があります。
u_nen~Nền tảng|Foundation|根基|바탕|Fondations|土台
u_mnh~Mặt nổi trội theo lá số|Strongest areas in the chart|命盘突出的方面|명반에서 두드러진 면|Points forts du thème|命盤で目立つ面
u_vt~Vận trình 10 năm tới|The next ten years|未来十年运程|앞으로 10년의 운|Les dix prochaines années|今後10年の運
u_chitiet~Xem chi tiết|See details|查看详情|자세히 보기|Voir le détail|詳しく見る
u_hop~Chân dung sáu mặt|Six-sided portrait|六面画像|여섯 면의 초상|Portrait en six faces|六つの面の肖像
u_giao~Các trụ nói gì về nhau|How the pillars compare|各支柱对照|기둥끼리 비교|Comparaison des piliers|柱どうしの比較
u_giaom~Cột đầu là điều mệnh lý, chiêm tinh, thần số gợi ý. Cột sau là điểm đo được. Khi hai bên khác nhau, hãy tin phần đo được và quan sát thêm.|The first column shows what tradition suggests, the second the measured score. When they differ, trust the measurement and observe more.|第一列是命理、占星、数字的提示，第二列是实测分。两者不同时，以实测为准并继续观察。|첫 칸은 전통이 말하는 것, 둘째 칸은 측정 점수입니다. 다르면 측정 쪽을 믿고 더 관찰하세요.|La première colonne montre la tradition, la seconde la mesure. En cas d’écart, fiez-vous à la mesure et observez.|左は伝統の示唆、右は測定点。食い違う時は測定を信じ、さらに観察を。
u_trung~Trùng nhau|They agree|一致|일치|Concordance|一致
u_khac~Khác nhau, tin phần đo được|They differ: trust the measurement|不一致，以实测为准|다름, 측정을 믿기|Écart : suivre la mesure|不一致、測定を優先
u_moi~Điểm mạnh mà mệnh lý không nhắc|A strength tradition does not mention|命理未提及的强项|전통이 말하지 않은 강점|Atout non cité par la tradition|伝統が触れない強み
u_kogoi~Không có gợi ý|No hint|无提示|언급 없음|Aucune indication|示唆なし
u_chuado~Chưa đo|Not measured|未测|측정 안 됨|Non mesuré|未測定
u_manh~Điểm mạnh|Strengths|强项|강점|Points forts|強み
u_yeu~Điểm cần rèn|Areas to train|需锻炼之处|보완할 점|Points à travailler|鍛える点
u_viec~Việc hợp với hiện tại|Roles that fit now|目前适合的方向|지금 맞는 역할|Rôles adaptés aujourd’hui|今向いている役割
u_viecm~Chọn vai trò bạn nhắm tới để xem mức sẵn sàng.|Choose the role you aim for to see readiness.|选择目标角色查看准备程度。|목표 역할을 골라 준비도를 보세요.|Choisissez le rôle visé pour voir la préparation.|目指す役割を選ぶと準備度が分かります。
u_ss~Mức sẵn sàng|Readiness|准备程度|준비도|Niveau de préparation|準備度
r0~Cần xây nền trước|Build the basics first|需先打基础|기초부터 쌓기|Bases à construire|まず土台づくり
r1~Đang hình thành|Taking shape|正在形成|형성되는 중|En formation|形成中
r2~Sẵn sàng thử việc vừa sức|Ready for a manageable trial|可尝试力所能及的任务|알맞은 일부터 도전 가능|Prêt pour un essai à sa mesure|無理のない範囲で挑戦できる
r3~Sẵn sàng gánh việc lớn|Ready for larger duties|可承担更大责任|큰 일을 맡을 준비됨|Prêt pour de plus grandes charges|大きな仕事を任せられる
u_khong~Không ai tính được phần trăm thành công của một người. Kết quả còn tùy thị trường, cơ hội, người đồng hành và may mắn. Mức này chỉ cho biết bạn đã chuẩn bị tới đâu.|No one can calculate a person’s chance of success. It also depends on the market, opportunity, partners and luck. This only shows how prepared you are.|没有人能算出一个人成功的百分比。结果还取决于市场、机会、伙伴和运气。这里只反映准备程度。|성공 확률을 계산할 수는 없습니다. 시장, 기회, 동료, 운도 작용합니다. 이것은 준비된 정도만 보여 줍니다.|Nul ne peut calculer les chances de réussite : marché, occasions, partenaires et chance comptent aussi. Ceci montre seulement votre préparation.|成功の確率は誰にも計算できません。市場・機会・仲間・運にも左右されます。これは準備の度合いだけを示します。
u_kh~Kế hoạch 90 ngày|#-day plan|#天计划|#일 계획|Plan sur # jours|#日計画
u_khm~Ba việc đáng làm nhất cho vai trò đã chọn. Đánh dấu khi đã làm đều.|The three most useful actions for the chosen role. Tick when they become routine.|针对所选角色最值得做的三件事。养成习惯后打勾。|고른 역할에 가장 도움이 되는 세 가지. 꾸준히 하면 표시하세요.|Les trois actions les plus utiles pour ce rôle. Cochez une fois l’habitude prise.|選んだ役割に最も役立つ三つ。習慣になったら印を。
u_pv~Câu hỏi để kiểm chứng|Questions to verify|核实用的问题|검증 질문|Questions de vérification|確かめる質問
u_pvm~Hỏi câu giống nhau cho mọi người, nghe việc đã làm thật: tình huống, hành động, kết quả. Phỏng vấn có cấu trúc là cách dự báo hiệu quả công việc tốt nhất trong tổng hợp nghiên cứu năm 2022.|Ask everyone the same questions and listen for real events: situation, action, result. Structured interviews ranked first at predicting job performance in a # research review.|对每个人问相同问题，听真实经历：情境、行动、结果。#年研究综述中，结构化面试预测工作表现的效果排名第一。|모두에게 같은 질문을 하고 실제 사례를 들으세요: 상황, 행동, 결과. #년 연구 종합에서 구조화 면접이 업무 성과 예측 1위였습니다.|Posez les mêmes questions à tous et écoutez des faits : situation, action, résultat. L’entretien structuré arrive en tête pour prédire la performance dans une synthèse de #.|全員に同じ質問をし、実際の出来事（状況・行動・結果）を聞きます。#年の研究総括では構造化面接が仕事の成果の予測で首位でした。
u_lech~Mình thấy và người khác thấy|Self view and others’ view|自己眼中与他人眼中|내가 보는 나와 남이 보는 나|Regard sur soi et regard des autres|自分の見方と他者の見方
u_cao~Bạn chấm mình cao hơn người khác thấy. Hỏi họ một ví dụ cụ thể.|You rate yourself higher than others do. Ask them for an example.|您的自评高于他人评价，可请对方举例。|남보다 자신을 높게 평가했습니다. 예를 하나 물어보세요.|Vous vous notez plus haut que les autres. Demandez un exemple.|自己評価が他者より高め。具体例を聞いてみて。
u_thap~Người khác đánh giá bạn cao hơn bạn nghĩ. Có thể mạnh dạn hơn.|Others rate you higher than you think. You can be bolder.|他人对您的评价高于您自己，可更大胆。|남이 생각보다 높게 평가합니다. 더 과감해도 됩니다.|Les autres vous notent plus haut. Osez davantage.|他者の評価の方が高め。もっと大胆に。
u_bang~Hai bên nhìn gần giống nhau.|Both views are close.|双方看法相近。|두 시각이 비슷합니다.|Les deux regards sont proches.|両者の見方は近いです。
u_moc~Theo dõi tiến bộ|Track progress|跟踪进步|발전 기록|Suivre les progrès|進歩の記録
u_mocm~Lưu kết quả hôm nay, ba tháng sau làm lại để so.|Save today’s results and repeat in three months to compare.|保存今日结果，三个月后重测对比。|오늘 결과를 저장하고 석 달 뒤 다시 해서 비교하세요.|Enregistrez aujourd’hui, refaites dans trois mois et comparez.|今日の結果を保存し、三か月後に再び行って比べます。
u_lmoc~Lưu mốc hôm nay|Save today’s result|保存今日结果|오늘 결과 저장|Enregistrer aujourd’hui|今日の結果を保存
u_dluu~Đã lưu mốc|Result saved|已保存|저장했습니다|Résultat enregistré|保存しました
u_dung~Dùng đúng cách|Use it well|正确使用|바르게 쓰기|Bien l’utiliser|正しい使い方
u_d1~Kết quả là ảnh chụp lúc này, không phải nhãn dán cả đời. Người ta thay đổi được.|The result is a snapshot, not a lifelong label. People change.|结果只是当下快照，不是终身标签。人会改变。|결과는 지금의 모습일 뿐 평생의 꼬리표가 아닙니다. 사람은 변합니다.|Le résultat est un instantané, pas une étiquette à vie. On change.|結果は今の姿で、一生のレッテルではありません。人は変わります。
u_d2~Khi tuyển dụng, không chọn hay loại người vì ngày sinh, cung, số hay nét mặt. Hãy dùng việc đã làm, bài làm thử và câu hỏi giống nhau.|In hiring, never select or reject by birth date, sign, number or face. Use past work, work samples and the same questions for all.|招聘时不要因生日、星座、数字或面相取舍人。请看过往业绩、试做和统一提问。|채용할 때 생일, 별자리, 숫자, 얼굴로 뽑거나 떨어뜨리지 마세요. 실적, 실무 과제, 같은 질문을 쓰세요.|À l’embauche, ne jamais choisir ou écarter selon date, signe, nombre ou visage. Utilisez réalisations, essais et questions identiques.|採用で誕生日・星座・数字・顔を理由に選んだり落としたりしないこと。実績、実技、同じ質問を使って。
u_d3~Ở Việt Nam, từ 01/01/2026 thông tin người dự tuyển chỉ được dùng khi họ đồng ý, và phải xóa nếu không tuyển, trừ khi hai bên thỏa thuận khác.|In Vietnam, since $2/$1/$3 applicant data needs consent and must be deleted if the person is not hired, unless both agree otherwise.|在越南，自$3年$2月$1日起，使用应聘者信息须经同意，未录用须删除，另有约定除外。|베트남에서는 $3년 $2월 $1일부터 지원자 정보는 동의가 있어야 쓰고, 채용하지 않으면 달리 합의하지 않는 한 삭제해야 합니다.|Au Vietnam, depuis le $1/$2/$3, les données d’un candidat exigent son accord et doivent être effacées s’il n’est pas retenu, sauf accord contraire.|ベトナムでは$3年$2月$1日から、応募者の情報は同意が必要で、不採用なら別の合意がない限り削除しなければなりません。
u_d4~Nếu thấy buồn, lo kéo dài hoặc mất ngủ nhiều tuần, hãy gặp bác sĩ hay chuyên gia tâm lý. Bài này không dùng để chẩn đoán.|If low mood, worry or poor sleep lasts for weeks, see a doctor or psychologist. This is not a diagnosis.|若情绪低落、焦虑或失眠持续数周，请就医或咨询心理专家。本测评不作诊断。|우울, 불안, 불면이 몇 주 이어지면 의사나 심리 전문가를 만나세요. 진단용이 아닙니다.|Si tristesse, anxiété ou insomnie durent des semaines, consultez. Ceci n’est pas un diagnostic.|落ち込み・不安・不眠が数週間続く時は医師や専門家へ。診断ではありません。
u_gui~Gửi báo cáo|Share report|发送报告|보고서 보내기|Partager le rapport|レポートを送る
u_xoa~Xóa kết quả đánh giá|Delete assessment|删除评估结果|평가 결과 삭제|Supprimer l’évaluation|評価を削除
u_dxoa~Đã xóa kết quả đánh giá|Assessment deleted|已删除评估结果|평가 결과를 삭제했습니다|Évaluation supprimée|評価を削除しました
u_can~Làm trụ 3, 4, 5 để có báo cáo. Mỗi trụ khoảng 3 đến 6 phút.|Complete pillars #, # and # to get a report. Each takes about # to # minutes.|完成第#、#、#支柱即可生成报告，每项约#到#分钟。|기둥 #, #, #을 마치면 보고서가 나옵니다. 각각 약 #~#분입니다.|Terminez les piliers #, # et # pour le rapport. Environ # à # minutes chacun.|柱#・#・#を終えるとレポートができます。各#～#分ほど。
u_con~Còn thiếu một phần nên kết quả mới là tạm tính.|Some parts are missing, so this is provisional.|尚缺部分内容，结果仅为暂算。|빠진 부분이 있어 잠정 결과입니다.|Il manque des parties : résultat provisoire.|未完了の部分があり、暫定の結果です。
u_ts~Trọng số giữa các mặt do app đặt theo mô tả công việc thông thường, chưa được kiểm định.|Weights were set by the app from typical job descriptions and are not validated.|各方面权重由本应用按常见岗位描述设定，未经检验。|비중은 일반적인 직무 설명에 따라 앱이 정했으며 검증되지 않았습니다.|Pondérations fixées par l’application selon des descriptions de poste, non validées.|重みは一般的な職務内容に基づき本アプリが設定、検証されていません。
u_diem~Điểm từ 0 đến 100, 50 là giữa thang. Đây là điểm trên bài này, không phải so với người khác.|Scores run # to #; # is the middle. They are not a comparison with other people.|分数#到#，#为中间值。这不是与他人的比较。|점수는 #~#, #이 중간입니다. 다른 사람과의 비교가 아닙니다.|Notes de # à #, # étant le milieu. Pas une comparaison avec autrui.|点数は#～#、#が中間。他人との比較ではありません。
u_cau~Câu đúng|Correct|答对|정답|Bonnes réponses|正解
u_chon~Chọn vai trò nhắm tới|Target role|目标角色|목표 역할|Rôle visé|目指す役割
u_them~Thêm người để đánh giá|Add a person|添加人员|사람 추가|Ajouter une personne|人を追加
u_qlai~Câu trước|Previous|上一题|이전 질문|Précédente|前の質問
u_bo~Bỏ qua câu này|Skip|跳过|건너뛰기|Passer|スキップ
u_nghe~Mệnh lý gợi ý|Tradition suggests|传统提示|전통의 암시|La tradition suggère|伝統の示唆
u_do~Đo được|Measured|实测|측정|Mesuré|測定
x1~5 trụ: mệnh lý, chiêm tinh và thần số, tâm lý, hành vi, năng lực. Có báo cáo và kế hoạch rèn luyện.|# pillars: destiny studies, astrology and numerology, psychology, behaviour, ability. With a report and a training plan.|#大支柱：命理、占星与数字、心理、行为、能力。附报告与锻炼计划。|#가지 기둥: 명리, 점성술과 수비학, 심리, 행동, 능력. 보고서와 훈련 계획 포함.|# piliers : destinée, astrologie et numérologie, psychologie, comportement, compétences. Avec rapport et plan de progrès.|#つの柱：命理、占星と数秘、心理、行動、能力。レポートと計画付き。
x2~Mục mới Nghiên cứu con người với 5 trụ: mệnh lý, chiêm tinh và thần số, tâm lý, hành vi, năng lực|New section, Understanding people, with # pillars: destiny studies, astrology and numerology, psychology, behaviour, ability|新增“人物研究”，含#大支柱：命理、占星与数字、心理、行为、能力|새 항목 "사람 연구": 명리, 점성술과 수비학, 심리, 행동, 능력의 #가지 기둥|Nouvelle rubrique Étude de la personne en # piliers : destinée, astrologie et numérologie, psychologie, comportement, compétences|新項目「人物研究」：命理、占星と数秘、心理、行動、能力の#つの柱
x3~Báo cáo tổng hợp: điểm mạnh, việc hợp, kế hoạch 90 ngày, câu hỏi phỏng vấn|Full report: strengths, suitable roles, #-day plan, interview questions|综合报告：强项、适合方向、#天计划、面试问题|종합 보고서: 강점, 맞는 역할, #일 계획, 면접 질문|Rapport complet : atouts, rôles adaptés, plan sur # jours, questions d’entretien|総合レポート：強み、向く役割、#日計画、面接の質問
u_giua~Ở mức giữa, tùy hoàn cảnh mà nghiêng về phía này hay phía kia|In the middle; leans either way depending on the situation|居中，视情况而偏向某一侧|중간 수준이며 상황에 따라 달라진다|Au milieu, penche selon la situation|中間。状況によりどちらにも傾く
u_hoanthanh~Đã trả lời đủ phần này|This part is complete|此部分已完成|이 부분을 마쳤습니다|Partie terminée|この部分は完了
`;
const T = {}, dong = []; for (const l of DONG.trim().split('\n')) { const i = l.indexOf('~'), v = l.slice(i + 1); T[l.slice(0, i)] = v.slice(0, v.indexOf('|')); dong.push(v); }
if (window.NgonNgu) { NgonNgu.them(dong.join('\n'));
  const R = NgonNgu.luat, M = (I, ...a) => a[I];
  R(/^Câu (\d+)\/(\d+)$/, (m, I) => M(I, `Question ${m[1]} of ${m[2]}`, `第${m[1]}题，共${m[2]}题`, `${m[2]}문항 중 ${m[1]}번`, `Question ${m[1]} sur ${m[2]}`, `${m[2]}問中${m[1]}問目`));
  R(/^Đã trả lời (\d+)\/(\d+)$/, (m, I) => M(I, `${m[1]} of ${m[2]} answered`, `已答${m[1]}/${m[2]}`, `${m[1]}/${m[2]} 답함`, `${m[1]} sur ${m[2]} réponses`, `${m[2]}問中${m[1]}問回答`));
  R(/^([\d,]+) nghìn$/, (m, I) => I === 3 ? m[1] : m[1].replace(',', '.'));
  R(/^số (\d+)$/, (m, I) => M(I, `number ${m[1]}`, `数字${m[1]}`, `숫자 ${m[1]}`, `nombre ${m[1]}`, `数字${m[1]}`));
  R(/^Trụ (\d)$/, (m, I) => M(I, `Pillar ${m[1]}`, `第${m[1]}支柱`, `기둥 ${m[1]}`, `Pilier ${m[1]}`, `柱${m[1]}`));
  R(/^Trụ (\d)\. (.+)$/, (m, I, c) => { const x = c(m[2]); return x && `${m[1]}. ${x}`; });
  R(/^Năm (\d{4}), số (\d+)$/, (m, I) => M(I, `${m[1]}, number ${m[2]}`, `${m[1]}年，数字${m[2]}`, `${m[1]}년, 숫자 ${m[2]}`, `${m[1]}, nombre ${m[2]}`, `${m[1]}年、数字${m[2]}`));
  R(/^Từ (\d+) tuổi, số (\d+)$/, (m, I) => M(I, `From age ${m[1]}, number ${m[2]}`, `${m[1]}岁起，数字${m[2]}`, `${m[1]}세부터, 숫자 ${m[2]}`, `Dès ${m[1]} ans, nombre ${m[2]}`, `${m[1]}歳から、数字${m[2]}`));
  R(/^So với ([\d/]+)$/, (m, I) => M(I, `Compared with ${m[1]}`, `与${m[1]}相比`, `${m[1]} 대비`, `Par rapport au ${m[1]}`, `${m[1]}との比較`));
  R(/^Dựa trên (\d+)% dữ liệu cần có$/, (m, I) => M(I, `Based on ${m[1]}% of the data needed`, `基于所需数据的${m[1]}%`, `필요한 자료의 ${m[1]}%에 기초`, `D’après ${m[1]} % des données utiles`, `必要なデータの${m[1]}%に基づく`));
}
const MAT = 'EACSOQDPGHBLMFKR'.split('');
// Mini-IPIP: mặt, chiều; N đảo thành S (ổn định)
const K3 = 'E+ A+ C+ S- O+ E- A- C- S+ O- E+ A+ C+ S- O- E- A- C- S+ O-'.split(' ').concat(Array(8).fill('Q+'), Array(4).fill('D+'));
const DO = [{ q: 'c1', o: ['2,5', '5', '10', '25'], d: 0, tien: 1 }, { q: 'c2', o: ['1', '3', '6', '9'], d: 1 }, { q: 'c3', o: ['5', '10', '15', '19'], d: 3 }, { q: 'c4', o: ['c4a', 'c4b', 'c4c', 'c4d'], d: 1, chu: 1 }];
const K4 = ['P', 'P', 'P', 'G', 'G', 'G', 'H', 'H', 'H', 'B', 'B', 'B'], K5 = ['L', 'M', 'F', 'K', 'R'].flatMap(x => [x, x, x, x]);
const BAI = { tl: { n: 36, tru: 3, ma: 't3_', m: 's', hoi: 'u_hoi3' }, hv: { n: 12, tru: 4, ma: 't4_', m: 'b', hoi: 'u_hoi4' }, nl: { n: 20, tru: 5, ma: 't5_', m: 'e', hoi: 'u_hoi5' } };
const tb = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null, quy = v => (v - 1) * 25;
// Một mặt chỉ có điểm khi đã trả lời ít nhất 3/4 số câu của mặt đó
const gom = (a, key, n0 = 0) => { const g = {}, c = {}; key.forEach((k, i) => { const m = k[0], v = a?.[i + n0]; c[m] = (c[m] || 0) + 1; if (v >= 1) (g[m] ||= []).push(quy(k[1] === '-' ? 6 - v : v)); }); const r = {}; for (const m in c) if (g[m] && g[m].length >= Math.ceil(c[m] * .75)) r[m] = Math.round(tb(g[m])); return r; };
function diem(d) { const r = {}, tu = {}, ng = {}; if (!d) return { r, tu, ng }; const t3 = gom(d.tl, K3); let cd = 0, dn = 0; DO.forEach((x, i) => { const v = d.tl?.[32 + i]; if (v >= 1) { cd++; if (v - 1 === x.d) dn++; } });
  if (t3.D !== undefined && cd === 4) t3.D = Math.round((t3.D + dn * 25) / 2); Object.assign(r, t3);
  for (const [b, k] of [['hv', K4], ['nl', K5]]) { Object.assign(tu, gom(d[b + '_tu'], k)); Object.assign(ng, gom(d[b + '_ng'], k)); }
  for (const m of 'PGHBLMFKR') { const x = [tu[m], ng[m]].filter(v => v !== undefined); if (x.length) r[m] = Math.round(tb(x)); } return { r, tu, ng, dung: cd === 4 ? dn : null }; }
// Trọng số vai trò, thần thái (P) không dùng
const VT = [{ L: 5, D: 3, Q: 3, G: 3, B: 3, M: 3, F: 2, K: 2, R: 2, E: 1, C: 2, S: 2 }, { M: 5, C: 4, H: 4, Q: 3, G: 3, L: 3, B: 2, A: 2, F: 1, D: 2, S: 1 }, { K: 5, G: 4, E: 3, R: 3, B: 3, Q: 2, H: 2, S: 2, F: 1 }, { F: 5, C: 4, D: 4, H: 4, M: 2, S: 1, B: 1, G: 1 }, { K: 5, R: 4, F: 4, L: 3, D: 3, H: 3, O: 2, S: 2, G: 2, M: 2 }, { D: 5, O: 4, C: 3, R: 4, H: 3, G: 1, S: 1 }];
const vai = r => VT.map((w, i) => { let a = 0, b = 0, t = 0; for (const m in w) { t += w[m]; if (r[m] !== undefined) { a += w[m] * r[m]; b += w[m]; } } return { i, s: b ? Math.round(a / b) : null, phu: Math.round(b / t * 100) }; });
const bac = s => s < 45 ? 0 : s < 62 ? 1 : s < 78 ? 2 : 3;
// Sáu mặt chung để so các trụ
const SAU = ['LE', 'GE', 'CM', 'O', 'AQ', 'RS'], sau = r => SAU.map(x => { const a = [...x].map(m => r[m]).filter(v => v !== undefined); return a.length ? Math.round(tb(a)) : null; });
const SAO6 = { 'Tử Vi': [0], 'Thiên Cơ': [3], 'Thái Dương': [0, 1], 'Vũ Khúc': [2, 5], 'Thiên Đồng': [4], 'Liêm Trinh': [0, 2], 'Thiên Phủ': [2], 'Thái Âm': [4, 3], 'Tham Lang': [1, 3], 'Cự Môn': [1], 'Thiên Tướng': [2, 4], 'Thiên Lương': [4, 2], 'Thất Sát': [0, 5], 'Phá Quân': [0, 3] }, HANH6 = { 'Mộc': [3, 4], 'Hỏa': [0, 1], 'Thổ': [2, 5], 'Kim': [2, 0], 'Thủy': [1, 3] };
const SO6 = { 1: [0], 2: [4], 3: [1, 3], 4: [2, 5], 5: [3], 6: [4], 7: [3, 5], 8: [0, 5], 9: [4], 10: [1], 11: [4, 3], 22: [0, 2] }, CUNG6 = [[0], [5], [1], [4], [0], [2], [1], [5], [3], [2, 5], [3], [4, 3]];
/* ---- Thần số ---- */
const cs = n => String(n).split('').reduce((a, c) => a + +c, 0), rut = (n, t = 9, g = []) => { while (n > t && !g.includes(n)) n = cs(n); return n; };
const BO = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
function soTen(ten) { const c = [...BO(ten)].filter(x => /[a-z]/.test(x)); if (c.length < 2 || [...ten.replace(/[\s.'-]/g, '')].length > c.length + 1) return null; const v = x => (x.charCodeAt(0) - 97) % 9 + 1, g = a => a.length ? rut(a.reduce((s, x) => s + v(x), 0), 9, [11, 22]) : null; return { ten: g(c), hon: g(c.filter(x => 'aeiouy'.includes(x))) }; }
function thanSo(d, m, y, nam) { const t = cs(d) + cs(m) + cs(y), chu = rut(t, 11, [22]), g = chu === 22 ? 4 : chu === 11 ? 2 : rut(chu), a = rut(cs(m) + cs(d)), b = rut(cs(d) + cs(y)), c = rut(a + b, 11), e = rut(cs(m) + cs(y), 11), t0 = 36 - g, ch = `${d}${m}${y}`.replace(/0/g, '');
  return { chu, ngay: rut(d, 11, [22]), nam: k => rut(cs(d) + cs(m) + cs(nam + k)), dinh: [[t0, a], [t0 + 9, b], [t0 + 18, c], [t0 + 27, e]], dem: Array.from({ length: 10 }, (_, k) => [...ch].filter(x => +x === k).length) }; }
/* ---- Chiêm tinh: kinh độ Mặt Trăng rút gọn theo Meeus, sai số khoảng 0,2 độ ---- */
const mod = x => (x % 360 + 360) % 360;
function kinhTrang(jd) { const t = (jd - 2451545) / 36525, r = Math.PI / 180, L = 218.3164477 + 481267.88123421 * t, D = (297.8501921 + 445267.1114034 * t) * r, M = (357.5291092 + 35999.0502909 * t) * r, N = (134.9633964 + 477198.8675055 * t) * r, F = (93.272095 + 483202.0175233 * t) * r, s = Math.sin;
  return mod(L + 6.288774 * s(N) + 1.274027 * s(2 * D - N) + .658314 * s(2 * D) + .213618 * s(2 * N) - .185116 * s(M) - .114332 * s(2 * F) + .058793 * s(2 * D - 2 * N) + .057066 * s(2 * D - M - N) + .053322 * s(2 * D + N) + .045758 * s(2 * D - M) - .040923 * s(M - N) - .03472 * s(D) - .030383 * s(M + N) + .015327 * s(2 * D - 2 * F) - .012528 * s(N + 2 * F) + .01098 * s(N - 2 * F)); }
// j: số ngày Julius của ngày sinh, h: chi giờ sinh 0–11 hoặc -1; giờ Việt Nam
function cung(j, h, matTroi) { const co = h >= 0, lo = co ? (h === 0 ? 0 : h * 2 - 1) : 0, hi = co ? (h === 0 ? 24 : h * 2 + 1) : 24, gi = co ? (h === 0 ? 0 : h * 2) : 12, tai = g => j - .5 + (g - 7) / 24, z = (f, g) => Math.floor(mod(f(tai(g))) / 30), mot = f => ({ c: z(f, gi), chac: z(f, lo) === z(f, hi) }); return { troi: mot(matTroi), trang: mot(kinhTrang) }; }
return { T, MAT, K3, K4, K5, DO, BAI, VT, SAU, diem, vai, bac, sau, SAO6, HANH6, SO6, CUNG6, thanSo, soTen, cung, kinhTrang };
})();
