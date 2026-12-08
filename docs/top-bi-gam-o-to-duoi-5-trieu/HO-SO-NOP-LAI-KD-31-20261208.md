# Hồ sơ nộp lại KD-31 | Top bi gầm ô tô dưới 5 triệu

- URL preview: https://preview-365group.pages.dev/top-bi-gam-o-to-duoi-5-trieu/
- Phiên bản đã kiểm: commit `348f9d355666f4c207d5939d79e6dfaaec96feb5` (348f9d35) trên main. Nội dung sửa KD-31 ở `9cfd5953`; `348f9d35` thêm ghi nhận ĐÃ DUYỆT 08/12, lastReviewed 2026-12-08 và link phiếu U3 bản 08/12.
- Ngày: 08/12/2026
- Người duyệt (theo xác nhận owner): anh Nguyễn Quang Đạo đã duyệt bản 05/12, bản sửa 07/12 và **phần sửa 08/12 (mục 1–4 bên dưới) — ĐÃ DUYỆT theo xác nhận của owner ngày 08/12/2026**; không chèn chữ ký, không ký thay. Phiếu U3 V2.3 bản 08/12: `phieu-duyet/PHIEU_U3_TOP_BI_GAM_DUOI_5_TRIEU_V23_DA_DUYET_20261208.pdf`.
- Phạm vi: preview, chưa nghiệm thu production.

## Bảng từng mục phiếu KD-31

| Mục phiếu | Đã làm | Bằng chứng |
|---|---|---|
| 1. Cùng đơn vị, tách tiền thiết bị / VAT / công | Thêm khối `#bang-gia-don-vi`: mọi giá là đồng/cặp (SKU ghi "giá bộ 02 đèn"), chỉ tiền thiết bị; bảng 4 dòng thiết bị / VAT / công lắp / pát-dây-vật tư. Mỗi thẻ vẫn ghi "Chưa VAT, công lắp". | `index.html` id `bang-gia-don-vi`; ảnh `bang-chung-20261208/toan-trang-1280.png`, `toan-trang-375.png` |
| 2. Ngày đối chiếu + link SKU | Mở lại 8 trang SKU auto365.vn ngày 08/12/2026 (HTTP 200): 3.500.000 / 4.300.000 / 4.500.000 / 4.500.000 / 5.500.000 / 5.500.000 / 6.000.000 / 6.000.000, khớp trang; mọi SKU ghi "Giá bộ 02 đèn, chưa VAT; công lắp, pát và phụ kiện báo riêng theo xe". Ngày trong bài đổi "02/12" → "08/12/2026"; 8 link SKU có sẵn ở nút "Chi tiết sản phẩm". Titan 301 SKU còn gạch giá cũ 4.200.000đ, bài dùng giá bán 3.500.000đ. | `dateModified` 2026-12-08; byline "Đối chiếu giá và SKU 08/12/2026" |
| 3. Nhóm 5,5–6 triệu ghi rõ vượt ngân sách | Thêm nhãn "Vượt ngân sách 5 triệu" đầu nhóm; tiêu đề nhóm giữ "Nhỉnh thêm… so với ngân sách 5 triệu"; JSON-LD ItemList đã tách `#list` (4 mẫu) và `#list-nang-cap` (nhóm vượt). | HTML `.upgrade` đầu khối; ảnh toàn trang |
| 4. Không suy ra độ sáng | Giữ nguyên các câu "thông số công bố, không phải kết quả đo", "không suy ra độ sáng chỉ từ số watt". Không thêm khẳng định mới. | Thẻ F10 Pro V2, FAQ 5 |
| 5. Vai trò khác bài GTR; không nhân bản bảng | Bài cùng chủ đề của GTR: https://gtrvietnam.com/top-bi-gam-gia-re-duoi-5-trieu (site GTR, owner cung cấp 08/12/2026; không phải auto365.vn). Phân vai: bài Auto365 đi theo tuyến hốc 2/3 inch → nhiệt màu → chi phí hoàn thiện, có 2 ca lắp thật tại Trụ Sở Chính, và không nhân bản bảng của bài GTR. Trên trang chỉ có ghi chú vai trò trung tính (GTR G1 Turbo V2 nằm ở nhóm vượt ngân sách, link trang SKU auto365.vn); **không đặt link ra gtrvietnam.com** vì owner chưa đồng ý. Đã đóng mục thiếu URL/phân vai (commit `30eac3c9`). | Khối `#bang-gia-don-vi` dòng cuối; không có link gtrvietnam.com trong `index.html` |
| 6. Link hub bi gầm và SKU | Link hub `https://auto365.vn/nang-cap-anh-sang-bi-gam` ở khối phân vai, lead, breadcrumb; 8 link SKU. | HTML |
| 7. Title/H1 giữ "đáng mua hiện nay" | Giữ nguyên (owner chốt 05/12). | `<title>`, `<h1>` |
| 8. U1 / U2 / U3 V2.3 | Đã lập phiếu U3 V2.3 bản 08/12 (12/12 tiêu chí PASS, kiểm Playwright trên preview thật 1280/375: 12/12 ảnh, không tràn ngang, popup mở đúng, JSON-LD 7 FAQ khớp, lastReviewed/dateModified 2026-12-08). Nguyễn Quang Đạo – Kỹ thuật: ĐÃ DUYỆT theo xác nhận owner 08/12; Ngọc Trân – SEO: ĐÃ KIỂM TRA VÀ XÁC NHẬN PASS. | PDF https://preview-365group.pages.dev/top-bi-gam-o-to-duoi-5-trieu/phieu-duyet/PHIEU_U3_TOP_BI_GAM_DUOI_5_TRIEU_V23_DA_DUYET_20261208.pdf; phiếu 05/12 giữ nguyên |
| 9. Mobile 375 | Playwright 375px: không tràn ngang (overflowX = 0); bảng đơn vị cuộn ngang trong khung (520/299). 1280: không tràn. | `toan-trang-375.png`, `toan-trang-1280.png` |
| Không áp dụng | Sửa URL / canonical: không đổi URL đang có. JSON-LD giá: bài không có Offer, không phải sửa. | — |

