# Handoff: Landing Ads Camera + PPF TP.HCM (05/12/2026)

Giao tiếp với user bằng **tiếng Việt**. Repo: `D:\project\preview-365group`. Đọc `CLAUDE.md` và memory trước khi làm.

## 1. Hai trang đang làm

| Trang | File | Preview | URL production |
|---|---|---|---|
| Camera hành trình TP.HCM | `auto365/camera-hanh-trinh-hcm/index.html` | https://manhcuong365group.github.io/preview-365group/camera-hanh-trinh-hcm/?v=28 | https://auto365.vn/camera-hanh-trinh-tphcm (chưa đăng, 404) |
| Dán PPF ô tô TP.HCM | `auto365/ppf-o-to-hcm/index.html` | https://manhcuong365group.github.io/preview-365group/ppf-o-to-hcm/?v=26 | https://auto365.vn/dan-ppf-o-to-tphcm (chưa đăng, 404) |

Phiếu nội bộ (ghi lịch sử từng lần sửa, nối thêm vào cuối file):
- `docs/camera-hanh-trinh-hcm/Phieu_duyet_camera-hanh-trinh-hcm.md` + PDF U3 04/12
- `docs/ppf-o-to-hcm/Phieu_duyet_ppf-o-to-hcm.md` + PDF U3 R2 FINAL 04/12

Trang preview Trụ Sở Chính: `auto365/auto365-tru-so-chinh/index.html` (giờ đã sửa T2–T7).

## 2. Dữ kiện đã chốt (không mở lại)

- **Địa chỉ chính thức:** 4/4/1/7 Đường Số 3, P. Hiệp Bình. Trên Maps ghi 4/23A là cùng một địa điểm; trên trang có dòng ghi chú này. Maps không sửa được.
- **Giờ mở cửa:** T2–T7 8:30–18:30, **Chủ nhật nghỉ**. Schema ghi `Mo-Sa 08:30-18:30`. Maps vẫn ghi mở tất cả các ngày: việc của người quản lý Google Business.
- **Hotline:** số Trụ Sở Chính 0365 365 365 (`AutoRepair.telephone`). Trang camera có thêm `contactPoint` 0365 365 911 là số tư vấn camera; trang PPF dùng 0365 365 365.
- **Kiểm duyệt:**
  - Camera: anh Nguyễn Quang Đạo (lastReviewed 2026-12-08; duyệt 05/12 và duyệt bản sửa 08/12/2026 theo xác nhận của owner, không chữ ký).
  - PPF: anh **Đặng Minh Hoàng** (lastReviewed 2026-12-08; duyệt 05/12 và duyệt bản 08/12/2026 theo xác nhận của owner, không chữ ký). Phiếu PDF ghi anh Đạo là sai, chỉ báo reviewer sửa.
- **Điểm nhận xe PPF:** Trụ Sở Chính 4/4/1/7, không phải 4/4/3/3 (Training Center).
- **Chứng nhận Preferred Installer** (20/06/2026) cấp cho đội ngũ kỹ thuật viên 3M Pro Shop, không phải cấp cho cơ sở.
- **Giá:**
  - 3M PPF 200 Gloss giữ 102 triệu theo catalog.
  - **AX PPF X Series Ver 2 đã bỏ** khỏi landing (chưa có hạn bảo hành).
  - Bảng giá dán từng vị trí lấy từ bảng giá dán lẻ trên hub auto365.vn/ppf-o-to: 3M/NKD chưa gồm VAT, AX đã gồm VAT.
- **Camera:** phiên bản kèm camera sau hoặc phụ kiện tùy khách chọn, không chốt theo từng mã; trang đã có câu chung về việc này.
- **Canonical** đã trỏ về URL production; giữ `noindex, follow` (landing Ads khu vực, owner chốt 08/12; IT cho AdsBot truy cập, chạy organic mới bỏ noindex).
- Ô Khu vực trong form dùng tên quận/huyện cũ và nhãn nhóm đã ghi "(trước 07/2025)".

## 3. Trạng thái review

- **U3 04/12:** camera PASS 5/5 lỗi preview; PPF PASS – ĐÃ DUYỆT – ĐÃ ĐÓNG.
- **Phiếu ADS 05/12:** camera 8,70, PPF 8,90, ngưỡng 9,50. Phần sửa được trên web đã làm hết:
  - meta description, đoạn "Trả lời nhanh" ở hero;
  - nhãn "Giá thiết bị, đã gồm VAT" trên thẻ giá camera; bỏ claim "lùi đỗ";
  - ghi rõ "đánh giá cơ sở trên Google (30/11/2026)";
  - link sang /tru-so-chinh; thêm node schema `Service`;
  - FAQ bóc PPF có điều kiện; ảnh chứng nhận bấm xem được;
  - bảng giá theo vị trí.

## 4. Còn chờ (ngoài web, chỉ làm khi user gửi dữ liệu)

1. **IT + Ads (P0):** đăng 2 URL production (200, bỏ noindex nếu chạy organic, sitemap, OG ảnh trên host chính); form `/api/leads` nhận lead thật, `generate_lead` chỉ ghi 1 lần; AdsBot truy cập được.
2. **Content + reviewer:** link xác nhận đại lý 70mai; 2 ca đại diện cho mỗi trang (năm/phiên bản xe, thiết bị hoặc mã phim, phạm vi dán, ảnh nghiệm thu).
3. Khi có URL production: kiểm lại canonical, gửi reviewer chấm lần cuối (S1/S3/U2/U3).
4. Wrap (dán đổi màu) HCM landing: user để sau, chưa làm.

