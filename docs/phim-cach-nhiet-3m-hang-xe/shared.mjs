// Phần DÙNG CHUNG cho mọi trang hãng (không sửa khi nhân bản hãng mới).
// Số liệu 12 mã đã đối chiếu https://3m.365group.com.vn/thong-so-ky-thuat-3m.html (26/12/2026).

export const SITE = 'https://3m.365group.com.vn';
export const HOTLINE = { tel: '19009365', label: '1900 9365' };
export const ZALO = 'https://zalo.me/19009365';
export const LOGO = `${SITE}/assets/images/logo-3m-365group-480.webp`;
export const LOGO_DARK = `${SITE}/assets/images/logo-3m-365group-dark.png`;

const TDS_CR = { label: 'TDS Crystalline', href: `${SITE}/assets/docs/3m-crystalline-cr-blk-tds-rev-e-05-2024.pdf` };
const TDS_IR = { label: 'TDS Ceramic IR', href: `${SITE}/assets/docs/3m-ceramic-ir-tds-rev-b-07-2021.pdf` };
const CAT_NR = { label: 'Catalog Ceramic NR', href: `${SITE}/assets/docs/3m-ceramic-nr-catalog-viet-nam-03-2026.pdf` };

export const LINES = [
  { id: 'cr', name: 'Crystalline CR BLK', short: 'CR BLK' },
  { id: 'ir', name: 'Ceramic IR', short: 'Ceramic IR' },
  { id: 'nr', name: 'Ceramic NR', short: 'Ceramic NR' },
];

// pos: wind = kính lái, side = sườn/lưng, roof = trần kính
export const CODES = [
  { code: 'CR BLK 60', line: 'cr', pos: ['wind'], posLabel: 'Kính lái', vlt: 57, tser: 54, irr: '97%', uvr: '99,9%', src: TDS_CR },
  { code: 'CR BLK 50', line: 'cr', pos: ['wind'], posLabel: 'Kính lái', vlt: 48, tser: 56, irr: '98%', uvr: '99,9%', src: TDS_CR },
  { code: 'CR BLK 40', line: 'cr', pos: ['wind'], posLabel: 'Kính lái', vlt: 41, tser: 58, irr: '98%', uvr: '99,9%', src: TDS_CR },
  { code: 'CR BLK 35', line: 'cr', pos: ['side'], posLabel: 'Sườn · lưng', vlt: 33, tser: 60, irr: '98%', uvr: '99,9%', src: TDS_CR },
  { code: 'CR BLK 15', line: 'cr', pos: ['side', 'roof'], posLabel: 'Sườn · lưng · trần', vlt: 14, tser: 64, irr: '98%', uvr: '99,9%', src: TDS_CR },
  { code: 'IR50', line: 'ir', pos: ['wind'], posLabel: 'Kính lái', vlt: 50, tser: 54, irr: '83%', uvr: '99,8%', src: TDS_IR },
  { code: 'IR25', line: 'ir', pos: ['side'], posLabel: 'Sườn · lưng', vlt: 25, tser: 61, irr: '90%', uvr: '99,9%', src: TDS_IR },
  { code: 'IR15', line: 'ir', pos: ['side', 'roof'], posLabel: 'Sườn · lưng · trần', vlt: 16, tser: 63, irr: '90%', uvr: '99,9%', src: TDS_IR },
  { code: 'NR35', line: 'nr', pos: ['wind'], posLabel: 'Kính lái', vlt: 43, tser: 51, irr: '79%', uvr: '99%', src: CAT_NR },
  { code: 'NR25', line: 'nr', pos: ['side', 'roof'], posLabel: 'Sườn · lưng · trần', vlt: 29, tser: 59, irr: '86%', uvr: '99%', src: CAT_NR },
  { code: 'NR15', line: 'nr', pos: ['side', 'roof'], posLabel: 'Sườn · lưng · trần', vlt: 14, tser: 65, irr: '86%', uvr: '99%', src: CAT_NR },
  { code: 'NR5', line: 'nr', pos: ['side', 'roof'], posLabel: 'Sườn sau · lưng · trần', vlt: 7, tser: 69, irr: '91%', uvr: '99%', src: CAT_NR },
];

export const TABLE_NOTE = 'VLT, TSER, UVR là số tham chiếu trên kính ô tô xanh 6 mm có VLT nền 73% (Auto75); IRR đo trên phim còn lớp lót, chưa dán kính, dải 900–1.000 nm. Chỉ so các mã trong cùng điều kiện đo này.';

