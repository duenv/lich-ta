/* Hiểu câu nói tiếng Việt và tách thành sự kiện. Chạy ngay trên máy, không cần mạng. */
(function (g) {
  const SO = { không: 0, một: 1, mốt: 1, hai: 2, ba: 3, bốn: 4, tư: 4, năm: 5, lăm: 5, sáu: 6, bảy: 7, bẩy: 7, tám: 8, chín: 9, giêng: 1, chạp: 12 };
  const DV = '(?:một|mốt|hai|ba|bốn|tư|năm|lăm|sáu|bảy|bẩy|tám|chín)', NUM = `(\\d{1,4}|(?:hai|ba|bốn|năm) mươi(?: ${DV})?|(?:hai|ba) ${'(?:mốt|lăm)'}|mười(?: ${DV})?|giêng|chạp|${DV})`;
  const so = t => { if (t == null) return null; if (/^\d+$/.test(t)) return +t; let a = t.split(' '); if (a[0] === 'mười') return 10 + (a[1] ? SO[a[1]] : 0); if (a[1] === 'mươi') return SO[a[0]] * 10 + (a[2] ? SO[a[2]] : 0); if (a.length === 2) return SO[a[0]] * 10 + SO[a[1]]; return SO[t] ?? null; };
  const TH = { hai: 0, ba: 1, tư: 2, bốn: 2, năm: 3, sáu: 4, bảy: 5, bẩy: 5, 2: 0, 3: 1, 4: 2, 5: 3, 6: 4, 7: 5 };
  function doc(cau, today, L) {
    let O = ' ' + String(cau).normalize('NFC').replace(/[,;!?"“”()]/g, ' ').replace(/\.(?!\d)/g, ' ').replace(/\s+/g, ' ').trim() + ' ', s = O.toLowerCase(); if (s.length !== O.length) s = O;
    const lay = (re, f) => { const m = new RegExp(' ' + re + '(?= )').exec(s); if (!m) return null; if (f && f(m) === false) return null; const a = m.index + 1, b = m.index + m[0].length; s = s.slice(0, a) + '~'.repeat(b - a) + s.slice(b); O = O.slice(0, a) + '~'.repeat(b - a) + O.slice(b); return m; };
    const now = L.fromJd(today), nowA = L.lunar(today), wd = L.mod(today, 7), kq = { title: '', type: 'khac', cal: 'duong', d: 0, m: 0, y: 0, leap: false, time: '', rep: 'none', rem: 1, note: '', thieu: [] };
    let am = null, j = null, d = 0, m = 0, y = 0, buoi = '', remSet = false, repSet = false;
    /* loại việc */
    if (/ (giỗ|đám giỗ|kỵ) /.test(s)) kq.type = 'gio'; else if (/ (sinh nhật|mừng thọ|thôi nôi|đầy tháng) /.test(s)) kq.type = 'sinhnhat'; else if (/ (kỷ niệm|kỉ niệm|ngày cưới) /.test(s)) kq.type = 'kyniem'; else if (/ (họp|gặp|nộp|phỏng vấn|khám|hẹn|làm việc|công tác|deadline|báo cáo|ký|bàn giao|đi học|đón|thi|đóng tiền|thanh toán) /.test(s)) kq.type = 'hop';
    if (lay('(?:âm lịch|lịch âm|ngày âm|âm)')) am = true; else if (lay('(?:dương lịch|lịch dương|ngày dương)')) am = false;
    if (lay('(?:không cần nhắc|không nhắc|đừng nhắc)')) { kq.rem = -1; remSet = true; }
    lay(`(?:và |thì )?nhắc(?: nhở)?(?: cho)?(?: tôi| mình| con| em| anh| chị)?(?: trước| sớm| trước đó)? ${NUM} (ngày|tuần|tháng|tiếng|giờ|phút)(?: trước)?`, x => { const n = so(x[1]); if (/tiếng|giờ|phút/.test(x[2])) kq.rem = 0; else { const v = n * { ngày: 1, tuần: 7, tháng: 30 }[x[2]]; kq.rem = [1, 3, 7, 14, 30].reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a); } remSet = true; });
    if (lay('(?:hằng|hàng|mỗi|mọi) năm')) { kq.rep = 'year'; repSet = true; } else if (lay('(?:hằng|hàng|mỗi|mọi) tháng')) { kq.rep = 'month'; repSet = true; } else if (lay('(?:hằng|hàng|mỗi|mọi) tuần')) { kq.rep = 'week'; repSet = true; } else if (/ (?:mỗi|mọi|hằng|hàng) (?:thứ|chủ nhật)/.test(s)) { lay('(?:mỗi|mọi|hằng|hàng)(?= (?:thứ|chủ nhật))'); kq.rep = 'week'; repSet = true; }
    /* giờ */
    const gio = (h, p, b) => { if (h > 24 || p > 59) return false; if (h === 24) h = 0; if (/chiều|tối/.test(b) && h < 12) h += 12; else if (/đêm|khuya/.test(b)) { if (h === 12) h = 0; else if (h >= 6 && h < 12) h += 12; } else if (/trưa/.test(b) && h <= 3) h += 12; else if (/sáng/.test(b) && h === 12) h = 0; kq._h = h; kq._p = p; kq._b = b; };
    const VAO = '(?:vào lúc |vào khoảng |vào |lúc |khoảng )?', B = '(?: (?:buổi )?(sáng|trưa|chiều|tối|đêm|khuya)(?! nay| mai))?';
    lay(`${VAO}${NUM} giờ kém ${NUM}(?: phút)?${B}`, x => gio(so(x[1]) - 1, 60 - so(x[2]), x[3] || '')) || lay(`${VAO}${NUM} (?:giờ|h) (?:rưỡi|rưởi)${B}`, x => gio(so(x[1]), 30, x[2] || '')) || lay(`${VAO}${NUM} giờ ${NUM}(?: phút)?${B}(?! tháng)`, x => gio(so(x[1]), so(x[2]), x[3] || '')) || lay(`${VAO}(\\d{1,2}) ?(?:h|:|g) ?(\\d{2})(?: phút)?${B}`, x => gio(+x[1], +x[2], x[3] || '')) || lay(`${VAO}(?:${NUM} giờ|(\\d{1,2}) ?h)(?: đúng)?${B}`, x => gio(so(x[1] || x[2]), 0, x[3] || ''));
    /* ngày */
    const thangSau = (dd, l) => { for (let k = today; k <= today + 62; k++) { const o = l ? L.lunar(k) : L.fromJd(k); if (o.d === dd) return k; } return null; }, NAM = '(?: (?:năm )?(\\d{4})| năm (nay|sau|tới))?';
    const nam = (a, b) => a ? +a : b ? (b === 'nay' ? 0 : 1) : null;
    const dat = (dd, mm, yy) => { if (!(dd >= 1 && dd <= 31 && mm >= 1 && mm <= 12)) return false; d = dd; m = mm; y = yy ?? -1; };
    lay(`(?:vào )?(?:đêm )?giao thừa`, () => { am = true; let yy = nowA.y; j = L.lunarToJd(1, 1, yy + 1) - 1; O = O; }) ;
    if (j !== null) { /* giữ tên việc */ O = O.trimEnd() + ' '; kq._gt = 1; }
    if (j === null) {
      lay(`(?:vào )?(?:ngày )?rằm tháng ${NUM}${NAM}`, x => { am = true; kq._ram = 1; return dat(15, so(x[1]), nam(x[2], x[3])); }) ||
      lay(`(?:vào )?(?:ngày )?(mùng|mồng) ${NUM} (?:tết|tháng giêng)${NAM}`, x => { am = true; return dat(so(x[2]), 1, nam(x[3], x[4])); }) ||
      lay(`(?:vào )?(?:ngày )?(?:mùng |mồng )?${NUM} tháng ${NUM}${NAM}`, x => { if (/giêng|chạp/.test(x[2])) am = true; return dat(so(x[1]), so(x[2]), nam(x[3], x[4])); }) ||
      lay(`(?:vào )?(?:ngày )?(\\d{1,2})[/.-](\\d{1,2})(?:[/.-](\\d{4}))?${NAM}`, x => dat(+x[1], +x[2], nam(x[3] || x[4], x[5]))) ||
      lay('(?:vào )?(?:ngày )?rằm(?: này| tới)?', () => { am = true; j = thangSau(15, 1); kq._ram = 1; }) ||
      lay(`(?:vào )?(?:ngày )?(?:mùng|mồng) ${NUM}`, x => { if (am === null) am = true; const v = so(x[1]); if (v > 10) return false; j = thangSau(v, am); }) ||
      lay(`${NUM} (ngày|tuần|tháng) (?:nữa|tới|sau)`, x => { if (/ (?:thứ|tháng)$/.test(s.slice(0, x.index))) return false; j = x[2] === 'tháng' ? cong(so(x[1])) : today + so(x[1]) * (x[2] === 'tuần' ? 7 : 1); }) ||
      lay(`sau ${NUM} (ngày|tuần)`, x => { j = today + so(x[1]) * (x[2] === 'tuần' ? 7 : 1); }) ||
      lay('(?:vào )?(?:thứ (hai|ba|tư|bốn|năm|sáu|bảy|bẩy|[2-7])|(chủ nhật))(?: (tuần này|tuần sau|tuần tới|tuần sau nữa|này|sau|tới))?', x => { const w = x[2] ? 6 : TH[x[1]], k = x[3] || ''; j = /sau nữa/.test(k) ? today - wd + 14 + w : /sau|tuần tới/.test(k) ? today - wd + 7 + w : /tuần này/.test(k) ? today - wd + w : today + L.mod(w - wd, 7); }) ||
      lay('(?:vào )?(?:(?:buổi )?(sáng|trưa|chiều|tối|đêm) )?(?:ngày )?(?:kia|mốt|kìa)', x => { buoi = x[1] || ''; j = today + 2; }) ||
      lay('(?:vào )?(?:(?:buổi )?(sáng|trưa|chiều|tối|đêm) mai|(?:ngày )?mai)', x => { const k = O.slice(x.index, x.index + x[0].length); if (/Mai$/.test(k) && !/ngày|sáng|trưa|chiều|tối|đêm/i.test(k) && x.index > 1) return false; buoi = x[1] || ''; j = today + 1; }) ||
      lay('(?:vào )?(?:(?:buổi )?(sáng|trưa|chiều|tối|đêm) nay|hôm nay|bây giờ)', x => { buoi = x[1] || ''; j = today; }) ||
      lay('(?:vào )?cuối tuần(?: này| sau)?', x => { j = today + L.mod(5 - wd, 7) + (/sau/.test(x[0]) ? 7 : 0); }) ||
      lay('(?:vào )?tuần (?:sau|tới)', () => { j = today + 7; }) || lay('(?:vào )?tháng (?:sau|tới)', () => { j = cong(1); }) ||
      lay(`(?:vào )?ngày ${NUM}`, x => { const v = so(x[1]); if (v < 1 || v > 31) return false; j = thangSau(v, am); }); }
    function cong(n) { let mm = now.m + n, yy = now.y; while (mm > 12) { mm -= 12; yy++; } let dd = now.d; while (dd > 27 && L.fromJd(L.jd(dd, mm, yy)).d !== dd) dd--; return L.jd(dd, mm, yy); }
    if (am === null && d) am = kq.type === 'gio'; if (am) kq.cal = 'am';
    const tinh = yy => { if (!am) { const k = L.jd(d, m, yy), o = L.fromJd(k); return o.d === d && o.m === m ? k : null; } const k = L.lunarToJd(d, m, yy), o = k && L.lunar(k); return o && o.d === d && o.m === m ? k : d === 30 ? L.lunarToJd(29, m, yy) : null; };
    if (d) { const y0 = am ? nowA.y : now.y; if (y >= 1000) j = tinh(y); else if (y >= 0) j = tinh(y0 + y); else { j = tinh(y0); for (let i = 1; (j === null || j < today) && i < 5; i++) j = tinh(y0 + i); } }
    if (j !== null && (j < L.jd(1, 1, L.MIN_Y) || j > L.jd(31, 12, L.MAX_Y))) j = null;
    if (j !== null) { const o = am ? L.lunar(j) : L.fromJd(j); kq.d = d && am && d === 30 ? 30 : o.d; kq.m = o.m; kq.y = o.y; kq.leap = !!o.leap; if (kq.d === 30 && am && o.d !== 30) kq.d = o.d; } else kq.thieu.push('ngày');
    lay('(?:vào )?buổi (sáng|trưa|chiều|tối|đêm)', x => { buoi ||= x[1]; });
    if (kq._h !== undefined) { let h = kq._h; if (!kq._b) { if (buoi) { gio(h, kq._p, buoi); h = kq._h; } else if (h >= 1 && h <= 5) h += 12; } kq.time = String(h).padStart(2, '0') + ':' + String(kq._p).padStart(2, '0'); }
    if (!repSet && (kq.type === 'gio' || kq.type === 'sinhnhat' || kq.type === 'kyniem')) kq.rep = 'year'; if (am && kq.rep === 'week') kq.rep = 'none'; if (!remSet) kq.rem = kq.type === 'gio' ? 7 : 1;
    /* tên việc: phần còn lại */
    let t = O.replace(/~+/g, ' ').replace(/\s+/g, ' ').trim(); const DAU = /^(?:(?:hãy|nhờ|giúp|cho)\s+)?(?:(?:tôi|mình|em|con)\s+)?(?:(?:thêm|tạo|đặt|ghi|lưu|lên)\s+)?(?:(?:cho|giúp)\s+)?(?:(?:tôi|mình)\s+)?(?:(?:lịch|sự kiện|nhắc nhở|ghi chú)\s+)?(?:nhắc(?: nhở)?\s+)?(?:(?:tôi|mình)\s+)?(?:là\s+|rằng\s+)?/i, NOI = /^(?:vào|lúc|là|và|thì|có|sẽ|ngày|hôm|của|ở|nhé|nha|ạ|nhớ|phải|cần|đến|tới)\s+(?=\S)/i, CUOI = /\s+(?:vào|lúc|là|và|thì|ngày|hôm|nhé|nha|ạ|đấy|nghe|của|trước|nhắc|với|cho)$/i;
    t = t.replace(DAU, ''); for (let i = 0; i < 6; i++) t = t.replace(NOI, '').replace(CUOI, ''); t = t.trim();
    if (/^(?:nhé|nha|ạ|vào|lúc|là|và|ngày)$/i.test(t)) t = ''; if (kq._ram && (!t || /^(cúng|lễ)$/i.test(t))) t = (t || 'Cúng') + ' rằm' ; if (kq._gt && (!t || /^(cúng|lễ)$/i.test(t))) t = (t || 'Đêm') + ' giao thừa';
    if (t) kq.title = (t[0].toUpperCase() + t.slice(1)).slice(0, 120); else kq.thieu.push('tên việc'); for (const k of ['_h', '_p', '_b', '_ram', '_gt']) delete kq[k]; return kq; }
  g.Noi = { doc };
})(window);
