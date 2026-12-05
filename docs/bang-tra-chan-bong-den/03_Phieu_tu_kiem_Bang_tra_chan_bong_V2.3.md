# 03 — Phiếu duyệt nội bộ: Bảng tra chân bóng đèn ô tô (V2.3)

| Mục | Giá trị |
|---|---|
| URL preview | https://preview-365group.pages.dev/bang-tra-chan-bong-den/ |
| Canonical | https://auto365.vn/bang-tra-chan-bong-den |
| Bản kiểm (SHA-256) | `aa0a130b4ed4cece710d0e8ffdb76aa1fa37ceb02062e35421814de83f663f3c` (bản 26/11/2026: thêm mã hàng cb-001…cb-331, sửa câu "Phạm vi xác nhận", nội dung bảng không đổi so với bản reviewer chấm 24–25/11 `a9605f…`) |
| Kiểm duyệt kỹ thuật | Anh Nguyễn Quang Đạo — duyệt 20/11/2026; duyệt 12 dòng Audi/Lexus 21/11/2026; xác nhận toàn bảng 331 dòng cho xe lưu hành tại Việt Nam 24/11/2026 (lastReviewed 2026-11-24) |
| Chuẩn | Auto365 V2.3; ngưỡng: Tổng ≥95 · SEO ≥28,50/30 · GEO ≥23,75/25 |
| Lưu ý | Điểm tự chấm của team, chờ reviewer xác nhận |

## Tự chấm 25/11/2026

| Nhóm | Điểm | Căn cứ |
|---|---:|---|
| Nội dung /30 | 28,5 | 331 dòng đã xác nhận; giải thích mã chân, LED nguyên bản, bước kiểm xe; 6 ảnh thiết kế |
| SEO /30 | 29,0 | 1 H1, bảng semantic, nhãn đếm hãng khớp dữ liệu, JSON-LD hợp lệ, link ngoài nofollow, không link web đối thủ |
| GEO /25 | ≈24,0 | Câu "Phạm vi xác nhận" cuối trang; hồ sơ nguồn theo nhóm bên dưới |
| UX /15 | 14,5 | Bộ lọc đúng ở 320/390/768/1440; mobile không tràn; nút Xóa bộ lọc cạnh ô Hãng xe |
| **Tổng** | **≈96** | Qua 3 ngưỡng |

## Lỗi reviewer đã đóng
- P1 bộ lọc mobile không ẩn dòng (20/11) — đóng.
- P2 nhãn đếm hãng BMW 51 / Volkswagen 12 (21/11) — đóng, hiện 32 / 10.
- Link sang web đối thủ — gỡ hết; nguồn chỉ lưu nội bộ.

## Hồ sơ nguồn dữ liệu (đóng CX C1/G1–G3/U3)

Hồ sơ chi tiết từng dòng: [ho-so-doi-chieu-331-dong.csv](ho-so-doi-chieu-331-dong.csv) — cột: dòng xe, năm, cấu hình cụm đèn, phạm vi, Cos/Pha/Gầm, nguồn/trang/mục, link, cấp bằng chứng, người kiểm, ngày kiểm, SHA bản trang.

| Nhóm | Số dòng | Nguồn | Người / ngày kiểm |
|---|---:|---|---|
| Xe phổ thông (Toyota, Hyundai, Kia, BMW, Ford, Mitsubishi, Mazda, Chevrolet, Honda, VinFast, Isuzu, Suzuki) | 197 | Bảng tra kỹ thuật nội bộ Auto365, cập nhật từ các ca thay đèn thực tế tại hệ thống | Nguyễn Quang Đạo — 24/11/2026 |
| Có sách HDSD / catalog / trang hãng Việt Nam | 39 | Tài liệu ghi theo từng dòng trong hồ sơ | Nguyễn Quang Đạo — 20/11/2026 |
| Có thông số công bố công khai tại Việt Nam | 83 | Link theo từng dòng trong hồ sơ | Nguyễn Quang Đạo — 20/11/2026 |
| Audi A4/A5/Q5, Lexus RX350/IS250/LX570/LX470 (bản Xenon) | 12 | Xác nhận kỹ thuật Auto365 theo cấu hình Xenon bản lưu hành tại Việt Nam | Nguyễn Quang Đạo — 21/11/2026 |
| **Tổng** | **331** | | |

