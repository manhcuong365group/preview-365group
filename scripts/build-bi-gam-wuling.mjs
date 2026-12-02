// Build auto365/bi-gam/wuling/index.html (hub bi gầm Wuling) — cùng khung hub Wuling:
// shell (head CSS + header + footer) lấy từ trang VF6, nội dung từ wuling/content-src.html,
// khối chi nhánh + form tư vấn chuẩn lấy từ theo-hang-xe/content-src.html.
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

// ---- Bộ tìm chi nhánh trên preview ----
// Script newsroom-branch-finder của website gọi /chi-nhanh?json=1 và dựng link /chi-nhanh… tương đối:
// chạy đúng trên auto365.vn, nhưng trên preview (pages.dev) bị trỏ về origin preview và auto365.vn không mở CORS.
// Lúc build: lấy danh sách chi nhánh thật, nhúng vào trang; script nhỏ dưới đây CHỈ chạy khi không ở auto365.vn.
const BRANCH_API = 'https://auto365.vn/chi-nhanh?json=1';
let branchData = null;
try {
  const res = await fetch(BRANCH_API, { headers: { 'User-Agent': 'Mozilla/5.0 (preview build)' } });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  branchData = (await res.json()).map((b) => ({ ...b, url: b.url && b.url.startsWith('/') ? 'https://auto365.vn' + b.url : b.url }));
  if (!Array.isArray(branchData) || branchData.length < 50) throw new Error('branch list too short: ' + (branchData && branchData.length));
} catch (e) {
  console.warn('branch data not embedded:', e.message);
  branchData = null;
}
const branchPatch = `<script id="bgwulrolet-branch-preview">(function(){if(/(^|\\.)auto365\\.vn$/.test(location.hostname))return;var P="https://auto365.vn";var D=${branchData ? JSON.stringify(branchData).replace(/</g, '\\u003c') : 'null'};var f=window.fetch;window.fetch=function(u,o){var s=typeof u==="string"?u:(u&&u.url)||"";if(/^\\/chi-nhanh\\?json=1/.test(s)){if(D)return Promise.resolve(new Response(JSON.stringify(D),{status:200,headers:{"Content-Type":"application/json"}}));return f.call(this,P+s,o)}return f.apply(this,arguments)};var fix=function(a){var h=a.getAttribute("href");if(h&&/^\\/chi-nhanh/.test(h))a.setAttribute("href",P+h)};document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href^='/chi-nhanh']");if(a)fix(a)},true);new MutationObserver(function(m){m.forEach(function(r){r.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.matches&&n.matches("a[href^='/chi-nhanh']"))fix(n);n.querySelectorAll&&n.querySelectorAll("a[href^='/chi-nhanh']").forEach(fix)})})}).observe(document.documentElement,{childList:true,subtree:true})})();</script>`;
// ---- Danh sách tỉnh có điểm Auto365: link thật, có sẵn trong HTML (không cần thao tác tìm) ----
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let provinceBlock = '';
if (branchData) {
  const by = {};
  for (const b of branchData) { const r = b.region || 'Khác'; (by[r] = by[r] || {}); by[r][b.province] = (by[r][b.province] || 0) + 1; }
  const order = ['Miền Bắc', 'Miền Trung & Tây Nguyên', 'Miền Nam'];
  const nProv = Object.values(by).reduce((n, o) => n + Object.keys(o).length, 0);
  const href = (p) => 'https://auto365.vn/chi-nhanh?q=' + encodeURIComponent(p) + '#workspace';
  provinceBlock = `<div class="bgvf-prov"><a class="bgvf-prov-all" href="https://auto365.vn/chi-nhanh">Xem toàn bộ ${branchData.length} điểm tiếp nhận Auto365 →</a>
<details class="bgvf-prov-d"><summary>Danh sách ${nProv} tỉnh/thành có điểm Auto365</summary>
${order.filter((r) => by[r]).map((r) => `<div class="bgvf-prov-g"><b>${esc(r)}</b><ul>${Object.entries(by[r]).sort((a, b) => a[0].localeCompare(b[0], 'vi')).map(([p, n]) => `<li><a href="${href(p)}">${esc(p)}</a> <span>(${n})</span></li>`).join('')}</ul></div>`).join('\n')}
<p class="bgvf-prov-note">Số điểm theo danh bạ auto365.vn/chi-nhanh tại thời điểm cập nhật trang; nên gọi trước để xác nhận lịch tiếp nhận.</p></details></div>
<style>.bgvf-prov{margin-top:16px}.bgvf-prov-all{display:inline-block;padding:6px 0;color:var(--r)!important;font-weight:600}.bgvf-prov-d{margin-top:8px;border:1px solid var(--ln);border-radius:10px;padding:10px 16px;background:#fff}.bgvf-prov-d summary{cursor:pointer;font-weight:600;padding:4px 0}.bgvf-prov-g{margin-top:10px}.bgvf-prov-g b{font-size:14px}.bgvf-prov-g ul{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:6px 14px}.bgvf-prov-g li{font-size:14px}.bgvf-prov-g a{color:var(--ink)!important;text-decoration:underline;display:inline-block;padding:3px 0}.bgvf-prov-g span{color:var(--mu);font-size:12.5px}.bgvf-prov-note{font-size:12.5px;color:var(--mu);margin:10px 0 2px}</style>`;
}

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const dir = path.join(root, 'auto365/bi-gam/wuling');
const shell = fs.readFileSync(path.join(root, 'auto365/bi-gam/vinfast/vf6/index.html'), 'utf8');
const bght = fs.readFileSync(path.join(root, 'auto365/bi-gam/theo-hang-xe/content-src.html'), 'utf8');
let content = fs.readFileSync(path.join(dir, 'content-src.html'), 'utf8');

