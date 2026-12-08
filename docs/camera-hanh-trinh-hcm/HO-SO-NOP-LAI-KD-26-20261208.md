# Hồ sơ nộp lại KD-26 | Camera hành trình TP.HCM (landing Ads)

| Mục | Nội dung |
|---|---|
| Phiếu gốc | KD-26 – Bổ sung hồ sơ V2.3, rà ngày 07/12/2026 (điểm đối chiếu sơ bộ 5/10) |
| URL preview | https://preview-365group.pages.dev/camera-hanh-trinh-hcm/ (bản đối chiếu cùng nội dung: https://manhcuong365group.github.io/preview-365group/camera-hanh-trinh-hcm/?v=27) |
| URL production dự kiến | https://auto365.vn/camera-hanh-trinh-tphcm (chưa đăng, canonical đã trỏ sẵn; URL không đổi) |
| Phiên bản / commit trang | Nội dung trang bản 08/12/2026 cuối cùng: xem `git log -- auto365/camera-hanh-trinh-hcm/index.html` (commit `18827519` là bản trước khi chốt duyệt/ghi chú của owner 08/12). Phiếu và PDF đi cùng commit đó. |
| Ngày nộp lại | 08/12/2026 (dateModified, dòng "Cập nhật" và lastReviewed trên trang = 08/12/2026) |
| Người duyệt | Anh Nguyễn Quang Đạo, ĐÃ DUYỆT bản 08/12/2026 (KD-26) theo xác nhận của owner, không chữ ký. Phiếu U3 V2.3 bản 08/12: `docs/camera-hanh-trinh-hcm/PHIEU_U3_LANDING_CAMERA_HCM_V23_20261208.md` và PDF `auto365/camera-hanh-trinh-hcm/phieu-duyet/PHIEU_U3_LANDING_CAMERA_HCM_V23_20261208.pdf` |
| Người nộp | Nguyễn Ngọc Trân |
| Phạm vi | Bản preview, chưa nghiệm thu production. Không phải điểm nghiệm thu V2.3, không tự chấm điểm tổng. |

## 1. Việc đã làm theo từng mục trong phiếu KD-26

### Mục 1 – Nội dung và ý định tìm kiếm

Yêu cầu: tách mục đích landing Ads theo khu vực khỏi trang danh mục camera; giữ nội dung trả lời lắp ở đâu, chi phí gồm gì, lựa chọn theo nhu cầu.

| Việc | Đã làm | Bằng chứng |
|---|---|---|
| Ghi rõ vai trò landing Ads khu vực | Thêm dòng ngay dưới phần giới thiệu ở hero: "Đây là trang tư vấn lắp camera dành cho khách tại khu vực TP.HCM, nhận xe tại Trụ Sở Chính (Hiệp Bình). Danh mục đầy đủ, mọi dòng xe và các chi nhánh khác xem tại trang Camera hành trình auto365.vn" kèm link tới hub https://auto365.vn/camera-hanh-trinh. Trang camera TP.HCM không thay thế hub. | Ảnh 1280 và 375 bên dưới; HTML: `<p class="dn-role">…` |
| Lắp ở đâu | Giữ: khối "Địa chỉ lắp camera hành trình tại TP.HCM" (4/4/1/7 Đường Số 3, P. Hiệp Bình, bản đồ, chỉ đường) và 2 FAQ "Lắp camera hành trình tại Hiệp Bình (Thủ Đức), TP.HCM ở đâu?", "Khách ở Bình Dương, Đồng Nai có thể đặt lịch…". Không đổi. | Mục `#tru-so-chinh`, `#faq` |
| Chi phí gồm gì | Giữ: nhãn "Giá thiết bị, đã gồm VAT" trên thẻ, chú thích bảng giá, FAQ "Giá trên trang đã gồm công lắp và thẻ nhớ chưa?" và "Giá camera 70mai A210 … đã gồm công lắp chưa?" (thẻ nhớ, bộ nguồn/hardwire kit, camera phụ, công lắp báo theo xe). Không đổi giá. | Mục `#mau-noi-bat`, `#faq` |
| Chọn theo nhu cầu | Giữ: tab 1/2/3 kênh, đoạn hướng dẫn theo nhu cầu, FAQ "Nên chọn camera hành trình 1 kênh, 2 kênh hay 3 kênh?". | Mục `#mau-noi-bat`, `#faq` |

Ảnh chứng cứ:

- 1280: ![hero 1280](anh-nop-lai-20261208/camera-hanh-trinh-hcm-1280-hero-cta-goi.png)
- 375: ![hero 375](anh-nop-lai-20261208/camera-hanh-trinh-hcm-375-hero-cta-goi.png)

### Mục 2 – SEO kỹ thuật và phân vai URL

Yêu cầu: chụp mobile/desktop của CTA gọi và form; log định tuyến test nội bộ đến đúng chi nhánh; chốt URL production, canonical, index theo vai trò đã duyệt; không lấy preview làm căn cứ mở Ads.

