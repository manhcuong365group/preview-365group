# Tin gửi IT / Ads — Đăng 2 landing Ads TP.HCM lên production (05/12/2026)

> Bản nháp, chưa gửi. Người gửi tự duyệt trước khi gửi.

**Gửi:** IT, Ads
**Chủ đề:** Đăng 2 landing Ads TP.HCM (camera hành trình, dán PPF) lên auto365.vn

Chào IT và Ads,

Hai landing dưới đây đã qua phần kiểm trên preview. Nội dung, giá, địa chỉ, giờ mở cửa đã chốt. Nhờ IT/Ads làm các việc sau để chạy Ads.

| Trang | File nguồn | Preview | URL production cần đăng |
|---|---|---|---|
| Camera hành trình TP.HCM | `auto365/camera-hanh-trinh-hcm/index.html` | https://manhcuong365group.github.io/preview-365group/camera-hanh-trinh-hcm/ | https://auto365.vn/camera-hanh-trinh-tphcm |
| Dán PPF ô tô TP.HCM | `auto365/ppf-o-to-hcm/index.html` | https://manhcuong365group.github.io/preview-365group/ppf-o-to-hcm/ | https://auto365.vn/dan-ppf-o-to-tphcm |

Lúc kiểm 04/12, cả hai URL production đều trả 404. Canonical trong file đã trỏ sẵn về hai URL trên.

## Việc cần làm (P0)

1. **Đăng 2 URL production** trả HTTP 200, đúng đường dẫn ở bảng trên.
2. **Index/noindex:** preview đang để `noindex, follow`. Nếu chạy organic thì bỏ noindex trên production. Nếu chỉ chạy Ads thì báo lại để thống nhất.
3. **Sitemap:** thêm cả 2 URL vào sitemap.
4. **OG:** `og:url` và `og:image` trỏ về host chính auto365.vn, không để host GitHub Pages. Ảnh OG phải mở được công khai.
5. **Form → `/api/leads`:** nối form với `/api/leads` thật.
   - Chỉ báo thành công khi API trả `{"success": true}`.
   - Giữ trong lead: model camera (trang camera), giá, cơ sở Trụ Sở Chính.
   - Ô Khu vực dùng tên quận/huyện cũ (nhãn "trước 07/2025") để dữ liệu lead giữ nguyên, không đổi.
6. **Tracking:** bắn sự kiện `generate_lead` **đúng 1 lần** cho mỗi lần gửi form thành công (không bắn khi lỗi, không bắn trùng khi bấm lại hoặc khi vừa gửi vừa chuyển trạng thái).
7. **AdsBot-Google:** đảm bảo truy cập được hai URL. robots.txt không chặn, không bắt đăng nhập, không chặn theo IP/User-Agent, không redirect vòng.
8. **Dọn lead test:** xoá các lead test đã gửi khi kiểm preview và lead test khi nghiệm thu trên URL thật.

## Lưu ý riêng trang camera

- Preview đang viết cứng 14 thẻ sản phẩm (giá chốt 27/11/2026). Production nên lấy từ danh mục camera auto365.vn, chia tab 1/2/3 kênh theo thuộc tính số kênh, **render phía server**, có cờ ẩn/hiện từng mẫu. Giá/tên/link đồng bộ với trang sản phẩm. Nếu render động, dòng "Giá niêm yết … (cập nhật dd/mm/yyyy)" lấy theo ngày cập nhật catalog.
- Hotline: số chính Trụ Sở Chính 0365 365 365. Số tư vấn camera 0365 365 911 là `contactPoint` riêng, giữ nguyên.

## Lưu ý riêng trang PPF

- Hotline trang PPF là 0365 365 365.
- Giữ nguyên giá đã chốt (3M PPF 200 Gloss 102 triệu theo catalog). Không tự đổi.
- Điểm nhận xe PPF: Trụ Sở Chính 4/4/1/7 (không phải 4/4/3/3 Training Center).

## Tiêu chí kiểm nhận (sau khi đăng)

