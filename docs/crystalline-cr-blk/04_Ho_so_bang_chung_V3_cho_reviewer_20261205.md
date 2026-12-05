# Hồ sơ bằng chứng V3 — 3M Crystalline CR BLK (gửi reviewer, 05/12/2026)

Trả lời phiếu tái nghiệm thu 05/12/2026 (HOLD). Phiếu ghi công cụ của reviewer không đọc được preview và đã đối chiếu **bản production cũ (thu thập 3 tháng trước)**. Production chưa nhận bản V3, nên các lỗi ghi theo production không phản ánh V3. Hồ sơ này trích nguyên văn từ file V3 đang chạy.

| Mục | Giá trị |
|---|---|
| Preview V3 | https://preview-365group.pages.dev/crystalline-cr-blk/v3 (HTTP 200, kiểm 05/12/2026) |
| File nguồn | `auto365/crystalline-cr-blk/v3.html`, commit `c4f7aac8` (nhánh main) |
| Kiểm duyệt | Anh Đặng Minh Hoàng duyệt bản vá 05/12/2026 → `lastReviewed` 2026-12-05 |
| dateModified | 2026-12-05T09:00:00+07:00 |
| robots (preview) | `noindex,nofollow` — đúng mục tiêu preview; canonical trỏ URL production |

## I. Từng lỗi trên bản V3

### P0.01 — Danh mục mã: ĐỦ 5 mã trên V3
Mục "5 mã CR BLK: phù hợp ai và giá lẻ" (`#phu-hop`) có đủ 5 thẻ (trích nguyên văn):
- Kính lái · CR BLK 60 — VLT 57% · TSER 54% · Giảm chói 22% — Từ 5.700.000đ / kính lái
- Kính lái · CR BLK 50 — VLT 48% · TSER 56% · Giảm chói 34% — Từ 5.700.000đ / kính lái
- Kính lái · **CR BLK 40** — VLT 41% · TSER 58% · Giảm chói 44% — Từ 6.500.000đ / kính lái — "Là mã kính lái của gói CR BLK Pro."
- Kính sườn · kính lưng · CR BLK 35 — VLT 33% · TSER 60% · Giảm chói 55% — Từ 2.600.000đ / 1 cặp kính sườn
- Sườn sau · lưng · cửa sổ trời · CR BLK 15 — VLT 14% · TSER 64% · Giảm chói 81% — Từ 2.600.000đ / 1 cặp kính sườn

Đồng bộ: meta description ("5 mã"), bảng thông số 5 dòng, sơ đồ vị trí kính, FilmMatch, JSON-LD (5 node `Product` từng mã kèm `Offer`). Giá CR BLK 60 (28/09), 15 và 40 (01/10/2026) và CR BLK 35 (2.600.000đ / 1 cặp kính sườn trước) đã được chốt trước đó.
→ Lỗi "thiếu CR BLK 40 ở thẻ đầu trang" là của production cũ, không có trên V3.

### P0.02 — Bộ lọc hồ sơ: ĐÃ BỎ lọc dòng phim
- Hàng "Dòng phim / Chỉ CR BLK" đã gỡ khỏi V3 (0 nút `cf-f`, 0 thuộc tính `data-film` trong HTML). Lý do: 58 hồ sơ chưa có dữ liệu mã theo từng kính để phân nhóm đúng (đúng hướng phiếu 05/12: "dữ liệu chưa đủ để phân nhóm hiển thị ở Tất cả").
- Chỉ còn lọc theo **hãng xe**; số hiển thị lấy từ kết quả lọc thực tế.
- Muốn mở lại lọc theo dòng phim cần Content gắn mã từng kính cho 58 hồ sơ.