## Chờ IT production (không làm ở preview)
URL production đang soft 404; canonical, og:url, sitemap, link từ hub, bỏ noindex, `/api/leads`, xoá `#internal-check` và thư mục `phieu-duyet/` khi lên production.

## Trạng thái đóng 2 mục (cập nhật 08/12/2026)
| Mục từng ghi "thiếu" | Trạng thái | Link bằng chứng |
|---|---|---|
| URL + phân vai bài GTR (mục 5) | **ĐÃ ĐÓNG.** URL bài GTR: https://gtrvietnam.com/top-bi-gam-gia-re-duoi-5-trieu (owner cung cấp 08/12/2026). Phân vai ghi trong hồ sơ: Auto365 = tuyến hốc 2/3 inch → nhiệt màu → chi phí hoàn thiện, có ca thật; không nhân bản bảng GTR. | Commit `30eac3c9`; bảng mục 5 phía trên |
| Phiếu reviewer/U3 V2.3 bản 08/12 (mục 8) | **ĐÃ CÓ.** Anh Nguyễn Quang Đạo ĐÃ DUYỆT theo xác nhận owner 08/12/2026 (không chèn chữ ký); Ngọc Trân – SEO PASS. Phiếu dựng ở `b92a1f85`, dàn lại theo mẫu ở `cffdfd7e`. | PDF preview: https://preview-365group.pages.dev/top-bi-gam-o-to-duoi-5-trieu/phieu-duyet/PHIEU_U3_TOP_BI_GAM_DUOI_5_TRIEU_V23_DA_DUYET_20261208.pdf |

Biên bản `RA-SOAT-KD-31-20261208.md` (rà soát sớm trong ngày 08/12) ghi mục 5 và 8 "chưa đạt" là tại thời điểm đó; trạng thái hiện hành là bảng trên.

## Hỏi owner (còn mở)
1. Có đồng ý đặt link ra bài GTR (gtrvietnam.com/top-bi-gam-gia-re-duoi-5-trieu) trên trang không? Hiện chưa link (đây là câu hỏi đặt link, không phải thiếu URL).
2. Nhãn "W/đèn" và dấu "~" theo SKU (Product xác nhận); ca Honda BR-V (mục cũ).