// ---- khối dùng chung từ theo-hang-xe ----
const cut = (start, endRe) => {
  const i = bght.indexOf(start);
  if (i < 0) throw new Error('block not found: ' + start);
  const m = endRe.exec(bght.slice(i));
  if (!m) throw new Error('block end not found: ' + start);
  return bght.slice(i, i + m.index + m[0].length);
};
const branch = cut('<section class="bght-sec bght-branch"', /\n<\/div><\/section>/)
  .replace('<h2 class="bght-h2">Hệ thống chi nhánh &amp; tư vấn</h2>', '<h2 class="bght-h2">Tìm chi nhánh Auto365 gần bạn</h2>')
  .replace('kỹ thuật viên kiểm tra xe và tư vấn cấu hình.</p>', 'kỹ thuật viên kiểm tra xe và tư vấn cấu hình. Auto365.vn - Trụ Sở Chính thuộc hệ sinh thái 365Group, là điểm tư vấn, lắp đặt và hỗ trợ bảo hành các dòng đèn X-Light, GTR, AES, Titan, Henvvei, Red Lighting, Matrix Light và Fogway theo nhu cầu sử dụng thực tế của từng xe.</p>');
const lead = cut('<section class="bght-sec bght-leadsec"', /<\/section><\/div>\s*<\/div><\/section>/)
  .replace(/data-service="[^"]*"/g, 'data-service="Bi gầm Wuling"')
  .replace(/data-source-page="[^"]*"/g, 'data-source-page="Bi gầm Wuling"')
  .replace(/placeholder="VD: Toyota Vios 2021"/g, 'placeholder="VD: Wuling Bingo 2024"');
// khối "Vì sao chọn" 6 thẻ ảnh + logo hãng đèn (đã duyệt ở theo-hang-xe); ảnh trỏ về thư mục theo-hang-xe
// ảnh thẻ "Vì sao chọn": ảnh xe Wuling thật lắp bi gầm tại Auto365 (ảnh case)
const N0 = 'https://auto365.vn/uploads/images/news/';
const WHY_IMG = {
  'auto365vn-mat-tien-he-thong-nang-cap-xe-toan-quoc.webp': ["hinh/ly-do-he-thong.webp","Mặt tiền chi nhánh Auto365, hệ thống hơn 90 chi nhánh tại 33 tỉnh thành"],
  'auto365vn-tra-cuu-bao-hanh-dien-tu.webp': ["hinh/ly-do-bao-hanh.webp","Tra cứu bảo hành điện tử 365Group và phiếu bàn giao sản phẩm có mã bảo hành tại Auto365"],
  'auto365vn-xuong-lap-bi-gam-x-light-x3-ultra.webp': ["hinh/ly-do-ky-thuat-vien-lap-bi-gam.webp","Kỹ thuật viên Auto365 lắp bi gầm vào hốc đèn trên cản trước"],
  'auto365vn-can-chinh-den-tren-bang-test-xuong.webp': ["hinh/ly-do-can-chinh.webp","Căn đường cắt Cos trên bảng test tại xưởng Auto365"],
  'auto365vn-bao-gia-lap-dat-bi-gam.webp': ["hinh/ly-do-chinh-hang.webp","Chứng nhận Auto365 Thủ Đức là đại lý ủy quyền lắp đặt chính hãng đèn X-Light"],
  'auto365vn-tu-van-den-gam-theo-tung-xe.webp': ["hinh/ly-do-tu-van.webp","Kỹ thuật viên Auto365 tư vấn đèn gầm theo từng xe"],
};
let why = cut('<section class="bght-sec bght-why" id="vi-sao-chon">', /\n?<\/div><\/section>/)
  .replace(/src="hinh\/([^"]+)" alt="[^"]*"/g, (m, f) => { const v = WHY_IMG[f]; if (!v) throw new Error('why img: ' + f); return `src="${v[0]}" alt="${v[1]}"`; })
  .replace('Vì sao chọn Auto365 để nâng cấp bi gầm?', 'Vì sao chọn Auto365 để nâng cấp bi gầm Wuling?');
