# Phiếu nghiệm thu U3 V2.3 | Landing Dán PPF ô tô TP.HCM | bản 08/12/2026

**Kết luận: PASS phần preview, bản 08/12/2026. ĐÃ DUYỆT bản 08/12/2026, anh Đặng Minh Hoàng, theo xác nhận của owner, không chữ ký.**

## I. Thông tin hồ sơ

| Hạng mục | Nội dung |
|---|---|
| Trang | Dán PPF ô tô tại TP.HCM (landing Ads khu vực) |
| Phiên bản | HTML cập nhật 08/12/2026 (dateModified = 2026-12-08, lastReviewed = 2026-12-08) |
| Phạm vi | Nghiệm thu bản preview, không chấm production, không quy đổi điểm /100 |
| URL production dự kiến | https://auto365.vn/dan-ppf-o-to-tphcm (chưa đăng) |
| Người duyệt | Anh Đặng Minh Hoàng, duyệt bản 08/12/2026 (KD-30) theo xác nhận của owner, không chữ ký |
| Người nộp | Nguyễn Ngọc Trân |
| Hồ sơ liên quan | HO-SO-NOP-LAI-KD-30-20261208 (.md và PDF); phiếu U3 trước: PHIEU_U3_V23_LANDING_PPF_TPHCM_R2_FINAL_DA_DUYET_20261204.pdf (04/12, không suy ra cho bản này) |

## II. Quyết định của owner ngày 08/12/2026 áp dụng cho bản này

| Mã | Nội dung | Cách thể hiện trên trang |
|---|---|---|
| OW-1 | Phụ phí xử lý bề mặt sơn: giữ "báo phí sau khi kiểm xe", không ghi mức | Mục "Gói, phạm vi dán và phụ phí" và FAQ phụ phí giữ nguyên |
| OW-2 | Bảo hành AX K Series Ver 2 và 3M theo trang SKU công khai auto365.vn, không thêm link ngoài | Đối chiếu 08/12: K Ver 2 5 năm; 3M 50 Gloss 5 năm, 200 Gloss 10 năm; khớp |
| OW-3 | AX Film PPF G Series (kể cả gói ố vàng 1 năm): SKU còn bán thì giữ, ghi đúng SKU | SKU còn hàng (08/12): 20/22/25 triệu, 2,5 năm, ố vàng cấp độ 3 thêm 1 năm; trang ghi đúng như vậy, giữ |
| OW-4 | Landing Ads khu vực: giữ `noindex, follow` | Meta robots giữ nguyên; tin IT ghi cho AdsBot truy cập, chạy organic thì bỏ noindex |
| OW-5 | Anh Đặng Minh Hoàng đã duyệt bản 08/12 | Khối Kiểm tra nội bộ ghi ĐÃ DUYỆT bản 08/12/2026; dòng Kiểm duyệt và `lastReviewed` = 08/12/2026 |

## III. Kiểm tra bản 08/12/2026 (Puppeteer, chạy local)

| Kiểm | 1280 | 375 |
|---|---|---|
| `document.documentElement.scrollWidth` | 1280 | 375 (không tràn ngang) |
| JSON-LD `JSON.parse` | 1 khối, parse OK | 1 khối, parse OK |
| `lastReviewed` / `dateModified` | 2026-12-08 / 2026-12-08 | giống |
| FAQ hiển thị so với JSON-LD | 11/11 khớp tiêu đề và câu trả lời | 11/11 khớp |
| Lỗi JS | 0 | 0 |
| Khối Kiểm tra nội bộ | hiện trên localhost/preview, ghi ĐÃ DUYỆT bản 08/12/2026, có link phiếu | giống |

## IV. Ma trận V2.3 (phần web trên preview)

| Mã | Tiêu chí | Trạng thái |
|---|---|---|
| C1 | Chính xác dữ kiện | PASS: giá, bảo hành khớp trang SKU (08/12/2026), không đổi giá |
| C2 | Hỗ trợ quyết định | PASS: bảng giá toàn xe theo hãng, giá từng vị trí có nhãn VAT, phụ phí |
| C3 | Hữu ích, tự nhiên | PASS mã nguồn |
| S1 | Intent và phân vai URL | PASS phần preview: landing Ads khu vực, có link về hub Dán PPF ô tô |
| S2 | SEO on-page | PASS: canonical trỏ URL production, JSON-LD parse OK |
| S3 | Liên kết và triển khai | Chờ IT: URL production 404, sitemap, OG host chính |
| G1 | Trả lời và truy nguyên | PASS: mỗi ca link bài gốc trên auto365.vn |
| G2 | Giới hạn bằng chứng | PASS: phụ phí xử lý bề mặt không ghi mức vì chưa có bảng giá công khai |
| G3 | Nguồn và kiểm duyệt | PASS: anh Hoàng duyệt bản 08/12, theo xác nhận owner |
| U1 | Hiển thị đa thiết bị | PASS: scrollWidth 1280/375 |
| U2 | Tương tác và CTA | PASS phần web: 9 liên kết `tel:0365365365`, form mở/đóng; test routing lead chờ IT |
| U3 | Hồ sơ và phiên bản | PASS: phiếu này, hồ sơ KD-30, HANDOFF, tin IT cập nhật 08/12/2026 |

## V. Hạng mục tách riêng khi production (IT)

| Hạng mục | Thời điểm |
|---|---|
| HTTP 200 URL production, canonical, sitemap | Khi public |
| `noindex`: giữ cho landing Ads; chạy organic thì IT bỏ | Khi public |
| AdsBot-Google truy cập được | Khi public |
| OG ảnh và URL trên host chính | Khi public |
| `/api/leads` thật, test routing từng CTA, `generate_lead` đúng 1 lần, xoá lead test | Khi public |
| Xoá khối Kiểm tra nội bộ | Khi public |

Không tính các điều kiện production vào lỗi preview.

## VI. Quyết định nghiệm thu

**PASS phần preview, bản 08/12/2026.** Giữ nguyên thiết kế. Không quy đổi điểm /100. Việc còn lại thuộc IT/production như mục V.
