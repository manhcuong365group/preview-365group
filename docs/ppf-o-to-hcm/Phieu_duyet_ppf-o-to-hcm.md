# Phiếu duyệt nội bộ — Landing PPF TP.HCM

- Preview: https://manhcuong365group.github.io/preview-365group/ppf-o-to-hcm/
- Hotline: 0365 365 365. Giá theo catalog auto365.vn, cập nhật 02/12/2026.
- Kiểm duyệt nội dung: chờ anh Đặng Minh Hoàng duyệt. Khi duyệt xong thì thêm reviewedBy và lastReviewed vào trang.

## Xác nhận địa chỉ và hotline (03/12/2026)

- **Địa chỉ chính thức: 4/4/1/7 Đường Số 3, Hiệp Bình** (chủ quản xác nhận giữ ngày 03/12/2026). Trên Google Maps (Place ID `ChIJidnSDowpdTERwwtQPvQanoo`) đang ghi 4/23A, Số 3, Hiệp Bình. Đây là **cùng một địa điểm**, và số nhà trên Maps không sửa được.
- Trên trang có dòng ghi chú "Trên Google Maps ghi: 4/23A, Số 3, Hiệp Bình – cùng địa điểm." Bản đồ nhúng, nút Chỉ đường và `geo`/`hasMap` trong schema đều xác định vị trí bằng Place ID và tọa độ 10.8402348, 106.7137664, nên chỉ đường không phụ thuộc vào số nhà.
- Đóng C1/G3 (phiếu tái kiểm 02/12): đã thống nhất địa chỉ, theo đúng điều kiện "nêu rõ địa chỉ chỉ đường nếu Vận hành đã xác nhận đó là cách ghi tương đương".

## Còn lại (IT)

- Chốt URL production và đổi canonical tự trỏ; bỏ noindex.
- Nối form với `/api/leads` và kiểm lead qua QA. Xoá các lead test.
- Nút "xem nguồn giá" cạnh CTA: làm khi CMS hỗ trợ.

## Tái kiểm 03/12/2026 (reviewer V2.3)

- C1, G3 chuyển sang **Đạt phần kiểm**: chú thích 4/23A được chấp nhận, schema tách hotline đúng vai trò.
- Còn CX, không xử lý được trên preview: S1 (URL production), S3 (canonical), U2 (routing lead), U3 (hồ sơ revision chính thức). Việc của IT/QA khi đưa lên production.

## Canonical production (04/12/2026)

- URL chính thức: https://auto365.vn/dan-ppf-o-to-tphcm. Canonical trên preview đã đổi sang URL này. Lúc kiểm 04/12, URL vẫn trả 404 vì IT chưa đăng.
- Khi IT đăng: bỏ noindex, kiểm GET 200, canonical tự trỏ đúng, có trong sitemap. Kiểm lead qua QA.

## Tái kiểm 04/12/2026: PPF-01 → PPF-06

- **PPF-01** Hero chỉ còn "Auto365.vn – Trụ Sở Chính · 3M Pro Shop". Bỏ chữ "3M Training Center", vì Training Center là địa điểm 4/4/3/3, khác với cơ sở.
- **PPF-02** Chứng nhận Preferred Installer ghi đúng chủ thể: "Đội ngũ kỹ thuật viên 3M Pro Shop được ghi nhận chứng nhận 3M Preferred Installer ngày 20/06/2026, trong các hạng mục phim cách nhiệt, PPF và Wrap Film." ALT ảnh sửa theo.
- **PPF-03** Tab 3M/NKD/AX có `aria-controls`/`id`, panel có `role="tabpanel"` và `aria-labelledby`, dùng roving tabindex. Phím ←/→/Home/End chuyển tab, đã thử bằng bàn phím.
- **PPF-04** Giữ 3M PPF 200 Gloss từ 102 triệu theo catalog Auto365 cập nhật 02/12. Trang sản phẩm ghi 104 triệu là bản cũ, chờ Thương mại xác nhận, không tự đổi.
- **PPF-05, PPF-06** Kiểm khi triển khai (tracking `generate_lead` không bắn trùng; URL 200, canonical, robots, sitemap).

