# HANDOFF — top-bi-gam-o-to-duoi-5-trieu (preview)

- **Nguồn file:** `auto365/top-bi-gam-o-to-duoi-5-trieu/index.html` (HTML tĩnh, bản thảo; giá đối chiếu 02/12/2026).
- **Trạng thái:** Kiểm duyệt nội dung: chưa có. Hồ sơ: chưa có. Nghiệm thu U3: **CHỜ DUYỆT** · Ngọc Trân – SEO. Chưa PASS, chưa ai ký.
- **Thay đổi lần này:** chỉ thêm khối "Kiểm tra nội bộ" (`#internal-check`, mẫu từ `auto365/ppf-o-to`) ngay trên footer; chỉ hiện khi hostname là pages.dev / github.io / localhost. Không đổi nội dung bài.

## Điểm dữ liệu chờ owner
1. Nhiệt màu **X-Light X3 Ultra** và **F10 Turbo V2**: bảng "So sánh nhanh" ghi 3000/4300/5500K, nhưng thẻ sản phẩm ghi "Chọn 1 nhiệt màu" — cần chốt.
2. FAQ "Có nên chi thêm… 6 triệu": cụm "thường xuyên đi đêm" — chờ owner quyết định giữ hay sửa.
3. Thiếu `canonical` và `og:*` trong `<head>`.

## Khi lên production
Xoá khối `<aside id="internal-check">`, `<script id="internal-check-js">` và CSS `.icChk/.icU3` khỏi index.html.

## Cập nhật 05/12/2026 (owner duyệt sửa)
- Thêm `canonical` tạm `https://auto365.vn/top-bi-gam-o-to-duoi-5-trieu` — **chờ owner xác nhận URL cuối** (đang trùng URL trong schema). Thêm og:title/description/url/type(article)/image (ảnh Titan 301 trong bài).
- Giữ `robots noindex,nofollow` trên preview — gỡ khi lên production.
- Dòng "Cập nhật 05/12/2026" + dateModified 2026-12-05; giữ ngày đối chiếu giá 02/12/2026. `datePublished` tạm 2026-12-02 (chờ owner chốt ngày đăng thật).
- Thêm FAQPage schema khớp 5 câu FAQ hiển thị; khối "Trả lời nhanh" đầu bài (chỉ dùng thông tin đã có); dòng phạm vi + ngày đối chiếu giá dưới mỗi bảng so sánh.
- Không đổi giá, nhiệt màu, cụm đi đêm, người duyệt; khối Kiểm tra nội bộ vẫn CHỜ DUYỆT.

## Hình ảnh (05/12/2026)
Thêm 4 ảnh webp thật (sau khi owner bỏ cụm ảnh nhỏ dưới thẻ 301 V2 và F10 Turbo V2, 05/12) (copy vào `auto365/top-bi-gam-o-to-duoi-5-trieu/hinh/`, tổng ≈ 0,6 MB) + 1 sơ đồ SVG giá/lens dựng từ 2 bảng trong bài (không thêm thông số mới). Không dùng ảnh AI/đối thủ.

| Ảnh | Vị trí | Nguồn |
|---|---|---|
| hero-mat-tien | Hero đầu bài | Bản đủ logo `bi-gam-x-light/hinh/auto365vn-mat-tien-he-thong-nang-cap-xe-toan-quoc.webp` (cùng ảnh mặt tiền Trụ Sở Chính với landing `den-o-to-hcm`, anh Đạo xác nhận 24/11/2026; bản trong den-o-to-hcm bị cắt logo) |
| ts-test-cos | Mục Chọn theo nhu cầu | Landing `den-o-to-hcm` |
| ktv-lap-den | Mục Chi phí lắp | Landing `den-o-to-hcm` (Outlander 2022) |
| xe-da-lap-bi-gam | Mục địa chỉ | Bản đủ logo `bi-gam-x-light/hinh/auto365vn-xe-da-lap-bi-gam-x-light-tai-auto365.webp` (bản trong den-o-to-hcm bị cắt logo góc trên trái) |

