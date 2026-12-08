# Phiếu duyệt U3 V2.3 | Landing Camera hành trình TP.HCM (landing Ads khu vực) | bản 08/12/2026

**08/12/2026 | PASS – ĐÃ DUYỆT – ĐÃ ĐÓNG PREVIEW**

## I. Thông tin hồ sơ

| Hạng mục | Nội dung |
|---|---|
| Preview | https://preview-365group.pages.dev/camera-hanh-trinh-hcm/ |
| Preview đối chiếu | https://manhcuong365group.github.io/preview-365group/camera-hanh-trinh-hcm/?v=27 |
| Production dự kiến | https://auto365.vn/camera-hanh-trinh-tphcm (chưa đăng) |
| Phạm vi | Landing Ads khu vực; nghiệm thu preview |
| Căn cứ | Phiếu KD-26 nộp lại 08/12/2026 (HO-SO-NOP-LAI-KD-26-20261208) và rà Codex 08/12/2026: phần web đạt |
| Kiểm duyệt kỹ thuật | Nguyễn Quang Đạo; lastReviewed: 2026-12-08 |
| Revision | dateModified: 2026-12-08; commit bản duyệt 09d2d07a |

## II. Đối chiếu dữ liệu build

| Hạng mục | Kết quả |
|---|---|
| Giá sản phẩm | 12/12 thẻ giá khớp trang SKU auto365.vn (đối chiếu 08/12/2026) |
| Ca thực tế | 4/4 ảnh có tên xe gắn link ca gốc; mục Xe thực tế: thẻ link bài gốc |
| Hotline | 9/9 liên kết tel:0365365911 |
| FAQ | 10/10 FAQ hiển thị khớp JSON-LD; JSON-LD parse OK |
| Hiển thị | 1280 và 375: không tràn ngang; lỗi JS: 0 |
| Form | Popup mở/đóng được; POST /api/leads; routing CRM chờ IT |

## III. Nghiệm thu 12 tiêu chí V2.3

| Mã | Nội dung đối chiếu | Kết quả |
|---|---|---|
| C1 | Dữ kiện và claim: giá 12/12 thẻ khớp trang SKU | PASS – ĐÃ ĐÓNG |
| C2 | Hỗ trợ chọn kênh 1/2/3, FAQ giá gồm gì | PASS – ĐÃ ĐÓNG |
| C3 | Nội dung hữu ích, tự nhiên | PASS – ĐÃ ĐÓNG |
| S1 | Intent landing Ads khu vực; link về hub camera | PASS – ĐÃ ĐÓNG |
| S2 | SEO on-page: canonical, JSON-LD, FAQ 10/10 | PASS – ĐÃ ĐÓNG |
| S3 | Liên kết và triển khai trong phạm vi preview | PASS – ĐÃ ĐÓNG |
| G1 | Trả lời và truy nguyên: mỗi ca link bài gốc | PASS – ĐÃ ĐÓNG |
| G2 | Giới hạn claim, không dùng từ tuyệt đối | PASS – ĐÃ ĐÓNG |
| G3 | Nguồn và kiểm duyệt: anh Đạo, xác nhận owner 08/12 | PASS – ĐÃ ĐÓNG |
| U1 | Desktop 1280 px, mobile 375 px: không tràn ngang | PASS – ĐÃ ĐÓNG |
| U2 | CTA: 9/9 tel:0365365911; form mở/đóng | PASS – ĐÃ ĐÓNG |
| U3 | Hồ sơ KD-26 và phiên bản 08/12/2026 | PASS – ĐÃ ĐÓNG |

## IV. Xác nhận hoàn tất

U1, U2, U3: ĐÃ KIỂM TRA VÀ HOÀN TẤT PHẦN WEB. Kết quả ghi nhận theo phiếu KD-26 nộp lại và rà Codex 08/12/2026.

Không chấm điểm production trong nghiệm thu preview.

## V. Bàn giao IT – giai đoạn production

| Mã | Yêu cầu triển khai |
|---|---|
| PROD-01 | Mở route HTTP 200 tại https://auto365.vn/camera-hanh-trinh-tphcm; đồng bộ canonical, og:url, JSON-LD và breadcrumb. |
| PROD-02 | Thêm URL vào sitemap Auto365.vn. |
| PROD-03 | Phục vụ og:image trên host chính auto365.vn và cập nhật URL ảnh. |
| PROD-04 | Giữ noindex, follow vì là landing Ads khu vực (owner chốt 08/12); cho AdsBot-Google truy cập; chạy organic thì bỏ noindex. |
| PROD-05 | Đối soát form với POST /api/leads; chỉ báo thành công khi trả {"success": true}; generate_lead ghi đúng 1 lần. |
| PROD-06 | Định tuyến CRM: test:true từng CTA về Trụ Sở Chính (Hiệp Bình), gọi thử 0365 365 911, xoá lead test. |
| PROD-07 | Xoá khối Kiểm tra nội bộ (chỉ hiện trên preview) khi lên production. |

## VI. Kết luận

**PASS – ĐÃ DUYỆT – ĐÃ ĐÓNG TOÀN BỘ TRONG PHẠM VI PREVIEW**

Bảy hạng mục production được bàn giao IT, không tính là lỗi preview. Phiếu không xác nhận đã deploy production.

## VII. Xác nhận chính thức

- Nguyễn Quang Đạo – Kỹ thuật: ĐÃ DUYỆT.
- Ngọc Trân – SEO: ĐÃ KIỂM TRA VÀ XÁC NHẬN PASS.
- Ghi nhận theo xác nhận của owner ngày 08/12/2026, không chữ ký.

Bản PDF: `auto365/camera-hanh-trinh-hcm/phieu-duyet/PHIEU_U3_LANDING_CAMERA_HCM_V23_20261208.pdf`.
