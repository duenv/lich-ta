// Lõi tính lịch: âm lịch Việt Nam (giờ GMT+7), can chi, tiết khí, ngày tốt xấu, lá số.
// Âm lịch tính theo thuật toán thiên văn của Hồ Ngọc Đức (sóc và kinh độ mặt trời).
(function (root) {
const PI = Math.PI, INT = Math.floor, TZ = 7;
const mod = (a, n) => ((a % n) + n) % n;
const MIN_Y = 1920, MAX_Y = 2150;

const CAN = ['Giáp','Ất','Bính','Đinh','Mậu','Kỷ','Canh','Tân','Nhâm','Quý'];
const CHI = ['Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi','Thân','Dậu','Tuất','Hợi'];
const CON = ['Chuột','Trâu','Hổ','Mèo','Rồng','Rắn','Ngựa','Dê','Khỉ','Gà','Chó','Lợn'];
const THU = ['Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy','Chủ nhật'];
const TIET = ['Xuân phân','Thanh minh','Cốc vũ','Lập hạ','Tiểu mãn','Mang chủng','Hạ chí','Tiểu thử','Đại thử','Lập thu','Xử thử','Bạch lộ','Thu phân','Hàn lộ','Sương giáng','Lập đông','Tiểu tuyết','Đại tuyết','Đông chí','Tiểu hàn','Đại hàn','Lập xuân','Vũ thủy','Kinh trập'];
const NAPAM = [['Hải Trung Kim','Kim'],['Lư Trung Hỏa','Hỏa'],['Đại Lâm Mộc','Mộc'],['Lộ Bàng Thổ','Thổ'],['Kiếm Phong Kim','Kim'],['Sơn Đầu Hỏa','Hỏa'],['Giản Hạ Thủy','Thủy'],['Thành Đầu Thổ','Thổ'],['Bạch Lạp Kim','Kim'],['Dương Liễu Mộc','Mộc'],['Tuyền Trung Thủy','Thủy'],['Ốc Thượng Thổ','Thổ'],['Tích Lịch Hỏa','Hỏa'],['Tùng Bách Mộc','Mộc'],['Trường Lưu Thủy','Thủy'],['Sa Trung Kim','Kim'],['Sơn Hạ Hỏa','Hỏa'],['Bình Địa Mộc','Mộc'],['Bích Thượng Thổ','Thổ'],['Kim Bạch Kim','Kim'],['Phúc Đăng Hỏa','Hỏa'],['Thiên Hà Thủy','Thủy'],['Đại Trạch Thổ','Thổ'],['Thoa Xuyến Kim','Kim'],['Tang Đố Mộc','Mộc'],['Đại Khê Thủy','Thủy'],['Sa Trung Thổ','Thổ'],['Thiên Thượng Hỏa','Hỏa'],['Thạch Lựu Mộc','Mộc'],['Đại Hải Thủy','Thủy']];
const SINH = {Kim:'Thủy',Thủy:'Mộc',Mộc:'Hỏa',Hỏa:'Thổ',Thổ:'Kim'}, KHAC = {Kim:'Mộc',Mộc:'Thổ',Thổ:'Thủy',Thủy:'Hỏa',Hỏa:'Kim'};

/* ---------- Dương lịch và âm lịch ---------- */
function jd(d, m, y) { const a = INT((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
  return d + INT((153 * mm + 2) / 5) + 365 * yy + INT(yy / 4) - INT(yy / 100) + INT(yy / 400) - 32045; }
function fromJd(j) { const a = j + 32044, b = INT((4 * a + 3) / 146097), c = a - INT(b * 146097 / 4);
  const d = INT((4 * c + 3) / 1461), e = c - INT(1461 * d / 4), m = INT((5 * e + 2) / 153);
  return { d: e - INT((153 * m + 2) / 5) + 1, m: m + 3 - 12 * INT(m / 10), y: b * 100 + d - 4800 + INT(m / 10) }; }
function newMoon(k) { const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
  let J = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  J += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const N = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  const s = x => Math.sin(x * dr);
  const C = (0.1734 - 0.000393 * T) * s(M) + 0.0021 * s(2 * M) - 0.4068 * s(N) + 0.0161 * s(2 * N) - 0.0004 * s(3 * N)
    + 0.0104 * s(2 * F) - 0.0051 * s(M + N) - 0.0074 * s(M - N) + 0.0004 * s(2 * F + M) - 0.0004 * s(2 * F - M)
    - 0.0006 * s(2 * F + N) + 0.0010 * s(2 * F - N) + 0.0005 * s(2 * N + M);
  const dt = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3 : -0.000278 + 0.000265 * T + 0.000262 * T2;
  return J + C - dt; }
// Kinh độ mặt trời (độ) lúc 0 giờ Việt Nam của ngày j
function sunLon(j) { const T = (j - 2451545.5 - TZ / 24) / 36525, T2 = T * T, dr = PI / 180;
  const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  const D = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M) + (0.019993 - 0.000101 * T) * Math.sin(2 * dr * M) + 0.00029 * Math.sin(3 * dr * M);
  const om = 125.04 - 1934.136 * T;
  return mod(L0 + D - 0.00569 - 0.00478 * Math.sin(om * dr), 360); }
const memo = f => { const c = new Map(); return k => { let v = c.get(k); if (v === undefined) c.set(k, v = f(k)); return v; }; };
const nmDay = memo(k => INT(newMoon(k) + 0.5 + TZ / 24));
const sector = j => INT(sunLon(j) / 30);
const month11 = memo(y => { const k = INT((jd(31, 12, y) - 2415021) / 29.530588853); const n = nmDay(k); return sector(n) >= 9 ? nmDay(k - 1) : n; });
const leapOff = memo(a11 => { const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last, i = 1, arc = sector(nmDay(k + i)); do { last = arc; i++; arc = sector(nmDay(k + i)); } while (arc !== last && i < 14); return i - 1; });
const lunar = memo(j => { const y0 = fromJd(j).y, k = INT((j - 2415021.076998695) / 29.530588853);
  let ki = k + 1, ms = nmDay(ki); if (ms > j) ms = nmDay(--ki); if (ms > j) ms = nmDay(--ki);
  let a11 = month11(y0), b11 = a11, ly; if (a11 >= ms) { ly = y0; a11 = month11(y0 - 1); } else { ly = y0 + 1; b11 = month11(y0 + 1); }
  const diff = INT((ms - a11) / 29); let leap = false, lm = diff + 11;
  if (b11 - a11 > 365) { const lo = leapOff(a11); if (diff >= lo) { lm = diff + 10; if (diff === lo) leap = true; } }
  if (lm > 12) lm -= 12; if (lm >= 11 && diff < 4) ly--;
  return { d: j - ms + 1, m: lm, y: ly, leap, len: nmDay(ki + 1) - ms }; });
// Âm -> dương, trả về số ngày Julius hoặc null nếu không tồn tại
function lunarToJd(d, m, y, leap) { const start = jd(15, 1, y) + INT((m - 1) * 29.5);
  for (let j = start - 5; j < start + 75; j++) { const l = lunar(j); if (l.y === y && l.m === m && l.leap === !!leap) { const r = j - l.d + d; return d >= 1 && d <= l.len ? r : null; } j += Math.max(0, l.len - l.d); }
  return null; }
// Tháng âm sau 2050 có trăng non sát nửa đêm (dưới 6 phút): mùng 1 có thể lệch một ngày
const SATDEM = [2471396,2474554,2478186,2478424,2478570,2479988,2480342,2480638,2482292,2482440,2482882,2484684,2493278,2497204,2499153,2499744,2502048,2506182,2506477], satDem = j => { const l = lunar(j), a = j - l.d + 1; return SATDEM.some(x => Math.abs(x - a) <= 1 || Math.abs(x - a - l.len) <= 1); };
const leapMonthOf = memo(y => { for (let m = 1; m <= 12; m++) if (lunarToJd(1, m, y, true)) return m; return 0; });

/* ---------- Can chi, tiết khí ---------- */
const yearCC = y => mod(y - 4, 60), dayCC = j => mod(j + 49, 60);
const monthCC = (m, y) => { const c = mod(y * 12 + m + 3, 10), h = mod(m + 1, 12); return cc(c, h); };
const cc = (c, h) => { for (let i = c; i < 60; i += 10) if (i % 12 === h) return i; return 0; };
const ccName = i => CAN[i % 10] + ' ' + CHI[i % 12];
const hourCC = (dayI, h) => cc(mod((dayI % 10) * 2 + h, 10), h);
const tietOf = j => INT(sunLon(j + 1) / 15), tietStart = j => tietOf(j) !== tietOf(j - 1);
const tietBranch = j => mod(INT(mod(sunLon(j + 1) - 315, 360) / 30) + 2, 12);

/* ---------- Ngày tốt xấu ---------- */
const THAN = [['Thanh Long',1],['Minh Đường',1],['Thiên Hình',0],['Chu Tước',0],['Kim Quỹ',1],['Kim Đường',1],['Bạch Hổ',0],['Ngọc Đường',1],['Thiên Lao',0],['Nguyên Vũ',0],['Tư Mệnh',1],['Câu Trận',0]];
const thanAt = (base, b) => THAN[mod(b - (base - 2) * 2, 12)];
const TRUC = [
 ['Kiến',2,'xuất hành, nhận việc, gặp gỡ','động thổ, đào đất'],['Trừ',5,'dọn dẹp, chữa bệnh, cắt tóc','ký vay nợ'],
 ['Mãn',4,'khai trương, nhập kho, cầu tài','nhận chức, chữa bệnh'],['Bình',4,'sửa sang, việc thường ngày','khơi thông mương rãnh'],
 ['Định',6,'ký hợp đồng, cưới hỏi, nhập trạch','kiện tụng, đi xa'],['Chấp',1,'tuyển người, sửa chữa','chuyển nhà, xuất tiền lớn'],
 ['Phá',-14,'phá dỡ, bỏ thói quen cũ','cưới hỏi, khai trương, ký kết'],['Nguy',-8,'cúng lễ, việc nhẹ','leo cao, đi sông nước'],
 ['Thành',12,'khai trương, cưới hỏi, nhập học, ký kết','kiện tụng'],['Thu',2,'thu tiền, mua hàng, cất giữ','xuất hành, an táng'],
 ['Khai',11,'khai trương, nhận việc, cưới hỏi, động thổ','an táng'],['Bế',-6,'đắp đập, lấp hố, xây tường','khai trương, nhận chức']];
const SAO = 'Giác+ Cang- Đê- Phòng+ Tâm- Vĩ+ Cơ+ Đẩu+ Ngưu- Nữ- Hư- Nguy- Thất+ Bích+ Khuê- Lâu+ Vị+ Mão- Tất+ Chủy- Sâm+ Tỉnh+ Quỷ- Liễu- Tinh- Trương+ Dực- Chẩn+'.split(' ').map(s => [s.slice(0, -1), s.endsWith('+')]);
const TAMNUONG = [3,7,13,18,22,27], NGUYETKY = [5,14,23];
const DUONGCONG = ['13/1','11/2','9/3','7/4','5/5','3/6','8/7','29/7','27/8','25/9','23/10','21/11','19/12'];
const HYTHAN = ['Đông Bắc','Tây Bắc','Tây Nam','Nam','Đông Nam'];
const TAITHAN = ['Đông Nam','Đông Nam','Đông','Đông','Bắc','Nam','Tây Nam','Tây Nam','Tây','Tây Bắc'];
const LUCHOP = [1,0,11,10,9,8,7,6,5,4,3,2], HAI = [7,6,5,4,3,2,1,0,11,10,9,8];
const HINH = { '0-3':1,'2-5':1,'5-8':1,'2-8':1,'1-10':1,'7-10':1,'1-7':1,'4-4':1,'6-6':1,'9-9':1,'11-11':1 };
function chiRel(a, b) { if (mod(a - b, 12) === 6) return ['Lục xung', -1]; if (LUCHOP[a] === b) return ['Lục hợp', 1];
  if (a !== b && mod(a - b, 4) === 0) return ['Tam hợp', 1]; if (HAI[a] === b) return ['Lục hại', -.5];
  if (HINH[Math.min(a, b) + '-' + Math.max(a, b)]) return ['Tương hình', -.4]; if (a === b) return ['Cùng tuổi', .3]; return ['Bình thường', 0]; }

/* ---------- Bát tự: bốn trụ năm, tháng, ngày, giờ sinh ---------- */
const HANH = ['Mộc','Hỏa','Thổ','Kim','Thủy'], canH = c => HANH[INT(c / 2)], CHIH = ['Thủy','Thổ','Mộc','Mộc','Thổ','Hỏa','Hỏa','Thổ','Kim','Kim','Thổ','Thủy'];
const THAPTHAN = [['Tỷ Kiên','Kiếp Tài','bạn bè, hợp tác, cũng dễ tranh phần'],['Thực Thần','Thương Quan','sáng tạo, trình bày, bộc lộ ý kiến'],['Thiên Tài','Chính Tài','tiền bạc, mua bán, thu chi'],['Thất Sát','Chính Quan','công việc, cấp trên, trách nhiệm'],['Thiên Ấn','Chính Ấn','học hỏi, giấy tờ, người giúp đỡ']];
function thapThan(me, c) { const k = mod(INT(c / 2) - INT(me / 2), 5), t = THAPTHAN[k]; return [t[me % 2 === c % 2 ? 0 : 1], t[2]]; }
function batTu(j, h) { const sy = fromJd(j).y, lon = sunLon(j + 1), y = fromJd(j).m <= 2 && lon >= 270 && lon < 315 ? sy - 1 : sy;
  const yc = yearCC(y), mb = tietBranch(j), mc = cc(mod((yc % 10) * 2 + 2 + mod(mb - 2, 12), 10), mb), dc = dayCC(j);
  const tru = [['Năm', yc], ['Tháng', mc], ['Ngày', dc]]; if (h >= 0) tru.push(['Giờ', hourCC(dc, h)]);
  const w = Object.fromEntries(HANH.map(x => [x, 0])); tru.forEach(([n, c]) => { w[canH(c % 10)] += 1; w[CHIH[c % 12]] += n === 'Tháng' ? 3 : 1.2; });
  const me = canH(dc % 10), an = HANH.find(x => SINH[x] === me), tot = HANH.reduce((a, x) => a + w[x], 0), manh = (w[me] + w[an]) / tot, vuong = manh >= .5;
  const hy = vuong ? HANH.filter(x => x !== me && x !== an) : [an, me];
  return { tru, w, tot, me, dm: dc % 10, vuong, manh, hy, ky: HANH.filter(x => !hy.includes(x)) }; }
const hop = (bz, c) => (bz.hy.includes(canH(c % 10)) ? 1 : -1), hopC = (bz, c) => (bz.hy.includes(CHIH[c % 12]) ? 1 : -1);
const TRUW = { Năm:[10,-18,-5], Tháng:[4,-6,-3], Ngày:[9,-13,-4], Giờ:[4,-5,-2] };
function hourScore(p, dc, h) { const g = hourCC(dc, h), t = thanAt(dc % 12, h); let s = 50 + (t[1] ? 13 : -11), xung = '';
  if (p) { p.bz.tru.forEach(([n, c]) => { if (n === 'Tháng' || n === 'Giờ') return; const x = chiRel(h, c % 12); s += x[1] === 1 ? 9 : x[1] === -1 ? -16 : x[1] < 0 ? -4 : 0; if (x[1] === -1) xung = n === 'Năm' ? 'Xung tuổi' : 'Xung ngày sinh'; });
    s += hop(p.bz, g) * 5 + hopC(p.bz, g) * 6; }
  return { h, ten: ccName(g), than: t, s: Math.max(5, Math.min(98, s)), xung }; }

function dayInfo(j, p) { // p: {cc: can chi năm sinh} hoặc rỗng
  const s = fromJd(j), l = lunar(j), dc = dayCC(j), b = dc % 12, than = thanAt(l.m + 1, b), tb = tietBranch(j);
  const truc = mod(b - tb, 12), sao = SAO[mod(j + 11, 28)], na = NAPAM[INT(dc / 2)];
  const tn = TAMNUONG.includes(l.d), nk = NGUYETKY.includes(l.d), dcg = DUONGCONG.includes(l.d + '/' + l.m);
  const f = [[than[1] ? 'Ngày hoàng đạo, sao ' + than[0] : 'Ngày hắc đạo, sao ' + than[0], than[1] ? 10 : -8],
    ['Trực ' + TRUC[truc][0], Math.round(TRUC[truc][1] * .8)], ['Sao ' + sao[0] + ' (nhị thập bát tú)', sao[1] ? 4 : -4]];
  if (tn) f.push(['Ngày Tam Nương', -10]); if (nk) f.push(['Ngày Nguyệt Kỵ', -10]); if (dcg) f.push(['Dương Công Kỵ Nhật', -12]);
  let xung = false; const fp = [];
  if (p) { const bz = p.bz, me = NAPAM[INT(p.cc / 2)][1];
    bz.tru.forEach(([n, c]) => { const x = chiRel(b, c % 12), W = TRUW[n]; if (x[1] === -1 && (n === 'Năm' || n === 'Ngày')) xung = true;
      const v = x[1] === 1 ? W[0] : x[1] === -1 ? W[1] : x[1] < 0 ? W[2] : 0; if (v) fp.push([`${x[0]} với ${n.toLowerCase()} sinh (${CHI[c % 12]})`, v]); });
    const h1 = canH(dc % 10), h2 = CHIH[b], a1 = hop(bz, dc), a2 = hopC(bz, dc);
    if (h1 === h2) fp.push([`Ngày hành ${h1}, ${a1 > 0 ? 'hợp' : 'kỵ'} với bát tự`, a1 * 10]); else { fp.push([`Thiên can hành ${h1}, ${a1 > 0 ? 'hợp' : 'kỵ'} với bát tự`, a1 * 4]); fp.push([`Địa chi hành ${h2}, ${a2 > 0 ? 'hợp' : 'kỵ'} với bát tự`, a2 * 6]); }
    if (SINH[na[1]] === me) fp.push([`Nạp âm ${na[1]} sinh mệnh ${me}`, 4]); else if (KHAC[na[1]] === me) fp.push([`Nạp âm ${na[1]} khắc mệnh ${me}`, -4]); }
  const score = Math.max(5, Math.min(98, 50 + f.concat(fp).reduce((a, x) => a + x[1], 0)));
  return { j, s, l, w: mod(j, 7), dc, than, truc, sao, na, tn, nk, dcg, xung, score, f, fp, tt: p ? thapThan(p.bz.dm, dc % 10) : null, avoid: tn || nk || dcg || xung,
    tiet: TIET[tietOf(j)], tietMoi: tietStart(j), gio: CHI.map((c, h) => hourScore(p, dc, h)),
    hy: HYTHAN[(dc % 10) % 5], tai: TAITHAN[dc % 10], xungTuoi: [mod(dc + 6, 12)].map(x => CHI[x])[0] }; }
const level = s => s >= 76 ? 4 : s >= 60 ? 3 : s >= 44 ? 2 : s >= 28 ? 1 : 0, verdict = s => ['Xấu','Hơi xấu','Bình thường','Tốt','Rất tốt'][level(s)];

const VIEC = [ // id, tên, trực hợp, trực kỵ, sao kỵ
 ['cuoi','Cưới hỏi',[4,8,10,2],[0,6,7,9,11],['Tâm','Khuê','Quỷ']],['nhatrach','Nhập trạch',[4,8,10,2],[5,6,7,11],['Cang','Khuê','Liễu']],
 ['khaitruong','Khai trương',[8,10,2],[6,7,11,5],['Ngưu','Hư','Tinh']],['dongtho','Động thổ',[4,8,10,3],[0,6,7,11,9],['Tâm','Cang','Liễu']],
 ['muaxe','Mua xe',[8,10,4,2],[6,7,11],['Hư']],['muanha','Mua nhà đất',[4,8,10,9],[6,7,11],['Hư']],
 ['kyket','Ký hợp đồng',[4,8,10,5],[6,7,11],['Tâm','Dực']],['nhanviec','Nhận việc, phỏng vấn',[0,8,10],[2,6,11],['Dực']],
 ['xuathanh','Xuất hành',[0,8,10,2],[6,7,9,11],['Nguy','Mão']],['antang','An táng',[1,8,11,5],[0,6,9,10],['Tâm','Đê']],
 ['cungle','Cúng lễ, cầu an',[1,8,7,10],[6],[]],['cattoc','Cắt tóc',[1,8,10,3],[6,11],['Hư']]];
function taskScore(i, v) { const minor = v[0] === 'cattoc' || v[0] === 'cungle';
  if (v[3].includes(i.truc) || v[4].includes(i.sao[0]) || i.xung || (!minor && i.avoid)) return 0;
  return Math.max(5, Math.min(99, i.score + (v[2].includes(i.truc) ? 12 : -6))); }

/* ---------- Ngày lễ ---------- */
const LE_D = { '1/1':['Tết Dương lịch',1],'3/2':['Thành lập Đảng CSVN'],'14/2':['Lễ tình nhân'],'27/2':['Thầy thuốc Việt Nam'],'8/3':['Quốc tế Phụ nữ'],'20/3':['Quốc tế Hạnh phúc'],'26/3':['Thành lập Đoàn TNCS'],'30/4':['Giải phóng miền Nam',1],'1/5':['Quốc tế Lao động',1],'7/5':['Chiến thắng Điện Biên Phủ'],'19/5':['Sinh nhật Bác Hồ'],'1/6':['Quốc tế Thiếu nhi'],'21/6':['Báo chí cách mạng'],'28/6':['Gia đình Việt Nam'],'27/7':['Thương binh Liệt sĩ',1],'19/8':['Cách mạng tháng Tám'],'2/9':['Quốc khánh',1],'10/10':['Giải phóng Thủ đô'],'13/10':['Doanh nhân Việt Nam'],'20/10':['Phụ nữ Việt Nam'],'20/11':['Nhà giáo Việt Nam'],'24/11':['Văn hóa Việt Nam',1],'22/12':['Quân đội Nhân dân'],'24/12':['Đêm Giáng sinh'],'25/12':['Giáng sinh'] };
const LE_A = { '1/1':['Mùng 1 Tết',1],'2/1':['Mùng 2 Tết',1],'3/1':['Mùng 3 Tết',1],'15/1':['Rằm tháng Giêng'],'3/3':['Tết Hàn thực'],'10/3':['Giỗ Tổ Hùng Vương',1],'15/4':['Phật Đản'],'5/5':['Tết Đoan Ngọ'],'15/7':['Vu Lan, rằm tháng Bảy'],'15/8':['Tết Trung thu'],'9/9':['Tết Trùng Cửu'],'10/10':['Tết Cơm mới'],'23/12':['Ông Công ông Táo'] };
function holidays(j) { const s = fromJd(j), l = lunar(j), r = [];
  const a = LE_D[s.d + '/' + s.m]; if (a && !(s.d === 24 && s.m === 11 && s.y < 2026)) r.push({ n: a[0], off: !!a[1] && !(s.d === 27 && s.m === 7 && s.y < 2027) });
  if (!l.leap) { const b = LE_A[l.d + '/' + l.m]; if (b) r.push({ n: b[0], off: !!b[1], am: 1 }); }
  if (l.m === 12 && l.d === l.len && lunar(j + 1).m === 1) r.push({ n: 'Giao thừa', off: true, am: 1 });
  if (tietOf(j) === 1 && tietStart(j)) r.push({ n: 'Tết Thanh minh', am: 1 });
  return r; }

/* ---------- Tuổi và vận hạn năm ---------- */
const CUUDIEU = { nam: ['Mộc Đức','La Hầu','Thổ Tú','Thủy Diệu','Thái Bạch','Thái Dương','Vân Hán','Kế Đô','Thái Âm'], nu: ['Thủy Diệu','Kế Đô','Vân Hán','Mộc Đức','Thái Âm','Thổ Tú','La Hầu','Thái Dương','Thái Bạch'] };
const SAOHAN = { 'Mộc Đức':[2,'Sao tốt. Dân gian cho là lợi việc hỷ, công việc ổn định.'],'La Hầu':[-2,'Sao xấu, nặng với nam. Nhắc giữ lời, tránh tranh cãi và giấy tờ sơ sài.'],'Thổ Tú':[-1,'Sao trung bình xấu. Nhắc đề phòng tiểu nhân, xích mích trong nhà.'],'Thủy Diệu':[1,'Sao khá, lợi tài lộc. Nhắc cẩn trọng lời nói và khi đi sông nước.'],'Thái Bạch':[-2,'Sao xấu về tiền bạc. Nhắc giữ quỹ dự phòng, không cho vay hay đầu tư theo cảm xúc.'],'Thái Dương':[2,'Sao tốt, hợp nam. Lợi công danh, tài lộc.'],'Vân Hán':[-1,'Sao trung bình. Nhắc tránh kiện tụng, nóng nảy.'],'Kế Đô':[-2,'Sao xấu, nặng với nữ. Nhắc giữ hòa khí gia đình.'],'Thái Âm':[1,'Sao tốt, hợp nữ. Lợi nhà cửa, đất đai.'] };
const TAMTAI = [[2,3,4],[11,0,1],[8,9,10],[5,6,7]];
const HOANGOC = [['Nhất Cát',1],['Nhì Nghi',1],['Tam Địa Sát',0],['Tứ Tấn Tài',1],['Ngũ Thọ Tử',0],['Lục Hoang Ốc',0]];
const KIMLAU = { 1:'Kim Lâu Thân (bản thân)',3:'Kim Lâu Thê (vợ chồng)',6:'Kim Lâu Tử (con cái)',8:'Kim Lâu Lục Súc (vật nuôi)' };
function person(b) { // {d,m,y,h(0-11 chi giờ|-1),g}
  const j = jd(b.d, b.m, b.y), l = lunar(j), c = yearCC(l.y); return { ...b, j, l, cc: c, na: NAPAM[INT(c / 2)], kua: kua(l.y, b.g), bz: batTu(j, b.h) }; }
function yearLuck(p, y) { const tuoi = y - p.l.y + 1, c = yearCC(y), b = c % 12, pb = p.cc % 12;
  const sao = CUUDIEU[p.g][tuoi % 9], tt = TAMTAI[pb % 4].indexOf(b), kl = KIMLAU[tuoi % 9], ho = tuoi >= 10 ? HOANGOC[(INT(tuoi / 10) - 1 + tuoi % 10) % 6] : null;
  const rel = chiRel(b, pb), na = NAPAM[INT(c / 2)], me = p.na[1]; let el, ep;
  if (SINH[na[1]] === me) [el, ep] = [`Năm hành ${na[1]} sinh mệnh ${me}: được trợ lực`, 1.5]; else if (SINH[me] === na[1]) [el, ep] = [`Mệnh ${me} sinh năm hành ${na[1]}: hao sức, bận rộn`, -.5];
  else if (KHAC[na[1]] === me) [el, ep] = [`Năm hành ${na[1]} khắc mệnh ${me}: nhiều áp lực`, -1.5]; else if (KHAC[me] === na[1]) [el, ep] = [`Mệnh ${me} khắc năm hành ${na[1]}: làm chủ được việc`, .5]; else [el, ep] = [`Năm và mệnh cùng hành ${me}: tương hòa`, 1];
  const bz = p.bz, db = bz.tru[2][1] % 12, rd = chiRel(b, db), h1 = canH(c % 10), h2 = CHIH[b], a1 = hop(bz, c), a2 = hopC(bz, c);
  const raw = SAOHAN[sao][0] * .8 + rel[1] * 1.8 + (tt >= 0 ? -1.5 : .5) + ep * .7 + rd[1] * 1.2 + a1 * .8 + a2 * 1.1, stars = Math.max(1, Math.min(5, Math.round((3 + raw * .45) * 2) / 2));
  const thang = Array.from({ length: 12 }, (_, i) => { const mc = monthCC(i + 1, y), r = chiRel(mc % 12, pb), me2 = NAPAM[INT(mc / 2)][1];
    const s = 52 + r[1] * 16 + (SINH[me2] === me ? 5 : KHAC[me2] === me ? -5 : 0) + (stars - 3) * 4 + hop(bz, mc) * 5 + hopC(bz, mc) * 7 + chiRel(mc % 12, db)[1] * 8; return { m: i + 1, cc: ccName(mc), rel: r[0], s: Math.round(Math.max(10, Math.min(95, s))) }; });
  return { y, tuoi, cc: c, score: Math.round(Math.max(8, Math.min(95, 50 + raw * 8))), rd, bzTxt: [`${h1 === h2 ? h1 : h1 + ' và ' + h2}`, a1 + a2], tt10: thapThan(bz.dm, c % 10), sao, saoTxt: SAOHAN[sao][1], saoP: SAOHAN[sao][0], tt, kl, ho, rel, el, ep, stars, thang }; }

/* ---------- Bát trạch ---------- */
const CUNG = { 1:['Khảm','Thủy'],2:['Khôn','Thổ'],3:['Chấn','Mộc'],4:['Tốn','Mộc'],6:['Càn','Kim'],7:['Đoài','Kim'],8:['Cấn','Thổ'],9:['Ly','Hỏa'] };
const kua = (y, g) => { let k = g === 'nam' ? mod(11 - y % 9, 9) : (y % 9 + 4) % 9; if (k === 0) k = 9; if (k === 5) k = g === 'nam' ? 2 : 8; return k; };
const BT = ['Sinh Khí','Thiên Y','Diên Niên','Phục Vị','Tuyệt Mệnh','Ngũ Quỷ','Lục Sát','Họa Hại'];
const BTTXT = ['tài lộc, danh tiếng','sức khỏe, quý nhân','hòa thuận, quan hệ bền','yên ổn, tinh thần vững','đại kỵ, tránh đặt cửa chính','hao tài, cãi vã','rắc rối, xáo trộn','thị phi, trục trặc nhỏ'];
const HUONG = { 1:'ĐN Đ N B TN ĐB TB T',2:'ĐB T TB TN B ĐN N Đ',3:'N B ĐN Đ T TB ĐB TN',4:'B N Đ ĐN ĐB TN T TB',6:'T ĐB TN TB N Đ B ĐN',7:'TB TN ĐB T Đ N ĐN B',8:'TN TB T ĐB ĐN B Đ N',9:'Đ ĐN B N TB T TN ĐB' };
const HTEN = { B:'Bắc',ĐB:'Đông Bắc',Đ:'Đông',ĐN:'Đông Nam',N:'Nam',TN:'Tây Nam',T:'Tây',TB:'Tây Bắc' }, HKUA = { 1:'B',8:'ĐB',3:'Đ',4:'ĐN',9:'N',2:'TN',7:'T',6:'TB' };
const batTrach = k => HUONG[k].split(' ').map((h, i) => ({ h, ten: HTEN[h], cung: BT[i], txt: BTTXT[i], tot: i < 4 }));
function compat(a, b) { const r = [], ca = a.cc % 10, cb = b.cc % 10, d = mod(ca - cb, 10), ma = a.na[1], mb = b.na[1];
  r.push(['Ngũ hành', `${a.na[0]} và ${b.na[0]}`, ma === mb ? 'Cùng hành, tương hòa' : SINH[ma] === mb || SINH[mb] === ma ? 'Tương sinh' : 'Tương khắc', ma === mb ? 1.5 : SINH[ma] === mb || SINH[mb] === ma ? 2 : 0]);
  r.push(['Thiên can', `${CAN[ca]} và ${CAN[cb]}`, d === 5 ? 'Tương hợp' : d === 4 || d === 6 ? 'Tương khắc' : 'Bình hòa', d === 5 ? 2 : d === 4 || d === 6 ? 0 : 1]);
  const c = chiRel(a.cc % 12, b.cc % 12); r.push(['Địa chi', `${CHI[a.cc % 12]} và ${CHI[b.cc % 12]}`, c[0], c[1] >= 1 ? 2 : c[1] >= 0 ? 1 : 0]);
  const x = batTrach(a.kua).find(h => h.h === HKUA[b.kua]); r.push(['Cung phi', `${CUNG[a.kua][0]} và ${CUNG[b.kua][0]}`, x.cung, x.tot ? (x.cung === 'Phục Vị' ? 1.5 : 2) : 0]);
  const t = r.reduce((s, v) => s + v[3], 0); return { r, t, pct: Math.round(t / 8 * 100) }; }

/* ---------- Lá số tử vi ---------- */
const CUNGLS = ['Mệnh','Phụ Mẫu','Phúc Đức','Điền Trạch','Quan Lộc','Nô Bộc','Thiên Di','Tật Ách','Tài Bạch','Tử Tức','Phu Thê','Huynh Đệ'];
const CUNGTXT = ['bản thân, tính cách','cha mẹ, cấp trên','phúc phần, họ hàng','nhà cửa, tài sản','công việc, sự nghiệp','bạn bè, đồng nghiệp, cấp dưới','đi lại, giao tiếp bên ngoài','sức khỏe','tiền bạc','con cái','hôn nhân','anh chị em'];
const HOA = ['Liêm Trinh,Phá Quân,Vũ Khúc,Thái Dương','Thiên Cơ,Thiên Lương,Tử Vi,Thái Âm','Thiên Đồng,Thiên Cơ,Văn Xương,Liêm Trinh','Thái Âm,Thiên Đồng,Thiên Cơ,Cự Môn','Tham Lang,Thái Âm,Hữu Bật,Thiên Cơ','Vũ Khúc,Tham Lang,Thiên Lương,Văn Khúc','Thái Dương,Vũ Khúc,Thiên Đồng,Thái Âm','Cự Môn,Thái Dương,Văn Khúc,Văn Xương','Thiên Lương,Tử Vi,Tả Phù,Vũ Khúc','Phá Quân,Cự Môn,Thái Âm,Tham Lang'].map(s => s.split(','));
function laSo(p) { if (!(p.h >= 0)) return null; const { m, d } = p.l, h = p.h, can = p.cc % 10, chi = p.cc % 12;
  const menh = mod(1 + m - h, 12), than = mod(1 + m + h, 12), P = Array.from({ length: 12 }, (_, i) => ({ chi: i, chinh: [], phu: [] }));
  const canDan = mod(can * 2 + 2, 10); P.forEach((x, i) => { x.can = mod(canDan + mod(i - 2, 12), 10); x.cung = mod(i - menh, 12); x.than = i === than; });
  const nm = NAPAM[INT(cc(P[menh].can, menh) / 2)][1], cuc = { Thủy:2,Mộc:3,Kim:4,Thổ:5,Hỏa:6 }[nm];
  const q = Math.ceil(d / cuc), r = q * cuc - d, tv = mod(1 + q + (r % 2 ? -r : r), 12), tp = mod(4 - tv, 12);
  const put = (n, i, k) => P[mod(i, 12)][k ? 'phu' : 'chinh'].push(n);
  [['Tử Vi',0],['Thiên Cơ',-1],['Thái Dương',-3],['Vũ Khúc',-4],['Thiên Đồng',-5],['Liêm Trinh',-8]].forEach(s => put(s[0], tv + s[1]));
  [['Thiên Phủ',0],['Thái Âm',1],['Tham Lang',2],['Cự Môn',3],['Thiên Tướng',4],['Thiên Lương',5],['Thất Sát',6],['Phá Quân',10]].forEach(s => put(s[0], tp + s[1]));
  const loc = [2,3,5,6,5,6,8,9,11,0][can], kv = [[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[6,2],[6,2],[3,5],[3,5]][can];
  [['Lộc Tồn',loc],['Kình Dương',loc + 1],['Đà La',loc - 1],['Tả Phù',3 + m],['Hữu Bật',11 - m],['Văn Xương',10 - h],['Văn Khúc',4 + h],['Thiên Khôi',kv[0]],['Thiên Việt',kv[1]],['Địa Không',11 - h],['Địa Kiếp',11 + h],['Thiên Mã',[2,11,8,5][chi % 4]],['Thái Tuế',chi]].forEach(s => put(s[0], s[1], 1));
  const tag = ['Hóa Lộc','Hóa Quyền','Hóa Khoa','Hóa Kỵ']; HOA[can].forEach((n, i) => { const x = P.find(z => z.chinh.includes(n) || z.phu.includes(n)); x.phu.push(tag[i]); });
  const thuan = (can % 2 === 0) === (p.g === 'nam'); P.forEach((x, i) => { const k = thuan ? mod(i - menh, 12) : mod(menh - i, 12); x.dv = cuc + k * 10; });
  return { P, menh, than, cuc, cucTen: nm + ' ' + { 2:'nhị',3:'tam',4:'tứ',5:'ngũ',6:'lục' }[cuc] + ' cục', amduong: (can % 2 ? 'Âm ' : 'Dương ') + p.g.replace('nu', 'nữ'), thuan }; }

const api = { satDem, HANH, canH, CHIH, thapThan, level, hourCC, MIN_Y, MAX_Y, CAN, CHI, CON, THU, TIET, TRUC, VIEC, CUNG, CUNGLS, CUNGTXT, KIMLAU, NAPAM, mod, jd, fromJd, lunar, lunarToJd, leapMonthOf, yearCC, monthCC, dayCC, ccName, tietOf, tietStart, sunLon, dayInfo, verdict, taskScore, holidays, person, yearLuck, batTrach, compat, laSo };
if (typeof module !== 'undefined') module.exports = api; else root.Lich = api;
})(typeof self !== 'undefined' ? self : this);