Chưa dùng: ảnh `chung-nhan-x-light` (nền bàn làm việc, nghi ảnh dựng), `ts-nhiet-mau` (ghi 6000K, lệch 5500K của bài), `case-vinfast-vf6-gtr-g1-turbo-v2` và `case-media-3-honda-black` (chưa rõ bài nguồn/SKU).

### Ảnh còn thiếu — nhờ Media chụp
- **Titan 301**: xe thật đã lắp (chính diện + đèn bật), 1 ảnh vùng sáng ban đêm.
- **X-Light F10 New 2025**: xe đã lắp (case Honda City/CR-V 2018) góc chính diện + cận đèn gầm; ảnh vùng sáng 4800K.
- **X-Light F10 2.0 New**: xe có hốc nhỏ đã lắp, cận hốc đèn (lens 2 inch).
- **GTR G1 Turbo V2**: xe đã lắp + bảng test Cos 4800K / Pha 4300K (cần bài case nguồn rõ SKU).
- **F10 Pro V2, X3 Ultra**: xe đã lắp, cận đèn.
- Ảnh trước/sau cùng góc, cùng điều kiện (không dựng, không AI).

### Cập nhật 05/12/2026 (owner bỏ ảnh dưới thẻ sản phẩm)
Đã xoá cụm ảnh + chú thích dưới nút "Chi tiết sản phẩm" ở X-Light 301 V2 và F10 Turbo V2, xoá CSS `.cases`, xoá 4 file ảnh không còn dùng (ts-3000k, case-kia-carnival-2004-x-light-301-v2, ts-ranger, ts-cayenne). Còn lại: hero, Chọn theo nhu cầu, Chi phí, Địa chỉ, sơ đồ SVG. Các ảnh đã xoá vẫn nằm ở landing `den-o-to-hcm` và bài case Kia Carnival 2004 nếu cần dùng lại.

### Cập nhật 05/12/2026 (gộp nhiều yêu cầu owner)
- **Bỏ 2 bảng "So sánh nhanh"**; thẻ sản phẩm giữ cùng thứ tự hàng (Kích thước/Lens, Công suất, Nhiệt màu, Bảo hành, giá/cặp ở trên) và căn thẳng hàng giữa các thẻ (đã đo bằng Playwright 1280 + 375). Giữ dòng phạm vi/ngày đối chiếu giá ngay dưới khối thẻ. Không đổi giá trị nào.
- **CHỜ OWNER CHỐT nhiệt màu X3 Ultra và F10 Turbo V2**: thẻ ghi "Chọn 1 nhiệt màu", bảng đã bỏ từng ghi 3000/4300/5500K. Hiện theo thẻ; FAQ viết trung tính, không nêu nhiệt màu hai mẫu này.
- **Popup form** `#qf` (mẫu Nhận báo giá của trang Camera VinFast): POST `/api/leads`, chỉ báo thành công khi `{success:true}`, form_id `top_bi_gam_duoi_5tr_popup`, có thêm ô đồng ý chính sách bảo mật (theo mẫu camera). 8 nút "Tư vấn lắp đặt" + "Tư vấn qua Zalo" mở popup (tự điền sản phẩm; href Zalo giữ làm dự phòng khi tắt JS). Test Playwright dùng mock /api/leads, không gửi lead thật; preview không có handler /api/leads.
- **Giờ mở cửa** theo chốt: T2–T7 08:30–18:30, Chủ nhật nghỉ (thẻ cơ sở + FAQ). Không có openingHours trong JSON-LD.
- **FAQ viết lại** 5 câu (65–87 chữ), FAQPage JSON-LD khớp từng chữ; cụm "đi đêm" đã bỏ khỏi FAQ (giữ trung tính, vẫn chờ owner chốt).
- Ảnh hiển thị đúng tỉ lệ gốc, tối đa 720px, không crop.

