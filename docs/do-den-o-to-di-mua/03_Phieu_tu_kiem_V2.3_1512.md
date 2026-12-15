# 03 — Phiếu tự kiểm bài "Đèn ô tô đi mưa nên chọn loại nào để nhìn đường rõ hơn?" (V2.3)

| Mục | Giá trị |
|---|---|
| Ngày tự kiểm | 15/12/2026 (bản viết lại, thay bài chẩn đoán 14/12) |
| Chuẩn | Auto365 V2.3: Tổng ≥95 · SEO ≥28,50/30 · GEO ≥23,75/25 |
| Trang | https://preview-365group.pages.dev/do-den-o-to-di-mua/ (giữ URL live https://auto365.vn/do-den-o-to-di-mua, không cần 301) |
| Trạng thái | CHỜ DUYỆT — anh Đạo duyệt kỹ thuật; chưa có reviewedBy/lastReviewed |
| Lưu ý | Điểm team tự chấm, chưa phải điểm nghiệm thu độc lập |

## Điểm tự chấm
| Nhóm | Điểm | Căn cứ |
|---|---|---|
| C — Nội dung /30 | 27,8 | Ý định "chọn loại đèn" rõ: 4 đặc điểm ánh sáng khi mưa, kiểm tra trước khi lắp, 4 thẻ nhiệt màu, bảng 4 phương án (zin/bóng LED/bi gầm/dạng rời), Cos/Pha + chống chói, pháp lý, chi phí 6 việc, khi nào nên/chưa cần lắp, 5 ca xe thật. Giá 5 mẫu đối chiếu schema trang sản phẩm live 15/12. Không thành bài top sản phẩm (bảng mẫu chỉ đối chiếu nhiệt màu, dẫn sang Top 5). Trừ: ảnh chiếu tường, chưa có ảnh vùng sáng trên đường mưa thật; ca xe chưa ghi cơ sở/ngày thi công |
| S — SEO /30 | 28,6 | Title 55 ký tự/H1 chứa "đèn ô tô đi mưa", không năm, không `<br>`; meta 154 ký tự; canonical giữ slug; 1 H1, H2/H3 đúng thứ bậc; JSON-LD Organization/WebPage/Article/BreadcrumbList/FAQPage (9 câu khớp HTML) parse được; 2 ảnh 16:9 có alt, width/height, lazy; liên kết nội bộ tới Top 5 đèn gầm đi mưa, Đèn sương mù ô tô, bài live 11/12 (dải sáng rộng hay chiếu xa), đèn phá sương đi đèo, bi gầm 3 nhiệt màu, bóng LED, bi LED, bảng tra chân bóng, đèn gầm dạng rời, 5 trang sản phẩm, 5 bài ca. Trừ: ảnh chưa upload /uploads/images/ |
| G — GEO /25 | 22,7 | Trả lời nhanh ngay đầu bài; câu cơ chế có nguồn FHWA; pháp lý trích điều/khoản kèm link toàn văn; giá ghi nguồn + ngày + phạm vi (chưa VAT, công lắp); nêu giới hạn (watt không phải tiêu chí, ảnh tường không phải ảnh đường mưa). Trừ: chưa có kiểm duyệt kỹ thuật (lastReviewed); chưa có dữ liệu thử thực tế trên đường mưa |
| U — Trải nghiệm /15 | 13,2 | 1280 và 375: không tràn ngang (scrollWidth = viewport), bảng cuộn ngang có cột đầu dính, mục lục 1 cột trên mobile, nút ≥44px, CTA đầu bài/giữa bài/cuối bài mở popup; popup có Khu vực (chọn tỉnh, bắt buộc), chặn số sai, chỉ báo thành công khi `success === true`. Trừ: chưa test máy thật, chưa gửi thử lead production |
| **Tổng** | **≈92,3/100** | **Chưa đạt** (S 28,6 qua ngưỡng; G 22,7 < 23,75; tổng < 95) |

## Việc còn mở để đạt
| Việc | Phụ trách | Ảnh hưởng |
|---|---|---|
| Duyệt kỹ thuật (nhiệt màu, bóng LED vào chóa halogen, Cos/Pha khi mưa, tóm tắt pháp lý) → thêm reviewedBy + lastReviewed | Anh Đạo | G ≈ +1,3 |
| Ảnh vùng sáng thật trên đường mưa (trước/sau lắp) thay hoặc bổ sung ảnh chiếu tường | Kỹ thuật / designer | C/G ≈ +1 |
| Cơ sở + ngày thi công cho 5 ca xe | Chủ quản | C ≈ +0,3 |
| Test điện thoại thật; upload 2 ảnh lên CMS; IT publish | Chủ quản / IT | U ≈ +0,5 |

Ước tính sau khi đóng 4 việc: ≈95–95,5.

Bằng chứng giao diện: `bang-chung-ui-1512/` (den-o-to-di-mua-1280.png, den-o-to-di-mua-375.png, popup-375.png, anh-1-375.png, anh-2-375.png).
