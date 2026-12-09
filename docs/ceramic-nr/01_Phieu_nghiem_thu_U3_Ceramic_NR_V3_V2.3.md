# 01 — Phiếu nghiệm thu U3 (V2.3): Landing 3M Ceramic NR (Ceramic Hybrid) — bản V3

| Trường | Giá trị |
|---|---|
| Trang preview | https://preview-365group.pages.dev/phim-cach-nhiet-o-to-3m-ceramic-hybrid/v3 |
| URL production (canonical) | https://auto365.vn/phim-cach-nhiet-o-to-3m-ceramic-hybrid |
| Bản nghiệm thu | `auto365/phim-cach-nhiet-o-to-3m-ceramic-hybrid/v3.html` · commit `56d67237` · SHA-256 `796313f447918b73513e0e833d1d62facc28086f3a00c37b007758e64ec4391d` |
| Ngày | 09/12/2026 |
| Người lập | Team Content Auto365 (tự nghiệm thu) |
| Kiểm duyệt nội dung | Anh Đặng Minh Hoàng — duyệt bản V3 và toàn bộ phần bổ sung ngày 09/12/2026 (`lastReviewed` 2026-12-09) |
| Chuẩn | Auto365 V2.3 · ngưỡng Tổng ≥95 · SEO ≥28,50/30 · GEO ≥23,75/25 |

## Điểm tự chấm V2.3

| Nội dung /30 | SEO /30 | GEO /25 | UX /15 | Tổng |
|---:|---:|---:|---:|---:|
| 30,0 | 28,8 ✓ | 24,0 ✓ | 14,7 | **≈97,3 (≈9,73/10)** ✓ |

Trừ điểm còn lại: SEO −1,2 (preview `noindex`, chưa có dữ liệu GSC — xử lý lúc production); GEO −1,0 (khối đánh giá tĩnh, chưa đồng bộ CMS); UX −0,3 (lead test chỉ gửi được trên production).

## I. Phạm vi dựng lại so với bài live

| Hạng mục | Cách xử lý trên V3 |
|---|---|
| Title, H1, canonical, 11 câu FAQ | Giữ nguyên bài live để giữ thứ hạng |
| Schema | Giữ các node live (WebSite, Organization, BreadcrumbList, WebPage, Article, Product + AggregateOffer + AggregateRating, Person, VideoObject, Service, AutoRepair) + FAQPage, ItemList 8 ca |
| Nội dung bài live | Đủ ý: là gì / công nghệ, lợi ích thực tế, bảng thông số 4 mã, chọn mã theo vị trí kính, 4 thẻ mã, phối theo 6 nhóm xe, bảng giá, video, xe thực tế, GPS/Bluetooth/ETC-VETC, so sánh 3 dòng, chứng nhận + 91 điểm thi công, quy trình, bảo hành + 2 cách kiểm tra chính hãng, 12 đánh giá, cẩm nang |
| Chống trùng hub | Mục "Cách đọc VLT/TSER/IRER/IRR" và "Lưu ý đọc thông số" thay bằng 1 câu + link bài riêng và bài quy định; chi tiết 3 dòng phim link hub 3M |
| Thu gọn | 91 chi nhánh, bảng so sánh 3 dòng, 2 cách kiểm tra chính hãng, 6/12 đánh giá đặt trong accordion (vẫn nằm trong HTML) |

## II. Kiểm tra kỹ thuật

| Hạng mục | Kết quả |
|---|---|
| Title 60 ký tự · meta description 151 ký tự · 1 H1 · 17 H2 | Đạt |
| JSON-LD parse | Đạt — 12 loại node |
| FAQ schema ↔ FAQ hiển thị | Đạt — 11/11 khớp |
| `dateModified` / `lastReviewed` | 2026-12-09 / 2026-12-09 |
| Link + ảnh ngoài (164 URL) | Đạt — 100% HTTP 200 |
| Anchor nội bộ, id trùng | Đạt — 0 lỗi |
| Ảnh lỗi trên bản online (49 ảnh) | Đạt — 0 |
| Lỗi JavaScript | Đạt — 0 |
| Từ claim quá (nhất/tuyệt đối/đảm bảo…) | Đạt — chỉ còn "gần nhất"; câu "đi đêm" là trích dẫn anh Hoàng đã duyệt |
| Đồng bộ giá | Đạt — 5,9 / 7,9 / 9,5tr trọn xe; kính lái 2,6tr; cặp kính sườn 1,7tr; kính sau 1,9tr; cửa sổ trời nhỏ từ 850.000đ; panorama từ 2,6tr (đã gồm VAT) |
| Nguồn số liệu | Catalog 3M Ceramic NR VN 03/2026 (kính xanh 6 mm, VLT 73%); bảng so sánh ghi nguồn catalog 3 dòng + bảng giá 3M Auto365 từ 06/2026 |

## III. U1 — Đa thiết bị

| Hạng mục | 375 px | 1280 px | Kết quả |
|---|---|---|---|
| Không tràn ngang | scrollWidth = 375 | OK | Đạt |
| Menu neo | Ẩn, thanh Gọi ngay / Nhận báo giá | 1 dòng | Đạt |
| FilmMatch (nhu cầu → nhóm xe → cửa sổ trời) | OK | 36 tổ hợp ra đúng giá | Đạt |
| Lợi ích + ảnh | Bảng vừa màn hình | Ảnh cạnh bảng | Đạt |
| Phối theo dòng xe | Thẻ vuốt ngang | Bảng 5 cột | Đạt |
| GPS/VETC, so sánh 3 dòng, thẻ mã, chứng nhận | Vuốt ngang | Lưới | Đạt |
| Xe thực tế 8 ca, lọc hãng | 1 hàng vuốt | OK | Đạt |
| Đánh giá 6 + "Xem thêm 6" | OK | OK | Đạt |
| Nút `tel:0365365365` | OK | OK | Đạt |
| Điện thoại thật | — | — | **Đạt — chủ quản test 09/12/2026** |

## IV. U2 — Lead / CRM

| Hạng mục | Kết quả |
|---|---|
| Form đặt lịch | POST `/api/leads`, `source_page` = "Ceramic NR preview v3", chỉ báo thành công khi `{"success": true}`; kiểm tra SĐT Việt Nam ở client |
| Lead test | Chưa gửi — preview pages.dev không có `/api/leads`; IT gửi lead test khi tích hợp production và xoá khỏi CRM |

## V. U3 — Bàn giao

| Hạng mục | Kết quả |
|---|---|
| Bản nghiệm thu khoá theo commit + SHA-256 | Đạt |
| Nội dung đã duyệt (anh Hoàng 09/12/2026) | Đạt |
| Test máy thật | Đạt — 09/12/2026 |
| Còn khi lên production (không tính điểm preview) | Bỏ `noindex`, canonical tự trỏ, lead test CRM, tracking + GSC, sitemap/OG, khối đánh giá chuyển CMS động |

**Kết luận tự nghiệm thu:** PASS bản preview V3 (≈97,3/100), qua 3 ngưỡng V2.3.
