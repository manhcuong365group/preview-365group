# Hồ sơ nộp lại KD-31 | Top bi gầm ô tô dưới 5 triệu

- URL preview: https://preview-365group.pages.dev/top-bi-gam-o-to-duoi-5-trieu/
- Phiên bản đã kiểm: commit `9cfd595373d8f16b689cad8e809a5f0222e0c076` (9cfd5953) trên main; nội dung trang sửa ở `f1e6374a`, `9cfd5953` chỉ thêm link phiếu vào khối Duyệt nội bộ.
- Ngày: 08/12/2026
- Người duyệt (theo xác nhận owner): anh Nguyễn Quang Đạo đã duyệt bản 05/12 và bản sửa 07/12 (theo xác nhận của owner). **Phần sửa mới ngày 08/12 (mục 1–4 bên dưới): CHỜ XÁC NHẬN**; không ký thay.
- Phạm vi: preview, chưa nghiệm thu production.

## Bảng từng mục phiếu KD-31

| Mục phiếu | Đã làm | Bằng chứng |
|---|---|---|
| 1. Cùng đơn vị, tách tiền thiết bị / VAT / công | Thêm khối `#bang-gia-don-vi`: mọi giá là đồng/cặp (SKU ghi "giá bộ 02 đèn"), chỉ tiền thiết bị; bảng 4 dòng thiết bị / VAT / công lắp / pát-dây-vật tư. Mỗi thẻ vẫn ghi "Chưa VAT, công lắp". | `index.html` id `bang-gia-don-vi`; ảnh `bang-chung-20261208/toan-trang-1280.png`, `toan-trang-375.png` |
| 2. Ngày đối chiếu + link SKU | Mở lại 8 trang SKU auto365.vn ngày 08/12/2026 (HTTP 200): 3.500.000 / 4.300.000 / 4.500.000 / 4.500.000 / 5.500.000 / 5.500.000 / 6.000.000 / 6.000.000, khớp trang; mọi SKU ghi "Giá bộ 02 đèn, chưa VAT; công lắp, pát và phụ kiện báo riêng theo xe". Ngày trong bài đổi "02/12" → "08/12/2026"; 8 link SKU có sẵn ở nút "Chi tiết sản phẩm". Titan 301 SKU còn gạch giá cũ 4.200.000đ, bài dùng giá bán 3.500.000đ. | `dateModified` 2026-12-08; byline "Đối chiếu giá và SKU 08/12/2026" |
| 3. Nhóm 5,5–6 triệu ghi rõ vượt ngân sách | Thêm nhãn "Vượt ngân sách 5 triệu" đầu nhóm; tiêu đề nhóm giữ "Nhỉnh thêm… so với ngân sách 5 triệu"; JSON-LD ItemList đã tách `#list` (4 mẫu) và `#list-nang-cap` (nhóm vượt). | HTML `.upgrade` đầu khối; ảnh toàn trang |
| 4. Không suy ra độ sáng | Giữ nguyên các câu "thông số công bố, không phải kết quả đo", "không suy ra độ sáng chỉ từ số watt". Không thêm khẳng định mới. | Thẻ F10 Pro V2, FAQ 5 |
| 5. Vai trò khác bài GTR; không nhân bản bảng | Bài cùng chủ đề của GTR: https://gtrvietnam.com/top-bi-gam-gia-re-duoi-5-trieu (site GTR, owner cung cấp 08/12/2026; không phải auto365.vn). Phân vai: bài Auto365 đi theo tuyến hốc 2/3 inch → nhiệt màu → chi phí hoàn thiện, có 2 ca lắp thật tại Trụ Sở Chính, và không nhân bản bảng của bài GTR. Trên trang chỉ có ghi chú vai trò trung tính (GTR G1 Turbo V2 nằm ở nhóm vượt ngân sách, link trang SKU auto365.vn); **không đặt link ra gtrvietnam.com** vì owner chưa đồng ý. | Khối `#bang-gia-don-vi` dòng cuối; không có link gtrvietnam.com trong `index.html` |
| 6. Link hub bi gầm và SKU | Link hub `https://auto365.vn/nang-cap-anh-sang-bi-gam` ở khối phân vai, lead, breadcrumb; 8 link SKU. | HTML |
| 7. Title/H1 giữ "đáng mua hiện nay" | Giữ nguyên (owner chốt 05/12). | `<title>`, `<h1>` |
| 8. U1 / U2 / U3 V2.3 | U3: phiếu PDF 05/12 (12/12 PASS, SHA 071ff360, theo xác nhận owner) và tái kiểm 07/12 giữ nguyên, **chưa chấm lại cho phần 08/12**. U1/U2: chưa có phiếu chấm riêng cho bản 9cfd5953 — chờ reviewer/owner, không suy ra đã đạt. | PDF `PHIEU_U3_…_20261205.pdf` |
| 9. Mobile 375 | Playwright 375px: không tràn ngang (overflowX = 0); bảng đơn vị cuộn ngang trong khung (520/299). 1280: không tràn. | `toan-trang-375.png`, `toan-trang-1280.png` |
| Không áp dụng | Sửa URL / canonical: không đổi URL đang có. JSON-LD giá: bài không có Offer, không phải sửa. | — |

## Chờ IT production (không làm ở preview)
URL production đang soft 404; canonical, og:url, sitemap, link từ hub, bỏ noindex, `/api/leads`, xoá `#internal-check` và thư mục `phieu-duyet/` khi lên production.

## Hỏi owner
1. Có đồng ý đặt link ra bài GTR (gtrvietnam.com/top-bi-gam-gia-re-duoi-5-trieu) trên trang không? Hiện chưa link.
2. Anh Đạo xác nhận phần sửa 08/12.
3. Nhãn "W/đèn" và dấu "~" theo SKU (Product xác nhận); ca Honda BR-V (mục cũ).
