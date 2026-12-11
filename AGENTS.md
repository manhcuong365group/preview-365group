# AGENTS.md — preview-365group

Luật chung của Owner: `C:/Users/365GROUP/AGENTS.md`. Chi tiết repo: [CLAUDE.md](CLAUDE.md) (cấu trúc, shell build, deploy). Đọc CLAUDE.md trước khi sửa.

- Trả lời tiếng Việt, ngắn. Làm đúng việc được giao, không refactor ngoài phạm vi.
- Repo = preview tĩnh auto365.vn. Sửa thẳng `auto365/<slug>/index.html`; CSS/JS inline, ảnh trong `<slug>/hinh/`. Không thêm framework/bundler.
- Ngoại lệ: `he-thong/` và `bi-led-x-light-v30-ultra/` sửa file nguồn (`main.html` / `index-src.html`) rồi chạy `node scripts/build-pages.mjs` (V30 chạy thêm `build-v30-main.mjs`); commit cả nguồn + file build. Trang bi gầm theo hãng sinh bởi `scripts/build-bi-gam-<hang>.mjs` — sửa script rồi chạy lại, đừng sửa tay file sinh.
- Giữ visible HTML khớp JSON-LD (FAQ/HowTo/Product/Organization). Không bịa giá/thông số/nguồn; thiếu thì ghi "chưa xác minh".
- `auto365/_headers` (noindex) chỉ cho preview, không đem sang production.
- Không in/ghi secret (token Cloudflare, webhook). Không push --force. Hỏi Owner trước khi xoá dữ liệu thật.
- Commit tiếng Anh dạng `Fix/Update/Add …`; thay đổi nhiều trang thì tách commit theo slug.
- `admin-dashboard/` là app Next.js riêng, đọc `admin-dashboard/AGENTS.md` trước khi sửa.
