# 03 — Phiếu tự kiểm V2.3: Camera hành trình theo hãng xe (13 trang có ca)

| Mục | Giá trị |
|---|---|
| Phạm vi | 13 trang `/camera-hanh-trinh-<hãng>/` có ca lắp thật (28 hãng 0 ca chấm riêng, chưa đủ điều kiện) |
| Canonical | `https://auto365.vn/camera-hanh-trinh/<hãng>` |
| Kiểm duyệt kỹ thuật | Anh Nguyễn Quang Đạo — duyệt nội dung 09/12/2026 (lastReviewed 2026-12-09) |
| Test máy thật | PASS 09/12/2026 (người phụ trách xác nhận) + kiểm tự động 375px cả 41 trang: không tràn, không ảnh lỗi, FAQ schema khớp |
| Chuẩn | Auto365 V2.3; ngưỡng: Tổng ≥95 · SEO ≥28,50/30 · GEO ≥23,75/25 |
| Hồ sơ ca | [ho-so-ca-camera-hang-xe.csv](ho-so-ca-camera-hang-xe.csv) — mỗi ca: mã ca, URL bài, ngày, nơi thi công, số ảnh, cấp bằng chứng, người/ngày xác nhận, SHA-256 trang |
| Lưu ý | Điểm tự chấm của team, chờ reviewer xác nhận. GEO tính đủ khi anh Đạo ký cột "Ngày xác nhận" trong hồ sơ ca |

## Tự chấm 09/12/2026

