# Bàn giao · Camera hành trình theo dòng xe VinFast

Cập nhật 05/12/2026 (rà lại trạng thái 05/12, trang không đổi). Trang preview đã vá xong phiếu tái kiểm SEO/GEO V2.3 ngày 05/12 (8,50/10 → tự chấm ≈9,5/10). Còn lỗi P0 phía IT/production.

- Preview: https://preview-365group.pages.dev/camera-hanh-trinh-vinfast/
- URL production dự kiến (canonical): https://auto365.vn/camera-hanh-trinh/vinfast — **hiện 404**
- File deploy: [auto365/camera-hanh-trinh-vinfast/index.html](../../auto365/camera-hanh-trinh-vinfast/index.html) + `hinh/`

## Cách sửa trang

`index.html` được **sinh ra** từ [build-cam-vf.js](build-cam-vf.js). Không sửa tay `index.html` — sửa script rồi chạy lại:

```bash
node docs/camera-hanh-trinh-vinfast/build-cam-vf.js   # in "ok <bytes>", ghi đè auto365/camera-hanh-trinh-vinfast/index.html
```

Script đọc CSS + khối chi nhánh từ `auto365/phim-cach-nhiet-o-to/vinfast/index.html` (khung trang phim VinFast), và copy ảnh mẫu xe `m-vf*.webp` từ đó. Nếu trang phim VinFast đổi cấu trúc khối `#chi-nhanh`, script sẽ throw.

Dữ liệu chính trong script:

| Biến | Nội dung |
|---|---|
| `MODELS` | 14 dòng xe `[tên, key, ảnh]` |
| `P` / `PV` | Sản phẩm `[tên, giá, slug, ảnh, hãng, top, ghi chú]`; `PV` = mẫu có ghi chú "Đã lắp trên…" (dùng cho giá trên thẻ ca + `OfferCatalog`) |
| `C` | 12 ca thực tế `[key xe, tiêu đề, model camera, slug bài, ảnh]` |
| `CD` | Cơ sở/ngày từng ca ("Lắp dd/mm" nếu bài ghi ngày thi công, không thì "Đăng dd/mm") |
| `GR` | 4 nhóm xe (số kênh gợi ý, điểm cần kiểm tra, danh sách xe) — **nội dung anh Đạo đã duyệt 05/12, không tự sửa câu chữ** |
| `V` | Video YouTube; clip không phải VinFast tự gắn nhãn "Minh họa trên xe khác" |
| `FAQ` | Dùng chung cho FAQ hiển thị và `FAQPage` schema |

Mỗi lần sửa: đổi `dateModified` + dòng "Cập nhật dd/mm/yyyy" = ngày hôm nay. `lastReviewed` chỉ đổi khi anh Đạo duyệt lại.

## Dữ kiện đã chốt (không hỏi lại)

- Kiểm duyệt kỹ thuật: **anh Nguyễn Quang Đạo**, `lastReviewed` 2026-12-05.
- Hotline trang camera: **0365 365 911**. Form `POST /api/leads`, chỉ báo thành công khi `{"success": true}`; `form_id` = `camera_vinfast` (form cạnh lưới xe) / `camera_vinfast_popup` (popup "Nhận báo giá").
- Giờ Trụ Sở Chính: **08:30–18:30, T2–T7, Chủ nhật nghỉ** (theo auto365.vn/tru-so-chinh).
- Cả 12 ca đều lắp tại Trụ Sở Chính (theo bài đăng trên auto365.vn).
- Câu Parking Mode và câu nguồn điện dùng nguyên văn reviewer, anh Đạo đã duyệt: "Kỹ thuật viên kiểm tra phương án cấp nguồn theo phiên bản xe. Với Parking Mode, kỹ thuật viên xác nhận model và kit nguồn phù hợp trước khi lắp."
- Không đặt bảng giá riêng: giá nằm trên thẻ ca + link "Xem bảng giá đầy đủ" về hub `/camera-hanh-trinh` (áp dụng cho trang camera các hãng khác).
- Ảnh thẻ 4 "Vì sao" (VF6 trước mặt tiền Auto365) là ảnh render AI — thay ảnh thật trước production.
- Test máy thật + gửi lead thật: PASS (04/12).

## Việc còn lại

