# Tin gửi IT / Ads — Đăng 2 landing Ads TP.HCM lên production (05/12/2026)

> Bản nháp, chưa gửi. Người gửi tự duyệt trước khi gửi.

**Gửi:** IT, Ads
**Chủ đề:** Đăng 2 landing Ads TP.HCM (camera hành trình, dán PPF) lên auto365.vn

Chào IT và Ads,

Hai landing dưới đây đã qua phần kiểm trên preview. Nội dung, giá, địa chỉ, giờ mở cửa đã chốt. Nhờ IT/Ads làm các việc sau để chạy Ads.

| Trang | File nguồn | Preview | URL production cần đăng |
|---|---|---|---|
| Camera hành trình TP.HCM | `auto365/camera-hanh-trinh-hcm/index.html` | https://manhcuong365group.github.io/preview-365group/camera-hanh-trinh-hcm/ | https://auto365.vn/camera-hanh-trinh-tphcm |
| Dán PPF ô tô TP.HCM | `auto365/ppf-o-to-hcm/index.html` | https://manhcuong365group.github.io/preview-365group/ppf-o-to-hcm/ | https://auto365.vn/dan-ppf-o-to-tphcm |

Lúc kiểm 04/12, cả hai URL production đều trả 404. Canonical trong file đã trỏ sẵn về hai URL trên.

## Việc cần làm (P0)

1. **Đăng 2 URL production** trả HTTP 200, đúng đường dẫn ở bảng trên.
2. **Index/noindex:** preview đang để `noindex, follow`. Nếu chạy organic thì bỏ noindex trên production. Nếu chỉ chạy Ads thì báo lại để thống nhất.
3. **Sitemap:** thêm cả 2 URL vào sitemap.
4. **OG:** `og:url` và `og:image` trỏ về host chính auto365.vn, không để host GitHub Pages. Ảnh OG phải mở được công khai.
5. **Form → `/api/leads`:** nối form với `/api/leads` thật.
   - Chỉ báo thành công khi API trả `{"success": true}`.
   - Giữ trong lead: model camera (trang camera), giá, cơ sở Trụ Sở Chính.
   - Ô Khu vực dùng tên quận/huyện cũ (nhãn "trước 07/2025") để dữ liệu lead giữ nguyên, không đổi.
6. **Tracking:** bắn sự kiện `generate_lead` **đúng 1 lần** cho mỗi lần gửi form thành công (không bắn khi lỗi, không bắn trùng khi bấm lại hoặc khi vừa gửi vừa chuyển trạng thái).
7. **AdsBot-Google:** đảm bảo truy cập được hai URL. robots.txt không chặn, không bắt đăng nhập, không chặn theo IP/User-Agent, không redirect vòng.
8. **Dọn lead test:** xoá các lead test đã gửi khi kiểm preview và lead test khi nghiệm thu trên URL thật.

## Lưu ý riêng trang camera

- Preview đang viết cứng 14 thẻ sản phẩm (giá chốt 27/11/2026). Production nên lấy từ danh mục camera auto365.vn, chia tab 1/2/3 kênh theo thuộc tính số kênh, **render phía server**, có cờ ẩn/hiện từng mẫu. Giá/tên/link đồng bộ với trang sản phẩm. Nếu render động, dòng "Giá niêm yết … (cập nhật dd/mm/yyyy)" lấy theo ngày cập nhật catalog.
- Hotline: số chính Trụ Sở Chính 0365 365 365. Số tư vấn camera 0365 365 911 là `contactPoint` riêng, giữ nguyên.

## Lưu ý riêng trang PPF

- Hotline trang PPF là 0365 365 365.
- Giữ nguyên giá đã chốt (3M PPF 200 Gloss 102 triệu theo catalog). Không tự đổi.
- Điểm nhận xe PPF: Trụ Sở Chính 4/4/1/7 (không phải 4/4/3/3 Training Center).

## Tiêu chí kiểm nhận (sau khi đăng)

| # | Kiểm | Đạt khi |
|---|---|---|
| 1 | GET 2 URL production | HTTP 200, không redirect lạ |
| 2 | Canonical | Tự trỏ đúng URL production của từng trang |
| 3 | Robots meta | Không còn `noindex` (nếu chạy organic) |
| 4 | Sitemap | Có cả 2 URL |
| 5 | OG | `og:url`, `og:image` thuộc host auto365.vn; ảnh mở được |
| 6 | robots.txt / AdsBot | AdsBot-Google lấy được 2 URL (không bị chặn) |
| 7 | Gửi form thật | API trả `{"success": true}`, lead vào CRM đủ trường, hiện thông báo thành công; lỗi API thì không báo thành công |
| 8 | `generate_lead` | Mỗi lần gửi thành công đúng 1 sự kiện (kiểm bằng DebugView/Tag Assistant); gửi lỗi thì 0 |
| 9 | Mobile 375px | Không tràn ngang (`scrollWidth === 375`) |
| 10 | Nhất quán nội dung | Camera: giá thẻ = giá trang sản phẩm, 6 FAQ hiển thị = JSON-LD. PPF: FAQ hiển thị = JSON-LD |
| 11 | Dọn dữ liệu | Lead test đã xoá trong CRM |

Sau khi IT báo đã đăng, bên em kiểm lại canonical và gửi reviewer chấm lần cuối (S1/S3/U2/U3).

Tài liệu tham chiếu: `docs/handoff/HANDOFF_camera-ppf-hcm-landing_20261205.md`, `docs/camera-hanh-trinh-hcm/Phieu_duyet_camera-hanh-trinh-hcm.md`, `docs/ppf-o-to-hcm/Phieu_duyet_ppf-o-to-hcm.md`.
