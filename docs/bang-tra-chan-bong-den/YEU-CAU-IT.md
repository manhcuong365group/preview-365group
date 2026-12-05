# Yêu cầu IT: đưa trang Bảng tra chân bóng đèn lên production

Đích: https://auto365.vn/bang-tra-chan-bong-den
Preview hiện tại: https://preview-365group.pages.dev/bang-tra-chan-bong-den/

## 1. Nguồn nội dung
- File nguồn: `auto365/bang-tra-chan-bong-den/index.html` (kèm `hinh/`).
- **Bản nguồn = commit `d7e737af`**, SHA-256 (tính trên nội dung blob git, line ending LF) `7878e9604acbcc410e11ad56d65c5d7d785047289fc0f9b0afda3a23f2479e6f`.
- So với bản đã ký (`9d190e5d6cf5ae8a5500236bbb12ca42a9b737f7dc492ad8a5aabe9b6d29acd7`, commit `e842f54b`): **chỉ khác ở vị trí ghi chú**. Trên bảng còn 1 dòng "Phạm vi · đối chiếu 05/12/2026 · Xem cách đọc bảng ↓"; các ghi chú còn lại (dòng tham khảo †, Cách đọc, ngày kỹ thuật rà soát, Nguồn dữ liệu) chuyển xuống ngay dưới bảng trong accordion `details#cach-doc-bang` "Cách đọc bảng và phạm vi dữ liệu" (mặc định đóng). Chữ và dữ liệu bảng 331 dòng, FAQ, JSON-LD không đổi. Ngoài ra vẫn có khối preview-only `aside#internal-check` (IT xoá, mục 3.4).
- Thay toàn bộ nội dung bảng bản cũ trên production bằng bản này.

## 2. Trạng thái duyệt (đúng sự thật)
- Bản đưa lên production: commit `d7e737af`. Bản đã ký (anh Nguyễn Quang Đạo – Kỹ thuật, Ngọc Trân – SEO, U3 PASS 05/12/2026) là `9d190e5d`.
- Owner xác nhận ngày 05/12/2026: dùng bản gọn ghi chú `d7e737af`, **không cần anh Đạo ký lại** vì chỉ đổi vị trí trình bày, chữ và dữ liệu không đổi. Đây là quyết định của owner, không phải chữ ký của anh Đạo trên bản này.
- Nếu nguồn đổi tiếp, cập nhật lại commit/SHA ở mục 1.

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
