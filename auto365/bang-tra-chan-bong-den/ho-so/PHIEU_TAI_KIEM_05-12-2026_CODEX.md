# Phiếu tái kiểm — Bảng tra chân bóng đèn ô tô (V2.3)

| Mục | Giá trị |
|---|---|
| URL preview | https://preview-365group.pages.dev/bang-tra-chan-bong-den/ |
| Canonical | https://auto365.vn/bang-tra-chan-bong-den |
| Bản kiểm (SHA-256) | `2490f6464b9c5c681111401d54cf90edbb2272d4a786f1bbaa0713ef8a5f47fc` |
| Ngày tái kiểm | 05/12/2026 |
| Người tái kiểm | Codex (AI reviewer) |
| Chuẩn | Auto365 V2.3; ngưỡng Tổng ≥95 · SEO ≥28,50/30 · GEO ≥23,75/25 |
| Tình trạng ký duyệt con người | Chờ Nguyễn Quang Đạo/người có thẩm quyền ký; phiếu này không thay cho ký xác nhận kỹ thuật |

## Kết quả chấm điểm

| Nhóm | Điểm | Căn cứ |
|---|---:|---|
| Nội dung /30 | 27,0 | 331/331 ID tồn tại và mã Cos/Pha/Gầm khớp CSV; 153/153 dấu † khớp danh sách 05/12; legend giải thích † và cặp mã chưa rõ vị trí. Giảm điểm vì 153 dòng (46,2%) hiện là tham khảo, chưa khóa căn cứ áp dụng theo xe. |
| SEO /30 | 28,5 | Title, meta, một H1, heading và bảng semantic đạt; JSON-LD parse hợp lệ, dateModified `2026-12-05`, lastReviewed `2026-11-24`; ảnh đều có alt; không phát hiện liên kết đối thủ. Canonical đúng nhưng các link ngoài trang không có trong anchor của page (không có ngoại liên kết cần nofollow). |
| GEO /25 | 22,0 | Có phạm vi xác nhận, cảnh báo kiểm tra trên xe và hồ sơ theo từng ID. Giảm điểm vì phần xác nhận/kỹ thuật chưa đủ để biến 153 dòng tham khảo thành dữ liệu có thể dùng chắc chắn; block kiểm tra nội bộ preview còn thông điệp cũ/mâu thuẫn. |
| UX /15 | 13,0 | Bộ lọc tìm kiếm/hãng và trạng thái có logic ẩn dòng; CSS có breakpoint ≤730px, bảng chuyển sang thẻ, ảnh có kích thước/alt. Chưa chạy render trực tiếp tại 320/390/768/1440 trong môi trường này. |
| **Tổng /100** | **90,5** | **Không đạt ngưỡng Tổng ≥95; SEO đạt, GEO không đạt.** |

## Đối chiếu đã thực hiện

- Byte local `auto365/bang-tra-chan-bong-den/index.html`: SHA-256 đúng `2490f646…a5f47fc`.
- Byte tải từ URL preview: 172.235 byte, SHA-256 đúng cùng giá trị và giống byte local.
- HTML có đúng 331 dòng `cb-001`…`cb-331`; hồ sơ CSV có 331 dòng. Toàn bộ ID và các cột Cos/Pha/Gầm khớp, không phát hiện sai lệch.
- `danh-sach-dong-dao-05-12.csv` có 153 dòng; page có đúng 153 dòng mang †, tập ID trùng hoàn toàn (không thiếu, không thừa). Hồ sơ CSV ghi phạm vi tham khảo † tương ứng.
- JSON-LD có 7 phần tử trong graph và parse JSON thành công. Kiểm tra thấy `dateModified=2026-12-05T09:00:00+07:00`, `lastReviewed=2026-11-24`; title, meta description, canonical, H1 và nhóm heading hiện diện.
- 12 ảnh đều có `alt`; không thấy anchor tới domain đối thủ. Các link nội bộ là first-party; không có ngoại liên kết trên page cần thêm `nofollow`.
- Bộ lọc có tìm theo từ khóa/mã bóng, hãng, reset và trạng thái; việc gắn `hidden` cho từng dòng được thể hiện trong JavaScript.
- Chưa chạy kiểm thử trình duyệt/render pixel ở 320/390/768/1440; kết luận UX dựa trên CSS/HTML/JS tĩnh và phải được xác nhận lại bằng trình duyệt.

