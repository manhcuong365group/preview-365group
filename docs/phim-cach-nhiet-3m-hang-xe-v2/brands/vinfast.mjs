// Phần RIÊNG của hãng VinFast (khung V2). Khi làm hãng khác: sao file này, viết lại toàn bộ câu chữ, dữ kiện và nguồn.
// Nguồn dữ kiện xe (mở lại 29/12/2026):
//  - Hỏi đáp sản phẩm VinFast: https://vinfastauto.com/vn_vi/cau-hoi-thuong-gap/cau-hoi-xe-o-to/san-pham
//    (số chỗ/nhóm xe ở menu; VF 5 kính chắn gió chống UV; HUD VF 6 Plus, VF 7, VF 8, VF 9; VF 7 Plus tùy chọn trần kính;
//     VF 8 kính cách âm 2 lớp trước/1 lớp sau, cửa sổ trời toàn cảnh bản Plus; Limo Green ba hàng ghế; EC Van 2 chỗ, bản Nâng cao có cửa trượt, kính chỉnh điện)
//  - Trần kính VF 9: https://vinfastauto.com/vn_vi/vf-9-co-cua-so-troi-khong (VF 9 Plus, ánh sáng ~5%, hồng ngoại ~4,5%, UV 0)
const FAQ_VF = 'https://vinfastauto.com/vn_vi/cau-hoi-thuong-gap/cau-hoi-xe-o-to/san-pham';
const VF9_ROOF = 'https://vinfastauto.com/vn_vi/vf-9-co-cua-so-troi-khong';