| Việc | Kết quả | Bằng chứng |
|---|---|---|
| CTA gọi 1280 và 375 | Nút gọi ở hero, đầu trang, các thẻ, band, khối địa chỉ, form và nút nổi đều có href `tel:0365365911` (9 liên kết, kiểm bằng Puppeteer cả 2 cỡ; nút nổi "Gọi ngay" cũng `tel:0365365911`). | Ảnh CTA bên dưới; số liệu kiểm ở mục 3 |
| Form mở/đóng 1280 và 375 | Form popup mở được khi bấm CTA, có đủ trường `fullname`, `phone`, `province`, `car_model`, `package_name`, `note`, `branch`, `consent` (+ honeypot `form-honey`), đóng được bằng nút ×. Không gửi lead thật khi kiểm. | Ảnh form bên dưới |
| Log định tuyến test đến đúng chi nhánh | **Chờ IT.** Form POST `/api/leads` với `branch` = "Auto365.vn – Trụ Sở Chính (Hiệp Bình)"; việc chốt chi nhánh nhận lead, gửi lead test (`test:true`) từng CTA, chụp CRM, gọi thử số 0365 365 911 là việc của IT, đã ghi trong `docs/handoff/TIN_IT-ADS_camera-ppf-hcm-landing_20261205.md` (mục "Bổ sung theo phiếu KD-26 và KD-30, 08/12/2026"). Hồ sơ này không có log định tuyến. | Tin IT |
| URL production, canonical, index | URL không đổi. Canonical đã trỏ `https://auto365.vn/camera-hanh-trinh-tphcm`, `og:url` = canonical; preview giữ `noindex, follow`. Production hiện chưa đăng (404 lúc kiểm 07/12). Vai trò: landing Ads khu vực; chạy organic hay chỉ Ads do owner/IT chốt, không lấy preview làm căn cứ mở Ads. | Chờ IT: đăng URL, bỏ noindex nếu organic, sitemap, OG host chính, AdsBot |

- CTA gọi 1280: ![cta 1280](anh-nop-lai-20261208/camera-hanh-trinh-hcm-1280-cta-goi.png)
- CTA gọi 375: ![cta 375](anh-nop-lai-20261208/camera-hanh-trinh-hcm-375-cta-goi.png)
- Form mở 1280: ![form 1280](anh-nop-lai-20261208/camera-hanh-trinh-hcm-1280-form-mo.png)
- Form mở 375: ![form 375](anh-nop-lai-20261208/camera-hanh-trinh-hcm-375-form-mo.png)

### Mục 3 – GEO, thực thể và nguồn kiểm chứng

Yêu cầu: bảng giá/gói có hiệu lực; tên địa điểm và hotline đúng nơi tiếp nhận; video hoặc ảnh công việc có nguồn.

| Việc | Đã làm | Bằng chứng |
|---|---|---|
| Bảng giá có ngày hiệu lực | Đối chiếu lại 12 thẻ giá với trang sản phẩm công khai auto365.vn ngày 08/12/2026: toàn bộ khớp (A210 1.690.000đ; A510 2.690.000đ; A810 Lite từ 2.790.000đ; A800SE 3.190.000đ; C61 Pro 3.440.000đ; A810S 4.690.000đ; DDPAI X3 Pro 4.999.000đ; TS-5K 5.590.000đ; T400 3.890.000đ; Yuemi Q5 3.900.000đ; R440 3.990.000đ; S500 4.290.000đ). Không đổi giá. Chú thích bảng đổi thành: "Bảng giá niêm yết, có hiệu lực theo trang sản phẩm của từng mẫu và được đối chiếu lại ngày 08/12/2026 (sau ngày này giá theo trang sản phẩm hiện hành)…". | Ảnh chú thích giá bên dưới; mỗi thẻ có link trang sản phẩm |
| Địa điểm và hotline đúng nơi nhận | Giữ nguyên: nhận xe tại Auto365.vn – Trụ Sở Chính, 4/4/1/7 Đường Số 3, P. Hiệp Bình (Maps ghi 4/23A, cùng địa điểm; có ghi chú trên trang); giờ T2–T7 8:30–18:30, Chủ nhật nghỉ; hotline tư vấn camera 0365 365 911 (`contactPoint`), số Trụ Sở Chính 0365 365 365 (`AutoRepair.telephone`). | HTML + JSON-LD `AutoRepair` |
| Ảnh/video công việc có nguồn | Mục "Xe thực tế" (104 ca): mỗi thẻ link bài gốc trên auto365.vn. Thêm link "Xem ca thực tế →" cho 4 ảnh trong mục "Vì sao…" có tên xe và model trong alt: Ford Everest 2019 A510, Subaru Forester i-L 2020 A510, VinFast VF 6 2025 Plus T400, VinFast VF 5 2025 Plus A510. Ảnh hộp 70mai A510 và 2 ảnh chứng nhận không phải ca nên không gắn link ca (chứng nhận có đơn vị cấp và hiệu lực ghi trong chú thích). Chủ trương owner: bỏ dòng "Nguồn" trên thẻ ca. | HTML `#vi-sao`, `#xe-thuc-te` |