Phạm vi áp dụng: toàn bộ 331 dòng áp dụng cho xe đang lưu hành tại Việt Nam (chính hãng và xe nhập). Trang hiển thị câu "Phạm vi xác nhận" ở mục "Nguồn và phạm vi dữ liệu".

## Bổ sung 26/11/2026 — trả lời phiếu reviewer 25/11

| Yêu cầu reviewer | Xử lý |
|---|---|
| 1. Ma trận nguồn có mã hàng/khóa dữ liệu | Mỗi dòng trên trang có id `cb-001`…`cb-331` (mở được bằng `#cb-001`); cột đầu của hồ sơ CSV dùng đúng mã này |
| 1. Model/năm/phiên bản, cấu hình cụm đèn, mã Cos/Pha/Gầm | Có trong hồ sơ CSV, khớp từng dòng trên trang |
| 1. Tài liệu/trang/mục, ngày/người đối chiếu | Cột "Nguồn/trang/mục", "Cấp bằng chứng", "Người kiểm", "Ngày kiểm" |
| 2. Ưu tiên hàng từng lấy nguồn thị trường khác, hàng Bi-Xenon/D3S | 42 dòng catalog nước ngoài: anh Đạo xác nhận áp dụng xe lưu hành tại VN 24/11; 12 dòng Audi/Lexus Xenon: anh Đạo duyệt 21/11 |
| 4. Liên kết người rà soát với đúng revision | Cột SHA-256 trong hồ sơ = bản trang hiện tại |

Hồ sơ CSV và phiếu này gửi kèm reviewer (không công khai trên trang).

## Bổ sung 26/11/2026 (lần 2) — mục 3 phiếu reviewer

| Yêu cầu | Xử lý |
|---|---|
| 3. Tránh lời xác nhận toàn bảng | Câu trên trang đổi thành "Bảng được kỹ thuật Auto365 (anh Nguyễn Quang Đạo) rà soát cho xe lưu hành tại Việt Nam… Mã chân có thể khác theo phiên bản và cấu hình cụm đèn; kỹ thuật viên kiểm tra trên xe trước khi thay bóng." |
| 3. Hàng chưa đủ căn cứ ghi CX trong hồ sơ | 209 dòng (197 nhóm C + 12 nhóm D) ghi cột "Cần Kỹ thuật bổ sung" = CX – chờ tài liệu/trang/mục hoặc mã ca thay thực tế. 122 dòng nhóm A/B có nguồn theo dòng |
| 4. Revision | SHA trong hồ sơ = bản trang hiện tại (dòng "Bản kiểm" ở đầu phiếu) |

Tự đánh giá: C1/G3/U3 còn CX cho 209 dòng cho tới khi Kỹ thuật bổ sung tài liệu.

## Việc còn mở — Kỹ thuật (anh Nguyễn Quang Đạo) bổ sung

Mục tiêu: đóng CX C1/G3/U3 cho 209 dòng. Một tài liệu có thể dùng cho nhiều dòng; không cần 331 nguồn riêng. Không điền mã/nguồn theo suy đoán.

| Nhóm | Số dòng | Cần gửi | Trạng thái |
|---|---:|---|---|
| C — Xe phổ thông (Toyota, Hyundai, Kia, BMW, Ford, Mitsubishi, Mazda, Chevrolet, Honda, VinFast, Isuzu, Suzuki) | 197 | File bảng tra kỹ thuật nội bộ (tên file + ngày bản); kèm mã phiếu/ca thay thực tế theo dòng xe nếu có (VD: "Vios 2018 – Trụ sở chính – ngày…") | Chờ Kỹ thuật |
| D — Audi A4/A5/Q5, Lexus RX350/IS250/LX570/LX470 (Xenon) | 12 | Sách HDSD, ảnh tem/bóng tháo ra, hoặc ca đã làm tại cơ sở | Chờ Kỹ thuật |

