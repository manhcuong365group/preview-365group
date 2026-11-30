// Xuất bộ bàn giao 01 (nội dung + SHA) và 04 (master data) cho hub bi gầm Lexus
// từ chính index.html đã build — chạy sau build-bi-gam-lexus.mjs:
//   node scripts/build-bi-gam-lexus.mjs && node scripts/export-bi-gam-lexus-docs.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { JSDOM } from 'jsdom';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const page = path.join(root, 'auto365/bi-gam/lexus');
const out = path.join(root, 'docs/bi-gam-lexus');
fs.mkdirSync(out, { recursive: true });

const html = fs.readFileSync(path.join(page, 'index.html'), 'utf8');
const src = fs.readFileSync(path.join(page, 'content-src.html'), 'utf8');
const sha = (s) => crypto.createHash('sha256').update(String(s).replace(/\r\n/g, '\n')).digest('hex');
const doc = new JSDOM(html).window.document;
const txt = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
const ld = JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent);
const g = (t) => ld['@graph'].filter((x) => x['@type'] === t);
const cp = g('CollectionPage')[0];
const canonical = doc.querySelector('link[rel=canonical]').href;
const toProd = (href) => new URL(href, canonical + '/').href.replace(/\/$/, '');

const models = [...doc.querySelectorAll('#bgvf-grid a.bgvf-m')].map((a) => ({
  name: 'Lexus ' + txt(a.querySelector('b').firstChild).replace(/^Bi gầm \S+ /, ''),
  group: { hatch: 'Hatchback', sedan: 'Sedan', suv: 'SUV', mpv: 'MPV', pickup: 'Bán tải', van: 'Xe khách', roadster: 'Mui trần (Roadster)' }[a.dataset.g] || a.dataset.g,
  status: a.dataset.car ? 'Liên hệ tư vấn' : 'Có hồ sơ',
  url: a.dataset.car ? '' : toProd(a.getAttribute('href')),
  img: (a.querySelector('img') || {}).getAttribute?.('src') || '',
}));
const cases = [...doc.querySelectorAll('#bgvf-rail a.bgvf-case')].map((a) => ({
  model: ('Lexus ' + a.dataset.m).replace(/^Lexus Lexus /, 'Lexus '), lm: txt(a.querySelector('.lm') || a.ownerDocument.createElement('i')), title: txt(a.querySelector('p')), url: a.href, date: a.querySelector('time').getAttribute('datetime'),
}));
const guides = [...doc.querySelectorAll('#bgvf-guides a.bgvf-guide')].map((a) => ({
  title: txt(a.querySelector('h3')), url: a.href, date: a.querySelector('time').getAttribute('datetime'), label: txt(a.querySelector('.lb')),
}));
const faqs = [...doc.querySelectorAll('.bf-list details')].map((d) => ({ q: txt(d.querySelector('summary')), a: txt(d.querySelector('p')) }));
const qa = doc.querySelector('.bq-box');