## Giờ mở cửa (04/12/2026)

- Chủ quản xác nhận Trụ Sở Chính mở **T2–T7, 8:30–18:30, Chủ nhật nghỉ**, khớp trang live /tru-so-chinh. Đã sửa khối địa chỉ, FAQ (HTML và JSON-LD) và `openingHours` thành `Mo-Sa 08:30-18:30`.
- Google Maps đang ghi mở tất cả các ngày: người quản lý Google Business cần sửa.

## Phiếu U3 04/12/2026: R2 FINAL đã duyệt

- [PHIEU_U3_V23_LANDING_PPF_TPHCM_R2_FINAL_DA_DUYET_20261204.pdf](PHIEU_U3_V23_LANDING_PPF_TPHCM_R2_FINAL_DA_DUYET_20261204.pdf)

## Sau phiếu U3 04/12

- Ô Khu vực trong form vẫn dùng tên quận/huyện cũ để dữ liệu lead giữ nguyên. Nhãn nhóm đã ghi rõ: "TP.HCM – theo quận/huyện cũ (trước 07/2025)" và "Tỉnh lân cận – tên tỉnh cũ" (U2 camera: làm rõ tên khu vực cũ).

- Kiểm duyệt nội dung: **anh Đặng Minh Hoàng** (chủ quản chốt 04/12/2026). Đã thêm `reviewedBy` + `lastReviewed` 2026-12-04 và dòng "Kiểm duyệt" trên hero.

## Phiếu ADS v9 (05/12/2026): phần sửa trên web

- Meta description dùng bản đề xuất. FAQ bóc PPF ghi rõ phụ thuộc tình trạng sơn, loại phim và kỹ thuật bóc (sửa cả HTML lẫn JSON-LD).
- Khối địa chỉ ghi "Điểm nhận xe dán PPF: Auto365.vn – Trụ Sở Chính (3M Pro Shop)" và có link /tru-so-chinh. Dòng 5,0 ghi đánh giá cơ sở. Thêm node `Service`.
- Ngoài web, chờ: URL production và form/lead; bảo hành AX X Series Ver 2 (Commercial, không tự ghi); bảng giá theo vị trí; link hoặc ảnh chứng nhận và 2 case đại diện.
- Chủ quản xác nhận 05/12/2026: **điểm nhận xe dán PPF là Trụ Sở Chính 4/4/1/7**, không phải 4/4/3/3 (Training Center). Đã đổi đoạn mở đầu hero theo bản "Trả lời nhanh"; ảnh chứng nhận Preferred Installer bấm được để xem ảnh gốc.
- 05/12: bỏ AX PPF X Series Ver 2 khỏi landing (chủ quản quyết định, vì chưa có hạn bảo hành). Thêm bảng giá dán từng vị trí (8 vị trí × 7 dòng phim), lấy từ bảng giá dán lẻ trên hub /ppf-o-to đã đăng. 3M/NKD chưa gồm VAT, AX đã gồm VAT.

- 05/12/2026: dựng lại mục "Xe thực tế dán PPF ô tô tại TP.HCM" (lọc hãng phim/mã phim/hãng xe, 16 ca từ bài đã đăng, 2 ca đại diện LC300/Audi Q3, nguồn trên từng thẻ).
- 05/12/2026: sửa nhóm (a): FAQ thêm giá riêng capo, Chủ nhật, Thủ Đức/Hiệp Bình; câu điều kiện sơn dặm trước CTA case; ghi ngày review Google 30/11/2026; schema thêm Organization/Person/BreadcrumbList/ItemList; đồng bộ JSON-LD, kiểm 375/1280/1440.

## Mục ca thực tế y mẫu 3M (05/12/2026)