## Dữ kiện đã chốt (owner, 05/12/2026)
- **Hotline: 0365 365 911** — thống nhất ở mọi chỗ trên trang: nút gọi `tel:0365365911`, 9 link Zalo `zalo.me/0365365911`, khối địa chỉ, FAQ "ở đâu", thông báo popup (thành công/lỗi). Đã rà: không còn số nào khác. JSON-LD không có `telephone`/`contactPoint`/`openingHours` nên không phải sửa.
- **Giờ mở cửa Trụ Sở Chính: T2–T7 08:30–18:30, Chủ nhật nghỉ.**
- **Nhiệt màu X-Light X3 Ultra và F10 Turbo V2: đổi 3 nhiệt màu** (owner chốt 05/12/2026) — thẻ đã ghi "Đổi 3 nhiệt màu" như các thẻ 3 màu khác; FAQ không nêu nhiệt màu hai mẫu này nên không đổi; JSON-LD không có nhiệt màu.
- **Còn mở:** 5500K vs 6000K (ảnh so sánh nhiệt màu ghi 6000K) chưa chốt, không động vào.
- **Đã sửa 05/12/2026 (owner chốt) — câu chữ thẻ từng lệch:** thẻ X3 Ultra còn nhãn "Chọn phiên bản nhiệt màu" và dòng lưu ý "Xác nhận phiên bản nhiệt màu trước khi đặt"; thẻ F10 Turbo V2 còn "Chọn phiên bản màu" — nghe như chọn 1 màu cố định, lệch với "Đổi 3 nhiệt màu". Chưa sửa vì chưa được yêu cầu.
  - X3 Ultra: nhãn "Chọn phiên bản nhiệt màu" → "Linh hoạt nhiệt màu" (như thẻ 301 V2); lưu ý → "Cần xác nhận khả năng lắp và cơ chế đổi màu trên xe." (như thẻ 301 V2).
  - F10 Turbo V2: lưu ý → "Kiểm tra nguồn điện và cân chỉnh." (bỏ "Chọn phiên bản màu"). Không còn chỗ nào trong bài, FAQ, JSON-LD nói chọn 1 màu cho hai mẫu này.

## Rà từ ngữ claim (05/12/2026, owner yêu cầu: không ghi cao nhất / không claim)
Không đổi giá, nhiệt màu, thông số. Cũ → mới:
1. ~~Title/H1/og:title/WebPage name/headline đổi sang "Top 4 … để tham khảo"~~ — đã hoàn lại, xem mục Dữ kiện đã chốt bên dưới.
2. FAQ 2 (hiển thị + FAQPage): "Titan 301 giá 3,5 triệu đồng/cặp, thấp nhất nhóm, lens 3 inch." → "Titan 301 giá 3,5 triệu đồng/cặp, lens 3 inch."
3. Thẻ Titan 301, mô tả: "Mức giá thấp nhất trong nhóm, dành cho người muốn…" → "Giá 3,5 triệu đồng/cặp, dành cho người muốn…".
4. Thẻ Titan 301, nhãn: "Tiết kiệm chi phí" → "Lens 3 inch".
5. Thẻ F10 Turbo V2, nhãn: "Nâng cấp cho đường xa" → "Công suất công bố 45/75W".
6. Alt 8 ảnh sản phẩm: "Bộ đèn bi gầm … chính hãng tại Auto365" → "Bộ đèn bi gầm … tại Auto365" (bỏ "chính hãng" vì chưa có nguồn trong bài).
7. H2 địa chỉ: "Địa chỉ lắp đèn bi gầm ô tô uy tín, chính hãng tại TP.HCM" → "Địa chỉ lắp đèn bi gầm ô tô tại TP.HCM".
8. FAQ 5 (hiển thị + FAQPage): "Lắp đèn bi gầm ô tô chính hãng tại TP.HCM ở đâu?" → "Lắp đèn bi gầm ô tô tại TP.HCM ở đâu?".
Giữ nguyên (so sánh thông số công bố, không tuyệt đối): "công suất công bố cao hơn" (Pro V2, Turbo V2, FAQ 3), "đáng tham khảo/đáng xem/đáng cân nhắc", câu hỏi FAQ 1 "có tốt không?" (là câu hỏi, không phải khẳng định), "công bố chứng nhận đại lý ủy quyền X-Light" và "cửa hàng đầu tiên… từ năm 2016" (dữ kiện đã có trong bài). Không có từ so sánh cực cấp nào còn lại trong meta description, og, SVG.

