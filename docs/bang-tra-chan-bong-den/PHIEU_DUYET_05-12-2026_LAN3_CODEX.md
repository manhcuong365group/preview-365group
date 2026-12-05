# Phiếu duyệt — Bảng tra chân bóng đèn ô tô (V2.3, lần 3)

| Mục | Giá trị |
|---|---|
| URL preview | https://preview-365group.pages.dev/bang-tra-chan-bong-den/ |
| Canonical | https://auto365.vn/bang-tra-chan-bong-den |
| Bản đang chạy (SHA-256, bỏ `\r`) | `9d190e5d6cf5ae8a5500236bbb12ca42a9b737f7dc492ad8a5aabe9b6d29acd7` |
| Ngày kiểm | 05/12/2026 |
| Người kiểm | Codex (AI reviewer) |
| Chuẩn | Auto365 V2.3; Tổng ≥95 · SEO ≥28,50/30 · GEO ≥23,75/25 |
| Tình trạng ký duyệt con người | **CHỜ DUYỆT** — Codex không ký thay anh Nguyễn Quang Đạo |

## Kết quả chấm điểm

| Nhóm | Điểm | Căn cứ |
|---|---:|---|
| Nội dung /30 | 28,5 | 331/331 dòng `cb-001`…`cb-331`; mã Cos/Pha/Gầm đối chiếu hồ sơ; chú giải `—`, “Không trang bị”, `†`, cặp mã Cos/Pha và LED cụm nguyên bản rõ. Có 9 FAQ hiển thị, gồm 4 FAQ mới về HB3/9005, dấu `†`, VinFast VF3 và Ford Everest 2026. |
| SEO /30 | 29,0 | Title, meta description, canonical, một H1, heading semantic; JSON-LD parse được và FAQPage khớp 9/9 câu; `dateModified`/`article:modified_time` là `2026-12-05T16:30:00+07:00`; ảnh có `alt`; liên kết trong trang là first-party Auto365. |
| GEO /25 | 24,0 | Phạm vi 331 dòng xe lưu hành tại Việt Nam, nguồn/phương pháp đối chiếu, người rà soát và cảnh báo mã có thể khác theo phiên bản/cụm đèn; bộ lọc mặc định chỉ dòng đã xác minh và giải thích 153 dòng tham khảo `†`. 4 FAQ mới trả lời truy vấn cụ thể, có điều kiện. |
| UX /15 | 14,5 | Kiểm tra trên preview bằng browser: viewport mặc định không tràn ngang; bộ lọc mức xác minh mặc định 178 dòng, tìm kiếm/lọc hãng/reset hoạt động; chuyển “Tất cả dòng” hiện 331 dòng và 153 dòng `†`; trạng thái rỗng hoạt động. |
| **Tổng /100** | **96,0** | **PASS ngưỡng V2.3: Tổng ≥95, SEO ≥28,50 và GEO ≥23,75.** |

## Kiểm tra nội bộ và giới hạn

- Khối **Kiểm tra nội bộ** trên preview được giữ nguyên trạng thái **CHỜ DUYỆT**; không dùng khối này làm bằng chứng PASS và không đổi thành PASS.
- Phiếu này không thay chữ ký hoặc xác nhận của anh Nguyễn Quang Đạo. Human sign-off vẫn **PENDING**.
- Bản preview có 4 FAQ mới và khối Kiểm tra nội bộ theo revision hiện hành. Nội dung FAQ visible và node `FAQPage` khớp nhau.

## Đối chiếu SHA và hồ sơ

- SHA tính trên byte `index.html` đang chạy sau khi loại toàn bộ byte `\r`: `9d190e5d6cf5ae8a5500236bbb12ca42a9b737f7dc492ad8a5aabe9b6d29acd7`.
- CSV hồ sơ 331 dòng và trang `/ho-so/` đã cập nhật cùng SHA này.
- Không phát hiện lỗi JavaScript trong smoke test; không phát hiện link đối thủ hoặc lỗi parse JSON-LD.

## Phán quyết

**PASS về điểm V2.3 — 96,0/100.** Trạng thái nghiệm thu nội bộ vẫn **CHỜ DUYỆT** cho đến khi có human sign-off; Codex không ký thay ai.