## 5. Quy tắc làm việc (bắt buộc)

- Chỉ sửa đúng mục được giao; không tự đổi giá, bảo hành hay số liệu chưa xác nhận; không dựng lại layout.
- Mỗi lần sửa: đổi `dateModified` và chữ "Cập nhật:" thành ngày hôm nay; `lastReviewed` giữ ngày duyệt.
- Giữ đồng bộ HTML hiển thị với JSON-LD (FAQ, giờ, hotline) và kiểm `JSON.parse` toàn bộ JSON-LD.
- Verify desktop + **mobile 375px** (`scrollWidth === 375`) bằng preview server `preview-8766` (`http://localhost:8766/<slug>/`). Lưu ý CDN GitHub Pages có thể trả bản cũ: đưa link kèm `?v=N` tăng dần.
- Nối kết quả từng lần sửa vào phiếu nội bộ.
- **Commit cô lập** (nhiều session cùng chạy trên repo, chỉ commit file của mình); push bị từ chối thì chạy lại:

```bash
git fetch -q && B=$(git rev-parse origin/main) && export GIT_INDEX_FILE=$(mktemp -p "$TEMP") \
 && git read-tree $B && git add <files> && git diff --cached --stat $B \
 && C=$(git commit-tree $(git write-tree) -p $B -m "Fix …

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>") \
 && git push -q origin $C:refs/heads/main
```

- Commit message tiếng Anh dạng `Fix …` / `Add …` / `Update …`.

## 6. Nguồn các ca thực tế (05/12/2026)

Mục "Xe thực tế" dựng lại từ thư viện https://auto365.vn/tin-tuc/xe-thuc-te-tai-auto365 (danh mục Camera hành trình và PPF 2026, mọi ca ghi Trụ Sở Chính) + bài Toyota Camry đã có trên trang. Bỏ: bài PPF 2019/2024 (AX K/X Series, PPF màu, wrap, không xác minh cơ sở), bài tư vấn không phải ca, ca Camera 360. Trường bài gốc không có (để trống): ngày thi công của 2 ca PPF đại diện.

### Camera (104 ca)

