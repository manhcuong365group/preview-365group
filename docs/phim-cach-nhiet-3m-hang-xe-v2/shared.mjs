// Phần DÙNG CHUNG cho mọi trang hãng theo khung V2 (không sửa khi nhân bản hãng mới).
// Giá/gói giữ nguyên như bản V2 owner duyệt ngày 29/12/2026 (bảng giá 3M áp dụng từ 06/2026).
export const SITE = 'https://3m.365group.com.vn';
export const HOTLINE = { tel: '19009365', label: '1900 9365' };
export const LOGO = `${SITE}/assets/images/logo-3m-365group-480.webp`;
export const LOGO_DARK = `${SITE}/assets/images/logo-3m-365group-dark.png`;
export const PRICE_URL = `${SITE}/bang-gia-3m.html`;
export const SPEC_URL = `${SITE}/thong-so-ky-thuat-3m.html`;
export const DEALER_URL = `${SITE}/dai-ly-phim-cach-nhiet-3m-vn.html`;
export const WARRANTY_URL = `${SITE}/bao-hanh-3m.html`;
export const DOCS = [
  `${SITE}/assets/docs/3m-crystalline-cr-blk-tds-rev-e-05-2024.pdf`,
  `${SITE}/assets/docs/3m-ceramic-ir-tds-rev-b-07-2021.pdf`,
  `${SITE}/assets/docs/3m-ceramic-nr-catalog-viet-nam-03-2026.pdf`,
];

// Thông số 12 mã (đã đối chiếu thong-so-ky-thuat-3m.html) – dùng để ghi VLT/TSER cạnh mã gợi ý.
export const CODE = {
  'CR BLK 60': [57, 54], 'CR BLK 50': [48, 56], 'CR BLK 40': [41, 58], 'CR BLK 35': [33, 60], 'CR BLK 15': [14, 64],
  IR50: [50, 54], IR25: [25, 61], IR15: [16, 63],
  NR35: [43, 51], NR25: [29, 59], NR15: [14, 65], NR5: [7, 69],
};

// Ba nhóm giá (khớp trang bảng giá 3M). Xe nào thuộc nhóm nào nằm ở dữ liệu hãng.
export const GROUP_NAMES = ['Minicar', 'Sedan', 'SUV/MPV'];

// 6 gói: [tên, link trang dòng phim (hoặc ''), mã kính lái, mã sườn/lưng, giá Minicar, Sedan, SUV/MPV]
export const PACKAGES = [
  ['Ceramic NR', `${SITE}/phim-cach-nhiet-3m-ceramic-nr.html`, 'NR35', 'NR25, NR15, NR5', '5.900.000đ', '7.900.000đ', '9.500.000đ'],
  ['Ceramic IR', `${SITE}/3m-ceramic-ir.html`, 'IR50', 'IR25, IR15', '7.200.000đ', '9.000.000đ', '10.500.000đ'],
  ['Crystalline Hybrid', '', 'CR BLK 60 hoặc 50', 'NR25, NR15, NR5', '9.000.000đ', '10.800.000đ', '12.500.000đ'],
  ['Crystalline Hybrid PRO', '', 'CR BLK 40', 'NR25, NR15, NR5', '9.800.000đ', '11.600.000đ', '13.300.000đ'],
  ['Crystalline CR BLK', `${SITE}/3m-crystalline-cr-blk.html`, 'CR BLK 60 hoặc 50', 'CR BLK 35, 15', '12.200.000đ', '14.800.000đ', '17.600.000đ'],
  ['Crystalline CR BLK PRO', '', 'CR BLK 40', 'CR BLK 35, 15', '12.900.000đ', '15.500.000đ', '18.300.000đ'],
];

