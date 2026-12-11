# Phiếu nộp lại KD-143 · 3M Ceramic NR (v3 preview)

- **URL preview (giữ nguyên):** https://preview-365group.pages.dev/phim-cach-nhiet-o-to-3m-ceramic-hybrid/v3
- **Trạng thái index:** `noindex,nofollow` (giữ nguyên)
- **Commit:** `a0b6806e` · SHA-256 file v3.html: `1704742f4059d6b922baff6f92f5259fa89046fe33da6e98ace317fd9ebd65fb`
- **Ngày sửa:** 10–11/12/2026 (dateModified 2026-12-11, "Cập nhật 11/12/2026")
- **Kiểm duyệt chuyên môn:** anh Đặng Minh Hoàng đã duyệt lại toàn bộ câu chữ sửa ngày 10/12/2026 (lastReviewed 2026-12-10)

## Đối chiếu từng yêu cầu KD-143

| # | Yêu cầu reviewer | Đã xử lý | Vị trí trên trang | Ảnh |
|---|---|---|---|---|
| 1 | GPS/VETC: ghi rõ theo catalog 3M 03/2026, NR có lớp phủ kim loại, phải kiểm tra theo xe/thiết bị/anten; giới hạn claim video | Bỏ toàn bộ câu "hạn chế ảnh hưởng". Thêm câu lớp phủ kim loại theo catalog 03/2026, mức ảnh hưởng phụ thuộc xe, thiết bị, vị trí anten. 5 ô đổi thành việc cần kiểm tra. Dưới nút video thêm "kết quả chỉ áp dụng cho xe và thiết bị được thử trong video". Đồng bộ thẻ công nghệ, bảng lợi ích, 2 FAQ (hiển thị + schema), PropertyValue trong Product | `#ket-noi`, `#ceramic-nr-la-gi`, `#hoi-dap` | [01](kd143/01-ket-noi-gps-vetc.png), [04](kd143/04-faq.png) |
| 2 | Không hướng dẫn so IRR đo trên kính với IRR trong bảng | Đổi thành: đo VLT, UVR trước và sau khi dán trên chính xe; không so thẳng với catalog (đo trên kính xanh 6 mm, IRR dải 900–1.000 nm). Sửa ở mục bảo hành, mục "2 cách kiểm tra", FAQ e-Warranty (hiển thị + schema) | `#bao-hanh`, `#hoi-dap` | [02](kd143/02-bao-hanh-do-tren-kinh.png) |
| 3 | Xác nhận nguồn đánh giá 4,9/13, nếu không thì bỏ sao/đánh giá/AggregateRating | Đã gỡ toàn bộ khối đánh giá (4,9, 13 lượt, 12 đánh giá), link menu "Đánh giá", AggregateRating và 10 Review trong schema. Bản production dùng block đánh giá của hệ thống CMS | (đã gỡ `#danh-gia`) | — |
| 4 | Tách "91 điểm hệ thống" khỏi điểm nhận dán NR | Tiêu đề "Hệ thống Auto365: 91 chi nhánh tại 33 tỉnh thành" + ghi chú: gọi/đặt lịch để xác nhận chi nhánh nhận dán Ceramic NR. TP.HCM ghi rõ 2 điểm thi công: Trụ Sở Chính và 3M Pro Shop & 3M Training Center | khối chi nhánh trong `#vi-sao-auto365` | [03](kd143/03-chi-nhanh.png) |
| 5 | Nêu điều kiện bảo hành 10 năm | "Bảo hành điện tử 3M 10 năm áp dụng cho phim 3M chính hãng đúng mã đã dán, sau khi kích hoạt trên hệ thống e-Warranty của 3M, theo chính sách bảo hành của 3M." | `#bao-hanh` | [02](kd143/02-bao-hanh-do-tren-kinh.png) |

## Kiểm tra sau sửa (10/12/2026, trên preview)

- robots = `noindex,nofollow`; không còn `Review`/`AggregateRating` trong JSON-LD; `lastReviewed` = 2026-12-10.
- JSON-LD parse OK; FAQ hiển thị = FAQ schema.
- Desktop 1280px và mobile 375px: không tràn ngang; form đặt lịch mở đúng từ các nút CTA.

## Thay đổi giao diện cùng đợt (không thuộc KD-143)

Thêm khối "⚡ Trả lời nhanh" (#tra_loi_nhanh) và câu "Trả lời nhanh" dưới H1 như bài live, giữ id neo sitelink; gộp Trả lời nhanh thành 1 đoạn; câu mở mục "phù hợp ai" và "chọn mã theo vị trí kính" viết dạng trả lời trước (anh Hoàng duyệt 10/12). Đồng bộ tiêu đề và đủ 31 mã neo mục lục của bài live để giữ thứ hạng, sitelink. Bỏ dòng tiêu đề "Trả lời nhanh" (giữ id #tra_loi_nhanh); làm gọn khung trích dẫn chuyên gia; form đặt lịch thêm ô chọn tỉnh/thành bắt buộc (gửi trường province). Bỏ dòng thông số lặp ở sơ đồ kính và thẻ mã; CTA đầu trang mở form; ca thực tế chuyển lên trước bảng giá; khối Trụ Sở Chính + bộ tìm 91 chi nhánh; gọn khối "là gì", tiêu đề và ô số liệu đầu trang.

**Bổ sung 11/12/2026:** rút gọn nội dung trùng lặp giữa các mục và rút gọn 11 câu trả lời FAQ (hiển thị + FAQPage schema khớp nhau); trang còn khoảng 4.200 chữ, không đổi số liệu, giá, bố cục. Anh Đặng Minh Hoàng đã duyệt.

**Bổ sung chiều 11/12/2026 (anh Đặng Minh Hoàng duyệt 11/12, lastReviewed 2026-12-11):** rà câu chữ (bỏ câu rỗng, bỏ "thế hệ mới", "đi đêm"; ô đo thông số sửa thành đo trước/sau, không so thẳng catalog); bảng giá gọn lại, carousel trên mobile; bảng phối theo dòng xe (6 dòng cùng 1 cách phối) thay bằng 3 cách phối theo nhu cầu, H2 "Gợi ý phối phim 3M Ceramic NR theo nhu cầu" (giữ id neo cũ).

**Bổ sung cuối ngày 11/12/2026 (anh Đặng Minh Hoàng duyệt 11/12):** ẩn nhãn chữ đè trên ảnh (giữ alt); khung trích dẫn chuyên gia gọn, ảnh và tên cột trái; câu chữ 4 thẻ mã NR nhẹ hơn (bỏ "quá thấp", "mã tối vừa"); bỏ câu phụ dưới tiêu đề Xe thực tế; thẻ bảng giá nằm ngang, ảnh không bị cắt.