| # | Ngày đăng | Tiêu đề | URL bài gốc |
|---|---|---|---|
| 1 (đại diện) | 25/09/2026 | Hyundai Kona 2021 lắp Vietmap S720 trước–sau | https://auto365.vn/hyundai-kona-2021-lap-camera-hanh-trinh-vietmap-s720 |
| 2 (đại diện) | 17/09/2026 | VinFast VF3 2026 lắp 70mai 4K A810 Lite trước-sau: cấu hình và kết quả bàn giao | https://auto365.vn/vinfast-vf3-lap-camera-hanh-trinh-70mai-4k-a810-lite |
| 3 | 03/12/2026 | Toyota Hilux 2.8 4x4 AT 2021 lắp camera hành trình 70mai T400 | https://auto365.vn/toyota-hilux-2-8-4x4-at-2021-lap-camera-hanh-trinh-70mai-t400 |
| 4 | 27/11/2026 | Kia Carens S 2.0 2014 lắp camera 70mai 4K A810 Lite trước-sau | https://auto365.vn/kia-carens-s-2-0-2014-lap-camera-70mai-4k-a810-lite-truoc-sau |
| 5 | 24/11/2026 | VinFast VF 8 2026 lắp camera 70mai 4K A810 Lite trước-sau | https://auto365.vn/vinfast-vf-8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau |
| 6 | 19/11/2026 | Kia Carnival 2.2D Luxury 2023 lắp camera 70mai 4K A810 Lite trước-sau | https://auto365.vn/kia-carnival-2-2d-luxury-2023-lap-camera-70mai-4k-a810-lite-truoc-sau |
| 7 | 17/11/2026 | Peugeot 3008 2025 GT lắp camera hành trình Vietmap TS-5K | https://auto365.vn/peugeot-3008-2025-gt-lap-camera-hanh-trinh-vietmap-ts-5k |
| 8 | 17/11/2026 | Ford Ranger XLT 2.2L 2018 lắp camera 70mai 4K A810 Lite trước–sau | https://auto365.vn/ford-ranger-xlt-22l-2018-lap-camera-70mai-4k-a810-lite-truoc-sau |
| 9 | 17/11/2026 | Kia Sedona 2.2L DAT 2018 lắp camera hành trình 70mai A210 trước–sau | https://auto365.vn/kia-sedona-2-2l-dat-2018-lap-camera-hanh-trinh-70mai-a210-truoc-sau |
| 10 | 16/11/2026 | Toyota Camry 2.5G 2013 lắp camera 70mai 4K A810 Lite trước–sau | https://auto365.vn/toyota-camry-2-5g-2013-lap-camera-70mai-4k-a810-lite-truoc-sau |
| 11 | 14/11/2026 | Ford EcoSport 2017 Titanium lắp camera hành trình Vietmap TS-5K | https://auto365.vn/ford-ecosport-2017-titanium-lap-camera-hanh-trinh-vietmap-ts-5k |
| 12 | 14/11/2026 | VinFast VF 3 Plus 2026 lắp camera hành trình 70mai A210 trước–sau | https://auto365.vn/vinfast-vf-3-plus-2026-lap-camera-hanh-trinh-70mai-a210-truoc-sau |
| 13 | 14/11/2026 | Mitsubishi Outlander 2.0 CVT 2019 lắp camera hành trình Vietmap TS-2K Lite | https://auto365.vn/mitsubishi-outlander-2-0-cvt-2019-lap-camera-hanh-trinh-vietmap-ts-2k-lite |
| 14 | 13/11/2026 | Hyundai Elantra AT 2024 lắp camera hành trình Vietmap TS-2K Lite | https://auto365.vn/hyundai-elantra-at-2024-lap-camera-hanh-trinh-vietmap-ts-2k-lite |
| 15 | 13/11/2026 | Toyota Innova 2.0V 2015 lắp camera hành trình Vietmap TS-2K Lite | https://auto365.vn/toyota-innova-2-0v-2015-lap-camera-hanh-trinh-vietmap-ts-2k-lite |
| 16 | 13/11/2026 | Mercedes-Benz E-Class E280 2009 lắp camera hành trình Vietmap TS-2K Lite | https://auto365.vn/mercedes-benz-e-class-e280-2009-lap-camera-hanh-trinh-vietmap-ts-2k-lite |
| 17 | 13/11/2026 | Ford EcoSport Titanium 1.5 AT 2016 lắp camera hành trình Vietmap TS-2K Lite | https://auto365.vn/ford-ecosport-titanium-1-5-at-2016-lap-camera-hanh-trinh-vietmap-ts-2k-lite |
| 18 | 12/11/2026 | Kia Sedona Luxury 2.2L 2021 lắp camera hành trình Vietmap TS-2K Lite | https://auto365.vn/kia-sedona-luxury-2-2l-2021-lap-camera-hanh-trinh-vietmap-ts-2k-lite |
| 19 | 12/11/2026 | VinFast VF 3 Plus 2026 lắp camera hành trình Vietmap TS-2K Lite | https://auto365.vn/vinfast-vf-3-plus-2026-lap-camera-hanh-trinh-vietmap-ts-2k-lite |
| 20 | 10/11/2026 | Mitsubishi Pajero GLS 3.0 V6 2016 lắp camera 70mai 4K A810 Lite trước–sau | https://auto365.vn/mitsubishi-pajero-gls-3-0-v6-2016-lap-camera-70mai-4k-a810-lite-truoc-sau |
| 21 | 10/11/2026 | Subaru Forester 2024 2.0i-L lắp Camera hành trình Vietmap TS-2K Lite | https://auto365.vn/subaru-forester-2024-20i-l-lap-camera-hanh-trinh-vietmap-ts-2k-lite |
| 22 | 06/11/2026 | VinFast VF2 2026 lắp camera hành trình Vietmap R440: Ghi hình trước và sau xe | https://auto365.vn/vinfast-vf2-2026-lap-camera-hanh-trinh-vietmap-r440 |
| 23 | 05/11/2026 | VinFast VF 7 Plus 2024 lắp 70mai A800SE SpeedEye trước–sau | https://auto365.vn/vinfast-vf-7-plus-2024-lap-70mai-a800se-speedeye-truoc-sau |
| 24 | 28/10/2026 | Honda HR-V e:HEV RS 2025 lắp 70mai A800SE SpeedEye | https://auto365.vn/honda-hr-v-ehev-rs-2025-lap-70mai-a800se-speedeye |
| 25 | 20/10/2026 | Ford Territory Titanium 2023 lắp 70mai A800SE trước–sau | https://auto365.vn/ford-territory-titanium-2023-lap-70mai-a800se-truoc-sau |
| 26 | 20/10/2026 | Hyundai Tucson 2.0L 2020 lắp 70mai A800SE trước–sau | https://auto365.vn/hyundai-tucson-20l-2020-lap-70mai-a800se-truoc-sau |
| 27 | 19/10/2026 | Mazda CX-5 Luxury 2021 lắp 70mai A510 hai kênh trước- sau | https://auto365.vn/mazda-cx-5-luxury-2021-lap-70mai-a510-hai-kenh-truoc-sau |
| 28 | 17/10/2026 | VinFast EC Van Plus 2026 lắp 70mai S410 trước–sau | https://auto365.vn/vinfast-ec-van-plus-2026-lap-70mai-s410-truoc-sau |
| 29 | 14/10/2026 | VinFast Limo Green 2025 lắp 70mai A800SE SpeedEye trước–sau | https://auto365.vn/vinfast-limo-green-2025-lap-70mai-a800se-speedeye-truoc-sau |
| 30 | 13/10/2026 | Toyota Fortuner 2.4G 2020 lắp 70mai A810S trước–sau | https://auto365.vn/toyota-fortuner-2-4g-2020-lap-70mai-a810s-truoc-sau |
| 31 | 12/10/2026 | Toyota Land Cruiser LC300 2025 lắp Vietmap SpeedMap M2 trước–sau | https://auto365.vn/toyota-land-cruiser-lc300-2025-lap-vietmap-speedmap-m2-truoc-sau |
| 32 | 12/10/2026 | Mazda CX-5 Luxury 2021 lắp Vietmap SpeedMap M2 trước–sau | https://auto365.vn/mazda-cx-5-luxury-2021-lap-vietmap-speedmap-m2-truoc-sau |
| 33 | 12/10/2026 | Hyundai Tucson 1.6 Turbo HTRAC 2022 lắp SpeedMap M2 | https://auto365.vn/hyundai-tucson-16-turbo-htrac-2022-lap-speedmap-m2 |
| 34 | 10/10/2026 | Hyundai Custin 1.5L 2024 lắp SpeedMap M2 trước–sau | https://auto365.vn/hyundai-custin-15l-2024-lap-speedmap-m2-truocsau |
| 35 | 10/10/2026 | Ford Ranger XLS 2020 lắp 70mai A500S trước–sau | https://auto365.vn/ford-ranger-xls-2020-lap-camera-hanh-trinh-70mai-a500s-truoc-sau |
| 36 | 10/10/2026 | Toyota Innova Cross 2.0V 2024 lắp 70mai A500S trước–sau | https://auto365.vn/toyota-innova-cross-20v-2024-lap-70mai-a500s-truoc-sau |
| 37 | 10/10/2026 | Hyundai Santa Fe 2.5L 2024 lắp SpeedMap M2 trước–sau | https://auto365.vn/hyundai-santa-fe-25l-2024-lap-speedmap-m2-truocsau |
| 38 | 09/10/2026 | VinFast VF 6 Plus 2024 lắp Vietmap SpeedMap M2 trước–sau | https://auto365.vn/vinfast-vf-6-plus-2024-lap-vietmap-speedmap-m2-truoc-sau |
| 39 | 09/10/2026 | Skoda Kodiaq Style 2024 lắp Vietmap SpeedMap M1 trước–sau | https://auto365.vn/skoda-kodiaq-style-2024-lap-vietmap-speedmap-m1-truoc-sau |
| 40 | 09/10/2026 | Toyota Innova Cross 2025 2.0V  lắp 70mai A800 SE hai kênh | https://auto365.vn/toyota-innova-cross-2025-2-0v-lap-70mai-a800se-hai-kenh |
| 41 | 09/10/2026 | Ford Everest Sport 2024 lắp Vietmap SpeedMap M1 trước–sau | https://auto365.vn/ford-everest-sport-2024-lap-vietmap-speedmap-m1-truoc-sau |
| 42 | 08/10/2026 | Ford Escape XLS 2.3L 2013 lắp Vietmap SpeedMap M1 trước–sau | https://auto365.vn/ford-escape-xls-23l-2013-lap-vietmap-speedmap-m1-truoc-sau |
| 43 | 08/10/2026 | Hyundai Santa Fe 2018 lắp 70mai A800SE SpeedEye 4K | https://auto365.vn/hyundai-santa-fe-2018-lap-70mai-a800se-speedeye-4k |
| 44 | 08/10/2026 | Ford Focus Titanium 2016 lắp camera 70mai A500S trước–sau | https://auto365.vn/ford-focus-titanium-2016-lap-camera-70mai-a500s-truocsau |
| 45 | 08/10/2026 | Honda CR-V 1.5G 2023 lắp Vietmap SpeedMap M1 trước–sau | https://auto365.vn/honda-cr-v-1-5g-2023-lap-vietmap-speedmap-m1-truoc-sau |
| 46 | 08/10/2026 | Subaru Forester 2.0 i-S EyeSight 2020 lắp 70mai A500S | https://auto365.vn/subaru-forester-20-i-s-eyesight-2020-lap-70mai-a500s |
| 47 | 07/10/2026 | VinFast VF 3 Eco 2024 lắp camera hành trình 70mai A500S | https://auto365.vn/vinfast-vf-3-eco-2024-lap-camera-hanh-trinh-70mai-a500s |
| 48 | 07/10/2026 | Ford Everest Sport 2022 lắp 70mai A500S một kênh | https://auto365.vn/ford-everest-sport-2022-lap-70mai-a500s-mot-kenh |
| 49 | 07/10/2026 | MG5 Luxury 2025 lắp 70mai A800SE hai kênh | https://auto365.vn/mg5-luxury-2025-lap-70mai-a800se-hai-kenh |
| 50 | 07/10/2026 | Kia Sorento Signature 2024 lắp Vietmap SpeedMap M1 trước–sau | https://auto365.vn/kia-sorento-signature-2024-lap-vietmap-speedmap-m1-truoc-sau |
| 51 | 07/10/2026 | Honda City 1.5 CVT 2017 lắp camera hành trình 70mai A500S | https://auto365.vn/honda-city-15-cvt-2017-lap-camera-hanh-trinh-70mai-a500s |
| 52 | 07/10/2026 | Honda Civic 2024 RS lắp Vietmap SpeedMap M1 hai kênh | https://auto365.vn/honda-civic-2024-rs-lap-vietmap-speedmap-m1-hai-kenh |
| 53 | 07/10/2026 | Mazda 3 Sedan 1.5L 2017 lắp camera hành trình 70mai A500S | https://auto365.vn/mazda-3-sedan-15l-2017-lap-camera-hanh-trinh-70mai-a500s |
| 54 | 06/10/2026 | Honda Civic 1.5 RS 2020 lắp camera hành trình 70mai A500S | https://auto365.vn/honda-civic-15-rs-2020-lap-camera-hanh-trinh-70mai-a500s |
| 55 | 06/10/2026 | Ford Explorer 2024 Limited 2.3L lắp 70mai A500S một kênh | https://auto365.vn/ford-explorer-2024-limited-lap-70mai-a500s-mot-kenh |
| 56 | 06/10/2026 | Ford Transit Premium 2025 lắp camera hành trình 70mai A510 trước–sau | https://auto365.vn/ford-transit-premium-2025-lap-camera-hanh-trinh-70mai-a510-truoc-sau |
| 57 | 05/10/2026 | VinFast VF 3 Eco 2025 lắp camera hành trình 70mai A510 trước–sau | https://auto365.vn/vinfast-vf-3-eco-2025-lap-camera-hanh-trinh-70mai-a510 |
| 58 | 05/10/2026 | Toyota Innova Cross 2.0V 2025 lắp camera hành trình 70mai A510 trước–sau | https://auto365.vn/toyota-innova-cross-2-0v-2025-lap-camera-hanh-trinh-70mai-a510 |
| 59 | 05/10/2026 | Hyundai Santa Fe 2023 Premium lắp 70mai A500S hai kênh | https://auto365.vn/hyundai-santa-fe-2023-premium-lap-70mai-a500s-hai-kenh |
| 60 | 05/10/2026 | VinFast VF6 Plus 2025 lắp 70mai A800SE SpeedEye trước–sau | https://auto365.vn/vinfast-vf6-plus-2025-lap-70mai-a800se-speedeye |
| 61 | 02/10/2026 | Mazda 3 2020 1.5L Luxury lắp camera hành trình Vietmap TS-5K | https://auto365.vn/mazda-3-2020-15l-luxury-lap-vietmap-ts-5k |
| 62 | 02/10/2026 | Geely EX5 2025 lắp Vietmap SpeedMap M1 trước–sau | https://auto365.vn/geely-ex5-2025-lap-vietmap-speedmap-m1 |
| 63 | 01/10/2026 | VinFast VF 7 2024 Plus lắp camera hành trình 70mai A800SE SpeedEye | https://auto365.vn/vinfast-vf7-2024-plus-lap-70mai-a800se-speedeye |
| 64 | 01/10/2026 | Jeep Wrangler Rubicon 2023 lắp camera hành trình Vietmap TS-C9P | https://auto365.vn/jeep-wrangler-rubicon-2023-lap-camera-hanh-trinh-vietmap-ts-c9p |
| 65 | 29/09/2026 | Kia Carnival 2.2D Signature 2024 lắp 70mai A800SE SpeedEye trước–sau | https://auto365.vn/kia-carnival-22d-signature-2024-lap-70mai-a800se-speedeye |
| 66 | 29/09/2026 | VinFast VF6 2025 Base lắp camera hành trình Vietmap SpeedMap M2 | https://auto365.vn/vinfast-vf6-2025-base-lap-camera-hanh-trinh-vietmap-speedmap-m2 |
| 67 | 29/09/2026 | Toyota Innova Cross 2024 lắp Vietmap S720 trước–sau | https://auto365.vn/toyota-innova-cross-2024-lap-camera-hanh-trinh-vietmap-s720 |
| 68 | 28/09/2026 | Mazda 3 Sport 1.5L Luxury 2024 lắp camera hành trình Vietmap SpeedMap M1 | https://auto365.vn/mazda-3-sport-2024-lap-vietmap-speedmap-m1 |
| 69 | 25/09/2026 | Toyota Fortuner 2020 2.7V 4x4 AT lắp camera hành trình Vietmap C61 Pro | https://auto365.vn/toyota-fortuner-2020-lap-camera-hanh-trinh-vietmap-c61-pro |
| 70 | 25/09/2026 | Mitsubishi Xpander 2024 AT Premium lắp 70mai A510 trước–sau | https://auto365.vn/mitsubishi-xpander-2024-at-premium-lap-camera-hanh-trinh-70mai-a510 |
| 71 | 24/09/2026 | Toyota Fortuner 2016 lắp Vietmap SpeedMap M1 | https://auto365.vn/toyota-fortuner-2016-lap-vietmap-speedmap-m1 |
| 72 | 23/09/2026 | Mitsubishi Outlander 2020 lắp camera hành trình 70mai A510 | https://auto365.vn/mitsubishi-outlander-2020-lap-camera-hanh-trinh-70mai-a510 |
| 73 | 23/09/2026 | Subaru Outback 2017 2.5i-S lắp camera hành trình Vietmap S720 hai kênh trước–sau | https://auto365.vn/subaru-outback-2017-2-5i-s-lap-vietmap-s720 |
| 74 | 23/09/2026 | Mazda CX-8 2022 lắp camera hành trình 70mai A510 | https://auto365.vn/ho-so-lap-70mai-a510-tren-chiec-mazda-cx-8-2022-tai-auto365vn |
| 75 | 17/09/2026 | Honda City 1.5 TOP 2020 lắp camera hành trình 70mai A510 | https://auto365.vn/honda-city-1-5-top-2020-lap-camera-hanh-trinh-70mai-a510 |
| 76 | 15/09/2026 | Ford Everest 2022 lắp 70mai A810 Lite trước-sau | https://auto365.vn/ford-everest-2022-lap-camera-hanh-trinh-70mai-4k-a810-lite |
| 77 | 15/09/2026 | Toyota Fortuner 2015 TRD Sportivo lắp 70mai A800SE | https://auto365.vn/toyota-fortuner-2015-trd-sportivo-lap-camera-hanh-trinh-70mai-a800se |
| 78 | 15/09/2026 | Mazda CX-8 2021 Premium lắp 70mai A500S trước-sau | https://auto365.vn/mazda-cx-8-2021-25l-premium-lap-70mai-a500s-truoc-sau |
| 79 | 15/09/2026 | Suzuki Swift GLX 2024 lắp camera hành trình 70mai A800SE | https://auto365.vn/suzuki-swift-glx-2024-lap-camera-hanh-trinh-70mai-a800se |
| 80 | 15/09/2026 | Toyota Land Cruiser VX 2007 lắp camera hành trình 70mai A800SE | https://auto365.vn/toyota-land-cruiser-vx-2007-lap-camera-hanh-trinh-70mai-a800se |
| 81 | 14/09/2026 | Hyundai Custin 2024 lắp camera hành trình 70mai A510 | https://auto365.vn/hyundai-custin-2024-lap-camera-hanh-trinh-70mai-a510 |
| 82 | 14/09/2026 | Audi TT Roadster 2014 lắp camera hành trình 70mai A800SE | https://auto365.vn/audi-tt-roadster-2014-lap-camera-hanh-trinh-70mai-a800se |
| 83 | 14/09/2026 | Ford Ranger Stormtrak 2024 lắp camera hành trình 70mai A800SE | https://auto365.vn/ford-ranger-stormtrak-2024-lap-camera-hanh-trinh-70mai-a800se |
| 84 | 14/09/2026 | Honda Civic 2025 RS lắp Vietmap Speedmap M2 trước–sau | https://auto365.vn/honda-civic-lap-camera-hanh-trinh-vietmap-speedmap-m2 |
| 85 | 11/09/2026 | Ford Everest 2019 lắp camera hành trình 70mai A510 | https://auto365.vn/ford-everest-2019-lap-camera-hanh-trinh-70mai-a510 |
| 86 | 11/09/2026 | Subaru Forester i-L 2020 lắp camera hành trình 70mai A510 | https://auto365.vn/subaru-forester-i-l-2020-lap-camera-hanh-trinh-70mai-a510 |
| 87 | 11/09/2026 | VinFast VF 5 2025 Plus lắp camera hành trình 70mai A510 | https://auto365.vn/vinfast-vf-5-2025-plus-lap-camera-hanh-trinh-70mai-a510 |
| 88 | 10/09/2026 | Mazda CX-5 2022 2.0L Luxury lắp 70mai A500S trước - sau | https://auto365.vn/mazda-cx-5-2022-20l-luxury-lap-70mai-a500s-truoc-sau |
| 89 | 10/09/2026 | Toyota Fortuner 2019 lắp camera hành trình 70mai A800SE | https://auto365.vn/toyota-fortuner-2019-lap-camera-hanh-trinh-70mai-a800se |
| 90 | 10/09/2026 | Mazda CX-8 2022 Luxury lắp 70mai A800SE 2 kênh | https://auto365.vn/mazda-cx-8-2022-luxury-lap-camera-hanh-trinh-70mai-a800se |
| 91 | 10/09/2026 | VinFast Limo Green 2025 lắp camera hành trình 70mai T400 Set | https://auto365.vn/vinfast-limo-green-2025-lap-camera-hanh-trinh-70mai-t400-set |
| 92 | 10/09/2026 | Kia Carnival 2022 lắp camera hành trình 70mai A210 | https://auto365.vn/kia-carnival-2022-lap-70mai-a210 |
| 93 | 10/09/2026 | Hyundai Elantra 2022 1.6 AT lắp 70mai A800SE 2 kênh | https://auto365.vn/hyundai-elantra-2022-1-6-at-lap-70mai-a800se |
| 94 | 09/09/2026 | VinFast EC Van 2026 lắp camera hành trình Vietmap R440 | https://auto365.vn/vinfast-ec-van-lap-vietmap-r440 |
| 95 | 09/09/2026 | Mitsubishi Destinator 2025 Premium lắp 70mai A800SE | https://auto365.vn/mitsubishi-destinator-2025-premium-lap-70mai-a800se |
| 96 | 08/09/2026 | Mitsubishi Outlander 2021 lắp 70mai A800SE 2 kênh | https://auto365.vn/mitsubishi-outlander-2021-lap-70mai-a800se-2-kenh |
| 97 | 08/09/2026 | VinFast VF 6 2025 bản Plus lắp camera hành trình 70mai T400 | https://auto365.vn/vinfast-vf-6-2025-ban-plus-lap-70mai-t400 |
| 98 | 07/09/2026 | Lynk & Co 06 2024 Hyper Pro lắp 70mai A800SE 2 kênh | https://auto365.vn/lynk-co-06-2024-hyper-pro-lap-70mai-a800se |
| 99 | 07/09/2026 | Hyundai Custin 2025 lắp 70mai T400: Camera hành trình 3 kênh | https://auto365.vn/hyundai-custin-2025-lap-70mai-t400 |
| 100 | 07/09/2026 | Mazda CX-5 2.0L Premium Sport 2026 lắp 70mai 4K A810S | https://auto365.vn/mazda-cx-5-2026-lap-70mai-4k-a810s |
| 101 | 05/09/2026 | Honda City RS 2021 lắp camera hành trình 70mai T400 Set | https://auto365.vn/honda-city-rs-2021-lap-camera-hanh-trinh-70mai-t400-set |
| 102 | 05/09/2026 | VinFast VF6 Plus 2025 lắp 70mai 4K A810S | https://auto365.vn/vinfast-vf6-plus-2025-lap-70mai-4k-a810s |
| 103 | 03/09/2026 | Kia K5 2022 lắp camera 70mai A800SE SpeedEye 2 kênh | https://auto365.vn/kia-k5-2022-lap-70mai-a800se-speedeye |
| 104 | 03/09/2026 | Mazda CX-30 2024 Luxury lắp camera hành trình 70mai 4K A810 Lite | https://auto365.vn/mazda-cx-30-2024-luxury-lap-camera-hanh-trinh-70mai-4k-a810-lite |