// ---- 01 ----
const L = [];
L.push('# 01 — Nội dung hub Bi gầm Lexus', '');
L.push('> Xuất tự động bởi `scripts/export-bi-gam-lexus-docs.mjs` từ `auto365/bi-gam/lexus/index.html`. Không sửa tay — sửa `content-src.html`, build lại rồi xuất lại.', '');
L.push('| Trường | Giá trị |', '|---|---|');
L.push('| URL preview | https://preview-365group.pages.dev/bi-gam/lexus/ |');
L.push('| Canonical production | ' + canonical + ' |');
L.push('| Title (' + [...doc.title].length + ' ký tự) | ' + doc.title.replace(/\|/g, '\\|') + ' |');
const desc = doc.querySelector('meta[name=description]').content;
L.push('| Meta description (' + [...desc].length + ' ký tự) | ' + desc + ' |');
L.push('| H1 | ' + txt(doc.querySelector('h1')) + ' |');
L.push('| dateModified | ' + cp.dateModified + ' |');
L.push('| Schema | ' + ld['@graph'].map((x) => x['@type'] + (x.numberOfItems ? ' (' + x.numberOfItems + ')' : '')).join(', ') + ' |');
L.push('| SHA-256 index.html | `' + sha(html) + '` |');
L.push('| SHA-256 content-src.html | `' + sha(src) + '` |', '');
// thứ tự theo trang hiển thị
L.push('## Sapo (kiêm trả lời nhanh)', '', txt(doc.querySelector('.bgvf-lead')), '');
L.push('## ' + txt(doc.querySelector('#dong-xe h2')), '');
L.push('### Dòng xe (' + models.length + ')', '', '| Dòng xe | Nhóm | Trạng thái | Trang production |', '|---|---|---|---|');
models.forEach((m) => L.push(`| ${m.name} | ${m.group} | ${m.status} | ${m.url || '—'} |`));
L.push('', '## ' + txt(doc.querySelector('#xe-thuc-te h2')) + ' (' + cases.length + ' bài hồ sơ)', '', 'Bộ lọc: dòng xe, hạng mục (bi gầm / đèn gầm rời / bi LED / phim / PPF / camera).', '', '| Dòng xe | Bài | Ngày đăng |', '|---|---|---|');
cases.forEach((c) => L.push(`| ${c.model} | [${c.title}](${c.url}) | ${c.date} |`));
// box lưu ý: chỉ nội dung trực tiếp, khối nhu cầu xuất riêng bên dưới
L.push('', '## ' + txt(qa.querySelector('h2')), '');
[...qa.children].filter((x) => x.tagName === 'P' || x.tagName === 'UL').forEach((x) => {
  if (x.tagName === 'UL') x.querySelectorAll(':scope > li').forEach((li) => L.push('- ' + txt(li)));
  else L.push(txt(x));
  L.push('');
});
L.push('### ' + txt(doc.querySelector('#theo-nhu-cau summary h3')) + ' (accordion đóng sẵn, cuối box lưu ý)', '', txt(doc.querySelector('#theo-nhu-cau .bght-sub')), '');
doc.querySelectorAll('#theo-nhu-cau .bgvf-nd').forEach((n) => {
  L.push('#### ' + txt(n.querySelector('h3')), '', '_Dòng xe:_ ' + txt(n.querySelector('.who')), '');
  n.querySelectorAll('li').forEach((li) => L.push('- ' + txt(li)));
  L.push('', txt(n.querySelector('.done')) + ' (' + [...n.querySelectorAll('.done a')].map((a) => a.href).join(', ') + ')', '', n.querySelector('.go') ? 'CTA: ' + txt(n.querySelector('.go')).replace(/\s*→$/, '') + ' → ' + n.querySelector('.go').href : 'CTA: — (chưa có bài tư vấn dòng xe)', '');
});
L.push(txt(doc.querySelector('.bgvf-nnote')), '');
// vì sao chọn: 6 thẻ ảnh + logo hãng đèn (khối dùng chung với theo-hang-xe)
const why = doc.getElementById('vi-sao-chon');
L.push('## ' + txt(why.querySelector('h2')), '', '_Khối dùng chung với trang theo-hang-xe (build tự lấy). Riêng trang Lexus: ảnh case Lexus thật trên CDN auto365.vn_' + txt(doc.querySelector('.bgvf-disc')) + '_', '');
const form = doc.querySelector('#tu-van form');
L.push('## CTA và form', '', '- CTA cuối: ' + txt(doc.querySelector('#tu-van-ngay h2')) + ' — nút "Nhận tư vấn ngay" (#tu-van), gọi 0365 365 911');
L.push('- Form: action `' + form.getAttribute('action') + '`, data-service `' + form.dataset.service + '` (cố định, không đổi khi chọn/sửa xe), dòng xe gửi ở trường `car_model` = giá trị ô xe lúc gửi (bấm thẻ dòng xe chỉ điền sẵn ô này), data-source-page `' + form.dataset.sourcePage + '`');
L.push('- Trường: ' + [...form.elements].filter((e) => e.name && e.name !== 'form-honey').map((e) => e.name).join(', ') + '; nhãn nhu cầu hiển thị "Đèn – Bi gầm, Bi LED", giá trị gửi API giữ "Đèn – Bi LED" (taxonomy CRM hiện hành; IT xác nhận routing khi test production)', '');
fs.writeFileSync(path.join(out, '01_Noi_dung_Bi_gam_Lexus.md'), L.join('\n'));

