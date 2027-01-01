/* Câu ghép: lá số, hướng nhà, tư vấn, bát tự, gia đình */
(() => { const R = NgonNgu.luat, C = NgonNgu.cot, T = s => s.split('|'), M = (I, ...a) => a[I];
const DIR = { 'Bắc': T('North|北|북|Nord|北'), 'Đông Bắc': T('Northeast|东北|북동|Nord-Est|北東'), 'Đông': T('East|东|동|Est|東'), 'Đông Nam': T('Southeast|东南|남동|Sud-Est|南東'), 'Nam': T('South|南|남|Sud|南'), 'Tây Nam': T('Southwest|西南|남서|Sud-Ouest|南西'), 'Tây': T('West|西|서|Ouest|西'), 'Tây Bắc': T('Northwest|西北|북서|Nord-Ouest|北西'), 'giữa nhà': T('the centre|屋中央|집 중앙|le centre|家の中央') };
const d = (x, I) => DIR[x]?.[I] ?? x, DR = '(Tây Nam|Tây Bắc|Đông Nam|Đông Bắc|Nam|Bắc|Đông|Tây)', vi = I => I === 0 || I === 3, n = (x, I, c) => c(x) ?? x, ds = (s, I, c) => s.split(', ').map(x => n(x, I, c)).join(vi(I) || I === 2 ? ', ' : '、'), ten = (x, I, c) => vi(I) ? x : n(x, I, c);
const cham = I => vi(I) || I === 2 ? '.' : '。', gh = (I, ...a) => a.filter(Boolean).map(x => x.replace(/[.。]$/, '') + cham(I)).join(vi(I) || I === 2 ? ' ' : '');
R(/^(.+), sinh (\d+)\/(\d+)\/(\d+) \((\d+\/\d+)(?: nhuận)? âm\), tuổi (\S+ \S+), mệnh ([^,]+)(?:, (Dương|Âm) (nam|nữ), (.+))?$/, (m, I, c) => { const h = c(m[7]), cc = n(m[6], I, c), t = m[8] && M(I, `${m[8] === 'Dương' ? 'yang' : 'yin'} ${m[9] === 'nam' ? 'male' : 'female'}`, (m[8] === 'Dương' ? '阳' : '阴') + (m[9] === 'nam' ? '男' : '女'), (m[8] === 'Dương' ? '양' : '음') + (m[9] === 'nam' ? '남' : '녀'), `${m[9] === 'nam' ? 'homme' : 'femme'} ${m[8] === 'Dương' ? 'yang' : 'yin'}`, (m[8] === 'Dương' ? '陽' : '陰') + (m[9] === 'nam' ? '男' : '女')), cuc = m[10] && n(m[10], I, c), [a, b] = m[5].split('/');
 return M(I, `${m[1]}, born ${m[2]}/${m[3]}/${m[4]} (lunar ${m[5]}), ${cc} year, element ${h ?? m[7]}`, `${m[1]}，${m[4]}/${m[3]}/${m[2]}出生（农历${b}月${a}日），${cc}年，${h}命`, `${m[1]}, ${m[4]}/${m[3]}/${m[2]} 출생 (음력 ${b}월 ${a}일), ${cc}년, ${h}명`, `${m[1]}, né(e) le ${m[2]}/${m[3]}/${m[4]} (lunaire ${m[5]}), année ${cc}, élément ${h ?? m[7]}`, `${m[1]}、${m[4]}/${m[3]}/${m[2]}生まれ（旧暦${b}月${a}日）、${cc}年、${h}命`) + (t ? M(I, ', ', '，', ', ', ', ', '、') + t + M(I, ', ', '，', ', ', ', ', '、') + cuc : ''); });
R(/^(Kim|Mộc|Thủy|Hỏa|Thổ) (nhị|tam|tứ|ngũ|lục) cục$/, (m, I, c) => { const k = { nhị: 2, tam: 3, tứ: 4, ngũ: 5, lục: 6 }[m[2]], h = c(m[1]); return M(I, `${h} bureau ${k}`, `${h}${'二三四五六'[k - 2]}局`, `${h}${'이삼사오육'[k - 2]}국`, `bureau ${h} ${k}`, `${h}${'二三四五六'[k - 2]}局`); });
R(/^Vòng (.+)$/, (m, I, c) => { const x = ds(m[1], I, c); return M(I, 'Cycle of ', '', '', 'Cycle ', '') + x + M(I, '', ' 一组', ' 그룹', '', 'の組'); });
R(/^Căn cứ: (.+?)\.?$/, (m, I, c) => { const q = m[1].split('; ').map(s => { let y = /^hành (.+) hợp bát tự$/.exec(s); if (y) { const a = ds(y[1], I, c); return M(I, `${a} suits your pillars`, `五行${a}合八字`, `오행 ${a} 사주에 맞음`, `${a} favorable à vos piliers`, `五行${a}が四柱に合う`); } y = /^có sao (.+)$/.exec(s); if (y) { const a = ds(y[1], I, c); return M(I, `stars ${a}`, `有${a}`, `${a} 별`, `étoiles ${a}`, `${a}の星`); } return c(s); }); return q.includes(null) ? null : M(I, 'Basis: ', '依据：', '근거: ', 'Base : ', '根拠：') + q.join('; ') + cham(I); });
R(/^Cách cục nhận ra \((\d+)\)$/, (m, I) => M(I, 'Patterns found', '识别的格局', '찾은 격국', 'Configurations repérées', '見つかった格局') + ` (${m[1]})`);
R(/^(.+) tại Mệnh$/, (m, I, c) => { const x = ten(m[1], I, c); return M(I, `${x} in the Mệnh palace`, `${x}在命宫`, `명궁의 ${x}`, `${x} au palais Mệnh`, `命宮に${x}`); });
R(/^Tuần Triệt$/, (m, I) => M(I, 'Tuần Triệt', '旬截', '순절', 'Tuần Triệt', '旬截'));
R(/^Cung (?!phi)([^:]+?)(, có Thân)?$/, (m, I, c) => { const x = ten(m[1], I, c); return M(I, x + ' palace', x + '宫', x + '궁', 'Palais ' + x, x + '宮').replace(/宫宫|宮宮|궁궁/, y => y[0]) + (m[2] ? M(I, ', with Thân', '，身宫同在', ', 신궁 포함', ', avec Thân', '、身宮あり') : ''); });
R(/^(.+) ·Thân$/, (m, I, c) => ten(m[1], I, c) + M(I, ' ·Thân', '·身', '·신', ' ·Thân', '·身'));
R(/^Nói về (.+)$/, (m, I, c) => { const x = c(m[1]); return x && M(I, 'About ', '关于', '주제: ', 'Sujet : ', 'テーマ：') + x; });
R(/^(.+) \(([^()]+)\)$/, (m, I, c) => { const b = T('Sinh Khí|Thiên Y|Diên Niên|Phục Vị|Họa Hại|Lục Sát|Ngũ Quỷ|Tuyệt Mệnh').includes(m[2]) || / Bạch$| Hắc$| Bích$| Lục$| Hoàng$| Xích$| Tử$/.test(m[2]), a = b && DIR[m[1]] ? d(m[1], I) : c(m[1]), e = c(m[2]); return a && e && a + (vi(I) || I === 2 ? ` (${e})` : `（${e}）`); });
R(/^bởi (.+?)\.?$/, (m, I, c) => { const a = m[1].split(', ').map(x => { const y = /^(.+) \((.+)\)$/.exec(x); return y ? `${ten(y[1], I, c)} (${ten(y[2], I, c)})` : x; }).join(', '); return M(I, 'by ', '来自', '', 'par ', '') + a + cham(I); });
const cungCo = (a, b, I, c) => { const s = b === 'không chính tinh' ? M(I, 'no major star', '无主星', '주성 없음', 'aucune étoile majeure', '主星なし') : ds(b, I, (x) => vi(I) ? x : c(x)); return `${ten(a, I, c)}: ${s}`; };
R(/^Đối diện: cung (.+?) có (.+?)\. Tam hợp: cung (.+?) có (.+?); cung (.+?) có (.+?)\.?$/, (m, I, c) => M(I, 'Opposite – ', '对宫 ', '맞은편 ', 'En face – ', '対宮 ') + cungCo(m[1], m[2], I, c) + M(I, '. Trine – ', '。三合 ', '. 삼합 ', '. Trigone – ', '。三合 ') + cungCo(m[3], m[4], I, c) + '; ' + cungCo(m[5], m[6], I, c) + cham(I));
R(/^(Tuần|Triệt|Tuần, Triệt) án ngữ\.?$/, (m, I, c) => { const x = ds(m[1], I, y => vi(I) ? y : c(y)); return M(I, `${x} blocks this palace.`, `${x}入宫。`, `${x}이 막고 있음.`, `${x} bloque ce palais.`, `${x}が入る宮。`); });
R(/^Vòng Tràng Sinh: (.+?), (.+)\. Đại vận (\d+)–(\d+) tuổi\. Đủ sao trong cung: (.+?)\.?$/, (m, I, c) => { const s = ten(m[1], I, c), y = n(m[2], I, c), a = ds(m[5], I, x => vi(I) ? x : c(x)); return M(I, `Life-stage cycle: ${s}, ${y}. Ten-year period: age ${m[3]}–${m[4]}. All stars here: ${a}.`, `长生十二神：${s}，${y}。大限${m[3]}–${m[4]}岁。本宫全部星曜：${a}。`, `장생 12신: ${s}, ${y}. 대운 ${m[3]}–${m[4]}세. 이 궁의 모든 별: ${a}.`, `Cycle de vie : ${s}, ${y}. Décennie : ${m[3]}–${m[4]} ans. Toutes les étoiles : ${a}.`, `長生十二神：${s}、${y}。大限${m[3]}–${m[4]}歳。この宮の全星：${a}。`); });
const MUC = { 'mạnh': T('strong|强|강함|fort|強い'), 'trung bình': T('average|中等|보통|moyen|普通'), 'yếu': T('weak|弱|약함|faible|弱い') };
R(/^(Đại vận (\d+)–(\d+) tuổi|Tiểu hạn|Lưu Thái Tuế), cung (.+): (mạnh|trung bình|yếu)$/, (m, I, c) => { const a = m[2] ? M(I, `Ten-year period, age ${m[2]}–${m[3]}`, `大限${m[2]}–${m[3]}岁`, `대운 ${m[2]}–${m[3]}세`, `Décennie ${m[2]}–${m[3]} ans`, `大限${m[2]}–${m[3]}歳`) : m[1] === 'Tiểu hạn' ? M(I, 'Yearly palace', '小限', '소한', 'Palais de l’année', '小限') : M(I, 'Year’s Thái Tuế', '流年太岁', '유년 태세', 'Thái Tuế de l’année', '流年太歳'); return a + M(I, ', ', '，', ', ', ', ', '、') + ten(m[4], I, c) + M(I, ': ', '：', ': ', ' : ', '：') + MUC[m[5]][I]; });
R(/^Mười năm này trọng tâm là (.+)$/, (m, I, c) => { const x = c(m[1]); return x && M(I, `These ten years centre on ${x}`, `这十年重点是${x}`, `이 10년의 중심은 ${x}`, `Ces dix ans tournent autour de : ${x}`, `この10年の中心は${x}`); });
R(/^Trong năm, chuyện (.+) nổi lên\. (.+)$/, (m, I, c) => { const x = c(m[1]), y = c(m[2]); return x && y && gh(I, M(I, `This year, ${x} come to the fore`, `今年${x}较为突出`, `올해는 ${x}이(가) 두드러집니다`, `Cette année, ${x} passe au premier plan`, `今年は${x}が目立ちます`), y); });
R(/^Lưu tinh tới: (.+)$/, (m, I, c) => M(I, 'Yearly stars here: ', '流曜到：', '유성 도래: ', 'Étoiles de l’année : ', '流曜：') + ds(m[1], I, x => vi(I) ? x : c(x)));
R(/^Tác động từ bên ngoài nhắm vào (.+)$/, (m, I, c) => { const x = c(m[1]); return x && M(I, `Outside events touch ${x}`, `外部影响集中在${x}`, `바깥의 영향이 ${x}에 미칩니다`, `Les influences extérieures touchent : ${x}`, `外からの影響は${x}に及びます`); });
R(/^tại ([^:]+): (.+)$/, (m, I, c) => { const y = c(m[2]); return y && M(I, 'in ', '在', '', 'en ', '') + ten(m[1], I, c) + M(I, ': ', '：', ': ', ' : ', '：') + y; });
R(/^(\d+)–(\d+) tuổi$/, (m, I) => M(I, `age ${m[1]}–${m[2]}`, `${m[1]}–${m[2]}岁`, `${m[1]}–${m[2]}세`, `${m[1]}–${m[2]} ans`, `${m[1]}–${m[2]}歳`));
R(/^Lưu (Thái Tuế|Tang Môn|Bạch Hổ|Lộc Tồn|Kình Dương|Đà La|Thiên Mã|Thiên Khốc|Thiên Hư)$/, (m, I, c) => vi(I) ? null : M(I, '', '流', '유', '', '流') + c(m[1]));
// Hướng nhà
R(/^(\d+) trong (\d+) tiêu chí thuận\. Gia chủ cung (\S+), hành (\S+?)\.?$/, (m, I, c) => { const a = ten(m[3], I, c), h = c(m[4]); return M(I, `${m[1]} of ${m[2]} criteria favourable. Owner’s kua ${a}, element ${h}.`, `${m[2]}项中${m[1]}项有利。宅主${a}卦，五行${h}。`, `${m[2]}개 기준 중 ${m[1]}개 유리. 집주인 ${a}괘, 오행 ${h}.`, `${m[1]} critères favorables sur ${m[2]}. Kua du propriétaire ${a}, élément ${h}.`, `${m[2]}項目中${m[1]}項目が良好。家主は${a}卦、五行${h}。`); });
R(new RegExp(`^${DR} là (.+)$`), (m, I, c) => { const x = ten(m[2], I, c); return M(I, `${d(m[1], I)} is ${x}`, `${d(m[1], I)}为${x}`, `${d(m[1], I)}은 ${x}`, `${d(m[1], I)} : ${x}`, `${d(m[1], I)}は${x}`); });
R(/^Nhà (\S+) trạch, người cung (\S+): (.+)$/, (m, I, c) => { const [a, b, e] = [m[1], m[2], m[3]].map(x => ten(x, I, c)); return M(I, `${a} house, ${b} person: ${e}`, `${a}宅，${b}命：${e}`, `${a}택, ${b}명: ${e}`, `Maison ${a}, personne ${b} : ${e}`, `${a}宅、${b}命：${e}`); });
R(/^(.+) \(tọa (\S+) hướng (\S+), vận (\d+)\)$/, (m, I, c) => { const x = c(m[1]), a = ten(m[2], I, c), b = ten(m[3], I, c); return x && M(I, `${x} (sitting ${a}, facing ${b}, period ${m[4]})`, `${x}（${a}山${b}向，${m[4]}运）`, `${x} (${a}좌 ${b}향, ${m[4]}운)`, `${x} (assise ${a}, façade ${b}, période ${m[4]})`, `${x}（${a}山${b}向、第${m[4]}運）`); });
R(/^Hướng tinh (\d) (.+)$/, (m, I, c) => M(I, `Facing star ${m[1]} ${m[2]}`, `向星${m[1]}${ten(m[2], I, c)}`, `향성 ${m[1]} ${ten(m[2], I, c)}`, `Étoile de façade ${m[1]} ${m[2]}`, `向星${m[1]}${ten(m[2], I, c)}`));
R(/^Sao (\d) (.+)$/, (m, I, c) => M(I, `Star ${m[1]} ${m[2]}`, `${m[1]}${ten(m[2], I, c)}星`, `${m[1]} ${ten(m[2], I, c)}`, `Étoile ${m[1]} ${m[2]}`, `${m[1]}${ten(m[2], I, c)}星`));
R(/^(?:Chủ về|Hướng tinh chủ về|Trong năm chủ về) (.+)$/, (m, I, c) => { const x = c(m[1]); return x && (m[0].startsWith('Trong') ? M(I, 'This year: ', '当年主', '올해는 ', 'Cette année : ', '今年は') : M(I, 'Governs ', '主', '주관: ', 'Gouverne : ', '主に')) + x; });
R(/^Chính hướng (.+)$/, (m, I, c) => { const x = ten(m[1], I, c); return M(I, `Squarely facing ${x}`, `正向${x}`, `정확히 ${x}향`, `Plein ${x}`, `正しく${x}向き`); });
R(/^Cách ranh giới ([\d,]+)°, kết quả không đổi nếu đo lệch nhẹ\.?$/, (m, I) => M(I, `${m[1]}° from the boundary; a small measuring error changes nothing.`, `距分界${m[1]}°，轻微误差不影响结果。`, `경계에서 ${m[1]}° 떨어져 작은 오차는 결과에 영향이 없습니다.`, `À ${m[1]}° de la limite ; une petite erreur ne change rien.`, `境界から${m[1]}°、わずかな誤差では結果は変わりません。`));
R(/^Sát ranh giới (\S+) và (\S+)$/, (m, I, c) => { const a = ten(m[1], I, c), b = ten(m[2], I, c); return M(I, `On the boundary of ${a} and ${b}`, `紧邻${a}与${b}分界`, `${a}와 ${b}의 경계`, `À la limite de ${a} et ${b}`, `${a}と${b}の境界`); });
R(/^Kiêm hướng, lệch về (.+)$/, (m, I, c) => { const a = ten(m[1], I, c); return M(I, `Mixed facing, leaning to ${a}`, `兼向，偏${a}`, `겸향, ${a} 쪽으로 치우침`, `Façade mixte, tirant vers ${a}`, `兼向、${a}寄り`); });
R(/^Lưu niên (\d+) ở phía trước$/, (m, I) => M(I, `Yearly star at the front, ${m[1]}`, `${m[1]}年流年星到前方`, `${m[1]}년 앞쪽의 연성`, `Étoile annuelle en façade, ${m[1]}`, `${m[1]}年、正面の年星`));
R(/^Huyền không: sao phía trước ở vận (\d)$/, (m, I) => M(I, `Flying stars: front star in period ${m[1]}`, `玄空：${m[1]}运前方之星`, `현공: ${m[1]}운의 앞 별`, `Étoiles volantes : façade en période ${m[1]}`, `玄空：第${m[1]}運の正面の星`));
R(new RegExp(`^${DR}: (.+)$`), (m, I, c) => { const x = c(m[2]); return x && d(m[1], I) + M(I, ': ', '：', ': ', ' : ', '：') + x; });
R(/^Bát trạch (.+)\. Sơn tinh (\d), hướng tinh (\d)\. (.+?)\.?$/, (m, I, c) => { const x = ten(m[1], I, c), y = c(m[4]); return y && gh(I, M(I, `Eight Mansions: ${x}`, `八宅${x}`, `팔택 ${x}`, `Huit demeures : ${x}`, `八宅${x}`), M(I, `Mountain star ${m[2]}, facing star ${m[3]}`, `山星${m[2]}，向星${m[3]}`, `산성 ${m[2]}, 향성 ${m[3]}`, `Étoile montagne ${m[2]}, façade ${m[3]}`, `山星${m[2]}、向星${m[3]}`), y); });
R(/^Ngũ Hoàng ở (.+), Thái Tuế ở (.+) \((\S+)\), Tuế Phá ở (.+) \((\S+)\), Tam Sát ở (.+?)\.?$/, (m, I, c) => { const a = ten(m[3], I, c), b = ten(m[5], I, c), s = [[T('Ngũ Hoàng|五黄|오황|Ngũ Hoàng|五黄')[I], d(m[1], I)], [T('Thái Tuế|太岁|태세|Thái Tuế|太歳')[I], `${d(m[2], I)} (${a})`], [T('Tuế Phá|岁破|세파|Tuế Phá|歳破')[I], `${d(m[4], I)} (${b})`], [T('Tam Sát|三煞|삼살|Tam Sát|三煞')[I], d(m[6], I)]]; return s.map(x => x.join(': ')).join(vi(I) || I === 2 ? ', ' : '；') + cham(I); });
// Tư vấn
R(/^Sao (.+?), kèm (.+)$/, (m, I, c) => { const a = ten(m[1], I, c), b = m[2].split(', ').map(x => n(x, I, c)).join(', '); return M(I, `Star ${a}, with ${b}`, `${a}星，兼${b}`, `${a} 별, ${b}`, `Étoile ${a}, avec ${b}`, `${a}星、${b}`); });
R(/^Tục cũ lo về: (.+?)\. (.+)$/, (m, I, c) => { const a = c(m[1]), b = c(m[2]); return a && b && gh(I, M(I, 'Old custom worries about: ', '旧俗担心：', '옛 풍속의 걱정: ', 'La tradition craint : ', '昔の心配事：') + a, b); });
R(/^Theo tục dân gian, sao (.+) cúng vào ngày (\d+) âm lịch hằng tháng hoặc một lần đầu năm, buổi tối, (\d+) ngọn nến\..+$/, (m, I, c) => { const a = ten(m[1], I, c); return M(I, `By folk custom, offerings to star ${a} are made in the evening on lunar day ${m[2]} each month, or once at the start of the year, with ${m[3]} candles. A simple home offering is enough: incense, flowers, fruit, clean water.`, `民间习俗，${a}星于每月农历${m[2]}日晚上或年初祭一次，点${m[3]}支蜡烛。在家简单备香、花、果、清水即可。`, `민간 풍속에서 ${a} 별은 매달 음력 ${m[2]}일 저녁이나 연초에 한 번, 초 ${m[3]}개로 제를 올립니다. 집에서 향, 꽃, 과일, 깨끗한 물이면 됩니다.`, `Selon la coutume, l’étoile ${a} s’honore le soir du ${m[2]} lunaire chaque mois, ou une fois en début d’année, avec ${m[3]} bougies. À la maison : encens, fleurs, fruits, eau pure.`, `民間の習わしでは、${a}星は毎月旧暦${m[2]}日の夜か年初に一度、ろうそく${m[3]}本で祀ります。自宅で線香、花、果物、きれいな水で十分です。`); });
R(/^Ví dụ: (.+)\. Nên có: (.+?)\.?$/, (m, I, c) => { const a = c(m[1]), b = c(m[2]); return a && b && gh(I, M(I, 'Examples: ', '例如：', '예: ', 'Exemples : ', '例：') + a, M(I, 'Useful: ', '宜具备：', '갖출 것: ', 'Utile : ', 'あると良い：') + b); });
R(/^Đẩy việc vào tháng âm ([\d, ]+)\. Giữ sức vào tháng ([\d, ]+)\.?$/, (m, I) => M(I, `Push ahead in lunar months ${m[1]}. Save energy in months ${m[2]}.`, `农历${m[1]}月推进，${m[2]}月养精蓄锐。`, `음력 ${m[1]}월에 일을 밀고 ${m[2]}월에는 힘을 아끼세요.`, `Avancez aux mois lunaires ${m[1]}. Ménagez-vous aux mois ${m[2]}.`, `旧暦${m[1]}月に進め、${m[2]}月は力を蓄えて。`));
R(/^Nhịp đi năm (\d+)$/, (m, I) => M(I, `Pace for ${m[1]}`, `${m[1]}年的节奏`, `${m[1]}년의 흐름`, `Rythme de ${m[1]}`, `${m[1]}年の進み方`));
R(/^Đi về (.+) \(Hỷ thần\) hoặc (.+) \(Tài thần\)\. Giờ hợp: (.+?)\.?$/, (m, I) => { const g = m[3].startsWith('chọn') ? M(I, 'any convenient, safe time', '方便安全的时间', '편하고 안전한 시간', 'une heure pratique et sûre', '都合がよく安全な時間') : m[3].replace(/h/g, M(I, ':00', ':00', '시', ' h', ':00')), a = d(m[1], I), b = d(m[2], I); return M(I, `Head ${a} (Joy) or ${b} (Wealth). Good hours: ${g}.`, `往${a}（喜神）或${b}（财神）。宜时：${g}。`, `${a}(희신) 또는 ${b}(재신) 쪽으로. 좋은 시간: ${g}.`, `Allez vers ${a} (Joie) ou ${b} (Richesse). Bonnes heures : ${g}.`, `${a}（喜神）か${b}（財神）へ。良い時間：${g}。`); });
R(/^Xuất hành đầu năm (\d+)$/, (m, I) => M(I, `First outing of ${m[1]}`, `${m[1]}年新春出行`, `${m[1]}년 첫 나들이`, `Première sortie de ${m[1]}`, `${m[1]}年の初出行`));
R(/^Nếu động thổ, sửa nhà năm (\d+)$/, (m, I) => M(I, `Building or renovating in ${m[1]}`, `${m[1]}年动土、修房`, `${m[1]}년 착공이나 수리`, `Travaux en ${m[1]}`, `${m[1]}年の着工・改修`));
R(/^Tục cũ tránh khoan đục ở (.+) \(Thái Tuế\), (.+) \(Tuế Phá\), phía (.+) \(Tam Sát\)\.?$/, (m, I) => { const [a, b, e] = [m[1], m[2], m[3]].map(x => d(x, I)); return M(I, `Old custom avoids drilling in the ${a} (Thái Tuế), ${b} (Tuế Phá) and ${e} (Tam Sát).`, `旧俗避免在${a}（太岁）、${b}（岁破）、${e}（三煞）动工。`, `옛 풍속은 ${a}(태세), ${b}(세파), ${e}(삼살) 쪽 공사를 피합니다.`, `La tradition évite de percer au ${a} (Thái Tuế), ${b} (Tuế Phá) et ${e} (Tam Sát).`, `昔の習わしでは${a}（太歳）、${b}（歳破）、${e}（三煞）の工事を避けます。`); });
R(/^Ba điều cần để ý nhất năm (\d+)$/, (m, I) => M(I, `Three things to watch in ${m[1]}`, `${m[1]}年最需留意的三件事`, `${m[1]}년 가장 살필 세 가지`, `Trois points à surveiller en ${m[1]}`, `${m[1]}年に最も気をつける三つ`));
R(/^Cung (.+), (\d+) điểm trong năm(?:\. Có (.+?))?\.?$/, (m, I, c) => { const a = ten(m[1], I, c), b = m[3] && ds(m[3], I, x => vi(I) ? x : c(x)); return M(I, `${a} palace, ${m[2]} points this year`, `${a}宫，本年${m[2]}分`, `${a}궁, 올해 ${m[2]}점`, `Palais ${a}, ${m[2]} points cette année`, `${a}宮、今年${m[2]}点`).replace('宫宫', '宫').replace('宮宮', '宮').replace('궁궁', '궁') + (b ? M(I, '. Stars: ', '。有', '. 별: ', '. Étoiles : ', '。星：') + b : '') + cham(I); });
R(/^(Dấu hiệu|Phòng|Xử lý): (.+)$/, (m, I, c) => { const x = c(m[2]); return x && ({ 'Dấu hiệu': T('Sign|迹象|징후|Signe|兆し'), 'Phòng': T('Prevent|预防|예방|Prévenir|予防'), 'Xử lý': T('Respond|处理|대처|Réagir|対処') })[m[1]][I] + M(I, ': ', '：', ': ', ' : ', '：') + x; });
R(/^Gọi 115 cấp cứu, 113 công an$/, (m, I) => M(I, 'Call 115 ambulance, 113 police', '拨打115急救、113公安', '115 구급, 113 경찰에 전화', 'Appeler 115 (urgences), 113 (police)', '115（救急）、113（警察）へ電話'));
// Vận hạn, bát tự
R(/^Nhật chủ (\S+) (Kim|Mộc|Thủy|Hỏa|Thổ), thân (vượng|nhược)$/, (m, I, c) => { const a = ten(m[1], I, c), h = c(m[2]), v = m[3] === 'vượng'; return M(I, `Day master ${a} (${h}), ${v ? 'strong' : 'weak'}`, `日主${a}${h}，身${v ? '旺' : '弱'}`, `일간 ${a}${h}, ${v ? '신강' : '신약'}`, `Maître du jour ${a} (${h}), ${v ? 'fort' : 'faible'}`, `日主${a}${h}、身${v ? '旺' : '弱'}`); });
R(/^:? ?màu (.+); hướng (.+?)\.?$/, (m, I, c) => { const a = c(m[1]); return a && M(I, ': colours ', '：颜色', ': 색 ', ' : couleurs ', '：色は') + a + M(I, '; directions ', '；方位', '; 방향 ', ' ; directions ', '、方位は') + m[2].split(', ').map(x => x === 'trung tâm' ? M(I, 'centre', '中央', '중앙', 'centre', '中央') : d(x, I)).join(', ') + cham(I); });
R(new RegExp(`^${DR} \\((trước|sau)\\)$`), (m, I) => d(m[1], I) + (m[2] === 'trước' ? M(I, ' (front)', '（前）', ' (앞)', ' (avant)', '（前）') : M(I, ' (back)', '（后）', ' (뒤)', ' (arrière)', '（後）')));
R(/^(.+) (Hóa (?:Lộc|Quyền|Khoa|Kỵ))$/, (m, I, c) => { const a = c(m[1]), b = c(m[2]); return a && b && a + (I === 1 || I === 4 ? '' : ' ') + b; });
R(/^Năm (\S+ \S+), (\d+) tuổi mụ$/, (m, I, c) => { const a = ten(m[1], I, c); return M(I, `${a} year, lunar age ${m[2]}`, `${a}年，虚岁${m[2]}`, `${a}년, 세는나이 ${m[2]}세`, `Année ${a}, ${m[2]} ans (âge lunaire)`, `${a}年、数え年${m[2]}歳`); });
R(/^Tháng âm nên đẩy việc: ([\d, ]+)\. Tháng nên giữ: ([\d, ]+)\.?$/, (m, I) => M(I, `Lunar months to push ahead: ${m[1]}. Months to hold back: ${m[2]}.`, `宜推进的农历月：${m[1]}。宜守的月：${m[2]}。`, `밀고 나갈 음력 달: ${m[1]}. 지킬 달: ${m[2]}.`, `Mois lunaires pour avancer : ${m[1]}. Mois de prudence : ${m[2]}.`, `進める旧暦の月：${m[1]}。控える月：${m[2]}。`));
R(/^Sao chiếu mệnh (.+)$/, (m, I, c) => { const a = ten(m[1], I, c); return M(I, 'Yearly star ', '照命星：', '올해의 별: ', 'Étoile de l’année : ', '照命星：') + a; });
R(/^Phạm Tam Tai, năm thứ (\d) trong 3 năm\. .+$/, (m, I) => M(I, `Tam Tai, year ${m[1]} of 3. Folk custom advises against starting very big projects.`, `犯三灾，三年中第${m[1]}年。民间劝避免开启过大的事。`, `삼재 3년 중 ${m[1]}년째. 민간에서는 너무 큰 일을 시작하지 말라고 합니다.`, `Tam Tai, année ${m[1]} sur 3. La coutume déconseille les très gros projets.`, `三災の3年中${m[1]}年目。大きな事を始めないよう民間では勧めます。`));
R(/^Phạm Kim Lâu (Thân|Thê|Tử|Lục Súc) \(.+\)\.?$/, (m, I) => { const k = { 'Thân': T('oneself|自身|본인|soi-même|本人'), 'Thê': T('spouse|夫妻|부부|conjoint|夫婦'), 'Tử': T('children|子女|자녀|enfants|子ども'), 'Lục Súc': T('livestock|牲畜|가축|animaux|家畜') }[m[1]][I]; return M(I, `Kim Lâu age (${k}).`, `犯金楼（${k}）。`, `금루에 해당 (${k}).`, `Âge Kim Lâu (${k}).`, `金楼に当たる（${k}）。`); });
R(/^Năm mang hành (.+?), (hợp|kỵ|nửa hợp nửa kỵ)\. Chủ đề (.+?): (.+?)\.?$/, (m, I, c) => { const a = m[1].split(' và ').map(x => c(x)).join(M(I, ' and ', '、', ', ', ' et ', '・')), k = { 'hợp': T('favourable|相合|맞음|favorable|合う'), 'kỵ': T('unfavourable|相忌|맞지 않음|défavorable|合わない'), 'nửa hợp nửa kỵ': T('half and half|半合半忌|반반|mitigé|半々') }[m[2]][I], b = ten(m[3], I, c), e = c(m[4]); return e && gh(I, M(I, `The year carries ${a}, ${k}`, `流年五行${a}，${k}`, `올해의 오행 ${a}, ${k}`, `L’année porte ${a}, ${k}`, `年の五行は${a}、${k}`), M(I, `Theme ${b}: ${e}`, `主题${b}：${e}`, `주제 ${b}: ${e}`, `Thème ${b} : ${e}`, `主題${b}：${e}`)); });
R(/^Năm và mệnh cùng hành (\S+): tương hòa$/, (m, I, c) => { const a = c(m[1]); return M(I, `Year and element are both ${a}: harmony`, `流年与命同属${a}：相和`, `해와 명이 모두 ${a}: 상화`, `Année et élément ${a} : harmonie`, `年と命がともに${a}：相和`); });
R(/^Đại vận (\d+)–(\d+) tuổi ở cung$/, (m, I) => M(I, `The ten-year period, age ${m[1]}–${m[2]}, is in palace`, `大限${m[1]}–${m[2]}岁在`, `대운 ${m[1]}–${m[2]}세는`, `La décennie ${m[1]}–${m[2]} ans est au palais`, `大限${m[1]}–${m[2]}歳の宮は`));
R(/^\((.+)\)\. Năm nay Thái Tuế đi vào cung$/, (m, I, c) => { const a = c(m[1]); return a && M(I, `(${a}). This year Thái Tuế enters palace`, `（${a}）。今年太岁入`, `(${a}). 올해 태세가 드는 궁:`, `(${a}). Cette année, Thái Tuế entre au palais`, `（${a}）。今年太歳が入る宮は`); });
R(/^,? ?nên chuyện (.+) được chú ý nhiều hơn\.?$/, (m, I, c) => { const a = c(m[1]); return a && M(I, `so ${a} get more attention.`, `因此${a}更受关注。`, `그래서 ${a}에 더 눈길이 갑니다.`, `donc plus d’attention à : ${a}.`, `そのため${a}に注目が集まります。`); });
// Ngày lễ
R(/^Ngày (\d+)\/(\d+) dương lịch$/, (m, I) => M(I, `Solar ${m[1]}/${m[2]}`, `公历${m[2]}月${m[1]}日`, `양력 ${m[2]}월 ${m[1]}일`, `${m[1]}/${m[2]} solaire`, `新暦${m[2]}月${m[1]}日`));
R(/^Đầu tháng (\d+) dương lịch$/, (m, I) => M(I, 'Early April (solar)', '公历4月初', '양력 4월 초', 'Début avril (solaire)', '新暦4月初め'));
R(/^(Thực Thần|Trực .+)$/, () => null);
const IMV = { huong: 0 }; void IMV;
const D = `Đã chép văn khấn|Prayer copied|已复制祷文|기도문을 복사했습니다|Prière copiée|祈りの文をコピーしました
Tên nhà, ví dụ: Nhà ở Thuận An|House name, e.g. Home|房屋名称，如：我家|집 이름, 예: 우리 집|Nom, ex. : Maison|家の名前、例：自宅
Tranh minh họa mâm lễ|Illustration of the offering tray|供桌插图|제물상 그림|Illustration du plateau|供物膳の絵
Sơ đồ bày bàn thờ|Altar layout|祭坛布置图|제단 배치도|Plan de l’autel|祭壇の配置図
La kinh 24 sơn|Compass of # mountains|#山罗盘|#산 나경|Boussole des # montagnes|#山の羅盤
Mục chính|Main menu|主菜单|주 메뉴|Menu principal|メインメニュー
Biểu tượng chữ N 3D|#D letter N icon|#D 字母 N 图标|#D N 아이콘|Icône N #D|#DのNアイコン
Biểu mẫu|Form|表单|양식|Formulaire|フォーム
Ví dụ: Bạch Đằng, Tây Sơn, 1954|E.g. Bạch Đằng, #|例如：白藤江、#|예: 박당강, #|Ex. : Bạch Đằng, #|例：バックダン、#
Ví dụ: Kon Tum, phở, tháng Giêng|E.g. Hà Nội, phở, UNESCO|例如：河内、河粉|예: 하노이, 쌀국수|Ex. : Hà Nội, phở, UNESCO|例：ハノイ、ダナン
Ví dụ: Nghệ An, nhà thơ, nhà Trần|E.g. Nghệ An, poet, UNESCO|例如：诗人、陈朝|예: 시인, 응에안|Ex. : Nghệ An, poète, UNESCO|例：詩人、陳朝
Ví dụ: Vingroup, ngân hàng|E.g. Vingroup, VPBank|例如：Vingroup、VPBank|예: Vingroup, VPBank|Ex. : Vingroup, VPBank|例：Vingroup、VPBank
Ví dụ: ngân hàng, quân khu, 28/8|E.g. Navy, culture, $1/$2|例如：海军、文化、$1/$2|예: 해군, 문화, $1/$2|Ex. : Marine, culture, $1/$2|例：海軍、文化、$1/$2
Ví dụ: ngân hàng, Đồng Nai, Viettel|E.g. Banking, steel, Viettel|例如：银行、钢铁、Viettel|예: 은행, 철강, Viettel|Ex. : Banque, acier, Viettel|例：銀行、鉄鋼、Viettel
Ví dụ: thổ cẩm, Sơn La, cơm lam|E.g. Chăm, brocade, festival|例如：占族、织锦、节庆|예: 참, 축제|Ex. : Chăm, brocart, fête|例：チャム、祭り
Văn khấn có đủ bản dịch và bản tiếng Việt. Bài bách khoa là bản tóm tắt, bài gốc tiếng Việt nằm cuối trang.|Prayers come in full translation and in Vietnamese. Encyclopedia pages are summaries; the Vietnamese original is at the bottom.|祷文有完整译文和越南语原文。百科为摘要，越南语原文在页面底部。|기도문은 전체 번역과 베트남어 원문이 모두 있습니다. 백과는 요약이고 베트남어 원문은 아래에 있습니다.|Les prières existent en traduction complète et en vietnamien. L’encyclopédie est résumée ; l’original est en bas de page.|祈りの文は全訳とベトナム語の両方があります。百科は要約で、原文はページ末にあります。
Dịch trọn 19 bài văn khấn sang 5 ngôn ngữ, đổi qua lại với lời tiếng Việt|All # prayers fully translated into # languages, switchable with Vietnamese|#篇祷文全文译成#种语言，可与越南语切换|기도문 #편을 #개 언어로 완역, 베트남어와 전환 가능|Les # prières traduites en entier en # langues, avec bascule vers le vietnamien|祈りの文#編を#言語に全訳、ベトナム語と切替可能
Dịch đủ phần luận giải, tư vấn, phong thủy, ngày lễ, cúng lễ sang 5 ngôn ngữ|Readings, advice, feng shui, festivals and rites translated into # languages|命理解读、咨询、风水、节日、祭礼已译成#种语言|풀이, 상담, 풍수, 명절, 제례를 #개 언어로 번역|Interprétations, conseils, feng shui, fêtes et rites traduits en # langues|解説・相談・風水・祭日・儀礼を#言語に翻訳
Bách khoa có bài tóm tắt theo ngôn ngữ đã chọn|Encyclopedia summaries in your language|百科按所选语言提供摘要|백과 요약을 선택한 언어로 제공|Encyclopédie résumée dans votre langue|百科の要約を選んだ言語で表示
Widget và thông báo Android theo ngôn ngữ đã chọn|Android widgets and notifications follow your language|Android 小部件与通知跟随所选语言|안드로이드 위젯과 알림도 선택한 언어로|Widgets et notifications Android dans votre langue|Androidのウィジェットと通知も選んだ言語に
Hướng khá, dùng được|Fairly good facing, usable|朝向较好，可用|꽤 좋은 방향, 쓸 만함|Façade correcte, utilisable|まずまずの向き、可
Hướng trung bình, cần điều chỉnh|Average facing, needs adjusting|朝向一般，需调整|보통 방향, 조정 필요|Façade moyenne, à ajuster|普通の向き、調整が必要
Hướng tốt|Good facing|好朝向|좋은 방향|Bonne façade|良い向き
xanh lá|green|绿|초록|vert|緑
đỏ, cam, hồng|red, orange, pink|红、橙、粉|빨강, 주황, 분홍|rouge, orange, rose|赤・橙・桃色
vàng đất, nâu|earth yellow, brown|土黄、棕|황토색, 갈색|ocre, brun|黄土色・茶
trắng, bạc, xám|white, silver, grey|白、银、灰|흰색, 은색, 회색|blanc, argent, gris|白・銀・灰
xanh dương, đen|blue, black|蓝、黑|파랑, 검정|bleu, noir|青・黒
bạn bè, hợp tác, cũng dễ tranh phần|friends, partnership, also rivalry|朋友、合作，也易相争|친구, 협력, 다툼도 쉬움|amis, association, rivalités aussi|友人・協力、競り合いも
tiền bạc, mua bán, thu chi|money, trade, income and spending|钱财、买卖、收支|돈, 매매, 수입과 지출|argent, commerce, recettes et dépenses|お金・売買・収支
học hỏi, giấy tờ, người giúp đỡ|learning, paperwork, helpers|学习、文书、助力|배움, 서류, 돕는 사람|apprentissage, papiers, aides|学び・書類・助け手
sáng tạo, trình bày, bộc lộ ý kiến|creativity, presenting, speaking up|创意、表达、发表意见|창의, 발표, 의견 표현|créativité, présentation, expression|創造・発表・意見表明
công việc, cấp trên, trách nhiệm|work, superiors, responsibility|工作、上司、责任|일, 상사, 책임|travail, hiérarchie, responsabilité|仕事・上司・責任
Chưa xét|Not applied yet|尚不适用|아직 해당 없음|Non applicable|まだ対象外
Kết quả tính theo quy tắc dân gian, không có cơ sở khoa học. Đừng dựa vào đây để quyết định tiền bạc, sức khỏe hay công việc.|Results follow folk rules and have no scientific basis. Do not use them to decide on money, health or work.|结果按民间规则推算，无科学依据。请勿据此决定钱财、健康或工作。|민간 규칙에 따른 결과로 과학적 근거가 없습니다. 돈, 건강, 일의 결정에 쓰지 마세요.|Résultats fondés sur des règles populaires, sans base scientifique. Ne décidez ni argent, ni santé, ni travail là-dessus.|民間の規則による結果で科学的根拠はありません。お金・健康・仕事の判断に使わないでください。
Mạnh|Strong|强|강함|Fort|強い
Trung bình|Average|中等|보통|Moyen|普通
Yếu|Weak|弱|약함|Faible|弱い
miếu địa|temple, brightest|庙|묘, 가장 밝음|temple, éclat maximal|廟、最も明るい
vượng địa|prosperous, bright|旺|왕, 밝음|prospère, brillante|旺、明るい
đắc địa|well placed|得地|득지|bien placée|得地
bình hòa|neutral|平和|평화|neutre|平和
hãm địa|fallen, dim|陷|함지, 어두움|en chute, faible|陥、暗い
Con người và nền tảng|Person and foundation|性格与根基|사람과 바탕|Personne et fondations|人柄と土台
Mệnh Cục cùng hành|Life and bureau share an element|命局同行|명과 국이 같은 오행|Même élément pour vie et bureau|命と局が同じ五行
Cục sinh Mệnh|Bureau feeds Life|局生命|국생명|Le bureau nourrit la vie|局生命
Mệnh sinh Cục|Life feeds Bureau|命生局|명생국|La vie nourrit le bureau|命生局
Mệnh khắc Cục|Life controls Bureau|命克局|명극국|La vie domine le bureau|命剋局
Cục khắc Mệnh|Bureau controls Life|局克命|국극명|Le bureau domine la vie|局剋命
Môi trường nâng đỡ mình, đường đi đỡ gập ghềnh.|Your surroundings support you and the road is smoother.|环境扶持自己，道路较平顺。|환경이 도와 길이 덜 험합니다.|L’entourage vous soutient, la route est plus douce.|環境が支え、道は比較的なだらか。
Mình phải cho đi nhiều, vất vả vì hoàn cảnh.|You give a lot and work hard because of circumstances.|付出较多，为环境操劳。|많이 베풀고 환경 때문에 애씁니다.|Vous donnez beaucoup et peinez à cause du contexte.|多くを与え、環境のため苦労します。
Mình vượt được hoàn cảnh nhưng tốn sức.|You overcome circumstances, at a cost.|能胜过环境，但费力。|환경을 이기지만 힘이 듭니다.|Vous surmontez les obstacles, au prix d’efforts.|環境に打ち勝つが力を使います。
Hoàn cảnh tạo áp lực, nên chọn nơi hợp mình.|Circumstances bring pressure; choose places that suit you.|环境带来压力，宜选适合自己的地方。|환경이 압박을 주니 맞는 곳을 고르세요.|Le contexte pèse ; choisissez un lieu qui vous convient.|環境が圧力になります。自分に合う場所を選んで。
Người và môi trường hòa hợp.|You and your surroundings are in harmony.|人与环境和谐。|사람과 환경이 어울립니다.|Vous et votre milieu êtes en accord.|人と環境が調和します。
Âm dương thuận lý|Yin and yang in accord|阴阳顺理|음양 순리|Yin et yang en accord|陰陽順理
Âm dương nghịch lý|Yin and yang reversed|阴阳逆理|음양 역리|Yin et yang inversés|陰陽逆理
Được coi là thuận hơn khi khởi đầu.|Said to make the start easier.|被认为起步较顺。|시작이 순조롭다고 봅니다.|Le départ serait plus facile.|始まりが順調とされます。
Đầu đời hay phải đi đường vòng.|Early life often takes detours.|早年常走弯路。|젊을 때 돌아가는 일이 많습니다.|Le début de vie fait souvent des détours.|若い頃は回り道が多めです。
Tử Phủ Vũ Tướng|Tử Phủ Vũ Tướng|紫府武相|자부무상|Tử Phủ Vũ Tướng|紫府武相
Hợp vai trò quản lý, giữ nguyên tắc, coi trọng uy tín và sự ổn định.|Suits management; principled, values reputation and stability.|适合管理，守原则，重信誉与稳定。|관리 역할에 맞고 원칙과 신망, 안정을 중시합니다.|Fait pour diriger ; principes, réputation, stabilité.|管理に向き、原則・信用・安定を重んじます。
Bốn sao hội đủ ở Mệnh và tam phương.|All four stars meet at Mệnh and its trine.|四星齐会命宫三方。|네 별이 명궁과 삼방에 모두 모임.|Les quatre étoiles se réunissent autour de Mệnh.|四星が命宮と三方にそろう。
Sát Phá Tham|Sát Phá Tham|杀破狼|살파랑|Sát Phá Tham|殺破狼
Đời nhiều bước ngoặt, hợp môi trường cạnh tranh và khai phá hơn là việc lặp lại.|Many turning points; suits competition and pioneering rather than routine.|人生多转折，适合竞争与开拓，不宜重复工作。|전환점이 많고 반복보다 경쟁과 개척에 맞습니다.|Vie pleine de tournants ; faite pour la compétition et l’innovation.|転機が多く、反復より競争と開拓に向きます。
Ba sao cùng hội về Mệnh.|The three stars meet at Mệnh.|三星会命。|세 별이 명궁에 모임.|Les trois étoiles se réunissent à Mệnh.|三星が命宮に会う。
Cơ Nguyệt Đồng Lương|Cơ Nguyệt Đồng Lương|机月同梁|기월동량|Cơ Nguyệt Đồng Lương|機月同梁
Hợp công việc có tổ chức: hành chính, nhân sự, tham mưu, giáo dục, y tế. Tiến chắc theo năng lực và thâm niên.|Suits organised work: administration, HR, advice, education, health. Steady progress by ability and seniority.|适合有组织的工作：行政、人事、参谋、教育、医疗。凭能力和资历稳步上升。|조직적인 일에 맞음: 행정, 인사, 참모, 교육, 의료. 능력과 연차로 꾸준히 나아갑니다.|Fait pour un travail organisé : administration, RH, conseil, éducation, santé. Progrès réguliers.|組織的な仕事向き：事務、人事、参謀、教育、医療。能力と年功で着実に進みます。
Cự Nhật đồng cung|Cự Nhật together|巨日同宫|거일동궁|Cự Nhật réunis|巨日同宮
Mạnh về lời nói, pháp lý, giảng dạy, đối ngoại.|Strong in speech, law, teaching, external relations.|擅长言辞、法律、教学、对外。|말, 법률, 가르침, 대외 업무에 강함.|Fort en parole, droit, enseignement, relations extérieures.|弁舌、法律、教育、対外に強い。
Cự Môn và Thái Dương cùng một cung hội Mệnh.|Cự Môn and Thái Dương share a palace linked to Mệnh.|巨门与太阳同宫会命。|거문과 태양이 한 궁에서 명궁과 만남.|Cự Môn et Thái Dương dans un même palais lié à Mệnh.|巨門と太陽が同宮で命に会う。
Nhật Nguyệt sáng|Bright Sun and Moon|日月并明|일월병명|Soleil et Lune brillants|日月並明
Nhật Nguyệt phản bối|Sun and Moon reversed|日月反背|일월반배|Soleil et Lune inversés|日月反背
Nhật Nguyệt hội chiếu|Sun and Moon in aspect|日月会照|일월회조|Soleil et Lune en aspect|日月会照
Sáng suốt, dễ có danh và được cả hai bên giúp.|Clear-minded, likely to earn a name and help from both sides.|明智，易有名声，得双方相助。|총명하고 이름을 얻기 쉬우며 양쪽의 도움을 받습니다.|Lucide, susceptible de se faire un nom, aidé des deux côtés.|聡明で名を得やすく、両方から助けられます。
Thường tự lập, vất vả lúc đầu, xa gia đình lại dễ phát triển.|Often self-reliant, hard at first, does better away from family.|多自立，先苦后甜，离家反易发展。|자립적이고 처음엔 고생하나 집을 떠나면 잘됩니다.|Souvent autonome, débuts durs, réussit mieux loin des siens.|自立心があり初めは苦労、家を離れると伸びます。
Xét độ sáng của Thái Dương và Thái Âm khi cùng hội Mệnh.|Brightness of Thái Dương and Thái Âm when both reach Mệnh.|看太阳、太阴会命时的亮度。|태양과 태음이 명궁에 모일 때의 밝기.|Éclat de Thái Dương et Thái Âm réunis à Mệnh.|太陽と太陰が命に会う時の明るさ。
Mệnh vô chính diệu|No major star in Mệnh|命无正曜|명무정요|Mệnh sans étoile majeure|命無正曜
Tính linh hoạt, dễ chịu ảnh hưởng môi trường. Chọn đúng người đồng hành và nơi làm việc rất quan trọng.|Flexible and easily influenced. Choosing the right companions and workplace matters a lot.|性格灵活，易受环境影响。选对同伴和工作地点很重要。|유연하고 환경의 영향을 받기 쉽습니다. 동반자와 일터를 잘 고르는 것이 중요합니다.|Souple, influençable. Bien choisir ses proches et son travail est essentiel.|柔軟で環境の影響を受けやすい。仲間と職場選びがとても大切。
Có Tuần hoặc Triệt án ngữ, xưa coi là đỡ xấu hơn.|With Tuần or Triệt here, tradition sees it as milder.|有旬或截入宫，古人认为较轻。|순이나 절이 있으면 덜 나쁘다고 봅니다.|Avec Tuần ou Triệt, la tradition le juge moins grave.|旬か截が入ると軽いとされます。
Cung Mệnh không có chính tinh, phải mượn cung Thiên Di.|Mệnh has no major star and borrows from Thiên Di.|命宫无主星，借迁移宫。|명궁에 주성이 없어 천이궁에서 빌림.|Mệnh n’a pas d’étoile majeure et emprunte à Thiên Di.|命宮に主星がなく遷移宮から借りる。
Song Lộc|Double Lộc|双禄|쌍록|Double Lộc|双禄
Có duyên với tiền, kiếm được và giữ được nếu không dàn trải.|Good with money; earns and keeps it if not spread thin.|有财缘，不分散则能赚能守。|돈과 인연이 있고 흩지 않으면 벌고 지킵니다.|À l’aise avec l’argent s’il ne se disperse pas.|金運があり、手を広げすぎなければ稼いで守れます。
Lộc Tồn và Hóa Lộc cùng hội Mệnh.|Lộc Tồn and Hóa Lộc both reach Mệnh.|禄存与化禄同会命。|녹존과 화록이 명궁에 모임.|Lộc Tồn et Hóa Lộc réunis à Mệnh.|禄存と化禄が命に会う。
Lộc Mã|Lộc Mã|禄马|녹마|Lộc Mã|禄馬
Đi lại, đổi chỗ, mở rộng địa bàn thường ra cơ hội.|Travel, moving and expanding often bring chances.|走动、换地、扩展常有机会。|이동과 확장이 기회를 부릅니다.|Voyages, déplacements et expansion apportent des occasions.|移動や拡大が機会を生みます。
Thiên Mã gặp Lộc ở Mệnh và tam phương.|Thiên Mã meets Lộc around Mệnh.|天马会禄于命宫三方。|천마가 명궁 삼방에서 녹을 만남.|Thiên Mã rencontre Lộc autour de Mệnh.|天馬が命宮三方で禄に会う。
Tam Hóa hội Mệnh|Three Hóa at Mệnh|三化会命|삼화회명|Trois Hóa à Mệnh|三化会命
Đủ cơ hội, quyền hạn và danh tiếng. Đây là một trong các cách được đánh giá cao.|Opportunity, authority and reputation together. One of the most valued patterns.|机会、权力、名声兼备，属上等格局。|기회, 권한, 명성을 갖춘 높이 평가되는 격입니다.|Occasions, autorité et renom réunis. Une des meilleures configurations.|機会・権限・名声がそろう高評価の格局。
Hóa Lộc, Quyền, Khoa cùng hội.|Hóa Lộc, Quyền and Khoa meet.|化禄、权、科同会。|화록, 권, 과가 모임.|Hóa Lộc, Quyền et Khoa réunis.|化禄・権・科が会う。
Khôi Việt|Khôi Việt|魁钺|괴월|Khôi Việt|魁鉞
Hay được người trên nâng đỡ đúng lúc.|Often helped by seniors at the right moment.|常在关键时得上位者提携。|윗사람의 도움을 제때 받습니다.|Souvent aidé par des aînés au bon moment.|目上の助けを良い時に得ます。
Cả hai sao hội Mệnh.|Both stars reach Mệnh.|两星会命。|두 별이 명궁에 모임.|Les deux étoiles touchent Mệnh.|両星が命に会う。
Tả Hữu|Tả Hữu|左右|좌우|Tả Hữu|左右
Có người giúp việc, hợp làm tập thể và điều phối.|Has helpers; suits teamwork and coordination.|有人相助，适合团队与协调。|돕는 이가 있고 협업과 조율에 맞습니다.|Bien entouré ; travail d’équipe et coordination.|助け手があり、協働と調整に向きます。
Xương Khúc|Xương Khúc|昌曲|창곡|Xương Khúc|昌曲
Mạnh về học, viết, giấy tờ, trình bày.|Strong in study, writing, paperwork, presenting.|擅长学习、写作、文书、表达。|공부, 글, 서류, 발표에 강함.|Fort en études, écriture, dossiers, présentation.|学び、文章、書類、発表に強い。
Không Kiếp|Không Kiếp|空劫|공겁|Không Kiếp|空劫
Dễ được rồi mất nhanh. Cần quỹ dự phòng, hợp đồng rõ, tránh đầu cơ.|Easy come, easy go. Keep a reserve, clear contracts, no speculation.|得失皆快。需备用金、明确合同，忌投机。|쉽게 얻고 빨리 잃습니다. 비상금과 분명한 계약, 투기 금물.|Vite gagné, vite perdu. Réserve, contrats clairs, pas de spéculation.|得ても失いやすい。予備費と明確な契約、投機は避けて。
Kình Đà|Kình Đà|羊陀|양타|Kình Đà|羊陀
Đường đi gập ghềnh, hay phải làm lại. Bền chí thì nên việc.|A bumpy road with restarts. Persistence pays.|道路坎坷，常需重来。坚持则成。|길이 험하고 다시 하는 일이 많지만 끈기 있으면 이룹니다.|Chemin cahoteux, souvent à refaire. La persévérance paie.|道は険しくやり直しも多いが、粘れば成ります。
Hỏa Linh|Hỏa Linh|火铃|화령|Hỏa Linh|火鈴
Gặp Tham Lang thành cách bộc phát, lên nhanh nên cần biết dừng.|With Tham Lang it brings sudden rises; know when to stop.|遇贪狼成爆发格，升得快须知止。|탐랑을 만나 갑자기 오르니 멈출 줄 알아야 합니다.|Avec Tham Lang, ascension soudaine ; savoir s’arrêter.|貪狼に会えば急上昇、止め時を知ること。
Dễ nóng vội, căng thẳng. Cần nhịp nghỉ đều.|Prone to haste and stress. Needs regular rest.|易急躁紧张，需规律休息。|조급하고 긴장하기 쉬우니 규칙적으로 쉬세요.|Hâte et tension. Il faut un repos régulier.|せっかちで緊張しやすい。規則的な休息を。
Quý tinh giáp Mệnh|Helpful stars flank Mệnh|贵星夹命|귀성협명|Étoiles favorables de part et d’autre|貴星夾命
Hai bên có người đỡ đần.|Support on both sides.|左右有人扶持。|양옆에서 돕는 이가 있습니다.|Soutien des deux côtés.|両脇に支えがあります。
Cặp quý tinh nằm hai cung sát Mệnh.|The pair sits in the two palaces next to Mệnh.|一对贵星在命宫两侧。|귀성 한 쌍이 명궁 양옆에 있음.|La paire occupe les deux palais voisins.|貴星の対が命宮の両隣。
Sát tinh giáp Mệnh|Harsh stars flank Mệnh|煞星夹命|살성협명|Étoiles dures de part et d’autre|煞星夾命
Môi trường quanh mình hay gây áp lực. Cần giữ ranh giới rõ.|Your surroundings often press on you. Keep clear boundaries.|周围环境常有压力，需守界限。|주변이 압박을 주니 경계를 분명히 하세요.|L’entourage met la pression. Gardez des limites claires.|周囲が圧力をかけがち。境界をはっきりと。
Cặp sát tinh nằm hai cung sát Mệnh.|The harsh pair sits next to Mệnh.|一对煞星在命宫两侧。|살성 한 쌍이 명궁 양옆에 있음.|La paire dure occupe les palais voisins.|煞星の対が命宮の両隣。
Lộc Tồn thủ Mệnh|Lộc Tồn in Mệnh|禄存守命|녹존수명|Lộc Tồn à Mệnh|禄存守命
Chắc tay với tiền, tự lực.|Careful with money, self-reliant.|理财稳，自力更生。|돈에 야무지고 자립적.|Prudent avec l’argent, autonome.|お金に堅実で自立的。
Lộc Tồn nằm ngay cung Mệnh.|Lộc Tồn sits in Mệnh.|禄存在命宫。|녹존이 명궁에 있음.|Lộc Tồn est à Mệnh.|禄存が命宮にある。
Tuổi trẻ thường chậm hoặc đổi hướng, về sau ổn hơn.|A slow or shifting youth, steadier later.|年轻时较慢或转向，后来较稳。|젊을 때 더디거나 방향이 바뀌고 뒤에 안정됩니다.|Jeunesse lente ou changeante, puis plus stable.|若い頃は遅いか方向転換、後に安定します。
Tuần Triệt đóng ngay cung Mệnh.|Tuần or Triệt sits in Mệnh.|旬截在命宫。|순절이 명궁에 있음.|Tuần ou Triệt est à Mệnh.|旬截が命宮にある。
Không có cách cục nổi bật|No notable pattern|无突出格局|두드러진 격국 없음|Aucune configuration notable|目立つ格局なし
So sánh 12 cung|Compare the 12 palaces|十二宫比较|12궁 비교|Comparer les 12 palais|12宮の比較
Phát huy trước|Build on first|优先发挥|먼저 살릴 것|À développer d’abord|まず伸ばす
Cần giữ|Take care of|需守住|지킬 것|À préserver|守るべきもの
Điểm so với mặt bằng chung, 50 là trung bình. Có sao tốt ở nhiều cung không có nghĩa là không phải cố gắng.|Scores are relative; 50 is average. Good stars do not replace effort.|分数为相对值，50为平均。多宫有吉星不代表不需努力。|점수는 상대값이며 50이 평균입니다. 좋은 별이 많아도 노력이 필요합니다.|Notes relatives ; 50 est la moyenne. De bonnes étoiles ne dispensent pas d’effort.|点数は相対値で50が平均。吉星が多くても努力は必要です。
Âm lịch, can chi, vị trí an sao theo quy tắc. Đã đối chiếu 468 lá số ngẫu nhiên với một phần mềm tử vi độc lập, các sao chung quy tắc đều khớp.|Lunar calendar, stems and branches, star positions by rule. # random charts were checked against independent software; all stars with shared rules matched.|农历、干支、按规则安星。已用#个随机命盘与独立软件核对，规则相同的星全部一致。|음력, 간지, 규칙에 따른 별 위치. 무작위 명반 #개를 독립 프로그램과 대조해 규칙이 같은 별은 모두 일치했습니다.|Calendrier lunaire, troncs et branches, position des étoiles. # thèmes aléatoires comparés à un logiciel indépendant : concordance totale.|旧暦、干支、規則による星の配置。無作為の命盤#件を独立ソフトと照合し、規則が同じ星はすべて一致。
Hỏa Tinh, Linh Tinh, Khôi Việt và Tứ Hóa của tuổi Canh, Thiên Quý, Thiên Trù, độ sáng của sao, cách chấm điểm. App theo Nam phái Việt Nam.|Hỏa Tinh, Linh Tinh, Khôi Việt and Tứ Hóa for Canh years, Thiên Quý, Thiên Trù, star brightness, scoring. The app follows the southern Vietnamese school.|火星、铃星、庚年魁钺与四化、天贵、天厨、星曜亮度、评分方式。本应用依越南南派。|화성, 영성, 경년의 괴월과 사화, 천귀, 천주, 별의 밝기, 점수 방식. 앱은 베트남 남파를 따릅니다.|Hỏa Tinh, Linh Tinh, Khôi Việt et Tứ Hóa des années Canh, Thiên Quý, Thiên Trù, éclat, notation. L’application suit l’école vietnamienne du Sud.|火星、鈴星、庚年の魁鉞と四化、天貴、天厨、星の明るさ、採点法。本アプリはベトナム南派に従います。
Việc sao nói đúng tính cách hay tương lai. Thử nghiệm mù đôi của Carlson trên tạp chí Nature năm 1985 cho thấy các nhà chiêm tinh phương Tây ghép lá số với tính cách không hơn đoán ngẫu nhiên. Tử vi chưa có bằng chứng tốt hơn.|That stars reveal character or the future. Carlson’s double-blind test in Nature (#) found Western astrologers matched charts to people no better than chance. Tử vi has no better evidence.|星曜能说准性格或未来。Carlson 于#年在《自然》发表的双盲实验显示，西方占星师配对命盘与性格不优于随机。紫微斗数也没有更好的证据。|별이 성격이나 미래를 맞힌다는 것. #년 네이처에 실린 칼슨의 이중맹검 실험에서 서양 점성가의 짝짓기는 우연과 같았습니다. 자미두수도 더 나은 증거가 없습니다.|Que les étoiles disent le caractère ou l’avenir. Le test en double aveugle de Carlson (Nature, #) n’a pas fait mieux que le hasard. Le tử vi n’a pas de meilleure preuve.|星が性格や未来を当てること。#年ネイチャー誌のカールソンの二重盲検では西洋占星術師の照合は偶然と同程度でした。紫微斗数にもそれ以上の証拠はありません。
Dùng lá số để tự soi lại mình. Quyết định tiền bạc, sức khỏe, hôn nhân cần dựa trên dữ kiện thật.|Use the chart for self-reflection. Base decisions on money, health and marriage on real facts.|命盘用于自省。金钱、健康、婚姻的决定应依据事实。|명반은 자신을 돌아보는 데 쓰세요. 돈, 건강, 결혼은 사실에 근거해 결정하세요.|Servez-vous du thème pour réfléchir. Argent, santé, mariage : décidez sur des faits.|命盤は自省のために。お金・健康・結婚は事実に基づいて決めてください。
Sao nâng đỡ|Supporting stars|扶助之星|돕는 별|Étoiles d’appui|支える星
Sao cản trở|Hindering stars|阻碍之星|막는 별|Étoiles d’obstacle|妨げる星
Tam phương tứ chính|Opposite and trine palaces|三方四正|삼방사정|Palais opposé et trigones|三方四正
Chính tinh (cung trống, mượn cung đối diện)|Major stars (empty palace, borrowed from the opposite one)|主星（空宫，借对宫）|주성 (빈 궁, 대궁에서 빌림)|Étoiles majeures (palais vide, empruntées en face)|主星（空宮、対宮から借りる）
Sao ở hãm địa nên mặt yếu lộ rõ hơn, cần chủ động bù đắp.|The star is dim, so its weak side shows; compensate actively.|星落陷，弱点较明显，需主动弥补。|별이 함지에 있어 약점이 드러나니 스스로 보완하세요.|L’étoile est faible : ses défauts ressortent, compensez.|星が陥落で弱みが出やすい。自ら補って。
Sao sáng nên mặt tốt dễ phát huy.|The star is bright, so its good side comes easily.|星明亮，优点易发挥。|별이 밝아 장점이 잘 드러납니다.|L’étoile brille : ses qualités s’expriment aisément.|星が明るく長所が出やすい。
Vì là sao mượn nên ảnh hưởng nhẹ hơn.|As a borrowed star, its effect is lighter.|因是借星，影响较轻。|빌린 별이라 영향이 약합니다.|Étoile empruntée : effet plus léger.|借りた星なので影響は軽め。
Được chiếu tốt|Helpful aspects|得吉照|좋은 비춤|Bons aspects|良い照らし
Bị chiếu xấu|Harsh aspects|受凶照|나쁜 비춤|Aspects durs|悪い照らし
Với cung có sao hãm hoặc cung trống, Tuần Triệt thường được coi là bớt xấu.|In a palace with dim or no major stars, Tuần and Triệt are seen as softening.|宫中星落陷或空宫时，旬截常被视为减凶。|별이 어둡거나 빈 궁에서는 순절이 나쁨을 덜어 준다고 봅니다.|Dans un palais faible ou vide, Tuần et Triệt adoucissent.|星が陥落か空宮なら、旬截は凶を和らげるとされます。
Mặt tốt đến chậm hoặc phải làm lại một lần rồi mới bền.|Good results come late or only after a restart.|好处来得晚，或需重来一次才稳固。|좋은 일이 늦거나 한 번 다시 해야 오래갑니다.|Le bon vient tard, ou après un nouveau départ.|良い面は遅いか、一度やり直して続きます。
Triệt thường được cho là mạnh trước tuổi 30.|Triệt is said to be stronger before age #.|截在#岁前较强。|절은 #세 이전에 강하다고 합니다.|Triệt serait plus fort avant # ans.|截は#歳前に強いとされます。
Tính từ đại vận, tiểu hạn, cung Thái Tuế và 13 lưu tinh trong lá số.|Based on the ten-year period, yearly palace, Thái Tuế and # yearly stars.|依据大限、小限、太岁宫和#颗流曜。|대운, 소한, 태세궁과 유성 #개로 계산합니다.|D’après la décennie, le palais de l’année, Thái Tuế et # étoiles annuelles.|大限、小限、太歳宮と流曜#個から計算。
Ba lớp vận của năm|Three layers of the year|当年三层运势|올해 운의 세 층|Trois niveaux de l’année|今年の三層の運
Chưa vào đại vận.|First ten-year period not started.|尚未入大限。|아직 대운에 들지 않음.|Première décennie non commencée.|まだ大限に入っていません。
Lưu tinh trong năm|Stars of the year|当年流曜|올해의 유성|Étoiles de l’année|今年の流曜
Đại vận cả đời|Ten-year periods of life|一生大限|평생 대운|Décennies de la vie|一生の大限
Điểm ở đây tính theo tử vi, nên khác điểm ở mục Vận hạn năm, vốn tính theo sao chiếu mệnh và bát tự.|These scores use Tử vi, so they differ from Year fortune, which uses the yearly star and the four pillars.|此处按紫微计分，与“年运”（按照命星和八字）不同。|이 점수는 자미두수 기준이라 연운(명성·사주 기준)과 다릅니다.|Ces notes suivent le tử vi et diffèrent de la fortune annuelle, fondée sur l’étoile de l’année et les piliers.|ここの点数は紫微斗数によるもので、年運（星と四柱）とは異なります。
Bát trạch: hướng với tuổi gia chủ|Eight Mansions: facing and the owner’s birth year|八宅：朝向与宅主|팔택: 방향과 집주인|Huit demeures : façade et propriétaire|八宅：向きと家主
Trạch mệnh: người với nhà|House and person|宅命：人与宅|택명: 사람과 집|Maison et personne|宅命：人と家
Người và nhà cùng nhóm Đông hoặc Tây tứ.|Person and house are in the same East or West group.|人与宅同属东四或西四。|사람과 집이 같은 동사·서사 무리입니다.|Personne et maison du même groupe Est ou Ouest.|人と家が同じ東四か西四。
Người và nhà khác nhóm. Phái Bát trạch khuyên bù bằng hướng giường, bếp, bàn làm việc.|Different groups. This school advises compensating with the bed, stove and desk.|人与宅不同组。八宅派建议以床、灶、书桌朝向弥补。|무리가 다릅니다. 팔택파는 침대, 부엌, 책상 방향으로 보완하라고 합니다.|Groupes différents. L’école conseille de compenser par le lit, la cuisine et le bureau.|組が異なります。八宅派は寝台・台所・机の向きで補うよう勧めます。
Huyền không: cách cục của nhà|Flying stars: pattern of the house|玄空：宅之格局|현공: 집의 격국|Étoiles volantes : configuration|玄空：家の格局
Có Phục Ngâm nên giảm bớt phần tốt.|Phục Ngâm reduces the good side.|有伏吟，吉减。|복음이 있어 좋음이 줄어듭니다.|Phục Ngâm réduit le bon côté.|伏吟で吉が減ります。
Có Phản Ngâm nên giảm bớt phần tốt.|Phản Ngâm reduces the good side.|有反吟，吉减。|반음이 있어 좋음이 줄어듭니다.|Phản Ngâm réduit le bon côté.|反吟で吉が減ります。
Đang là sao vượng, lợi tài lộc.|The prosperous star now; good for wealth.|当旺之星，利财。|지금 왕성한 별로 재물에 이롭습니다.|Étoile prospère actuelle, bonne pour l’argent.|今の旺星、財に有利。
Là sinh khí, sao sắp vượng.|A rising star, soon prosperous.|生气星，即将当旺。|곧 왕성해질 생기성입니다.|Étoile montante, bientôt prospère.|生気の星、まもなく旺。
Vị trí trên la kinh|Position on the compass|罗经位置|나경 위치|Position sur la boussole|羅盤上の位置
Sai vài độ là đổi kết quả. Đo lại nhiều lần; nhà kiêm hướng còn có cách tính thế quái mà app chưa áp dụng.|A few degrees change the result. Measure several times; mixed facings have a replacement method the app does not use.|差几度结果就变。请多测几次；兼向另有替卦算法，本应用未采用。|몇 도만 달라도 결과가 바뀝니다. 여러 번 재세요. 겸향의 체괘법은 앱에 없습니다.|Quelques degrés changent tout. Mesurez plusieurs fois ; la méthode des façades mixtes n’est pas appliquée.|数度で結果が変わります。何度も測ってください。兼向の替卦法は未対応です。
Khí hậu thực tế miền Bắc|Real climate of northern Vietnam|越南北部实际气候|베트남 북부의 실제 기후|Climat réel du Nord du Vietnam|ベトナム北部の実際の気候
Thuận lợi|Favourable|有利|유리함|Favorable|良好
Cần xử lý|Needs attention|需处理|조치 필요|À traiter|対処が必要
Chỉ có hiệu lực trong năm.|Valid for this year only.|仅当年有效。|그해에만 해당합니다.|Valable cette année seulement.|その年のみ有効。
Số trái là sơn tinh (người, sức khỏe), số phải là hướng tinh (tiền bạc). Phía trên là hướng Nam theo lối vẽ cổ.|Left number: mountain star (people, health). Right: facing star (money). South is at the top, as in old charts.|左为山星（人、健康），右为向星（财）。依古法上方为南。|왼쪽은 산성(사람, 건강), 오른쪽은 향성(돈). 옛 방식대로 위가 남쪽입니다.|À gauche l’étoile montagne (personnes, santé), à droite l’étoile façade (argent). Le Sud est en haut.|左は山星（人・健康）、右は向星（財）。古い描き方で上が南。
Cửa chính, phòng khách, bàn làm việc|Main door, living room, desk|大门、客厅、书桌|현관, 거실, 책상|Entrée, salon, bureau|玄関、居間、机
Phòng ngủ, phòng làm việc|Bedroom, study|卧室、书房|침실, 서재|Chambre, bureau|寝室、書斎
Phòng ăn, cầu thang, phòng phụ|Dining room, stairs, spare room|餐厅、楼梯、副房|식당, 계단, 보조방|Salle à manger, escalier, pièce annexe|食堂、階段、予備室
Kho, nhà vệ sinh, để yên tĩnh|Storage, toilet, keep quiet|储藏、卫生间、保持安静|창고, 화장실, 조용히 두기|Rangement, toilettes, au calme|物置、トイレ、静かに
Tránh động thổ, khoan đục lớn|Avoid digging and heavy drilling|避免动土、大钻凿|땅파기와 큰 공사를 피할 것|Éviter creusement et gros perçages|掘削や大きな工事を避ける
Khu có sao tốt trong năm|Areas with good stars this year|当年吉星方位|올해 좋은 별의 구역|Zones favorables cette année|今年の吉星の区域
Ánh sáng, gió, chống nóng, chống ẩm.|Light, air, protection from heat and damp.|采光、通风、防热、防潮。|빛, 바람, 더위와 습기 막기.|Lumière, air, protection contre chaleur et humidité.|採光、風通し、暑さと湿気対策。
An toàn|Safety|安全|안전|Sécurité|安全
điện, thoát hiểm, gas, chống thấm.|wiring, escape routes, gas, waterproofing.|电路、逃生、燃气、防水。|전기, 비상구, 가스, 방수.|électricité, évacuation, gaz, étanchéité.|電気、避難路、ガス、防水。
Hướng bàn làm việc, đầu giường|Desk and bedhead direction|书桌、床头朝向|책상과 침대 머리 방향|Orientation du bureau et de la tête de lit|机と枕の向き
theo hướng tốt của bạn|use your good directions|按您的吉方|나의 좋은 방향으로|selon vos bonnes directions|あなたの吉方位に
Hướng kém hợp|Poor facing|朝向不合|맞지 않는 방향|Façade peu favorable|合わない向き
đổi vị trí cửa phụ, bàn, giường, dùng sảnh đệm hoặc cây xanh trước. Không cần mua vật phẩm đắt tiền.|change the side door, desk or bed, use a buffer hall or plants first. No need for costly objects.|先调整侧门、书桌、床，或用玄关、绿植。无需购买昂贵物品。|먼저 옆문, 책상, 침대를 옮기거나 현관과 식물을 쓰세요. 비싼 물건은 필요 없습니다.|déplacez d’abord porte secondaire, bureau ou lit, ajoutez un sas ou des plantes. Inutile d’acheter des objets chers.|まず勝手口・机・寝台を動かし、玄関や植物を使って。高価な品は不要です。
Số độ, 24 sơn, nắng gió theo hướng tại miền Bắc.|Degrees, # mountains, sun and wind by direction in the north.|度数、#山、北部各方位的日照与风。|도수, #산, 북부의 방향별 햇빛과 바람.|Degrés, # montagnes, soleil et vent au Nord.|度数、#山、北部の方位別の日差しと風。
Bát trạch và Huyền không có thể cho kết quả ngược nhau. Lấy năm xây, năm vào ở hay năm sửa để tính vận cũng còn tranh cãi. App chưa tính thế quái và cảnh quan xung quanh.|The two schools may disagree. Which year sets the period (built, moved in, renovated) is also debated. The app ignores replacement charts and surroundings.|八宅与玄空结果可能相反。以建造、入住还是装修年定运仍有争议。本应用未计替卦与周边环境。|팔택과 현공의 결과가 반대일 수 있습니다. 운을 정하는 해(건축, 입주, 수리)도 논쟁이 있습니다. 체괘와 주변 환경은 계산하지 않습니다.|Les deux écoles peuvent se contredire. L’année de référence (construction, emménagement, travaux) est débattue. Ni façades mixtes ni environnement ne sont calculés.|八宅と玄空は逆の結果になることがあります。建築年・入居年・改修年のどれで運を決めるかも議論があります。替卦と周囲の環境は計算しません。
Việc hướng nhà quyết định tài lộc hay vận mệnh. Đừng bán nhà, phá nhà hay vay tiền chỉ vì kết quả này.|That a house’s facing decides wealth or fate. Do not sell, demolish or borrow because of this result.|房屋朝向决定财运或命运。切勿仅因此结果卖房、拆房或借钱。|집 방향이 재물이나 운명을 정한다는 것. 이 결과만으로 집을 팔거나 허물거나 빚지지 마세요.|Que l’orientation décide de la richesse ou du destin. Ne vendez, ne démolissez, n’empruntez pas pour cela.|家の向きが財や運命を決めること。この結果だけで家を売る、壊す、借金するのはやめてください。
Đứng giữa mặt chính của nhà, lưng quay vào nhà, mặt nhìn thẳng ra ngoài. Với chung cư, nhiều thầy lấy mặt có ban công, cửa sổ lớn; người khác lấy cửa ra vào. Nên xem cả hai.|Stand at the centre of the front with your back to the house, looking straight out. For flats, many use the balcony or large-window side, others the entrance. Check both.|站在房屋正面中央，背对房屋，面朝外。公寓多取阳台或大窗一面，也有人取入户门，建议都看。|집 정면 가운데 서서 집을 등지고 밖을 보세요. 아파트는 발코니나 큰 창 쪽을 보는 이가 많고 현관을 보는 이도 있으니 둘 다 보세요.|Placez-vous au centre de la façade, dos à la maison, regard droit devant. En appartement, on prend le côté balcon ou la porte d’entrée : vérifiez les deux.|家の正面中央に立ち、家を背にまっすぐ外を見ます。集合住宅ではバルコニーや大窓側を取る人と玄関を取る人がいるので両方見てください。
La bàn chỉ Bắc từ, đúng thông lệ la kinh. Ở Việt Nam Bắc từ lệch Bắc thật khoảng 1–2 độ. Cảm biến điện thoại thường sai vài độ; trước khi xây nhà nên đo bằng la kinh hoặc xem bản đồ địa chính.|The compass shows magnetic north, as tradition requires. In Vietnam it differs from true north by about #–# degrees. Phone sensors are often off by a few degrees; before building, use a real compass or the land map.|指南针指磁北，符合罗经惯例。越南磁北与真北相差约#–#度。手机传感器常有几度误差，建房前请用罗盘或查地籍图。|나침반은 관례대로 자북을 가리킵니다. 베트남에서 진북과 약 #–#도 차이 납니다. 휴대폰 센서는 몇 도 틀릴 수 있으니 집을 짓기 전에는 나경이나 지적도를 확인하세요.|La boussole indique le nord magnétique, comme le veut l’usage. Au Vietnam, l’écart avec le nord vrai est d’environ #–# degrés. Le capteur du téléphone se trompe de quelques degrés ; avant de construire, utilisez une vraie boussole ou le cadastre.|磁北を示します（羅盤の慣例どおり）。ベトナムでは真北と約#–#度の差。スマホのセンサーは数度ずれることが多いので、建築前は羅盤か地籍図で確認を。
Giáo hội Phật giáo Việt Nam nói dâng sao giải hạn không phải nghi lễ của đạo Phật và khuyên làm việc thiện, sống tốt. Ai dọa hạn nặng để thu tiền thì nên tránh xa.|The Vietnam Buddhist Sangha says star offerings are not a Buddhist rite and advises good deeds. Stay away from anyone who frightens you to take money.|越南佛教教会表示祭星解厄并非佛教仪式，劝人行善。以厄运恐吓收钱者应远离。|베트남 불교 교단은 별 제사가 불교 의식이 아니라며 선행을 권합니다. 액운으로 겁주며 돈을 받는 사람은 멀리하세요.|L’Église bouddhique du Vietnam dit que ces offrandes aux étoiles ne sont pas bouddhiques et conseille de bien agir. Fuyez ceux qui font peur pour de l’argent.|ベトナム仏教教会は、星祭りの厄払いは仏教儀礼ではないとし、善行を勧めています。脅してお金を取る人からは離れてください。
Nhóm nghề hợp theo lá số|Job groups matching the chart|命盘适合的职业|명반에 맞는 직업군|Métiers selon le thème|命盤に合う職種
Ba hướng nên xem trước|Three directions to consider first|优先考虑的三个方向|먼저 볼 세 방향|Trois pistes à examiner|まず見る三つの方向
điểm nền|base score|基础分|기본 점수|score de base|基礎点
Cách làm việc|Way of working|工作方式|일하는 방식|Façon de travailler|働き方
So sánh lựa chọn công việc|Compare job options|比较工作选择|일자리 비교|Comparer des emplois|仕事の選択肢を比較
Chấm từ 1 đến 5 theo thực tế. Bảng này không dùng tử vi, nên đáng tin hơn khi quyết định.|Score # to # from the facts. This table uses no astrology, so it is more reliable for deciding.|按实际打#到#分。此表不用紫微，决策时更可靠。|사실대로 #~#점을 매기세요. 점술을 쓰지 않아 결정에 더 믿을 만합니다.|Notez de # à # selon les faits. Sans astrologie, ce tableau est plus fiable pour décider.|事実に基づき#～#点で採点。占いを使わないので決断にはより確かです。
Bạn đang ở tình huống nào?|What is your situation?|您目前的情况？|지금 어떤 상황인가요?|Quelle est votre situation ?|今の状況は？
Ngày hợp để phỏng vấn, nhận việc|Good days for interviews and starting work|适合面试、入职的日子|면접·입사에 좋은 날|Bons jours pour entretien et prise de poste|面接・入社に良い日
Trong 45 ngày tới. Nếu nhà tuyển dụng đã hẹn ngày khác thì cứ đi, đừng dời vì ngày xấu.|In the next # days. If the employer set another day, just go; do not move it.|未来#天内。若招聘方已定其他日子，照常前往，不要改期。|앞으로 #일 안. 회사가 다른 날을 잡았다면 그대로 가세요.|Dans les # prochains jours. Si l’employeur a fixé une autre date, allez-y.|今後#日間。採用側が別の日を指定したら、そのまま行ってください。
Nên tiến|Move forward|宜进|나아가세요|Avancez|進む時
Tiến có chọn lọc|Move forward selectively|有选择地前进|골라서 나아가기|Avancer avec discernement|選んで進む
Giữ chắc rồi mới tiến|Consolidate first|先稳后进|다진 뒤 나아가기|Consolider d’abord|固めてから進む
Hướng tốt của bạn|Your good directions|您的吉方|나의 좋은 방향|Vos bonnes directions|あなたの吉方位
Hợp hướng bàn làm việc, cửa chính, đi gặp đối tác.|For the desk, main door, meeting partners.|宜书桌、大门、见客户。|책상, 현관, 거래처 만남에 좋음.|Pour le bureau, l’entrée, les rendez-vous.|机、玄関、商談に。
Hợp đầu giường, bếp, nghỉ dưỡng.|For the bedhead, kitchen, rest.|宜床头、厨房、休养。|침대 머리, 부엌, 휴식에 좋음.|Pour la tête de lit, la cuisine, le repos.|枕、台所、休養に。
Hợp phòng khách, phòng ngủ vợ chồng, ký kết.|For the living room, couple’s bedroom, signing.|宜客厅、主卧、签约。|거실, 부부 침실, 계약에 좋음.|Pour le salon, la chambre du couple, les signatures.|居間、夫婦の寝室、契約に。
Hợp bàn học, bàn thờ, việc cần yên tĩnh.|For study, the altar, quiet tasks.|宜书桌、祭坛、需安静之事。|공부, 제단, 조용한 일에 좋음.|Pour l’étude, l’autel, le calme.|勉強机、祭壇、静かな作業に。
Nên tránh đặt chỗ ngồi, cửa chính|Avoid for seats and the main door|避免座位、大门|자리와 현관을 피할 방향|À éviter pour siège et entrée|席や玄関を避ける方位
Mở la bàn|Open compass|打开指南针|나침반 열기|Ouvrir la boussole|羅盤を開く
Ngày hợp để khởi sự|Good days to start things|适合开始的日子|시작하기 좋은 날|Bons jours pour commencer|事を始めるのに良い日
Sáu năm tới|Next six years|未来六年|앞으로 6년|Six prochaines années|今後6年
Điểm thấp không có nghĩa là sẽ gặp chuyện xấu. Coi đây là lời nhắc để kiểm tra trước.|A low score does not mean bad things will happen. Take it as a reminder to check.|低分不代表会出事，只当作提前检查的提醒。|점수가 낮다고 나쁜 일이 생기는 것은 아닙니다. 미리 살피라는 알림입니다.|Une note basse n’annonce pas de malheur. C’est un rappel pour vérifier.|低い点は悪いことが起きる意味ではありません。事前確認の合図です。
Dấu hiệu sớm|Early signs|早期迹象|초기 징후|Signes précoces|早めの兆し
Làm trước để tránh|Do first to avoid it|提前预防|미리 할 일|À faire en prévention|先にして避ける
Nếu đã xảy ra|If it has happened|若已发生|이미 생겼다면|Si c’est arrivé|起きてしまったら
Các mặt còn lại|Other areas|其他方面|나머지 분야|Autres domaines|その他の面
Số khẩn cấp|Emergency numbers (Vietnam)|紧急电话（越南）|긴급 번호 (베트남)|Numéros d’urgence (Vietnam)|緊急番号（ベトナム）
Công an|Police|公安|경찰|Police|警察
Cứu hỏa|Fire|消防|소방|Pompiers|消防
Cấp cứu|Ambulance|急救|구급|Urgences|救急
Tìm kiếm cứu nạn|Search and rescue|搜救|수색 구조|Recherche et sauvetage|捜索救助
Bảo vệ trẻ em|Child protection|儿童保护|아동 보호|Protection de l’enfance|児童保護
Phòng tránh|Prevent|防范|예방|Éviter|予防
Mời người nhà vào sự kiện qua|Invite family to an event through|通过以下方式邀请家人参加活动：|가족을 일정에 초대:|Invitez la famille à un événement via|家族を予定に招待：
Mỗi người nhận lời mời và nhắc việc trên máy của họ, dùng được cả Android và iPhone.|Everyone gets the invitation and reminder on their own phone, Android or iPhone.|每人在自己的手机上收到邀请和提醒，Android 与 iPhone 均可。|각자 자기 기기에서 초대와 알림을 받으며 안드로이드와 아이폰 모두 됩니다.|Chacun reçoit l’invitation et le rappel sur son appareil, Android ou iPhone.|各自の端末で招待と通知を受け取れます。AndroidもiPhoneも可。
Mở sự kiện, bấm|Open the event, tap|打开活动，点|일정을 열고 누르기:|Ouvrez l’événement, touchez|予定を開き、押す：
Chọn|Choose|选择|선택:|Choisissez|選ぶ：
Google mở ra với tên, ngày và email đã điền sẵn.|Google opens with the name, date and emails filled in.|Google 打开时名称、日期、邮箱已填好。|구글이 이름, 날짜, 이메일이 채워진 채 열립니다.|Google s’ouvre avec nom, date et e-mails remplis.|名前・日付・メールが入った状態でGoogleが開きます。
Bấm|Tap|点|누르기:|Touchez|押す：
rồi|then|然后点|그다음|puis|次に
Gửi|Send|发送|보내기|Envoyer|送信
lời mời|the invitation|邀请|초대장|l’invitation|招待状
App không tự gửi thay bạn. Sửa hoặc xóa sự kiện trong Lịch Ta không tự đổi bên Google Lịch.|The app never sends for you. Editing or deleting in Lịch Ta does not change Google Calendar.|应用不会代您发送。在 Lịch Ta 中修改或删除不会同步到 Google 日历。|앱이 대신 보내지 않습니다. Lịch Ta에서 고치거나 지워도 구글 캘린더는 바뀌지 않습니다.|L’application n’envoie rien à votre place. Modifier ou supprimer ici ne change pas Google Agenda.|アプリが代わりに送ることはありません。Lịch Taでの変更や削除はGoogleカレンダーに反映されません。
Làm một lần trên máy tính, sau đó cả nhà cùng xem và cùng sửa.|Do it once on a computer, then the whole family can view and edit.|在电脑上设置一次，全家即可查看和编辑。|컴퓨터에서 한 번만 하면 온 가족이 보고 고칠 수 있습니다.|À faire une fois sur ordinateur, puis toute la famille voit et modifie.|パソコンで一度設定すれば、家族全員が見て編集できます。
Mở calendar.google.com. Cạnh|Open calendar.google.com. Next to|打开 calendar.google.com。在|calendar.google.com을 열고 옆에서:|Ouvrez calendar.google.com. À côté de|calendar.google.comを開き、次の横：
Lịch khác|Other calendars|其他日历|다른 캘린더|Autres agendas|他のカレンダー
bấm dấu|tap|旁点|누르기|touchez|押す
chọn|choose|选择|선택|choisissez|選ぶ
Tạo lịch mới|Create new calendar|创建新日历|새 캘린더 만들기|Créer un agenda|新しいカレンダーを作成
đặt tên "Gia đình"|name it “Family”|命名为“家庭”|이름을 "가족"으로|nommez-le « Famille »|「家族」と名付ける
Vào|Go to|进入|들어가기:|Allez dans|開く：
của lịch đó, phần chia sẻ với người cụ thể, thêm email người nhà và cho quyền thay đổi sự kiện.|of that calendar, share with specific people, add family emails and allow changes to events.|，在“与特定人员共享”中添加家人邮箱并允许更改活动。|에서 특정 사용자와 공유에 가족 이메일을 넣고 일정 변경을 허용하세요.|de cet agenda, partage avec des personnes : ajoutez les e-mails et autorisez les modifications.|そのカレンダーの「特定のユーザーと共有」に家族のメールを追加し、予定の変更を許可。
Kéo xuống phần|Scroll down to|向下滚动到|아래로 내려|Descendez jusqu’à|下へ進み
Tích hợp lịch|Integrate calendar|集成日历|캘린더 통합|Intégrer l’agenda|カレンダーの統合
chép|copy|复制|복사:|copiez|コピー：
ID lịch|Calendar ID|日历 ID|캘린더 ID|ID de l’agenda|カレンダーID
và dán vào ô mã lịch chung ở trên.|and paste it into the shared calendar box above.|并粘贴到上方共享日历栏。|를 위의 공유 캘린더 칸에 붙여 넣으세요.|et collez-le dans le champ ci-dessus.|を上の共有カレンダー欄に貼り付けます。
Bài do app soạn theo khung khấn truyền thống|Text written by the app on the traditional pattern|文稿由本应用按传统格式编写|앱이 전통 형식에 따라 쓴 글입니다|Texte rédigé par l’application selon la forme traditionnelle|本アプリが伝統的な形式で作成
Nhà bạn có bài riêng thì nên theo bài đó|If your family has its own text, use that|若您家有自己的祷文，请以其为准|집안에 따로 있으면 그것을 따르세요|Si votre famille a son texte, suivez-le|家に独自の文があればそれに従ってください
Nhà không theo đạo Phật có thể bỏ câu niệm Phật ở đầu và cuối bài|Non-Buddhist families may omit the Buddhist lines at the start and end|非佛教家庭可省略首尾念佛句|불교가 아니면 처음과 끝의 염불을 빼도 됩니다|Les familles non bouddhistes peuvent omettre les invocations du début et de la fin|仏教でない家は冒頭と末尾の念仏を省いて構いません
Người nằm dưới mộ|Person buried|墓中故人|묘의 고인|Défunt|埋葬された方
Người được giỗ|Person remembered|所祭故人|기일의 고인|Défunt honoré|供養する方
Bánh dày|Round rice cakes|糍粑|찰떡 바인자이|Gâteau de riz rond|丸餅
Đây là cách bày theo câu "Đông bình, Tây quả". Mâm cơm đặt ở bàn thấp phía trước.|This follows the saying “vase to the east, fruit to the west”. The food tray sits on a lower table in front.|依“东瓶西果”摆放。饭菜放在前方矮桌上。|"동쪽 꽃병, 서쪽 과일"에 따른 배치입니다. 음식상은 앞의 낮은 상에 놓습니다.|Selon le dicton « vase à l’est, fruits à l’ouest ». Le repas se place sur une table basse devant.|「東に花瓶、西に果物」による配置。食事は手前の低い台に置きます。
Lễ tết theo âm lịch của người Việt|Lunar festivals of the Vietnamese|越南人的农历节日|베트남의 음력 명절|Fêtes lunaires des Vietnamiens|ベトナムの旧暦の祭日
Ngày lễ, ngày kỷ niệm theo dương lịch|Solar-calendar holidays and memorial days|公历节日与纪念日|양력 명절과 기념일|Fêtes et commémorations du calendrier solaire|新暦の祝日と記念日
Lễ hội tiêu biểu của các vùng và các dân tộc|Notable festivals of regions and ethnic groups|各地区各民族代表性节庆|지역과 민족의 대표 축제|Fêtes marquantes des régions et des ethnies|各地域・民族の代表的な祭り
Ngày hội có thể thay đổi, nên hỏi địa phương trước khi đi|Dates may change; check locally before going|日期可能变动，请先咨询当地|날짜가 바뀔 수 있으니 가기 전에 현지에 확인하세요|Les dates peuvent changer ; vérifiez sur place|日程は変わることがあるので現地で確認を
Bấm vào từng ngày để xem giải thích và cách chuẩn bị|Tap a day for its meaning and how to prepare|点击每个节日查看说明与准备|각 날을 눌러 뜻과 준비를 보세요|Touchez un jour pour l’explication et les préparatifs|各日を押すと説明と準備が見られます
Ngày cuối tháng Chạp|Last day of the last lunar month|腊月最后一天|섣달 마지막 날|Dernier jour du 12e mois lunaire|旧暦12月の末日
Lễ giao thừa|New Year’s Eve rite|除夕祭礼|섣달그믐 제례|Rite du réveillon|大晦日の儀式
Lễ hội của 54 dân tộc, 34 tỉnh thành|Festivals of # ethnic groups, # provinces|#个民族、#个省市的节庆|#개 민족, #개 지방의 축제|Fêtes de # ethnies et # provinces|#民族・#省市の祭り
Ngày Văn hóa Việt Nam 24/11 được nghỉ từ 2026, ngày 27/7 từ 2027. Tết Nguyên đán nghỉ 5 ngày, Quốc khánh nghỉ 2 ngày; ngày nghỉ liền kề và nghỉ bù theo thông báo hằng năm. Các năm sau có thể đổi theo luật.|Culture Day (#/#) is a day off from #, and #/# from #. Tết has # days off, National Day #; bridge days are announced yearly. Later years may change by law.|越南文化日（$2月$1日）自$3年起放假，$5月$4日自$6年起放假。春节放假$7天，国庆$8天；调休按每年通知。以后可能依法变动。|베트남 문화의 날($2월 $1일)은 $3년부터, $5월 $4일은 $6년부터 휴일입니다. 설 $7일, 국경일 $8일 휴무이며 대체휴일은 매년 공고됩니다. 이후 법에 따라 바뀔 수 있습니다.|Le Jour de la culture (#/#) est férié dès #, le #/# dès #. Têt : # jours, fête nationale : # jours ; ponts annoncés chaque année. Peut changer selon la loi.|文化の日（$2月$1日）は$3年から、$5月$4日は$6年から休日。テトは$7日、建国記念日は$8日休み。振替休日は毎年の発表によります。今後法律で変わる場合があります。
Ví dụ: "Giỗ ông nội ngày 12 tháng 3 âm, nhắc trước 3 ngày" hoặc "Chiều mai 3 giờ đón con".|Speak in Vietnamese, for example: "Giỗ ông nội ngày # tháng # âm, nhắc trước # ngày" or "Chiều mai # giờ đón con".|请用越南语说，例如："Giỗ ông nội ngày # tháng # âm, nhắc trước # ngày" 或 "Chiều mai # giờ đón con"。|베트남어로 말하세요. 예: "Giỗ ông nội ngày # tháng # âm, nhắc trước # ngày" 또는 "Chiều mai # giờ đón con".|Parlez en vietnamien, par exemple : "Giỗ ông nội ngày # tháng # âm, nhắc trước # ngày" ou "Chiều mai # giờ đón con".|ベトナム語で話してください。例："Giỗ ông nội ngày # tháng # âm, nhắc trước # ngày"、"Chiều mai # giờ đón con"。
Giọng nói do dịch vụ của trình duyệt chuyển thành chữ, có thể cần mạng. Lịch Ta không lưu âm thanh.|Speech is turned into text by the browser’s service and may need internet. Lịch Ta stores no audio.|语音由浏览器服务转成文字，可能需要网络。Lịch Ta 不保存录音。|음성은 브라우저 서비스가 글자로 바꾸며 인터넷이 필요할 수 있습니다. Lịch Ta는 소리를 저장하지 않습니다.|La voix est transcrite par le service du navigateur, parfois en ligne. Lịch Ta n’enregistre aucun son.|音声はブラウザのサービスで文字に変換され、通信が必要な場合があります。Lịch Taは音声を保存しません。`;
NgonNgu.them(D);
NgonNgu.han('Bạch Lạp Kim=白蠟金=백랍금;TP. Hồ Chí Minh=胡志明市=호찌민시');
NgonNgu.them(`TP. Hồ Chí Minh|Hồ Chí Minh City|胡志明市|호찌민시|Hồ Chí Minh-Ville|ホーチミン市
Đồng bằng sông Hồng|Red River Delta|红河三角洲|홍강 삼각주|Delta du fleuve Rouge|紅河デルタ
Đồng bằng sông Cửu Long|Mekong Delta|湄公河三角洲|메콩 삼각주|Delta du Mékong|メコンデルタ`);
})();