### PPF (16 ca)

| # | Ngày đăng | Tiêu đề | URL bài gốc |
|---|---|---|---|
| 1 (đại diện) | 20/11/2026 | Toyota Land Cruiser LC300 2024 dán PPF 3M 50 Gloss full xe | https://auto365.vn/toyota-land-cruiser-lc300-2024-dan-ppf-3m-50-gloss-full-xe |
| 2 (đại diện) | 16/11/2026 | Audi Q3 2026 dán phim bảo vệ sơn PPF 3M 50 Gloss cho full xe | https://auto365.vn/audi-q3-2026-dan-ppf-3m-50-gloss-full-xe |
| 3 | 05/12/2026 | Lexus ES 350h 2026 dán phim bảo vệ sơn PPF 3M 50 Gloss cho full xe | https://auto365.vn/lexus-es-350h-2026-dan-ppf-3m-50-gloss-full-xe |
| 4 | 03/12/2026 | Ford Raptor dán phim bảo vệ sơn PPF 3M 150 Gloss cho full xe | https://auto365.vn/ford-ranger-raptor-dan-ppf-3m-150-gloss-full-xe |
| 5 | 01/12/2026 | BMW X3 dán PPF 3M 50 Gloss full xe: Giá 44 triệu, bảo hành 5 năm | https://auto365.vn/bmw-x3-dan-ppf-3m-50-gloss-full-xe |
| 6 | 30/11/2026 | Mercedes-Benz GLC 300 4MATIC All New dán phim bảo vệ sơn PPF 3M 200 Gloss cho full xe | https://auto365.vn/mercedes-benz-glc-300-4matic-all-new-dan-ppf-3m-200-gloss-full-xe |
| 7 | 27/11/2026 | Kia Sportage 2026 dán PPF 3M 100 Gloss full xe | https://auto365.vn/kia-sportage-2026-dan-ppf-3m-100-gloss-full-xe |
| 8 | 24/10/2026 | Hyundai IONIQ 5 dán PPF 3M 50 Gloss: Bảo vệ sơn và giữ bề mặt bóng | https://auto365.vn/hyundai-ioniq-5-dan-ppf-3m-50-gloss |
| 9 | 23/10/2026 | Kia Sorento dán PPF 3M 50 Gloss: Nên dán vị trí nào, giá bao nhiêu? | https://auto365.vn/kia-sorento-dan-ppf-3m-50-gloss |
| 10 | 12/10/2026 | BMW 330i dán PPF 3M thực tế: Phạm vi bảo vệ, giá và bảo hành | https://auto365.vn/bmw-330i-dan-ppf-3m |
| 11 | 09/10/2026 | Dán PPF 3M cho Toyota Camry: Nên dán toàn xe hay các vị trí dễ trầy xước? | https://auto365.vn/dan-ppf-3m-cho-toyota-camry |
| 12 | 07/10/2026 | Volkswagen Viloran dán PPF 3M: Quy trình và giá tham khảo | https://auto365.vn/volkswagen-viloran-dan-ppf-3m |
| 13 | 29/08/2026 | Mazda CX-5 đã có xước dăm: dán PPF 3M 50 Gloss có che được không? | https://auto365.vn/mazda-cx-5-xuoc-dam-dan-ppf-3m-50-gloss |
| 14 | 24/08/2026 | VinFast VF 8 dán PPF 3M 50 Gloss full xe: Cấu hình thi công thực tế | https://auto365.vn/vinfast-vf-8-dan-ppf-3m-50-gloss |
| 15 | 31/07/2026 | BMW 530i dán PPF 3M 200 Gloss trọn ngoại thất | https://auto365.vn/bmw-530i-dan-ppf-3m-200-gloss |
| 16 | 29/07/2026 | Dán AX Film PPF G Series cho Ford Ranger | https://auto365.vn/dan-ax-film-ppf-g-series-cho-ford-ranger |