export default {
  brand: 'VinFast',
  slug: 'phim-cach-nhiet-3m-vinfast', // canonical giữ nguyên
  outDir: 'phim-cach-nhiet-3m-vinfast-v2', // thư mục preview
  datePublished: '2026-12-29',
  dateModified: '2026-12-31',
  title: 'Phim cách nhiệt 3M cho xe VinFast: mã phim, giá và đại lý',
  meta: 'Phim cách nhiệt 3M cho 20 dòng xe VinFast: nhóm giá và giá trọn xe theo từng dòng, mã phim cho kính lái, kính sườn, trần kính, xe VinFast đã dán và đại lý 3M.',
  h1: 'Phim cách nhiệt 3M cho xe VinFast',
  lead: 'Từ VF 3 đến VF 9, xe VinFast khác nhau ở HUD, trần kính và số hàng ghế. Chọn dòng xe để xem nhóm giá, giá trọn xe và mã phim cho từng vị trí kính.',
  hero: { src: 'hinh/hero-dan-xe-vinfast.webp', w: 1600, h: 902, alt: 'Dàn xe điện VinFast VF 6, VF 7, VF 3, VF 8, VF 9, VF 5 và VF e34', mobile: { src: 'hinh/hero-dan-xe-vinfast-mobile.webp', w: 900, h: 600 } },

  defaultCar: 'VF 8', // xe hiện sẵn trong khối giá khi mở trang
  tabs: [['personal', 'Xe điện cá nhân'], ['service', 'Xe dịch vụ & thương mại'], ['legacy', 'Xe đời trước']],
  // g: nhóm giá 0 Minicar, 1 Sedan, 2 SUV/MPV (giữ như V2; chỗ nghi sai ghi ở review)
  cars: [
    ['personal', 'VF 2', 0, 'Minicar', 'xe/vf2.webp', 360, 240, '', 'VinFast xếp VF 2 vào nhóm xe đô thị cỡ nhỏ 4 chỗ. Nên áp mẫu CR BLK 60 và IR50 lên kính lái ngoài trời để so độ sáng trước khi chốt.'],
    ['personal', 'VF 3', 0, 'Minicar', 'xe/vf3.webp', 360, 240, '', 'VF 3 là xe 4 chỗ cỡ nhỏ, ghế lái ngồi sát kính sườn trước. Nên chọn mã sườn trước còn nhìn rõ gương như NR25, IR25 hoặc CR BLK 35.'],
    ['personal', 'VF 5', 2, 'SUV/MPV', 'xe/vf5.webp', 360, 240, 'VF 5|VF 5 Mới', 'VinFast cho biết kính chắn gió VF 5 có khả năng chống tia UV, nên khi chọn phim hãy so thêm độ sáng (VLT) và mức cản nhiệt (TSER).'],
    ['personal', 'VF 6', 2, 'SUV/MPV', 'xe/vf6.webp', 360, 240, 'VF 6|VF 6 Mới', 'VF 6 Plus có HUD thay cụm đồng hồ sau vô lăng. Bật HUD và nhìn qua mẫu phim trước khi dán kính lái.'],
    ['personal', 'VF 7', 2, 'SUV/MPV', 'xe/vf7.webp', 360, 240, '', 'VF 7 có HUD, bản Plus có tùy chọn trần kính toàn cảnh. Thử HUD qua mẫu phim và chọn mã riêng cho trần kính.'],
    ['personal', 'VF 8', 2, 'SUV/MPV', 'xe/vf8.webp', 360, 240, 'VF 8|VF 8 Thế hệ mới', 'VF 8 dùng kính cách âm 2 lớp ở hàng trước, 1 lớp ở hàng sau; bản Plus có cửa sổ trời toàn cảnh.'],
    ['personal', 'VF 9', 2, 'SUV/MPV', 'xe/vf9.webp', 360, 240, '', 'VF 9 có 7 chỗ, ba hàng ghế. Trần kính VF 9 Plus chỉ truyền sáng khoảng 5%, có thể dành ngân sách cho kính lái, sườn và lưng trước.'],
    ['personal', 'VF MPV 7', 2, 'SUV/MPV', 'xe/vf-mpv7.webp', 360, 240, '', 'VF MPV 7 là xe 7 chỗ. Khi báo giá, đề nghị đại lý ghi mã cho cả kính sườn hàng ba để phần kính phía sau đồng đều.'],
    ['personal', 'VF Wild', 2, 'SUV/MPV', 'xe/vf-wild.webp', 360, 240, '', 'VinFast xếp VF Wild vào nhóm bán tải điện 5 chỗ. Số ô kính khác xe SUV, nên gửi ảnh xe để đại lý báo đúng phần cần dán.'],
    ['service', 'Minio Green', 0, 'Minicar', 'xe/minio-green.webp', 360, 240, '', 'Minio Green là xe dịch vụ mini 4 chỗ, chạy nhiều giờ trong ngày. Nên thử mẫu ngoài nắng và so TSER của NR35, IR50 và CR BLK 40.'],
    ['service', 'Herio Green', 1, 'Sedan', 'xe/herio-green.webp', 360, 240, '', 'Herio Green là xe dịch vụ 5 chỗ. Xem mẫu IR50 và CR BLK 60 trên kính lái ngoài trời, rồi chọn mã cho kính sườn.'],
    ['service', 'VF 5 Green', 2, 'SUV/MPV', 'xe/vf5-green.webp', 360, 240, '', 'Xe dịch vụ dùng thẻ thu phí thường xuyên có thể xem Ceramic IR hoặc Crystalline, hai dòng không kim loại theo tài liệu 3M.'],
    ['service', 'Nerio Green', 2, 'SUV/MPV', 'xe/nerio-green.webp', 360, 240, '', 'Nerio Green là xe dịch vụ 5 chỗ. Nếu thường chở khách, nên ngồi thử hàng ghế sau khi áp mẫu phim để chọn độ sáng phù hợp.'],
    ['service', 'Limo Green', 2, 'SUV/MPV', 'xe/limo-green.webp', 360, 240, '', 'Limo Green có 7 chỗ, ba hàng ghế. Đề nghị báo giá đủ cả kính sườn hàng ba và thử thẻ thu phí trước khi nhận xe.'],
    ['service', 'EC Van', 2, 'SUV/MPV', 'xe/ec-van.webp', 360, 240, '', 'EC Van là xe vận tải 2 chỗ; bản Nâng cao có cửa trượt và kính cửa chỉnh điện. Gửi ảnh xe để đại lý báo giá đúng số ô kính cần dán.'],
    ['legacy', 'VF e34', 2, 'SUV/MPV', 'xe/vf-e34.webp', 360, 240, '', 'VF e34 đã ngừng bán mới, nhiều xe còn phim cũ. Báo đại lý để tính thêm bước bóc phim và làm sạch kính.'],
    ['legacy', 'Fadil', 1, 'Sedan', 'xe/fadil.webp', 360, 240, '', 'Fadil là xe đời trước, đã dùng nhiều năm: kiểm tra phim cũ và vết keo trên kính trước khi chọn gói mới.'],
    ['legacy', 'Lux A2.0', 1, 'Sedan', 'xe/lux-a20.webp', 360, 240, '', 'Nếu cần bóc phim cũ, nhờ kỹ thuật viên kiểm tra đường sấy trên kính lưng trước khi bóc.'],
    ['legacy', 'Lux SA2.0', 2, 'SUV/MPV', 'xe/lux-sa20.webp', 360, 240, '', 'Báo đại lý tình trạng phim cũ và xe có cửa sổ trời hay không để báo giá đủ.'],
    ['legacy', 'President', 2, 'SUV/MPV', 'xe/president.webp', 360, 240, '', 'Mang xe đến để đo độ sáng kính gốc, sau đó chọn mã riêng cho hàng ghế sau.'],
  ],
  // Khối 1: mã nên xem trước (thay bảng 12 mã)
  picksTitle: 'Mã phim 3M nên xem trước cho xe VinFast',
  picks: [
    ['CR BLK 60', 'Kính lái', 'Giữ kính lái sáng cho VF 6 Plus, VF 7, VF 8 và VF 9, các bản có HUD. Bật HUD và nhìn qua mẫu phim trước khi dán.', { src: 'hinh/vf9-dan-kinh-lai.webp', alt: 'Kỹ thuật viên dán phim kính lái VinFast VF 9' }],
    ['IR50', 'Kính lái', 'Dòng Ceramic IR không kim loại theo tài liệu 3M, hợp với xe dịch vụ Green thường dùng thẻ thu phí ePass.', { src: 'hinh/vf5-dan-kinh-suon.webp', alt: 'Kỹ thuật viên dán phim kính sườn VinFast VF 5' }],
    ['NR25', 'Sườn trước', 'VF 2, VF 3 và Minio Green có ghế lái ngồi gần kính sườn; NR25 vẫn để nhìn gương rõ mà vẫn giảm nắng ngang.', { src: 'hinh/vf3-ben-hong.webp', alt: 'VinFast VF 3 nhìn từ bên hông sau khi dán phim 3M' }],
    ['NR15', 'Sườn sau, kính lưng, kính nóc', 'Dùng cho trần kính VF 7 Plus, cửa sổ trời VF 8 Plus và kính hàng sau của xe 7 chỗ như VF MPV 7, Limo Green.', { src: 'hinh/vf-e34-kinh-lung.webp', alt: 'Kính lưng VinFast VF e34 đã dán phim 3M' }],
  ],

  // Khối ca xe thật (chỉ ca có thật; nơi làm ghi đúng)
  casesMore: { href: 'https://3m.365group.com.vn/hinh-dan-phim-3m.html', label: 'Thư viện thi công' },
  cases: [
    ['https://auto365.vn/vinfast-vf3-dan-phim-3m-ceramic-hybrid', 'hinh/ca-vf3.webp', 'VinFast VF 3 đã dán phim 3M Ceramic NR', 'VF 3: Ceramic NR', 'Kính lái NR35, sườn trước NR25 để dễ nhìn gương, sườn sau NR5 và kính lưng NR15.'],
    ['https://auto365.vn/vinfast-vf-6-dan-phim-3m-crystalline-cr-blk-va-ceramic-ir', 'hinh/ca-vf6.webp', 'VinFast VF 6 đã dán phim 3M CR BLK 50 và Ceramic IR25', 'VF 6: CR BLK 50 và Ceramic IR25', 'Kính lái CR BLK 50, các kính sườn và kính lưng dùng IR25 để tăng riêng tư.'],
    ['https://auto365.vn/vinfast-vf7-dan-phim-cach-nhiet-3m-crystalline-cr-blk-pro', 'hinh/ca-vf7.webp', 'VinFast VF 7 đã dán phim 3M Crystalline CR BLK PRO', 'VF 7: Crystalline CR BLK PRO', 'Kính lái CR BLK 40, các kính sườn và kính lưng cùng dùng CR BLK 15.'],
    ['https://auto365.vn/dan-phim-cach-nhiet-3m-crystalline-hybrid-pro-vinfast-vf8', 'hinh/ca-vf8.webp', 'VinFast VF 8 đã dán phim 3M Crystalline Hybrid PRO', 'VF 8: Crystalline Hybrid PRO', 'Kính lái CR BLK 40, các kính sườn, kính lưng và cửa sổ trời dùng NR15.'],
  ],

  glassTitle: 'Kính xe VinFast cần lưu ý gì khi dán phim?',
  glass: [
    ['VF 5', 'Kính chắn gió chống tia UV', 'VinFast cho biết kính chắn gió VF 5 có khả năng chống tia UV. Khi chọn phim, phần cần so thêm là độ sáng và mức cản nhiệt.', { src: 'hinh/vf5-kinh-suon.webp', alt: 'Kính sườn VinFast VF 5 sau khi dán phim 3M' }],
    ['VF 6, VF 7', 'HUD, trần kính tùy chọn', 'VF 7 và VF 6 Plus có HUD, nên thử hình hiển thị qua mẫu phim. VF 7 Plus có thêm tùy chọn trần kính toàn cảnh.', { src: 'hinh/vf7-sau-dan-phim.webp', alt: 'VinFast VF 7 với kính lái và kính sườn đã dán phim 3M' }],
    ['VF 8', 'Kính trước 2 lớp', 'Hàng ghế trước dùng kính cách âm 2 lớp, hàng sau 1 lớp. Bản Plus có cửa sổ trời toàn cảnh, cần chọn mã riêng.', { src: 'hinh/vf8-kinh-suon-sau.webp', alt: 'Kính sườn sau VinFast VF 8 đã dán phim 3M' }],
    ['VF 9', 'Trần kính bản Plus', 'Trần kính VF 9 Plus truyền sáng khoảng 5%, không cho tia UV đi qua theo VinFast. Có thể ưu tiên kính lái, sườn và lưng trước.', { src: 'hinh/vf9-dan-tran-kinh.webp', alt: 'Kỹ thuật viên dán phim trần kính VinFast VF 9' }],
  ],

  dealerTitle: 'Tìm đại lý dán phim 3M cho xe VinFast',

  faq: [
    ['Mỗi dòng VinFast hợp với gói phim 3M nào?', 'Tùy dòng xe. Các bản có HUD như VF 6 Plus, VF 7, VF 8, VF 9 nên giữ kính lái sáng, chẳng hạn CR BLK 60 trong gói Crystalline CR BLK, và thử HUD qua mẫu phim. Xe dịch vụ Green thường dùng thẻ thu phí có thể xem Ceramic IR, dòng không kim loại. VF 2, VF 3 cần tiết kiệm chi phí thì gói Ceramic NR có giá thấp hơn 5 gói còn lại.'],
    ['Dán phim 3M trọn xe VinFast giá bao nhiêu?', 'VF 2, VF 3 và Minio Green tính theo nhóm Minicar, từ 5,9 đến 12,9 triệu đồng. VF 5 đến VF 9 và Limo Green tính theo nhóm SUV/MPV, từ 9,5 đến 18,3 triệu đồng. Giá đã gồm phim, công dán và VAT. Kính nóc tính riêng: trần kính toàn cảnh (tùy chọn trên VF 7 Plus, có trên VF 8 Plus và VF 9 Plus) bằng giá một kính lái, cửa sổ trời nhỏ bằng giá một kính sườn, cùng dòng phim. Giá từng gói theo nhóm xe có trong [bảng giá phim 3M](https://3m.365group.com.vn/bang-gia-3m.html).'],
    ['Xe VinFast có HUD hoặc trần kính thì cần lưu ý gì?', `Báo trước cho đại lý. Theo [hỏi đáp sản phẩm của VinFast](${FAQ_VF}), VF 7 và VF 6 Plus có HUD, nên bật HUD và nhìn qua mẫu phim trước khi dán. Trần kính cần chọn mã riêng và tính giá riêng. Riêng trần kính VF 9 Plus vốn chỉ truyền sáng khoảng 5% [theo VinFast](${VF9_ROOF}), nên cân nhắc nhu cầu dán thêm.`],
    ['Xe VinFast 7 chỗ như VF 9, VF MPV 7, Limo Green cần lưu ý gì?', 'Ba dòng này có ba hàng ghế nên có thêm kính sườn hàng ba. Khi báo giá, đề nghị đại lý ghi rõ mã cho từng vị trí, kể cả hàng ba, để phần kính phía sau có cùng độ sáng.'],
    ['Xe VinFast chạy dịch vụ hay qua trạm thu phí nên chọn phim nào?', 'Crystalline và Ceramic IR có cấu trúc không kim loại theo [thông số kỹ thuật 3M](https://3m.365group.com.vn/thong-so-ky-thuat-3m.html), còn Ceramic NR có lớp phủ kim loại. Với Herio Green, Nerio Green, Limo Green hay VF 5 Green dùng thẻ ePass hoặc VETC hằng ngày, nên thử thẻ thu phí, GPS và điện thoại ngay trên xe trước khi nhận bàn giao.'],
  ],


  // Khối Duyệt nội bộ: chỉ preview, build --cms bỏ đi.
  review: [
    'Kiểm duyệt nội dung: anh Hoàng. Trạng thái: CHƯA DUYỆT.',
    'Bản 31/12 theo góp ý owner: hero thu gọn; bỏ bảng giá đủ 6 gói và phần so sánh phim chung, thay bằng khối giá theo từng xe VinFast (nhóm giá, giá trọn xe, mã theo vị trí kính) kèm link sang Bảng giá 3M, Phim cách nhiệt 3M, Thông số kỹ thuật; bỏ dải số liệu chung dưới hero. Số giá, nhóm giá và mã giữ nguyên.',
    'Đã đối chiếu trang bảng giá live (bang-gia-3m.html) ngày 31/12: 18 mức giá trọn xe và mã từng gói khớp. Khác biệt cần chốt: trang live ghi nhóm "SUV", trang này ghi "SUV/MPV"; ghi chú Minicar trên trang live nêu VF 3 và Minio Green, không nêu VF 2 (trang này xếp VF 2 vào Minicar).',
    'Phân nhóm giá cần owner quyết (chưa tự đổi): Herio Green đang ở nhóm Sedan nhưng VinFast xếp là "xe dịch vụ" 5 chỗ, kích thước 3.967 × 1.723 × 1.579 mm gần VF 5 (đang ở SUV/MPV); Fadil là xe hatchback đời trước, đang tính nhóm Sedan; EC Van là xe vận tải 2 chỗ, đang tính nhóm SUV/MPV; VF Wild VinFast xếp là bán tải điện 5 chỗ, đang tính nhóm SUV/MPV.',
    'Khối giá theo xe: mỗi điều cần ưu tiên ứng với một gói và một bộ mã mặc định (ví dụ "Tăng riêng tư" dùng NR5 cho sườn sau và kính lưng, "Nhìn đường rõ" dùng CR BLK 35 cho sườn sau), cần xác nhận đây là cấu hình tư vấn mặc định.',
    'Mã gợi ý (CR BLK 60, IR50, NR25, NR15) và câu lý do từng mã là đề xuất biên tập theo trang bị xe VinFast, cần anh Hoàng xác nhận.',
    'Ảnh mới (8 ảnh) lấy từ NAS Auto365 "Hinh anh - Video thi cong/PHIM CACH NHIET/VINFAST": VF 9 (CR50 CR20, 11/2023), VF 5 (Ceramic IR, 10/2023), VF 3 (10/2024), VF 8 (Crystalline PRO), VF e34, và 1 khung hình trích từ video VF 7 dán CR BLK (09/2026). Đã cắt bỏ biển số và chữ chèn; cần xác nhận được dùng ảnh trên web 3M.',
    'Cần xác nhận quy định độ truyền sáng kính lái sau khi dán phim: các mã kính lái trên trang có VLT 41–57% (đo trên kính nền 73%).',
    'Ca xe: 4 ca đều làm tại Auto365 Trụ Sở Chính (bài trên auto365.vn), chưa có ca của đại lý khác.',
    'Cho IT – popup Nhận tư vấn: trên 3m.365group.com.vn popup gửi giống form #lead-form trang chủ: POST /lead/submit (cùng tên miền), JSON, header X-CSRF-TOKEN lấy từ thẻ meta csrf-token; trường full_name, phone, service=phim, product_interest=Phim cách nhiệt 3M, notes (xe · gói · giá đang xem), type=consultation, form=quick_3m, car_brand=VinFast, car_model, car_year, province (giá trị như ô Tỉnh/thành trang chủ), preferred_date, contact_via=call, website (bẫy spam, để trống). Chỉ báo thành công khi máy chủ trả success=true. Khi đưa trang lên web thật cần có thẻ meta csrf-token trong head (trang dựng trong layout Laravel), nếu không máy chủ sẽ từ chối (419). Chưa gửi thử lên web thật; trên preview popup không gửi và báo là bản xem thử.',
    'Đã bỏ theo owner (31/12): đoạn ghi chú dưới khối giá (giá gồm gì, kính nóc, VLT/TSER, link bảng giá/so sánh/số liệu 12 mã), dòng Nguồn cuối trang, câu "Nên đo độ sáng ở từng vị trí kính" ở ghi chú VF 8. Giá gồm gì và cách tính kính nóc chuyển vào câu FAQ về giá; link nguồn VinFast và thông số 3M gắn vào câu FAQ.',
  ],

};