// Bốn nhóm vị trí trên sơ đồ. Nội dung câu gợi ý có thể ghi đè ở dữ liệu hãng (brand.positions).
export const POSITIONS = [
  { id: 'wind', name: 'Kính lái', title: 'Giữ tầm nhìn phía trước rõ ràng',
    tip: 'Nếu thường lái buổi tối, hãy thử trước các mã VLT cao như CR BLK 60 hoặc IR50; muốn cản nhiệt nhiều hơn thì so thêm CR BLK 40 (TSER 58%) trên kính thật.',
    codes: ['CR BLK 60', 'CR BLK 50', 'CR BLK 40', 'IR50', 'NR35'] },
  { id: 'front', name: 'Sườn trước', title: 'Nhìn gương rõ, bớt chói nắng ngang',
    tip: 'Ba mã này có VLT 25–33%. Hãy ngồi vào ghế lái, nhìn gương chiếu hậu qua mẫu phim rồi mới chốt mã.',
    codes: ['CR BLK 35', 'NR25', 'IR25'] },
  { id: 'rear', name: 'Sườn sau · kính lưng', title: 'Riêng tư hơn cho hàng ghế sau',
    tip: 'Các mã VLT 7–16% giúp người bên ngoài khó nhìn vào khoang sau. NR5 có VLT thấp nhất trong 12 mã (7%), nên thử tầm nhìn qua gương chiếu hậu trong xe trước khi chọn.',
    codes: ['CR BLK 15', 'IR15', 'NR15', 'NR5'] },
  { id: 'roof', name: 'Trần kính', title: 'Trần kính chọn riêng, không theo kính lưng',
    tip: 'Báo đại lý xe có trần kính hay cửa sổ trời, kích thước phần kính và bạn còn muốn nhìn thấy trời ở mức nào để chọn mã trần.',
    codes: ['NR25', 'NR15', 'NR5', 'IR15', 'CR BLK 15'] },
];

export const PRIORITIES = [
  { h: 'Thường lái buổi tối', html: 'Kính lái nên xem các mã sáng: <strong>CR BLK 60 · VLT 57%</strong>, <strong>IR50 · VLT 50%</strong> hoặc <strong>NR35 · VLT 43%</strong>, rồi thử mẫu trên kính thật.' },
  { h: 'Hàng ghế sau cần riêng tư', html: 'Xem <strong>NR15 · VLT 14%</strong>, <strong>CR BLK 15 · VLT 14%</strong> hoặc <strong>IR15 · VLT 16%</strong> cho sườn sau và kính lưng.' },
  { h: 'Hay dùng ePass, GPS', html: '3M mô tả Crystalline không chứa kim loại; Ceramic NR có lớp phủ kim loại. Dán mẫu rồi <strong>thử thiết bị trên xe</strong>.' },
  { h: 'Trần kính nhận nắng', html: 'So mức cản nhiệt: <strong>NR15 · TSER 65%</strong>, <strong>CR BLK 15 · TSER 64%</strong>, <strong>IR15 · TSER 63%</strong>; xác nhận loại kính trần với đại lý.' },
];

export const TECH = [
  { tag: 'Crystalline CR BLK', h: 'Không chứa kim loại', p: '3M mô tả Crystalline là phim quang học đa lớp không chứa kim loại. Sau khi dán, bạn vẫn nên thử GPS, điện thoại và ePass trên chính xe.' },
  { tag: 'CR BLK PRO', h: 'Ghi rõ mã trên phiếu', p: 'CR BLK PRO là tên cấu hình dùng khi tư vấn. Hãy đề nghị đại lý ghi mã cụ thể, vị trí dán và VLT của từng kính vào phiếu bàn giao.' },
  { tag: 'Ceramic IR', h: 'So theo từng mã', p: 'IR50, IR25 và IR15 có VLT và TSER khác nhau. Khi so mức mát, hãy xem TSER; IRR chỉ đo riêng phần tia hồng ngoại.' },
  { tag: 'Ceramic NR', h: 'Có lớp phủ kim loại', p: 'Theo 3M 365 Group, Ceramic NR có cấu trúc Nano Reflective và phủ kim loại. Xe dùng nhiều thiết bị thu sóng thì nên thử trước khi dán toàn bộ.' },
];

export const CHECKS = [
  { h: 'Kiểm mã phim', p: 'Mã trên cuộn phim và tem phải khớp mã đã chọn cho từng vị trí.' },
  { h: 'Kiểm vùng kính', p: 'Đánh dấu camera, HUD, cảm biến và vùng nhìn gương trước khi dán.' },
  { h: 'Kiểm bảo hành', p: 'Nhận phiếu bàn giao và thông tin kích hoạt bảo hành điện tử 3M.' },
];

