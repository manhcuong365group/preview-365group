# Handoff: Landing Ads Camera + PPF TP.HCM (05/12/2026)

Giao tiếp với user bằng **tiếng Việt**. Repo: `D:\project\preview-365group`. Đọc `CLAUDE.md` và memory trước khi làm.

## 1. Hai trang đang làm

| Trang | File | Preview | URL production |
|---|---|---|---|
| Camera hành trình TP.HCM | `auto365/camera-hanh-trinh-hcm/index.html` | https://manhcuong365group.github.io/preview-365group/camera-hanh-trinh-hcm/?v=16 | https://auto365.vn/camera-hanh-trinh-tphcm (chưa đăng, 404) |
| Dán PPF ô tô TP.HCM | `auto365/ppf-o-to-hcm/index.html` | https://manhcuong365group.github.io/preview-365group/ppf-o-to-hcm/?v=12 | https://auto365.vn/dan-ppf-o-to-tphcm (chưa đăng, 404) |

Phiếu nội bộ (ghi lịch sử từng lần sửa, nối thêm vào cuối file):
- `docs/camera-hanh-trinh-hcm/Phieu_duyet_camera-hanh-trinh-hcm.md` + PDF U3 04/12
- `docs/ppf-o-to-hcm/Phieu_duyet_ppf-o-to-hcm.md` + PDF U3 R2 FINAL 04/12

Trang preview Trụ Sở Chính: `auto365/auto365-tru-so-chinh/index.html` (giờ đã sửa T2–T7).

## 2. Dữ kiện đã chốt (không mở lại)

- **Địa chỉ chính thức:** 4/4/1/7 Đường Số 3, P. Hiệp Bình. Trên Maps ghi 4/23A là cùng một địa điểm; trên trang có dòng ghi chú này. Maps không sửa được.
- **Giờ mở cửa:** T2–T7 8:30–18:30, **Chủ nhật nghỉ**. Schema ghi `Mo-Sa 08:30-18:30`. Maps vẫn ghi mở tất cả các ngày: việc của người quản lý Google Business.
- **Hotline:** số Trụ Sở Chính 0365 365 365 (`AutoRepair.telephone`). Trang camera có thêm `contactPoint` 0365 365 911 là số tư vấn camera; trang PPF dùng 0365 365 365.
- **Kiểm duyệt:**
  - Camera: anh Nguyễn Quang Đạo (lastReviewed 2026-11-27).
  - PPF: anh **Đặng Minh Hoàng** (lastReviewed 2026-12-04). Phiếu PDF ghi anh Đạo là sai, chỉ báo reviewer sửa.
- **Điểm nhận xe PPF:** Trụ Sở Chính 4/4/1/7, không phải 4/4/3/3 (Training Center).
- **Chứng nhận Preferred Installer** (20/06/2026) cấp cho đội ngũ kỹ thuật viên 3M Pro Shop, không phải cấp cho cơ sở.
- **Giá:**
  - 3M PPF 200 Gloss giữ 102 triệu theo catalog.
  - **AX PPF X Series Ver 2 đã bỏ** khỏi landing (chưa có hạn bảo hành).
  - Bảng giá dán từng vị trí lấy từ bảng giá dán lẻ trên hub auto365.vn/ppf-o-to: 3M/NKD chưa gồm VAT, AX đã gồm VAT.
- **Camera:** phiên bản kèm camera sau hoặc phụ kiện tùy khách chọn, không chốt theo từng mã; trang đã có câu chung về việc này.
- **Canonical** đã trỏ về URL production; preview vẫn để `noindex, follow`.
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

## Khối "Kiểm tra nội bộ" — bảng tra chân bóng đèn (05/12/2026)
`auto365/bang-tra-chan-bong-den/index.html` có `<aside id="internal-check">` (chỉ hiện trên *.pages.dev, *.github.io, localhost; ẩn trên auto365.vn). **PHẢI XOÁ khi lên production**: aside + script `internal-check-js` + CSS `.icChk`. Trạng thái: bản hiện tại CHỜ DUYỆT; bản 7014a989 đã PASS 96,0 + anh Đạo ký.