// khối gốc bên theo-hang-xe dư 1 </div> (đóng luôn wrapper của trang đó) → bỏ phần dư, không thì đóng sớm .bgvf
{
  let extra = (why.match(/<\/div>/g) || []).length - (why.match(/<div\b/g) || []).length;
  while (extra-- > 0) why = why.replace(/<\/div>(\s*<\/section>)$/, '$1');
  if ((why.match(/<\/div>/g) || []).length !== (why.match(/<div\b/g) || []).length) throw new Error('why block div unbalanced');
}
const whyRules =bght.match(/\.bw-(grid|card|photo)( img| h3| p| a)?\{[^}]*\}/g) || [];
const whyCss = '<style>' + whyRules.slice(0, 7).join('\n')
  + '\n' + (bght.match(/\.bght-lbrands\{[^\n]*/) || [''])[0]
  + '\n@media (max-width:767px){.bw-grid{grid-template-columns:none;grid-auto-flow:column;grid-template-rows:repeat(2,auto);grid-auto-columns:78%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.bw-card{scroll-snap-align:start}}</style>\n';
content = content.replace('<!-- @branch -->', () => branch.replace(/\n<\/div><\/section>$/, () => '\n' + provinceBlock + '\n</div></section>')).replace('<!-- @lead -->', () => lead).replace('<!-- @why -->', () => whyCss + why);

// trang chưa duyệt: không ghi tên người kiểm duyệt (reviewer V2.3 02/12)
if (content.includes('Trạng thái: CHỜ DUYỆT')) content = content.replace('; nội dung tư vấn do kỹ thuật viên Nguyễn Quang Đạo kiểm duyệt.', '.');
// ---- render sẵn phần JS (tab, thẻ dòng xe, case) vào HTML tĩnh cho bot SEO/AI ----
const dom = new JSDOM(content, { runScripts: 'dangerously', pretendToBeVisual: true });
const doc = dom.window.document;
let html = content;
for (const id of ['bgvf-tabs', 'bgvf-grid', 'bgvf-cf', 'bgvf-rail', 'bgvf-guides']) {
  const el = doc.getElementById(id);
  if (!el || (!el.innerHTML.trim() && !['bgvf-cf', 'bgvf-rail'].includes(id))) throw new Error('prerender empty: ' + id); // hãng chưa có ca: mục xe thực tế ẩn
  const re = new RegExp(`(<div[^>]*id="${id}"[^>]*>)(</div>)`);
  if (!re.test(html)) throw new Error('container not empty or missing: ' + id);
  html = html.replace(re, (_, a, b) => a + el.innerHTML + b);
}
// script chỉ gắn sự kiện, không render lại
html = html.replace("var nM=M.length;", 'if(!$(\'bgvf-grid\').children.length){var nM=M.length;')
  .replace("// lọc\n", "}\n// lọc\n");

// ---- schema từ chính HTML đã render ----
const canonical = 'https://auto365.vn/nang-cap-anh-sang-bi-gam/wuling';
const absUrl = (u) => new URL(u, canonical + '/').href
  .replace(/\/$/, '');
const models = [...doc.querySelectorAll('#bgvf-grid a.bgvf-m:not([data-car])')].map((a) => ({ name: 'Wuling ' + a.querySelector('b').firstChild.textContent.trim().replace(/^Bi gầm \S+ /, ''), url: absUrl(a.getAttribute('href')) }));
const cases = [...doc.querySelectorAll('#bgvf-rail a.bgvf-case')].map((a) => ({ name: a.querySelector('p').textContent.trim(), url: a.getAttribute('href') }));
const faqs = [...doc.querySelectorAll('.bf-list details')].map((d) => ({ q: d.querySelector('summary').textContent.trim(), a: d.querySelector('p').textContent.trim() }));
if (!faqs.length) throw new Error('schema source empty');
const itemList = (id, name, items) => ({ '@type': 'ItemList', '@id': canonical + '#' + id, name, numberOfItems: items.length,
  itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: x.url })) });
