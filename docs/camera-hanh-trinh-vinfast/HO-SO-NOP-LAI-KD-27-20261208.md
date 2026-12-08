# Hồ sơ nộp lại KD-27 · Camera hành trình VinFast

- URL preview: https://preview-365group.pages.dev/camera-hanh-trinh-vinfast/
- Slug: camera-hanh-trinh-vinfast · Phiếu: KD-27 (Bổ sung hồ sơ V2.3, rà 07/12/2026)
- Ngày nộp lại: 08/12/2026
- Phiên bản đã kiểm: commit `ba24e26a704eaac8a1221654fd76542bb851d103` (nhánh preview-365group, trang sinh từ `docs/camera-hanh-trinh-vinfast/build-cam-vf.js`; `dateModified` 2026-12-08, lastReviewed 2026-12-08)
- Sau duyệt: 63235eb6 chỉ đổi hiển thị mục Chọn camera theo nhóm xe sang accordion (theo yêu cầu owner 08/12), không đổi nội dung/dữ liệu.
- Sau duyệt: aec80a42 gộp ma trận dòng xe × camera × bộ nguồn vào accordion nhóm xe theo yêu cầu owner 08/12 (bỏ bảng ma trận; dòng chú thích bộ nguồn theo mẫu camera đặt trong khối) và đổi mục Chọn camera theo nhóm xe thành accordion cả block (mặc định thu gọn, nút Xem chi tiết / Thu gọn), không đổi dữ liệu.
- Phạm vi: bản preview, chưa nghiệm thu production

## Người duyệt

| Phần | Trạng thái |
|---|---|
| Nội dung trang bản 05/12 và 07/12 (kiểm duyệt kỹ thuật) | Đã duyệt theo xác nhận owner: anh Nguyễn Quang Đạo (lastReviewed 05/12/2026) |
| Phần sửa 08/12 (ma trận, đổi thứ tự khối, nhãn Đã lắp / Gợi ý, ô T400 xác nhận theo xe) | ĐÃ DUYỆT theo xác nhận owner ngày 08/12/2026: anh Nguyễn Quang Đạo (lastReviewed 2026-12-08). Không chèn chữ ký. Phiếu U3 bản 08/12: auto365/camera-hanh-trinh-vinfast/phieu-duyet/PHIEU_U3_CAMERA_VINFAST_V23_DA_DUYET_20261208.pdf; SEO Ngọc Trân: đã kiểm tra và xác nhận PASS |

## Cập nhật theo rà soát Codex 08/12

- T400 CHƯA ĐẠT ở bản trước (ô kit ghi UP03/UP04/UP06 trong khi trang SKU mâu thuẫn). Đã sửa: ô T400 ghi "kit nguồn tương thích, xác nhận theo xe", không điền mã. Commit sửa: SHA ở mục Phiên bản đã kiểm.
- Ảnh bằng chứng 1280/375 đã chụp lại trên bản này.

## Bảng từng mục trong phiếu KD-27

| Mục phiếu | Đã làm | Bằng chứng |
|---|---|---|
| Nội dung và ý định tìm kiếm: đặt chọn cấu hình theo đời xe và nhu cầu trước list sản phẩm | Thứ tự khối nay: Chọn dòng xe → Chọn camera theo nhóm xe (mở sẵn) + ma trận → Chọn camera theo nhu cầu (1/2 kênh, độ phân giải, giám sát đỗ xe, dạng lắp) → Xe đã lắp kèm giá. Không thêm nội dung bán chung cụm camera | Thứ tự `section id`: chon-xe, kiem-tra, theo-dong-xe, luu-y, xe-thuc-te (Playwright). Ảnh: `bang-chung-kd27/theo-dong-xe-1280.png`, `theo-dong-xe-375.png` |
| SEO kỹ thuật: liên kết hub camera và trang dòng xe | Link hub camera https://auto365.vn/camera-hanh-trinh (200, chuyển về /camera-hanh-trinh-o-to) ở note ma trận, nút "Xem tất cả" và footer. Link ra 22 URL auto365.vn đều 200 (SKU + bài ca) | `curl -L` từng URL, 22 × 200. Trang dòng xe VinFast: xem mục chưa làm |
| SEO kỹ thuật: title/H1, canonical | Giữ nguyên: title "Camera hành trình cho xe VinFast – Chọn mẫu theo dòng xe \| Auto365", H1 "Camera hành trình cho xe VinFast", canonical `https://auto365.vn/camera-hanh-trinh/vinfast`. Không đổi URL | Trích `<link rel="canonical">` và `<h1>` trong index.html. Canonical chỉ khớp khi IT tạo route production |
| GEO: ma trận mẫu xe × camera × bộ nguồn | Bảng 19 hàng: 12 hàng "Đã lắp" (mỗi hàng có link ca + link trang SKU) và 7 hàng "Gợi ý" (dòng xe chưa có ca: VF 7, VF 9, Minio, Herio, Nerio, MPV 7, VF Wild; chỉ ghi số kênh theo nhóm xe đã duyệt 05/12) | `bang-chung-kd27/ma-tran-1280.png`, `ma-tran-375.png`; HTML `<table class="vf-mx">` |
| GEO: phân biệt xe đã lắp, xe chỉ gợi ý | Nhãn "Đã lắp" (đỏ, có link ca đã đăng) và "Gợi ý" (xám, ghi "Chưa có ca đã đăng") | Cột "Nguồn dữ liệu" trong ma trận |
| GEO: chế độ đỗ (Parking Mode) cần xác nhận | Mọi hàng ghi "Parking Mode: cần xác nhận theo xe". Cột bộ nguồn chỉ chép từ trang SKU công khai (UP03/UP04, Hardwire Kit, nguồn trực tiếp), không nêu mã khi trang SKU không nêu. Không thêm giá kit | Bảng đối chiếu SKU bên dưới |
| Có kỹ thuật ký duyệt | Giữ reviewedBy anh Nguyễn Quang Đạo, lastReviewed 2026-12-05 (không đổi). Phần sửa 08/12 ghi chờ xác nhận | JSON-LD `WebPage.reviewedBy`; khối Duyệt nội bộ cuối trang |
| Phạm vi xác nhận: phiếu đúng bản U1/U2/U3 | Hồ sơ này gắn commit SHA, URL, ngày. Xem bảng U1/U2/U3 | Dưới đây |
| Nộp phiếu kỹ thuật và URL đích đã xác nhận | URL đích production `https://auto365.vn/camera-hanh-trinh/vinfast` vẫn 404 → chưa xác nhận được, chờ IT | Mục chờ IT |