## Phát hiện và kiến nghị sửa

### P1 — Block kiểm tra nội bộ preview đang lộ thông tin cũ và gây hiểu nhầm

- **Bằng chứng:** `#bt-internal-check` được bật khi hostname là `pages.dev`, tức hiện trên URL đang được kiểm; nội dung vẫn ghi “ĐÃ DUYỆT U3 — … PASS 04/12/2026”, đồng thời ghi “9,40 chưa qua” và chờ reviewer, trong khi bản hiện tại là revision `2490f646…` cần tái kiểm.
- **Ảnh hưởng:** người dùng nhìn thấy trạng thái nội bộ mâu thuẫn với phiếu này; không phù hợp để coi là trạng thái phát hành.
- **Sửa:** xoá/ẩn block kiểm tra nội bộ trước khi công bố preview/production, hoặc cập nhật bằng một trạng thái revision-specific chỉ dành cho QA; không dùng block này làm bằng chứng PASS.

### P2 — 153/331 dòng (46,2%) là dữ liệu tham khảo †

- **Bằng chứng:** đối chiếu `danh-sach-dong-dao-05-12.csv` khớp 153 ID; 136 dòng mới được đánh † trong revision 05/12. Các dòng này vẫn có mã trong bảng nhưng scope CSV ghi “mã tham khảo, kiểm trên xe”.
- **Ảnh hưởng:** gần một nửa bảng có thể không đủ chắc chắn để người dùng chọn bóng; tìm kiếm vẫn trả về mã nên rủi ro hiểu nhầm cao nếu bỏ qua legend.
- **Sửa/khuyến nghị:** giữ † nếu chưa có căn cứ kỹ thuật, nhưng đặt bộ lọc “Chỉ dòng đã xác minh” làm lựa chọn mặc định rõ ràng, hiển thị tỷ lệ † cạnh bộ lọc, và ưu tiên bổ sung căn cứ cho các nhóm dùng nhiều nhất. Không quảng bá toàn bộ 331 dòng như mức xác nhận tương đương.

### P3 — Chưa có bằng chứng render đa kích thước trong phiếu này

- **Bằng chứng:** không thực hiện được phiên render trực tiếp tại 320/390/768/1440 trong môi trường kiểm; static CSS có breakpoint ≤730px và layout thẻ cho bảng.
- **Ảnh hưởng:** chưa xác nhận được chiều rộng thực tế, cuộn ngang chip, thao tác lọc và khả năng đọc legend trên thiết bị thật.
- **Sửa:** chạy smoke test trình duyệt ở bốn viewport, kiểm tra nhập “VF3”, lọc hãng, reset, trạng thái rỗng và một dòng có †; lưu ảnh hoặc log kết quả vào hồ sơ nghiệm thu.

## Hạng mục còn mở

1. Human sign-off của Nguyễn Quang Đạo/người phụ trách kỹ thuật: **PENDING**; Codex không ký thay.
2. Gỡ/cập nhật block `bt-internal-check` trước khi coi preview là bản công bố.
3. Xác nhận render 320/390/768/1440 bằng trình duyệt.
4. Có thể nâng điểm và độ hữu dụng sau khi bổ sung nguồn/căn cứ cho 153 dòng †, đặc biệt 136 dòng mới.

## Phán quyết

**CHƯA QUA — 90,5/100.**

Các phép đối chiếu dữ liệu, hash và danh sách † đều đạt; tuy nhiên tổng điểm dưới 95, GEO dưới 23,75, block QA cũ đang lộ trên preview và tỷ lệ 153/331 dòng tham khảo làm giảm độ tin cậy sử dụng. Chờ xử lý P1/P2, kiểm thử mobile và human sign-off trước khi ghi PASS.