## Mục ca thực tế y mẫu 3M (05/12/2026)

- Owner chốt bỏ yêu cầu "Ca đại diện" vì mỗi thẻ đã link bài gốc. Mục ca thực tế làm y mẫu khối "Xe thực tế dán phim cách nhiệt ô tô 3M tại TP.HCM": lưới 4 cột hiện 8 thẻ, nút Xem thêm xe, link "Xem tất cả case trên auto365.vn →"; bỏ nhãn, bảng thông số, details và dòng Nguồn trên thẻ. ItemList JSON-LD mỗi ca giữ tên, url bài gốc, ảnh. Lọc vẫn chạy, có trạng thái rỗng.

## Ảnh chứng nhận do owner cung cấp (05/12/2026)

- [camera] Owner cung cấp 2 ảnh chứng nhận 05/12/2026 (Vietmap đại lý chính hãng; Auto Châu Á – đại lý lắp đặt chính thức 70mai), thay cho link xác nhận 70mai. Đã webp, bấm xem ảnh lớn, alt/chú thích ghi đơn vị cấp, phạm vi, hiệu lực; không ghi tên người ký. Trang không có hasCredential nên không đổi schema.

## Ảnh chứng nhận do owner cung cấp (05/12/2026)

- [ppf] Owner cung cấp 3 ảnh chứng nhận 3M ngày 05/12/2026: Distributor Certificate (365 Group – nhà phân phối, công ty liên quan của Auto365), 3M Pro Shop Certificate và Preferred Installer (Auto365 Trụ Sở Chính; ảnh Preferred Installer cũ được thay bằng ảnh này, chú thích theo đúng chữ trên ảnh; ảnh Pro Shop cũ thay bằng bản rõ hơn). Không ghi tên người ký. Trang không có hasCredential nên không đổi schema.


