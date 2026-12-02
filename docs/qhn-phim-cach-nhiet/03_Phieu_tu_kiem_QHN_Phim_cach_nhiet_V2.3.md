# 03 — Phiếu tự kiểm: QHN – Phim cách nhiệt ô tô Vĩnh Yên (V2.3)

| Mục | Giá trị |
|---|---|
| URL preview | https://preview-365group.pages.dev/qhn-phim-cach-nhiet/ |
| Vai trò | Khối nội dung SEO đặt **dưới** phần hero + sản phẩm của trang https://quanhanoi-demo.pages.dev/phim-cach-nhiet (trang chủ đã có H1 "Phim cách nhiệt") |
| Canonical | Đang trỏ URL preview — đổi sang URL production của QHN khi ghép |
| Robots | `noindex,nofollow` (preview) — gỡ khi đăng |
| Bản kiểm (SHA-256) | `8a625822413f085832307f28ac7a4414c3612bc85b0d86bc53e33d2e7558549e` (file `auto365/qhn-phim-cach-nhiet/index.html`, bản 02/12/2026) |
| Nguồn | File `QHN_Phim_Cach_Nhiet_Vinh_Yen_V19_Compact_Premium.html` (01/12/2026), đã chỉnh trên preview |
| Kiểm duyệt nội dung | **Chưa có** — chờ QHN chỉ định |
| Chuẩn | V2.3; ngưỡng: Tổng ≥95 · SEO ≥28,50/30 · GEO ≥23,75/25 |
| Lưu ý | Điểm tự chấm của team |

## 1. Đã chỉnh trên preview (01/12/2026)

| Việc | Commit |
|---|---|
| Đưa lên preview | `151e298b` |
| Bỏ ghi chú nội bộ/demo; sửa câu trỏ "phía trên Hub"; meta title/description; canonical; JSON-LD (AutoRepair, WebPage, BreadcrumbList, FAQPage 6 câu khớp FAQ hiển thị) | `5889542f` |
| Đổi URL → `/qhn-phim-cach-nhiet/` | `5183fc35` |
| Bỏ hero và header (trang chủ QHN đã có); không đặt H1 trong khối | `fef718b7`, `423adf54`, `76c08669` |
| Đoạn văn dùng hết chiều ngang; gọn mục vị trí kính (bỏ 2 lớp trùng) | `25e9b828`, `fab59c9a` |
| Bộ chọn nhanh chuyển lên cạnh ảnh, chia 1:1, chiều cao cố định (desktop 574px; 375px 781px; 320px 846–848px) | `85e07040`, `da3deac6`, `e06efc0b` |
| Gộp mục "Chọn theo nhu cầu" vào "So sánh phim" | `f058a754` |
| Thêm Open Graph + Twitter card, ảnh `hinh/og-image.webp` (836×471, ảnh minh họa) | commit của phiếu này |
| Bảng giá: thay bảng hạng mục bằng bảng giá 3M 06/2026 (6 gói trọn xe theo nhóm Minicar/Sedan/SUV-MPV + giá dán lẻ từng vị trí kính), lấy nguyên từ trang /phim-cach-nhiet-o-to/vinfast | 02/12/2026 |

## 2. Tự chấm 02/12/2026

| Mã | Tiêu chí | Điểm | Căn cứ |
|---|---|---:|---|
| C1 | Chính xác, nhất quán | 8,8/10 | Bảng giá 3M 06/2026 (6 gói trọn xe + giá lẻ) lấy nguyên từ trang phim VinFast auto365 đã được KD xác nhận 20/11; chưa có thông số VLT/TSER theo mã |
| C2 | Đầy đủ theo vai trò | 7,5/10 | Có giá + mã phim theo vị trí kính; chưa có ca thi công thật |
| C3 | Tự nhiên, hữu ích | 8,5/10 | Bộ chọn nhanh, bảng VLT/TSER/UV, lưu ý HUD/ADAS/kính nóc; đã bỏ trùng lặp |
| | **Content** | **24,8/30** | |
| S1 | Intent và URL | 8,5/10 | "Phim cách nhiệt ô tô Vĩnh Yên"; URL ngắn |
| S2 | On-page | 8,0/10 | JSON-LD hợp lệ, canonical, OG/Twitter; H1 do trang chủ QHN đảm nhận |
| S3 | Liên kết, triển khai | 6,5/10 | Chỉ link nội trang, Maps, Zalo; chưa link sản phẩm/bài QHN |
| | **SEO** | **23,0/30** | Chưa qua 28,5 |
| G1 | Trả lời rõ | 8,5/10 | 6 FAQ, 3 bước tư vấn, thông tin địa phương |
| G2 | Lập luận, giới hạn | 8,5/10 | Điều kiện theo kính/thiết bị; "không lấy kết quả làm khuyến nghị cuối cùng" |
| G3 | Nguồn, truy nguyên | 1,5/5 | Chưa có người duyệt, ngày cập nhật, nguồn thông số |
| | **GEO** | **18,5/25** | Chưa qua 23,75 |
| U1 | Đa thiết bị | 4,5/5 | 320/375/1280 px không tràn ngang; chưa test máy thật |
| U2 | Tương tác, lead | 3,0/5 | Bộ chọn điền sẵn form → Zalo; chưa có API lead |
| U3 | Bàn giao | 2,0/5 | Có phiếu này + SHA; chưa có hồ sơ nguồn |
| | **UX** | **9,5/15** | |
| | **Tổng** | **≈75,8/100** | **Chưa đạt** — chưa qua 3 ngưỡng |

## 3. Việc còn mở — cần QHN cung cấp

| # | Cần gửi | Đóng tiêu chí | Ước tác động |
|---|---|---|---|
| 1 | ~~Bảng giá + mã phim~~ — đã dùng bảng giá 3M trên auto365 (user chốt 02/12/2026); còn: QHN xác nhận áp dụng đúng giá này tại cửa hàng | C1 | +0,5 |
| 2 | Người duyệt nội dung + ngày duyệt; tài liệu kỹ thuật mã phim (VLT/TSER) | G3 | +3 |
| 3 | 2–3 ca thi công thật có ảnh; ảnh mặt tiền cửa hàng | C2, G2, G3 | +3 |
| 4 | URL trang sản phẩm/bài phim của QHN | S3 | +2 |
| 5 | Cách nhận lead (giữ Zalo hay API riêng) | U2 | +1 |
| 6 | Xác nhận khung ghép: canonical production, gỡ noindex | S2 | +0,5 |
| 7 | Test điện thoại thật sau khi ghép | U1 | +0,5 |