- Owner chốt bỏ yêu cầu "Ca đại diện" vì mỗi thẻ đã link bài gốc. Mục ca thực tế làm y mẫu khối "Xe thực tế dán phim cách nhiệt ô tô 3M tại TP.HCM": lưới 4 cột hiện 8 thẻ, nút Xem thêm xe, link "Xem tất cả case trên auto365.vn →"; bỏ nhãn, bảng thông số, details và dòng Nguồn trên thẻ. ItemList JSON-LD mỗi ca giữ tên, url bài gốc, ảnh. Lọc vẫn chạy, có trạng thái rỗng.

## Ảnh chứng nhận do owner cung cấp (05/12/2026)

- Owner cung cấp 3 ảnh chứng nhận 3M ngày 05/12/2026: Distributor Certificate (365 Group – nhà phân phối, công ty liên quan của Auto365), 3M Pro Shop Certificate và Preferred Installer (Auto365 Trụ Sở Chính; ảnh Preferred Installer cũ được thay bằng ảnh này, chú thích theo đúng chữ trên ảnh; ảnh Pro Shop cũ thay bằng bản rõ hơn). Không ghi tên người ký. Trang không có hasCredential nên không đổi schema.


## Khối kiểm tra nội bộ trên preview (05/12/2026)

- Thêm khối "Kiểm tra nội bộ" (ẩn mặc định, chỉ hiện trên github.io/pages.dev/localhost, không vào JSON-LD) ngay trên footer: điểm Codex bản 7e7046b 9,37 (ngưỡng 9,50), trạng thái CHƯA DUYỆT, danh sách việc IT khi lên production.


## Duyệt (05/12/2026)

- Owner xác nhận 05/12/2026: Đặng Minh Hoàng đã duyệt landing. Khối kiểm tra nội bộ và lastReviewed đổi thành 2026-12-05; điểm Codex và việc IT giữ nguyên.


## Tái kiểm Codex 07/12/2026 (9,35/10, ngưỡng 9,50, chưa qua triển khai)

- Giữ ĐÃ DUYỆT (anh Đặng Minh Hoàng, lastReviewed 2026-12-05); dateModified/Cập nhật = 07/12/2026.
- Nhãn VAT đưa lên tiêu đề từng cột bảng giá từng vị trí (3M/NKD "chưa VAT", AX "đã VAT") và thêm dòng điều kiện ngay trên bảng; giữ chú thích dưới bảng. Bảng vẫn là 1 hàng cuộn ngang trên mobile.
- Hai địa chỉ tách 2 dòng có nhãn vai trò và link Maps theo auto365.vn/tru-so-chinh: điểm nhận xe Trụ Sở Chính 4/4/1/7 (maps.app.goo.gl/sPeztDd996rHyLQM8), 3M Pro Shop & 3M Training Center 4/4/3/3 (link Maps Pro Shop trên trang cơ sở), ghi "không phải điểm nhận xe" theo dữ kiện đã chốt.
- AX X Series Ver 2 chưa thêm lại: trang sản phẩm auto365.vn/ax-ppf-x-series-ver-2 có giá 45/49,5/54,5 triệu (Sedan/SUV/MPV, gồm VAT) và độ dày 9.0 mil, nhưng chỉ ghi "Bảo hành theo hãng, có phiếu", chưa có hạn bảo hành.
- FAQ: capo 3M 50 Gloss chưa gồm VAT (không so trực tiếp với AX G Series), AX K Ver 2 giá, bảo hành theo từng mã (50: 5, 100: 7, 150/200: 10, NKD 3/5, AX G 2,5, K 5 năm theo thẻ), địa điểm có cả 2 địa chỉ. FAQ hiển thị 10 = JSON-LD 10. Thêm og:url = canonical.
- Kiểm Puppeteer 1280 và 375: scrollWidth 1280 / 375, JSON-LD parse đủ.
- Danh sách hỏi owner: (1) AX X Series Ver 2: hạn bảo hành để thêm lại thẻ; (2) chốt VAT bảng từng vị trí 3M/NKD trước khi báo giá so AX.
- Chờ IT: URL production 404, canonical/og:url/sitemap, /api/leads + generate_lead, OG ảnh host chính, bỏ khối nội bộ.


