# PHIẾU XÁC NHẬN

## 1. Thông tin trang

- **Tên trang:** Camera hành trình theo dòng xe VinFast
- **Preview:** https://preview-365group.pages.dev/camera-hanh-trinh-vinfast/
- **URL production dự kiến (canonical):** https://auto365.vn/camera-hanh-trinh/vinfast
- **Trạng thái URL production tại thời điểm lập phiếu:** Chưa lên production; URL hiện trả 404.
- **Ngày đối chiếu build:** 05/12/2026
- **Người duyệt kỹ thuật được ghi trong build:** Nguyễn Quang Đạo (`lastReviewed`: 2026-12-05)

## 2. Số liệu đối chiếu từ build hiện tại

- 14 dòng xe VinFast.
- 12 ca lắp đặt thực tế: VF 3 có 5 ca, VF 7 chưa có ca, EC Van có 1 ca.
- 4 nhóm hướng dẫn kiểm tra xe.
- 3 video YouTube hiện có (các clip không phải VinFast được gắn nhãn minh họa trên xe khác).
- 1 `OfferCatalog` với 8 mục ưu đãi sản phẩm.
- 5 câu hỏi thường gặp trong phần hiển thị và `FAQPage`.
- Hai form dùng `POST /api/leads`, với `form_id` `camera_vinfast` và `camera_vinfast_popup`.
- `dateModified` và `lastReviewed` trong build: `2026-12-05`.

## 3. Hạng mục đã hoàn tất trên preview

- Trang Camera hành trình VinFast đã được dựng tại đường dẫn preview nêu trên.
- Nội dung, cấu trúc SEO/GEO, JSON-LD, breadcrumb, FAQ, nhóm xe, ca lắp đặt, sản phẩm và hai form đã có trong build hiện tại.
- Đã kiểm tra hiển thị desktop 1280 px và mobile 375 px: không tràn ngang.
- Đã kiểm tra luồng chọn xe: VF 3 hiển thị 5 ca, VF 7 báo chưa có ca, EC Van hiển thị 1 ca; popup đồng bộ dòng xe.
- Media: **đã duyệt toàn bộ theo xác nhận của owner**.

## 4. Hạng mục IT còn chờ trước khi lên production

1. **Mở route** `https://auto365.vn/camera-hanh-trinh/vinfast` trả HTTP 200 và cho phép index; canonical, `og:url`, JSON-LD và breadcrumb phải dùng đúng URL này.
2. **Thêm URL vào sitemap** của `auto365.vn`.
3. **Thêm link từ trang hub** `/camera-hanh-trinh` tới trang VinFast.
4. **Bỏ `noindex,nofollow`** khi đưa lên production.
5. **Phục vụ `og:image` trên host `auto365.vn`** và cập nhật `og:image` sang URL production tương ứng; hiện ảnh còn trỏ về `preview-365group.pages.dev`.
6. **Đối soát 2 form với endpoint thật trên production** (`POST /api/leads`), xác nhận chỉ báo thành công khi trả `{"success": true}` và lưu được dòng xe cùng nhu cầu, gồm:
   - `camera_vinfast` — form cạnh lưới xe;
   - `camera_vinfast_popup` — popup “Nhận báo giá”.

Phiếu này xác nhận phạm vi và trạng thái đối chiếu nêu trên; không xác nhận việc deploy production. Việc ký và ghi ngày do người duyệt thực hiện.

## 5. Xác nhận

- **Người duyệt:** ____________________________________

- **Chữ ký:** _________________________________________

- **Ngày:** ____ / ____ / ______
