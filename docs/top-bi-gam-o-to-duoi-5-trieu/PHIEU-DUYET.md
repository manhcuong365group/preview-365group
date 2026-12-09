# PHIẾU DUYỆT — TÁI KIỂM PREVIEW

## 1. Thông tin đối chiếu

- **Trang:** Top bi gầm ô tô dưới 5 triệu đồng đáng mua hiện nay
- **Preview:** https://preview-365group.pages.dev/top-bi-gam-o-to-duoi-5-trieu/
- **Nguồn:** `auto365/top-bi-gam-o-to-duoi-5-trieu/index.html`
- **SHA đã chấm:** `071ff360b5be68ea91da712cbd89f3fff8ff0110` (origin/main, title/H1 đã chứa “đáng mua hiện nay”)
- **Ngày tái kiểm:** 05/12/2026
- **Cách kiểm:** đọc HANDOFF, kiểm tra HTML preview thật, mở popup, kiểm tra JSON-LD/meta bằng trình duyệt; đối chiếu các URL sản phẩm trên `auto365.vn` (đều HTTP 200). Media/layout được tái kiểm bằng Playwright trên preview thật ở 1280 px và 375 px: dùng `page.mouse.wheel` từng đoạn 400 px tới hết trang, chờ từng ảnh `complete && naturalWidth > 0` (không ép tải lazy).

## 2. Kết quả dữ liệu và nội dung

- Các thẻ khớp HANDOFF: Titan 301 3.500.000đ/cặp, lens 3 inch, 35W, 3000/4300/5500K; F10 New 2025 4.300.000đ/cặp, lens 3 inch, 45/55W, 4800K; 301 V2 4.500.000đ/cặp, lens 3 inch, 45/55W, đổi 3 nhiệt màu; F10 2.0 New 4.500.000đ/cặp, lens 2 inch, 40/60W, đổi 3 nhiệt màu. Nhóm nâng cấp hiển thị 5.500.000–6.000.000đ/cặp và các công suất/lens tương ứng trong HANDOFF.
- Trang sản phẩm Auto365 cho các URL của 8 mẫu đều trả HTTP 200; giá và thông số chính nêu trên có mặt trong title/meta/thông tin sản phẩm dùng để đối chiếu.
- Preview không còn các claim tuyệt đối đã nêu trong HANDOFF; cụm “đáng mua hiện nay” được giữ đúng theo title owner chốt. Các câu “cao hơn” đều có ngữ cảnh là công suất công bố và có cảnh báo không suy ra độ sáng từ watt.
- FAQ hiển thị 5 câu; nội dung câu trả lời khớp 5 mục `FAQPage` trong JSON-LD theo bản HTML preview.
- Giờ mở cửa: T2–T7 08:30–18:30, Chủ nhật nghỉ; hotline 0365 365 911; form popup dùng `form_id` `top_bi_gam_duoi_5tr_popup`.

## 3. Chấm theo bộ tiêu chí V2.3

| Mục | Kết quả | Lý do tái kiểm độc lập |
|---|---|---|
| C1 | PASS | Tám thẻ có giá, lens, nhiệt màu, công suất và ghi chú phạm vi/giá theo cặp; nhóm dưới 5 triệu và nhóm nâng cấp khớp HANDOFF và thông tin sản phẩm đối chiếu. |
| C2 | PASS | Không thấy claim tuyệt đối bị cấm trong nội dung preview; title/H1 là cụm owner cho phép. So sánh công suất đều ghi là thông số công bố, không phải đo độc lập. |
| C3 | PASS | Tái kiểm bằng cuộn thật 400 px ở cả 1280 và 375: 12/12 ảnh tải thành công (`complete && naturalWidth > 0`), gồm F10 Turbo V2 và GTR G1 Turbo V2; ảnh giữ tỉ lệ, không crop logo. |
| S1 | PASS | Có 1 H1; canonical đúng `https://auto365.vn/top-bi-gam-o-to-duoi-5-trieu`; có `og:title`, `og:description`, `og:url`, `og:type`, `og:image`; robots là `noindex,nofollow`. |
| S2 | PASS | JSON-LD parse được, gồm WebPage/BlogPosting/ItemList/FAQPage; FAQPage có 5 câu khớp phần hiển thị. |
| S3 | PASS | Title/H1/og/WebPage/BlogPosting headline thống nhất cụm “đáng mua hiện nay”; không phát hiện lỗi parse schema trong preview. |
| G1 | PASS | Nội dung nêu điều kiện lắp, lens, công suất/nhiệt màu, giá chưa VAT/công lắp, cân chỉnh và giới hạn không suy ra độ sáng từ watt. |
| G2 | PASS | Có thông tin địa chỉ, giờ T2–T7 08:30–18:30, Chủ nhật nghỉ và hotline 0365 365 911; không chèn openingHours sai vào JSON-LD. |
| G3 | PASS | Có quy trình kiểm tra hốc đèn/hệ điện, báo giá theo xe, lắp đặt và cân chỉnh; FAQ và thông tin liên hệ nhất quán. |
| U1 | PASS | Cuộn thật từng đoạn 400 px tới hết trang ở 1280 và 375 không làm tràn ngang; cả hai viewport có `scrollWidth - clientWidth = 0` và 12/12 ảnh tải được sau khi chờ lazy load. |
| U2 | PASS | Nút “Tư vấn lắp đặt” mở đúng popup, tự chọn sản phẩm; popup có trường họ tên, điện thoại, dòng xe, sản phẩm, đồng ý chính sách và submit `/api/leads`; JS gửi `top_bi_gam_duoi_5tr_popup`. |
| U3 | PASS | Khối “Kiểm tra nội bộ” hiển thị trên hostname preview; không có bằng chứng khối này hiển thị trên production URL. Popup và các nút liên hệ có thể truy cập bằng thao tác trình duyệt. |

