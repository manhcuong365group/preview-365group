# 06 — Phiếu nghiệm thu U3 (V2.3): Landing 3M Crystalline CR BLK — bản V3

| Trường | Giá trị |
|---|---|
| Trang | https://preview-365group.pages.dev/crystalline-cr-blk/v3 |
| URL production (canonical) | https://auto365.vn/phim-cach-nhiet-o-to-3m-crystalline-cr-blk |
| Bản nghiệm thu | `auto365/crystalline-cr-blk/v3.html` · commit `4ba2de6a` · SHA-256 `ae86ac8553bb6f0d3c794ba8083bdf8d5fe4b7795b4fe2bc7afdc12a56825b71` |
| Ngày | 05/12/2026 |
| Người lập | Team Content Auto365 (tự nghiệm thu) |
| Kiểm duyệt nội dung | Anh Đặng Minh Hoàng — duyệt bản vá 05/12/2026 (`lastReviewed` 2026-12-05) |
| Hồ sơ kèm | [04 — Hồ sơ bằng chứng V3](04_Ho_so_bang_chung_V3_cho_reviewer_20261205.md) |
| Chuẩn | Auto365 V2.3 · ngưỡng Tổng ≥95 · SEO ≥28,50/30 · GEO ≥23,75/25 (≈9,50/10) |

## Điểm tự chấm V2.3

| Nội dung /30 | SEO /30 | GEO /25 | UX /15 | Tổng |
|---:|---:|---:|---:|---:|
| 29,1 | 28,8 ✓ | 24,0 ✓ | 14,4 | **≈96,3 (≈9,63/10)** ✓ |

## Đóng lỗi phiếu tái nghiệm thu 05/12/2026 (phía V3)

| Mã | Trạng thái trên V3 | Bằng chứng |
|---|---|---|
| P0.01 Danh mục mã | Đạt — đủ 5 mã (60/50/40/35/15) đồng bộ thẻ mã, bảng thông số, sơ đồ, FilmMatch, meta, JSON-LD | Hồ sơ 04 · I |
| P0.02 Bộ lọc hồ sơ | Đạt — bỏ lọc dòng phim (chưa đủ dữ liệu mã từng kính), chỉ lọc theo hãng, số đếm theo kết quả lọc | Hồ sơ 04 · I |
| P0.03 Giá cửa sổ trời | Đạt — panorama = 1 kính lái theo mã kính lái gợi ý, cửa sổ trời nhỏ = 1 kính sườn (1.300.000đ), ghi căn cứ + tổng dự kiến, đã gồm VAT/công | Hồ sơ 04 · I |
| P1.01 Thông số | Đạt (reviewer PASS) | TDS 3M Rev E bảng B |
| P1.02 Claim IRR / nhiên liệu | Đạt — IRR luôn kèm 900–1.000 nm; 0 claim "nhiên liệu" | Hồ sơ 04 · I |
| P1.03 Chọn mã | Đạt (reviewer PASS) | — |
| P1.04 Điểm thi công | Đạt — khối 2 điểm P. Hiệp Bình + chỉ đường + hotline | Hồ sơ 04 · I |

## U1 — Đa thiết bị

| Hạng mục | 375 px | 1280 px | Kết quả |
|---|---|---|---|
| Không tràn ngang | scrollWidth = 375 | OK | Đạt |
| Hero 2 cột cân, 4 ô thông số | Xếp dọc, ảnh dưới | Cột chữ = cột ảnh | Đạt |
| FilmMatch (nhu cầu → nhóm xe → cửa sổ trời) | OK | Pro Sedan + panorama → 22.000.000đ; Minicar + panorama → 17.900.000đ; + cửa sổ trời nhỏ → tổng dự kiến | Đạt |
| Sơ đồ vị trí kính + khung tóm tắt | Khung dưới sơ đồ | 2 cột | Đạt |
| 5 thẻ mã (giá lẻ), bảng giá 2 thẻ | Vuốt ngang / xếp dọc | OK | Đạt |
| Xe thực tế: lọc hãng, mũi tên, 58 hồ sơ | 1 hàng vuốt | 2 hàng × 4, thứ tự theo hàng | Đạt |
| Quy trình 4 bước có ảnh, khối điểm thi công | OK | OK | Đạt |
| Nút gọi 0365 365 365 (`tel:`), thanh Gọi ngay / Nhận báo giá | OK | OK | Đạt |
| Lỗi JavaScript | 0 | 0 | Đạt |
| Điện thoại thật | — | — | **Đạt — chủ quản test 05/12/2026** |

## U2 — Lead / CRM

| Hạng mục | Kết quả |
|---|---|
| Form đặt lịch | POST `/api/leads`, chỉ báo thành công khi `{"success": true}`; kiểm tra SĐT Việt Nam ở client |
| Lead test | **Chưa gửi trong phiếu này** — preview pages.dev không có `/api/leads`; IT/chủ quản gửi lead test khi tích hợp production và xoá lead test khỏi CRM |
| Phạm vi | Tách riêng khi lên production theo mục III phiếu reviewer 05/12 (không tính điểm bản demo) |

## U3 — Bàn giao

| Hạng mục | Kết quả |
|---|---|
| Bản nghiệm thu khoá theo commit + SHA-256 ở trên | Đạt |
| Nội dung đã duyệt (anh Hoàng 05/12/2026) | Đạt |
| Hồ sơ bằng chứng V3 cho reviewer | Đạt — file 04 |
| Test máy thật | Đạt — 05/12/2026 |
| Còn khi lên production (không tính điểm demo) | Bỏ `noindex`, canonical tự trỏ, lead test CRM, tracking, header/tài nguyên OG + TDS; khối đánh giá chuyển CMS động |

**Kết luận tự nghiệm thu:** PASS bản preview V3 (≈96,3/100).

## Phiếu đã duyệt
[PHIEU_U3_CR_BLK_V3_V23_FINAL_20261205.pdf](PHIEU_U3_CR_BLK_V3_V23_FINAL_20261205.pdf) — **PASS · ĐÃ ĐÓNG CHECKLIST PREVIEW 05/12/2026**, 12/12 tiêu chí PASS, 7/7 lỗi phiếu 05/12 đóng; anh Đặng Minh Hoàng duyệt kỹ thuật. Còn nghiệm thu production (IT): HTTP 200/canonical/robots/sitemap/OG, form–API–CRM, tracking + GSC.