const dateModified = (content.match(/class="bgvf-dm" datetime="([0-9-]+)"/) || [])[1];
const lastReviewed = (content.match(/class="bgvf-rv" datetime="([0-9-]+)"/) || [])[1];
const reviewedBy = lastReviewed && { '@type': 'Person', name: 'Nguyễn Quang Đạo', jobTitle: 'Kiểm duyệt kỹ thuật đèn ô tô', url: 'https://auto365.vn/tac-gia/nguyen-quang-dao' };

const title = 'Bi gầm Wuling: độ đèn gầm theo dòng xe, giá và cách lắp | Auto365';
const desc = 'Độ bi gầm Wuling theo đời xe: chọn bi gầm 2.0/3.0 inch, 1 màu hay 3 màu thay đèn gầm (đèn sương mù) zin; gửi đời xe để kỹ thuật viên Auto365 kiểm tra hốc đèn và báo giá.';
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', '@id': canonical + '#collectionpage', url: canonical, name: 'Lắp bi gầm Wuling: chọn đèn theo từng dòng xe', description: desc, inLanguage: 'vi', dateModified, ...(lastReviewed ? { lastReviewed, reviewedBy } : {}),
      about: { '@type': 'Brand', name: 'Wuling' }, isPartOf: { '@id': 'https://auto365.vn/#website' }, publisher: { '@id': 'https://auto365.vn/#organization' }, breadcrumb: { '@id': canonical + '#breadcrumb' } },
    { '@type': 'BreadcrumbList', '@id': canonical + '#breadcrumb', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: 'https://auto365.vn/' },
      { '@type': 'ListItem', position: 2, name: 'Nâng cấp ánh sáng', item: 'https://auto365.vn/nang-cap-anh-sang' },
      { '@type': 'ListItem', position: 3, name: 'Bi gầm', item: 'https://auto365.vn/nang-cap-anh-sang-bi-gam' },
      { '@type': 'ListItem', position: 4, name: 'Wuling', item: canonical } ] },
    { '@type': 'Organization', '@id': 'https://auto365.vn/#organization', name: 'Auto365', url: 'https://auto365.vn/' },
    ...(models.length ? [itemList('dong-xe', 'Dòng xe Wuling có bài tư vấn hoặc hồ sơ bi gầm', models)] : []),
    ...(cases.length ? [itemList('xe-thuc-te', 'Xe Wuling đã làm tại Auto365 (bi gầm và hạng mục khác)', cases)] : []),
    { '@type': 'FAQPage', '@id': canonical + '#faq', mainEntity: faqs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) },
  ],
};

const head = shell.slice(0, shell.indexOf('</head>'));
const links = head.match(/<link[^>]+(rel="(stylesheet|preconnect|dns-prefetch|preload|icon|shortcut icon|apple-touch-icon)")[^>]*>/g) || [];
const styles = (head.match(/<style[^>]*>[\s\S]*?<\/style>/g) || []).filter((x) => !x.includes('vf3lp'));
const bodyStart = shell.search(/^\s*<body>/m);
const mainOpen = shell.indexOf('<main id="main-content">') + '<main id="main-content">'.length;
const mainClose = shell.lastIndexOf('</main>');
if (bodyStart < 0 || mainOpen < 30 || mainClose < 0) throw new Error('VF6 shell markers not found');

