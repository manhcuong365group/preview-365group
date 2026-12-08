# Phiếu chấm tái kiểm Auto365 V2.3 — Top 5 bi gầm 3 inch đáng mua 2026 (lần 2)

- Ngày kiểm: 08/12/2026
- Preview: https://preview-365group.pages.dev/top-bi-gam-3-inch/
- Phạm vi: chỉ đọc; không sửa, commit hoặc push.
- Đối chiếu mốc mã: `origin/main` tại `8dc5504f6bf91dfe0dc81af848399dc4163aaef7` (08/12/2026 18:00:46 +0700).
- Phương pháp: đọc HTML/JSON-LD/link live và chạy Puppeteer trên preview ở viewport 1280 và 375; đã lưu ảnh kiểm tra tạm trong quá trình audit. Không submit lead thật.

## Kết luận

**99/100 — ĐẠT ngưỡng nội dung/UX V2.3 (≥95), nhưng CHƯA SẴN SÀNG production.**

Các lỗi P1 của phiếu lần trước đã được xử lý: link 404 trong bài không còn, GTR đã ghi rõ bảo hành điện tử qua số Seri, có tiêu chí chọn 5 mẫu, `reviewedBy`/`lastReviewed`, byline kiểm duyệt, ảnh sản phẩm không lazy, và khối nội bộ hiển thị **ĐÃ DUYỆT** kèm PDF U3. Puppeteer xác nhận 1280/375 không tràn ngang, popup mở được và lựa chọn sản phẩm mặc định đúng; sau khi cuộn, 9/9 ảnh tải thành công. 

## Điểm từng tiêu chí

| # | Tiêu chí | Điểm | Nhận xét tái kiểm |
|---:|---|---:|---|
| 1 | Độ đúng dữ liệu SKU | **15/15** | 5 SKU khớp giá/cặp, Cos/Pha, lens 3 inch, điện áp và BH; GTR đã có qualifier “bảo hành điện tử” qua số Seri. |
| 2 | Độ đầy đủ nội dung | **10/10** | Đủ bảng, 5 card, nhiệt màu, ca lắp, chi phí, giới hạn lắp và mục giải thích tiêu chí chọn 5 mẫu; điều kiện BH GTR đã được nêu. |
| 3 | Kiểm soát claim | **8/8** | Vẫn giữ cảnh báo không phải thử nghiệm độc lập/đo đối chứng; không thấy claim tuyệt đối kiểu “tốt nhất/chính hãng/đảm bảo”. |
| 4 | Nguồn và tính minh bạch | **7/7** | Có ngày đối chiếu, link SKU/ca thật, nêu giá chưa VAT/công lắp/phụ kiện và cần xác nhận tồn kho. |
| 5 | SEO on-page | **7/8** | Title/meta/H1/canonical/heading hợp lý. Trừ 1 vì đây vẫn là preview với `noindex,nofollow`; phải gỡ khi production. |
| 6 | JSON-LD | **10/10** | JSON-LD parse được; graph có Organization, WebPage, BlogPosting, ItemList, BreadcrumbList, FAQPage; có `reviewedBy` Nguyễn Quang Đạo và `lastReviewed: 2026-12-08`; 8/8 FAQ khớp nội dung hiển thị. |
| 7 | Liên kết và indexability | **7/7** | Link cũ `top-bi-gam-o-to-duoi-5-trieu` không còn trong live DOM; link PDF U3 trả 200. Gate production/canonical 404 được tách riêng ở mục IT bên dưới, không tính là link hỏng trong preview. |
| 8 | Ảnh/media | **7/7** | 9/9 ảnh có alt và tải thành công sau cuộn; 5 ảnh sản phẩm không còn lazy. Ba ảnh minh họa nội dung vẫn lazy nhưng không lỗi khi vào vùng nhìn thấy. |
| 9 | FAQ | **8/8** | Có đúng 8 `details`, nội dung/schema khớp; cấu trúc accordion native hoạt động. |
| 10 | Mobile/accessibility | **8/8** | 1280 và 375 không tràn ngang ở cấp trang; bảng/card có vùng cuộn ngang có chủ đích; dialog có role/aria phù hợp; ảnh có alt. |
| 11 | Tương tác/form | **7/7** | CTA mở popup ở 375; lựa chọn sản phẩm đúng (đã kiểm tra smoke test Puppeteer, không submit lead thật). |
| 12 | Liên hệ/chuyển đổi | **5/5** | Hotline, tel/Zalo, địa chỉ, giờ mở cửa, CTA và form vẫn hiện đúng. |
| **Tổng** |  | **99/100** | Đạt ngưỡng V2.3 ở bản preview. |

## Lỗi còn lại / điều kiện phát hành

### Chỉ IT-production (không phải lỗi cần sửa trong bài preview)

1. **URL production/canonical hiện 404 — P1 trước khi publish.** `https://auto365.vn/top-bi-gam-3-inch` trả 404, trong khi preview canonical đang trỏ về URL này. IT cần deploy route production, kiểm tra lại canonical/og:url, sitemap và link hub.
2. **Preview còn `noindex,nofollow` — đúng trạng thái preview, phải xử lý khi lên production.** Gỡ noindex theo quyết định organic/Ads và xác nhận bot có thể đọc URL production.
3. **Khối “Duyệt nội bộ” và thư mục `phieu-duyet/` chỉ được giữ ở preview.** Khi publish phải xoá khối nội bộ/PDF nội bộ theo checklist, hoặc chốt rõ chính sách public tài liệu U3; không để ghi chú vận hành lộ trên production.
4. **Kiểm tra release endpoint `/api/leads`.** Đã kiểm tra mở popup nhưng không submit lead thật; IT/QA cần smoke test endpoint ở môi trường production trước khi bật CTA.

### Web/content còn có thể cải thiện (không chặn điểm preview)

- Ba ảnh minh họa ngoài sản phẩm vẫn dùng `loading="lazy"`; chúng tải thành công sau khi cuộn và không gây tràn/lỗi. Nếu muốn tránh placeholder khi chụp full-page hoặc cải thiện cảm nhận tốc độ, có thể thêm kích thước/placeholder hoặc bỏ lazy cho ảnh đầu tiên trong vùng nội dung.

## Bằng chứng tái kiểm

- HTTP preview: 200.
- `document.documentElement.scrollWidth` bằng viewport ở cả 1280 và 375; không có tràn ngang cấp trang.
- 9/9 ảnh có `naturalWidth > 0` sau khi cuộn qua toàn bài; 9/9 có alt.
- FAQ: 8 `details`.
- Popup CTA: mở được ở 375; danh sách có đủ 5 SKU và giá trị mặc định khớp card đầu tiên.
- PDF U3: HTTP 200.
- URL hỏng cũ `https://auto365.vn/top-bi-gam-o-to-duoi-5-trieu` không còn xuất hiện trong live DOM.

**Phán quyết:** **99/100 — ĐẠT phiếu preview; chưa được coi là PASS production cho tới khi IT đăng URL canonical, xử lý indexability và xoá/kiểm soát khối nội bộ theo checklist release.**