// Công cụ chọn phim: [nhu cầu, gói, giá theo nhóm, lý do, [lái, sườn trước, sườn sau/lưng, kính nóc] = [mã, VLT, TSER]]
export const NEEDS = [
  ['Giảm nóng cabin', 'Crystalline Hybrid PRO', ['9.800.000đ', '11.600.000đ', '13.300.000đ'], 'CR BLK 40 loại bỏ 58% năng lượng mặt trời ở kính lái. Kính sườn và kính lưng dùng Ceramic NR, mức TSER từ 59%.', [['CR BLK 40', 41, 58], ['NR25', 29, 59], ['NR15', 14, 65], ['NR15', 14, 65]]],
  ['Nhìn đường rõ', 'Crystalline CR BLK', ['12.200.000đ', '14.800.000đ', '17.600.000đ'], 'CR BLK 60 giữ kính lái sáng với VLT 57%. Kính sườn và kính lưng dùng CR BLK 35 để nhìn gương và phía sau dễ hơn.', [['CR BLK 60', 57, 54], ['CR BLK 35', 33, 60], ['CR BLK 35', 33, 60], ['CR BLK 15', 14, 64]]],
  ['Tăng riêng tư', 'Crystalline Hybrid', ['9.000.000đ', '10.800.000đ', '12.500.000đ'], 'NR5 cho sườn sau và kính lưng giúp hàng ghế sau kín đáo hơn. Kính lái vẫn dùng CR BLK 50 với VLT 48%.', [['CR BLK 50', 48, 56], ['NR25', 29, 59], ['NR5', 7, 69], ['NR5', 7, 69]]],
  ['Cân đối ngân sách', 'Ceramic NR', ['5.900.000đ', '7.900.000đ', '9.500.000đ'], 'Giá thấp hơn 5 gói còn lại, dùng Ceramic NR cho mọi vị trí. Kính lái NR35 có TSER 51%.', [['NR35', 43, 51], ['NR25', 29, 59], ['NR15', 14, 65], ['NR15', 14, 65]]],
  ['Hay dùng ePass, GPS', 'Ceramic IR', ['7.200.000đ', '9.000.000đ', '10.500.000đ'], 'Ceramic IR có cấu trúc không kim loại theo tài liệu 3M. Thẻ thu phí vẫn nên được thử trên xe trước khi bàn giao.', [['IR50', 50, 54], ['IR25', 25, 61], ['IR15', 16, 63], ['IR15', 16, 63]]],
];

export const PROVINCES = [['ho-chi-minh', 'TP. Hồ Chí Minh'], ['ha-noi', 'Hà Nội'], ['an-giang', 'An Giang'], ['bac-ninh', 'Bắc Ninh'], ['can-tho', 'Cần Thơ'], ['cao-bang', 'Cao Bằng'], ['da-nang', 'Đà Nẵng'], ['dak-lak', 'Đắk Lắk'], ['dien-bien', 'Điện Biên'], ['dong-nai', 'Đồng Nai'], ['dong-thap', 'Đồng Tháp'], ['gia-lai', 'Gia Lai'], ['ha-tinh', 'Hà Tĩnh'], ['hai-phong', 'Hải Phòng'], ['hue', 'Huế'], ['hung-yen', 'Hưng Yên'], ['khanh-hoa', 'Khánh Hòa'], ['lam-dong', 'Lâm Đồng'], ['lang-son', 'Lạng Sơn'], ['lao-cai', 'Lào Cai'], ['nghe-an', 'Nghệ An'], ['ninh-binh', 'Ninh Bình'], ['phu-tho', 'Phú Thọ'], ['quang-ngai', 'Quảng Ngãi'], ['quang-ninh', 'Quảng Ninh'], ['quang-tri', 'Quảng Trị'], ['tay-ninh', 'Tây Ninh'], ['thai-nguyen', 'Thái Nguyên'], ['thanh-hoa', 'Thanh Hóa'], ['tuyen-quang', 'Tuyên Quang'], ['vinh-long', 'Vĩnh Long']];

// Tỉnh/thành đúng giá trị form #lead-form trên 3m.365group.com.vn (trường province)
export const LEAD_PROVINCES = ["Thành phố Hồ Chí Minh", "Thành phố Hà Nội", "Tỉnh An Giang", "Tỉnh Bắc Ninh", "Tỉnh Cà Mau", "Thành phố Cần Thơ", "Tỉnh Cao Bằng", "Thành phố Đà Nẵng", "Tỉnh Đắk Lắk", "Tỉnh Điện Biên", "Tỉnh Đồng Nai", "Tỉnh Đồng Tháp", "Tỉnh Gia Lai", "Tỉnh Hà Tĩnh", "Thành phố Hải Phòng", "Thành phố Huế", "Tỉnh Hưng Yên", "Tỉnh Khánh Hòa", "Tỉnh Lai Châu", "Tỉnh Lâm Đồng", "Tỉnh Lạng Sơn", "Tỉnh Lào Cai", "Tỉnh Nghệ An", "Tỉnh Ninh Bình", "Tỉnh Phú Thọ", "Tỉnh Quảng Ngãi", "Tỉnh Quảng Ninh", "Tỉnh Quảng Trị", "Tỉnh Sơn La", "Tỉnh Tây Ninh", "Tỉnh Thái Nguyên", "Tỉnh Thanh Hóa", "Tỉnh Tuyên Quang", "Tỉnh Vĩnh Long"];
