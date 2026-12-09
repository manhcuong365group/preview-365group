# KD-29 — Phiếu nộp lại v3: GRANTURISMO prelaunch v3 (V2.3)

| Mục | Giá trị |
|---|---|
| URL đối chiếu | https://preview-365group.pages.dev/granturismo-prelaunch-v3/ |
| Phiên bản | commit `54f9478e` (origin/main) · SHA-256 index.html `485408b214f2855e…` |
| Ngày rà | 09/12/2026 |
| Phạm vi | Bản preview tiền ra mắt, **chưa nghiệm thu production** |
| Vai trò trang | Trang giới thiệu thương hiệu **trước ra mắt**. Mọi mốc thời gian là **dự kiến**, không phải cam kết |
| Người xác nhận | Reviewer: Nguyễn Ngọc Trân — phiếu v2 kết luận CHƯA QUA về căn cứ định danh thương hiệu, bản này nộp lại để tái kiểm · Chủ quản chốt cách ghi trung tính ngày 09/12/2026 · Brand: chưa ký · Ban Kỹ thuật: chưa ký |

## 1. Nội dung và ý định tìm kiếm

| Kiểm | Bằng chứng (preview 08/12) | Trạng thái |
|---|---|---|
| Mốc ra mắt ghi là dự kiến | Hero "PPF Dự kiến 03/2027 · Phim cách nhiệt Dự kiến 06/2027". Đoạn trả lời nhanh, thẻ 2 dòng phim, bảng thông số, pillar modal ("GIAI ĐOẠN 1 · DỰ KIẾN 03/2027"), footer "Lộ trình dự kiến" (03/2027, 06/2027, Q1/2027) và FAQ đều ghi "dự kiến". Đã bỏ hết chữ "mở bán tháng …" | Đạt |
| Quyền lợi đại lý không ghi như cam kết | "Chương trình Đại lý Ủy quyền **dự kiến** … Nội dung đang chuẩn bị gồm …" | Đạt |
| Thông số chưa có TDS | Bảng "Thông số kỹ thuật sẽ công bố". FAQ, tem và hồ sơ mẫu ghi "theo TDS". Hồ sơ bảo hành có nhãn "HỒ SƠ MÔ PHỎNG" | Đạt ở phần trình bày. TDS thật đang chờ |
| Thông tin thương hiệu (KD-29 v2) | 09/12: đã gỡ toàn bộ câu "GT: Eine Marke von VOLTRONIC GmbH-Gruppe", "thuộc VOLTRONIC GmbH-Gruppe (Đức)", "CHLB Đức" và Nice 17/37 ở dòng dưới logo (đầu trang, footer, tem mô phỏng), FAQ 1 (hiển thị và schema), đoạn giới thiệu footer, khối định danh và mô tả Brand trong schema. Thay bằng câu trung tính reviewer đề xuất: "GRANTURISMO AutoFilm Việt Nam đang chuẩn bị giới thiệu dòng phim PPF và phim cách nhiệt ô tô". Dòng dưới logo ghi "AUTOFILM · VIỆT NAM". Ảnh: `kd29-v3-desktop-*.png`, `kd29-v3-mobile-*.png` (hero, FAQ, footer, khối định danh) | Đã sửa trên web. **Cần Brand xác nhận cách ghi trung tính** |
| Metadata đồng bộ câu trung tính (tự rà 09/12) | Meta description và schema `WebPage`: "…đang chuẩn bị giới thiệu PPF và phim cách nhiệt ô tô GT-Protect. Xem lộ trình dự kiến…". `og:description`: "…đang chuẩn bị ra mắt… xem hồ sơ bảo hành mẫu" (bỏ "tra cứu bảo hành theo lô phim"). Tem mô phỏng trong HTML tĩnh bỏ "8.5 MIL", ghi "CẤU HÌNH DỰ KIẾN". Schema Organization và nhãn logo ghi "Việt Nam". Đoạn trả lời nhanh dưới hero: "…đang chuẩn bị giới thiệu dòng GT-Protect…". H1 = "GRANTURISMO AutoFilm Việt Nam", tagline "Giữ chất nguyên bản." tách riêng (theo SEO Pack phiếu 07/12). Tem mô phỏng: tên mã đổi thành "Mã dự kiến 1–5", lot "LOT-DEMO", bỏ mô tả bề mặt và chữ "Aliphatic TPU" | Đạt |

## 2. SEO kỹ thuật và phân vai URL — log 08–09/12/2026

