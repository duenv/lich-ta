// Dữ liệu tư vấn: giải hạn theo tập quán kèm việc làm thực tế, nghề nghiệp, phòng tránh rủi ro.
(function (root) {
// Sao chiếu mệnh: [ngày âm cúng theo tục, số nến, điều hay lo, việc nên làm]
const SAO = {
'La Hầu':['8',9,'Lời nói, giấy tờ, kiện tụng',['Đọc kỹ rồi mới ký, giữ bản chụp mọi giấy tờ','Không trả lời tin nhắn lúc nóng, để qua đêm','Tránh đứng tên, làm chứng thay người khác khi chưa rõ']],
'Thổ Tú':['19',5,'Tiểu nhân, xích mích trong nhà',['Nói thẳng chuyện nhỏ trước khi thành chuyện lớn','Bàn giao công việc bằng văn bản','Không kể chuyện riêng ở nơi làm việc']],
'Thủy Diệu':['21',7,'Lời nói, đi sông nước',['Mặc áo phao, xem thời tiết khi đi biển, qua phà','Cẩn trọng khi bình luận trên mạng','Tận dụng năm khá thuận để tích lũy']],
'Thái Bạch':['15',8,'Hao tài, mất tiền',['Lập quỹ dự phòng 3–6 tháng chi tiêu','Không cho vay, bảo lãnh, góp vốn theo lời rủ','Bật xác thực hai lớp cho ngân hàng, không bấm link lạ','Rà lại các khoản chi cố định và nợ lãi cao']],
'Thái Dương':['27',12,'Mệt vì ôm nhiều việc',['Chọn 1–2 mục tiêu lớn để đẩy trong năm','Nghỉ ngơi, kiểm tra mắt và huyết áp']],
'Vân Hán':['29',15,'Nóng nảy, tranh chấp, xe cộ',['Bảo dưỡng xe, không lái khi mệt hoặc đã uống rượu bia','Hòa giải trước khi kiện','Kiểm tra điện, bếp gas trong nhà']],
'Kế Đô':['18',21,'Chuyện buồn trong nhà, tin đồn',['Dành giờ cố định cho gia đình mỗi tuần','Không quyết chuyện hôn nhân lúc đang giận','Giữ kín thông tin cá nhân']],
'Thái Âm':['26',7,'Sức khỏe phụ nữ, mất ngủ',['Ngủ đủ, khám định kỳ','Hợp việc nhà cửa nếu giấy tờ sạch và đủ vốn']],
'Mộc Đức':['25',20,'Ít điều đáng lo',['Làm việc hỷ, học thêm, mở rộng quan hệ','Khám mắt, giữ sức khi nhiều việc vui']] };
const HAN = {
tamtai:['Tam Tai','Tục cũ khuyên không khởi sự việc quá lớn trong ba năm này.',['Việc lớn thì chia giai đoạn, có điểm dừng','Không vay quá 30–40% thu nhập để trả nợ hằng tháng','Có bảo hiểm y tế, bảo hiểm xe còn hạn']],
kimlau:['Kim Lâu','Tục cũ kiêng cưới hỏi, làm nhà. Nhiều nơi mượn tuổi người thân để động thổ.',['Làm nhà: kiểm tra giấy phép, hợp đồng, dự toán dư 10–15%','Cưới hỏi: hai người và hai nhà đã sẵn sàng quan trọng hơn con số tuổi']],
hoangoc:['Hoang Ốc','Tục cũ kiêng làm nhà.',['Khảo sát móng, chống thấm, thoát nước','Mượn tuổi nếu gia đình muốn yên tâm, giấy tờ vẫn đứng tên chủ thật']],
xung:['Năm xung tuổi','Tục cũ coi là năm nhiều thay đổi.',['Chủ động đổi việc nhỏ trước: sắp xếp nhà, học kỹ năng','Đừng cùng lúc đổi việc, đổi nhà và vay lớn']],
kyhanh:['Năm mang hành kỵ','Theo bát tự, năm này hao sức hơn.',['Giảm một phần việc phụ, giữ sức cho việc chính','Đặt lịch nghỉ trước cho cả năm']] };
// Phòng tránh theo cung: dấu hiệu sớm, phòng ngừa, xử lý
const RUI = {
0:['Bản thân kiệt sức',['Hay cáu, khó ngủ, bỏ thói quen tốt','Quyết định vội để cho xong'],['Mỗi tuần một buổi không làm việc','Viết ra 3 việc quan trọng nhất trong tháng'],['Tạm dừng quyết định lớn 1–2 tuần','Nói với người thân hoặc chuyên gia tâm lý nếu buồn kéo dài trên 2 tuần']],
1:['Cha mẹ, cấp trên',['Ít nói chuyện, hay hiểu lầm','Kỳ vọng không được nói rõ'],['Gọi điện cho cha mẹ mỗi tuần, nhắc khám định kỳ','Thống nhất mục tiêu công việc bằng thư'],['Xin gặp riêng, nghe trước rồi mới giải thích']],
2:['Tinh thần, nếp nhà',['Lo nghĩ mơ hồ, mất hứng thú'],['Giữ một thói quen lành mạnh cố định','Giúp người trong khả năng'],['Chia sẻ với người tin cậy, tìm chuyên gia khi cần']],
3:['Nhà cửa, đất đai',['Bị giục đặt cọc gấp','Giấy tờ không cho xem bản gốc'],['Kiểm tra sổ, quy hoạch, thế chấp trước khi đặt cọc','Kiểm tra điện, gas, bình chữa cháy, lối thoát hiểm'],['Dừng thanh toán, gom chứng cứ, hỏi luật sư']],
4:['Công việc, sự nghiệp',['Bị loại khỏi việc quan trọng','Lương chậm, người giỏi nghỉ nhiều'],['Ghi lại thành tích có số liệu mỗi tháng','Giữ quỹ 6 tháng trước khi nghỉ việc','Cập nhật CV, giữ liên hệ trong ngành'],['Đọc lại hợp đồng, lưu thư từ','Hỏi công đoàn, luật sư nếu bị chấm dứt hợp đồng']],
5:['Bạn bè, đồng nghiệp, cấp dưới',['Nhờ đứng tên, vay gấp, giữ bí mật'],['Không bảo lãnh, không cho mượn giấy tờ, tài khoản','Thỏa thuận góp vốn bằng văn bản'],['Tách bạch tiền bạc, trao đổi qua tin nhắn để lưu lại']],
6:['Đi lại, ra ngoài',['Vội, thiếu ngủ trước chuyến đi'],['Thắt dây an toàn, đội mũ đạt chuẩn, không lái khi đã uống rượu bia','Gửi lịch trình cho người nhà'],['Gọi 115 cấp cứu, 113 công an','Chụp hiện trường, báo bảo hiểm']],
7:['Sức khỏe',['Sụt cân, đau kéo dài, mệt bất thường'],['Khám tổng quát mỗi năm','Vận động đều, ngủ đủ, hạn chế rượu bia, bỏ thuốc lá'],['Đi khám ngay khi có dấu hiệu lạ. Lá số không chẩn đoán được bệnh']],
8:['Tiền bạc',['Lợi nhuận cam kết cao, giục chuyển tiền','Chi vượt thu 2 tháng liền'],['Trích tiết kiệm trước khi tiêu','Không đầu tư thứ mình không giải thích được','Không đưa mã OTP cho bất kỳ ai'],['Gọi ngân hàng khóa tài khoản ngay, sau đó báo công an','Lập bảng nợ, trả khoản lãi cao trước']],
9:['Con cái',['Con khép kín, đổi tính đột ngột'],['Ăn chung bữa tối, nghe nhiều hơn hỏi','Thỏa thuận giờ dùng điện thoại'],['Gọi 111, tổng đài bảo vệ trẻ em, khi con gặp nguy hiểm']],
10:['Hôn nhân, tình cảm',['Im lặng kéo dài, giấu chuyện tiền'],['Hẹn nói chuyện riêng mỗi tuần','Công khai thu chi chung'],['Tạm nghỉ khi nóng, bàn lại sau 24 giờ','Nếu có bạo lực, đến nơi an toàn và gọi 113']],
11:['Anh chị em, hợp tác',['Tranh cãi chuyện thừa kế, tiền chung'],['Ghi rõ phần góp, phần chia'],['Nhờ người lớn hoặc hòa giải viên đứng giữa']] };
// Nhóm nghề: hành, sao hợp, ví dụ, kỹ năng nên có
const NGHE = [
['Nhân sự, hành chính',['Thổ','Mộc'],['Thiên Lương','Thiên Tướng','Thái Âm','Thiên Đồng','Thiên Phủ'],'Trưởng phòng HCNS, tuyển dụng, đào tạo, văn phòng','Luật lao động, C&B, phân tích dữ liệu nhân sự'],
['An ninh, thanh tra, PCCC, tuân thủ',['Kim','Hỏa'],['Liêm Trinh','Vũ Khúc','Thất Sát','Thiên Lương','Kình Dương'],'Giám đốc an ninh, kiểm soát nội bộ, HSE','Chứng chỉ an toàn, ISO, quản trị rủi ro'],
['Tài chính, kế toán, ngân hàng',['Kim','Thủy'],['Vũ Khúc','Thái Âm','Thiên Phủ','Lộc Tồn','Hóa Lộc'],'Kế toán trưởng, kiểm soát tài chính, tín dụng','Excel nâng cao, thuế, báo cáo quản trị'],
['Quản lý, điều hành',['Thổ','Kim'],['Tử Vi','Thiên Phủ','Thái Dương','Hóa Quyền','Thiên Khôi'],'Giám đốc vận hành, trợ lý lãnh đạo cấp cao','Hoạch định, ra quyết định bằng số liệu, giao việc'],
['Luật, đàm phán, tư vấn',['Kim','Mộc'],['Cự Môn','Thái Dương','Thiên Hình','Hóa Khoa','Văn Khúc'],'Pháp chế, đàm phán hợp đồng, tư vấn doanh nghiệp','Viết rõ ràng, lập luận, hiểu hợp đồng'],
['Giáo dục, đào tạo',['Mộc','Hỏa'],['Thiên Lương','Thiên Cơ','Văn Xương','Văn Khúc','Hóa Khoa'],'Giảng viên nội bộ, trung tâm kỹ năng','Thiết kế bài giảng, thuyết trình'],
['Công nghệ, dữ liệu, sản phẩm số',['Hỏa','Kim','Thủy'],['Thiên Cơ','Phá Quân','Thiên Hình','Địa Không','Thiên Tài'],'Quản lý sản phẩm, tự động hóa, làm app và game','Tư duy sản phẩm, công cụ AI, quản lý dự án'],
['Xây dựng, bất động sản',['Thổ','Kim'],['Vũ Khúc','Thiên Phủ','Thái Âm','Phá Quân','Đường Phù'],'Quản lý dự án, vận hành tòa nhà','Pháp lý đất đai, dự toán, an toàn lao động'],
['Kinh doanh, bán hàng',['Thủy','Hỏa'],['Tham Lang','Thiên Mã','Hóa Lộc','Đào Hoa','Thái Dương'],'Mở cửa hàng, đại lý, phát triển thị trường','Bán hàng, dòng tiền, chăm sóc khách'],
['Dịch vụ, ăn uống, chăm sóc',['Thủy','Thổ'],['Thiên Đồng','Thiên Trù','Thiên Lương','Thái Âm','Thiên Y'],'Trạm dịch vụ, rửa xe, nhà hàng, chăm sóc sức khỏe','Quy trình, chi phí, chất lượng phục vụ'],
['Vận tải, kho vận, thương mại',['Thủy','Kim'],['Thiên Mã','Phá Quân','Vũ Khúc','Thiên Đồng','Thiên Cơ'],'Điều phối kho, xuất nhập khẩu, giao vận','Chuỗi cung ứng, thủ tục hải quan'],
['Truyền thông, sự kiện, giải trí',['Hỏa','Mộc'],['Tham Lang','Thái Dương','Hồng Loan','Long Trì','Văn Khúc'],'Sản xuất nội dung, tổ chức sự kiện, thiết kế','Kể chuyện, quay dựng, quản lý ngân sách'] ];
const TINHHUONG = [
['Đang tìm việc',['Chọn 10–15 công ty mục tiêu, đọc kỹ mô tả việc','Sửa CV theo từng vị trí, mỗi việc có ít nhất một con số kết quả','Chuẩn bị 5 câu chuyện: tình huống, việc đã làm, kết quả','Tra cứu công ty: mã số thuế, đánh giá nhân viên, nợ lương','Không nộp tiền, không đưa ảnh căn cước cho nơi tuyển dụng lạ']],
['Muốn thăng tiến',['Hỏi cấp trên 3 tiêu chí để được lên vị trí mới','Nhận một việc khó có kết quả đo được trong 90 ngày','Đào tạo người thay mình','Xin phản hồi mỗi tháng, ghi lại']],
['Muốn chuyển việc',['Có thư mời chính thức rồi mới xin nghỉ','So sánh tổng thu nhập, bảo hiểm, thời gian đi lại','Báo trước đúng hạn trong hợp đồng, bàn giao tử tế','Giữ quỹ dự phòng 6 tháng']],
['Muốn kinh doanh',['Thử nhỏ trong 30 ngày, có khách trả tiền thật rồi mới mở rộng','Tính điểm hòa vốn, vốn lưu động 6 tháng','Đặt mức lỗ tối đa và ngày dừng','Không vay lãi cao, không dùng hết tiền nhà','Hỏi giấy phép, môi trường, phòng cháy trước khi thuê mặt bằng']] ];
const TIEUCHI = [['Thu nhập, phúc lợi',5],['Hợp năng lực',5],['Cơ hội phát triển',4],['Độ ổn định của công ty',4],['Người quản lý, văn hóa',4],['Thời gian đi lại',3],['Cân bằng gia đình',3]];
root.TuVan = { SAO, HAN, RUI, NGHE, TINHHUONG, TIEUCHI }; if (typeof module !== 'undefined') module.exports = root.TuVan;
})(typeof self !== 'undefined' ? self : this);
