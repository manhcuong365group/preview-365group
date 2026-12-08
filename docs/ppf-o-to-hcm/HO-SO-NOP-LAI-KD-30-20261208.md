# Hồ sơ nộp lại KD-30 | Dán PPF ô tô TP.HCM (landing Ads)

| Mục | Nội dung |
|---|---|
| Phiếu gốc | KD-30 – Bổ sung hồ sơ V2.3, rà ngày 07/12/2026 (điểm đối chiếu sơ bộ 5/10) |
| URL preview | https://preview-365group.pages.dev/ppf-o-to-hcm/ (bản đối chiếu cùng nội dung: https://manhcuong365group.github.io/preview-365group/ppf-o-to-hcm/?v=25) |
| URL production dự kiến | https://auto365.vn/dan-ppf-o-to-tphcm (chưa đăng, canonical đã trỏ sẵn; URL không đổi) |
| Phiên bản / commit trang | Nội dung trang bản 08/12/2026 cuối cùng: xem `git log -- auto365/ppf-o-to-hcm/index.html` (commit `18827519` là bản trước khi chốt duyệt/ghi chú của owner 08/12). Phiếu và PDF đi cùng commit đó. |
| Ngày nộp lại | 08/12/2026 (dateModified và dòng "Cập nhật" trên trang = 08/12/2026; lastReviewed giữ 05/12/2026 vì bản 08/12 chưa được anh Hoàng xác nhận) |
| Người duyệt | Anh Đặng Minh Hoàng đã duyệt bản 05/12/2026 (theo xác nhận của owner, không chữ ký). **Bản 08/12/2026 chờ anh Hoàng xác nhận**; chưa ghi đã duyệt bản 08/12, giữ lastReviewed 2026-12-05 |
| Người nộp | Nguyễn Ngọc Trân |
| Phạm vi | Bản preview, chưa nghiệm thu production. Không phải điểm nghiệm thu V2.3, không tự chấm điểm tổng. |

## 1. Việc đã làm theo từng mục trong phiếu KD-30

### Mục 1 – Nội dung và ý định tìm kiếm

Yêu cầu: tách landing chuyển đổi PPF TP.HCM khỏi bài cẩm nang; giải thích gói, phạm vi dán và phụ phí ở gần CTA.