| Ưu tiên | Việc | Ai |
|---|---|---|
| P0 | Tạo route `auto365.vn/camera-hanh-trinh/vinfast` trả 200, indexable; canonical, `og:url`, JSON-LD, breadcrumb, sitemap trùng URL; link từ hub camera. Bỏ `noindex,nofollow` khi lên production | IT + SEO |
| P0 | `og:image` đang trỏ `preview-365group.pages.dev` → đưa ảnh về host auto365.vn | IT |
| P1 | Đối soát 2 form với endpoint thật trên production (lưu dòng xe + nhu cầu) | IT |
| P1 | Video VinFast thật đưa lên đầu khối video khi có | Media |
| P2 | Thay ảnh render AI thẻ 4 "Vì sao" bằng ảnh chi nhánh thật | Media |
| — | Chốt hồ sơ U3 theo revision production | Reviewer |

Trạng thái rà 05/12 (chưa đổi nội dung trang):
- Script tái tạo đúng bản live (SHA bỏ CR trùng `04ad848de7c1db88`). Đã sửa script đọc nguồn bị CRLF trên Windows (`.replace(/\r\n/g, "\n")`).
- Kiểm 1280/375 px trên preview: không tràn ngang; VF 3 = 5 ca, VF 7 = báo chưa có ca, EC Van = 1 ca; popup đồng bộ dòng xe; 1 `OfferCatalog`.
- `auto365.vn/camera-hanh-trinh/vinfast` và ảnh og:image trên host auto365.vn vẫn 404 → chưa chuyển og:image, chưa bỏ noindex.
- Việc cần IT/Media (route, sitemap, link hub, og:image host auto365.vn, đối soát form production, video VinFast thật, ảnh thật thẻ 4) không làm được trong repo; chờ các bên. Khi route trả 200: đổi og:image trong script sang `https://auto365.vn/camera-hanh-trinh/vinfast/hinh/<ảnh>` rồi build.

## Kiểm sau mỗi lần sửa

- Desktop 1280 px và mobile 375 px: `document.documentElement.scrollWidth` = bề rộng viewport (không tràn ngang).
- Chọn VF 3 → 5 ca VF 3; chọn VF 7 → báo "Chưa có ca", nhóm SUV cỡ vừa viền đỏ, link mở khối nhóm xe; chọn EC Van → 1 ca R440.
- Đổi dropdown form chính → popup và bộ lọc ca theo cùng dòng xe.
- Giá trên thẻ ca khớp `Service.hasOfferCatalog`.

## Deploy

Push lên `main` (Cloudflare Pages tự build). Repo có nhiều session song song: chỉ commit thư mục `auto365/camera-hanh-trinh-vinfast/` (và `docs/camera-hanh-trinh-vinfast/`), ghim base = `origin/main` mới fetch, không stash/checkout file người khác. Commit message tiếng Anh (`Fix …` / `Update …`).

## Trước khi lên production (INTERNAL-REVIEW-ONLY)

Xoá khối "Phiếu duyệt nội bộ" dưới chân bài (đoạn giữa comment `INTERNAL-REVIEW-ONLY` trong `build-cam-vf.js`) và xoá thư mục `auto365/camera-hanh-trinh-vinfast/phieu-duyet/` (PDF phiếu U3 05/12/2026) rồi build lại.

## Khối Kiểm tra nội bộ (chỉ preview)

Cuối trang, ngay trên footer, có khối `#internal-check` (nền vàng nhạt, comment `INTERNAL-REVIEW-ONLY`) ghi kiểm duyệt kỹ thuật + nghiệm thu U3 V2.3 05/12/2026 và link `phieu-duyet/PHIEU_U3_CAMERA_VINFAST_V23_DA_DUYET_20261205.pdf`. Khối chỉ hiện khi hostname là `pages.dev`, `github.io`, `localhost`, `127.0.0.1`; ẩn trên auto365.vn. **Phải xoá khối này (cả `<style>`, `<aside>`, `<script id="internal-check-js">`) trong `build-cam-vf.js` khi lên production**, cùng thư mục `phieu-duyet/`. Khi đổi revision trang thì cập nhật lại trạng thái trong khối, không ký thay ai.

## Tái kiểm Codex 07/12/2026 (9,35/10, từ 8,50)

**Đã sửa trên preview (dateModified 07/12):**
- Trạng thái dòng xe chưa có ca (VF 7…): ô "Xe đang chọn" và dòng "Chưa có ca đã đăng" nay hiện câu "Điểm kiểm tra theo nhóm xe" (nguyên văn nhóm đã duyệt 05/12, lấy từ `GR`), link mở sẵn khối "Chọn camera theo nhóm xe".
- `Service` schema: thêm `@id`, `url`, `mainEntityOfPage`; `provider` có `@id` = `https://auto365.vn/#organization` (entity Auto365 dùng chung trên các trang khác); `publisher` WebPage cũng có `@id`.
- `og:url` đã là `https://auto365.vn/camera-hanh-trinh/vinfast` (giữ nguyên).
- Đối chiếu: link EC Van × R440 trên auto365.vn trả 200, bài ghi R440; giá R440 3.990.000đ khớp trang SKU.
- Khối Duyệt nội bộ: giữ "PASS – ĐÃ DUYỆT", thêm dòng Tái kiểm Codex 07/12.