## Đối chiếu bộ nguồn với trang SKU auto365.vn (08/12/2026)

| Camera | Trang SKU (200) | Nội dung chép |
|---|---|---|
| 70mai A510 | /camera-hanh-trinh-70mai-a510 | Hardwire Kit 70mai UP03 hoặc UP04 (mua riêng) |
| 70mai 4K A810 Lite | /camera-hanh-trinh-70mai-4k-a810-lite | Hardwire Kit 70mai (mua riêng), không nêu mã |
| Vietmap TS-2K Lite | /camera-hanh-trinh-vietmap-ts-2k-lite | Nguồn trực tiếp phù hợp |
| 70mai A210 | /camera-hanh-trinh-70mai-a210 | Hardwire Kit 70mai UP03 |
| 70mai T400 | /camera-hanh-trinh-70mai-t400 | Không điền mã: ô ghi "xác nhận theo xe" vì trang SKU mâu thuẫn (UP03/UP04 ở đoạn này, UP03/UP06 ở đoạn khác); chờ owner/KD chốt |
| Vietmap R440 | /camera-hanh-trinh-vietmap-r440 | Mua thêm bộ nguồn trực tiếp |
| Vietmap SpeedMap M2 | /vietmap-speedmap-m2 | Nguồn trực tiếp (mua thêm) |
| Yuemi Q5 | /camera-hanh-trinh-yuemi-q5 | Bộ nguồn bảo vệ điện áp |
| 70mai A500S | /camera-hanh-trinh-xiaomi-70mai-a500s (slug cũ /camera-hanh-trinh-70mai-a500s là 404) | 70mai Hardwire Kit; bài ca cũng ghi "cần bộ nguồn Hardwire Kit riêng" |

Giá thiết bị trên trang không đổi (không có căn cứ mới).

## U1 / U2 / U3 V2.3

| Mục | Kết quả | Bằng chứng |
|---|---|---|
| U1 (nội dung, nguồn, entity) | Làm: ma trận chỉ dùng ca đã đăng và trang SKU; Gợi ý tách riêng; không từ claim tuyệt đối/so sánh nhất | Ma trận; cột Nguồn dữ liệu |
| U2 (kỹ thuật: schema, mobile, link) | Làm: JSON-LD hợp lệ (parse được), 22 link auto365.vn đều 200, không lỗi JS; 1280 và 375 `scrollWidth` = viewport (1280 / 375), ma trận cuộn ngang trong khung (780/341 px ở 375) | Playwright 08/12; `bang-chung-kd27/*.png` |
| U3 (nghiệm thu đúng bản) | ĐẠT: phiếu U3 V2.3 bản 08/12/2026 (PDF) gắn SHA bản trang; anh Nguyễn Quang Đạo đã duyệt theo xác nhận owner 08/12, SEO PASS | phieu-duyet/PHIEU_U3_..._20261208.pdf; khối Duyệt nội bộ |
| Không áp dụng | Bảng giá riêng: trang không đặt bảng giá, giá nằm trên thẻ ca và link hub (quy ước đã chốt 05/12). Ảnh og:image: không đổi vì host auto365.vn chưa phục vụ | HANDOFF.md |

## Mục chưa làm

| Việc | Lý do / ai |
|---|---|
| Trang dòng xe VinFast trên auto365.vn để liên kết | Không có URL thật (đã thử camera-hanh-trinh/vinfast, camera-hanh-trinh-vinfast, phim-cach-nhiet-o-to/vinfast, bi-gam/vinfast: đều 404). Không đặt link giả. Chờ IT/SEO cho URL |
| Route production `/camera-hanh-trinh/vinfast` (canonical, og:url, sitemap, bỏ noindex) | Chờ IT: đang 404 |
| `og:image` host auto365.vn; đối soát 2 form với endpoint production | Chờ IT |
| Mã kit T400 (đã bỏ khỏi ô, ghi xác nhận theo xe, theo rà soát Codex 08/12) và mã kit cho A810 Lite, TS-2K Lite, R440, M2, Q5 | Trang SKU không thống nhất hoặc không nêu: hỏi owner/KD, trang đang ghi chung, không đoán |
| Mã kit T400 | Chờ owner/KD chốt; đến lúc đó giữ ghi xác nhận theo xe |