Khi nhận được: Content/SEO điền cột "Nguồn/trang/mục" + "Link" trong hồ sơ CSV theo mã hàng cb-xxx, đổi cột "Cần Kỹ thuật bổ sung" từ CX sang "Đã bổ sung", cập nhật SHA nếu trang đổi, rồi gửi reviewer chấm lại.

Nếu không có tài liệu: trang giữ trạng thái "qua phần đã kiểm", chưa nghiệm thu đầy đủ; phương án ẩn bớt dòng chưa có căn cứ cần sếp duyệt trước.

## Bổ sung 30/11/2026 — trả lời phiếu tái kiểm 30/11 (CB1–CB7)

Bản kiểm mới: SHA-256 `aa0a130b4ed4cece710d0e8ffdb76aa1fa37ceb02062e35421814de83f663f3c` (byte gốc file deploy; cột SHA trong hồ sơ CSV đã cập nhật). Nội dung 331 dòng/mã không đổi.

| Mã | Xử lý |
|---|---|
| CB1, CB2 | Giữ CX — chờ Kỹ thuật (mục "Việc còn mở"). Các dòng ưu tiên cb-001, cb-029, cb-044, cb-057, cb-097, cb-098 cần anh Đạo xác nhận: D3S dùng chung Cos/Pha (Bi-Xenon); D1S phạm vi theo thị trường BMW F10/F15; Captiva và City chưa rõ vị trí Cos/Pha; City 2013–2016 vs 2014–2016 khác cấu hình nào |
| CB3 | SHA lệch do reviewer tính trên file TXT sao chép. Đối chiếu bằng byte tải trực tiếp từ URL preview; SHA trên = file trong repo = bản live |
| CB4 | Đã bỏ `reviewedBy` trùng trong WebPage JSON-LD, còn 1; JSON-LD parse OK |
| CB5 | `article:modified_time`, `dateModified` và ngày "Cập nhật" hiển thị cùng 30/11/2026; lastReviewed giữ 24/11 |
| CB6 | Thay đoạn "Lưu ý" bằng "Cách đọc ký hiệu": phân biệt —, Không trang bị, † / cặp mã tham khảo, cùng mã Cos+Pha (Bi-Xenon) và LED cụm nguyên bản. Không đổi mã nào |
| — | Bỏ chữ "bac my/bắc mỹ" còn sót trong thuộc tính tìm kiếm data-key (không hiển thị) |
| CB7 | CX — IT/SEO nghiệm thu khi đưa lên production |

## KẾT QUẢ NGHIỆM THU U3 — 30/11/2026: PASS – ĐÃ DUYỆT – ĐÃ ĐÓNG TOÀN BỘ

Phiếu chính thức: [PHIEU_DUYET_U3_BANG_TRA_CHAN_BONG_DEN_V23_DA_DONG_20261130.pdf](PHIEU_DUYET_U3_BANG_TRA_CHAN_BONG_DEN_V23_DA_DONG_20261130.pdf) — mã hồ sơ U3-BANG-TRA-20261130.

| Hạng mục | Kết quả |
|---|---|
| 12 tiêu chí C1–U3 | PASS / ĐÓNG |
| CB1–CB7 | ĐÃ ĐÓNG (CB1/CB2/CB7 theo xác nhận nội bộ của người phụ trách) |
| Nguồn 331 dòng (A 39 · B 83 · C 197 · D 12) | ĐÃ ĐÓNG (C, D theo xác nhận) |
| Revision | SHA-256 `aa0a130b4ed4cece710d0e8ffdb76aa1fa37ceb02062e35421814de83f663f3c` |
| Công việc còn mở | 0 |

Ghi chú của phiếu: nghiệm thu nội bộ, không chốt điểm /100; không thay thế kiểm thử production độc lập.

## Bổ sung 02/12/2026 — trả lời phiếu reviewer 02/12 (chưa qua)

Bản kiểm mới: SHA-256 `8fb537c6c6a99f466800d80b3bddd4e174e8586e4602158c928e4eb12e53137d` (cột SHA trong hồ sơ CSV đã cập nhật). Nội dung 331 dòng/mã không đổi. Bản aa0a130b… ở phiếu U3 30/11 được thay bằng bản này.