- Chú thích giá 1280: ![gia 1280](anh-nop-lai-20261208/camera-hanh-trinh-hcm-1280-bang-gia-ngay-hieu-luc.png)
- Chú thích giá 375: ![gia 375](anh-nop-lai-20261208/camera-hanh-trinh-hcm-375-bang-gia-ngay-hieu-luc.png)
- Mục mẫu nổi bật 1280: ![mau 1280](anh-nop-lai-20261208/camera-hanh-trinh-hcm-1280-mau-noi-bat.png)
- Mục mẫu nổi bật 375 (dải cuộn ngang 1 hàng): ![mau 375](anh-nop-lai-20261208/camera-hanh-trinh-hcm-375-mau-noi-bat.png)

### Mục 4 – Phạm vi xác nhận (U1/U2/U3 V2.3)

| Mục | Trạng thái | Bằng chứng / lý do |
|---|---|---|
| U1 – đúng bản, URL, phiên bản, ngày, người xác nhận | Có | Đầu phiếu; commit `18827519`; ngày 08/12/2026; người duyệt theo xác nhận của owner |
| U2 – bằng chứng theo từng mục | Có (phần web) | Bảng mục 1–3 trên; ảnh 1280/375 lưu trong `docs/camera-hanh-trinh-hcm/anh-nop-lai-20261208/` |
| U3 – nghiệm thu | PASS phần preview bản 08/12/2026; chưa áp dụng cho production | Phiếu `PHIEU_U3_LANDING_CAMERA_HCM_V23_20261208` (md + PDF). Các mục chờ IT ở bảng dưới. U3 04/12 là bản trước. |

## 2. Kiểm kỹ thuật ngày 08/12/2026 (Puppeteer, trang chạy local từ commit `18827519`)

| Kiểm | 1280 | 375 |
|---|---|---|
| `document.documentElement.scrollWidth` | 1280 | 375 (không tràn ngang) |
| JSON-LD `JSON.parse` | 1 khối, parse OK; `dateModified` = 2026-12-08 | giống |
| FAQ hiển thị so với JSON-LD (tiêu đề và câu trả lời) | 10/10 khớp | 10/10 khớp |
| Dải thẻ sản phẩm | lưới | tab 1/2/3 kênh đều 1 hàng (tab nhiều thẻ cuộn ngang) |
| Số liên kết `tel:` | 9, đều `tel:0365365911` | 9, đều `tel:0365365911` |
| Form popup | mở và đóng được | mở và đóng được |
| Lỗi JS | 0 | 0 |

Trích HTML (vai trò trang): `<p class="dn-role" …>Đây là trang tư vấn lắp camera dành cho khách tại khu vực TP.HCM, nhận xe tại Trụ Sở Chính (Hiệp Bình)…`

Trích JSON-LD: `"dateModified":"2026-12-08"`, `"lastReviewed":"2026-12-08"`, `"url":"https://auto365.vn/camera-hanh-trinh-tphcm"`.

## 3. Mục chờ IT / production (không làm được trên preview)

- Đăng URL production https://auto365.vn/camera-hanh-trinh-tphcm trả 200; canonical, sitemap, OG ảnh host auto365.vn; bỏ `noindex` nếu chạy organic.
- Chi nhánh nhận lead và test routing từng CTA, log định tuyến, gọi thử hotline, xoá lead test.
- `/api/leads` nhận lead thật; `generate_lead` đúng 1 lần; AdsBot truy cập được; xoá khối "Kiểm tra nội bộ".
- Chi tiết: `docs/handoff/TIN_IT-ADS_camera-ppf-hcm-landing_20261205.md`.

## 4. Chốt của owner ngày 08/12/2026

1. Landing Ads khu vực: giữ `noindex, follow`; cho AdsBot truy cập; nếu sau này chạy organic thì IT bỏ noindex (đã ghi trong tin IT). Trả lời câu hỏi tổng về organic/Ads.
2. Giá, mô tả, bảo hành theo trang SKU công khai auto365.vn; không thêm link ngoài. Không đổi giá.
3. Anh Nguyễn Quang Đạo đã duyệt bản sửa 08/12 (KD-26) theo xác nhận của owner: khối Kiểm tra nội bộ ghi ĐÃ DUYỆT bản 08/12/2026, lastReviewed = 2026-12-08.
4. Còn mở (không chặn bản này): ảnh hộp 70mai A510 thuộc ca nào hay minh họa; ảnh nghiệm thu thật Trụ Sở Chính cho hero; anh Đạo đã xác nhận cả bản sửa nên 4 link "Xem ca thực tế" nằm trong phạm vi duyệt.

## 5. Ghi chú

Người duyệt: anh Nguyễn Quang Đạo, ĐÃ DUYỆT bản 08/12/2026 theo xác nhận của owner (lần trước 05/12/2026; không chữ ký). Hồ sơ này không kết luận điểm V2.3, chỉ nộp bằng chứng bổ sung.

Commit 08/12 (chốt duyệt): sửa khối Kiểm tra nội bộ, dòng Kiểm duyệt, `lastReviewed`; thêm phiếu U3 08/12 (md + PDF); đồng bộ hồ sơ này, HANDOFF và tin IT (xem `git log -- docs/camera-hanh-trinh-hcm/`).
