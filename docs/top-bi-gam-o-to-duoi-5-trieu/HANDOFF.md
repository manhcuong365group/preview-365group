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