**Tin yêu cầu IT/SEO (không làm trong repo):**
1. P0: tạo route `https://auto365.vn/camera-hanh-trinh/vinfast` trả 200 (đang 404 và redirect về trang chủ); đồng bộ canonical, breadcrumb, `og:url`, `WebPage.url`, sitemap, link từ hub camera/case; bỏ `noindex,nofollow`.
2. P1: phục vụ `og:image` trên host auto365.vn (hiện host preview); sau đó đổi trong script rồi build.
3. P1: thử lead UAT cho 2 form (`camera_vinfast`, `camera_vinfast_popup`): lưu model xe, loại camera, khu vực; event thành công ứng với hồ sơ đã lưu.

**Câu hỏi owner / chưa xác minh được:**
- Ảnh Offer trong `OfferCatalog` và hai ca VF 3/VF 8 → hub cha: chưa tự kiểm hết link ngược từ bài auto365.vn về hub (hub chưa có route production), chờ IT khi route lên.
- Chưa sửa câu chữ nhóm xe, giá, bảo hành (không có căn cứ mới).

## Bổ sung hồ sơ KD-27 (08/12/2026)

- Trang: thêm ma trận dòng xe × mẫu camera × bộ nguồn (`SK`, `mxInst`, `mxSug`, `matrix` trong script); khối "Chọn camera theo nhóm xe" (mở sẵn) và "Chọn camera theo nhu cầu" (cũ `#luu-y`) chuyển lên trước "Xe đã lắp".
- Phiếu nộp lại: [HO-SO-NOP-LAI-KD-27-20261208.md](HO-SO-NOP-LAI-KD-27-20261208.md), PDF `auto365/camera-hanh-trinh-vinfast/phieu-duyet/HO-SO-NOP-LAI-KD-27-20261208.pdf`, ảnh trong `bang-chung-kd27/`. Phần sửa 08/12 chờ anh Đạo xác nhận.
- Hỏi owner: mã kit T400 (trang SKU ghi UP03/UP04 và UP03/UP06 lẫn nhau); mã kit cho A810 Lite, TS-2K Lite, R440, M2, Q5 (trang SKU không nêu); SKU A500S dùng slug `camera-hanh-trinh-xiaomi-70mai-a500s`.
- Chờ IT/SEO: URL thật của trang dòng xe VinFast (hiện mọi thử nghiệm đều 404) để liên kết; route production như mục P0.
- Rà lại Codex 08/12: ô kit T400 trong ma trận đổi thành "xác nhận theo xe", không điền mã UP03/UP04/UP06 vì trang SKU mâu thuẫn (UP03/UP04 ở một đoạn, UP03/UP06 ở đoạn khác). Chờ owner/KD chốt mã trước khi điền lại.
- 08/12/2026: owner xác nhận anh Nguyễn Quang Đạo đã duyệt phần sửa 08/12. `lastReviewed`/`dateModified` = 2026-12-08; khối Duyệt nội bộ ghi ĐÃ DUYỆT bản 08/12 (link phiếu cũ 05/12 giữ, ghi rõ là bản trước). Phiếu U3 bản 08/12: `auto365/camera-hanh-trinh-vinfast/phieu-duyet/PHIEU_U3_CAMERA_VINFAST_V23_DA_DUYET_20261208.pdf` (không ảnh chữ ký). Vẫn chờ: mã kit T400 (SKU mâu thuẫn), URL trang dòng xe VinFast thật, IT production.

- Sau duyệt: 63235eb6 chỉ đổi hiển thị mục Chọn camera theo nhóm xe sang accordion (theo yêu cầu owner 08/12), không đổi nội dung/dữ liệu.
- Sau duyệt: aec80a42 gộp ma trận dòng xe × camera × bộ nguồn vào accordion nhóm xe theo yêu cầu owner 08/12 (bỏ bảng ma trận; dòng chú thích bộ nguồn theo mẫu camera đặt trong khối) và đổi mục Chọn camera theo nhóm xe thành accordion cả block (mặc định thu gọn, nút Xem chi tiết / Thu gọn), không đổi dữ liệu.
