// Phần RIÊNG của hãng VinFast. Khi làm hãng khác: sao file này, viết lại toàn bộ câu chữ, dữ kiện và nguồn.
const FAQ_VF = 'https://vinfastauto.com/vn_vi/cau-hoi-thuong-gap/cau-hoi-xe-o-to/san-pham';

export default {
  brand: 'VinFast',
  slug: 'phim-cach-nhiet-3m-vinfast',
  datePublished: '2026-12-26',
  dateModified: '2026-12-26',
  title: 'Phim cách nhiệt 3M VinFast: chọn mã theo vị trí kính',
  h1: 'Phim cách nhiệt 3M VinFast: chọn mã theo vị trí kính',
  headline: 'Phim cách nhiệt 3M VinFast: chọn mã theo vị trí kính và đại lý dán',
  meta: 'Hướng dẫn chọn mã phim cách nhiệt 3M VinFast theo kính lái, sườn, lưng và trần kính; tra VLT, TSER, IRR, UV, kiểm mã và tìm đại lý dán toàn quốc.',
  ogDescription: 'Chọn mã phim 3M cho từng vị trí kính trên xe VinFast, xem thông số theo mã và tìm điểm dán trong hệ thống 365 Group.',
  articleDescription: 'Hướng dẫn chọn mã phim 3M theo vị trí kính trên xe điện VinFast.',
  ogImage: 'hinh/hero-3m-pro-shop-training-center.webp',
  lead: 'Kính lái, kính sườn, kính lưng và trần kính trên xe VinFast cần mức sáng và mức cản nhiệt khác nhau. Dưới đây là mã 3M gợi ý cho từng vị trí kèm VLT, TSER và đại lý gần bạn để xem mẫu trên xe thật.',
  hero: { src: 'hinh/hero-vinfast-vf8-3m-pro-shop.webp', w: 900, h: 900, alt: 'VinFast VF8 màu đen đỗ trước 3M Pro Shop', caption: 'VinFast VF8 tại 3M Pro Shop · ảnh từ 3m.365group.com.vn' },
  priceLink: { href: 'https://auto365.vn/phim-cach-nhiet/vinfast', label: 'Xem giá & đặt lịch' },
  vehicleExample: 'Ví dụ: VF 8 Plus',
  stepModel: 'VF 3, VF 5, VF 6, VF 7, VF 8 hay VF 9; trang bị kính có thể khác giữa bản Eco và Plus.',

  modelsTitle: 'Điểm cần chú ý về kính trên từng dòng VinFast',
  modelsIntro: 'Trang bị kính thay đổi theo phiên bản, nên hãy báo đúng bản Eco hay Plus khi hỏi đại lý.',
  // Số thẻ phải chẵn (2, 4, 6, 8). Dòng không có dữ kiện kính riêng thì gộp vào thẻ khác.
  models: [
    { name: 'VF 3 · VF 5', label: 'Xe đô thị cỡ nhỏ',
      glass: 'VinFast cho biết kính chắn gió VF 5 có khả năng chống tia UV. Phim vẫn cần chọn theo độ sáng và mức cản nhiệt bạn muốn cho từng vị trí.',
      ask: 'Kính lái nên giữ VLT ở mức nào để lái phố buổi tối vẫn rõ, và sườn trước dùng CR BLK 35 hay NR25?',
      src: { href: FAQ_VF, label: 'Hỏi đáp VinFast' } },
    { name: 'VF 6 · VF 7', label: 'HUD · trần kính tùy chọn',
      glass: 'VF 7 và VF 6 bản Plus có màn hình HUD thay cụm đồng hồ sau vô lăng. VF 7 Plus có thêm tùy chọn trần kính toàn cảnh.',
      ask: 'Sau khi dán kính lái, hình HUD có còn rõ không? Nếu xe có trần kính, mã trần nên khác kính lưng thế nào?',
      src: { href: FAQ_VF, label: 'Hỏi đáp VinFast' } },
    { name: 'VF 8', label: 'Kính cách âm 2 lớp',
      glass: 'Hàng ghế trước dùng kính cách âm 2 lớp, hàng sau kính 1 lớp. VF 8 Plus có cửa sổ trời toàn cảnh; HUD hiển thị thông tin trên kính chắn gió.',
      ask: 'Kính trước và sau khác cấu tạo, đại lý có đo VLT từng vị trí trước khi dán không?',
      src: { href: FAQ_VF, label: 'Hỏi đáp VinFast' } },
    { name: 'VF 9', label: 'Trần kính toàn cảnh',
      glass: 'VinFast công bố trần kính VF 9 Plus truyền ánh sáng khoảng 5%, tia hồng ngoại khoảng 4,5% và tia UV bằng 0. Xe có HUD trên kính chắn gió.',
      ask: 'Trần kính đã truyền rất ít ánh sáng, có cần dán phim trần không, hay nên dồn ngân sách cho kính lái, sườn và lưng?',
      src: { href: 'https://vinfastauto.com/vn_vi/vf-9-co-cua-so-troi-khong', label: 'VinFast: VF 9 có cửa sổ trời không?' } },
  ],

  // Video có thật trên 3m.365group.com.vn. Để [] nếu hãng chưa có, khối sẽ tự ẩn.
  videosTitle: 'Xe VinFast dán phim 3M qua video',
  videosIntro: 'Xem cách đại lý thi công phim 3M trên xe VinFast trước khi đến điểm dán.',
  videos: [
    { id: '7MmFxpkcgmA', title: 'VinFast Lux A2.0 dán phim cách nhiệt 3M' },
    { id: 'IjR0dW_4Q84', title: 'Phim cách nhiệt 3M cho VinFast VF9' },
    { id: 'kMaoNjOKIQw', title: 'Phim cách nhiệt 3M cho VinFast VF e34' },
  ],
  videoMore: { href: 'https://3m.365group.com.vn/phim-3m-xe-viet.html', label: 'Phim 3M cho xe Việt' },
  // Ca xe thật của đại lý (chưa có). Để [] thì khối không hiện.
  cases: [],

  dealersTitle: 'Đại lý dán phim 3M cho xe VinFast',
  dealersIntro: 'Hai điểm ở TP.HCM là Trụ sở chính và Tân Phú, cùng các đại lý ở Bắc, Trung, Nam. Gọi trước để hẹn giờ và xem mẫu phim trên xe.',

  faq: [
    { q: 'Kính lái VinFast nên dùng mã 3M nào?', a: 'Có năm mã dành cho kính lái: CR BLK 60 (VLT 57%), CR BLK 50 (48%), CR BLK 40 (41%), IR50 (50%) và NR35 (43%). Nếu thường lái buổi tối, hãy thử các mã VLT cao trên kính thật trước khi chốt.' },
    { q: 'Kính sườn sau và kính lưng nên chọn mã nào?', a: 'Các mã VLT thấp như CR BLK 15 (14%), NR15 (14%) hoặc IR15 (16%) giúp khoang sau riêng tư hơn. Sau khi áp mẫu, hãy kiểm tra tầm nhìn qua gương chiếu hậu trong xe.' },
    { q: 'Phim 3M có ảnh hưởng GPS, điện thoại hoặc ePass không?', a: 'Tùy dòng phim. 3M mô tả Crystalline là phim không chứa kim loại, còn Ceramic NR có lớp phủ kim loại. Nên dán mẫu và thử thiết bị trên chính xe trước khi dán toàn bộ.' },
    { q: 'Xe VinFast có HUD hoặc trần kính thì cần lưu ý gì?', a: 'Báo trước cho đại lý để đánh dấu vùng HUD, camera trên kính lái và chọn mã riêng cho trần kính. Sau khi dán, kiểm tra hình HUD, camera và ghi mã phim từng vị trí vào phiếu bàn giao.' },
  ],
  ctaTitle: 'Cần chọn mã cho chiếc VinFast của bạn?',
  ctaText: 'Gửi đời xe, khu vực và vị trí kính. Đại lý 3M gần bạn sẽ gọi lại tư vấn và hẹn xem mẫu.',

  // Khối Duyệt nội bộ: chỉ có trên preview, build --cms sẽ bỏ.
  review: [
    'Cần anh Hoàng/Pháp chế xác nhận quy định VLT kính lái sau khi dán phim; QCVN 32:2024/BGTVT nêu 70% cho kính ở vùng quan sát, các mã kính lái trong bảng có VLT 41–57% trên kính nền 73%.',
    'Xác nhận bộ mã, điều kiện đo và cách gọi cấu hình CR BLK PRO trước khi xuất bản.',
    'Xác nhận tám đại lý, video và nguồn ảnh (ảnh hero VF8 cắt từ ảnh xe-vinfast-vf8 đang có trên 3m.365group.com.vn). Chờ ca xe thật từ đại lý; chưa có ca nên khối ca xe không hiện.',
    'Thẻ dòng xe: VF 3 chưa có dữ kiện kính riêng trên trang VinFast nên gộp với VF 5; VF 6 gộp với VF 7 (cùng có HUD) để giữ 4 thẻ.',
    'Xác nhận endpoint form thật; hiện popup chỉ kiểm tra dữ liệu ở preview, không gửi lead.',
  ],
};
