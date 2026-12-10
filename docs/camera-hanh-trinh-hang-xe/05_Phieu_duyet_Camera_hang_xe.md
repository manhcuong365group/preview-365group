# 05 — Phiếu duyệt: Camera hành trình theo hãng xe

| Trường | Giá trị |
|---|---|
| Trang | `auto365/camera-hanh-trinh-<hãng>/` — 41 trang, sinh từ [build-cam-brand.js](build-cam-brand.js) |
| Bản trình duyệt | Bản 10/12/2026 — SHA-256 từng trang ghi trong [hồ sơ ca](ho-so-ca-camera-hang-xe.csv) |
| Kết quả | **ĐÃ DUYỆT 10/12/2026** |
| Biên soạn | Team Content Auto365 |
| Rà soát kỹ thuật nội dung | Nguyễn Quang Đạo — Giám đốc điều hành Auto365.vn – Trụ sở chính (`lastReviewed` 2026-12-10) |
| Căn cứ ghi nhận | Chủ quản xác nhận 10/12/2026: anh Đạo đã duyệt bản vá và ký xác nhận 44 ca |
| Phiếu tự kiểm | [03_Phieu_tu_kiem_Camera_hang_xe_V2.3.md](03_Phieu_tu_kiem_Camera_hang_xe_V2.3.md) |

## Trang nộp reviewer

| Trang | Phiếu KD | Số ca | SHA-256 (16 ký tự đầu) |
|---|---|---|---|
| [Toyota](https://preview-365group.pages.dev/camera-hanh-trinh-toyota/) | KD-148 | 11 | 5b7eef795a76951c |
| [Ford](https://preview-365group.pages.dev/camera-hanh-trinh-ford/) | KD-149 | 9 | 8cb3379a4e660673 |
| [Mitsubishi](https://preview-365group.pages.dev/camera-hanh-trinh-mitsubishi/) | KD-150 | 5 | d92e293dc1d1d6fb |
| [Kia](https://preview-365group.pages.dev/camera-hanh-trinh-kia/) | KD-151 | 4 | fd371683aa5bb925 |
| [Honda](https://preview-365group.pages.dev/camera-hanh-trinh-honda/) | — | 5 | 5e16de2652ee1ecd |
| [Hyundai](https://preview-365group.pages.dev/camera-hanh-trinh-hyundai/) | — | 3 | fd885064bf69ea63 |
| [Mazda](https://preview-365group.pages.dev/camera-hanh-trinh-mazda/) | — | 3 | 9f66592bbe7c03a3 |

Tạm không nộp (chờ thêm ca): Subaru, Jeep, Suzuki, Audi, Mercedes-Benz, Peugeot.

## Phạm vi đã duyệt (09/12/2026)

| Mục | Kết quả |
|---|---|
| Khung trang theo trang camera VinFast; câu chữ riêng từng hãng, giọng trung tính, không từ quảng cáo | Duyệt |
| Dòng xe lấy từ hub phim cách nhiệt cùng hãng; bộ chọn dòng xe | Duyệt |
| Ca xe thực tế lấy từ bài đã đăng trên auto365.vn, ảnh thi công thật | Duyệt |
| Ca cùng mẫu camera trên xe hãng khác (hãng có 1–2 ca) | Duyệt |
| FAQ, khối "Vì sao chọn", bài liên quan, video | Duyệt |

## Bản vá 10/12/2026 theo KD-148..151 — anh Nguyễn Quang Đạo đã duyệt 10/12/2026

- Giá trên thẻ ca đúng cấu hình của ca: bộ trước – sau A810 Lite 3.190.000đ, A510 2.990.000đ, A210 2.100.000đ; T400 bộ trước/sau/cabin 3.890.000đ; ca chỉ camera trước ghi "camera trước".
- "từ 1.690.000đ" ghi rõ "70mai A210, camera trước" ở đoạn mở đầu, meta và FAQ.
- Ghi chú: giá thiết bị tham khảo, đã gồm VAT, không phải số tiền khách đã trả; công lắp, bộ kit, thẻ nhớ báo giá riêng.
- Schema: tách Offer giá camera trước và giá bộ, có `valueAddedTaxIncluded`.
- Kia: dòng xe "Carnival/Sedona"; thẻ 2018/2021 giữ tên Sedona; trang bị hỗ trợ lái khác nhau theo đời.
- Ford: vị trí camera sau Ranger tùy tầm nhìn qua kính cabin, nắp thùng và mẫu camera.

## Xác nhận ca

44 ca trong [ho-so-ca-camera-hang-xe.csv](ho-so-ca-camera-hang-xe.csv): anh Nguyễn Quang Đạo ký xác nhận ngày 10/12/2026 (đúng xe, đúng camera, thi công tại Trụ Sở Chính theo bài).

## Nghiệm thu

- Test máy thật PASS 09/12/2026; test lại PASS 10/12/2026 sau bản vá (gồm 17 trang sửa bộ chọn dòng xe).
- Kiểm tự động 375 px: không tràn ngang, không ảnh lỗi, FAQ schema khớp nội dung.
- Bản preview giữ `noindex`.

## Ngoài phạm vi trang

- Video lắp camera quay đúng hãng: chờ Media.
- Route production `/camera-hanh-trinh/<hãng>`, test form endpoint production: chờ IT.