| # | Kiểm | Đạt khi |
|---|---|---|
| 1 | GET 2 URL production | HTTP 200, không redirect lạ |
| 2 | Canonical | Tự trỏ đúng URL production của từng trang |
| 3 | Robots meta | Không còn `noindex` (nếu chạy organic) |
| 4 | Sitemap | Có cả 2 URL |
| 5 | OG | `og:url`, `og:image` thuộc host auto365.vn; ảnh mở được |
| 6 | robots.txt / AdsBot | AdsBot-Google lấy được 2 URL (không bị chặn) |
| 7 | Gửi form thật | API trả `{"success": true}`, lead vào CRM đủ trường, hiện thông báo thành công; lỗi API thì không báo thành công |
| 8 | `generate_lead` | Mỗi lần gửi thành công đúng 1 sự kiện (kiểm bằng DebugView/Tag Assistant); gửi lỗi thì 0 |
| 9 | Mobile 375px | Không tràn ngang (`scrollWidth === 375`) |
| 10 | Nhất quán nội dung | Camera: giá thẻ = giá trang sản phẩm, 6 FAQ hiển thị = JSON-LD. PPF: FAQ hiển thị = JSON-LD |
| 11 | Dọn dữ liệu | Lead test đã xoá trong CRM |

Sau khi IT báo đã đăng, bên em kiểm lại canonical và gửi reviewer chấm lần cuối (S1/S3/U2/U3).

Tài liệu tham chiếu: `docs/handoff/HANDOFF_camera-ppf-hcm-landing_20261205.md`, `docs/camera-hanh-trinh-hcm/Phieu_duyet_camera-hanh-trinh-hcm.md`, `docs/ppf-o-to-hcm/Phieu_duyet_ppf-o-to-hcm.md`.

---

## Bổ sung sau tái kiểm Codex 07/12/2026 (camera 9,25/10, PPF 9,35/10, ngưỡng 9,50, chưa duyệt bật Ads)

**URL đích:** camera https://auto365.vn/camera-hanh-trinh-tphcm · PPF https://auto365.vn/dan-ppf-o-to-tphcm. Ngày 07/12 cả hai vẫn trả giao diện "404 – Không tìm thấy trang". Preview chỉ dùng để duyệt, không deploy production từ phía web.