| Kiểm | Kết quả thực tế | Ghi chú |
|---|---|---|
| HTTP | `200 OK` | — |
| Header robots | `x-robots-tag: noindex, follow` | Do Cloudflare Pages tự thêm trên `*.pages.dev` |
| Meta robots | `noindex, nofollow` | **Giữ noindex ở preview.** Không bật index chỉ để đạt checklist |
| Canonical | `https://preview-365group.pages.dev/granturismo-prelaunch-v3/` (tự trỏ) | Đổi sang domain chính lúc phát hành |
| og:url / og:image | Host preview, `hinh/og-image.jpg` 1200×630 | Như trên |
| Sitemap | Preview không có mục granturismo | Đúng giai đoạn. Domain chính sẽ có sitemap riêng |
| Domain `granturismo.vn` | `curl`: **Could not resolve host** (08/12 và 09/12). Lượt 07/12 gặp `ERR_HTTP2_PROTOCOL_ERROR`. Từ bản `54f9478e`: schema (`Organization`, `Brand`, FAQ, `@id`) trỏ về URL preview, footer bỏ dòng "VN Hub/Global Hub" — trang preview không còn trỏ tới domain chưa truy cập được | Phần trên trang: đã xử lý. Domain chính: **chờ IT/Brand**; khi chạy, đổi `@id`/`url` sang domain đã chốt |
| Luồng bảo hành | eWarranty trên trang là **mô phỏng**, mã mẫu GT85-LOT2027A-001 và GT120-DEMO-911 | Chưa có endpoint thật. Chốt khi phát hành |
| Form lead | POST `/api/leads`, chỉ báo thành công khi nhận `{"success": true}`, lỗi thì giữ dữ liệu. Đã thử bằng phản hồi giả lập | Preview không có `/api/leads`. Cần IT gửi 1 lead UAT trên domain chính |

**Kế hoạch phát hành theo giai đoạn** (chưa thực hiện, chờ domain và ngày mở index):
1. Chốt origin production và **ngày được phép mở index** (Brand + IT).
2. Đổi canonical, og:url, og:image, `WebSite`, `WebPage`, logo, `VideoObject` sang origin đó. Thêm sitemap.
3. Gỡ `noindex`, comment demo và dòng "Bản xem trước nội bộ" ở footer.
4. Kiểm lại trên domain chính: TLS, status, canonical, robots, sitemap, một URL lỗi, gửi form và bảo hành.

## 3. GEO, thực thể và nguồn kiểm chứng

| Thực thể / claim | Nguồn chính thức | Trạng thái |
|---|---|---|
| Đặc tính PPF và phim (độ dày, cấu tạo, tự phục hồi) | TDS từng SKU | Chưa có. Trên trang ghi "sẽ công bố cùng TDS" |
| Chính sách và hạn bảo hành | Văn bản chính sách bảo hành | Chưa có. Trang không nêu số năm bảo hành |
| Chủ sở hữu thương hiệu, pháp nhân VN, Nice 17/37 | Hồ sơ đăng ký và giấy ủy quyền | Chưa có hồ sơ. Trang không còn nêu các thông tin này, FAQ ghi "sẽ được công bố khi ra mắt chính thức" |
| Điểm thi công TP.HCM | Hồ sơ tiếp nhận đại lý | Chưa có. Trang ghi "dự kiến Q1/2027, chờ xác nhận" |
| Video `gt-reel.mp4` | Ghép từ ảnh của trang | Brand cần xác nhận quyền dùng ở production |

## 4. Phạm vi xác nhận U1/U2/U3

| Hạng mục | Đã kiểm | Chưa kiểm / không áp dụng |
|---|---|---|
| U1 desktop | Chủ quản test máy thật OK ngày 05/12 | — |
| U2 mobile 375 | 08/12 (trình duyệt giả lập): không tràn ngang, 0 ảnh lỗi, nút và link cao tối thiểu 40px, chữ nhỏ nhất 10,5px | — |
| U3 máy thật | Chủ quản test máy thật ngày 09/12/2026: OK trên bản `718d177f`, sau đó test lại OK trên bản `bd3e08e9` (đổi dòng H1 và tên mã trên tem mô phỏng). Lượt 05/12 cũng OK | Bản `54f9478e` chỉ đổi URL trong schema và bỏ 2 dòng ở footer; đã kiểm trình duyệt giả lập 375px |
| Luồng gửi thật | — | Không áp dụng trên preview (không có `/api/leads`) |

## Kết luận

Phần sửa trên web đã xong ở bản `54f9478e`. Các mục **chưa đóng** đều cần hồ sơ ngoài web:
- domain production và ngày mở index;
- xác nhận của Brand cho cách ghi trung tính, hoặc hồ sơ pháp nhân và thương hiệu nếu muốn đưa lại thông tin chủ sở hữu;
- TDS;
- chính sách bảo hành;
- lead UAT.

Phiếu này nộp lại theo KD-29 v2 để reviewer tái kiểm phần định danh thương hiệu. Bản xem trước chưa phải nghiệm thu production: các mục trên vẫn mở cho tới khi có bằng chứng. Phần giữ nguyên theo yêu cầu v2: mốc 03/2027 và 06/2027 ở dạng dự kiến, nhãn mô phỏng cho hồ sơ eWarranty, không thêm thông số hay niên hạn bảo hành, preview giữ noindex. Logo chữ, thanh ba màu cạnh logo và định vị thương hiệu không đổi.
