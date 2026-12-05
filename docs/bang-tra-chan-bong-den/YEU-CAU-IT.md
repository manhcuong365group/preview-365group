# Yêu cầu IT: đưa trang Bảng tra chân bóng đèn lên production

Đích: https://auto365.vn/bang-tra-chan-bong-den
Preview hiện tại: https://preview-365group.pages.dev/bang-tra-chan-bong-den/

## 1. Nguồn nội dung
- File nguồn: `auto365/bang-tra-chan-bong-den/index.html` (kèm `hinh/`).
- **Bản nguồn = bản đã ký**: SHA-256 (bỏ ``) `9d190e5d6cf5ae8a5500236bbb12ca42a9b737f7dc492ad8a5aabe9b6d29acd7`, commit `e842f54b`. Bản preview hiện tại có SHA `f46e1e5ae6a0b7824c1c52eae6e17afa7f70217e432f5bb9f22d18a2de70d1ba`: chỉ khác ở khối preview-only `aside#internal-check` (đã đổi sang PASS – ĐÃ DUYỆT); phần còn lại giống hệt bản ký. Sau khi xoá khối này (mục 3.4), nội dung trùng bản đã ký.
- Thay toàn bộ nội dung bảng bản cũ trên production bằng bản này.

## 2. Trạng thái duyệt (đúng sự thật)
- Bản hiện tại (`33b8e2ed`): **ĐANG CHỜ DUYỆT LẠI**. Chưa có chữ ký/duyệt cho bản này.
- Bản trước `7014a989`: đã PASS 96,0 và được anh Đạo ký. Bản hiện tại có thêm 4 FAQ GEO và dòng phạm vi/ngày.
- IT chỉ đưa lên production sau khi có xác nhận duyệt bản hiện tại. Nếu nguồn đổi, cập nhật lại SHA ở mục 1.

## 3. Việc IT cần làm
1. **Canonical:** thẻ `<link rel="canonical">` đã trỏ `https://auto365.vn/bang-tra-chan-bong-den`. Giữ nguyên, đảm bảo og:url và JSON-LD `url` cũng là URL production.
2. **Bỏ noindex:** meta robots trong trang đã là `index, follow`. Không áp `X-Robots-Tag: noindex, follow` từ `auto365/_headers` (header này chỉ của preview, **không copy `_headers` sang production**). Kiểm tra cả meta và response header.
3. **Ngày:** giữ nguyên `datePublished` = `2020-06-10T01:55:52+07:00`. `dateModified` hiện là `2026-12-05T16:30:00+07:00`; đặt thành ngày đưa lên production (cập nhật cả ở JSON-LD, mọi chỗ xuất hiện, 2 lần).
4. **Xoá khối Kiểm tra nội bộ** (bắt buộc; khối hiện ghi "PASS – ĐÃ DUYỆT" nhưng vẫn là nội dung preview-only, không đưa lên production; xem thêm `HANDOFF_bang-tra-chan-bong-den_20261205.md`):
   - `<aside id="internal-check">…</aside>`
   - `<script id="internal-check-js">…</script>`
   - CSS `.icChk` (và `.icChk .c`, `.icChk p`…)
   - Sau xoá: `grep -i "internal-check\|icChk"` phải ra 0 kết quả.
5. Không đưa lên production các thư mục/file hồ sơ nội bộ: `docs/bang-tra-chan-bong-den/*`, `auto365/bang-tra-chan-bong-den/ho-so/`.

## 4. Checklist sau deploy
- [ ] Tìm kiếm theo xe/đèn/chân bóng trả kết quả đúng; không kết quả thì có thông báo.
- [ ] Bộ lọc hãng và chế độ (chế độ xem/mức xác minh) hoạt động, bỏ lọc trả về đầy đủ.
- [ ] JSON-LD FAQPage hợp lệ (Rich Results Test), nội dung khớp FAQ hiển thị.
- [ ] Mobile 375px: không tràn ngang, bảng cuộn được, bộ lọc dùng được.
- [ ] Không lộ hồ sơ nội bộ: view-source không có `internal-check`, `icChk`, "CHỜ DUYỆT", "phiếu"; các đường dẫn `/ho-so/` và `docs/` trả 404.
- [ ] Response header không có `X-Robots-Tag: noindex`; meta robots là `index, follow`; canonical đúng.
- [ ] Console không lỗi; ảnh trong `hinh/` tải đủ.
