# Phiếu nộp lại KD-143 W1.1 · 3M Ceramic NR (v3 preview)

- **URL preview (giữ nguyên):** https://preview-365group.pages.dev/phim-cach-nhiet-o-to-3m-ceramic-hybrid/v3
- **Trạng thái index:** `noindex,nofollow` (giữ nguyên)
- **Commit:** `d411e90a` · SHA-256 file v3.html: `7a33bd77c8f308f4045d25a6910f3cd8850a873b189436a03d59569d9eb36a7c` (khớp bản đang chạy trên preview, kiểm 16/12)
- **Ngày sửa:** 16/12/2026 (dateModified 2026-12-16, "Cập nhật 16/12/2026"); lastReviewed 2026-12-16 (anh Đặng Minh Hoàng duyệt 16/12). Lần sửa IRR: 12/12/2026, commit `523a1497`
- **Phản hồi cho:** phiếu KD-143 v3 · Nguyễn Ngọc Trân · Web W1.1

## Đối chiếu 3 mục bắt buộc sửa

| # | Yêu cầu W1.1 | Đã xử lý | Vị trí trên trang |
|---|---|---|---|
| 1 | Tách chú thích riêng cho IRR ngay dưới bảng thông số | Chú thích mới: "VLT, TSER, IRER, UVR và giảm chói là hiệu suất ước tính khi dán trên kính ô tô xanh lá dày 6 mm, VLT nền 73%; IRER tính trên dải 780–2.500 nm. Riêng IRR (dải 900–1.000 nm) đo trên phim chỉ có lớp lót, không có kính." Không đổi số liệu nào trong bảng. | `#thong-so`, dòng "Nguồn" ngay dưới bảng · [05](kd143/05-chu-thich-irr.png) |
| 2 | Sửa cách diễn đạt tương ứng ở bảo hành/cách đo, FAQ, dữ liệu cấu trúc | Mục "Hướng dẫn nhanh cách xác thực phim 3M thật - giả": đổi thành "số đo tại kính xe … khác số catalog (số ước tính trên kính xanh 6 mm, riêng IRR đo trên phim không có kính)". Vẫn giữ quy tắc không đối chiếu thẳng số đo trên xe với catalog. FAQ và JSON-LD đã rà: không còn câu nào ghép "kính xanh 6 mm" với IRR. | `#bao-hanh` (accordion xác thực); `#hoi-dap`; JSON-LD |
| 3 | Đính kèm trang gốc catalog / trích dẫn chính xác | Dòng "Nguồn" link tới bản PDF catalog: https://preview-365group.pages.dev/ma-phim/assets/3m-ceramic-nr-catalog-viet-nam-03-2026.pdf (HTTP 200). Căn cứ: trang 2, đoạn ghi chú dưới bảng (điều kiện kính xanh lá 6 mm, VLT 73%), chú giải * (IRER, 780–2.500 nm) và chú giải ** (IRR, 900–1.000 nm, đo trên phim chỉ có lớp lót, không có kính). | `#thong-so` |

## Kiểm lại giá, VAT, công dán

Không đổi giá. Trang giữ: trọn xe Minicar 5.900.000đ, Sedan 7.900.000đ, SUV 9.500.000đ; dán lẻ kính lái 2.600.000đ, 1 cặp kính sườn 1.700.000đ, kính sau 1.900.000đ, cửa sổ trời nhỏ từ 850.000đ, panorama từ 2.600.000đ. Thẻ trọn gói ghi "đã gồm VAT, phim và công dán". Nguồn: bảng giá 3M Auto365 áp dụng từ 06/2026 (file 260815), Kinh doanh đã xác nhận ở các đợt trước.

## Kiểm tra sau sửa (12/12/2026)

- robots = `noindex,nofollow`; URL giữ nguyên.
- JSON-LD parse OK; FAQ hiển thị = FAQ schema.
- Desktop 1280px và mobile 375px: không tràn ngang.

## Ngoài phạm vi web (ghi nhận, chưa xử lý trong lần nộp này)

- Dev/QA test CTA và form trên Safari iOS, Chrome Android; xác minh tuyến nhận lead (trước khi đưa live/Ads).
- Nếu dùng làm đích Ads Trụ Sở Chính: kiểm riêng tuyến nhận về Trụ Sở Chính.

