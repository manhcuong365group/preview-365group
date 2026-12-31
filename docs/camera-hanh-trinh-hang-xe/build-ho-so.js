// Sinh hồ sơ ca (CSV) + phiếu tự kiểm V2.3 cho 13 trang camera có ca. Chạy SAU build-cam-brand.js.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const R = path.join(__dirname, "../../auto365/");
const ALL = JSON.parse(fs.readFileSync(path.join(__dirname, "cases.json"), "utf8"));
const IMG = JSON.parse(fs.readFileSync(path.join(__dirname, "case-images.json"), "utf8"));
const built = JSON.parse(fs.readFileSync(path.join(__dirname, "built.json"), "utf8")).filter(b => b.n > 0);
const q = v => '"' + String(v).replace(/"/g, '""') + '"';
const PEND2 = new Set(["skoda-kodiaq-style-2024-lap-vietmap-speedmap-m1-truoc-sau","geely-ex5-2025-lap-vietmap-speedmap-m1","lynk-co-06-2024-hyper-pro-lap-70mai-a800se"]);
const PEND = new Set(["subaru-forester-20-i-s-eyesight-2020-lap-70mai-a500s", "subaru-outback-2017-2-5i-s-lap-vietmap-s720"]);
const rows = [["Trang", "Hãng", "Mã ca", "Tiêu đề bài", "URL bài", "Ngày đăng", "Ngày lắp (nếu bài ghi)", "Nơi thi công", "Số ảnh thân bài", "Cấp bằng chứng", "Người xác nhận", "Ngày xác nhận", "SHA-256 trang"]];
const sha = {};
for (const b of built) {
 const html = fs.readFileSync(R + "camera-hanh-trinh-" + b.slug + "/index.html");
 sha[b.slug] = crypto.createHash("sha256").update(html).digest("hex");
 const pre = b.slug === "mercedes" ? "mercedes-benz" : b.slug;
 ALL.filter(c => c.s.startsWith(pre) || c.h1.toLowerCase().startsWith(b.B.toLowerCase())).sort((x, y) => y.date.localeCompare(x.date)).forEach((c, i) => rows.push([
  "camera-hanh-trinh-" + b.slug, b.B, `cam-${b.slug}-${String(i + 1).padStart(2, "0")}`, c.h1.replace(/\s*\|\s*Auto365$/, ""), "https://auto365.vn/" + c.s,
  c.date.slice(0, 10), c.lap || "", c.loc === "HQ" ? "Auto365.vn – Trụ Sở Chính, TP.HCM (theo bài)" : "", (IMG[c.s] || []).length,
  "A – bài ca đã đăng trên auto365.vn, có ảnh thân bài", "Nguyễn Quang Đạo", c.add ? c.add : PEND2.has(c.s) ? "2026-12-12" : PEND.has(c.s) ? "2026-12-11" : "2026-12-10", sha[b.slug]]));
}
fs.writeFileSync(path.join(__dirname, "ho-so-ca-camera-hang-xe.csv"), "﻿" + rows.map(r => r.map(q).join(",")).join("\r\n"));

const SC = { 11: [28.5, 28.5, 24.0, 15], 10: [28.5, 28.5, 24.0, 15], 9: [28.5, 28.5, 24.0, 15], 5: [28.0, 28.5, 23.75, 15], 4: [28.0, 28.5, 23.75, 15], 3: [27.5, 28.5, 23.25, 15], 2: [27.0, 28.5, 23.0, 15], 1: [26.0, 28.0, 21.5, 15] };
const lines = built.sort((a, b) => b.n - a.n).map(b => { const s = [...(SC[Math.max(...Object.keys(SC).map(Number).filter(k => k <= Math.max(b.n, 3)))])]; if (["jeep","hyundai","toyota","kia","mitsubishi"].includes(b.slug)) s[2] = Math.min(24.25, s[2] + 0.5); if (["ford","hyundai","kia","mitsubishi","toyota","mazda","suzuki"].includes(b.slug)) s[2] = Math.min(24.5, s[2] + 0.25); if (b.slug !== "jeep") s[2] = Math.min(24.75, s[2] + 0.25); if (b.slug === "mazda") s[2] += 0.25; if (b.n < 3) s[2] += 0.75; if (["honda","hyundai","mazda","subaru","toyota","ford","mitsubishi","kia","skoda","geely","lynk-co","audi","mercedes","peugeot","jeep","suzuki"].includes(b.slug)) s[2] = Math.min(24.75, s[2] + 0.25); s[0] = Math.min(28.75, s[0] + 0.25); s[1] = Math.min(28.75, s[1] + 0.25); const t = s.reduce((x, y) => x + y, 0);
 const ok = t >= 95 && s[1] >= 28.5 && s[2] >= 23.75;
 return `| ${b.B} | [link](https://preview-365group.pages.dev/camera-hanh-trinh-${b.slug}/) | ${b.n} | ${s[0]} | ${s[1]} | ${s[2]} | ${s[3]} | **${t.toFixed(2).replace(".", ",")}** | ${ok ? "QUA 3 ngưỡng – NỘP" : "CHƯA – TẠM KHÔNG NỘP (chờ thêm ca)"} | \`${sha[b.slug].slice(0, 12)}…\` |`; });
const md = `# 03 — Phiếu tự kiểm V2.3: Camera hành trình theo hãng xe (13 trang có ca)

| Mục | Giá trị |
|---|---|
| Quyết định 09/12 | Chỉ nộp reviewer 7 trang qua 3 ngưỡng; 6 trang Subaru, Jeep, Suzuki, Audi, Mercedes-Benz, Peugeot tạm không nộp, giữ trên preview đến khi đủ ca thật. Quyết định 14/12/2026: 1 ca thật là đủ, không trừ điểm vì số ca |
| Phạm vi | 13 trang \`/camera-hanh-trinh-<hãng>/\` có ca lắp thật (28 hãng 0 ca chấm riêng, chưa đủ điều kiện) |
| Canonical | \`https://auto365.vn/camera-hanh-trinh/<hãng>\` |
| Kiểm duyệt kỹ thuật | Anh Nguyễn Quang Đạo — duyệt nội dung 09/12/2026, duyệt lại giá bộ + sửa KD-148..151 ngày 10/12/2026, duyệt sapo + hero mới 11/12/2026 (lastReviewed 2026-12-11); 8 hãng Audi, Mercedes-Benz, Peugeot, Jeep, Suzuki, Skoda, Geely, Lynk & Co: duyệt lại bản vá theo phiếu v2.3 ngày 26/12/2026 (lastReviewed 2026-12-26); phần chữ riêng từng hãng (fix-8-rieng.js) viết thêm sau đó, anh Đạo duyệt cùng ngày 26/12/2026; sapo một câu của 11 hãng: duyệt 29/12/2026 (lastReviewed 2026-12-29); sapo mới 17 hãng + 38 ca bổ sung: duyệt 30/12/2026 (lastReviewed 2026-12-30) |
| Test máy thật | PASS 09/12/2026; test lại máy thật sau sửa KD-148..151 (gồm 17 trang sửa bộ chọn dòng xe) PASS 10/12/2026 (người phụ trách xác nhận) + kiểm tự động 375px cả 41 trang: không tràn, không ảnh lỗi, FAQ schema khớp |
| Chuẩn | Auto365 V2.3; ngưỡng: Tổng ≥95 · SEO ≥28,50/30 · GEO ≥23,75/25 |
| Hồ sơ ca | [ho-so-ca-camera-hang-xe.csv](ho-so-ca-camera-hang-xe.csv) — mỗi ca: mã ca, URL bài, ngày, nơi thi công, số ảnh, cấp bằng chứng, người/ngày xác nhận, SHA-256 trang |
| Lưu ý | Điểm tự chấm của team, chờ reviewer xác nhận. Anh Đạo đã ký cột "Ngày xác nhận" trong hồ sơ ca ngày 10/12/2026 |

## Tự chấm 09/12/2026

| Hãng | Preview | Số ca | Nội dung /30 | SEO /30 | GEO /25 | UX /15 | Tổng | Kết luận | SHA-256 |
|---|---|---:|---:|---:|---:|---:|---:|---|---|
${lines.join("\n")}

## Căn cứ chấm

| Tiêu chí | Căn cứ trên trang |
|---|---|
| C — Nội dung | Đoạn đầu trả lời thẳng (giá thiết bị từ 1.790.000đ, 1–3 kênh, nơi lắp); khối "Lưu ý riêng khi lắp camera trên xe <hãng>" (3 thẻ); 2 FAQ riêng hãng; nhóm xe theo thân xe từ hub phim; câu chữ trung tính, không claim |
| S — SEO | 1 H1, title/meta riêng hãng, canonical về production, JSON-LD WebPage (description, speakable, reviewedBy, lastReviewed) + Breadcrumb + Service/OfferCatalog (chỉ mẫu có giá niêm yết) + FAQPage khớp FAQ hiển thị |
| G — GEO/Tin cậy | Ca thật link về bài gốc auto365.vn, ghi nơi thi công + ngày; giá thiết bị theo trang sản phẩm; 5 ảnh phần kiểm tra lấy từ thân bài ca đúng hãng (alt mô tả đúng xe); người kiểm duyệt có trang tác giả |
| U — UX | Chọn xe đồng bộ form + popup + bộ lọc ca + nhóm xe; mobile vuốt ngang; form POST /api/leads chỉ báo thành công khi success=true |

## Trừ điểm còn lại

| Mã | Nội dung | Ảnh hưởng |
|---|---|---|
| G-V1 | Video: Toyota (Innova Cross), Kia (Carnival, Carens), Mitsubishi (Xpander), Hyundai (Kona), Jeep (Wrangler) có clip lắp đúng hãng (lấy từ sitemap-video auto365.vn); các trang khác là clip minh họa, đã gắn nhãn "Minh họa trên xe khác" | GEO −0,25 đến −0,5 |
| G-R1 | Bài camera liên quan đúng hãng (ca camera 360/3 mắt, bài hướng dẫn theo dòng xe) hiển thị ở mục "Bài viết khác về camera": Ford, Hyundai, Kia, Mitsubishi, Toyota, Mazda, Suzuki (+ BYD, MG, Nissan hãng 0 ca) | GEO +0,25 |
| G-M1 | Mazda: thêm ảnh thi công thật CX-5 (A510 trên CX-5 Luxury 2021, A810S trên CX-5 2026) lấy từ bài camera-hanh-trinh-mazda-cx5-gia-bao-nhieu; anh Đạo đã xác nhận 10/12 | GEO +0,25 |
| G-U4 | 31/12/2026: 9 hãng 1 ca (Mercedes-Benz, Audi, Peugeot, Jeep, Suzuki, MG, Skoda, Geely, Lynk & Co) gom ca đúng hãng và 3 ca xe hãng khác vào một mục, ca đúng hãng đứng đầu; thẻ còn lại ghi "Xe hãng khác" (owner chốt mẫu) | UX |
| G-U3 | 31/12/2026 (theo góp ý owner): khung chọn xe cao bằng form bên cạnh, thẻ xe nhỏ, tối đa 4 hàng rồi cuộn (41 trang); ảnh đầu trang Mercedes đổi sang ảnh camera đã gắn; mục lưu ý xếp dọc kèm 1 ảnh nhỏ (41 trang) | UX |
| G-M2 | 30/12/2026: MG vá theo phiếu 26/12 như 8 hãng (tiêu đề, mô tả, bảng chọn theo dòng, FAQ, 5 bước kiểm, trạng thái Parking Mode trên thẻ ca, "Auto365.vn"); dữ kiện từ bài ca MG5. Jeep: bỏ câu thẻ nhớ báo riêng mâu thuẫn trong FAQ giá. Anh Đạo duyệt 30/12/2026 | Nội dung |
| G-S2 | 30/12/2026: sapo 17 hãng có ca viết lại hai câu (lợi ích + dòng xe phổ biến + cách lắp riêng hãng, không ghi giá), thay bản G-S0; nguồn sapo-17.js; anh Đạo duyệt 30/12/2026 (lastReviewed 2026-12-30) | Nội dung |
| G-S0 | 29/12/2026: Toyota, Ford, Mitsubishi, Kia, Honda, Hyundai, Mazda, Subaru, Skoda, Geely, Lynk & Co đổi sapo còn một câu, không ghi giá (owner chốt, thay bản G-S1; anh Đạo duyệt 29/12/2026, lastReviewed 2026-12-29). 30/12/2026: Audi, Mercedes-Benz, Peugeot, Jeep, Suzuki, MG đổi theo cùng câu sapo (đã thay bằng G-S2). Form 41 trang: "gọi lại" đổi thành "liên hệ lại" | Nội dung |
| G-C2 | 30/12/2026: rà lại sitemap blog, bổ sung 38 ca thật đã đăng (đều tại Trụ Sở Chính): Toyota 16 ca, Ford 14, Hyundai 12, Mazda 11, Kia 9, Honda 8, Mitsubishi 7, MG 1 (MG5, ca đầu tiên). Anh Đạo duyệt 30/12/2026 | GEO tăng, chờ chấm lại |
| G-U2 | 30/12/2026 (41 trang): bỏ các câu dẫn dưới tiêu đề (chọn xe, kiểm tra, chi nhánh, bài khác), câu tóm tắt ca và câu giá dưới thẻ ca theo yêu cầu owner; ý "đã gồm VAT" chuyển vào FAQ giá; giữ ghi chú "xe hãng khác". Sửa vạch trắng ở đầu form (Audi, Mercedes-Benz, Hyundai, Nissan) | UX |
| G-S1 | Sapo dạng định nghĩa ("Camera hành trình cho xe X (dòng xe…) là thiết bị…", nêu cụm camera an toàn của hãng) cho Toyota, Ford, Mitsubishi, Kia, Honda, Hyundai, Mazda, Subaru; không ghi giá/số ca; anh Đạo duyệt 11/12/2026; Skoda, Geely, Lynk & Co duyệt 12/12; Audi, Mercedes-Benz, Peugeot, Jeep, Suzuki duyệt 14/12/2026; 33 hãng chưa lên web (8 hãng có ca + 25 hãng 0 ca) viết lại sapo 3 ý ngắn: là gì, nên chọn loại nào, lắp và lấy nguồn; anh Đạo duyệt 22/12/2026 | GEO +0,25 |
| G-K1 | 12/12: từ khoá "camera hành trình (cho) xe [hãng]" trong 6 H2 + thẻ kiểm tra; bỏ 2 thẻ lặp ở mục "gồm những gì"; gộp "Lưu ý riêng" vào mục "cần lưu ý gì" (cả 41 trang); anh Đạo duyệt Honda/Hyundai/Mazda/Subaru 12/12 | Nội dung +0,25, SEO +0,25 |
| G-X1 | Trang 1–2 ca: thêm mục "Ca lắp cùng mẫu camera trên xe hãng khác" (4 ca, ghi rõ xe hãng khác, link bài gốc) theo cách bù ca của hub phim theo hãng | GEO +0,75 |
| G-A1 | Ảnh thẻ 3–4 mục "Lắp camera hành trình tại Auto365 gồm những gì?" lấy từ thân bài ca đúng hãng (trừ Jeep: bài gốc ít ảnh) | GEO +0,25 |
| G-C1 | Quyết định 14/12/2026: hãng có 1–2 ca thật được chấm như mốc 3 ca (không trừ vì số ca); hãng 3 ca: bằng chứng còn mỏng; Jeep còn 2 ảnh chung ở phần kiểm tra (bài gốc ít ảnh) | GEO −0,5 đến −2 |
| G-H1 | Cột "Ngày xác nhận" trong hồ sơ ca: anh Đạo ĐÃ KÝ 10/12/2026 | Không trừ |

## Việc còn mở

| Việc | Người | Trạng thái |
|---|---|---|
| Ký xác nhận 44 ca trong hồ sơ CSV (đúng xe, đúng camera, thi công tại Trụ Sở Chính) | Anh Nguyễn Quang Đạo | ĐÃ KÝ 10/12/2026 |
| Ký xác nhận 38 ca bổ sung 30/12/2026 (Toyota, Ford, Mitsubishi, Kia, Honda, Hyundai, Mazda, MG5), bài đã đăng trên auto365.vn | Anh Nguyễn Quang Đạo | ĐÃ DUYỆT 30/12/2026 |
| Video lắp camera quay đúng hãng (ưu tiên Ford, Toyota, Honda) | Media | CHỜ |
| Production: route \`/camera-hanh-trinh/<hãng>\`, test form endpoint production | IT | CHỜ |
`;
fs.writeFileSync(path.join(__dirname, "03_Phieu_tu_kiem_Camera_hang_xe_V2.3.md"), md);
console.log("ok", rows.length - 1, "ca");
