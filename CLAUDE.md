# preview-365group

Môi trường preview / staging cho các landing page tĩnh của **auto365.vn** (thuộc 365Group). Mỗi trang là một thư mục con trong [auto365/](auto365/), chứa `index.html` độc lập cùng với ảnh (`hinh/`) và tài liệu nguồn (`docs/`, `.md`, `.pdf`). Deploy lên **Cloudflare Pages** (project `preview-365group` → https://preview-365group.pages.dev/). Ngoài ra có workflow GitHub Pages `.github/workflows/pages.yml` (push `main` → copy `auto365/` sang `_site`, sinh catalog bằng `scripts/generate-preview-catalog.mjs`, sửa đường dẫn `/` theo base path).

Ngôn ngữ nội dung: **tiếng Việt**. Ngôn ngữ giao tiếp với user cũng là tiếng Việt.

## Cấu trúc

```
preview-365group/
├── auto365/            # Thư mục deploy (root Cloudflare Pages). ~113 mục: mỗi trang = 1 thư mục con có index.html + hinh/
│   ├── index.html, pages.json   # trang danh sách preview; pages.json sinh bởi generate-preview-catalog.mjs
│   ├── _headers        # noindex toàn site (preview) — KHÔNG copy sang production
│   ├── _redirects      # redirect 301/302 giữa các slug preview
│   ├── he-thong/, bi-led-x-light-v30-ultra/   # 2 trang DÙNG SHELL BUILD (xem dưới)
│   └── ...             # nhóm chính: camera-hanh-trinh-*, bi-gam/*, phim-cach-nhiet*, ppf-*, qhn-* (Quân Hà Nội), ceramic-ir, 3m-*...
├── functions/api/lead.js        # Pages Function POST /api/lead → forward sang LEAD_WEBHOOK_URL (env Cloudflare; chưa set → 501). Có bản khác ở auto365/functions/api/lead.js — chưa xác minh bản nào đang chạy thật
├── admin-dashboard/    # Next.js 16 + shadcn, deploy Worker (wrangler.jsonc, name auto365-preview-admin) — app riêng, có AGENTS.md riêng
├── review-builder/     # Tool Node: bundle URL preview → 1 HTML + PDF (xem review-builder/README.md)
├── _shell/             # Header/footer/floating/scripts trích từ production auto365.vn
├── _src-media/         # Ảnh gốc chưa optimize, NẰM NGOÀI auto365/ nên không deploy; hiện có file được commit (xem _src-media/README.md)
├── scripts/            # build-bi-gam-*.mjs / export-bi-gam-*-docs.mjs (theo hãng xe), build-pages, build-v30-main, extract-shell, convert-*, sync-*, serve-preview, generate-*...
├── docs/               # Hồ sơ từng page: phiếu tự kiểm/duyệt (KD-xxx), brief, handoff/, superpowers/specs+plans, CSV dữ liệu
├── scratch/            # Script nháp 1 lần (đã commit, KHÔNG phải nguồn chuẩn; đừng dựa vào)
├── update_html.js      # Patch 1-lần cho bao-chi-*
├── check.js, script.js, diff.txt  # Rác/nháp ở root (check.js & diff.txt lỗi encoding UTF-16) — không dùng
├── links.txt           # URL Auto365 gốc để đối chiếu
├── DEPLOY_GUIDE.md, SEO_EDIT_GUIDE.md   # Deploy Cloudflare; quy trình SEO sửa qua PR (70mai)
└── package.json        # cheerio, html-to-docx, jsdom, puppeteer (không có script npm)
```

## Quy ước làm việc

- **Chỉ chỉnh HTML tĩnh trong `auto365/<slug>/index.html`** cho các trang standalone. Không đưa build tool, framework, hay bundler vào — Cloudflare Pages serve nguyên file. **Ngoại lệ:** 2 trang dùng shell build là `he-thong/` và `bi-led-x-light-v30-ultra/` — edit `main.html` / `index-src.html` tương ứng, xem [Pattern shell build](#pattern-shell-build-hepiece-thong--bi-led-v30-ultra) bên dưới.
- **CSS/JS inline trong từng `index.html`.** Mỗi landing page tự chứa style của nó (ví dụ [phim-cach-nhiet/index.html](auto365/phim-cach-nhiet/index.html) dùng namespace `.pcn-*`, mỗi page có prefix riêng). Không tách file chung — giữ tính độc lập của preview.
- **Ảnh đặt trong `<slug>/hinh/`** và tham chiếu bằng đường dẫn tương đối.
- Nội dung tối ưu SEO/GEO/Entity (schema.org, FAQ, entity table, E-E-A-T). Khi sửa nội dung, chú ý giữ đồng bộ giữa **visible HTML** và **JSON-LD schema** (FAQ, HowTo, Product, Organization) — commit `319d28d`, `38871fc` là ví dụ về việc sync này bị lệch.
- Tên bảng entity dùng format: `Entity ID | Thực thể | Schema Type | Vai trò | Canonical URL` (xem [update_html.js](update_html.js) làm chuẩn).

## Node scripts

`package.json` chỉ khai báo dependencies, không có `scripts`. Các script ở [scripts/](scripts/) và root là **one-off migration hoặc build utility**, chạy thủ công:

```bash
npm install                              # cài cheerio/jsdom/puppeteer/html-to-docx (sharp cần cài riêng khi convert ảnh)
node update_html.js                      # patch bao-chi-* (regex + inject entity table)
node scripts/build-pages.mjs             # rebuild tất cả trang có main.html (he-thong + v30-ultra)
node scripts/extract-shell.mjs           # fetch production auto365.vn → refresh _shell/*.html
node scripts/build-v30-main.mjs          # transform index-src.html → main.html cho V30 Ultra pillar
node scripts/convert-v30-images.mjs      # convert PNG/JPG → WebP + tạo og-image cho V30 Ultra
node scripts/serve-preview.mjs           # local preview server
node scripts/sync-branchdata-from-csv.mjs # sync danh bạ chi nhánh vào he-thong
node scripts/build-bi-gam-<hang>.mjs     # sinh trang bi gầm theo hãng xe (mỗi hãng 1 script; export-bi-gam-<hang>-docs.mjs xuất tài liệu)
node scripts/generate-preview-catalog.mjs <dir>  # sinh pages.json/index catalog (CI gọi với _site)
```

Trước khi tạo script mới, cân nhắc dùng luôn `cheerio` (đã có sẵn) thay vì `jsdom` cho công việc regex + DOM đơn giản. `puppeteer` và `html-to-docx` phục vụ xuất PDF/DOCX (xem commit `abbb1af`). `sharp` cần `npm install sharp --no-save` khi cần optimize ảnh.

## Pattern shell build (he-thong + bi-led-v30-ultra)

Hai trang này nhúng header/footer/floating chuẩn production `auto365.vn` (Bootstrap 5.3 + Roboto + jQuery + GA4) thay vì tự viết header/footer riêng — giống hệt layout production sau khi merge.

**File layout per slug:**

| File | Vai trò | Edit trực tiếp? | Commit? |
|---|---|---|---|
| `index-src.html` (V30 Ultra) hoặc `main.html` (he-thong) | Source — content của page + 5 shell markers | ✓ Có | ✓ Có (source of truth) |
| `main.html` (V30 Ultra only) | Intermediate — output của `build-v30-main.mjs` (scope CSS + rename class) | ✗ Auto-generated | ✓ Có (giữ pipeline reproducible) |
| `index.html` | Built — output của `build-pages.mjs`, sẵn sàng deploy | ✗ Auto-generated | ✓ Có (Cloudflare deploy target — bắt buộc) |

**Không gitignore `main.html`/`index.html`** — Cloudflare Pages (git integration) deploy từ commit, nếu ignore thì trang không lên được. Sau khi edit source phải rebuild và commit cả 3 file trong 1 commit để tránh sync lệch.

**5 shell markers** trong `main.html` (hoặc `index-src.html` với V30):

```html
<!-- @shell:head-shared -->   → font Roboto + Bootstrap CSS + jQuery + GA4 (trong <head>)
<!-- @shell:header -->         → .custom-header-pc + .custom-header-mobile (logo + mega-menu + search)
<!-- @shell:footer -->         → .footer.ft-content-stg (3 cột + địa chỉ + social)
<!-- @shell:floating -->       → .nut-cart-float + Messenger + Zalo + hotline (fixed right)
<!-- @shell:scripts -->        → Bootstrap JS + Swiper + main.js + Facebook SDK
```

**Namespacing (V30 Ultra pattern):** vì shell nạp Bootstrap → pillar phải rename `.btn` → `.pv-btn`, `.badge` → `.pv-badge`, và wrap content trong `<div class="pillar-v30-ultra">` để scope CSS. Script `scripts/build-v30-main.mjs` làm tự động.

**Workflow cập nhật nội dung V30 Ultra:**

```bash
# 1. Sửa source
$EDITOR auto365/bi-led-x-light-v30-ultra/index-src.html

# 2. Rebuild
node scripts/build-v30-main.mjs && node scripts/build-pages.mjs

# 3. Deploy (index.html là target)
```

**Workflow cập nhật he-thong:** edit `main.html` trực tiếp (không có intermediate), rồi `node scripts/build-pages.mjs`.

**Refresh shell từ production** (khi header/footer auto365.vn thay đổi):

```bash
node scripts/extract-shell.mjs  # fetch & update _shell/*.html
node scripts/build-pages.mjs    # rebuild tất cả trang dùng shell
```

**Safeguard:** `build-v30-main.mjs` sẽ throw nếu source có `@shell:` markers hoặc `BUILT` banner — tránh double-transform khi lỡ nhầm `index.html` với `index-src.html`.

## Deploy

Deploy Cloudflare Pages, build directory = `auto365`, framework = None. Hai cách:

1. **Wrangler CLI thủ công** — set `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` rồi `npx wrangler pages deploy auto365 --project-name=preview-365group`.
2. **Git Integration** — push lên nhánh `main`, Cloudflare auto-build.

Chi tiết trong [DEPLOY_GUIDE.md](DEPLOY_GUIDE.md). **Không ghi token vào bất kỳ file nào trong repo**; lấy `CLOUDFLARE_API_TOKEN`/`CLOUDFLARE_ACCOUNT_ID` từ Owner. Token cũ từng nằm trong DEPLOY_GUIDE.md (lịch sử git) → cần Owner rotate.

PR vào `main` kích hoạt preview Cloudflare (theo SEO_EDIT_GUIDE.md; chưa xác minh trạng thái hiện tại); push `main` chạy thêm workflow GitHub Pages.

## Lưu ý khi sửa nội dung

- Style commit message tiếng Anh, dạng `Fix …` / `Update …` / `Add …` (xem `git log`).
- Khi user báo lỗi ở một trang cụ thể, xác định slug (tên thư mục con), edit thẳng `index.html` của slug đó. Đừng refactor toàn cục.
- Với thay đổi lớn tới nhiều trang (ví dụ update Trust Box V9 gần đây), commit theo từng slug/từng concern để dễ rollback.