## Dữ kiện đã chốt — tiêu đề (05/12/2026)
Owner chốt GIỮ tiêu đề **"Top bi gầm ô tô dưới 5 triệu đồng đáng mua hiện nay"** ở title, H1, og:title, WebPage name, BlogPosting headline. Các sửa claim khác (mục Rà từ ngữ claim, trừ mục 1) giữ nguyên.

## Phiếu duyệt PDF (05/12/2026) — XOÁ KHI LÊN PRODUCTION
- Phiếu tái kiểm xuất PDF tại `auto365/top-bi-gam-o-to-duoi-5-trieu/phieu-duyet/PHIEU_U3_TOP_BI_GAM_DUOI_5_TRIEU_V23_DA_DUYET_20261205.pdf` (nguồn: `docs/top-bi-gam-o-to-duoi-5-trieu/PHIEU-DUYET.md`). 12/12 PASS theo phiếu, ô người duyệt/chữ ký/ngày để trống — chưa ĐÃ DUYỆT.
- Khối "Kiểm tra nội bộ" cuối bài link tới PDF này. Khi lên production: **xoá thư mục `phieu-duyet/` (PDF) và xoá cả khối `#internal-check` + script `internal-check-js`**.

## Duyệt (05/12/2026)
Owner xác nhận 05/12/2026: anh Nguyễn Quang Đạo (Kỹ thuật) đã ký duyệt bài, phiếu tái kiểm 12/12 PASS, SHA 071ff360. Khối "Kiểm tra nội bộ" ghi PASS – ĐÃ DUYỆT. JSON-LD không có reviewedBy/lastReviewed nên không thêm schema. PDF phiếu không điền chữ ký, không sửa.

## Tái kiểm Codex 07/12/2026 (phiếu 8,95/10, chưa qua) — đã sửa
Nguồn phiếu: `Top_Bi_Gam_5_Trieu_20261207.md`. Đã mở và đối chiếu lại trang SKU công khai auto365.vn trước khi sửa. Phiếu PDF 05/12 giữ nguyên.
- **P0 X3 Ultra:** SKU ghi "3 phiên bản nhiệt màu" (3000K/4300K/5500K), ca thật ghi từng bản 4300K/5500K → thẻ đổi thành "Chọn phiên bản 3000K / 4300K / 5500K", tag "3 phiên bản nhiệt màu". **Thay chốt cũ "Đổi 3 nhiệt màu" của owner 05/12 theo SKU công khai.** Cùng cách cho **F10 Turbo V2** vì SKU cũng ghi "3 phiên bản nhiệt màu" (phiếu chỉ nêu X3 Ultra — owner xác nhận mở rộng). Titan 301, 301 V2, F10 2.0 New, F10 Pro V2: SKU ghi tích hợp/chuyển đổi 3 nhiệt màu nên giữ "Đổi 3 nhiệt màu".
- **P1 công suất:** nhãn "Công suất Cos / Pha (W/đèn)", giá trị theo SKU (dấu ~ theo SKU): Titan 301 Cos 35 / Pha 40; F10 New 2025 ~45/~55; 301 V2 ~45/~55; F10 2.0 New ~40/~60; F10 Pro V2 ~45/~65; X3 Ultra 45/70; F10 Turbo V2 ~45/~75; GTR G1 Turbo V2 ~45/~75 (SKU "khoảng"). FAQ nâng ngân sách viết lại theo Cos/Pha. Tag Turbo "Pha công bố 75W".
- **P1 tuyến chọn:** thêm mục 3 bước hốc 2/3 inch → cố định/đổi nhiệt màu → chi phí hoàn thiện; thêm 2 ca thật (nguồn auto365.vn: Honda CR-V 1.5L L 2018 + F10 New 2025 bản 12V, đăng 14/09/2026; Honda BR-V 1.5L 2024 + 301 V2, đăng 09/11/2026). Không ghi giá trong ca.
- **P1 JSON-LD:** ItemList tách 4 mẫu chính (`#list`) và nhóm 5,5–6 triệu (`#list-nang-cap`); BlogPosting `reviewedBy` Person Nguyễn Quang Đạo (url `/tac-gia/nguyen-quang-dao`), cũng gắn ở WebPage; `author` = Organization Auto365 (không có tên tác giả cá nhân trong phiếu/HANDOFF nên không bịa); BreadcrumbList + breadcrumb HTML có link (Trang chủ / Bi gầm / bài); dateModified 2026-12-07 (không thêm lastReviewed vì nội dung 07/12 chưa được người duyệt xác nhận lại).
- **SEO Pack:** meta description + og:description và "Trả lời nhanh" theo phiếu. **Title/H1/og:title/headline GIỮ "…đáng mua hiện nay"** (owner chốt 05/12) — phiếu đề xuất "Top 4 bi gầm ô tô dưới 5 triệu – Giá và cách chọn | Auto365" / H1 "Top 4 bi gầm ô tô dưới 5 triệu đồng": xem danh sách hỏi owner.
- **FAQ:** 5 → 7 câu (thêm "bi gầm 2 inch dưới 5 triệu là mẫu nào?", "X3 Ultra có phiên bản nhiệt màu nào?"; câu địa chỉ đổi thành "tại Hiệp Bình, TP.HCM"); FAQPage JSON-LD sinh từ chính HTML nên khớp từng chữ.
- **Mobile 375:** lưới thẻ sản phẩm và lưới ca chuyển thành 1 hàng cuộn ngang (trước đó 2 cột xuống dòng).
- Khối Duyệt nội bộ: thêm dòng "Tái kiểm Codex 07/12".