## 4. Lỗi cần sửa trước khi chốt

Không còn lỗi C3/U1 trong lần tái kiểm này. Không thay đổi nội dung trang trong phạm vi phiếu này; trước production cần tiếp tục xoá khối “Kiểm tra nội bộ” theo HANDOFF và bỏ `noindex,nofollow` theo quy trình release.

## 5. Xác nhận

- **Người duyệt:** ____________________________________

- **Chữ ký:** _________________________________________

- **Ngày:** ____ / ____ / ______

## 6. Ghi nhận của owner

Owner xác nhận ngày 05/12/2026: anh Nguyễn Quang Đạo đã ký duyệt bài (bản phiếu tái kiểm 12/12 PASS, SHA `071ff360`). Bản PDF phiếu giữ nguyên, các ô chữ ký để trống; xác nhận này ghi theo lời owner.

## 7. Bản PDF phiếu U3 V2.3 (05/12/2026)

PDF `auto365/top-bi-gam-o-to-duoi-5-trieu/phieu-duyet/PHIEU_U3_TOP_BI_GAM_DUOI_5_TRIEU_V23_DA_DUYET_20261205.pdf` (3 trang, mẫu phiếu U3 Camera VinFast) thay bản PDF tái kiểm cũ. Nội dung: thông tin hồ sơ, đối chiếu dữ liệu build, 12 tiêu chí PASS – ĐÃ ĐÓNG, bàn giao IT production, kết luận PASS – ĐÃ DUYỆT – ĐÃ ĐÓNG PREVIEW. Mục xác nhận ghi Nguyễn Quang Đạo – Kỹ thuật: ĐÃ DUYỆT theo xác nhận của owner ngày 05/12/2026; không chèn ảnh chữ ký. Ngọc Trân – SEO: ĐÃ KIỂM TRA VÀ XÁC NHẬN PASS.

## Duyệt bản sửa 07/12/2026
Owner xác nhận 07/12/2026: anh Nguyễn Quang Đạo (Kỹ thuật) đã duyệt phần sửa 07/12 (nhiệt màu X3 Ultra/F10 Turbo V2 theo phiên bản SKU, Cos/Pha từng mẫu). Ghi theo lời owner, không chèn chữ ký; PDF phiếu 05/12 giữ nguyên. Tác giả bài: Auto365 (Organization), owner chốt 07/12/2026.

## Duyệt bản sửa 08/12/2026
Owner xác nhận 08/12/2026: anh Nguyễn Quang Đạo (Kỹ thuật) đã duyệt phần sửa 08/12 (KD-31: bảng đơn vị/VAT/công, nhãn vượt ngân sách, đối chiếu SKU 08/12). Ghi theo lời owner, không chèn chữ ký. Phiếu PDF bản 08/12: `PHIEU_U3_TOP_BI_GAM_DUOI_5_TRIEU_V23_DA_DUYET_20261208.pdf` (SHA trang `348f9d355666f4c207d5939d79e6dfaaec96feb5`); phiếu 05/12 giữ nguyên.

## Đóng mục hồ sơ KD-31 (08/12/2026)
Hồ sơ `HO-SO-NOP-LAI-KD-31-20261208.md` mục 5 (URL/phân vai GTR, commit `30eac3c9`) và mục 8 (phiếu U3 V2.3 08/12, anh Đạo đã duyệt theo xác nhận owner) đã đóng. PDF phiếu: https://preview-365group.pages.dev/top-bi-gam-o-to-duoi-5-trieu/phieu-duyet/PHIEU_U3_TOP_BI_GAM_DUOI_5_TRIEU_V23_DA_DUYET_20261208.pdf

Link ra bài GTR: owner chốt 08/12/2026 không link, giữ trang như hiện tại (đã đóng).

## Bản giao diện 09/12/2026
- 72d9a540 chỉ đổi giao diện (ảnh full width, biểu đồ giá, khối giá thẻ) theo góp ý owner 09/12, không đổi nội dung/dữ liệu. Ảnh trước/sau (1280 và 375): `docs/top-bi-gam-o-to-duoi-5-trieu/bang-chung-ui-0912/`. Byline/dateModified giữ 08/12 vì không đổi nội dung.
