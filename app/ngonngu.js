/* Ngôn ngữ giao diện. App vẫn tính và lưu bằng tiếng Việt, lớp này chỉ dịch chữ hiện trên màn hình.
   Từ điển: mỗi dòng "việt|anh|trung|hàn|pháp|nhật", số viết là #. */
(() => { 'use strict';
const TEN = { vi: 'Tiếng Việt', en: 'English', zh: '中文', ko: '한국어', fr: 'Français', ja: '日本語' }, MA = Object.keys(TEN), HTML = { zh: 'zh-Hans' };
let ng = 'vi', I = -1, nho = new Map(), rieng = () => new Set();
const D = new Map();
const dat = (v, g) => { D.set(so(v), g); if (/[^.]\.$/.test(v)) D.set(so(v.slice(0, -1)), g.map(x => x && x.replace(/\s?[.。]$/, ''))); }; // giữ cả bản không có dấu chấm để ghép câu
const them = s => s.split('\n').forEach(l => { const a = l.split('|'); if (a.length >= 6) dat(a[0], a.slice(1)); });
// Theo cột: danh sách câu gốc lấy từ dữ liệu, mỗi ngôn ngữ một chuỗi cùng thứ tự, ngăn bằng |
const cot = (v, ...g) => { const c = g.map(x => x.split('|')); c.forEach((x, i) => { if (x.length !== v.length) NgonNgu.lech.push([MA[i + 1], v.length, x.length, v[0]]); }); v.forEach((k, i) => dat(k, c.map(x => x[i]?.trim()))); };
// Từ Hán Việt: "việt=hán tự=hangul"; anh, pháp giữ nguyên chữ Việt; trung tự chuyển sang giản thể
const GT = {}; '機机陽阳陰阴貞贞貪贪門门殺杀軍军祿禄輔辅鳳凤龍龙鈴铃馬马閣阁誥诰貴贵壽寿傷伤權权紅红鸞鸾喪丧弔吊歲岁飛飞將将書书絕绝養养長长臨临帶带遷迁財财僕仆業业爐炉澗涧劍剑楊杨蠟蜡釵钗釧钏燈灯驛驿靂雳頭头樹树無无壯壮羅罗廚厨國国寶宝劉刘氣气禍祸離离貫贯閉闭開开執执滿满處处驚惊蟄蛰穀谷種种雲云馆馆絶绝亙亘華华蓋盖輦辇樓楼畢毕參参張张軫轸歷历見见塵尘對对鶴鹤徵征鎖锁會会蕩荡魚鱼獄狱後后畫画聖圣補补衝冲應应災灾體体爺爷萬万貧贫祿禄兒儿點点覺觉觀观靈灵'.replace(/(.)(.)/gu, (m, a, b) => { GT[a] = b; return ''; });
const gian = s => [...s].map(c => GT[c] || c).join('');
const han = s => s.split(/[;\n]+/).forEach(l => { const [v, h, k] = l.trim().split('='); if (k) D.set(v, ['', gian(h), k, '', h]); });
const so = s => s.replace(/\d+/g, '#');
function tra(s) { const r = D.get(so(s)); if (!r) return null; const x = r[I]; if (!x) return I === 0 || I === 3 ? s : null; const n = s.match(/\d+/g) || []; let i = 0; return x.replace(/\$(\d)|#/g, (m, k) => n[k ? k - 1 : i++] ?? ''); }
const NOI = { en: [', ', '. ', ': '], zh: ['，', '。', '：'], ko: [', ', '. ', ': '], fr: [', ', '. ', ' : '], ja: ['、', '。', '：'] };
const THANG = ['Giêng','Hai','Ba','Tư','Năm','Sáu','Bảy','Tám','Chín','Mười','Mười một','Chạp'];
const amN = (d, m, n, y) => ({ en: `Lunar ${d}/${m}${n ? ' (leap)' : ''}${y ? `, ${y} year` : ''}`, fr: `Lunaire ${d}/${m}${n ? ' (bis)' : ''}${y ? `, année ${y}` : ''}`, zh: `${y ? y + '年' : '农历'}${n ? '闰' : ''}${m}月${d}日`, ja: `${y ? y + '年' : '旧暦'}${n ? '閏' : ''}${m}月${d}日`, ko: `음력 ${y ? y + '년 ' : ''}${n ? '윤' : ''}${m}월 ${d}일` })[ng];
const CAN = 'Giáp|Ất|Bính|Đinh|Mậu|Kỷ|Canh|Tân|Nhâm|Quý', CHI = 'Tý|Sửu|Dần|Mão|Thìn|Tỵ|Ngọ|Mùi|Thân|Dậu|Tuất|Hợi', CC = `(?:${CAN}) (?:${CHI})`;
const cc = s => { const [a, b] = s.split(' '); return I === 0 || I === 3 ? s : tra(a) + tra(b); };
const TH = { en: 'Mon Tue Wed Thu Fri Sat Sun', zh: '周一 周二 周三 周四 周五 周六 周日', ko: '월 화 수 목 금 토 일', fr: 'lun. mar. mer. jeu. ven. sam. dim.', ja: '月 火 水 木 金 土 日' };
const thu = k => TH[ng].split(' ')[k];
const dt = (s) => I === 1 || I === 2 || I === 4 ? s.replace(/\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g, '$3/$2/$1').replace(/(^|[^\d/])(\d{1,2})\/(\d{1,2})(?![\d/])/g, '$1$3/$2') : s;
const M = (en, zh, ko, fr, ja) => [en, zh, ko, fr, ja][I];
const LUAT = [
 [/^T([2-7])$/, m => thu(m[1] - 2)], [/^CN$/, () => thu(6)], [/^(T[2-7]|CN) (\d+\/\d+)$/, m => `${m[1] === 'CN' ? thu(6) : thu(m[1][1] - 2)} ${dt(m[2])}`],
 [/^Tháng (\d+), (\d{4})$/, m => I === 1 || I === 4 ? `${m[2]}年${m[1]}月` : I === 2 ? `${m[2]}년 ${m[1]}월` : `${m[1]}/${m[2]}`],
 [/^Th\. (\d+)$/, m => M('Mo ' + m[1], m[1] + '月', m[1] + '월', 'M. ' + m[1], m[1] + '月')], [/^Xin chào, (.+)$/, m => M('Hello, ', '您好，', '안녕하세요, ', 'Bonjour, ', 'こんにちは、') + m[1]], [/^Mã ([A-Z\d-]+)$/, m => M('Code ', '激活码 ', '코드 ', 'Code ', 'コード ') + m[1]],
 [/^Tháng (\d+)( nhuận)?$/, m => I === 1 || I === 4 ? `${m[2] ? (I === 1 ? '闰' : '閏') : ''}${m[1]}月` : I === 2 ? `${m[2] ? '윤' : ''}${m[1]}월` : I === 0 ? 'Month ' + m[1] + (m[2] ? ' (leap)' : '') : 'Mois ' + m[1] + (m[2] ? ' (bis)' : '')],
 [new RegExp(`^(\\d+) tháng (\\d+)( nhuận)?, (${CC})$`), m => amN(m[1], m[2], m[3], cc(m[4]))],
 [new RegExp(`^(?:Ngày (\\d+)|Mùng (\\d+)|(Rằm)) tháng (${[...THANG].reverse().join('|')}|\\d+)( nhuận)?( âm lịch)?(?:,? (?:năm )?(${CC}))?$`), m => amN(m[1] || m[2] || 15, +m[4] || THANG.indexOf(m[4]) + 1, m[5], m[7] && cc(m[7]))],
 [/^(\d+)\/(\d+)( nhuận)? âm$/, m => amN(m[1], m[2], m[3])],
 [/^(\d+)\/(\d+)( nhuận)? âm năm (.+)$/, m => amN(m[1], m[2], m[3], cc(m[4]))],
 [new RegExp(`^${CC}$`), m => cc(m[0])],
 [new RegExp(`^(Ngày|ngày|Tháng|tháng|Năm|năm|Tuổi|tuổi|Giờ|giờ) (${CC}|${CHI})$`), m => { const k = m[1].toLowerCase(), c = m[2].includes(' ') ? cc(m[2]) : I === 0 || I === 3 ? m[2] : tra(m[2]); return { 'ngày': [`${c} day`, c + '日', c + '일', 'jour ' + c, c + '日'], 'tháng': [`${c} month`, c + '月', c + '월', 'mois ' + c, c + '月'], 'năm': [`${c} year`, c + '年', c + '년', 'année ' + c, c + '年'], 'tuổi': [`born ${c}`, c + '年生', c + '년생', `né(e) ${c}`, c + '年生まれ'], 'giờ': [`${c} hour`, c + '时', c + '시', 'heure ' + c, c + '刻'] }[k][I]; }],
 [/^(?:Mệnh|mệnh|hành|Hành) (.+)$/, m => { const x = tra(m[1]); return x && M('element ' + x, '命' + x, x + '명', 'élément ' + x, x + '命'); }],
 [/^tiết (.+)$/, m => { const x = tra(m[1]); return x && M('term ' + x, x, '절기 ' + x, 'période ' + x, '節気 ' + x); }],
 [/^trực (.+)$/, m => tra('Trực ' + m[1])], [/^[Ss]ao (.+?)( \(nhị thập bát tú\))?$/, m => { const x = tra('Sao ' + m[1]) || tra(m[1]); return x && (I === 0 ? 'Star ' + x.replace(/^Sao /, '') : I === 3 ? 'Étoile ' + x.replace(/^Sao /, '') : x) + (m[2] ? M(' (28 mansions)', '（二十八宿）', ' (28수)', ' (28 mansions)', '（二十八宿）') : ''); }],
 [/^(.+) \(([MVĐBH])\)$/, m => { const x = tra(m[1]); return x && (I === 0 || I === 3 ? m[0] : `${x}(${{ M: '庙廟묘', V: '旺旺왕', Đ: '得得득', B: '平平평', H: '陷陥함' }[m[2]][I === 1 ? 0 : I === 4 ? 1 : 2]})`); }],
 [/^(.+) \((\d+)\)$/, m => { const x = tra(m[1]); return x && `${x} (${m[2]})`; }],
 [/^(\S+(?: \S+){0,2}) và (\S+(?: \S+){0,2})$/, m => { const a = tra(m[1]), b = tra(m[2]); return a && b && M(`${a} and ${b}`, `${a}和${b}`, `${a}, ${b}`, `${a} et ${b}`, `${a}と${b}`); }],
 [/^(.+) với bạn$/, m => { const x = tra(m[1]); return x && M(x + ' for you', '对您：' + x, '나에게: ' + x, x + ' pour vous', 'あなたには' + x); }],
 [/^(.+) với (năm|tháng|ngày|giờ) sinh \((.+)\)$/, m => { const a = tra(m[1]), c = I === 0 || I === 3 ? m[3] : tra(m[3]), k = { 'năm': ['year', '年', '년', 'année', '年'], 'tháng': ['month', '月', '월', 'mois', '月'], 'ngày': ['day', '日', '일', 'jour', '日'], 'giờ': ['hour', '时', '시', 'heure', '時'] }[m[2]][I]; return a && M(`${a} with birth ${k} (${c})`, `与出生${k}（${c}）${a}`, `태어난 ${k}(${c})와 ${a}`, `${a} avec ${k} de naissance (${c})`, `生まれ${k}（${c}）と${a}`); }],
 [/^(.+) với năm (.+)$/, m => { const a = tra(m[1]), c = I === 0 || I === 3 ? m[2] : tra(m[2]); return a && c && M(`${a} with the ${c} year`, `与${c}年：${a}`, `${c}년과 ${a}`, `${a} avec l’année ${c}`, `${c}年と：${a}`); }],
 [/^(Ngày|Thiên can|Địa chi) hành (.+), (hợp|kỵ) với bát tự$/, m => { const e = tra(m[2]), h = m[3] === 'hợp', a = { 'Ngày': ['Day', '日', '일', 'Jour', '日'], 'Thiên can': ['Stem', '天干', '천간', 'Tronc', '天干'], 'Địa chi': ['Branch', '地支', '지지', 'Branche', '地支'] }[m[1]][I]; return e && M(`${a} element ${e}, ${h ? 'suits' : 'clashes with'} your pillars`, `${a}五行${e}，八字${h ? '喜用' : '忌讳'}`, `${a} 오행 ${e}, 사주에 ${h ? '맞음' : '맞지 않음'}`, `${a} : élément ${e}, ${h ? 'favorable' : 'défavorable'} à vos piliers`, `${a}の五行${e}、四柱に${h ? '合う' : '合わない'}`); }],
 [/^Nạp âm (.+) (sinh|khắc) mệnh (.+)$/, m => { const a = tra(m[1]), b = tra(m[3]), h = m[2] === 'sinh'; return a && b && M(`Nạp âm ${a} ${h ? 'feeds' : 'controls'} your ${b}`, `纳音${a}${h ? '生' : '克'}${b}命`, `납음 ${a} → ${b}명 ${h ? '상생' : '상극'}`, `Nạp âm ${a} ${h ? 'nourrit' : 'contrôle'} votre ${b}`, `納音${a}が${b}命を${h ? '生じる' : '剋す'}`); }],
 [/^(Năm hành|Mệnh) (.+) (sinh|khắc) (mệnh|năm hành) (\S+)$/, m => { const a = tra(m[2]), b = tra(m[5]), h = m[3] === 'sinh', y = m[1] !== 'Mệnh'; return a && b && M(`${y ? 'Year' : 'Your'} ${a} ${h ? 'feeds' : 'controls'} ${y ? 'your' : 'the year’s'} ${b}`, `${y ? '流年' : '命'}${a}${h ? '生' : '克'}${y ? '命' : '流年'}${b}`, `${y ? '올해' : '명'} ${a} → ${y ? '명' : '올해'} ${b} ${h ? '상생' : '상극'}`, `${y ? 'L’année' : 'Votre'} ${a} ${h ? 'nourrit' : 'contrôle'} ${y ? 'votre' : 'l’année'} ${b}`, `${y ? '年' : '命'}の${a}が${y ? '命' : '年'}の${b}を${h ? '生じる' : '剋す'}`); }],
 [/^(được trợ lực|hao sức, bận rộn|nhiều áp lực|làm chủ được việc)$/, m => ({ 'được trợ lực': ['you get support', '得助力', '도움을 받음', 'vous êtes soutenu', '助けを得る'], 'hao sức, bận rộn': ['busy and tiring', '忙碌耗力', '바쁘고 힘듦', 'année chargée', '忙しく消耗'], 'nhiều áp lực': ['more pressure', '压力较大', '압박이 많음', 'plus de pression', '圧力が多い'], 'làm chủ được việc': ['you stay in control', '能掌控局面', '일을 주도함', 'vous gardez la main', '主導権を持てる'] }[m[1]][I])],
 [new RegExp(`^Vận hạn năm (${CC})$`), m => M(`${m[1]} year fortune`, `${cc(m[1])}年运势`, `${cc(m[1])}년 운세`, `Année ${m[1]}`, `${cc(m[1])}年の運勢`)],
 [/^cung (.+)$/, m => { const x = I === 0 || I === 3 ? m[1] : tra(m[1]); return x && M('kua ' + x, x + '卦', x + '괘', 'kua ' + x, x + '卦'); }],
 [/^(hướng|sơn) (.+)$/, m => { const x = I === 0 || I === 3 ? (tra(m[2]) || m[2]) : tra(m[2]); return x && (m[1] === 'hướng' ? M('facing ' + x, '朝' + x, x + '향', 'face ' + x, x + '向き') : M('mountain ' + x, x + '山', x + '산', 'montagne ' + x, x + '山')); }],
 [/^tọa (\S+) hướng (\S+)$/, m => I === 0 ? `sitting ${m[1]} facing ${m[2]}` : I === 3 ? `assise ${m[1]}, face ${m[2]}` : M('', `${tra(m[1])}山${tra(m[2])}向`, `${tra(m[1])}좌 ${tra(m[2])}향`, '', `${tra(m[1])}山${tra(m[2])}向`)],
 [/^nghiêng về (.+)$/, m => { const x = tra(m[1]); return x && M('leans towards ' + x, '偏向' + x, x + ' 쪽', 'favorise ' + x, x + 'に向く'); }],
 [/^(?:Tìm trong|Cùng ngày) .+$/, () => null],
 [/^vận (\d+)$/, m => M('period ', '第', '운 ', 'période ', '第') + m[1] + M('', '运', '', '', '運')],
 [/^Đã chép (.+)$/, m => M('Copied ', '已复制 ', '복사했습니다: ', 'Copié : ', 'コピーしました：') + m[1]],
 [/^([Tt]rực) (.+)$/, m => I === 0 || I === 3 ? m[0] : null],
 [/^(.+) (\d+\/\d+)$/, m => { const x = D.has(m[1]) && tra(m[1]); return x && x + ' ' + dt(m[2]); }],
 [/^(.+) \(bạn\)$/, m => m[1] + M(' (you)', '（您）', ' (나)', ' (vous)', '（あなた）')],
 [/^(\d+h–\d+h)$/, m => m[0].replace(/h/g, M(':00', ':00', '시', ' h', ':00'))],
];
const SO = /^[\d\s.,/:%+−–\-×°()•]*$/;
function manh(s) { if (SO.test(s)) return dt(s); let x = tra(s); if (x !== null) return x; const thuong = s[0].toUpperCase() + s.slice(1); if (thuong !== s && (x = tra(thuong)) !== null) return I === 0 || I === 3 ? x[0].toLowerCase() + x.slice(1) : x; for (const [r, f] of LUAT) { const m = r.exec(s); if (m) { const y = f(m); if (y) return y; } } return null; }
const nhoC = new Map();
function cau(s) { if (nhoC.has(s)) return nhoC.get(s); const r = cau0(s); if (nhoC.size > 8000) nhoC.clear(); nhoC.set(s, r); return r; }
function cau0(s) { let x = manh(s); if (x !== null) return x; const c = /^(.+?)([.:,])$/s.exec(s); if (c && (x = cau(c[1])) !== null) return x + (c[2] === '.' ? NOI[ng][1].trim() : c[2] === ':' ? NOI[ng][2].trimEnd() : NOI[ng][0].trim());
  ngoai: for (const [k, d] of [[1, '. '], [2, ': '], [0, ', ']]) if (s.includes(d)) { // ghép phần dài nhất khớp được, không khớp hết thì giữ nguyên tiếng Việt
    const p = s.split(d), o = []; let i = 0; while (i < p.length) { let j = p.length, y = null; for (; j > i; j--) { if (i === 0 && j === p.length) continue; const z = p.slice(i, j).join(d); y = d === ', ' ? manh(z) : cau(z); if (y !== null) break; } if (y === null) continue ngoai; o.push(y); i = j; } return o.join(NOI[ng][k]).replace(/。。/g, '。'); }
  return null; }
// Trả về bản dịch, hoặc null nếu chưa có
function dich(s) { if (I < 0) return null; if (nho.has(s)) return nho.get(s); const g = s.replace(/\s+/g, ' ').trim(); let r = null; if (g && !/^[\d\s]+$/.test(g)) { const d = /^([•·(,.;] ?)(.+)$/.exec(g); r = cau(g); if (r === null && d && (r = cau(d[2])) !== null) r = (d[1] === ', ' ? NOI[ng][0] : d[1] === '. ' ? NOI[ng][1] : d[1]) + r; if (r !== null && (I === 0 || I === 3)) r = r.replace(/(^|[^\d.,\/–#])1 (days|months|years|weeks|events|notes|profiles|houses|people|points|emails|jours|ans|personnes|maisons|profils|événements)\b/g, (m, a, b) => a + '1 ' + (b === 'people' ? 'person' : b.slice(0, -1))); if (r === g) r = null; if (r !== null) r = (/^\s/.test(s) ? ' ' : '') + r + (/\s$/.test(s) ? ' ' : ''); } if (nho.size > 6000) nho.clear(); nho.set(s, r); return r; }
const BO = 'script,style,textarea,[translate=no],.ava,.khan', HUONG = { B: 'N北북N北', Đ: 'E东동E東', N: 'S南남S南', T: 'W西서O西' }, GOCH = { ĐB: ['NE','东北','북동','NE','北東'], ĐN: ['SE','东南','남동','SE','南東'], TN: ['SW','西南','남서','SO','南西'], TB: ['NW','西北','북서','NO','北西'] };
const HINH = { 'Cài đặt': ['Install', '安装', '설치', 'Installer', 'インストール'], 'Hủy': ['Cancel', '取消', '취소', 'Annuler', '戻る'], 'Tải cho Android': ['Download', '下载安卓版', '다운로드', 'Télécharger', 'ダウンロード'] };
const daDat = new WeakMap(); let cuaNguoi = new Set();
function chuNut(n) { const s = n.data; if (!s.trim() || daDat.get(n) === s || n.parentElement?.closest(BO) || cuaNguoi.has(s.trim())) return; const k = s.trim(); let r = k === 'Thiên Tài' && n.parentElement?.closest('.tt') ? [null, '偏财', '편재', null, '偏財'][I] : n.parentElement?.closest('svg') ? HUONG[k]?.[I] || GOCH[k]?.[I] || HINH[k]?.[I] || dich(s) : dich(s); if (r) { daDat.set(n, r); n.data = r; } else if (typeof NgonNgu.sot === 'function' && !SO.test(k)) NgonNgu.sot(k); }
function quet(g) { if (I < 0) return; if (g.nodeType === 3) return chuNut(g); if (g.nodeType !== 1 || g.closest(BO)) return;
  const e = g.matches('p,li,h2,small,span,label,dd,button') ? [g] : []; for (const x of [...e, ...g.querySelectorAll('p,li,h2,small,span,label,dd')]) if (x.firstElementChild && [...x.children].every(c => c.tagName === 'B' && !c.firstElementChild) && x.childNodes.length > 1) { const r = tra(x.innerHTML.replace(/\s+/g, ' ').trim()); if (r) { x.innerHTML = r; const w = document.createTreeWalker(x, 4); while (w.nextNode()) daDat.set(w.currentNode, w.currentNode.data); } }
  for (const x of [g, ...g.querySelectorAll('[placeholder],[aria-label],optgroup')]) for (const a of ['placeholder', 'aria-label', 'label']) { const v = x.getAttribute?.(a); if (v && !x.closest('[translate=no]') && !cuaNguoi.has(v)) { const r = dich(v); if (r) x.setAttribute(a, r); } }
  const w = document.createTreeWalker(g, 4), q = []; while (w.nextNode()) q.push(w.currentNode); q.forEach(chuNut); }
let ob = null;
const canh = { childList: true, subtree: true, characterData: true };
function bat(m, nguoi) { ng = MA.includes(m) ? m : 'vi'; I = MA.indexOf(ng) - 1; nho.clear(); nhoC.clear(); if (nguoi) rieng = nguoi; document.documentElement.lang = HTML[ng] || ng; ob?.disconnect(); ob = null; if (I < 0) return; cuaNguoi = rieng(); ob = new MutationObserver(l => { cuaNguoi = rieng(); const xong = new Set(); for (const r of l) { if (r.type === 'characterData') chuNut(r.target); else for (const n of r.addedNodes) if (n.isConnected && !xong.has(n)) { xong.add(n); quet(n); } } ob.takeRecords(); }); ob.observe(document.body, canh); }
const may = () => { for (const l of navigator.languages || [navigator.language || '']) { const k = l.slice(0, 2).toLowerCase(); if (MA.includes(k)) return k; } return /* tiếng khác */ 'en'; };
window.NgonNgu = { luat: (r, f) => LUAT.push([r, m => f(m, I, cau)]), TEN, lech: [], cot, them, han, bat, quet, may, ma: () => ng, t: s => dich(s) ?? s, co: s => dich(s) !== null, D };
})();