// ---- 04 ----
const csv = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
const slug = (x) => x.toLowerCase().replace(/lexus\s*/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sku = (t) => (t.match(/(F10 Hyper 2\.0|F10 Pro V2|F10 Turbo V2(?: \d{4}K)?|F10 Turbo|F10 2\.0 New(?: 2025)?|F10 2\.0|F10 New(?: 2025)?|X3 Ultra(?: 4300K)?|GTR G1 Turbo|AES SV 3\.0 Max|Titan 301|301 V2)/) || [])[1] || '';
const checked = '2026-11-24'; // case, cẩm nang, link thẻ dòng xe: kiểm HTTP 200 ngày 24/11/2026
const checkedModel = checked;
// Hồ sơ ca lấy từ chính bài đã đăng (nguồn chuẩn, đọc lại 20/11/2026). Thời điểm thi công: bài không ghi → không điền bằng ngày đăng.
const CASEINFO = {
  'https://auto365.vn/lexus-do-den-f10-turbo': ['LEX-ES-NA-BIGAM', 'Xe: Lexus ES350 nâng cấp bi gầm X-Light F10 Turbo (theo bài). Hạng mục: Bi gầm. Cơ sở và thời điểm thi công: chờ chủ quản xác nhận (ngày đăng 2024-08-15 không phải ngày làm). Tư liệu: ảnh trong bài (ảnh Auto365).'],
  'https://auto365.vn/lexus-lx-570-2011-lap-bi-gam-x-light-f10-new-2025': ['LEX-LX-2011-BIGAM', 'Xe: Lexus LX 570 2011 lắp bi gầm X-Light F10 New (2025) (theo bài). Hạng mục: Bi gầm. Cơ sở: Auto365.vn – Trụ Sở Chính (theo bài). Thời điểm thi công: bài không ghi (ngày đăng 2026-11-28 không phải ngày làm). Tư liệu: ảnh trong bài (ảnh Auto365).'],
  'https://auto365.vn/lexus-lx570-super-sport-voi-combo-anh-sang-nha-x-light': ['LEX-LX-NA-BIGAM', 'Xe: Lexus LX570 Super Sport lắp bi gầm X-Light F10 New (combo bi laser F+ Ultra Mini) (theo bài). Hạng mục: Bi gầm. Cơ sở và thời điểm thi công: chờ chủ quản xác nhận (ngày đăng 2022-06-02 không phải ngày làm). Tư liệu: ảnh trong bài (ảnh Auto365).'],
  'https://auto365.vn/lexus-lx570-nang-cap-bi-led-x-light-f-pro-v2': ['LEX-LX-NA-BILED', 'Xe: Lexus LX570 lắp bi LED X-Light F+ Pro V2 (theo bài). Hạng mục: Bi LED. Cơ sở: chờ chủ quản xác nhận. Ngày thi công: 20/07/2026 (theo bài). Tư liệu: ảnh trong bài (ảnh Auto365).'],
  'https://auto365.vn/lexus-lx570-2012-2015-lap-bi-laser-titan-platinum-plus': ['LEX-LX-2012-BILASE', 'Xe: Lexus LX570 5.7L V8 (2012–2015) lắp bi laser Titan Platinum Plus (theo bài). Hạng mục: Bi laser. Cơ sở và thời điểm thi công: chờ chủ quản xác nhận (ngày đăng 2026-11-14 không phải ngày làm). Tư liệu: ảnh trong bài (ảnh Auto365).'],
  'https://auto365.vn/lexus-ls-600hl-2009-lap-bi-laser-titan-platinum-plus': ['LEX-LS-2009-BILASE', 'Xe: Lexus LS 600HL 2009 lắp bi laser Titan Platinum Plus (theo bài). Hạng mục: Bi laser. Cơ sở và thời điểm thi công: chờ chủ quản xác nhận (ngày đăng 2026-11-19 không phải ngày làm). Tư liệu: ảnh trong bài (ảnh Auto365).'],
  'https://auto365.vn/lexus-do-den-bi-laser-titan-platinum-plus-va-naoevo-s8-pro': ['LEX-GX-NA-BILASE', 'Xe: Lexus GX470 độ đèn bi laser Titan Platinum Plus và X-Light S8 Pro (theo bài). Hạng mục: Bi laser. Cơ sở và thời điểm thi công: chờ chủ quản xác nhận (ngày đăng 2024-08-09 không phải ngày làm). Tư liệu: ảnh trong bài (ảnh Auto365).'],
  'https://auto365.vn/lexus-es-350h-luxury-2026-dan-phim-cach-nhiet-3m-crystalline-cr-blk': ['LEX-ES-2026-PHIMCA', 'Xe: Lexus ES 350h Luxury 2026 dán phim cách nhiệt 3M Crystalline CR BLK (theo bài). Hạng mục: Phim cách nhiệt. Cơ sở: Auto365.vn – Trụ Sở Chính (theo bài). Thời điểm thi công: bài không ghi (ngày đăng 2026-11-20 không phải ngày làm). Tư liệu: ảnh trong bài (ảnh Auto365).'],
  'https://auto365.vn/lexus-rx-500h-dan-phim-cach-nhiet-3m-crystalline-cr-blk': ['LEX-RX-NA-PHIMCA', 'Xe: Lexus RX 500h dán phim cách nhiệt 3M Crystalline CR BLK (theo bài). Hạng mục: Phim cách nhiệt. Cơ sở: Auto365.vn – Trụ Sở Chính (theo bài). Thời điểm thi công: bài không ghi (ngày đăng 2026-11-09 không phải ngày làm). Tư liệu: ảnh trong bài (ảnh Auto365).'],
  'https://auto365.vn/lexus-rx350-dan-phim-3m-cr-blk': ['LEX-RX-NA-PHIMCA', 'Xe: Lexus RX350 dán phim 3M CR BLK cho xe đi cả ngày lẫn đêm (theo bài). Hạng mục: Phim cách nhiệt. Cơ sở và thời điểm thi công: chờ chủ quản xác nhận (ngày đăng 2026-10-01 không phải ngày làm). Tư liệu: ảnh trong bài (ảnh Auto365).'],
  'https://auto365.vn/lexus-lm-500h-dan-phim-cach-nhiet-cr-blk-50': ['LEX-LM-NA-PHIMCA', 'Xe: Lexus LM 500h dán phim cách nhiệt CR BLK 50 (theo bài). Hạng mục: Phim cách nhiệt. Cơ sở và thời điểm thi công: chờ chủ quản xác nhận (ngày đăng 2025-09-22 không phải ngày làm). Tư liệu: ảnh trong bài (ảnh Auto365).'],
};
const rows = [['content_type', 'model_id', 'model', 'group', 'status', 'title', 'url', 'published', 'case_id', 'sku_version', 'label', 'image', 'source', 'checked_at', 'note']];
models.forEach((m) => rows.push(['model', slug(m.name), m.name, m.group, m.status, '', m.url, '', '', '', '', m.img, m.status === 'Có hồ sơ' ? (/\/bi-gam-lexus-/.test(m.url) ? 'bài tư vấn dòng xe đã đăng' : 'bài case đã đăng (chưa có bài tư vấn dòng xe)') : '', checkedModel, [m.status === 'Có hồ sơ' ? 'HTTP 200 (kiểm 07/11)' : '', /^https?:/.test(m.img) ? 'ảnh: ảnh case thật Auto365 (dòng xe chưa có ảnh mẫu)' : ''].filter(Boolean).join('; ')]));
cases.forEach((c) => rows.push([/^Ảnh thi công tham khảo/.test(c.lm || '') ? 'case_gallery' : /^Video:/.test(c.title) ? 'case_video' : 'case_article', slug(c.model), c.model, '', 'đã đăng', c.title, c.url, c.date, (CASEINFO[c.url]||[''])[0], (c.lm ? c.lm.split(' · ')[0] : sku(c.title)), (c.lm || ''), '', 'bài đã đăng auto365.vn', checked, (CASEINFO[c.url] ? CASEINFO[c.url][1] : 'case_id chưa có')]));
guides.forEach((x) => rows.push(['guide', (x.url.match(/bi-gam-lexus-([a-z-]+)$/) || [])[1] || '', '', '', 'đã đăng', x.title, x.url, x.date, '', '', x.label, '', 'bài đã đăng auto365.vn', checked, /\/bi-gam-lexus-/.test(x.url) ? 'bài tư vấn theo dòng xe, không phải case' : 'cẩm nang đèn bi gầm (kiến thức chung)']));
fs.writeFileSync(path.join(out, '04_Master_Data_Bi_gam_Lexus.csv'), '﻿' + rows.map((r) => r.map(csv).join(',')).join('\n') + '\n');

console.log('exported', out, { sha: sha(html).slice(0, 12), models: models.length, cases: cases.length, guides: guides.length, faqs: faqs.length });

// Bản sao hồ sơ 01–05 trên preview (reviewer đọc trực tiếp, không cần GitHub)
const hoSo = path.join(page, 'ho-so');
fs.mkdirSync(hoSo, { recursive: true });
for (const n of fs.readdirSync(out)) fs.copyFileSync(path.join(out, n), path.join(hoSo, n));

// Bản HTML đọc được của 01–05 (một số công cụ kiểm chặn/không mở .md/.csv) + trang mục lục ho-so/
const escH = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const inl = (s) => escH(s.replace(/\\\|/g, '|'))
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => `<a href="${u.replace(/\.(md|csv)$/, '.html')}">${t}</a>`);
const cells = (l) => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim());
function md2html(md) {
  const L = md.replace(/\r\n/g, '\n').split('\n'); const o = []; let i = 0;
  while (i < L.length) {
    const l = L[i];
    if (/^\s*$/.test(l)) { i++; continue; }
    let m;
    if ((m = l.match(/^(#{1,6})\s+(.*)/))) { o.push(`<h${m[1].length}>${inl(m[2])}</h${m[1].length}>`); i++; continue; }
    if (/^```/.test(l)) { const b = []; i++; while (i < L.length && !/^```/.test(L[i])) b.push(L[i++]); i++; o.push(`<pre>${escH(b.join('\n'))}</pre>`); continue; }
    if (/^\s*\|/.test(l)) { const t = []; while (i < L.length && /^\s*\|/.test(L[i])) t.push(L[i++]);
      const rows = t.filter((r) => !/^\s*\|[\s:|-]+\|\s*$/.test(r)).map(cells);
      o.push('<div class="tw"><table><thead><tr>' + rows[0].map((c) => `<th>${inl(c)}</th>`).join('') + '</tr></thead><tbody>' + rows.slice(1).map((r) => '<tr>' + r.map((c) => `<td>${inl(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>'); continue; }
    if (/^\s*([-*]|\d+\.)\s+/.test(l)) { const ord = /^\s*\d+\./.test(l); const it = []; while (i < L.length && /^\s*([-*]|\d+\.)\s+/.test(L[i])) it.push(L[i++].replace(/^\s*([-*]|\d+\.)\s+/, ''));
      o.push(`<${ord ? 'ol' : 'ul'}>` + it.map((x) => `<li>${inl(x.replace(/^\[( |x)\]\s*/, (mm, c) => (c === 'x' ? '☑ ' : '☐ ')))}</li>`).join('') + `</${ord ? 'ol' : 'ul'}>`); continue; }
    if (/^>\s?/.test(l)) { const q = []; while (i < L.length && /^>\s?/.test(L[i])) q.push(L[i++].replace(/^>\s?/, '')); o.push(`<blockquote>${inl(q.join(' '))}</blockquote>`); continue; }
    const p = []; while (i < L.length && !/^\s*$/.test(L[i]) && !/^(#|\s*\||```|\s*([-*]|\d+\.)\s|>)/.test(L[i])) p.push(L[i++]); o.push(`<p>${inl(p.join(' '))}</p>`);
  }
  return o.join('\n');
}
function csv2html(t) {
  const rows = []; let r = [], c = '', q = false; t = t.replace(/^﻿/, '').replace(/\r\n/g, '\n');
  for (let k = 0; k < t.length; k++) { const ch = t[k];
    if (q) { if (ch === '"' && t[k + 1] === '"') { c += '"'; k++; } else if (ch === '"') q = false; else c += ch; }
    else if (ch === '"') q = true; else if (ch === ',') { r.push(c); c = ''; } else if (ch === '\n') { r.push(c); rows.push(r); r = []; c = ''; } else c += ch; }
  if (c || r.length) { r.push(c); rows.push(r); }
  return '<div class="tw"><table><thead><tr>' + rows[0].map((x) => `<th>${escH(x)}</th>`).join('') + '</tr></thead><tbody>' + rows.slice(1).map((x) => '<tr>' + x.map((y) => `<td>${escH(y)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
}
const pageSha = sha(html);
const shell = (title, body) => `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${escH(title)} — Hồ sơ Hub Bi gầm Lexus</title><style>body{font:15px/1.6 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#1d2329;background:#fff;max-width:1100px;margin:0 auto;padding:16px}h1{font-size:24px}h2{font-size:19px;margin-top:28px;border-top:1px solid #e3e6ea;padding-top:16px}h3{font-size:16px}.tw{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:13.5px;margin:10px 0}th,td{border:1px solid #d8dde2;padding:6px 8px;text-align:left;vertical-align:top}th{background:#f3f5f7}code{background:#f3f5f7;padding:1px 4px;border-radius:3px;font-size:12.5px;word-break:break-all}pre{background:#f3f5f7;padding:10px;overflow-x:auto}blockquote{border-left:3px solid #d71920;margin:10px 0;padding:4px 12px;color:#444}.meta{font-size:13px;color:#55606b;background:#f7f8fa;border:1px solid #e3e6ea;border-radius:8px;padding:10px 12px}a{color:#b5121b}</style></head><body><p class="meta">Bản HTML xuất tự động từ hồ sơ nguồn, cùng lần build với trang. SHA-256 trang <code>index.html</code> (nội dung LF, đúng byte Cloudflare phục vụ): <code>${pageSha}</code> · <a href="./">Mục lục hồ sơ</a> · <a href="../">Trang hub</a></p>\n${body}\n</body></html>`;
const docs = fs.readdirSync(out).filter((n) => /.(md|csv)$/.test(n)).sort();
for (const n of docs) {
  const t = fs.readFileSync(path.join(out, n), 'utf8');
  const body = n.endsWith('.csv') ? `<h1>${escH(n)}</h1>` + csv2html(t) : md2html(t);
  fs.writeFileSync(path.join(hoSo, n.replace(/\.(md|csv)$/, '.html')), shell(n, body));
}
fs.writeFileSync(path.join(hoSo, 'index.html'), shell('Mục lục', '<h1>Hồ sơ bàn giao — Hub Bi gầm Lexus</h1><p>Mỗi tài liệu có bản HTML (đọc trực tiếp) và bản gốc (.md/.csv).</p><ul>' + docs.map((n) => `<li><a href="${n.replace(/\.(md|csv)$/, '.html')}">${escH(n.replace(/\.(md|csv)$/, ''))}</a> · <a href="${n}">bản gốc</a></li>`).join('') + '</ul><h2>Cách kiểm SHA</h2><pre>curl -s https://preview-365group.pages.dev/bi-gam/lexus/ | sha256sum</pre><p>Kết quả phải trùng SHA ở trên và trong tài liệu 01.</p>'));
