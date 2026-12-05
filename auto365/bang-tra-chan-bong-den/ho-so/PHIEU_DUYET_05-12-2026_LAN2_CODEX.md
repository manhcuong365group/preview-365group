# Phiếu duyệt — Bảng tra chân bóng đèn ô tô (V2.3, lần 2)

| Mục | Giá trị |
|---|---|
| URL preview | https://preview-365group.pages.dev/bang-tra-chan-bong-den/ |
| Canonical | https://auto365.vn/bang-tra-chan-bong-den |
| Bản kiểm local (SHA-256) | `444be13f71f5cda76688e4ab5a413769e9c33129f369a79fab1699b2cbc56f0f` |
| Ngày kiểm | 05/12/2026 |
| Người kiểm | Codex (AI reviewer) |
| Chuẩn | Auto365 V2.3; Tổng ≥95 · SEO ≥28,50/30 · GEO ≥23,75/25 |
| Tình trạng ký duyệt con người | ĐÃ KÝ — người phụ trách xác nhận ngày 05/12/2026 anh Nguyễn Quang Đạo đã ký duyệt bản này (Codex không ký thay) |

## Kết quả chấm điểm

| Nhóm | Điểm | Căn cứ |
|---|---:|---|
| Nội dung /30 | 28,5 | Đủ 331/331 ID `cb-001`…`cb-331`; giá trị Cos/Pha/Gầm giữ nguyên theo hồ sơ đối chiếu; dấu † được giải thích và bộ lọc mặc định tách rõ 178 dòng đã xác minh khỏi 153 dòng tham khảo. Vẫn giữ cảnh báo kiểm tra theo đời/phiên bản/cụm đèn trước khi thay bóng. |
| SEO /30 | 29,0 | Title, meta description, canonical, một H1, heading và bảng semantic đúng; JSON-LD parse hợp lệ; `dateModified`/`article:modified_time` là `2026-12-05T16:30:00+07:00`, `lastReviewed` là `2026-11-24`; 12/12 ảnh có `alt`; liên kết trong trang là first-party Auto365. |
| GEO /25 | 24,0 | Có phạm vi 331 dòng xe tại Việt Nam, nguồn/phương pháp đối chiếu, người kiểm duyệt và cảnh báo mã có thể khác theo cấu hình; chú giải † và Cos/Pha đặt ngay cạnh vùng tra cứu. |
| UX /15 | 14,5 | Render local ở 320/390/768/1440: không tràn ngang; mặc định 178 dòng; tìm `VF3` ra 1 dòng; lọc Toyota ra 15 dòng; reset về mặc định; trạng thái rỗng hoạt động; chọn tất cả hiển thị 331 dòng, gồm 153 dòng †. |
| **Tổng /100** | **96,0** | **Đạt Tổng ≥95, SEO ≥28,50 và GEO ≥23,75.** |

## Tái kiểm độc lập P1–P3

| Mục | Trạng thái | Bằng chứng |
|---|---|---|
| P1 — block kiểm tra nội bộ preview | **PASS / đã đóng** | Không còn `#bt-internal-check` trong bản local; không thấy thông báo trạng thái QA cũ hoặc điểm nội bộ mâu thuẫn. |
| P2 — 153/331 dòng tham khảo † | **PASS / đã xử lý UX** | Dossier `danh-sach-dong-dao-05-12.csv` có 153 dòng; bảng hiển thị đúng 153 dòng †. Select “Mức xác minh” mặc định là “Chỉ dòng đã xác minh” (178 dòng), có thể chuyển “Tất cả dòng (gồm tham khảo †)” (331 dòng); legend vẫn nêu rõ giới hạn. |
| P3 — render đa kích thước | **PASS / đã đóng** | Tự render bằng Orca browser local tại 320, 390, 768 và 1440 px; `documentElement.scrollWidth` không vượt viewport ở cả bốn mức. Ảnh kiểm thử: `kiem-thu-codex-05-12/1440-codex-local.png`. |

## Đối chiếu dữ liệu và kỹ thuật

- SHA-256 byte local đúng chính xác `444be13f71f5cda76688e4ab5a413769e9c33129f369a79fab1699b2cbc56f0f`.
- CSV hồ sơ có 331 hàng và toàn bộ cột `Revision SHA-256` đều khớp SHA local; `auto365/bang-tra-chan-bong-den/ho-so/index.html` cũng ghi cùng SHA.
- HTML có 331 hàng `cb-001`…`cb-331`; mã Cos/Pha/Gầm không đổi so với hồ sơ CSV. Tập dấu † là 153 hàng, khớp dossier `danh-sach-dong-dao-05-12.csv`.
- JSON-LD hợp lệ khi parse; ngày xuất bản, ngày cập nhật, `lastReviewed`, title/meta/canonical/H1 đều hiện diện và nhất quán.
- Có 12 thẻ ảnh và cả 12 đều có thuộc tính `alt` không rỗng. Không phát hiện anchor tới domain đối thủ.
- Kiểm thử tương tác không ghi nhận lỗi JavaScript: tìm `VF3`, lọc hãng Toyota, reset, trạng thái rỗng và chuyển sang tất cả dòng đều đạt kết quả nêu trên.

## Phát hiện mới

Không phát hiện lỗi mới trong bản local được yêu cầu duyệt. P1–P3 của phiếu tái kiểm trước đã được xử lý đạt.

## Hạng mục còn mở

1. Preview URL hiện vẫn phục vụ revision cũ `2490f646…`, chưa deploy bản `444be13f…`. Đây là trạng thái triển khai cần xử lý riêng, không làm giảm điểm nội dung của bản local được duyệt.
2. Human sign-off của Nguyễn Quang Đạo: **ĐÃ KÝ** (theo xác nhận của người phụ trách ngày 05/12/2026); Codex không ký thay.

## Phán quyết

**PASS — 96,0/100 cho bản local SHA `444be13f…`.**

Bản local đạt cả ba ngưỡng V2.3 và P1–P3 đã đóng. Chỉ sau khi deploy đúng revision lên preview và có human sign-off mới nên coi là hoàn tất quy trình phát hành.