| Việc | Đã làm | Bằng chứng |
|---|---|---|
| Tách khỏi cẩm nang | Thêm dòng vai trò ở hero: "Đây là trang tư vấn và đặt lịch dán PPF tại TP.HCM. Kiến thức PPF, bảng giá đầy đủ và các hãng xe khác xem tại trang Dán PPF ô tô auto365.vn" (link https://auto365.vn/ppf-o-to). Trang không chứa bài kiến thức dài. | HTML `<p class="dn-role">…`; ảnh hero |
| Gói, phạm vi dán, phụ phí gần CTA | (a) Dòng tóm tắt ngay dưới nút gọi ở hero kèm link nhảy tới mục mới "Gói, phạm vi dán và phụ phí". (b) Mục mới đặt ngay trên khối CTA "Dán toàn xe hay từng phần?": 4 phạm vi dán phổ biến (đầu xe từ 7.200.000đ; thân xe từ 7.800.000đ; đi cao tốc từ 10.400.000đ; toàn xe từ 20.000.000đ, tạm tính AX G Series Sedan đã gồm VAT theo bảng giá dán lẻ trên auto365.vn/ppf-o-to), bảng theo hãng, danh sách phụ phí. (c) FAQ mới "Dán PPF có phụ phí nào ngoài giá niêm yết không?" (HTML + JSON-LD). | Ảnh mục mới 1280/375; HTML `#goi-pham-vi-phu-phi` |

- Hero 1280: ![hero 1280](anh-nop-lai-20261208/ppf-o-to-hcm-1280-hero-cta-goi.png)
- Hero 375: ![hero 375](anh-nop-lai-20261208/ppf-o-to-hcm-375-hero-cta-goi.png)
- Mục gói/phạm vi/phụ phí 1280: ![goi 1280](anh-nop-lai-20261208/ppf-o-to-hcm-1280-goi-pham-vi-phu-phi.png)
- Mục gói/phạm vi/phụ phí 375 (bảng cuộn ngang trong khung): ![goi 375](anh-nop-lai-20261208/ppf-o-to-hcm-375-goi-pham-vi-phu-phi.png)

### Mục 2 – SEO kỹ thuật và phân vai URL

Yêu cầu: kiểm CTA gọi/form trên mobile và chi nhánh nhận lead bằng quy trình test đã duyệt; không suy ra đã sẵn sàng chạy Ads từ demo.

| Việc | Kết quả | Bằng chứng |
|---|---|---|
| CTA gọi 1280 và 375 | Các nút gọi (hero, thẻ, band, khối địa chỉ, nút nổi "Gọi ngay") đều có href `tel:0365365365` (9 liên kết mỗi cỡ, kiểm bằng Puppeteer). | Ảnh CTA bên dưới |
| Form mở/đóng 1280 và 375 | Form popup mở được khi bấm CTA, đóng được bằng ×; trường: `fullname`, `phone`, `province`, `car_model`, `package_name` (dòng phim), `note`, `branch`, `consent` (+ honeypot). Không gửi lead thật khi kiểm. | Ảnh form bên dưới |
| Chi nhánh nhận lead và test routing | **Chờ IT.** `branch` = "Auto365.vn – Trụ Sở Chính (Hiệp Bình)". Test lead (`test:true`) từng CTA, chụp CRM, gọi thử 0365 365 365, xoá lead test là việc IT, đã ghi trong `docs/handoff/TIN_IT-ADS_camera-ppf-hcm-landing_20261205.md` (mục bổ sung 08/12/2026). Hồ sơ này không có log định tuyến. | Tin IT |
| Sẵn sàng chạy Ads | Chưa suy ra. Production chưa đăng (404 lúc kiểm 07/12); chờ IT đăng URL, canonical, sitemap, OG host chính, AdsBot, `/api/leads` + `generate_lead`. Preview giữ `noindex, follow`. | Mục 3 |

- CTA gọi 1280: ![cta 1280](anh-nop-lai-20261208/ppf-o-to-hcm-1280-cta-goi.png)
- CTA gọi 375: ![cta 375](anh-nop-lai-20261208/ppf-o-to-hcm-375-cta-goi.png)
- Form mở 1280: ![form 1280](anh-nop-lai-20261208/ppf-o-to-hcm-1280-form-mo.png)
- Form mở 375: ![form 375](anh-nop-lai-20261208/ppf-o-to-hcm-375-form-mo.png)

### Mục 3 – GEO, thực thể và nguồn kiểm chứng

Yêu cầu: giá, VAT, phụ phí, phạm vi và điều kiện bảo hành theo từng hãng; địa chỉ/đầu mối thật.

Nguồn: trang sản phẩm công khai auto365.vn (3M 50/100/150/200 Gloss, NKD Apex, NKD Apex Ultra, AX G Series, AX K Series Ver 2) và bảng giá dán lẻ https://auto365.vn/ppf-o-to, đối chiếu ngày 08/12/2026. Toàn bộ giá thẻ đã có trên trang khớp trang sản phẩm; không đổi giá, thông số, bảo hành.

| Dòng phim | Toàn xe Sedan / SUV / MPV (gồm phim, công, VAT) | Từng vị trí | Bảo hành và điều kiện (theo trang sản phẩm) |
|---|---|---|---|
| 3M PPF 50 Gloss | 38 / 44 / 51 triệu | chưa gồm VAT | 5 năm, theo điều kiện áp dụng của sản phẩm; có phiếu bảo hành |
| 3M PPF 100 Gloss | 69 / 76 / 84 triệu | chỉ báo giá trọn gói | 7 năm, như trên |
| 3M PPF 150 Gloss | 85 / 92 / 102 triệu | chưa gồm VAT | 10 năm, như trên |
| 3M PPF 200 Gloss | 102 / 110 / 122 triệu | chưa gồm VAT | 10 năm, như trên |
| NKD PPF Apex | 28 / 30 / 33 triệu | chưa gồm VAT | 3 năm theo điều kiện của NKD, tính từ ngày thi công; điều kiện và loại trừ giải thích trước khi xác nhận dán |
| NKD PPF Apex Ultra | 38 / 42 / 46 triệu | chưa gồm VAT | 5 năm, như trên |
| AX Film PPF G Series | 20 / 22 / 25 triệu | đã gồm VAT | 2,5 năm; trang sản phẩm ghi thêm gói bảo hành ố vàng 1 năm khi phim ố vàng đến cấp độ 3 |
| AX PPF K Series Ver 2 | 26,9 triệu (một mức giá) | đã gồm VAT | 5 năm; thời hạn, phạm vi, điều kiện ghi trên phiếu bảo hành |

| Việc | Đã làm | Bằng chứng |
|---|---|---|
| Giá, VAT | Bảng theo hãng trong mục mới; dòng VAT riêng cho từng vị trí (3M/NKD chưa gồm VAT, AX đã gồm); giữ nhãn VAT trên tiêu đề cột bảng từng vị trí. Giữ 3M 200 Gloss 102 triệu theo catalog. | `#goi-pham-vi-phu-phi`, `#gia-theo-vi-tri` |
| Phụ phí | Nêu: nhóm xe (SUV/MPV giá riêng); VAT dán từng vị trí; xử lý bề mặt khi sơn có xước/đã sửa/sơn yếu (báo sau khi kiểm tra xe, trước khi thi công; **chưa có bảng giá công khai nên không ghi số**); hư hỏng do va chạm, tai nạn thường không thuộc phạm vi bảo hành. | Mục mới; FAQ mới |
| Điều kiện bảo hành theo hãng | Cập nhật FAQ "Bảo hành PPF tính thế nào?" (HTML + JSON-LD): thời hạn theo mã, điều kiện theo 3M/NKD/AX. | FAQ `#faq` |
| Địa chỉ và đầu mối thật | Giữ: điểm nhận xe Auto365.vn – Trụ Sở Chính 4/4/1/7 Đường Số 3, P. Hiệp Bình (Maps 4/23A, cùng địa điểm); 3M Pro Shop & 3M Training Center 4/4/3/3 (không phải điểm nhận xe); giờ T2–T7 8:30–18:30; hotline 0365 365 365. | HTML + JSON-LD |
| Bỏ AX X Series | Trang không còn AX X Series Ver 2 (owner chốt 07/12; AX K Series Ver 2 giữ nguyên). | Bảng trên |
| Ảnh có nguồn | Thêm link "Xem ca thực tế →" cho 3 ảnh có tên xe trong alt: BMW 530i 3M 200 Gloss, Mazda CX-5 3M 50 Gloss, BMW 330i 3M 150 Gloss; mục "Xe thực tế" mỗi thẻ link bài gốc. | HTML `#vi-sao`, `#xe-thuc-te` |

### Mục 4 – Phạm vi xác nhận (U1/U2/U3 V2.3)

| Mục | Trạng thái | Bằng chứng / lý do |
|---|---|---|
| U1 – đúng bản, URL, phiên bản, ngày, người xác nhận | Có (trừ xác nhận bản 08/12) | Đầu phiếu; 08/12/2026; xác nhận của anh Hoàng cho bản 08/12 chưa có |
| U2 – bằng chứng theo từng mục | Có (phần web) | Bảng mục 1–3; ảnh 1280/375 trong `docs/ppf-o-to-hcm/anh-nop-lai-20261208/` |
| U3 – nghiệm thu | Chưa áp dụng cho production | Preview chưa đăng; mục chờ IT bên dưới. U3 R2 FINAL 04/12 (`PHIEU_U3_V23_LANDING_PPF_TPHCM_R2_FINAL_DA_DUYET_20261204.pdf`) là bản trước, không suy ra đạt cho bản này. |

## 2. Kiểm kỹ thuật ngày 08/12/2026 (Puppeteer, trang chạy local từ commit `18827519`)

| Kiểm | 1280 | 375 |
|---|---|---|
| `document.documentElement.scrollWidth` | 1280 | 375 (không tràn ngang) |
| JSON-LD `JSON.parse` | 1 khối, parse OK; `dateModified` = 2026-12-08 | giống |
| FAQ hiển thị so với JSON-LD (tiêu đề và câu trả lời) | 11/11 khớp (thêm 1 FAQ phụ phí) | 11/11 khớp |
| Dải thẻ dòng phim (3M/NKD/AX) | lưới | 1 hàng (tab nhiều thẻ cuộn ngang) |
| Số liên kết `tel:` | 9, đều `tel:0365365365` | 9, đều `tel:0365365365` |
| Form popup | mở và đóng được | mở và đóng được |
| Lỗi JS | 0 | 0 |

Trích JSON-LD: `"dateModified":"2026-12-08"`, `"lastReviewed":"2026-12-05"`, FAQ "Dán PPF có phụ phí nào ngoài giá niêm yết không?" có trong `FAQPage.mainEntity`.

## 3. Mục chờ IT / production

- Đăng https://auto365.vn/dan-ppf-o-to-tphcm trả 200; canonical, sitemap, OG host chính; bỏ `noindex` nếu organic; AdsBot.
- Chi nhánh nhận lead, test routing từng CTA, gọi thử hotline, `/api/leads` thật, `generate_lead` 1 lần, xoá lead test, xoá khối "Kiểm tra nội bộ".
- Chi tiết: `docs/handoff/TIN_IT-ADS_camera-ppf-hcm-landing_20261205.md`.

## 4. Chốt của owner ngày 08/12/2026

1. Phụ phí xử lý bề mặt sơn: giữ "báo phí sau khi kiểm xe", không ghi mức (trang đã ghi đúng như vậy, không đổi).
2. Bảo hành AX K Series Ver 2 và 3M: giữ nội dung theo trang SKU công khai auto365.vn, không thêm link ngoài. Đối chiếu lại 08/12/2026: K Series Ver 2 "5 năm" (còn hàng); 3M 50 Gloss 5 năm, 200 Gloss 10 năm "theo điều kiện áp dụng của sản phẩm" — khớp trang.
3. AX Film PPF G Series (kể cả gói ố vàng 1 năm): đã mở trang SKU https://auto365.vn/ax-film-ppf-g-series ngày 08/12/2026: còn hàng (schema InStock), Sedan 20.000.000đ / SUV 22.000.000đ / MPV 25.000.000đ, bảo hành 2,5 năm; phim ố vàng đến cấp độ 3 được thêm gói bảo hành ố vàng 1 năm. Landing ghi đúng như SKU nên giữ nguyên, không gỡ.
4. Landing Ads khu vực: giữ `noindex, follow`; cho AdsBot truy cập; nếu sau này chạy organic thì IT bỏ noindex (đã ghi trong tin IT).
5. Còn mở: 3 link "Xem ca thực tế" chờ anh Hoàng xác nhận cùng bản 08/12.

## 5. Ghi chú

Người duyệt: anh Đặng Minh Hoàng đã duyệt bản 05/12/2026 (theo xác nhận của owner; không chữ ký). Bản 08/12/2026 chờ anh Hoàng xác nhận; chưa có phiếu U3 08/12 cho PPF. Hồ sơ này không kết luận điểm V2.3, chỉ nộp bằng chứng bổ sung.

Commit 08/12 (chốt owner): sửa khối Kiểm tra nội bộ (ghi chờ xác nhận bản 08/12, giữ noindex); đồng bộ hồ sơ này, HANDOFF và tin IT (xem `git log -- docs/ppf-o-to-hcm/`).