## Thay đổi câu chữ cùng đợt (anh Đặng Minh Hoàng duyệt 12/12/2026)

4 tiêu đề thẻ mã NR đổi sang câu hỏi theo nhu cầu khách (giữ id neo live): "Kính lái nên dán mã 3M Ceramic NR nào?", "Kính sườn trước muốn vẫn sáng, chọn 3M Ceramic NR25 được không?", "Muốn khoang xe riêng tư hơn, có nên chọn 3M Ceramic NR15?", "Hàng ghế sau cần kín đáo, có nên dán 3M Ceramic NR5?"; câu trả lời mở đầu trả lời thẳng (Chọn NR35 / Được / Nên / Có, kèm "NR5 không dùng cho kính lái"). Không đổi số liệu, giá.

## Kiểm form trên giao diện mobile (12/12/2026, không gửi lead)

Giả lập 375px trên preview online: nút CTA mở modal đặt lịch, nhập được Họ tên, Số điện thoại, chọn Tỉnh/thành, Nhóm xe, Dòng xe, tick đồng ý. Ô nhập trên mobile chỉnh lên 16px để Safari iOS không tự phóng to khi chạm vào ô. Chưa bấm gửi để không tạo lead thật; test trên máy thật iOS/Android và kiểm tuyến nhận lead vẫn do Dev/QA thực hiện.

## Thử gửi lead (12/12/2026, user cho phép 1 lead test)

- Gửi từ form trên preview: `POST /api/leads` trên preview-365group.pages.dev trả **405** (preview không có endpoint nhận lead; endpoint chỉ có trên auto365.vn). Form hiện thông báo "Chưa gửi được…" kèm hotline, đúng hành vi khi lỗi. **Không tạo lead nào.**
- Gửi thẳng tới API auto365.vn: API hoạt động và kiểm dữ liệu, trả 400 cho dữ liệu test (lần đầu báo thiếu họ tên, có thể do mã hoá tên có dấu khi gửi bằng lệnh; lần sau chặn số dạng 0912345678). **Không tạo lead nào, không cần xoá.**
- Đã đồng bộ dữ liệu gửi của form với các trang đang chạy (Trụ Sở Chính, Đà Nẵng, Đông Anh): thêm `consent:true` và `page_url` (commit `79b33fcd`). Form vẫn mở bình thường, không lỗi script.
- Còn lại cho Dev/QA/IT: cấp số điện thoại test API chấp nhận để gửi 1 lead "TEST – xoá", hoặc test ngay trên auto365.vn sau khi đăng; kiểm lead về đúng bộ phận, không nhân đôi; test máy thật Safari iOS và Chrome Android.

**Cập nhật 12/12/2026:** phía Auto365 đã test form và báo **OK** (user xác nhận 12/12).

## Cập nhật 15–16/12/2026 (sau bản 79b33fcd, không đổi số liệu, giá)

- Mục GPS/Bluetooth/ETC-VETC (`#ket-noi`): thêm câu mở đầu "Tùy từng xe và thiết bị."; phần còn lại giữ nguyên văn bản đã duyệt (lớp phủ kim loại theo catalog, ảnh hưởng phụ thuộc xe/thiết bị/vị trí anten, cần kiểm tra trên chính xe, gợi ý Ceramic IR hoặc Crystalline CR BLK). Anh Đặng Minh Hoàng duyệt 16/12.
- Bỏ nút video GPS/VETC trùng trong `#ket-noi` (video vẫn có trong mục Video).
- Giao diện: tiêu đề thẻ kết nối cùng hàng icon; ảnh 4 thẻ mã NR khung 1:1 (hết bị cắt); ô tick đồng ý trong form căn ngang hàng chữ.
- Kiểm lại 16/12 trên preview online: `noindex,nofollow`; JSON-LD parse OK; FAQ 11 = FAQ schema 11; chú thích IRR tách riêng vẫn giữ; không còn câu ghép "kính xanh 6 mm" với IRR; giá, VAT, công dán không đổi; desktop 1280px và mobile 375px không tràn ngang.