## Rà AX X Series (07/12/2026)

- [ppf] Đã rà /ppf-o-to-hcm ngày 07/12/2026 theo chốt của owner (bỏ AX X Series Ver 2): trang không còn X Series. AX PPF K Series Ver 2 (26.900.000đ toàn xe) là sản phẩm khác, giữ nguyên (thẻ, cột bảng giá từng vị trí, CAT, FAQ HTML + JSON-LD, câu giá và bảo hành). Không đổi giá. JSON-LD parse OK; Puppeteer scrollWidth 1280/375 đạt.


## Chỉnh danh mục camera (07/12/2026)

- [camera] Owner chốt 07/12/2026: (1) chuyển thẻ 70mai 4K A810S (4.690.000đ, bản camera trước; giữ giá và dòng cấu hình bộ) từ tab 2 kênh sang tab 1 kênh (thẻ + mục CAT trong JS; JSON-LD/FAQ không liệt kê theo kênh nên không đổi); (2) bỏ 70mai A800S (3.600.000đ) và Vietmap VM350 (4.790.000đ) khỏi thẻ, mục CAT; câu FAQ nhắc VM350 viết lại trung tính ("Cấu hình 2 kênh có thể khác nhau theo từng mẫu"), đồng bộ JSON-LD. Không đụng A800SE, A810 Lite hay mẫu khác. Cập nhật 07/12/2026; JSON-LD parse OK; Puppeteer scrollWidth 1280/375 đạt.