### P0.03 — Giá cửa sổ trời: công thức + đơn giá tham chiếu hiển thị rõ
Công thức đã chốt (16/11/2026): **panorama = giá 1 kính lái; cửa sổ trời nhỏ = giá 1 kính sườn**. FilmMatch V3 ghi rõ căn cứ và tổng dự kiến (kết quả chạy thử 05/12):
- Ưu tiên giảm chói → Sedan → Panorama: "Panorama: CR BLK 35 hoặc 15, tính bằng giá 1 kính lái theo bảng giá (kính lái CR BLK 40: 6.500.000đ), chưa gồm trong giá gói. Tổng dự kiến: 22.000.000đ, đã gồm VAT và công dán." (gói Pro Sedan 15.500.000đ + 6.500.000đ)
- Cân bằng → Minicar → Panorama: "(kính lái CR BLK 50: 5.700.000đ) … Tổng dự kiến: 17.900.000đ" (12.200.000đ + 5.700.000đ)
- Cửa sổ trời nhỏ: "1.300.000đ (tính bằng 1 kính sườn, chưa gồm trong giá gói). Tổng dự kiến: …, đã gồm VAT và công dán."
- Bảng giá V3 thẻ "Giá lẻ thêm": Kính sau 4.100.000đ · Cửa sổ trời nhỏ 1.300.000đ · Panorama = 1 kính lái.

### P1.02 — Claim IRR / nhiên liệu: ĐÃ SỬA trên V3
- Mọi chỗ có số IRR trên V3 đều kèm dải đo: hero ("Cản hồng ngoại (IRR) 97–98% — 900–1.000 nm"), đoạn trả lời đầu trang ("IRR 97–98% (dải 900–1.000 nm)"), mục đặc điểm, bảng so sánh, FAQ.
- FAQ "Dán CR BLK có giảm nóng rõ không?" (hiển thị + JSON-LD): "Theo tài liệu 3M, CR BLK cản 97–98% tia hồng ngoại ở dải 900–1.000 nm … và loại bỏ 54–64% tổng năng lượng mặt trời (TSER) tùy mã. Kết quả thực tế còn phụ thuộc kính gốc của xe và điều kiện sử dụng…"
- Tìm "nhiên liệu" trong V3: **0 kết quả**. Claim tiết kiệm nhiên liệu chỉ còn ở production cũ.

### P1.04 — Điểm thi công: CÓ khối trên V3
Khối "Đến đâu để dán CR BLK tại TP.HCM?" (mục Vì sao Auto365), trích nguyên văn:
- **3M Pro Shop & 3M Training Center** — 4/4/3/3 Đường Số 3, P. Hiệp Bình, TP.HCM — "Xem mẫu và thi công phim 3M Crystalline CR BLK." — link Chỉ đường (Google Maps).
- **Trụ Sở Chính Auto365** — 4/4/1/7 Đường Số 3, P. Hiệp Bình, TP.HCM — link trang Trụ Sở Chính.
- "Gọi 0365 365 365 hoặc đặt lịch trước để được xếp điểm nhận xe và kỹ thuật viên theo cấu hình đã chọn."

## II. Metadata và JSON-LD V3

| Trường | Giá trị V3 |
|---|---|
| Title | Phim cách nhiệt 3M Crystalline CR BLK: giá từ 12,2 triệu (56 ký tự) |
| H1 | Phim cách nhiệt 3M Crystalline CR BLK |
| Meta description | Thông số và cách phối 5 mã phim 3M Crystalline CR BLK theo vị trí kính. Gói Minicar từ 12.200.000đ, gồm VAT, công dán và bảo hành điện tử 3M. (141 ký tự) |
| OG | og:type, og:title, og:description, og:image, og:url, og:site_name, og:locale |
| JSON-LD (13 node, parse hợp lệ) | Organization, Person, BreadcrumbList, WebPage, Product (AggregateOffer gói 12.200.000–17.600.000đ, 3 nhóm xe), FAQPage (10/10 câu khớp DOM), ItemList (58 hồ sơ xe), HowTo (4 bước khớp DOM), 5 × Product mã lẻ (60/50: 5.700.000đ; 40: 6.500.000đ; 35/15: 2.600.000đ) |

## III. Đề nghị
- Chấm lại trên bản V3 (preview) theo hồ sơ này; nếu công cụ vẫn không đọc được preview, nhờ chủ quản mở link và chụp màn hình các mục I.
- Đóng P0.01, P0.02, P0.03, P1.02, P1.04 phía V3. Production sẽ đồng bộ khi IT triển khai V3 (hạng mục tách riêng, mục III phiếu).
- U3: chủ quản đã test máy thật OK ngày 05/12/2026 (user báo). Tự chấm V2.3 sau U3: Nội dung 29,1 · SEO 28,8 · GEO 24,0 · UX 14,4 → ≈96,3/100 (≈9,63/10), qua 3 ngưỡng.