// 8 đại lý, thứ tự cố định: Trụ sở chính, Tân Phú, rồi các vùng.
export const DEALERS = [
  { region: 'TP. Hồ Chí Minh · Thủ Đức', name: 'Auto365 Trụ sở chính', addr: 'Số 4/4/1/7 Đường số 3, Phường Hiệp Bình, TP. Hồ Chí Minh', tel: '0365365365', telLabel: '0365 365 365', href: `${SITE}/he-thong-dai-ly/auto365-thu-duc` },
  { region: 'TP. Hồ Chí Minh · Tân Phú', name: 'Auto365 Tân Phú', addr: '20/54A Đường Bờ Bao 1 (Tân Thắng), Phường Tân Sơn Nhì, TP. Hồ Chí Minh', tel: '0564365365', telLabel: '0564 365 365', href: `${SITE}/he-thong-dai-ly/auto365-tan-phu` },
  { region: 'Miền Bắc · Hà Nội', name: 'Auto365 Hà Nội', addr: '934 Quang Trung, Phường Yên Nghĩa, Thành phố Hà Nội', tel: '02422365365', telLabel: '02422 365 365', href: `${SITE}/he-thong-dai-ly/auto365-ha-noi` },
  { region: 'Miền Trung · Đà Nẵng', name: 'Auto365 Đà Nẵng', addr: '29 Đường 2/9, Phường Hòa Cường, Thành phố Đà Nẵng', tel: '0773365365', telLabel: '0773 365 365', href: `${SITE}/he-thong-dai-ly/auto365-da-nang` },
  { region: 'Nam Trung Bộ · Khánh Hòa', name: 'Auto365 Nha Trang · CN01', addr: '847 Đường 2/4, Phường Bắc Nha Trang, Tỉnh Khánh Hòa', tel: '0792365365', telLabel: '0792 365 365', href: `${SITE}/he-thong-dai-ly/auto365-nha-trang-chi-nhanh-01` },
  { region: 'Tây Nam Bộ · Cần Thơ', name: 'Auto365 Cần Thơ', addr: 'Số 39 đường 3/2, Phường Tân An, Thành phố Cần Thơ', tel: '0387797999', telLabel: '0387 797 999', href: `${SITE}/he-thong-dai-ly/auto365-can-tho` },
  { region: 'Đông Nam Bộ · Đồng Nai', name: 'Hưng Thịnh Auto', addr: '631 - Tổ 3 - KP26, Phường Long Bình, Tỉnh Đồng Nai', tel: '0785314315', telLabel: '0785 314 315', href: `${SITE}/he-thong-dai-ly/hung-thinh-auto-dong-nai` },
  { region: 'Bắc Trung Bộ · Nghệ An', name: 'Hoàng Kim Phát', addr: 'Số 50, Đường Nguyễn Trãi, Phường Vinh Phú, Tỉnh Nghệ An', tel: '0393979222', telLabel: '0393 979 222', href: `${SITE}/he-thong-dai-ly/hoang-kim-phat` },
];

export const PROVINCES = ['Thành phố Hồ Chí Minh', 'Thành phố Hà Nội', 'Tỉnh An Giang', 'Tỉnh Bắc Ninh', 'Tỉnh Cà Mau', 'Thành phố Cần Thơ', 'Tỉnh Cao Bằng', 'Thành phố Đà Nẵng', 'Tỉnh Đắk Lắk', 'Tỉnh Điện Biên', 'Tỉnh Đồng Nai', 'Tỉnh Đồng Tháp', 'Tỉnh Gia Lai', 'Tỉnh Hà Tĩnh', 'Thành phố Hải Phòng', 'Thành phố Huế', 'Tỉnh Hưng Yên', 'Tỉnh Khánh Hòa', 'Tỉnh Lai Châu', 'Tỉnh Lâm Đồng', 'Tỉnh Lạng Sơn', 'Tỉnh Lào Cai', 'Tỉnh Nghệ An', 'Tỉnh Ninh Bình', 'Tỉnh Phú Thọ', 'Tỉnh Quảng Ngãi', 'Tỉnh Quảng Ninh', 'Tỉnh Quảng Trị', 'Tỉnh Sơn La', 'Tỉnh Tây Ninh', 'Tỉnh Thái Nguyên', 'Tỉnh Thanh Hóa', 'Tỉnh Tuyên Quang', 'Tỉnh Vĩnh Long'];
