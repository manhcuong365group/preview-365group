# Yêu cầu IT & Media · Trang camera hành trình VinFast

Trang preview đã hoàn thiện và được anh Nguyễn Quang Đạo duyệt kỹ thuật (05/12/2026). Còn các việc dưới đây thuộc IT và Media để đưa lên production.

Preview: https://preview-365group.pages.dev/camera-hanh-trinh-vinfast/
URL production dự kiến: https://auto365.vn/camera-hanh-trinh/vinfast (hiện đang 404)

## 1. IT (ưu tiên P0 → P1)

1. **P0 – Mở route** `auto365.vn/camera-hanh-trinh/vinfast` trả 200 và cho phép index. Canonical, `og:url`, JSON-LD và breadcrumb phải trùng đúng URL này.
2. **P0 – Thêm URL vào sitemap** của auto365.vn.
3. **P0 – Link từ trang hub** `/camera-hanh-trinh` tới trang VinFast.
4. **P0 – Bỏ `noindex,nofollow`** khi lên production (bản preview đang để noindex).
5. **P0 – Phục vụ `og:image` trên host auto365.vn.** Hiện og:image trỏ về `preview-365group.pages.dev`. Khi route trả 200, báo lại để đổi og:image sang `https://auto365.vn/camera-hanh-trinh/vinfast/hinh/<ảnh>` rồi build lại.
6. **P1 – Đối soát 2 form với endpoint thật trên production** (`POST /api/leads`, chỉ báo thành công khi trả `{"success": true}`; phải lưu được dòng xe và nhu cầu):
   - `form_id` = `camera_vinfast` (form cạnh lưới xe)
   - `form_id` = `camera_vinfast_popup` (popup "Nhận báo giá")

## 2. Media (ưu tiên P1 → P2)

1. **P1 – Video VinFast thật** (lắp camera hành trình trên xe VinFast): sẽ đưa lên đầu khối video. Hiện các clip không phải VinFast đang gắn nhãn "Minh họa trên xe khác". File HANDOFF chưa ghi yêu cầu kích thước/định dạng video; gửi link YouTube hoặc file gốc, bên dựng trang sẽ nhúng.
2. **P2 – Ảnh thật cho thẻ thứ 4 mục "Vì sao"** (hiện là ảnh render AI VF6 trước mặt tiền Auto365): thay bằng ảnh chi nhánh thật. HANDOFF chưa ghi kích thước/định dạng; đề xuất ảnh ngang, WebP, theo cùng tỉ lệ với ảnh đang dùng trên thẻ.

Cần xong ảnh thật này trước khi lên production.
