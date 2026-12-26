# Khung trang "Phim cách nhiệt 3M <Hãng>" (3m.365group.com.vn)

Trang mẫu: `auto365/3m.365group.com.vn/phim-cach-nhiet-3m-vinfast/index.html` (HTML tĩnh, dựng từ thư mục này).
Không sửa tay file index.html; sửa dữ liệu/khung ở đây rồi build lại.

## Lệnh

```
node docs/phim-cach-nhiet-3m-hang-xe/build.mjs vinfast                 # bản preview (noindex + khối Duyệt nội bộ)
node docs/phim-cach-nhiet-3m-hang-xe/build.mjs vinfast --cms <thư mục>   # bản CMS: bỏ noindex, bỏ Duyệt nội bộ, chép ảnh hinh/
node docs/phim-cach-nhiet-3m-hang-xe/build.mjs <file-hãng.mjs> --out <thư mục>   # dựng thử dữ liệu ngoài repo
```

## Cấu trúc

| File | Vai trò | Khi nhân bản hãng mới |
|---|---|---|
| `shared.mjs` | 12 mã 3M (VLT/TSER/IRR/UVR + nguồn PDF trên 3m.365group.com.vn), 4 nhóm vị trí kính và mã gợi ý, bảng "Bạn ưu tiên gì", 4 thẻ dòng phim, 3 việc cần kiểm, 8 đại lý (thứ tự cố định), 34 tỉnh/thành, logo, hotline | Giữ nguyên |
| `page.css`, `page.js` | Giao diện, sơ đồ kính tương tác, lọc bảng, popup form (preview không gửi lead) | Giữ nguyên |
| `build.mjs` | Khung HTML, SVG xe SUV, JSON-LD (Organization/WebPage/Article/BreadcrumbList/FAQPage lấy từ dữ liệu nên luôn khớp nội dung hiển thị) | Giữ nguyên |
| `brands/<hãng>.mjs` | Toàn bộ phần riêng của hãng | Viết mới |

## Bắt buộc viết riêng cho mỗi hãng (để các trang không trùng nhau)

- `slug` theo mẫu `phim-cach-nhiet-3m-<hãng>`, `title` 50–60 ký tự, `meta` 140–160 ký tự, `h1`, `headline`, `lead`.
- `hero`: ảnh xe đúng hãng đang có trên 3m.365group.com.vn, che biển số, không cắt mất xe; không có thì dùng ảnh Pro Shop. Ảnh vuông (w = h) sẽ tự cắt 16:10 ở mobile, ảnh ngang giữ đúng tỉ lệ.
- `models`: số thẻ CHẴN (2, 4, 6, 8; build báo lỗi nếu lẻ). Mỗi thẻ có `glass` (dữ kiện kính do hãng công bố: kính lái/HUD/camera, kính cách âm, trần kính, cửa sổ trời…), `ask` (câu nên hỏi đại lý) và `src` (link nguồn của hãng, tự mở lại trước khi dùng). Không đưa chi tiết không liên quan phim. Dòng không có dữ kiện kính riêng thì gộp với dòng khác.
- `faq` 3–5 câu viết cho hãng đó; `ctaTitle`, `ctaText`, `dealersTitle`, `dealersIntro`, `modelsTitle`, `modelsIntro`, `stepModel`, `vehicleExample`.
- `videos`/`cases`: chỉ video/ca có thật trên 3m.365group.com.vn. Để `[]` thì khối tự ẩn, không hiện ô trống.
- `positions` (tùy chọn): ghi đè câu gợi ý của từng vị trí nếu hãng có đặc điểm riêng (ví dụ trần kính toàn cảnh tiêu chuẩn).
- `review`: điểm cần anh Hoàng xác nhận (chỉ hiện ở preview).
- `priceLink`: tối đa 1 link sang auto365.vn; để `null` nếu không có trang giá tương ứng.

## Danh sách kiểm khi nhân bản

1. Build không báo lỗi (số thẻ chẵn, mã gợi ý có trong bảng 12 mã).
2. Chụp 1280 và 375: không tràn ngang; H1 không để một chữ rớt dòng; nhãn sơ đồ không đè nhau; bảng mã ở 375 thấy ngay Mã + VLT + TSER.
3. Bấm/Tab/Enter từng vùng kính: vùng tô đỏ, bảng bên phải đổi đúng vị trí.
4. Popup mở/đóng (nút ×, Esc, bấm nền); SĐT sai báo lỗi; không có request gửi lead ở preview.
5. Mọi link 200 (link nguồn hãng xe mở bằng trình duyệt vì có chặn bot).
6. Đo trùng cụm 5 từ với trang Auto365 cùng hãng và các trang hãng 3M đã đăng; sửa câu giống từ 12 từ trở lên.
7. Không từ tuyệt đối; không ghi giá/gói; không mục quy định VLT 70% (đang chờ Pháp chế).

Đã thử khung (26/12/2026, không commit): Mercedes-Benz 4 dòng không video, 6 dòng, 2 dòng + 1 video → bố cục đúng, không tràn ngang ở 1280/375.
