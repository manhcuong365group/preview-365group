// Nội dung riêng 8 hãng chưa live, vá theo phiếu SEO/GEO v2.3 ngày 26/12/2026.
// Dữ kiện ca lấy từ bài đã đăng trên auto365.vn. Dòng chưa có ca chỉ nêu điểm cần kiểm, không khẳng định trang bị.
// cards: [các dòng xe (tên trên hub phim), tiêu đề, nhu cầu, điểm kiểm, phương án, có ca?]
module.exports = {
 audi: {
  lead: "Camera hành trình cho xe Audi là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với A4, A6, Q3, Q5, Q7, nên chọn thân máy nhỏ gắn trong vùng chấm đen sau gương, tránh cảm biến mưa và camera hỗ trợ lái (nếu xe có). Phương án lấy nguồn chọn theo đời xe, phiên bản.",
  cfg: "bộ trước – sau", pk: "chưa xác nhận trên ca này",
  price: "Ca Audi TT Roadster 2014 dùng 70mai A800SE bộ trước – sau, giá thiết bị 3.590.000đ đã gồm VAT (bản chỉ camera trước 3.190.000đ).",
  notes: { 2: ["Phương án lấy nguồn", "Hộp cầu chì và điểm lấy nguồn khác nhau theo đời xe, phiên bản. Kỹ thuật viên kiểm tra trên xe rồi thống nhất phương án với chủ xe trước khi lắp."] },
  faq: { 0: ["Lắp camera hành trình cho Audi lấy nguồn ở đâu?", "Điểm lấy nguồn tùy đời xe và phiên bản. Kỹ thuật viên kiểm tra hộp cầu chì, mức tải và nhu cầu ghi hình khi đỗ trên từng xe, sau đó thống nhất phương án với chủ xe trước khi thi công."] },
  cards: [
   [["TT"], "TT Roadster", "Ghi trước – sau trên xe mui trần.", "Khoảng hở của camera và dây khi đóng, mở mui; vùng hình camera sau thu được. Cách gắn của xe mui cứng không mặc định dùng được.", "TT Roadster 2014 đã lắp 70mai A800SE bộ trước – sau.", 1],
   [["A4", "A6"], "A4, A6", "Đi phố và đường dài, cần camera gọn sau gương.", "Vị trí cảm biến mưa, camera hỗ trợ lái (nếu có); đường dây camera sau lên kính lưng, tránh dây sấy kính.", "1 kênh hoặc bộ trước – sau, chốt sau khi kiểm tra xe."],
   [["Q5", "Q7"], "Q5, Q7", "Xe gia đình, hay đi xa hoặc đỗ ngoài trời.", "Đường dây dài qua trần tới cửa cốp, vị trí camera sau trên kính cốp, nguồn cho Parking Mode theo đời xe.", "Bộ trước – sau, chốt sau khi kiểm tra xe."],
   [["e-tron", "Q8 e-tron", "e-tron GT"], "e-tron, Q8 e-tron, e-tron GT", "Xe điện, cần ghi hình khi chạy và khi đỗ.", "Phương án cấp nguồn phụ theo phiên bản; điều kiện dùng Parking Mode được xác nhận riêng trước khi lắp.", "Chốt mẫu camera sau khi xác nhận nguồn."],
  ] },
 mercedes: {
  cfg: "bộ trước – sau", pk: "chưa xác nhận trên ca này",
  price: "Ca Mercedes-Benz E280 2009 dùng Vietmap TS-2K Lite bộ trước – sau, giá thiết bị 3.290.000đ đã gồm VAT.",
  faq: { 0: ["Mercedes đời cũ có lắp camera hành trình mới được không?", "Có trường hợp đã lắp: Mercedes-Benz E280 2009 lắp Vietmap TS-2K Lite bộ trước – sau tại Auto365.vn – Trụ Sở Chính, hai camera ghi, lưu và phát lại được khi bàn giao. Xe đời khác cần kiểm tra nguồn và vị trí gắn trước khi chọn mẫu."],
         1: ["Mercedes mới có cụm camera sau gương thì lắp thế nào?", "Camera hành trình gắn lệch khỏi cụm camera, không che ống kính. Điểm lấy nguồn khác nhau theo đời xe và phiên bản, kỹ thuật viên kiểm tra trên xe rồi mới chốt phương án."] },
  cards: [
   [["E-Class"], "E-Class", "Ghi trước – sau trên sedan, kể cả xe đời cũ.", "Tình trạng nẹp nhựa và nguồn trên xe nhiều năm tuổi; dây camera sau tránh dây sấy kính lưng.", "E280 2009 đã lắp Vietmap TS-2K Lite bộ trước – sau. Đời E-Class khác kiểm tra riêng.", 1],
   [["GLC", "GLE"], "GLC, GLE", "Xe gia đình đi xa, hay đỗ ngoài trời.", "Cụm camera, cảm biến sau gương; đường dây qua trần tới cửa cốp và điểm lấy nguồn theo đời xe.", "Bộ trước – sau, chốt sau khi kiểm tra xe."],
   [["EQB", "EQE", "EQS", "EQE SUV", "EQS SUV"], "EQB, EQE, EQS", "Xe điện, cần ghi hình khi chạy và khi đỗ.", "Phương án cấp nguồn phụ theo phiên bản; điều kiện dùng Parking Mode được xác nhận riêng trước khi lắp.", "Chốt mẫu camera sau khi xác nhận nguồn."],
  ] },
 peugeot: {
  cfg: "bộ trước – sau", pk: "chưa kích hoạt, xe chưa lắp bộ nguồn riêng",
  price: "Ca Peugeot 3008 GT 2025 dùng Vietmap TS-5K bộ trước – sau, giá thiết bị 5.590.000đ đã gồm VAT.",
  notes: { 2: ["i-Cockpit", "Với bản có cụm đồng hồ đặt cao, kỹ thuật viên ngồi thử vị trí lái để chọn chỗ gắn camera và đi dây không vướng tầm nhìn. Mức ảnh hưởng tùy đời xe, phiên bản."] },
  faq: { 0: ["Peugeot 3008 đã lắp camera nào tại Auto365.vn?", "Peugeot 3008 GT 2025 đã lắp Vietmap TS-5K bộ trước – sau. Khi bàn giao, hai camera hiển thị, ghi hình và xem lại được. Xe chưa lắp bộ nguồn riêng nên chế độ ghi hình khi đỗ chưa được kích hoạt."] },
  cards: [
   [["3008"], "3008", "Ghi trước – sau, xem lại chi tiết ở camera trước 4K.", "Cụm camera sau gương, tầm nhìn đồng hồ i-Cockpit, đường dây tới kính cốp.", "3008 GT 2025 đã lắp Vietmap TS-5K bộ trước – sau; bộ nguồn cho Parking Mode chọn thêm.", 1],
   [["5008"], "5008", "Xe 7 chỗ đi gia đình.", "Đường dây dài qua trần tới cửa cốp; vị trí camera cabin nếu chọn 3 kênh.", "2 hoặc 3 kênh, chốt sau khi kiểm tra xe."],
   [["2008", "408"], "2008, 408", "Đi phố hằng ngày, thỉnh thoảng đi xa.", "Khoảng trống sau gương, góc nhìn camera sau qua kính cốp dốc.", "1 kênh hoặc bộ trước – sau, chốt sau khi kiểm tra xe."],
  ] },
 jeep: {
  tail: "Công lắp báo theo xe khi tư vấn.",
  lead: "Camera hành trình cho xe Jeep là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với Wrangler, Grand Cherokee, Gladiator, nên chọn thân máy gọn gắn sau gương và chỉnh góc theo kính lái dựng đứng. Trên Wrangler, vị trí camera sau cần kiểm theo loại mui; nguồn lấy theo từng đời xe.",
  cfg: "1 kênh trước", pk: "chưa xác nhận trên ca này",
  price: "Ca Jeep Wrangler Rubicon 2023 dùng Vietmap TS-C9P 1 kênh trước, giá thiết bị 1.990.000đ đã gồm VAT, kèm thẻ microSD 128GB và sạc ô tô; bộ nguồn ghi hình khi đỗ báo riêng.",
  notes: { 0: ["Wrangler mui tháo rời", "Mui cứng, mui mềm và cơ cấu tháo mui khác nhau. Nếu lắp camera sau, kỹ thuật viên kiểm vị trí gắn, đường dây và thử tháo, đóng mui trước khi chốt."] },
  faq: { 0: ["Jeep Wrangler tháo mui thì camera sau thế nào?", "Tùy loại mui và vị trí gắn. Kỹ thuật viên kiểm cơ cấu mui, đường dây và khoảng hở khi tháo, đóng mui rồi mới xác nhận có lắp camera sau được không. Ca Wrangler đã đăng chỉ lắp camera trước."],
         1: ["Jeep Wrangler đã lắp mẫu camera nào tại Auto365.vn?", "Wrangler Rubicon 2023 đã lắp Vietmap TS-C9P 1 kênh phía trước, camera hoạt động sau căn chỉnh. Parking Mode chưa có kết quả xác nhận trên xe này."] },
  cards: [
   [["Wrangler"], "Wrangler", "Ghi phía trước; camera sau là phương án thêm.", "Góc camera trên kính lái dựng đứng; loại mui, cơ cấu tháo mui và cửa sau nếu muốn lắp camera sau.", "Rubicon 2023 đã lắp Vietmap TS-C9P 1 kênh trước. Camera sau chờ xác nhận theo từng xe.", 1],
   [["Grand Cherokee", "Cherokee"], "Grand Cherokee, Cherokee", "Xe gia đình đi xa.", "Cụm camera, cảm biến sau gương (nếu có); đường dây qua trần tới cửa cốp.", "Bộ trước – sau, chốt sau khi kiểm tra xe."],
   [["Gladiator"], "Gladiator", "Bán tải, cần xem phía sau cabin.", "Kính sau cabin, loại mui và đường dây qua vách cabin.", "Chốt số kênh sau khi kiểm tra xe."],
  ] },
 suzuki: {
  cfg: "bộ trước – sau", pk: "chưa xác nhận trên ca này",
  price: "Ca Suzuki Swift GLX 2024 dùng 70mai A800SE bộ trước – sau, giá thiết bị 3.590.000đ đã gồm VAT (bản chỉ camera trước 3.190.000đ). Giá theo cấu hình cho XL7 có trong bài riêng về Suzuki XL7.",
  notes: { 1: ["XL7, Ertiga chở gia đình", "Camera 2 kênh là lựa chọn để ghi thêm phía sau. Kỹ thuật viên kiểm đường dây qua trần, gioăng và khớp cửa cốp mở lên."] },
  faq: { 1: ["Suzuki Swift đã lắp camera nào tại Auto365.vn?", "Swift GLX 2024 đã lắp 70mai A800SE bộ trước – sau, hai camera hoạt động sau căn chỉnh. Muốn ghi hình khi tắt máy cần chọn thêm bộ nguồn phù hợp."] },
  cards: [
   [["Swift"], "Swift", "Đi phố, muốn có thêm hình phía sau.", "Khoảng trống sau gương trên kính lái nhỏ; camera sau không bị hành lý che và không vướng khi mở cốp.", "Swift GLX 2024 đã lắp 70mai A800SE bộ trước – sau.", 1],
   [["XL7", "Ertiga"], "XL7, Ertiga", "Xe 7 chỗ chở gia đình hoặc chạy dịch vụ.", "Đường dây dài qua trần, gioăng và khớp cửa cốp mở lên; vị trí camera cabin nếu chọn 3 kênh.", "2 kênh cho gia đình, 3 kênh nếu cần ghi cabin; chốt sau khi kiểm tra xe."],
   [["Jimny"], "Jimny", "Xe nhỏ, cửa sau mở ngang.", "Vị trí camera sau trên kính cửa sau, đoạn dây qua bản lề khi mở cửa.", "1 kênh hoặc bộ trước – sau, chốt sau khi kiểm tra xe."],
  ] },
 skoda: {
  lead: "Camera hành trình cho xe Skoda là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với Kodiaq, Karoq, Slavia, Kushaq, nên chọn thân máy gọn gắn sau gương, tránh cụm camera hỗ trợ lái (nếu xe có). Dây đi âm theo nẹp trần, trụ A; phương án nguồn chốt sau khi kiểm tra xe.",
  cfg: "bộ trước – sau", pk: "chưa xác nhận trên ca này",
  price: "Ca Skoda Kodiaq Style 2024 dùng Vietmap SpeedMap M1 bộ trước – sau; giá niêm yết 6.190.000đ đã gồm VAT chỉ tính camera trước, camera sau mua thêm và báo riêng.",
  faq: { 1: ["Skoda mới lắp camera có ảnh hưởng bảo hành không?", "Tùy phương án cấp nguồn và chính sách của hãng. Kỹ thuật viên kiểm tra xe, giải thích phương án nguồn trước khi lắp; chủ xe nên hỏi đại lý Skoda về điều kiện bảo hành khi lắp thêm thiết bị điện."] },
  cards: [
   [["Kodiaq"], "Kodiaq", "Xe 7 chỗ đi gia đình, ghi trước – sau.", "Cụm cảm biến sau gương, đường dây dài qua trần tới cửa cốp.", "Kodiaq Style 2024 đã lắp Vietmap SpeedMap M1 trước – sau; camera sau là phần mua thêm.", 1],
   [["Karoq", "Kushaq"], "Karoq, Kushaq", "Đi phố và đi xa cuối tuần.", "Khoảng trống sau gương, điểm lấy nguồn theo phiên bản, vị trí camera sau trên kính cốp.", "1 kênh hoặc bộ trước – sau, chốt sau khi kiểm tra xe."],
   [["Slavia"], "Slavia", "Sedan đi phố hằng ngày.", "Camera sau gắn kính lưng, tránh dây sấy kính; đường dây qua hàng ghế sau.", "1 kênh hoặc bộ trước – sau, chốt sau khi kiểm tra xe."],
  ] },
 geely: {
  lead: "Camera hành trình cho xe Geely là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với Coolray, Monjaro, Okavango, EX5, nên chọn thân máy gọn gắn sau gương, tránh cụm camera hỗ trợ lái (nếu xe có). Xe điện EX2, EX5 và xe xăng được kiểm phương án cấp nguồn riêng.",
  cfg: "bộ trước – sau", pk: "chưa xác nhận trên ca này",
  price: "Ca Geely EX5 2025 dùng Vietmap SpeedMap M1 bộ trước – sau; giá niêm yết 6.190.000đ đã gồm VAT chỉ tính camera trước, camera sau báo riêng.",
  notes: { 1: ["EX2, EX5 chạy điện", "Kỹ thuật viên kiểm phương án nguồn phụ theo phiên bản. Muốn ghi hình khi đỗ, bộ nguồn và điều kiện dùng được xác nhận trước khi lắp."] },
  faq: { 0: ["Geely EX5 điện lắp camera hành trình được không?", "Geely EX5 2025 đã lắp Vietmap SpeedMap M1 bộ trước – sau tại Auto365.vn – Trụ Sở Chính, hai camera ghi hình được khi bàn giao. Parking Mode chưa có kết quả xác nhận trên xe này; nếu cần, chủ xe trao đổi trước về bộ nguồn."] },
  cards: [
   [["EX5"], "EX5 (xe điện)", "Ghi trước – sau khi chạy.", "Nguồn phụ theo phiên bản, cụm camera hỗ trợ lái sau gương (nếu có).", "EX5 2025 đã lắp Vietmap SpeedMap M1 trước – sau. Parking Mode chờ xác nhận nguồn.", 1],
   [["EX2"], "EX2 (xe điện)", "Đi phố hằng ngày.", "Khoảng trống sau gương trên xe nhỏ, nguồn phụ theo phiên bản, điều kiện dùng Parking Mode.", "Chốt mẫu camera sau khi xác nhận nguồn."],
   [["Coolray", "Emgrand"], "Coolray, Emgrand (xe xăng)", "Đi phố, thỉnh thoảng đi xa.", "Cụm camera sau gương (nếu có), điểm lấy nguồn, tình trạng ắc quy nếu cần ghi hình khi đỗ.", "1 kênh hoặc bộ trước – sau, chốt sau khi kiểm tra xe."],
   [["Monjaro", "Okavango"], "Monjaro, Okavango", "Xe gia đình, đi xa hoặc chở nhiều người.", "Đường dây dài qua trần tới cửa cốp; nguồn theo hệ truyền động của từng phiên bản.", "2 kênh; Okavango có thể cân nhắc 3 kênh có cabin."],
  ] },
 "lynk-co": {
  lead: "Camera hành trình cho xe Lynk & Co là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với 01, 05, 06, 08, 09, nên chọn thân máy gọn gắn sau gương, tránh cụm camera hỗ trợ lái (nếu xe có). Bản PHEV cần kiểm nguồn phụ theo phiên bản trước khi chọn mẫu và Parking Mode.",
  cfg: "bộ trước – sau", pk: "chưa xác nhận trên ca này",
  price: "Ca Lynk & Co 06 Hyper Pro 2024 dùng 70mai A800SE bộ trước – sau, giá thiết bị 3.590.000đ đã gồm VAT (bản chỉ camera trước 3.190.000đ).",
  notes: { 2: ["Bản PHEV", "Nguồn phụ và điều kiện dùng Parking Mode được kiểm theo phiên bản xe, xác nhận với chủ xe trước khi lắp."] },
  faq: { 1: ["Lynk & Co PHEV có lắp camera hành trình được không?", "Cần kiểm tra theo phiên bản. Kỹ thuật viên xác nhận phương án nguồn phụ trước, sau đó mới chọn mẫu camera. Nếu muốn ghi hình khi đỗ, bộ nguồn và điều kiện dùng Parking Mode được xác nhận riêng cho xe đó."] },
  cards: [
   [["06"], "06", "Đi phố, ghi trước – sau.", "Khoảng trống sau gương, vị trí camera sau trên kính cốp.", "06 Hyper Pro 2024 đã lắp 70mai A800SE bộ trước – sau.", 1],
   [["08"], "08", "Xe gia đình, hay đỗ ngoài trời.", "Hệ truyền động của phiên bản, phương án nguồn phụ, điều kiện dùng Parking Mode.", "Chốt mẫu camera sau khi xác nhận nguồn."],
   [["09"], "09", "Xe cỡ lớn chở nhiều người.", "Đời xe và hệ truyền động, đường dây dài qua trần, vị trí camera cabin nếu chọn 3 kênh.", "2 hoặc 3 kênh, chốt sau khi kiểm tra xe."],
   [["01", "05"], "01, 05", "Đi phố và đi xa cuối tuần.", "Cụm camera, cảm biến sau gương (nếu có); điểm lấy nguồn theo đời xe.", "1 kênh hoặc bộ trước – sau, chốt sau khi kiểm tra xe."],
  ] },
 // MG thêm 30/12/2026, dữ kiện từ bài ca mg5-luxury-2025-lap-70mai-a800se-hai-kenh
 mg: {
  cfg: "bộ trước – sau", pk: "chưa kích hoạt, xe chưa lắp bộ nguồn riêng",
  price: "Ca MG5 Luxury 2025 dùng 70mai A800SE bộ trước – sau, giá thiết bị 3.590.000đ đã gồm VAT (bản chỉ camera trước 3.190.000đ).",
  notes: { 0: ["MG4 EV chạy điện", "Phương án nguồn 12V và điều kiện dùng Parking Mode được kiểm tra theo phiên bản trước khi chọn mẫu camera."], 1: ["MG5 sedan", "MG5 Luxury 2025 đã lắp camera trước sau kính lái và camera sau trên kính lưng, thẻ nhớ microSD 128GB."], 2: ["Xe có MG Pilot", "Camera hành trình gắn lệch khỏi cụm camera sau gương (nếu xe có), không che vùng quan sát của cụm này."] },
  faq: { 0: ["MG5 đã lắp camera hành trình nào tại Auto365.vn?", "MG5 Luxury 2025 đã lắp 70mai A800SE bộ trước – sau, camera trước 4K, camera sau Full HD. Khi bàn giao, hai camera hiển thị, ghi hình và xem lại được. Xe chưa có bộ nguồn riêng nên chế độ ghi hình khi đỗ chưa được kích hoạt."],
         1: ["MG4 EV lắp camera hành trình lấy nguồn ở đâu?", "Camera hành trình dùng nguồn 12V. Kỹ thuật viên kiểm tra điểm lấy nguồn theo phiên bản MG4 EV rồi mới chốt mẫu camera và bộ nguồn khi đỗ. Auto365.vn chưa đăng ca lắp trên MG4 EV."] },
  cards: [
   [["MG5"], "MG5", "Ghi trước – sau trên sedan đi phố và đi xa.", "Vị trí sau gương; đường dây camera sau lên kính lưng, tránh dây sấy kính.", "MG5 Luxury 2025 đã lắp 70mai A800SE bộ trước – sau; bộ nguồn cho Parking Mode chọn thêm.", 1],
   [["ZS", "HS", "RX5"], "ZS, HS, RX5", "SUV đi gia đình, cần ghi cả đầu xe và đuôi xe.", "Cụm camera MG Pilot sau gương (nếu có); chỗ gắn camera sau trên kính cốp.", "Bộ trước – sau, chốt sau khi kiểm tra xe."],
   [["MG4 EV"], "MG4 EV", "Xe điện, cần ghi hình khi chạy và khi đỗ.", "Điểm lấy nguồn 12V theo phiên bản, mức điện dùng khi đỗ xe.", "Chốt mẫu camera sau khi xác nhận nguồn."],
   [["G50"], "G50", "Xe nhiều chỗ, có thể cần ghi thêm trong cabin.", "Đường dây dài tới kính sau; vị trí camera cabin nếu chọn 3 kênh.", "2 hoặc 3 kênh, chốt sau khi kiểm tra xe."],
  ] },
};