## Chờ IT (không làm ở preview)
URL production `https://auto365.vn/top-bi-gam-o-to-duoi-5-trieu` đang giao diện 404 nhưng HTTP 200 (soft 404); canonical tự trỏ, `og:url`, `WebPage.url`, sitemap, link từ hub Bi gầm; bỏ `noindex`; endpoint/lead `/api/leads` (lưu lead + model) khi bật form; AdsBot/OG host chính. Yêu cầu IT: phát hành bài thật tại slug, trả 200 đúng nội dung, đường dẫn không tồn tại trả 404/410; xoá khối `#internal-check`, thư mục `phieu-duyet/`.

## Danh sách hỏi owner
1. Title/H1: giữ "đáng mua hiện nay" (đã chốt 05/12) hay đổi theo SEO Pack "Top 4 bi gầm ô tô dưới 5 triệu – Giá và cách chọn | Auto365" (bỏ cụm đáng mua)? Nếu giữ cụm, đề xuất "Top 4 bi gầm ô tô dưới 5 triệu đồng đáng mua hiện nay".
2. Tên tác giả cá nhân của bài (hiện author = Organization Auto365).
3. Xác nhận mở rộng "Chọn phiên bản nhiệt màu" sang F10 Turbo V2 (theo SKU); anh Đạo xác nhận lại phần sửa 07/12.
4. Ca thật Honda BR-V 2024 chưa nêu loại pát/giắc; bài GTR đối thủ không đụng tới.
5. Dấu "~" công suất theo SKU; các SKU không ghi "/đèn" (301 V2, F10 2.0 New, F10 Pro V2, New 2025) — nhãn "W/đèn" theo yêu cầu phiếu, cần Product xác nhận.

## Owner chốt 07/12/2026
- **Tác giả bài = Auto365 (Organization)**: hiển thị byline "Tác giả: Auto365" và `BlogPosting.author` trỏ Organization. Đã đóng mục hỏi owner số 2 (tên tác giả cá nhân).
- **Anh Nguyễn Quang Đạo đã duyệt phần sửa 07/12** (nhiệt màu, Cos/Pha) theo xác nhận của owner: byline kiểm duyệt 07/12/2026, khối Duyệt nội bộ ĐÃ DUYỆT bản sửa 07/12 (không chèn chữ ký), JSON-LD WebPage `lastReviewed` 2026-12-07, dateModified 2026-12-07. Đã đóng mục hỏi owner số 3 (xác nhận F10 Turbo V2 và anh Đạo xác nhận lại).
- **Còn mở:** số 1 (title/H1 giữ "đáng mua hiện nay" theo chốt 05/12 — chưa có thay đổi), số 4–5 (Product xác nhận lần cuối nhãn W/đèn, ca BR-V); toàn bộ mục chờ IT ở trên.