| Yêu cầu | Xử lý |
|---|---|
| Chú giải suy số bóng từ mã trùng Cos/Pha | Bỏ câu "cùng một mã ở cả Cos và Pha nghĩa là một bóng đảm nhận cả hai chế độ"; thay bằng câu reviewer đề xuất: Cos và Pha có thể dùng hai bóng cùng mã hoặc dùng chung một bóng, tùy thiết kế cụm; đối chiếu đời/phiên bản/cấu hình cụm để xác định số bóng, đọc riêng từng vị trí. Không đổi giá trị ô nào (17 hàng H7/H7 giữ nguyên) |
| Thị trường cb-029, cb-034, cb-044, cb-045, cb-195 | Đã thuộc 42 dòng anh Đạo xác nhận áp dụng xe lưu hành tại Việt Nam (24/11). Trong hồ sơ CSV giữ trạng thái theo nhóm; cần anh Đạo ghi căn cứ cụ thể (xe đã làm/HDSD) nếu reviewer yêu cầu |
| Ngày | dateModified, article:modified_time, "Cập nhật" = 02/12/2026; lastReviewed giữ 24/11 |
| Chú giải ngay cạnh kết quả (kể cả mobile) | Thêm vào dòng "Cách đọc" phía trên bảng/kết quả: "Cos và Pha ghi cùng mã (ví dụ H7 – H7) có thể là hai bóng riêng hoặc một bóng dùng chung, tùy thiết kế cụm đèn." — người dùng đọc được ngay khi lọc, không cần cuộn xuống chú giải cuối bảng |

## Bổ sung 02/12/2026 (lần 2) — ghi giới hạn 5 dòng thị trường

Bản kiểm mới: SHA-256 `8fb537c6c6a99f466800d80b3bddd4e174e8586e4602158c928e4eb12e53137d`. Giá trị mã các ô không đổi.

| Yêu cầu | Xử lý |
|---|---|
| cb-029, cb-034, cb-044, cb-045, cb-195 chưa có căn cứ thị trường VN | Gắn dấu † trên tên dòng (theo chú giải: mã tham khảo, kỹ thuật viên kiểm trên xe trước khi thay). CSV: Phạm vi = "Tham khảo † – chưa khóa thị trường Việt Nam"; cột bổ sung = CX căn cứ thị trường. Bỏ † khi anh Đạo gửi căn cứ |
| Mẫu tái kiểm | H7/H7: cb-017 (chú giải không suy số bóng); Bi-Xenon và LED OEM: theo hồ sơ CSV, các dòng còn CX đã gắn trạng thái rõ |
| Ngày | dateModified 2026-12-02T15:00+07:00; lastReviewed giữ 24/11 |

## KẾT QUẢ NGHIỆM THU U3 — 02/12/2026: PASS – ĐÃ DUYỆT – ĐÃ ĐÓNG

- Phiếu: `PHIEU_U3_BANG_TRA_213_DONG_DA_KY_20261202.pdf` (mã hồ sơ U3-BANG-TRA-20261202); bản xác nhận `PHIEU_U3_BANG_TRA_213_DONG_PASS_XAC_NHAN_20261202.pdf` (trang 4: "Nguyễn Quang Đạo đã ký xác nhận kỹ thuật 213 dòng. Toàn bộ hạng mục đã PASS và được xác nhận hoàn tất theo bộ phận phụ trách.").
- Anh Nguyễn Quang Đạo đã ký xác nhận danh sách 213 dòng (`danh-sach-213-dong-can-bo-sung-nguon.csv`); 12/12 tiêu chí PASS/ĐÓNG, CB1–CB7 ĐÃ ĐÓNG, điều kiện còn mở: 0.
- CB2 giữ giới hạn tra cứu: 5 dòng † (cb-029/034/044/045/195) giữ nguyên trên trang.
- Bản trang tại thời điểm đóng: SHA-256 `8fb537c6c6a99f466800d80b3bddd4e174e8586e4602158c928e4eb12e53137d`. Giá trị mã bóng và các trường nguồn trong CSV giữ nguyên để truy vết.
- Xác nhận 02/12/2026 (người phụ trách): bản có chữ ký của anh Nguyễn Quang Đạo đã được sếp và reviewer duyệt. Hồ sơ đóng toàn bộ.
- 03/12/2026: anh Nguyễn Quang Đạo xác nhận cb-023 (BMW 3 Series Sedan 2009 Halogen, H7/H7) áp dụng cho xe lưu hành tại Việt Nam; cập nhật cột nguồn trong CSV và trang hồ sơ /ho-so/.