## Rà AX X Series (07/12/2026)

- [ppf] Đã rà /ppf-o-to-hcm ngày 07/12/2026 theo chốt của owner (bỏ AX X Series Ver 2): trang không còn X Series. AX PPF K Series Ver 2 (26.900.000đ toàn xe) là sản phẩm khác, giữ nguyên (thẻ, cột bảng giá từng vị trí, CAT, FAQ HTML + JSON-LD, câu giá và bảo hành). Không đổi giá. JSON-LD parse OK; Puppeteer scrollWidth 1280/375 đạt.


## Chốt owner 08/12/2026 (bản 08/12 chờ anh Hoàng xác nhận)

- Owner chốt 08/12: phụ phí xử lý bề mặt sơn giữ "báo phí sau khi kiểm xe", không ghi mức; bảo hành AX K Series Ver 2 và 3M theo trang SKU công khai, không thêm link ngoài; giữ `noindex, follow` (landing Ads khu vực, AdsBot truy cập, chạy organic mới bỏ noindex).
- AX Film PPF G Series (kể cả gói ố vàng 1 năm): mở SKU auto365.vn/ax-film-ppf-g-series ngày 08/12: còn hàng, 20/22/25 triệu, 2,5 năm, ố vàng cấp độ 3 thêm 1 năm. Landing đã ghi đúng như SKU, giữ nguyên.
- Chưa có xác nhận của anh Đặng Minh Hoàng cho bản 08/12: giữ trạng thái duyệt 05/12/2026, lastReviewed 2026-12-05; khối nội bộ ghi "bản 08/12 chờ anh Hoàng xác nhận". Không ghi đã duyệt bản 08/12. dateModified/Cập nhật = 08/12/2026. Kiểm Puppeteer: scrollWidth 1280/375, JSON-LD parse OK, FAQ 11/11 khớp, 0 lỗi JS.


## Duyệt bản 08/12/2026

- Owner xác nhận 08/12/2026: anh Đặng Minh Hoàng đã duyệt bản 08/12 (theo xác nhận của owner, không chữ ký). Khối Kiểm tra nội bộ ghi ĐÃ DUYỆT bản 08/12/2026; `lastReviewed` và dòng Kiểm duyệt = 2026-12-08. Không đổi giá, nội dung.
- Phiếu U3 V2.3 bản 08/12: `PHIEU_U3_LANDING_PPF_HCM_V23_20261208.md` và PDF trong `auto365/ppf-o-to-hcm/phieu-duyet/`, link từ khối nội bộ. Kiểm Puppeteer 1280/375 và JSON-LD xem phiếu.

## Cập nhật 08/12/2026 (owner chốt)

[camera+ppf] Owner chốt 08/12/2026: ảnh khối địa chỉ (xe Hyundai trước Auto365) tỉ lệ 1:1 (aspect-ratio 1/1, object-fit cover, căn giữa dọc, cột ảnh 300px), không kéo theo chiều cao cột phải; mobile 375 ảnh 1:1 rộng hết khung. Áp dụng cả camera-hanh-trinh-hcm và ppf-o-to-hcm. Ảnh: docs/<slug>/anh/khoi-dia-chi-1280-20261208.png.
- 11/12/2026: Sắp lại luồng chốt đơn theo góp ý sếp ("rời rạc, chưa chốt đơn"): form ngắn trong hero; ô tư vấn lấp chỗ trống cho đủ hàng sản phẩm; xe thực tế + đánh giá ngay sau giá; gộp Vì sao + Quy trình; form đặt lịch hiện sẵn cuối trang. Không đổi giá/nội dung đã duyệt.

- 11/12/2026 (bản thử, chờ duyệt): H1 + sapo theo nỗi lo khách (Ads TP.HCM); thêm 3 thẻ "Anh/chị đang lo điều gì?"; khối Vì sao đổi thành "Anh/chị kiểm tra được gì" + checklist; bỏ dòng "Đây là trang tư vấn…". Câu chữ mới cần anh Hoàng duyệt.