## Bổ sung hồ sơ KD-31 (08/12/2026)
- Đối chiếu lại 8 SKU 08/12; thêm khối `#bang-gia-don-vi` (đồng/cặp, tiền thiết bị, VAT/công tách riêng), nhãn "Vượt ngân sách 5 triệu" cho nhóm 5,5–6 triệu. Title/H1 giữ. Phiếu: `HO-SO-NOP-LAI-KD-31-20261208.md` + PDF trong `phieu-duyet/`.
- **Bài GTR cùng chủ đề:** https://gtrvietnam.com/top-bi-gam-gia-re-duoi-5-trieu (site GTR, owner cung cấp). Phân vai: bài Auto365 đi tuyến hốc 2/3 inch → nhiệt màu → chi phí hoàn thiện, có ca thật, không nhân bản bảng của bài GTR. **Không đặt link ra GTR trên trang — owner chốt 08/12/2026 (URL/phân vai GTR đã đủ, commit `30eac3c9`).**
- (Đã đóng, xem mục "Đóng 2 mục hồ sơ KD-31" cuối file) Phần sửa 08/12 anh Đạo đã duyệt; URL/phân vai GTR đã ghi.

## Duyệt bản sửa 08/12/2026
- Owner xác nhận 08/12/2026: anh Nguyễn Quang Đạo đã duyệt phần sửa 08/12 (KD-31). Khối Duyệt nội bộ ghi ĐÃ DUYỆT bản 08/12 theo xác nhận owner, không chèn chữ ký; byline kiểm duyệt 08/12/2026; JSON-LD `lastReviewed` và `dateModified` = 2026-12-08. SHA bản trang: `348f9d355666f4c207d5939d79e6dfaaec96feb5`.
- Phiếu U3 V2.3 bản 08/12: `auto365/top-bi-gam-o-to-duoi-5-trieu/phieu-duyet/PHIEU_U3_TOP_BI_GAM_DUOI_5_TRIEU_V23_DA_DUYET_20261208.pdf` (3 trang, mẫu phiếu U3 trước; Ngọc Trân – SEO: ĐÃ KIỂM TRA VÀ XÁC NHẬN PASS). Phiếu 05/12 giữ nguyên. **Xoá thư mục `phieu-duyet/` khi lên production.**
- Link ra bài GTR: ĐÃ CHỐT KHÔNG LINK (owner 08/12). Còn mở: nhãn W/đèn, dấu "~" (Product); toàn bộ mục chờ IT.

## Đóng 2 mục hồ sơ KD-31 (08/12/2026)
- **URL + phân vai GTR: ĐÃ ĐÓNG.** https://gtrvietnam.com/top-bi-gam-gia-re-duoi-5-trieu, ghi ở commit `30eac3c9`. Link ra GTR: **ĐÃ CHỐT KHÔNG LINK, giữ trang như hiện tại** (owner 08/12/2026).
- **Phiếu U3 V2.3 bản 08/12: ĐÃ CÓ, anh Đạo ĐÃ DUYỆT** (xác nhận owner 08/12, không chèn chữ ký). PDF preview: https://preview-365group.pages.dev/top-bi-gam-o-to-duoi-5-trieu/phieu-duyet/PHIEU_U3_TOP_BI_GAM_DUOI_5_TRIEU_V23_DA_DUYET_20261208.pdf (commit `b92a1f85`, dàn lại `cffdfd7e`). Hồ sơ nộp lại PDF cập nhật cùng ngày.
- **Meta robots:** trang giữ `<meta name="robots" content="noindex,nofollow">`. **IT gỡ noindex khi lên production** (cùng canonical/sitemap/xoá `#internal-check`, `phieu-duyet/`).

## Bản giao diện 09/12/2026
- 72d9a540 chỉ đổi giao diện (ảnh full width, biểu đồ giá, khối giá thẻ) theo góp ý owner 09/12, không đổi nội dung/dữ liệu. Ảnh trước/sau (1280 và 375): `docs/top-bi-gam-o-to-duoi-5-trieu/bang-chung-ui-0912/`. Byline/dateModified giữ 08/12 vì không đổi nội dung.
