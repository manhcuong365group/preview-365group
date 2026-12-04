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