| Hãng | Preview | Số ca | Nội dung /30 | SEO /30 | GEO /25 | UX /15 | Tổng | Kết luận | SHA-256 |
|---|---|---:|---:|---:|---:|---:|---:|---|---|
| Toyota | [link](https://preview-365group.pages.dev/camera-hanh-trinh-toyota/) | 10 | 28.5 | 28.5 | 24.5 | 15 | **96,50** | QUA 3 ngưỡng | `4a367993fef9…` |
| Ford | [link](https://preview-365group.pages.dev/camera-hanh-trinh-ford/) | 9 | 28.5 | 28.5 | 24.25 | 15 | **96,25** | QUA 3 ngưỡng | `8d85a0924bbf…` |
| Honda | [link](https://preview-365group.pages.dev/camera-hanh-trinh-honda/) | 5 | 28 | 28.5 | 23.75 | 15 | **95,25** | QUA 3 ngưỡng | `8e10cdde725c…` |
| Mitsubishi | [link](https://preview-365group.pages.dev/camera-hanh-trinh-mitsubishi/) | 5 | 28 | 28.5 | 24.5 | 15 | **96,00** | QUA 3 ngưỡng | `eebca8b98b38…` |
| Kia | [link](https://preview-365group.pages.dev/camera-hanh-trinh-kia/) | 4 | 28 | 28.5 | 24.5 | 15 | **96,00** | QUA 3 ngưỡng | `16a998a354ca…` |
| Hyundai | [link](https://preview-365group.pages.dev/camera-hanh-trinh-hyundai/) | 3 | 27.5 | 28.5 | 24 | 15 | **95,00** | QUA 3 ngưỡng | `0509589f4222…` |
| Mazda | [link](https://preview-365group.pages.dev/camera-hanh-trinh-mazda/) | 3 | 27.5 | 28.5 | 23.5 | 15 | **94,50** | CHƯA | `7fd24e858d39…` |
| Subaru | [link](https://preview-365group.pages.dev/camera-hanh-trinh-subaru/) | 2 | 27 | 28.5 | 23 | 15 | **93,50** | CHƯA | `e6a25605de74…` |
| Audi | [link](https://preview-365group.pages.dev/camera-hanh-trinh-audi/) | 1 | 26 | 28 | 21.5 | 15 | **90,50** | CHƯA | `20609faa0306…` |
| Jeep | [link](https://preview-365group.pages.dev/camera-hanh-trinh-jeep/) | 1 | 26 | 28 | 22 | 15 | **91,00** | CHƯA | `319ae7956feb…` |
| Mercedes-Benz | [link](https://preview-365group.pages.dev/camera-hanh-trinh-mercedes/) | 1 | 26 | 28 | 21.5 | 15 | **90,50** | CHƯA | `ab28d9390818…` |
| Peugeot | [link](https://preview-365group.pages.dev/camera-hanh-trinh-peugeot/) | 1 | 26 | 28 | 21.5 | 15 | **90,50** | CHƯA | `bacbdfa5cafe…` |
| Suzuki | [link](https://preview-365group.pages.dev/camera-hanh-trinh-suzuki/) | 1 | 26 | 28 | 21.75 | 15 | **90,75** | CHƯA | `00c8dd19c17f…` |

## Căn cứ chấm

| Tiêu chí | Căn cứ trên trang |
|---|---|
| C — Nội dung | Đoạn đầu trả lời thẳng (giá thiết bị từ 1.690.000đ, 1–3 kênh, nơi lắp); khối "Lưu ý riêng khi lắp camera trên xe <hãng>" (3 thẻ); 2 FAQ riêng hãng; nhóm xe theo thân xe từ hub phim; câu chữ trung tính, không claim |
| S — SEO | 1 H1, title/meta riêng hãng, canonical về production, JSON-LD WebPage (description, speakable, reviewedBy, lastReviewed) + Breadcrumb + Service/OfferCatalog (chỉ mẫu có giá niêm yết) + FAQPage khớp FAQ hiển thị |
| G — GEO/Tin cậy | Ca thật link về bài gốc auto365.vn, ghi nơi thi công + ngày; giá thiết bị theo trang sản phẩm; 5 ảnh phần kiểm tra lấy từ thân bài ca đúng hãng (alt mô tả đúng xe); người kiểm duyệt có trang tác giả |
| U — UX | Chọn xe đồng bộ form + popup + bộ lọc ca + nhóm xe; mobile vuốt ngang; form POST /api/leads chỉ báo thành công khi success=true |

## Trừ điểm còn lại

| Mã | Nội dung | Ảnh hưởng |
|---|---|---|
| G-V1 | Video: Toyota (Innova Cross), Kia (Carnival, Carens), Mitsubishi (Xpander), Hyundai (Kona), Jeep (Wrangler) có clip lắp đúng hãng (lấy từ sitemap-video auto365.vn); các trang khác là clip minh họa, đã gắn nhãn "Minh họa trên xe khác" | GEO −0,25 đến −0,5 |
| G-R1 | Bài camera liên quan đúng hãng (ca camera 360/3 mắt, bài hướng dẫn theo dòng xe) hiển thị ở mục "Bài viết khác về camera": Ford, Hyundai, Kia, Mitsubishi, Toyota, Mazda, Suzuki (+ BYD, MG, Nissan hãng 0 ca) | GEO +0,25 |
| G-A1 | Ảnh bàn giao ở mục "Lắp camera hành trình tại Auto365 gồm những gì?" vẫn là ảnh chung | GEO −0,25 |
| G-C1 | Hãng 1–3 ca: bằng chứng mỏng; Jeep còn 2 ảnh chung ở phần kiểm tra (bài gốc ít ảnh) | GEO −0,5 đến −2 |
| G-H1 | Cột "Ngày xác nhận" trong hồ sơ ca: CHỜ anh Đạo ký | Nếu chưa ký: GEO mỗi trang −0,5 |

## Việc còn mở

| Việc | Người | Trạng thái |
|---|---|---|
| Ký xác nhận 44 ca trong hồ sơ CSV (đúng xe, đúng camera, thi công tại Trụ Sở Chính) | Anh Nguyễn Quang Đạo | CHỜ |
| Video lắp camera quay đúng hãng (ưu tiên Ford, Toyota, Honda) | Media | CHỜ |
| Production: route `/camera-hanh-trinh/<hãng>`, test form endpoint production | IT | CHỜ |
