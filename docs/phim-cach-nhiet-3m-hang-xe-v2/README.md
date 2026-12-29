# Khung trang "Phim cách nhiệt 3M cho xe <Hãng>" – V2

Dựng lại trang preview `auto365/3m.365group.com.vn/phim-cach-nhiet-3m-vinfast-v2/` từ dữ liệu, để sau này nhân bản sang hãng khác.

```
node docs/phim-cach-nhiet-3m-hang-xe-v2/build.mjs vinfast                 # preview: noindex + khối Duyệt nội bộ
node docs/phim-cach-nhiet-3m-hang-xe-v2/build.mjs vinfast --cms <thư mục>  # CMS: bỏ noindex, bỏ khối duyệt, chép ảnh
```

## Phần dùng chung (không sửa khi nhân bản)
- `shared.mjs`: hotline, logo, link trang thông số/đại lý/bảo hành, thông số 12 mã, 6 gói + giá (giữ nguyên như V2), nhu cầu của công cụ chọn phim, danh sách tỉnh.
- `page.css`, `page.js`: giao diện và script (lọc xe, công cụ chọn phim, tìm đại lý).
- Thứ tự khối: hero → chọn xe → công cụ chọn phim → xe đã dán → bảng giá + mã nên xem trước → lưu ý kính → đại lý → FAQ → nguồn → (Duyệt nội bộ, chỉ preview).

## Phần riêng từng hãng (`brands/<hãng>.mjs`)
Viết mới toàn bộ, không đổi tên hãng trên câu cũ:
- title, meta, h1, lead; ảnh hero (có width/height).
- Danh sách xe: nhóm tab, nhóm giá (0 Minicar / 1 Sedan / 2 SUV/MPV), phiên bản, ghi chú riêng từng xe.
- Ví dụ và lưu ý của 3 nhóm giá trong công cụ chọn phim.
- 3–4 mã nên xem trước, mỗi mã một câu lý do gắn với xe/kính của hãng.
- Ca xe thật: chỉ ca có bài, ghi đúng nơi thi công; ảnh che biển số, không lộ logo phim hãng khác.
- Lưu ý kính, FAQ 3–5 câu, nguồn: dữ kiện xe phải có trang hãng xe mở được, không có nguồn thì bỏ.
- Danh sách mục cần duyệt (khối Duyệt nội bộ, trạng thái CHƯA DUYỆT tới khi anh Hoàng duyệt).

## Kiểm trước khi gửi
- Không xưng "bạn", không từ tuyệt đối; tiêu đề không `<br>`, `&nbsp;`, `text-wrap`.
- 360/375/390/1280 không tràn ngang; công cụ chọn phim, tìm xe, tìm đại lý chạy; JSON-LD đọc được, FAQ schema khớp chữ trên trang.
- Link 200; tối đa 1–2 link auto365.vn ngoài link ca xe.
- Đo độ trùng 5-gram với trang hãng tương ứng trên auto365.vn.