const out = `<!DOCTYPE html>
<html lang="vi">
<head>
<!-- BUILT by scripts/build-bi-gam-wuling.mjs — edit content-src.html -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="noindex, nofollow, noarchive">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="https://preview-365group.pages.dev/bi-gam/wuling/hinh/hero-wuling-bi-gam.webp">
${links.join('\n')}
${styles.join('\n')}
<script type="application/ld+json">${JSON.stringify(schema)}</script>
${branchPatch}
</head>
${shell.slice(bodyStart, mainOpen)}
${html}
${shell.slice(mainClose)
  .replace(/<aside class="vf3lp-internal-check"[\s\S]*?<\/aside>\s*/, '')
  .replace(/<script id="vf3lp-internal-check-js">[\s\S]*?<\/script>\s*/, '')
  .replace(/<(style|script)\b[^>]*>(?:(?!<\/\1>)[\s\S])*vf3lp[\s\S]*?<\/\1>\s*/g, '')}`;

// nhãn nhu cầu trong form (nội dung + nút nổi): hiển thị có bi gầm, giữ nguyên giá trị gửi API
const outFixed = out.split('<option selected>Đèn – Bi LED</option>').join('<option value="Đèn – Bi LED" selected>Đèn – Bi gầm, Bi LED</option>');
if (outFixed === out) throw new Error('priority option not found');
// Shell gốc nạp main.js/jquery.toc/content.js nhưng thiếu jQuery → nạp jQuery (defer, cùng bản production) ngay trước main.js
const MAINJS = '<script defer type="text/javascript" src="https://v2.auto365.vn/assets/frontend/js/main.js';
if (!outFixed.includes(MAINJS)) throw new Error('main.js script not found');
const outJq = outFixed.includes('jquery-3.6.0.min.js') ? outFixed : outFixed.replace(MAINJS, '<script defer src="https://v2.auto365.vn/assets/frontend/vendor/jquery/jquery-3.6.0.min.js"></script>\n' + MAINJS);
const CAPS=[["hinh/ly-do-bao-hanh.webp","Tra cứu bảo hành điện tử 365Group và phiếu bàn giao sản phẩm có mã bảo hành tại Auto365"],["hinh/ly-do-chinh-hang.webp","Chứng nhận Auto365 Thủ Đức là đại lý ủy quyền lắp đặt chính hãng đèn X-Light"],["ly-do-ky-thuat-vien-lap-bi-gam.webp","Ảnh thực tế: kỹ thuật viên lắp bi gầm vào hốc đèn cản trước"]];
const addCaps = s => s.replace(/(<figure class="bw-photo"><img src="([^"]+)"[^>]*>)<\/figure>/g, (m, a, src) => { const c = CAPS.find(([k]) => src.includes(k)); return c ? a + '<figcaption class="bw-cap">' + c[1] + '</figcaption></figure>' : m; }).replace('</head>', '<style>.bw-cap{font-size:12px;color:#6b7280;padding:6px 2px 0;line-height:1.4}</style></head>');
fs.writeFileSync(path.join(dir, 'index.html'), addCaps(outJq).split('https://auto365.vn/build/js/assets/frontend/js/newsroom-branch-finder.min.js').join('/bi-gam/_bf/newsroom-branch-finder.fix.js').replace(/newsroom-branch-finder\.fix\.js\?v=[^"]*/g,'newsroom-branch-finder.fix.js?v=20261111').replace(/, Thành phố Quảng Ninh"/g, ', tỉnh Quảng Ninh"'));
console.log('built', path.join(dir, 'index.html'), out.length, { models: models.length, cases: cases.length, faqs: faqs.length });

// ---- Vá phần header/footer lấy từ production cho preview (12/11/2026) ----
// 4 file JS v2.auto365.vn trả 404; font remixicon-subset bị chặn CORS khi mở từ pages.dev; logo rộng hơn khung → chồng ô tìm kiếm.
{
  const p = path.join(dir, 'index.html');
  let h = fs.readFileSync(p, 'utf8');
  h = h.replace(/<script[^>]*src="https:\/\/v2\.auto365\.vn\/assets\/frontend\/(js\/breadcrumb-mobile|module\/marketing|js\/dist\/js_content|js\/social\/social)\.js[^"]*"[^>]*><\/script>\s*/g, '')
    .replace(/<link rel="preload" as="font"[^>]*remixicon-subset\.woff2"[^>]*>\s*/g, '')
    .replace(/<link rel="stylesheet" href="https:\/\/v2\.auto365\.vn\/assets\/frontend\/css\/remixicon-subset\.css[^"]*">/g, '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/remixicon/4.2.0/remixicon.min.css">');
  if (!h.includes('id="shellfix-font"')) h = h.replace('</body>', '<style id="shellfix-font">@font-face{font-family:"remixicon";src:url("https://cdnjs.cloudflare.com/ajax/libs/remixicon/4.2.0/remixicon.woff2") format("woff2");font-display:swap}</style>\n</body>');
  if (!h.includes('id="shellfix-logo"')) h = h.replace('</head>', '<style id="shellfix-logo">.header-top-row .logo a{max-width:100%}.header-top-row .logo img{max-width:100%!important;height:auto!important}</style>\n</head>');
  fs.writeFileSync(p, h);
}

// ---- Hợp lệ HTML (reviewer V2.3 19/11/2026): dời <style> trong body lên head; ô tìm chi nhánh role=combobox dùng input text ----
{
  const p = path.join(dir, 'index.html');
  let h = fs.readFileSync(p, 'utf8');
  const hi = h.indexOf('</head>');
  let head = h.slice(0, hi), body = h.slice(hi);
  const moved = [];
  body = body.replace(/<script\b[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>\s*/g, (m) => (m.startsWith('<style') ? (moved.push(m.trim()), '') : m));
  h = head + moved.join('\n') + '\n' + body;
  const before = h;
  h = h.replace(/(<input class="nr-lead-input" )type="search"( name="q"[^>]*role="combobox")/g, '$1type="text"$2');
  if (h === before) throw new Error('branch combobox input not found');
  if (!/data-js="branch-finder-results" role="listbox"/.test(h)) throw new Error('branch listbox not found');
  h = h.replace('data-js="branch-finder-results" role="listbox"', 'id="bgwul-bf-pop" data-js="branch-finder-results" role="listbox"')
    .replace(/(<input class="nr-lead-input" type="text" name="q"[^>]*role="combobox")/, '$1 aria-controls="bgwul-bf-pop"');
  fs.writeFileSync(p, h);
  console.log('hoisted styles', moved.length);
}

// ---- Combobox active-descendant (reviewer V2.3 R2 19/11/2026) — chỉ trang Wuling, không sửa _bf dùng chung ----
{ const p=path.join(dir,'index.html'); let h=fs.readFileSync(p,'utf8');
  const tag='<script src="/bi-gam/_bf/newsroom-branch-finder.fix.js';
  if(!h.includes(tag)) throw new Error('branch finder script tag not found');
  if(h.includes('data-bgwul-ad')) throw new Error('active-descendant already injected');
  const js=`<script data-bgwul-ad>(function(){var pop=document.getElementById('bgwul-bf-pop');if(!pop)return;var inp=document.querySelector('input[aria-controls="bgwul-bf-pop"]');if(!inp)return;var busy=false;function sync(){if(busy)return;busy=true;var opts=pop.hidden?[]:pop.querySelectorAll('[role="option"]'),act=null;for(var i=0;i<opts.length;i++){var o=opts[i];if(!o.id)o.id='bgwul-bf-opt-'+i;var on=o.classList.contains('is-active');o.setAttribute('aria-selected',on?'true':'false');if(on)act=o;}if(act)inp.setAttribute('aria-activedescendant',act.id);else inp.removeAttribute('aria-activedescendant');busy=false;}new MutationObserver(sync).observe(pop,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});inp.addEventListener('blur',function(){setTimeout(sync,0);});})();</script>\n      `;
  h=h.replace(tag, js+tag); fs.writeFileSync(p,h); console.log('injected active-descendant'); }

// ---- Câu "Tư vấn đúng theo từng xe" (reviewer 20/11/2026) — không áp 12V/24V chung cho Wuling ----
{ const p=path.join(dir,'index.html'); let h=fs.readFileSync(p,'utf8');
  const a='Kiểm tra hốc đèn và hệ điện 12V/24V trước khi đề xuất mẫu';
  if(!h.includes(a)) throw new Error('12V/24V sentence not found');
  h=h.split(a).join('Kỹ thuật viên kiểm tra hốc đèn, nguồn cấp, hệ thống điều khiển và dây/giắc theo đúng đời, phiên bản xe trước khi đề xuất cấu hình bi gầm');
  fs.writeFileSync(p,h); console.log('replaced 12V/24V sentence'); }
