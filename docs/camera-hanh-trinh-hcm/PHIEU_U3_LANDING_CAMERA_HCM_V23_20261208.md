# Phiếu nghiệm thu U3 V2.3 | Landing Camera hành trình TP.HCM | bản 08/12/2026

**Kết luận: PASS phần preview, bản 08/12/2026. ĐÃ DUYỆT bản 08/12/2026, anh Nguyễn Quang Đạo, theo xác nhận của owner, không chữ ký.**

## I. Thông tin hồ sơ

| Hạng mục | Nội dung |
|---|---|
| Trang | Lắp camera hành trình ô tô tại TP.HCM (landing Ads khu vực) |
| Phiên bản | HTML cập nhật 08/12/2026 (dateModified = 2026-12-08, lastReviewed = 2026-12-08) |
| Phạm vi | Nghiệm thu bản preview, không chấm production, không quy đổi điểm /100 |
| URL production dự kiến | https://auto365.vn/camera-hanh-trinh-tphcm (chưa đăng) |
| Người duyệt | Anh Nguyễn Quang Đạo, duyệt bản sửa 08/12/2026 (KD-26) theo xác nhận của owner, không chữ ký |
| Người nộp | Nguyễn Ngọc Trân |
| Hồ sơ liên quan | HO-SO-NOP-LAI-KD-26-20261208 (.md và PDF); phiếu U3 trước: PHIEU_U3_LANDING_CAMERA_HCM_V23_C1_U1_CAP_NHAT_20261204.pdf (04/12, không suy ra cho bản này) |

## II. Quyết định của owner ngày 08/12/2026 áp dụng cho bản này

| Mã | Nội dung | Cách thể hiện trên trang |
|---|---|---|
| OW-1 | Giá, mô tả, bảo hành lấy theo trang SKU công khai auto365.vn; không thêm link ngoài | Giữ nguyên bảng giá đã đối chiếu 08/12/2026; không đổi giá |
| OW-2 | Landing Ads khu vực: giữ `noindex, follow` | Meta robots giữ nguyên; ghi cho IT: để AdsBot truy cập, sau này chạy organic thì bỏ noindex (xem tin IT) |
| OW-3 | Anh Nguyễn Quang Đạo đã duyệt bản sửa 08/12 (KD-26) | Khối Kiểm tra nội bộ ghi ĐÃ DUYỆT bản 08/12/2026; dòng Kiểm duyệt trên trang và `lastReviewed` = 08/12/2026 |

## III. Kiểm tra bản 08/12/2026 (Puppeteer, chạy local)

| Kiểm | 1280 | 375 |
|---|---|---|
| `document.documentElement.scrollWidth` | 1280 | 375 (không tràn ngang) |
| JSON-LD `JSON.parse` | 1 khối, parse OK | 1 khối, parse OK |
| `lastReviewed` / `dateModified` | 2026-12-08 / 2026-12-08 | giống |
| FAQ hiển thị so với JSON-LD | 10/10 khớp tiêu đề và câu trả lời | 10/10 khớp |
| Lỗi JS | 0 | 0 |
| Khối Kiểm tra nội bộ | hiện trên localhost/preview, ghi ĐÃ DUYỆT bản 08/12/2026 | giống |

## IV. Ma trận V2.3 (phần web trên preview)

| Mã | Tiêu chí | Trạng thái |
|---|---|---|
| C1 | Chính xác dữ kiện | PASS: giá 12 thẻ khớp trang SKU (đối chiếu 08/12/2026), không đổi giá |
| C2 | Hỗ trợ quyết định | PASS: tab 1/2/3 kênh, FAQ chọn kênh, giá gồm gì |
| C3 | Hữu ích, tự nhiên | PASS mã nguồn |
| S1 | Intent và phân vai URL | PASS phần preview: landing Ads khu vực, có link về hub camera hành trình |
| S2 | SEO on-page | PASS: canonical trỏ URL production, JSON-LD parse OK |
| S3 | Liên kết và triển khai | Chờ IT: URL production 404, sitemap, OG host chính |
| G1 | Trả lời và truy nguyên | PASS: mỗi ca link bài gốc trên auto365.vn |
| G2 | Giới hạn bằng chứng | PASS: không dùng từ claim quá |
| G3 | Nguồn và kiểm duyệt | PASS: anh Đạo duyệt bản 08/12, theo xác nhận owner |
| U1 | Hiển thị đa thiết bị | PASS: scrollWidth 1280/375 |
| U2 | Tương tác và CTA | PASS phần web: 9 liên kết `tel:0365365911`, form mở/đóng; test routing lead chờ IT |
| U3 | Hồ sơ và phiên bản | PASS: phiếu này, hồ sơ KD-26, tin IT cập nhật 08/12/2026 |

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