### P0 theo phiếu
1. **URL production 404:** xuất bản đúng landing tại 2 URL trên; kiểm 200, H1, CTA đúng dịch vụ; đường dẫn không tồn tại vẫn trả mã lỗi phù hợp.
2. **Canonical:** canonical, `WebPage.url`, `og:url` (đã thêm trong file, bằng canonical), URL chia sẻ, link điều hướng và final URL của campaign thống nhất một URL; thêm sitemap nếu chạy organic.
3. **Lead / endpoint:** `POST /api/leads` dùng cùng origin trang. UAT trên host đưa Ads vào: lead lưu đúng model/sản phẩm, loại PPF, xe, phạm vi, khu vực, UTM/GCLID khi có, đồng ý liên hệ. Kiểm thành công, lỗi mạng, gửi lại, trùng. `generate_lead` ghi một lần theo kết quả thật. Xoá lead test sau nghiệm thu.
4. **AdsBot-Google:** truy cập được 2 URL (robots.txt không chặn, không đăng nhập, không chặn UA/IP, không redirect vòng). Chưa kiểm AdsBot, mobile, lead thật.
5. **OG host chính:** `og:image` hiện trỏ host GitHub Pages; đưa ảnh về auto365.vn (camera: hinh/everest-a510.webp; PPF: hinh/hero-bmw-530i.webp), mở được công khai.
6. **noindex:** preview đang `noindex, follow`. Chạy organic thì bỏ noindex và tự canonical; chỉ chạy Ads thì báo lại để thống nhất lựa chọn index.
7. **Khối "Kiểm tra nội bộ"** (aside#internal-check + script) xoá khỏi template live.

### P1
- Camera: thẻ sản phẩm hiện đã ghi cấu hình bộ cạnh từng giá (07/12). Production lấy từ danh mục auto365.vn nên cần giữ trường phiên bản (camera trước / trước + sau / kèm bộ nguồn) cùng giá từng phiên bản; ưu tiên tải ảnh hero và gallery trên thiết bị chạy Ads.
- PPF: bảng giá từng vị trí đã có nhãn VAT trên tiêu đề cột (3M/NKD chưa VAT, AX đã VAT); giữ nguyên khi chuyển sang template live. Hai địa chỉ: điểm nhận xe 4/4/1/7 và 3M Pro Shop & 3M Training Center 4/4/3/3, mỗi địa chỉ một dòng có link Maps; kiểm lại menu, giá, CTA, chỉ đường và hai case đại diện.


---

## Bổ sung theo phiếu KD-26 (camera) và KD-30 (PPF), 08/12/2026 — việc của IT

Phần web (nội dung, bảng giá, mobile, form mở/đóng, href tel) đã nộp lại trong `docs/camera-hanh-trinh-hcm/HO-SO-NOP-LAI-KD-26-20261208.md` và `docs/ppf-o-to-hcm/HO-SO-NOP-LAI-KD-30-20261208.md`. Các mục dưới đây không làm được trên preview, cần IT xác nhận và gửi log/ảnh để hoàn tất hồ sơ.

### Chi nhánh nhận lead và test routing (cả 2 trang)
1. Chốt chi nhánh/nhóm nhận lead của từng form. Trên trang: hidden `branch` = "Auto365.vn – Trụ Sở Chính (Hiệp Bình)"; trang camera thêm `package_name` (mẫu camera quan tâm), `province` (khu vực), `car_model`, `note`, `consent`.
2. Test routing bằng quy trình test đã duyệt: mỗi CTA (hero, thẻ sản phẩm, band, khối địa chỉ, nút nổi "Đặt lịch", form popup) gửi 1 lead test có `test:true`, chụp CRM thấy lead nằm đúng chi nhánh/nhóm nhận, đúng `branch`, đúng model (camera) hoặc đúng dòng phim (PPF). Gửi lại log định tuyến (thời gian, ID lead, chi nhánh nhận) để đính vào hồ sơ KD-26/KD-30.
3. Click-to-call: số đổ chuông đúng người trực. Camera: 0365 365 911 (tư vấn camera). PPF: 0365 365 365 (Trụ Sở Chính). Gọi thử 1 lần từ điện thoại thật, ghi lại người nhận máy và giờ.
4. Xoá toàn bộ lead test sau nghiệm thu.

### Giữ nguyên khi chuyển sang template live
- Camera: dòng "Giá niêm yết … đối chiếu 08/12/2026" lấy theo ngày cập nhật catalog; cấu hình bộ dưới mỗi giá (camera trước / trước + sau / kèm bộ nguồn).
- PPF: khối "Gói, phạm vi dán và phụ phí" (bảng giá toàn xe Sedan/SUV/MPV theo hãng + điều kiện bảo hành + phụ phí) và nhãn VAT trên tiêu đề cột bảng từng vị trí.
- Cả hai: URL production, canonical, `noindex`, sitemap, OG host chính, AdsBot, `/api/leads` + `generate_lead` đúng 1 lần, xoá khối "Kiểm tra nội bộ" — như các mục P0 phía trên.

---

## Chốt của owner 08/12/2026 — noindex và AdsBot (cả 2 trang)

Hai trang là **landing Ads khu vực**. Owner chốt giữ `noindex, follow` trên cả hai. Việc của IT:
1. Giữ `noindex, follow` khi đăng production; **cho AdsBot-Google truy cập** 2 URL (robots.txt không chặn, không đăng nhập, không chặn UA/IP, không redirect vòng). `noindex` không chặn AdsBot lấy trang để chấm chất lượng landing.
2. Nếu sau này chạy **organic**, IT bỏ `noindex` (và thêm sitemap); canonical đã trỏ sẵn về URL production.
3. Mục "Index/noindex" ở P0 phía trên và mục 6 của bổ sung 07/12 được thay bằng chốt này; không cần hỏi lại.

Các chốt khác cùng ngày (không việc IT): giá, bảo hành lấy theo trang SKU công khai auto365.vn, không thêm link ngoài; phụ phí xử lý bề mặt sơn PPF giữ "báo sau khi kiểm xe", không ghi mức.