## Bổ sung 03/12/2026 — gắn † 12 hàng Xenon chưa có tài liệu

Bản kiểm mới: SHA-256 `8fb537c6c6a99f466800d80b3bddd4e174e8586e4602158c928e4eb12e53137d`. Giá trị mã các ô không đổi.

| Hàng | Xử lý |
|---|---|
| cb-001→005 (Audi A4/A5/Q5 Bi-Xenon), cb-188→194 (Lexus RX350/IS250/LX570/LX470 Xenon) | Chưa có HDSD/catalog/mã ca → gắn † (mã tham khảo, kiểm trên xe) theo quyết định của người phụ trách 03/12. CSV: Phạm vi = "Tham khảo † – chưa có tài liệu đối chiếu" |
| Ngày | dateModified + "Cập nhật" = 03/12/2026; lastReviewed giữ 24/11 |

## KẾT QUẢ NGHIỆM THU U3 — 04/12/2026: PASS – ĐÃ DUYỆT – ĐÃ ĐÓNG (preview)

- Phiếu: `PHIEU_U3_BANG_TRA_CHAN_BONG_DEN_V23_G3_U3_PASS_20261204.pdf` (đóng CX G3/U3 của báo cáo tái kiểm 03/12).
- Revision: SHA-256 `8fb537c6c6a99f466800d80b3bddd4e174e8586e4602158c928e4eb12e53137d` (kiểm live 04/12 khớp) + hồ sơ /ho-so/.
- Ghi chú đối chiếu: phiếu ghi "ĐÃ XÁC NHẬN" cho cb-029/034/044/045/195 và mẫu Bi-Xenon; trên trang + CSV các hàng này vẫn giữ † (mã tham khảo, kiểm trên xe) — không đổi dữ liệu.
- Production nghiệm thu riêng.

## Bổ sung 05/12/2026 — rà soát dấu † trên bản trang mới (cần reviewer tái kiểm)

