/* Bách khoa: danh nhân, chiến thắng lịch sử, ngày truyền thống. Phần chữ nằm sẵn trong app. Mỗi dòng một mục, các ô cách nhau bằng dấu | */
(function (g) {
  const BK = g.BachKhoa, dong = s => s.trim().split('\n').map(x => x.split('|').map(y => y.trim()));
  // tên | năm | vai trò | giới thiệu | dấu ấn (cách nhau ;) | ảnh | chú thích ảnh | bài Wikipedia nếu khác tên
  const nguoi = (nhom, ve, s) => dong(s).map(a => ({ loai: 'nhan', nhom, ve, ten: a[0], nam: a[1], phu: a[2], mo: a[3], y: a[4].split(';'), anh: a[5] || '', cap: a[6] || '', wiki: a[7] === '-' ? '' : a[7] || a[0] }));
  const NHAN = [
    ...nguoi('Dựng nước và chống Bắc thuộc', 'trong', `
Hùng Vương|Khoảng thế kỷ 7 đến 3 TCN|Các vua dựng nước Văn Lang|Danh xưng của các vua nước Văn Lang, nhà nước đầu tiên trong truyền thuyết và sử sách Việt Nam, đóng đô ở Phong Châu, nay thuộc Phú Thọ.|Gắn với nền văn hóa Đông Sơn, trống đồng và nghề lúa nước;Giỗ Tổ Hùng Vương mùng 10 tháng 3 âm là ngày nghỉ lễ của cả nước;Tín ngưỡng thờ cúng Hùng Vương được UNESCO ghi danh năm 2012|Tượng Hùng Vương tại Đền Hùng, Tao Đàn, tháng 12 năm 2021 (12).jpg|Tượng Hùng Vương ở công viên Tao Đàn, TP. Hồ Chí Minh
An Dương Vương|Thế kỷ 3 đến 2 TCN|Vua nước Âu Lạc|Tên là Thục Phán, hợp nhất người Âu Việt và Lạc Việt lập nước Âu Lạc, dời đô về Cổ Loa.|Xây thành Cổ Loa, tòa thành cổ nhiều vòng còn dấu tích ở Đông Anh, Hà Nội;Gắn với truyền thuyết nỏ thần và chuyện Mỵ Châu, Trọng Thủy|AnDuongVuong, crop.jpg|Tượng An Dương Vương
Hai Bà Trưng|Mất năm 43|Lãnh đạo khởi nghĩa, Trưng Nữ Vương|Hai chị em Trưng Trắc, Trưng Nhị ở Mê Linh, phất cờ chống nhà Đông Hán năm 40.|Thu phục nhiều quận, Trưng Trắc xưng vương, đóng đô ở Mê Linh;Giữ nền tự chủ khoảng ba năm trước khi Mã Viện đem quân sang;Được thờ ở đền Hai Bà Trưng, Hát Môn và Mê Linh|Hai Bà Trưng (tranh Đông Hồ).jpeg|Hai Bà Trưng trong tranh dân gian Đông Hồ
Bà Triệu|226–248|Thủ lĩnh khởi nghĩa chống Đông Ngô|Tên thường gọi là Triệu Thị Trinh, người Thanh Hóa, cùng anh là Triệu Quốc Đạt nổi dậy năm 248.|Nổi tiếng với hình ảnh cưỡi voi ra trận;Đền thờ và lễ hội ở Phú Điền, Thanh Hóa|Ba trieu cuoi voi.jpg|Bà Triệu cưỡi voi trong tranh dân gian
Lý Nam Đế|503–548|Hoàng đế nước Vạn Xuân|Tên là Lý Bí, khởi nghĩa đánh đuổi quân nhà Lương năm 542, lên ngôi đầu năm 544.|Đặt quốc hiệu Vạn Xuân, niên hiệu Thiên Đức;Dựng chùa Khai Quốc, tiền thân của chùa Trấn Quốc ở Hà Nội|Emperor Ly Nam De.jpg|Tượng thờ Lý Nam Đế
Triệu Việt Vương|524–571|Vua kế nghiệp nước Vạn Xuân|Tên là Triệu Quang Phục, tiếp tục kháng chiến chống quân Lương sau Lý Nam Đế.|Dùng lối đánh du kích ở đầm Dạ Trạch, nay thuộc Hưng Yên, nên còn gọi là Dạ Trạch Vương|Cong den tho Trieu Viet Vuong o Hung Yen.jpg|Cổng đền thờ Triệu Việt Vương ở Hưng Yên
Mai Thúc Loan|Mất năm 723|Mai Hắc Đế|Quê vùng Nghệ An, Hà Tĩnh, lãnh đạo khởi nghĩa Hoan Châu chống nhà Đường đầu thế kỷ 8.|Xưng đế, xây thành Vạn An ở Nam Đàn, Nghệ An;Đền thờ và lễ hội Vua Mai diễn ra đầu xuân|Mai hắc đế.png|Tượng đài Mai Hắc Đế|Mai Hắc Đế
Phùng Hưng|Khoảng 761–802|Bố Cái Đại Vương|Hào trưởng đất Đường Lâm, khởi nghĩa chống ách đô hộ nhà Đường cuối thế kỷ 8.|Chiếm phủ Tống Bình, tự cai quản đất nước một thời gian;Được dân tôn là Bố Cái Đại Vương, nghĩa là vua như cha mẹ|TuongPhungHung.jpg|Tượng thờ Phùng Hưng
Khúc Thừa Dụ|Mất năm 907|Người mở nền tự chủ|Hào trưởng đất Hồng Châu, nay thuộc Hải Phòng, giành quyền cai quản và xưng Tiết độ sứ năm 905.|Đặt nền móng tự chủ sau hơn nghìn năm Bắc thuộc;Con là Khúc Hạo tiếp tục cải cách hành chính, thuế khóa`),
    ...nguoi('Từ Ngô đến Hồ', 'trong', `
Ngô Quyền|898–944|Vua mở đầu thời độc lập|Người Đường Lâm, đánh tan quân Nam Hán trên sông Bạch Đằng năm 938.|Xưng vương năm 939, đóng đô ở Cổ Loa;Chiến thắng của ông chấm dứt thời kỳ Bắc thuộc|Tượng Ngô Quyền.jpg|Tượng Ngô Quyền
Đinh Tiên Hoàng|924–979|Hoàng đế nhà Đinh|Tên là Đinh Bộ Lĩnh, dẹp loạn 12 sứ quân, thống nhất đất nước năm 968.|Đặt quốc hiệu Đại Cồ Việt, đóng đô ở Hoa Lư, Ninh Bình;Cho đúc tiền Thái Bình hưng bảo|VuaDinhTienHoang.jpg|Tượng vua Đinh Tiên Hoàng
Lê Đại Hành|941–1005|Hoàng đế nhà Tiền Lê|Tên là Lê Hoàn, Thập đạo tướng quân thời Đinh, lên ngôi năm 980 khi quân Tống sắp sang.|Đánh bại quân Tống năm 981;Mở lệ vua cày ruộng tịch điền khuyến khích nghề nông|Le Dai Hanh.jpg|Tượng vua Lê Đại Hành
Lý Thái Tổ|974–1028|Vua sáng lập nhà Lý|Tên là Lý Công Uẩn, người Cổ Pháp, Bắc Ninh, lên ngôi năm 1009.|Ban Chiếu dời đô, chuyển kinh đô từ Hoa Lư ra Thăng Long năm 1010;Mở đầu triều đại kéo dài hơn 200 năm|Tượng Lý Thái Tổ.jpeg|Tượng Lý Thái Tổ
Vạn Hạnh|Mất năm 1018|Thiền sư, người nuôi dạy Lý Công Uẩn|Thiền sư đất Cổ Pháp, giỏi Phật học và mưu lược, giúp vua Lê Đại Hành rồi nhà Lý.|Góp phần đưa Lý Công Uẩn lên ngôi trong hòa bình
Lý Thường Kiệt|1019–1105|Danh tướng nhà Lý|Chỉ huy cuộc kháng chiến chống Tống năm 1075 đến 1077.|Chủ động đánh sang Ung Châu, Khâm Châu, Liêm Châu để chặn trước;Lập phòng tuyến sông Như Nguyệt;Bài thơ Nam quốc sơn hà thường được gắn với tên ông|Tuong Ly Thuong Kiet, DNQT.jpg|Tượng Lý Thường Kiệt
Ỷ Lan|Khoảng 1044–1117|Nguyên phi, Hoàng thái hậu nhà Lý|Xuất thân từ gái hái dâu, hai lần thay vua trông coi việc nước.|Lo việc hậu phương khi vua Lý Thánh Tông đánh trận;Bỏ tiền chuộc con gái nhà nghèo bị bán làm nô|Statue of Queen Mother Ỷ Lan, 2013.png|Tượng Nguyên phi Ỷ Lan
Trần Thủ Độ|1194–1264|Thái sư đầu triều Trần|Người sắp đặt việc chuyển ngôi từ nhà Lý sang nhà Trần năm 1225.|Giữ vững lòng quân trong lần chống Mông Cổ đầu tiên;Nổi tiếng với câu trả lời vua: đầu thần chưa rơi xuống đất, xin bệ hạ đừng lo
Trần Thái Tông|1218–1277|Vua đầu triều Trần|Tên là Trần Cảnh, trực tiếp ra trận chống quân Mông Cổ năm 1258.|Mở nhiều khoa thi, chỉnh đốn luật lệ;Là nhà Phật học, tác giả Khóa hư lục|Lăng Trần Thái Tông.jpg|Lăng Trần Thái Tông ở khu di tích nhà Trần, Hưng Yên
Trần Hưng Đạo|Khoảng 1228–1300|Quốc công Tiết chế, Hưng Đạo Đại Vương|Tên là Trần Quốc Tuấn, tổng chỉ huy quân đội trong hai lần chống quân Nguyên năm 1285 và 1288.|Viết Hịch tướng sĩ và Binh thư yếu lược;Nêu kế khoan thư sức dân để giữ nước;Dân gian tôn là Đức Thánh Trần, giỗ ngày 20 tháng 8 âm|Tượng đồng Trần Hưng Đạo tại đền Kiếp Bạc.jpg|Tượng Trần Hưng Đạo ở đền Kiếp Bạc
Trần Quang Khải|1241–1294|Thượng tướng Thái sư nhà Trần|Hoàng tử của vua Trần Thái Tông, vừa cầm quân vừa coi việc triều chính.|Chỉ huy trận Chương Dương, mở đường về lại Thăng Long năm 1285;Tác giả bài thơ Tụng giá hoàn kinh sư
Trần Nhân Tông|1258–1308|Vua anh hùng, Phật hoàng|Lãnh đạo hai lần thắng quân Nguyên, sau nhường ngôi đi tu ở Yên Tử.|Cùng Thượng hoàng mở hội nghị Diên Hồng hỏi ý bô lão;Sáng lập thiền phái Trúc Lâm Yên Tử|Trần Nhân Tông TLĐSXSCĐ.png|Trần Nhân Tông trong tranh Trúc Lâm đại sĩ xuất sơn đồ
Trần Quốc Toản|1267–1285|Hoài Văn hầu, tướng trẻ nhà Trần|Vì còn nhỏ không được dự hội nghị Bình Than, tức giận bóp nát quả cam lúc nào không hay.|Tự lập đội quân với lá cờ thêu sáu chữ Phá cường địch, báo hoàng ân;Lập công trong cuộc kháng chiến năm 1285|Bảo tàng Lịch sử TP (Chạm nổi Trần Quốc Toản bóp cam) (3).jpg|Phù điêu Trần Quốc Toản bóp nát quả cam
Phạm Ngũ Lão|1255–1320|Danh tướng nhà Trần|Người làng Phù Ủng, Hưng Yên, xuất thân bình dân, con rể Trần Hưng Đạo.|Gắn với chuyện mải nghĩ việc nước, giáo đâm vào đùi mà không hay;Tác giả bài thơ Thuật hoài|Đền thờ Đức Thánh Trần, Quận 1, tháng 12 năm 2021 (ban thờ Điện Súy tướng quân) (3).jpg|Ban thờ Phạm Ngũ Lão trong đền Đức Thánh Trần
Mạc Đĩnh Chi|1272–1346|Lưỡng quốc Trạng nguyên|Đỗ Trạng nguyên năm 1304, nổi tiếng học giỏi, sống thanh liêm.|Đi sứ nhà Nguyên, được nể trọng vì tài ứng đối|Đền thờ Đức Thánh Trần ở Tân Phú n2022 (thờ Mạc Đĩnh Chi) (3).jpg|Bàn thờ Mạc Đĩnh Chi
Chu Văn An|1292–1370|Nhà giáo, người thầy muôn đời|Mở trường Huỳnh Cung, dạy ở Quốc Tử Giám, nổi tiếng cương trực.|Dâng Thất trảm sớ xin chém bảy gian thần rồi treo ấn từ quan;Được thờ ở Văn Miếu;UNESCO cùng kỷ niệm 650 năm ngày mất|Institut des Fils de lEtat (Temple de la littérature, Hanoi) (4356119550).jpg|Tượng thờ Chu Văn An ở Văn Miếu, Hà Nội
Tuệ Tĩnh|Thế kỷ 14|Danh y, thiền sư|Quê Hải Dương cũ, được coi là một tổ sư của thuốc Nam.|Chủ trương Nam dược trị Nam nhân, dùng thuốc Nam chữa bệnh người Nam;Để lại Nam dược thần hiệu và Hồng Nghĩa giác tư y thư
Hồ Quý Ly|1336–1407|Vua sáng lập nhà Hồ, nhà cải cách|Đại thần cuối thời Trần, lên ngôi năm 1400, đặt quốc hiệu Đại Ngu.|Phát hành tiền giấy, hạn chế ruộng đất và gia nô;Xây Thành nhà Hồ ở Thanh Hóa, Di sản thế giới từ năm 2011|Cổng Bắc thành nhà Hồ .jpg|Cổng bắc Thành nhà Hồ`),
    ...nguoi('Từ Lê sơ đến Tây Sơn', 'trong', `
Lê Lợi|1385–1433|Vua Lê Thái Tổ|Hào trưởng đất Lam Sơn, Thanh Hóa, dấy binh chống quân Minh năm 1418.|Lãnh đạo mười năm khởi nghĩa, giành lại độc lập;Lên ngôi năm 1428, mở đầu nhà Hậu Lê;Gắn với truyền thuyết trả gươm ở hồ Hoàn Kiếm|Le Loi statue.JPG|Tượng vua Lê Lợi|Lê Thái Tổ
Nguyễn Trãi|1380–1442|Nhà chiến lược, nhà văn hóa|Dâng Bình Ngô sách, giúp Lê Lợi suốt cuộc khởi nghĩa Lam Sơn.|Viết Bình Ngô đại cáo, Quốc âm thi tập, Dư địa chí;Mất trong vụ án Lệ Chi Viên, được vua Lê Thánh Tông minh oan năm 1464;UNESCO cùng kỷ niệm 600 năm ngày sinh năm 1980|Nguyen Trai.jpg|Chân dung Nguyễn Trãi, tranh vẽ
Lê Thánh Tông|1442–1497|Vị vua của thời thịnh trị Hồng Đức|Trị vì từ năm 1460 đến 1497, thời kỳ phát triển rực rỡ của Đại Việt.|Ban hành Bộ luật Hồng Đức;Cho dựng bia tiến sĩ ở Văn Miếu, lập bản đồ Hồng Đức;Lập hội thơ Tao Đàn|Le Thanh Tong (cropped).png|Vua Lê Thánh Tông
Lương Thế Vinh|1441–1496|Trạng Lường, nhà toán học|Quê Nam Định cũ, đỗ Trạng nguyên năm 1463.|Soạn Đại thành toán pháp, sách toán dùng trong nhiều đời;Viết Hý phường phả lục về nghệ thuật sân khấu
Ngô Sĩ Liên|Thế kỷ 15|Nhà sử học|Đỗ tiến sĩ năm 1442, làm sử quan thời Lê Thánh Tông.|Biên soạn Đại Việt sử ký toàn thư năm 1479, bộ quốc sử quan trọng còn lưu truyền
Nguyễn Bỉnh Khiêm|1491–1585|Trạng Trình, nhà thơ, nhà giáo|Đỗ Trạng nguyên thời Mạc, về quê Vĩnh Bảo, Hải Phòng mở am Bạch Vân dạy học.|Học trò có nhiều người nổi tiếng;Để lại Bạch Vân am thi tập và Bạch Vân quốc ngữ thi;Dân gian lưu truyền nhiều câu sấm Trạng Trình|Trạng Trình Nguyễn Bỉnh Khiêm n.jpg|Tượng Trạng Trình Nguyễn Bỉnh Khiêm
Nguyễn Hoàng|1525–1613|Chúa Tiên, người mở đất Đàng Trong|Vào trấn thủ Thuận Hóa năm 1558, đặt nền móng cho các chúa Nguyễn.|Khai khẩn đất đai, mở rộng buôn bán;Cho dựng chùa Thiên Mụ năm 1601
Đào Duy Từ|1572–1634|Quân sư của chúa Nguyễn|Quê Thanh Hóa, vì là con nhà hát xướng nên không được đi thi, bèn vào Đàng Trong.|Thiết kế lũy Trường Dục và lũy Thầy ở Quảng Bình;Soạn binh thư Hổ trướng khu cơ
Nguyễn Hữu Cảnh|1650–1700|Người có công lập đất Gia Định|Vâng lệnh chúa Nguyễn Phúc Chu vào kinh lược phía Nam năm 1698.|Lập phủ Gia Định, mốc ra đời của Sài Gòn, TP. Hồ Chí Minh ngày nay;Được nhiều đình ở Nam Bộ thờ làm Thành hoàng|Chân dung Nguyễn Hữu Cảnh.jpg|Chân dung Nguyễn Hữu Cảnh, tranh vẽ
Đoàn Thị Điểm|1705–1748|Hồng Hà nữ sĩ|Nữ sĩ thời Lê trung hưng, giỏi thơ văn, mở trường dạy học.|Bản dịch Chinh phụ ngâm bằng chữ Nôm thường được cho là của bà;Viết Truyền kỳ tân phả|Nhà lưu niệm Hồng Hà nữ sĩ Đoàn Thị Điểm.jpg|Nhà lưu niệm Đoàn Thị Điểm
Lê Hữu Trác|1724–1791|Hải Thượng Lãn Ông, đại danh y|Quê Hưng Yên, sống và chữa bệnh ở Hương Sơn, Hà Tĩnh.|Soạn Hải Thượng y tông tâm lĩnh, bộ sách lớn của y học cổ truyền;Viết Thượng kinh ký sự kể chuyến lên kinh chữa bệnh cho phủ chúa;Đề cao y đức của người thầy thuốc;UNESCO cùng kỷ niệm 300 năm ngày sinh|Tượng Đài Hải Thượng Lãn Ông.jpg|Tượng đài Hải Thượng Lãn Ông|Hải Thượng Lãn Ông
Lê Quý Đôn|1726–1784|Nhà bác học thế kỷ 18|Quê Thái Bình cũ, nay thuộc Hưng Yên, thi Hội, thi Đình đều đỗ đầu.|Để lại Kiến văn tiểu lục, Vân đài loại ngữ, Phủ biên tạp lục, Đại Việt thông sử;Ghi chép nhiều tư liệu quý về Hoàng Sa, Trường Sa|Statue of Le Quy Don cropped.png|Tượng Lê Quý Đôn
Quang Trung|1753–1792|Nguyễn Huệ, hoàng đế Tây Sơn|Người Bình Định cũ, cùng hai anh lãnh đạo phong trào Tây Sơn.|Thắng quân Xiêm ở Rạch Gầm, Xoài Mút năm 1785;Đại phá quân Thanh dịp Tết Kỷ Dậu 1789;Khuyến khích dùng chữ Nôm, ban Chiếu khuyến nông|Quang Trung statue 02.jpg|Tượng vua Quang Trung
Ngô Thì Nhậm|1746–1803|Danh sĩ, nhà ngoại giao|Đỗ tiến sĩ năm 1775, sau theo giúp Tây Sơn.|Hiến kế lui quân về Tam Điệp, Biện Sơn cuối năm 1788;Lo việc bang giao với nhà Thanh sau chiến thắng|Ngô Thì Nhậm.jpg|Tượng Ngô Thì Nhậm
Bùi Thị Xuân|Mất năm 1802|Nữ tướng Tây Sơn|Quê Bình Định cũ, vợ tướng Trần Quang Diệu.|Nổi tiếng giỏi võ, luyện đội tượng binh;Chiến đấu đến những ngày cuối của triều Tây Sơn|Bùi Thị Xuân.jpg|Tượng Bùi Thị Xuân`),
    ...nguoi('Thời Nguyễn và chống Pháp', 'sach', `
Nguyễn Du|1766–1820|Đại thi hào, tác giả Truyện Kiều|Quê Tiên Điền, Nghi Xuân, Hà Tĩnh, tên chữ Tố Như. Có tài liệu ghi năm sinh 1765.|Truyện Kiều là đỉnh cao của thơ Nôm, đã dịch ra nhiều thứ tiếng;Còn có Văn tế thập loại chúng sinh và ba tập thơ chữ Hán;UNESCO cùng kỷ niệm 250 năm ngày sinh|Tượng đài cụ Nguyễn Du.jpg|Tượng đài Nguyễn Du
Hồ Xuân Hương|Cuối thế kỷ 18, đầu thế kỷ 19|Bà chúa thơ Nôm|Thân thế còn nhiều điều chưa rõ, thường được cho là người gốc Quỳnh Lưu, Nghệ An.|Thơ Nôm sắc sảo, bênh vực phận phụ nữ;Nổi tiếng với Bánh trôi nước, Tự tình, Mời trầu;UNESCO cùng kỷ niệm năm 2022|Ho Xuan Huong.png|Hồ Xuân Hương, tranh vẽ
Gia Long|1762–1820|Vua sáng lập nhà Nguyễn|Tên là Nguyễn Ánh, lên ngôi năm 1802, đóng đô ở Huế.|Thống nhất đất nước từ Bắc vào Nam, đặt quốc hiệu Việt Nam năm 1804;Cho xây Kinh thành Huế, ban hành Hoàng Việt luật lệ|Emperor Gia Long.jpg|Vua Gia Long, tranh vẽ
Minh Mạng|1791–1841|Vua thứ hai nhà Nguyễn|Trị vì từ năm 1820 đến 1841, tổ chức bộ máy nhà nước chặt chẽ.|Chia cả nước thành các tỉnh trong cải cách 1831, 1832;Đổi quốc hiệu thành Đại Nam năm 1838;Cho đúc Cửu đỉnh ở Huế|Minh Mang.gif|Vua Minh Mạng, tranh vẽ
Nguyễn Công Trứ|1778–1858|Nhà thơ, người khai hoang lấn biển|Quê Nghi Xuân, Hà Tĩnh, làm quan nhiều lần thăng giáng.|Tổ chức khẩn hoang lập huyện Tiền Hải và Kim Sơn;Nổi tiếng với thể ca trù, hát nói|Nguyen Cong Tru bronze statue.jpg|Tượng đồng Nguyễn Công Trứ
Bà Huyện Thanh Quan|1805–1848|Nữ sĩ thơ Đường luật|Tên là Nguyễn Thị Hinh, quê vùng Hồ Tây, Hà Nội.|Tác giả Qua Đèo Ngang, Thăng Long thành hoài cổ;Từng được mời vào cung dạy học
Cao Bá Quát|1808–1855|Nhà thơ, danh sĩ|Quê Gia Lâm, Hà Nội, nổi tiếng văn hay chữ tốt, tính ngang tàng.|Để lại hàng nghìn bài thơ chữ Hán;Tham gia khởi nghĩa Mỹ Lương chống triều đình
Nguyễn Tri Phương|1800–1873|Danh tướng chống Pháp|Chỉ huy quân triều Nguyễn ở Đà Nẵng, Gia Định rồi Hà Nội.|Bị thương khi thành Hà Nội thất thủ năm 1873, từ chối cứu chữa và mất sau đó
Hoàng Diệu|1829–1882|Tổng đốc Hà Ninh|Quê Quảng Nam, giữ thành Hà Nội khi quân Pháp đánh lần hai năm 1882.|Chỉ huy giữ thành đến cùng và chết theo thành;Được thờ cùng Nguyễn Tri Phương ở cửa Bắc thành Hà Nội
Trương Định|1820–1864|Bình Tây Đại nguyên soái|Quê Quảng Ngãi, lập đồn điền ở Gò Công.|Không theo lệnh bãi binh, ở lại cùng dân chống Pháp|Truong Dinh.JPG|Trương Định, tranh vẽ
Nguyễn Trung Trực|1838–1868|Thủ lĩnh nghĩa quân Nam Bộ|Xuất thân dân chài ở Long An cũ.|Đốt tàu L'Espérance trên sông Nhật Tảo năm 1861;Đánh đồn Rạch Giá năm 1868;Để lại câu nói về cỏ nước Nam và người Nam đánh Tây|Tượng Nguyễn Trung Trực.jpg|Tượng Nguyễn Trung Trực
Nguyễn Đình Chiểu|1822–1888|Nhà thơ, thầy đồ, thầy thuốc|Mù cả hai mắt vẫn dạy học, chữa bệnh, viết văn giúp dân.|Tác giả Lục Vân Tiên, Văn tế nghĩa sĩ Cần Giuộc;Dùng ngòi bút cổ vũ phong trào chống Pháp;UNESCO cùng kỷ niệm 200 năm ngày sinh|Lăng Nguyễn Đình Chiểu.jpg|Lăng Nguyễn Đình Chiểu ở Ba Tri
Nguyễn Trường Tộ|Khoảng 1830–1871|Nhà canh tân|Trí thức Công giáo quê Nghệ An, từng ra nước ngoài học hỏi.|Gửi triều đình Tự Đức hàng chục bản điều trần xin cải cách giáo dục, kinh tế, quốc phòng
Trương Vĩnh Ký|1837–1898|Học giả, nhà báo|Quê Vĩnh Long, biết nhiều ngôn ngữ.|Trông coi Gia Định báo, tờ báo chữ quốc ngữ đầu tiên;Phiên âm và phổ biến nhiều sách bằng chữ quốc ngữ
Hàm Nghi|1871–1944|Vị vua yêu nước|Lên ngôi năm 1884 khi còn nhỏ, rời kinh thành sau sự biến tháng 7 năm 1885.|Xuống chiếu Cần Vương kêu gọi cả nước chống Pháp;Bị bắt năm 1888 rồi bị đày sang Algérie, thành họa sĩ|Ngomon2.jpg|Ngọ Môn, Kinh thành Huế
Phan Đình Phùng|1847–1895|Lãnh đạo khởi nghĩa Hương Khê|Quê Đức Thọ, Hà Tĩnh, đỗ Đình nguyên tiến sĩ.|Lãnh đạo cuộc khởi nghĩa lớn và bền bỉ của phong trào Cần Vương;Cùng Cao Thắng chế tạo súng theo mẫu của Pháp
Hoàng Hoa Thám|1858–1913|Đề Thám, hùm thiêng Yên Thế|Thủ lĩnh cuộc khởi nghĩa nông dân ở Yên Thế, Bắc Giang cũ.|Cầm cự với quân Pháp gần 30 năm, hai lần buộc đối phương giảng hòa
Nguyễn Khuyến|1835–1909|Tam nguyên Yên Đổ, nhà thơ làng quê|Quê Hà Nam cũ, đỗ đầu cả ba kỳ thi Hương, Hội, Đình.|Nổi tiếng với chùm thơ thu Thu điếu, Thu ẩm, Thu vịnh;Cáo quan về quê, không hợp tác với Pháp
Phan Bội Châu|1867–1940|Nhà cách mạng, người khởi xướng Đông Du|Quê Nam Đàn, Nghệ An, lập Duy Tân hội năm 1904.|Đưa hàng trăm thanh niên sang Nhật học;Viết Việt Nam vong quốc sử;Sống những năm cuối ở Bến Ngự, Huế|Tượng Phan Bội Châu tại Huế.jpg|Tượng Phan Bội Châu ở Huế
Phan Châu Trinh|1872–1926|Nhà cải cách, chủ trương dân quyền|Quê Quảng Nam, đỗ Phó bảng rồi từ quan.|Khởi xướng phong trào Duy Tân: khai dân trí, chấn dân khí, hậu dân sinh;Đám tang năm 1926 thành sự kiện lớn cả nước|Mộ Phan Châu Trinh.JPG|Mộ Phan Châu Trinh ở TP. Hồ Chí Minh
Huỳnh Thúc Kháng|1876–1947|Chí sĩ, quyền Chủ tịch nước năm 1946|Quê Quảng Nam, từng bị đày ra Côn Đảo.|Sáng lập báo Tiếng Dân ở Huế;Giữ quyền Chủ tịch nước khi Chủ tịch Hồ Chí Minh sang Pháp
Lương Văn Can|1854–1927|Nhà giáo, thầy của giới doanh thương|Quê Thường Tín, Hà Nội.|Đứng đầu Đông Kinh Nghĩa Thục năm 1907;Viết sách dạy đạo đức và cách làm nghề buôn
Bạch Thái Bưởi|1874–1932|Nhà tư sản dân tộc, vua tàu thủy|Xuất thân nghèo ở Hà Đông, gây dựng đội tàu cạnh tranh với tàu nước ngoài.|Vận động người Việt đi tàu của người Việt;Mở rộng sang khai mỏ than, in ấn, xuất bản báo
Nguyễn Thái Học|1902–1930|Lãnh đạo Việt Nam Quốc dân Đảng|Quê Vĩnh Phúc cũ, lập đảng năm 1927.|Lãnh đạo khởi nghĩa Yên Bái tháng 2 năm 1930;Hy sinh ở Yên Bái cùng các đồng chí ngày 17 tháng 6 năm 1930`),
    ...nguoi('Cách mạng và kháng chiến thế kỷ 20', 'co', `
Hồ Chí Minh|1890–1969|Chủ tịch nước đầu tiên của nước Việt Nam Dân chủ Cộng hòa|Quê Nam Đàn, Nghệ An, ra đi tìm đường cứu nước năm 1911, từng dùng tên Nguyễn Ái Quốc.|Chủ trì thành lập Đảng Cộng sản Việt Nam năm 1930;Đọc Tuyên ngôn Độc lập ngày 2 tháng 9 năm 1945;Tác giả Nhật ký trong tù, Đường Kách mệnh;Nghị quyết của UNESCO năm 1987 về kỷ niệm 100 năm ngày sinh|Lăng Bác - NKS.jpg|Lăng Chủ tịch Hồ Chí Minh, Hà Nội
Tôn Đức Thắng|1888–1980|Chủ tịch nước|Quê An Giang, xuất thân thợ máy, từng bị giam nhiều năm ở Côn Đảo.|Lập Công hội bí mật ở Sài Gòn đầu thập niên 1920;Làm Chủ tịch nước từ năm 1969 đến 1980|Bảo tàng Tôn Đức Thắng..jpg|Bảo tàng Tôn Đức Thắng, TP. Hồ Chí Minh
Trần Phú|1904–1931|Tổng Bí thư đầu tiên của Đảng|Quê gốc Hà Tĩnh.|Soạn Luận cương chính trị tháng 10 năm 1930;Mất trong nhà tù ở Sài Gòn khi 27 tuổi|THPT Trần Phú TP.HCM - Tượng Trần Phú (1).JPG|Tượng Trần Phú ở TP. Hồ Chí Minh
Nguyễn Thị Minh Khai|1910–1941|Nhà cách mạng|Quê Vinh, Nghệ An, từng dự Đại hội Quốc tế Cộng sản lần thứ 7 ở Moskva.|Làm Bí thư Thành ủy Sài Gòn, Chợ Lớn;Bị Pháp xử bắn ở Hóc Môn năm 1941
Võ Thị Sáu|1933–1952|Nữ anh hùng|Quê Bà Rịa, tham gia công an xung phong Đất Đỏ khi còn rất trẻ.|Bị xử bắn ở Côn Đảo tháng 1 năm 1952;Mộ ở nghĩa trang Hàng Dương được nhiều người viếng|Vo Thi Sau memorial.jpg|Tượng đài Võ Thị Sáu
Võ Nguyên Giáp|1911–2013|Đại tướng đầu tiên của Quân đội nhân dân Việt Nam|Quê Quảng Bình cũ, xuất thân thầy giáo dạy sử.|Chỉ huy đội Việt Nam Tuyên truyền Giải phóng quân từ ngày 22 tháng 12 năm 1944;Tổng chỉ huy chiến dịch Điện Biên Phủ năm 1954;Bộ trưởng Bộ Quốc phòng nhiều năm|The Victory Monument of Dien Bien Phu (front).jpg|Tượng đài Chiến thắng Điện Biên Phủ
Trường Chinh|1907–1988|Tổng Bí thư, nhà lý luận|Tên là Đặng Xuân Khu, quê Nam Định cũ.|Viết Kháng chiến nhất định thắng lợi;Giữ chức Tổng Bí thư khi chuẩn bị đường lối Đổi mới năm 1986
Phạm Văn Đồng|1906–2000|Thủ tướng, nhà ngoại giao|Quê Quảng Ngãi.|Trưởng đoàn Việt Nam Dân chủ Cộng hòa ở Hội nghị Genève 1954;Đứng đầu Chính phủ từ năm 1955 đến 1987
Lê Duẩn|1907–1986|Tổng Bí thư|Quê Quảng Trị, hoạt động nhiều năm ở miền Nam.|Viết Đề cương cách mạng miền Nam năm 1956;Đứng đầu Đảng từ năm 1960 đến 1986
Nguyễn Văn Linh|1915–1998|Tổng Bí thư thời đầu Đổi mới|Quê Hưng Yên, hoạt động lâu năm ở Sài Gòn.|Tổng Bí thư giai đoạn 1986 đến 1991;Viết loạt bài báo Những việc cần làm ngay
Võ Văn Kiệt|1922–2008|Thủ tướng giai đoạn 1991 đến 1997|Quê Vĩnh Long, còn gọi là Sáu Dân.|Gắn với đường dây 500 kV Bắc Nam và nhiều công trình lớn thời Đổi mới`),
    ...nguoi('Khoa học, giáo dục', 'sach', `
Tạ Quang Bửu|1910–1986|Giáo sư, nhà khoa học và giáo dục|Quê Nghệ An, giỏi toán, vật lý và nhiều ngoại ngữ.|Từng làm Bộ trưởng Bộ Quốc phòng, sau là Bộ trưởng Bộ Đại học và Trung học chuyên nghiệp;Góp phần đặt nền cho giáo dục đại học;Tên ông được đặt cho một giải thưởng khoa học
Trần Đại Nghĩa|1913–1997|Kỹ sư chế tạo vũ khí|Tên là Phạm Quang Lễ, quê Vĩnh Long, về nước cùng Chủ tịch Hồ Chí Minh năm 1946.|Chế tạo súng bazooka và súng không giật trong kháng chiến chống Pháp;Anh hùng Lao động đợt đầu tiên năm 1952
Tôn Thất Tùng|1912–1982|Bác sĩ phẫu thuật gan|Lớn lên ở Huế, làm việc nhiều năm ở Bệnh viện Việt Đức.|Phương pháp cắt gan mang tên ông được giới y khoa thế giới biết đến;Đặt nền cho phẫu thuật tim ở Việt Nam
Đặng Văn Ngữ|1910–1967|Bác sĩ, nhà ký sinh trùng học|Quê Huế, học ở Nhật rồi về nước tham gia kháng chiến.|Sản xuất nước lọc penicillin tại chiến khu;Đi đầu chống sốt rét, hy sinh ở Trường Sơn
Lương Định Của|1920–1975|Nhà nông học|Quê Sóc Trăng, học di truyền giống ở Nhật.|Lai tạo nhiều giống lúa, cây ăn quả;Phổ biến kỹ thuật cấy ngửa tay, thẳng hàng
Nguyễn Văn Huyên|1905–1975|Nhà dân tộc học, Bộ trưởng Giáo dục|Tiến sĩ văn khoa Đại học Sorbonne, Pháp.|Tác giả Văn minh Việt Nam;Làm Bộ trưởng Giáo dục gần 30 năm
Đào Duy Anh|1904–1988|Nhà sử học, từ điển học|Quê gốc Hà Nội, lớn lên ở Thanh Hóa.|Soạn Hán Việt từ điển, Pháp Việt từ điển;Tác giả Việt Nam văn hóa sử cương
Hoàng Tụy|1927–2019|Nhà toán học|Quê Điện Bàn, Quảng Nam, là cháu nội em ruột Tổng đốc Hoàng Diệu.|Mở ra lĩnh vực tối ưu toàn cục;Góp công xây dựng Viện Toán học
Trần Văn Khê|1921–2015|Nhà nghiên cứu âm nhạc dân tộc|Quê Tiền Giang cũ, dạy và nghiên cứu nhiều năm ở Pháp.|Giới thiệu nhã nhạc, ca trù, đờn ca tài tử ra thế giới`),
    ...nguoi('Văn học, nghệ thuật hiện đại', 'sach', `
Văn Cao|1923–1995|Nhạc sĩ, nhà thơ, họa sĩ|Sinh ở Hải Phòng, quê gốc Nam Định cũ.|Tác giả Tiến quân ca, Quốc ca Việt Nam;Nổi tiếng với Suối mơ, Thiên Thai, Trường ca Sông Lô
Trịnh Công Sơn|1939–2001|Nhạc sĩ|Quê Huế, để lại hàng trăm ca khúc.|Nhạc phản chiến và tình ca được nhiều thế hệ yêu thích;Diễm xưa từng được đưa vào giảng dạy ở một đại học Nhật Bản
Nam Cao|1915–1951|Nhà văn hiện thực|Tên là Trần Hữu Tri, quê Hà Nam cũ.|Tác giả Chí Phèo, Lão Hạc, Đời thừa, Sống mòn;Hy sinh khi đi công tác năm 1951
Vũ Trọng Phụng|1912–1939|Nhà văn, vua phóng sự Bắc Kỳ|Sinh và mất ở Hà Nội khi mới 27 tuổi.|Tác giả Số đỏ, Giông tố, Kỹ nghệ lấy Tây, Cơm thầy cơm cô
Xuân Diệu|1916–1985|Nhà thơ của phong trào Thơ mới|Quê cha Hà Tĩnh, quê mẹ Bình Định cũ.|Tác giả Thơ thơ, Gửi hương cho gió;Được gọi là ông hoàng thơ tình
Hàn Mặc Tử|1912–1940|Nhà thơ|Tên là Nguyễn Trọng Trí, sinh ở Quảng Bình cũ, gắn bó với Quy Nhơn.|Tác giả Đây thôn Vĩ Dạ, Mùa xuân chín;Chủ soái của Trường thơ Loạn
Tố Hữu|1920–2002|Nhà thơ cách mạng|Tên là Nguyễn Kim Thành, quê Thừa Thiên Huế.|Tác giả Từ ấy, Việt Bắc, Gió lộng
Tô Ngọc Vân|1906–1954|Họa sĩ|Bậc thầy tranh sơn dầu, tốt nghiệp Trường Mỹ thuật Đông Dương.|Tác giả Thiếu nữ bên hoa huệ, Hai thiếu nữ và em bé;Hy sinh trên đường đi chiến dịch Điện Biên Phủ`)
  ];
  // tên | thời gian | nơi | chỉ huy | đối phương | diễn biến | kết quả | ảnh | chú thích | bài Wikipedia
  const tran = (nhom, s) => dong(s).map(a => ({ loai: 'tran', nhom, ve: /sông|biển|Bạch Đằng|đảo/i.test(a[2] + a[0]) ? 'thuyen' : /Từ Cách mạng|chống Mỹ|sau 1975/.test(nhom) ? 'co' : 'trong', ten: a[0], nam: a[1], phu: a[1], noi: a[2], chi: a[3], dich: a[4], mo: a[5], y: a[6].split(';'), anh: a[7] || '', cap: a[8] || '', wiki: a[9] || '' }));
  const TRAN = [
    ...tran('Chống Bắc thuộc', `
Khởi nghĩa Hai Bà Trưng|Năm 40 đến 43|Mê Linh, Luy Lâu và nhiều quận|Trưng Trắc, Trưng Nhị|Nhà Đông Hán, thái thú Tô Định|Hai Bà phất cờ ở Hát Môn, nghĩa quân nhanh chóng chiếm Mê Linh, Cổ Loa, Luy Lâu. Tô Định bỏ chạy về nước.|Trưng Trắc xưng vương, giữ độc lập khoảng ba năm;Là cuộc khởi nghĩa lớn đầu tiên chống Bắc thuộc|Hai ba trung Dong Ho painting.jpg|Tranh dân gian Đông Hồ|Khởi nghĩa Hai Bà Trưng
Khởi nghĩa Lý Bí|Năm 542 đến 544|Giao Châu|Lý Bí, Triệu Túc, Tinh Thiều, Phạm Tu|Nhà Lương, thứ sử Tiêu Tư|Nghĩa quân nổi dậy đầu năm 542, chiếm Long Biên, sau đó đánh lui hai đợt phản công của quân Lương.|Lập nước Vạn Xuân đầu năm 544|||Chiến tranh Tiền Lý – Lương (545–550)
Chiến thắng Bạch Đằng năm 938|Cuối năm 938|Cửa sông Bạch Đằng|Ngô Quyền|Quân Nam Hán, Lưu Hoằng Tháo|Ngô Quyền cho đóng cọc nhọn dưới lòng sông, nhử thuyền địch vào lúc nước lên rồi phản công khi nước rút.|Lưu Hoằng Tháo tử trận, vua Nam Hán rút quân;Kết thúc hơn nghìn năm Bắc thuộc|Ngô Quyền đại phá quân Nam Hán trên sông Bạch Đằng.jpg|Tranh trận Bạch Đằng năm 938|Trận Bạch Đằng (938)`),
    ...tran('Thời Tiền Lê, Lý, Trần', `
Kháng chiến chống Tống năm 981|Năm 981|Vùng Đông Bắc và sông Bạch Đằng|Lê Hoàn|Nhà Tống, Hầu Nhân Bảo|Quân Tống tiến sang theo hai đường thủy, bộ. Lê Hoàn chặn đánh, giết tướng Hầu Nhân Bảo.|Quân Tống rút lui;Giữ vững nền độc lập còn non trẻ|Cua song Bach Dang.JPG|Cửa sông Bạch Đằng ngày nay|Chiến tranh Tống–Việt lần thứ nhất
Đánh thành Ung Châu|Cuối 1075 đến đầu 1076|Khâm Châu, Liêm Châu, Ung Châu|Lý Thường Kiệt, Tông Đản|Nhà Tống, Tô Giám|Nhà Lý chủ động đem quân sang phá các căn cứ tích trữ lương thảo mà nhà Tống chuẩn bị cho cuộc xâm lược.|Hạ thành Ung Châu sau hơn 40 ngày vây hãm rồi rút về phòng thủ
Phòng tuyến sông Như Nguyệt|Đầu năm 1077|Sông Cầu, Bắc Ninh|Lý Thường Kiệt|Nhà Tống, Quách Quỳ và Triệu Tiết|Quân Lý dựng chiến lũy dọc bờ nam, chặn các đợt vượt sông rồi bất ngờ đánh úp trại địch.|Quân Tống thiệt hại nặng, chấp nhận giảng hòa rồi rút quân;Gắn với bài thơ Nam quốc sơn hà|Trận Như Nguyệt.png|Sơ đồ trận Như Nguyệt|Trận Như Nguyệt
Trận Đông Bộ Đầu|Tháng 1 năm 1258|Bến sông Hồng, Thăng Long|Vua Trần Thái Tông, thái tử Trần Hoảng|Quân Mông Cổ, Ngột Lương Hợp Thai|Nhà Trần rút khỏi Thăng Long, thực hiện vườn không nhà trống, rồi phản công khi địch thiếu lương.|Chiến thắng trong lần kháng chiến chống Mông Cổ thứ nhất|||Chiến tranh Nguyên Mông – Đại Việt lần 1
Trận Hàm Tử|Giữa năm 1285|Hàm Tử, Hưng Yên|Trần Nhật Duật, Trần Quốc Toản, Nguyễn Khoái|Quân Nguyên, Toa Đô|Quân Trần chặn đánh thủy quân Nguyên trên sông Hồng, trong đội ngũ có cả người Tống theo Đại Việt.|Mở đầu cuộc tổng phản công năm 1285|||Trận Hàm Tử
Trận Chương Dương|Giữa năm 1285|Bến Chương Dương, Thường Tín, Hà Nội|Trần Quang Khải|Quân Nguyên, Thoát Hoan|Quân Trần đánh vào chiến thuyền của địch ở bến Chương Dương rồi thừa thắng tiến về kinh thành.|Giải phóng Thăng Long;Thoát Hoan phải rút chạy về nước|||Chiến tranh Nguyên Mông – Đại Việt lần 2
Trận Vân Đồn|Cuối 1287 đến đầu 1288|Vùng biển Vân Đồn, Quảng Ninh|Trần Khánh Dư|Đoàn thuyền lương của Trương Văn Hổ|Trần Khánh Dư để chiến thuyền địch đi qua rồi phục kích đoàn thuyền lương phía sau.|Quân Nguyên mất nguồn lương thực, rơi vào thế bị động
Chiến thắng Bạch Đằng năm 1288|Tháng 4 năm 1288|Sông Bạch Đằng, Quảng Ninh và Hải Phòng|Trần Hưng Đạo|Quân Nguyên, Ô Mã Nhi|Nhắc lại kế đóng cọc của Ngô Quyền, quân Trần nhử thuyền địch vào bãi cọc, dùng thuyền lửa và phục binh đánh úp.|Bắt sống Ô Mã Nhi, thu nhiều chiến thuyền;Chấm dứt ý định đánh Đại Việt của nhà Nguyên|Battle of Bạch Đằng 1288 map vi.png|Sơ đồ trận Bạch Đằng năm 1288|Trận Bạch Đằng (1288)`),
    ...tran('Khởi nghĩa Lam Sơn và Tây Sơn', `
Khởi nghĩa Lam Sơn|1418 đến 1427|Thanh Hóa, Nghệ An rồi cả nước|Lê Lợi, Nguyễn Trãi, Nguyễn Chích, Trần Nguyên Hãn|Nhà Minh|Từ rừng núi Thanh Hóa, nghĩa quân chuyển vào Nghệ An năm 1424 rồi tiến ra Bắc năm 1426.|Hội thề Đông Quan cuối năm 1427, quân Minh rút về nước;Lê Lợi lên ngôi, nhà Hậu Lê ra đời|Map of the Lam Sơn uprising (2).png|Bản đồ khởi nghĩa Lam Sơn|Khởi nghĩa Lam Sơn
Trận Tốt Động, Chúc Động|Tháng 11 năm 1426|Chương Mỹ, Hà Nội|Lý Triện, Đinh Lễ, Nguyễn Xí|Nhà Minh, Vương Thông|Nghĩa quân đặt phục binh ở vùng đồng lầy, đánh tan đạo quân Minh từ Đông Quan kéo ra.|Quân Minh phải lui về cố thủ trong thành Đông Quan|||Trận Tốt Động – Chúc Động
Chiến thắng Chi Lăng, Xương Giang|Tháng 10 và 11 năm 1427|Lạng Sơn và Bắc Giang cũ|Lê Sát, Lưu Nhân Chú, Trần Nguyên Hãn|Viện binh nhà Minh, Liễu Thăng và Mộc Thạnh|Nghĩa quân nhử Liễu Thăng vào ải Chi Lăng rồi giết tại trận, sau đó vây diệt số quân còn lại ở Xương Giang.|Hai đạo viện binh tan vỡ;Buộc Vương Thông xin giảng hòa|Trận Chi Lăng - Xương Giang.png|Sơ đồ chiến dịch Chi Lăng, Xương Giang|Trận Chi Lăng – Xương Giang
Chiến thắng Rạch Gầm, Xoài Mút|Tháng 1 năm 1785|Sông Tiền, nay thuộc Đồng Tháp|Nguyễn Huệ|Quân Xiêm cùng quân Nguyễn Ánh|Nguyễn Huệ nhử chiến thuyền Xiêm vào khúc sông giữa Rạch Gầm và Xoài Mút, nơi pháo và thủy binh Tây Sơn mai phục.|Phần lớn quân Xiêm bị diệt trong một đêm và sáng;Là một trận thủy chiến lớn trong lịch sử|Khu di tích chiến thắng Gạch Gầm Xoài Mút.jpg|Khu di tích chiến thắng Rạch Gầm, Xoài Mút|Trận Rạch Gầm – Xoài Mút
Chiến thắng Ngọc Hồi, Đống Đa|Tết Kỷ Dậu, tháng 1 năm 1789|Thăng Long và phía nam Hà Nội|Vua Quang Trung, đô đốc Long|Nhà Thanh, Tôn Sĩ Nghị|Quang Trung hành quân thần tốc, cho quân ăn Tết sớm rồi phá đồn Hà Hồi, Ngọc Hồi, Đống Đa trong mấy ngày đầu xuân.|Quân Tây Sơn vào Thăng Long trưa mùng 5 Tết;Hội Gò Đống Đa mùng 5 tháng Giêng kỷ niệm chiến thắng này|Go Dong Da.JPG|Cổng khu di tích gò Đống Đa, Hà Nội|Trận Ngọc Hồi – Đống Đa`),
    ...tran('Chống Pháp thế kỷ 19', `
Trận Nhật Tảo|Ngày 10 tháng 12 năm 1861|Sông Vàm Cỏ Đông, Long An cũ|Nguyễn Trung Trực|Quân Pháp|Nghĩa quân giả làm thuyền buôn áp sát rồi đốt tàu L'Espérance.|Tàu chiến Pháp bị đốt cháy;Cổ vũ phong trào chống Pháp khắp Nam Kỳ|Mô hình trận Nhật Tảo.jpg|Mô hình trận Nhật Tảo|Trận Nhựt Tảo
Trận Cầu Giấy lần thứ nhất|Ngày 21 tháng 12 năm 1873|Cầu Giấy, Hà Nội|Hoàng Tá Viêm, quân Cờ Đen của Lưu Vĩnh Phúc|Quân Pháp, Francis Garnier|Quân ta phối hợp với quân Cờ Đen phục kích toán quân Pháp từ thành Hà Nội đánh ra.|Garnier tử trận|||Trận Cầu Giấy (1873)
Trận Cầu Giấy lần thứ hai|Ngày 19 tháng 5 năm 1883|Cầu Giấy, Hà Nội|Hoàng Tá Viêm, quân Cờ Đen của Lưu Vĩnh Phúc|Quân Pháp, Henri Rivière|Mười năm sau trận trước, quân Pháp lại rơi vào ổ phục kích ở cùng khu vực.|Henri Rivière tử trận|||Trận Cầu Giấy (1883)
Khởi nghĩa Ba Đình|1886 đến 1887|Nga Sơn, Thanh Hóa|Phạm Bành, Đinh Công Tráng|Quân Pháp|Nghĩa quân Cần Vương xây chiến lũy kiên cố giữa vùng đồng chiêm trũng.|Cầm chân lực lượng lớn của Pháp trong nhiều tuần;Căn cứ thất thủ đầu năm 1887|||Khởi nghĩa Ba Đình
Khởi nghĩa Hương Khê|1885 đến 1896|Hà Tĩnh và các tỉnh Bắc Trung Bộ|Phan Đình Phùng, Cao Thắng|Quân Pháp và quân triều đình|Nghĩa quân tổ chức thành nhiều quân thứ, tự chế súng theo mẫu của Pháp, thắng nhiều trận, nổi bật là trận Vụ Quang năm 1894.|Là đỉnh cao của phong trào Cần Vương;Tan rã sau khi Phan Đình Phùng mất|||Khởi nghĩa Hương Khê
Khởi nghĩa Yên Thế|1884 đến 1913|Yên Thế, Bắc Giang cũ|Hoàng Hoa Thám|Quân Pháp|Nông dân dựa vào rừng núi Yên Thế chống Pháp, có hai thời kỳ giảng hòa để củng cố lực lượng.|Kéo dài gần 30 năm, bền bỉ bậc nhất trong phong trào chống Pháp|||Khởi nghĩa Yên Thế`),
    ...tran('Từ Cách mạng Tháng Tám đến Điện Biên Phủ', `
Cách mạng Tháng Tám|Tháng 8 năm 1945|Cả nước|Mặt trận Việt Minh|Phát xít Nhật và chính quyền thân Nhật|Khi Nhật đầu hàng Đồng minh, nhân dân nổi dậy giành chính quyền: Hà Nội 19/8, Huế 23/8, Sài Gòn 25/8.|Vua Bảo Đại thoái vị ngày 30/8;Ngày 2/9/1945 đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa|Cách mạng tháng 8 b.jpg|Hà Nội trong Cách mạng Tháng Tám|Cách mạng Tháng Tám
Hà Nội mùa đông năm 1946|19/12/1946 đến 18/2/1947|Hà Nội|Vương Thừa Vũ, Trung đoàn Thủ đô|Quân Pháp|Toàn quốc kháng chiến bùng nổ đêm 19/12/1946. Quân dân Hà Nội đánh trong từng con phố, giữ chân đối phương.|Cầm cự 60 ngày đêm rồi rút lui an toàn;Tạo thời gian cho cả nước chuyển sang kháng chiến lâu dài|||Trận Hà Nội 1946
Chiến dịch Việt Bắc|Thu đông năm 1947|Căn cứ địa Việt Bắc|Võ Nguyên Giáp|Quân Pháp, cuộc hành quân Léa|Pháp cho quân nhảy dù và tiến theo hai gọng kìm để bắt cơ quan đầu não. Bộ đội phục kích ở Bông Lau, Đoan Hùng, Khe Lau.|Bảo vệ được cơ quan đầu não kháng chiến;Làm thất bại kế hoạch đánh nhanh thắng nhanh|Map tonkin autumn 1947.jpg|Bản đồ Bắc Bộ thu đông 1947|Chiến dịch Việt Bắc
Chiến dịch Biên giới|16/9 đến 14/10/1950|Đường số 4, Cao Bằng, Lạng Sơn|Võ Nguyên Giáp|Quân Pháp|Bộ đội đánh Đông Khê, buộc quân Pháp rút khỏi Cao Bằng rồi diệt hai binh đoàn tiếp ứng và rút lui.|Khai thông biên giới Việt Trung;Ta bắt đầu giành quyền chủ động trên chiến trường chính|||Chiến dịch Biên giới
Chiến dịch Hòa Bình|10/12/1951 đến 25/2/1952|Hòa Bình cũ, sông Đà, đường 6|Võ Nguyên Giáp|Quân Pháp|Bộ đội cắt đường tiếp tế sông Đà và đường 6, đồng thời đánh vào vùng sau lưng đối phương ở đồng bằng.|Quân Pháp rút khỏi Hòa Bình|Province de Hoa-Binh (1909).jpg|Bản đồ tỉnh Hòa Bình thời Pháp|Chiến dịch Hòa Bình
Chiến dịch Tây Bắc|14/10 đến 10/12/1952|Nghĩa Lộ, Sơn La, Lai Châu|Võ Nguyên Giáp|Quân Pháp|Bộ đội mở đầu bằng trận Nghĩa Lộ rồi phát triển lên vùng Tây Bắc.|Mở rộng vùng giải phóng ở Tây Bắc|||Chiến dịch Tây Bắc
Chiến thắng Điện Biên Phủ|13/3 đến 7/5/1954|Lòng chảo Mường Thanh, Điện Biên|Võ Nguyên Giáp|Quân đội Liên hiệp Pháp, de Castries|Sau khi chuyển sang phương châm đánh chắc, tiến chắc, bộ đội kéo pháo vào trận địa, đào hào siết dần tập đoàn cứ điểm trong 56 ngày đêm.|Toàn bộ tập đoàn cứ điểm thất thủ chiều 7/5/1954;Dẫn tới Hiệp định Genève 1954 về Đông Dương|The Victory Monument of Dien Bien Phu (front).jpg|Tượng đài Chiến thắng Điện Biên Phủ|Chiến dịch Điện Biên Phủ`),
    ...tran('Kháng chiến chống Mỹ', `
Phong trào Đồng khởi|1959 đến 1960|Bến Tre cũ và nhiều tỉnh miền Nam|Nhân dân địa phương, nổi bật là Nguyễn Thị Định|Chính quyền Ngô Đình Diệm|Từ các cuộc nổi dậy ở Bác Ái, Trà Bồng, phong trào lên cao ở Mỏ Cày, Bến Tre ngày 17/1/1960.|Phá vỡ bộ máy cơ sở ở nhiều vùng nông thôn;Mặt trận Dân tộc Giải phóng miền Nam ra đời ngày 20/12/1960|Nha truyen thong Dong Khoi.JPG|Nhà truyền thống Đồng Khởi|Phong trào Đồng khởi
Trận Ấp Bắc|Ngày 2 tháng 1 năm 1963|Cai Lậy, Tiền Giang cũ|Quân Giải phóng miền Nam|Quân lực Việt Nam Cộng hòa có cố vấn Mỹ|Lực lượng nhỏ dựa vào công sự đánh lui cuộc càn lớn dùng trực thăng và xe bọc thép.|Bắn rơi, bắn hỏng nhiều trực thăng;Cho thấy có thể chống lại chiến thuật trực thăng vận|||Trận Ấp Bắc
Chiến dịch Bình Giã|Cuối 1964 đến đầu 1965|Bà Rịa|Quân Giải phóng miền Nam|Quân lực Việt Nam Cộng hòa|Đợt hoạt động dài ngày quy mô nhiều trung đoàn, nổi bật là các trận quanh ấp Bình Giã.|Góp phần làm thất bại chiến lược Chiến tranh đặc biệt|||Trận Bình Giã
Trận Núi Thành|Tháng 5 năm 1965|Núi Thành, Quảng Nam cũ|Bộ đội Quân khu 5|Quân đội Mỹ|Một đại đội bất ngờ đánh vào vị trí đóng quân của lính thủy đánh bộ Mỹ.|Là trận đầu đánh thẳng vào đơn vị chiến đấu của Mỹ ở Quân khu 5|||Trận Núi Thành
Trận Vạn Tường|Ngày 18 tháng 8 năm 1965|Quảng Ngãi|Quân Giải phóng miền Nam|Quân đội Mỹ, cuộc hành quân Starlite|Quân Mỹ tiến công từ biển, từ bộ và bằng trực thăng. Quân Giải phóng dựa vào làng xóm chống trả cả ngày rồi rút lui.|Mỗi bên đánh giá kết quả khác nhau;Trong nước coi là trận mở đầu phong trào tìm Mỹ mà đánh|||Trận Vạn Tường
Trận Ia Đrăng|Tháng 11 năm 1965|Gia Lai|Quân đội nhân dân Việt Nam|Quân đội Mỹ, Sư đoàn kỵ binh không vận số 1|Trận đụng độ lớn đầu tiên giữa bộ đội chủ lực và quân Mỹ, nằm trong chiến dịch Plei Me.|Hai bên đều thiệt hại nặng và đều coi mình đạt mục tiêu;Để lại nhiều kinh nghiệm về cách đánh gần|||Trận Ia Đrăng
Tổng tiến công Tết Mậu Thân|Từ đêm 30/1/1968|Sài Gòn, Huế và hầu hết đô thị miền Nam|Quân Giải phóng miền Nam, Quân đội nhân dân Việt Nam|Quân đội Mỹ và Việt Nam Cộng hòa|Đồng loạt tiến công các thành phố, thị xã trong dịp Tết. Ở Huế chiến sự kéo dài 25 ngày.|Tổn thất về người rất lớn, trong đó có nhiều dân thường;Tác động mạnh tới dư luận Mỹ, Mỹ ngồi vào đàm phán ở Paris|Tet Offensive map.png|Bản đồ các mục tiêu trong Tết Mậu Thân|Sự kiện Tết Mậu Thân
Chiến dịch Đường 9, Nam Lào|Tháng 2 và 3 năm 1971|Đường 9 và vùng Sê Pôn, Lào|Lê Trọng Tấn|Quân lực Việt Nam Cộng hòa, cuộc hành quân Lam Sơn 719|Đối phương đánh sang Lào để cắt đường Trường Sơn. Quân ta phản công từ nhiều phía.|Tuyến chi viện Trường Sơn được giữ vững|HoCMT.png|Bản đồ đường Trường Sơn|Chiến dịch Lam Sơn 719
Thành cổ Quảng Trị|28/6 đến 16/9/1972|Quảng Trị|Quân đội nhân dân Việt Nam|Quân lực Việt Nam Cộng hòa, không quân và hải quân Mỹ|Cuộc chiến giằng co 81 ngày đêm trong bom pháo ác liệt, đi cùng cuộc đàm phán ở Paris.|Hy sinh rất lớn, Thành cổ được coi là nghĩa trang không bia mộ;Quân ta rút khỏi Thành cổ ngày 16/9/1972|Thành cổ Quảng Trị 4.jpg|Thành cổ Quảng Trị ngày nay|Trận Thành cổ Quảng Trị
Điện Biên Phủ trên không|18 đến 30/12/1972|Hà Nội, Hải Phòng|Quân chủng Phòng không, Không quân|Không quân Mỹ, chiến dịch Linebacker II|Mỹ dùng máy bay B-52 đánh phá trong 12 ngày đêm. Tên lửa, pháo cao xạ và máy bay ta bắn trả quyết liệt.|Theo số liệu Việt Nam: bắn rơi 81 máy bay, có 34 chiếc B-52. Số liệu của Mỹ thấp hơn;Hiệp định Paris được ký ngày 27/1/1973|B-52 wreckage.jpg|Xác máy bay B-52|Chiến dịch Linebacker II
Chiến dịch Phước Long|12/1974 đến 6/1/1975|Phước Long, Bình Phước cũ|Quân Giải phóng miền Nam|Quân lực Việt Nam Cộng hòa|Quân Giải phóng chiếm các chi khu rồi giải phóng thị xã Phước Long.|Tỉnh đầu tiên ở miền Nam được giải phóng hoàn toàn;Là căn cứ để quyết định giải phóng miền Nam trong năm 1975|Map of the Battle of Phuoc Long.jpg|Sơ đồ trận Phước Long|Chiến dịch Đường 14 – Phước Long
Chiến dịch Tây Nguyên|4 đến 24/3/1975|Đắk Lắk, Gia Lai, Kon Tum cũ|Hoàng Minh Thảo, Văn Tiến Dũng|Quân lực Việt Nam Cộng hòa|Nghi binh ở phía bắc rồi bất ngờ đánh Buôn Ma Thuột ngày 10/3.|Giải phóng Tây Nguyên;Mở đầu cuộc Tổng tiến công mùa Xuân 1975|||Chiến dịch Tây Nguyên
Chiến dịch Huế, Đà Nẵng|21 đến 29/3/1975|Huế, Đà Nẵng|Lê Trọng Tấn|Quân lực Việt Nam Cộng hòa|Quân ta cắt đường rút, giải phóng Huế ngày 26/3 rồi tiến vào Đà Nẵng ngày 29/3.|Giải phóng Huế và Đà Nẵng;Tạo điều kiện tiến thẳng về Sài Gòn|||Chiến dịch Huế – Đà Nẵng
Giải phóng quần đảo Trường Sa|11 đến 29/4/1975|Quần đảo Trường Sa|Hải quân và đặc công Quân khu 5|Quân lực Việt Nam Cộng hòa|Các tàu nhỏ bí mật ra biển, lần lượt chiếm các đảo Song Tử Tây, Sơn Ca, Nam Yết, Sinh Tồn, Trường Sa.|Tiếp quản các đảo do quân đội Sài Gòn đóng giữ|||Chiến dịch Trường Sa và các đảo trên Biển Đông
Chiến dịch Hồ Chí Minh|26 đến 30/4/1975|Sài Gòn, Gia Định|Văn Tiến Dũng, Phạm Hùng, Lê Đức Thọ, Trần Văn Trà|Quân lực Việt Nam Cộng hòa|Năm cánh quân tiến vào Sài Gòn. Trưa 30/4, xe tăng vào Dinh Độc Lập.|Chính quyền Sài Gòn đầu hàng, chiến tranh kết thúc;Đất nước thống nhất, 30/4 là ngày nghỉ lễ của cả nước|Dinh Độc Lập vào nàm 2024.jpg|Dinh Độc Lập, TP. Hồ Chí Minh|Chiến dịch Hồ Chí Minh`),
    ...tran('Bảo vệ biên giới sau 1975', `
Bảo vệ biên giới Tây Nam|1977 đến 7/1/1979|Biên giới Tây Nam và Campuchia|Quân đội nhân dân Việt Nam cùng lực lượng cách mạng Campuchia|Chế độ Pol Pot|Sau nhiều vụ tấn công, thảm sát dân thường ở biên giới, quân ta phản công từ cuối tháng 12/1978.|Phnom Penh được giải phóng ngày 7/1/1979;Chấm dứt chế độ diệt chủng ở Campuchia|||Chiến tranh biên giới Việt Nam – Campuchia
Bảo vệ biên giới phía Bắc|Từ 17/2/1979|Sáu tỉnh biên giới phía Bắc|Bộ đội địa phương, biên phòng và dân quân|Quân đội Trung Quốc|Trung Quốc tấn công trên toàn tuyến biên giới. Quân dân các tỉnh chặn đánh từng điểm cao, từng con đường.|Trung Quốc tuyên bố rút quân ngày 5/3/1979;Xung đột còn kéo dài nhiều năm, ác liệt nhất ở Vị Xuyên năm 1984|||Chiến tranh biên giới Việt – Trung 1979`)
  ];
  // ngày-tháng | tên | năm mốc | nhóm | giải thích
  const NGAY = dong(`
3-1|Ngày Lưu trữ Việt Nam|1946|nn|Kỷ niệm ngày Chủ tịch Hồ Chí Minh ký Thông đạt về giữ gìn công văn, tài liệu.
5-1|Ngày truyền thống ngành Nội chính Đảng|1966|dang|Ngày thành lập Ban Nội chính Trung ương.
6-1|Ngày Tổng tuyển cử đầu tiên bầu Quốc hội|1946|nn|Cử tri cả nước lần đầu cầm lá phiếu bầu Quốc hội khóa 1.
9-1|Ngày truyền thống học sinh, sinh viên|1950|doan|Tưởng nhớ học sinh Trần Văn Ơn hy sinh trong cuộc biểu tình ở Sài Gòn.
15-1|Ngày truyền thống ngành Hàng không dân dụng|1956|kt|Ngày thành lập Cục Hàng không dân dụng Việt Nam.
3-2|Ngày thành lập Đảng Cộng sản Việt Nam|1930|dang|Hội nghị hợp nhất các tổ chức cộng sản do Nguyễn Ái Quốc chủ trì.
16-2|Ngày truyền thống ngành Bảo hiểm xã hội|1995|nn|Ngày thành lập Bảo hiểm xã hội Việt Nam, cơ quan nay thuộc Bộ Tài chính.
27-2|Ngày Thầy thuốc Việt Nam|1955|vh|Ngày Chủ tịch Hồ Chí Minh gửi thư cho Hội nghị cán bộ y tế, dặn lương y phải như từ mẫu.
3-3|Ngày truyền thống Bộ đội Biên phòng|1959|qs|Cũng là Ngày Biên phòng toàn dân.
15-3|Ngày truyền thống ngành Điện ảnh|1953|vh|Kỷ niệm Sắc lệnh thành lập Doanh nghiệp quốc gia Chiếu bóng và Chụp ảnh Việt Nam.
19-3|Ngày truyền thống Binh chủng Đặc công|1967|qs|Ngày thành lập binh chủng.
25-3|Ngày truyền thống Binh chủng Công binh|1946|qs|Ngày truyền thống bộ đội công binh, lực lượng mở đường, bắc cầu, rà phá bom mìn.
25-3|Ngày Công tác xã hội Việt Nam|2016|vh|Tôn vinh những người làm nghề công tác xã hội.
26-3|Ngày thành lập Đoàn Thanh niên Cộng sản Hồ Chí Minh|1931|doan|Ngày kỷ niệm thành lập Đoàn.
27-3|Ngày Thể thao Việt Nam|1946|vh|Kỷ niệm ngày Chủ tịch Hồ Chí Minh ra Lời kêu gọi toàn dân tập thể dục.
28-3|Ngày truyền thống Dân quân tự vệ|1935|qs|Kỷ niệm Nghị quyết về Đội tự vệ của Đại hội Đảng lần thứ nhất.
1-4|Ngày truyền thống ngành Thủy sản|1959|kt|Ngày Chủ tịch Hồ Chí Minh về thăm làng cá Cát Bà.
1-4|Ngày thành lập hệ thống Kho bạc Nhà nước|1990|nn|Hệ thống Kho bạc bắt đầu hoạt động độc lập.
16-4|Ngày truyền thống ngành Quân y|1946|qs|Ngày truyền thống của lực lượng thầy thuốc quân đội.
19-4|Ngày truyền thống Binh chủng Hóa học|1958|qs|Ngày thành lập bộ đội hóa học.
19-4|Ngày Văn hóa các dân tộc Việt Nam|2008|vh|Tôn vinh văn hóa của 54 dân tộc.
21-4|Ngày Sách và Văn hóa đọc|2014|vh|Khuyến khích đọc sách, tôn vinh người viết và người làm sách.
21-4|Ngày thành lập Hội Nhà báo Việt Nam|1950|vh|Hội ra đời tại chiến khu Việt Bắc.
29-4|Ngày truyền thống ngành Xây dựng|1958|nn|Mốc thành lập Bộ Kiến trúc, tiền thân của Bộ Xây dựng.
30-4|Ngày Giải phóng miền Nam, thống nhất đất nước|1975|nn|Ngày nghỉ lễ của cả nước.
1-5|Ngày Quốc tế Lao động|1886|nn|Ngày của người lao động toàn thế giới, cả nước nghỉ lễ.
3-5|Ngày truyền thống cơ quan công tác dân tộc|1946|nn|Kỷ niệm Nghị định lập Nha Dân tộc thiểu số.
6-5|Ngày truyền thống ngành Ngân hàng|1951|nn|Ngày Chủ tịch Hồ Chí Minh ký Sắc lệnh thành lập Ngân hàng Quốc gia Việt Nam.
6-5|Ngày truyền thống ngành Thống kê|1946|nn|Ngày ký Sắc lệnh số 61 thành lập Nha Thống kê Việt Nam.
7-5|Ngày truyền thống Quân chủng Hải quân|1955|qs|Ngày thành lập Cục Phòng thủ bờ bể. Cũng là ngày Chiến thắng Điện Biên Phủ.
13-5|Ngày truyền thống lực lượng An ninh kinh tế|1952|qs|Lực lượng thuộc Công an nhân dân.
14-5|Ngày truyền thống ngành Công Thương|1951|nn|Mốc đổi tên Bộ Kinh tế thành Bộ Công Thương.
15-5|Ngày thành lập Đội Thiếu niên Tiền phong Hồ Chí Minh|1941|doan|Đội ra đời ở Nà Mạ, Cao Bằng với năm đội viên đầu tiên.
18-5|Ngày Khoa học, Công nghệ và Đổi mới sáng tạo Việt Nam|1963|vh|Kỷ niệm ngày Chủ tịch Hồ Chí Minh phát biểu tại Đại hội Hội Phổ biến khoa học kỹ thuật. Tên cũ là Ngày Khoa học và Công nghệ Việt Nam.
19-5|Ngày truyền thống Bộ đội Trường Sơn|1959|qs|Ngày thành lập Đoàn 559 mở đường Trường Sơn. Cũng là ngày sinh Chủ tịch Hồ Chí Minh.
21-5|Ngày truyền thống lực lượng Kiểm lâm|1973|kt|Ngày ban hành Nghị định lập lực lượng kiểm lâm nhân dân.
1-6|Ngày truyền thống Tập đoàn Viettel|1989|kt|Ngày thành lập Tổng Công ty Điện tử thiết bị thông tin, tiền thân của Viettel.
6-6|Ngày truyền thống Người cao tuổi Việt Nam|1941|doan|Kỷ niệm ngày Nguyễn Ái Quốc viết thư Kính cáo đồng bào, kêu gọi các bậc phụ lão.
11-6|Ngày truyền thống thi đua yêu nước|1948|nn|Kỷ niệm Lời kêu gọi thi đua ái quốc.
21-6|Ngày Báo chí Cách mạng Việt Nam|1925|vh|Ngày báo Thanh Niên của Nguyễn Ái Quốc ra số đầu.
28-6|Ngày Gia đình Việt Nam|2001|vh|Đề cao giá trị của gia đình.
29-6|Ngày truyền thống Binh chủng Pháo binh|1946|qs|Ngày thành lập Đoàn pháo binh Thủ đô.
1-7|Ngày Bảo hiểm y tế Việt Nam|2009|vh|Ngày Luật Bảo hiểm y tế có hiệu lực.
3-7|Ngày truyền thống lực lượng Quản lý thị trường|1957|kt|Kỷ niệm Nghị định lập Ban Quản lý thị trường.
9-7|Ngày thành lập ngành Du lịch|1960|vh|Ngày thành lập Công ty Du lịch Việt Nam.
11-7|Ngày truyền thống ngành Hậu cần Quân đội|1950|qs|Ngày truyền thống lực lượng lo ăn, mặc, vận tải cho bộ đội.
11-7|Ngày thành lập Kiểm toán nhà nước|1994|nn|Cơ quan do Quốc hội thành lập, kiểm tra việc dùng tài chính, tài sản công.
12-7|Ngày truyền thống lực lượng An ninh nhân dân|1946|qs|Gắn với việc phá vụ án phố Ôn Như Hầu.
15-7|Ngày truyền thống Thanh niên xung phong|1950|doan|Ngày thành lập đội thanh niên xung phong đầu tiên.
19-7|Ngày truyền thống Thi hành án dân sự|1946|nn|Kỷ niệm ngày ban hành Sắc lệnh số 130.
20-7|Ngày truyền thống lực lượng Cảnh sát nhân dân|1962|qs|Ngày công bố Pháp lệnh về lực lượng Cảnh sát nhân dân.
25-7|Ngày truyền thống Văn học nghệ thuật Việt Nam|1948|vh|Ngày thành lập Hội Văn nghệ Việt Nam.
26-7|Ngày thành lập Viện kiểm sát nhân dân|1960|nn|Ngày công bố Luật Tổ chức Viện kiểm sát nhân dân.
27-7|Ngày Thương binh, Liệt sĩ|1947|nn|Ngày tri ân người có công với đất nước.
28-7|Ngày thành lập Công đoàn Việt Nam|1929|doan|Ngày thành lập Tổng Công hội Đỏ Bắc Kỳ.
1-8|Ngày truyền thống ngành Tuyên giáo của Đảng|1930|dang|Ngày Đảng phát hành tài liệu tuyên truyền nhân ngày Quốc tế Đỏ 1/8/1930.
2-8|Ngày truyền thống ngành Quản lý nhà nước về tôn giáo|1955|nn|Ngày thành lập Ban Tôn giáo.
7-8|Ngày truyền thống ngành Dự trữ quốc gia|1956|nn|Ngày thành lập Cục Quản lý dự trữ vật tư của Nhà nước.
10-8|Ngày Vì nạn nhân chất độc da cam|1961|vh|Nhắc lại ngày quân đội Mỹ bắt đầu rải chất độc hóa học ở Việt Nam.
15-8|Ngày truyền thống ngành Bưu điện|1945|kt|Gắn với Hội nghị toàn quốc của Đảng ở Tân Trào.
19-8|Ngày truyền thống Công an nhân dân|1945|qs|Cũng là ngày Cách mạng Tháng Tám và Ngày hội toàn dân bảo vệ an ninh Tổ quốc.
28-8|Ngày truyền thống ngành Tổ chức nhà nước, Bộ Nội vụ|1945|nn|Ngày thành lập Chính phủ lâm thời với các bộ đầu tiên.
28-8|Ngày truyền thống ngành Tài chính|1945|nn|Bộ Tài chính ra đời cùng Chính phủ lâm thời. Từ năm 2025 bộ hợp nhất với Bộ Kế hoạch và Đầu tư.
28-8|Ngày truyền thống ngành Tư pháp|1945|nn|Bộ Tư pháp ra đời cùng Chính phủ lâm thời.
28-8|Ngày truyền thống ngành Ngoại giao|1945|nn|Bộ Ngoại giao ra đời, Chủ tịch Hồ Chí Minh là Bộ trưởng đầu tiên.
28-8|Ngày truyền thống ngành Văn hóa|1945|vh|Mốc của ngành văn hóa, nay thuộc Bộ Văn hóa, Thể thao và Du lịch.
28-8|Ngày truyền thống ngành Giao thông vận tải|1945|nn|Bộ Giao thông Công chính ra đời. Từ năm 2025 Bộ Giao thông vận tải hợp nhất vào Bộ Xây dựng.
28-8|Ngày truyền thống ngành Lao động, Thương binh và Xã hội|1945|nn|Từ năm 2025 phần lớn nhiệm vụ chuyển về Bộ Nội vụ và Bộ Y tế.
28-8|Ngày truyền thống ngành Thông tin và Truyền thông|1945|nn|Từ năm 2025 bộ hợp nhất với Bộ Khoa học và Công nghệ.
28-8|Ngày truyền thống Văn phòng cơ quan hành chính nhà nước|1945|nn|Ngày truyền thống của Văn phòng Chính phủ và văn phòng các cơ quan nhà nước.
28-8|Ngày truyền thống Cảnh sát biển Việt Nam|1998|qs|Ngày thành lập Cục Cảnh sát biển.
2-9|Quốc khánh nước Cộng hòa Xã hội chủ nghĩa Việt Nam|1945|nn|Ngày đọc Tuyên ngôn Độc lập ở quảng trường Ba Đình.
7-9|Ngày thành lập Bộ Tổng Tham mưu Quân đội nhân dân Việt Nam|1945|qs|Cơ quan tham mưu cao nhất của quân đội.
7-9|Ngày thành lập Đài Tiếng nói Việt Nam|1945|vh|Ngày phát sóng buổi đầu tiên.
7-9|Ngày thành lập Đài Truyền hình Việt Nam|1970|vh|Ngày phát chương trình truyền hình thử nghiệm đầu tiên.
9-9|Ngày truyền thống Binh chủng Thông tin liên lạc|1945|qs|Ngày thành lập Phòng Thông tin liên lạc quân sự.
10-9|Ngày truyền thống Hải quan Việt Nam|1945|nn|Ngày thành lập Sở Thuế quan và Thuế gián thu.
10-9|Ngày truyền thống ngành Thuế|1945|nn|Lấy mốc thành lập Sở Thuế quan và Thuế gián thu.
10-9|Ngày truyền thống ngành Kỹ thuật Quân đội|1974|qs|Ngày thành lập Tổng cục Kỹ thuật.
12-9|Ngày truyền thống ngành Cơ yếu|1945|qs|Ngày thành lập Ban Mật mã quân sự.
13-9|Ngày truyền thống Tòa án nhân dân|1945|nn|Ngày ký Sắc lệnh thành lập Tòa án quân sự.
15-9|Ngày thành lập Thông tấn xã Việt Nam|1945|vh|Ngày phát đi bản Tuyên ngôn Độc lập bằng nhiều thứ tiếng.
15-9|Ngày truyền thống ngành Công nghiệp quốc phòng|1945|qs|Ngày thành lập Phòng Quân giới.
2-10|Ngày Khuyến học Việt Nam|1996|vh|Cũng là ngày thành lập Hội Khuyến học.
3-10|Ngày truyền thống ngành Quản lý đất đai|1945|nn|Mốc thành lập Nha Địa chính, nay thuộc Bộ Nông nghiệp và Môi trường.
3-10|Ngày truyền thống ngành Khí tượng Thủy văn|1945|nn|Ngày ký Sắc lệnh sáp nhập Nha Khí tượng.
4-10|Ngày Toàn dân phòng cháy, chữa cháy|1961|qs|Cũng là ngày truyền thống Cảnh sát phòng cháy, chữa cháy và cứu nạn, cứu hộ.
5-10|Ngày truyền thống Binh chủng Tăng thiết giáp|1959|qs|Ngày thành lập trung đoàn xe tăng đầu tiên.
10-10|Ngày Giải phóng Thủ đô|1954|nn|Bộ đội về tiếp quản Hà Nội.
10-10|Ngày truyền thống Luật sư Việt Nam|1945|nn|Kỷ niệm Sắc lệnh về tổ chức đoàn thể luật sư.
10-10|Ngày Chuyển đổi số quốc gia|2022|vh|Nâng cao hiểu biết về chuyển đổi số.
13-10|Ngày Doanh nhân Việt Nam|1945|kt|Ngày Chủ tịch Hồ Chí Minh gửi thư cho giới công thương.
14-10|Ngày thành lập Hội Nông dân Việt Nam|1930|doan|Ngày thông qua Dự thảo Điều lệ Tổng Nông hội Đông Dương.
14-10|Ngày truyền thống ngành Tổ chức xây dựng Đảng|1930|dang|Ngày truyền thống của cán bộ làm công tác tổ chức.
15-10|Ngày truyền thống Hội Liên hiệp Thanh niên Việt Nam|1956|doan|Ngày Chủ tịch Hồ Chí Minh gửi thư cho thanh niên.
15-10|Ngày truyền thống công tác Dân vận của Đảng|1930|dang|Cũng là Ngày Dân vận của cả nước.
15-10|Ngày truyền thống lực lượng vũ trang Quân khu 4|1945|qs|Quân khu vùng Bắc Trung Bộ.
16-10|Ngày truyền thống ngành Kiểm tra Đảng|1948|dang|Ngày thành lập Ban Kiểm tra Trung ương.
16-10|Ngày truyền thống lực lượng vũ trang Quân khu 1|1945|qs|Quân khu vùng Đông Bắc, căn cứ địa Việt Bắc.
16-10|Ngày truyền thống lực lượng vũ trang Quân khu 5|1945|qs|Quân khu vùng Nam Trung Bộ và Tây Nguyên.
18-10|Ngày truyền thống Văn phòng cấp ủy Đảng|1930|dang|Ngày truyền thống của văn phòng Trung ương và các cấp ủy.
19-10|Ngày truyền thống lực lượng vũ trang Quân khu 2|1946|qs|Quân khu vùng Tây Bắc.
19-10|Ngày truyền thống lực lượng vũ trang Thủ đô|1946|qs|Ngày truyền thống của Bộ Tư lệnh Thủ đô Hà Nội.
20-10|Ngày thành lập Hội Liên hiệp Phụ nữ Việt Nam|1930|doan|Cũng là Ngày Phụ nữ Việt Nam.
21-10|Ngày truyền thống ngành Đường sắt|1946|kt|Ngày Chủ tịch Hồ Chí Minh đi tàu từ Hải Phòng về Hà Nội.
22-10|Ngày truyền thống Quân chủng Phòng không, Không quân|1963|qs|Ngày thành lập quân chủng.
26-10|Ngày Điều dưỡng Việt Nam|1990|vh|Ngày thành lập Hội Điều dưỡng Việt Nam.
28-10|Ngày truyền thống ngành Cao su|1929|kt|Ngày thành lập chi bộ cộng sản ở đồn điền Phú Riềng.
31-10|Ngày truyền thống lực lượng vũ trang Quân khu 3|1945|qs|Quân khu vùng đồng bằng sông Hồng và Đông Bắc.
9-11|Ngày Pháp luật Việt Nam|1946|nn|Kỷ niệm ngày ban hành Hiến pháp đầu tiên.
12-11|Ngày truyền thống công nhân vùng mỏ, ngành Than|1936|kt|Kỷ niệm cuộc tổng bãi công của hơn ba vạn thợ mỏ Quảng Ninh.
14-11|Ngày truyền thống ngành Nông nghiệp|1945|nn|Ngày thành lập Bộ Canh nông. Từ năm 2025 là Bộ Nông nghiệp và Môi trường.
18-11|Ngày truyền thống Mặt trận Tổ quốc Việt Nam|1930|doan|Cũng là Ngày hội Đại đoàn kết toàn dân tộc.
20-11|Ngày Nhà giáo Việt Nam|1982|vh|Ngày tôn vinh thầy cô giáo.
23-11|Ngày truyền thống ngành Thanh tra|1945|nn|Ngày ký Sắc lệnh thành lập Ban Thanh tra đặc biệt.
23-11|Ngày Di sản Văn hóa Việt Nam|2005|vh|Lấy theo Sắc lệnh năm 1945 về bảo tồn cổ tích.
23-11|Ngày thành lập Hội Chữ thập đỏ Việt Nam|1946|doan|Chủ tịch Hồ Chí Minh là Chủ tịch danh dự đầu tiên.
27-11|Ngày truyền thống ngành Dầu khí|1961|kt|Ngày thành lập Đoàn thăm dò dầu lửa 36.
28-11|Ngày truyền thống ngành Lâm nghiệp|1959|kt|Gắn với bài báo Tết trồng cây của Chủ tịch Hồ Chí Minh.
28-11|Ngày truyền thống ngành Chứng khoán|1996|kt|Ngày thành lập Ủy ban Chứng khoán Nhà nước.
6-12|Ngày thành lập Hội Cựu chiến binh Việt Nam|1989|doan|Ngày Bộ Chính trị quyết định thành lập Hội.
10-12|Ngày truyền thống lực lượng vũ trang Quân khu 7|1945|qs|Quân khu vùng Đông Nam Bộ.
10-12|Ngày truyền thống lực lượng vũ trang Quân khu 9|1945|qs|Quân khu vùng đồng bằng sông Cửu Long.
19-12|Ngày Toàn quốc kháng chiến|1946|qs|Ngày Chủ tịch Hồ Chí Minh ra Lời kêu gọi toàn quốc kháng chiến.
21-12|Ngày truyền thống ngành Điện lực|1954|kt|Ngày Chủ tịch Hồ Chí Minh thăm Nhà máy đèn Bờ Hồ và Nhà máy điện Yên Phụ.
22-12|Ngày thành lập Quân đội nhân dân Việt Nam|1944|qs|Ngày thành lập đội Việt Nam Tuyên truyền Giải phóng quân. Cũng là Ngày hội Quốc phòng toàn dân.
26-12|Ngày Dân số Việt Nam|1961|vh|Kỷ niệm quyết định đầu tiên về hướng dẫn sinh đẻ có kế hoạch.`).map(a => { const [d, m] = a[0].split('-').map(Number); return { loai: 'ngay', d, m, ten: a[1], nam: a[2], nhom: { nn: 'Nhà nước, bộ ngành', dang: 'Cơ quan Đảng', qs: 'Quân đội, công an', doan: 'Đoàn thể, hội', kt: 'Kinh tế, doanh nghiệp', vh: 'Văn hóa, xã hội' }[a[3]], mo: a[4] }; });
  Object.assign(BK, { NHAN, TRAN, NGAY });
})(window);