## Chốt của owner 08/12/2026

- [cả 2] Hai trang là landing Ads khu vực: giữ `noindex, follow`; IT cho AdsBot truy cập; nếu sau này chạy organic thì IT bỏ noindex (đã ghi trong tin IT).
- [ppf] Phụ phí xử lý bề mặt sơn: giữ "báo phí sau khi kiểm xe", không ghi mức. Bảo hành AX K Series Ver 2 và 3M: giữ theo trang SKU công khai auto365.vn, không thêm link ngoài. AX Film PPF G Series (kể cả gói ố vàng 1 năm): SKU https://auto365.vn/ax-film-ppf-g-series còn hàng (08/12), giá 20/22/25 triệu, 2,5 năm, gói ố vàng 1 năm khi phim ố vàng đến cấp độ 3; landing ghi đúng như SKU nên giữ.
- [camera] Anh Nguyễn Quang Đạo đã duyệt bản sửa 08/12 (KD-26) theo xác nhận của owner: lastReviewed 2026-12-08, khối nội bộ ghi ĐÃ DUYỆT bản 08/12. Phiếu U3 V2.3 08/12: `docs/camera-hanh-trinh-hcm/PHIEU_U3_LANDING_CAMERA_HCM_V23_20261208.md` + PDF `auto365/camera-hanh-trinh-hcm/phieu-duyet/PHIEU_U3_LANDING_CAMERA_HCM_V23_20261208.pdf`.
- [ppf] Owner xác nhận 08/12: anh Đặng Minh Hoàng đã duyệt bản 08/12. lastReviewed 2026-12-08, khối nội bộ ghi ĐÃ DUYỆT bản 08/12 (không chữ ký). Phiếu U3 V2.3 08/12: `docs/ppf-o-to-hcm/PHIEU_U3_LANDING_PPF_HCM_V23_20261208.md` + PDF `auto365/ppf-o-to-hcm/phieu-duyet/PHIEU_U3_LANDING_PPF_HCM_V23_20261208.pdf`.
- Preview mới: camera ?v=28, PPF ?v=26. Phiếu KD-26/KD-30 đã đồng bộ.