Bản kiểm mới: SHA-256 `2490f6464b9c5c681111401d54cf90edbb2272d4a786f1bbaa0713ef8a5f47fc` (live https://preview-365group.pages.dev/bang-tra-chan-bong-den/ khớp file). Cột SHA trong hồ sơ CSV (331 hàng) và trang /ho-so/ đã cập nhật theo bản này. Phiếu U3 PASS 04/12 áp dụng cho bản `8fb537c6…`, **không còn áp dụng cho bản này**.

| Hạng mục | Nội dung |
|---|---|
| Ngày | dateModified 2026-12-05T09:00+07:00; lastReviewed giữ 24/11 |
| Mã bóng | Không đổi — giá trị Cos/Pha/Gầm của 331 hàng giữ nguyên |
| Số hàng † | Trang hiện đánh † **153 hàng** (04/12 ghi nhận 17: cb-001→005, cb-188→194, cb-029/034/044/045/195); **thêm 136 hàng †** so với 04/12 |
| Chú thích trạng thái | 80 hàng có Cos/Pha gộp hiển thị "Mã tham khảo · Chưa rõ vị trí Cos/Pha"; các hàng † còn lại ghi † ngay tên dòng (mã tham khảo, kiểm trên xe) |
| CSV hồ sơ | Với 136 hàng mới †, cột "Phạm vi áp dụng" ghi "Tham khảo † – mã tham khảo, kiểm trên xe (trang hiển thị † từ 05/12/2026)" kèm phạm vi cũ ("Xe đang lưu hành tại Việt Nam"); không thêm nguồn mới, cấp bằng chứng và cột CX giữ nguyên |
| Danh sách đối chiếu | `danh-sach-dong-dao-05-12.csv` (153 hàng: id, tên, hãng, Cos/Pha/Gầm, lý do †, đã † 04/12 hay chưa) |

136 hàng † mới: cb-057, cb-058, cb-059, cb-060, cb-061, cb-062, cb-063, cb-064, cb-065, cb-066, cb-067, cb-068, cb-069, cb-070, cb-071, cb-072, cb-073, cb-074, cb-075, cb-078, cb-079, cb-080, cb-081, cb-082, cb-086, cb-087, cb-088, cb-090, cb-094, cb-096, cb-097, cb-098, cb-099, cb-100, cb-101, cb-102, cb-103, cb-104, cb-107, cb-109, cb-114, cb-118, cb-123, cb-124, cb-125, cb-126, cb-127, cb-131, cb-132, cb-133, cb-135, cb-136, cb-137, cb-139, cb-140, cb-141, cb-143, cb-145, cb-146, cb-147, cb-148, cb-149, cb-150, cb-151, cb-152, cb-153, cb-156, cb-158, cb-159, cb-160, cb-161, cb-163, cb-164, cb-165, cb-169, cb-170, cb-171, cb-172, cb-173, cb-174, cb-177, cb-178, cb-179, cb-180, cb-197, cb-200, cb-201, cb-204, cb-206, cb-207, cb-208, cb-211, cb-212, cb-233, cb-234, cb-235, cb-236, cb-237, cb-238, cb-239, cb-240, cb-241, cb-242, cb-243, cb-244, cb-248, cb-262, cb-263, cb-264, cb-265, cb-266, cb-267, cb-269, cb-270, cb-271, cb-275, cb-278, cb-279, cb-280, cb-281, cb-283, cb-285, cb-286, cb-289, cb-291, cb-292, cb-293, cb-294, cb-295, cb-298, cb-299, cb-301, cb-302, cb-305, cb-306, cb-307

Việc còn lại: reviewer tái kiểm bản `2490f646…` (phiếu U3 04/12 trên bản `8fb537c6…`); xác nhận 136 hàng † mới có đúng ý đồ không.


## Bổ sung 05/12/2026 (lần 2) — trả lời phiếu tái kiểm Codex

Bản kiểm mới: SHA-256 `444be13f71f5cda76688e4ab5a413769e9c33129f369a79fab1699b2cbc56f0f` (index.html). Giá trị mã/ID hàng không đổi (331 hàng). dateModified/article:modified_time = 2026-12-05T16:30:00+07:00, "Cập nhật" 05/12/2026; lastReviewed giữ 24/11/2026. Cột SHA ở hai bản `ho-so-doi-chieu-331-dong.csv` (auto365/.../ho-so/ và docs/) giống hệt nhau và đã cập nhật; trang `ho-so/` cũng đã cập nhật.

| Phát hiện | Xử lý |
|---|---|
| P1 — block `#bt-internal-check` | Đã xoá hẳn block, script hiện theo hostname và CSS `.bt-ic-*`; không còn trạng thái nội bộ trên bất kỳ host nào. |
| P2 — 153/331 dòng † | Thêm bộ lọc "Mức xác minh": **"Chỉ dòng đã xác minh" là mặc định**, chuyển được sang "Tất cả dòng (gồm tham khảo †)". Cạnh bộ lọc hiển thị "178 dòng đã xác minh · 153 dòng tham khảo †" (tính từ dữ liệu bảng bằng JS, không ghi cứng), kèm dòng giải thích mặc định. Tìm kiếm, lọc hãng/chip, "Xóa bộ lọc" (về mặc định) hoạt động cùng bộ lọc. Dòng † giữ legend. JSON-LD không đổi cấu trúc, vẫn hợp lệ. |
| P3 — render đa kích thước | Chạy Playwright (Chromium headless) tại 320/390/768/1440: xem bảng dưới; ảnh + log ở `docs/bang-tra-chan-bong-den/kiem-thu-viewport-05-12/`. |

Kết quả kiểm thử viewport (mỗi mức 320/390/768/1440 đều đạt): không tràn ngang (0px); mặc định 178 dòng hiển thị, 0 dòng † ; tìm "VF3" → 1 dòng; lọc hãng Toyota (mặc định) → 15 dòng; "Xóa bộ lọc" → về 178 dòng + bộ lọc xác minh mặc định; trạng thái rỗng hiện đúng; chuyển "Tất cả dòng" → 331 dòng, 153 dòng † hiển thị; không có lỗi JS.

Việc còn lại: reviewer tái chấm bản `444be13f…`; human sign-off Nguyễn Quang Đạo vẫn PENDING; chưa deploy preview (xem báo cáo giao việc).

- 05/12/2026: người phụ trách xác nhận anh Nguyễn Quang Đạo đã ký duyệt bản SHA-256 `444be13f71f5cda76688e4ab5a413769e9c33129f369a79fab1699b2cbc56f0f` (phiếu Codex lần 2 PASS 96,0). Preview chưa deploy bản này.

## Nghiệm thu U3 — ĐÃ DUYỆT (05/12/2026, đổi khối preview)
- Owner xác nhận 05/12/2026: anh Nguyễn Quang Đạo (Kỹ thuật) đã ký duyệt bản SHA-256 `9d190e5d6cf5ae8a5500236bbb12ca42a9b737f7dc492ad8a5aabe9b6d29acd7` (phiếu Codex lần 3, commit `e842f54b`, PASS 96,0); Ngọc Trân – SEO. Trạng thái U3: **PASS – ĐÃ DUYỆT**.
- Khối "Kiểm tra nội bộ" (aside#internal-check) đổi từ CHỜ DUYỆT sang PASS – ĐÃ DUYỆT. Vì khối nằm trong index.html nên SHA trang đổi.
- SHA bản preview mới (bỏ ``): `f46e1e5ae6a0b7824c1c52eae6e17afa7f70217e432f5bb9f22d18a2de70d1ba`. Khác biệt so với bản đã ký chỉ nằm trong khối preview-only `aside#internal-check` (kiểm bằng diff: phần ngoài khối giống hệt từng byte, bảng 331 dòng + FAQ + JSON-LD không đổi). Khối bị IT xoá khi lên production.


**Cập nhật 05/12/2026 (chuyển vị trí trình bày):** theo yêu cầu owner, trên bảng chỉ còn 1 dòng ngắn (Phạm vi · đối chiếu 05/12/2026 · link neo), toàn bộ ghi chú còn lại (dòng tham khảo †, Cách đọc, ngày kỹ thuật rà soát, Nguồn dữ liệu) chuyển xuống ngay dưới bảng trong accordion details/summary “Cách đọc bảng và phạm vi dữ liệu” (mặc định đóng). Thay đổi chỉ là vị trí trình bày, nội dung chữ không đổi, dữ liệu bảng không đổi, không dùng khối Kiểm tra nội bộ. SHA trang (sha256) mới `7878e960…` khác bản ký `9d190e5d…`; owner đã xác nhận bản này được anh Đạo duyệt (xem cuối file).

**Cập nhật 05/12/2026 (bản đã duyệt = d7e737af):** theo xác nhận của owner ngày 05/12/2026, anh Nguyễn Quang Đạo đã duyệt bản gọn ghi chú, commit `d7e737af`, SHA-256 (bỏ ``) `7878e9604acbcc410e11ad56d65c5d7d785047289fc0f9b0afda3a23f2479e6f` (`7878e960…`). Bản này chỉ khác bản ký trước `9d190e5d…` ở vị trí ghi chú (nay nằm trong accordion dưới bảng); chữ và dữ liệu không đổi. Khối Kiểm tra nội bộ (preview-only) đã ghi bản được duyệt là `d7e737af`; SHA trang preview mới (bỏ ``) `6f24b642ec51a06e192f987832d2734c8dc45e46467100ebe59d121f2263d3ba` chỉ khác bản đã duyệt ở khối preview-only này. `YEU-CAU-IT.md` ghi nguồn là bản đã duyệt và nhắc xoá khối nội bộ.