- [camera] Owner chốt 08/12/2026: mỗi tab sản phẩm chỉ 1 hàng (lưới desktop 5 thẻ). Tab 1 kênh bỏ thẻ 70mai 4K A810S (4.690.000đ), còn 5 thẻ; tab 2 kênh 2 thẻ, tab 3 kênh & gương 4 thẻ, không tab nào quá 5. Danh mục JS (CAT) đồng bộ; JSON-LD không có Offer A810S, giữ nguyên tên ca A810S trong ItemList ca thực tế; không đụng A810 Lite, A800SE. Khối "Vì sao nên lắp" bỏ thẻ cuối "90+ chi nhánh tại 33 tỉnh thành" (còn 6 thẻ, lưới 3 cột 2 hàng; schema/FAQ không nhắc thẻ này). Mobile 375 vẫn dải cuộn ngang. dateModified/Cập nhật 08/12/2026. Preview mới ?v=28. Ảnh: docs/camera-hanh-trinh-hcm/anh/.
- [camera+ppf] Owner chốt 08/12/2026: ảnh khối địa chỉ (xe Hyundai trước Auto365) tỉ lệ 1:1 (aspect-ratio 1/1, object-fit cover, căn giữa dọc, cột ảnh 300px), không kéo theo chiều cao cột phải; mobile 375 ảnh 1:1 rộng hết khung. Áp dụng cả camera-hanh-trinh-hcm và ppf-o-to-hcm. Ảnh: docs/<slug>/anh/khoi-dia-chi-1280-20261208.png.
