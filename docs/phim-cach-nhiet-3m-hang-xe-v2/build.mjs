// Dựng trang "Phim cách nhiệt 3M cho xe <Hãng>" theo khung V2.
// node docs/phim-cach-nhiet-3m-hang-xe-v2/build.mjs vinfast              → bản preview (noindex + khối Duyệt nội bộ)
// node docs/phim-cach-nhiet-3m-hang-xe-v2/build.mjs vinfast --cms <DIR>  → bản CMS (bỏ noindex, bỏ khối duyệt, chép ảnh)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as S from './shared.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const brandKey = process.argv[2] || 'vinfast';
const cmsIdx = process.argv.indexOf('--cms');
const cms = cmsIdx > 0 ? path.resolve(process.argv[cmsIdx + 1]) : '';
const B = (await import(`./brands/${brandKey}.mjs`)).default;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = `${S.SITE}/${B.slug}`;
const img = (p) => `${url}/${p}`;
const fmtDate = (d) => d.split('-').reverse().join('/');

// FAQ: câu trả lời có thể chứa link dạng [chữ](url)
const faqHtml = (t) => esc(t).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
const faqText = (t) => t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${S.SITE}/#organization`, name: '365 Group', url: `${S.SITE}/`, logo: S.LOGO, telephone: S.HOTLINE.label },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: B.title, description: B.meta, inLanguage: 'vi', breadcrumb: { '@id': `${url}#breadcrumb` }, publisher: { '@id': `${S.SITE}/#organization` }, author: { '@id': `${S.SITE}/#organization` }, dateModified: B.dateModified, about: [{ '@type': 'Thing', name: 'Phim cách nhiệt ô tô 3M' }, { '@type': 'Brand', name: B.brand }], primaryImageOfPage: { '@type': 'ImageObject', url: img(B.hero.src), width: B.hero.w, height: B.hero.h }, citation: S.DOCS },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${S.SITE}/` }, { '@type': 'ListItem', position: 2, name: 'Phim cách nhiệt', item: `${S.SITE}/phim-cach-nhiet-3m` }, { '@type': 'ListItem', position: 3, name: B.brand, item: url }] },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: B.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: faqText(a) } })) },
  ],
};

const carBtn = ([group, model, g, label, file, w, h, variants, note]) =>
  `<button type="button" class="car" data-group="${group}" data-model="${esc(model)}" data-g="${g}" data-note="${esc(note)}" data-variants="${esc(variants)}" aria-pressed="false"><img src="hinh/${file}" width="${w}" height="${h}" alt="${esc(B.brand + ' ' + model)}" loading="lazy" decoding="async"><span class="carinfo"><strong>${esc(model)}</strong></span></button>`;


const pic = (im) => im ? `<img src="${im.src}" width="640" height="480" alt="${esc(im.alt)}" loading="lazy" decoding="async">` : '';
const picks = B.picks.map(([code, pos, why, im]) => {
  const [vlt, tser] = S.CODE[code];
  return `<div class="cd mp">${pic(im)}<div><h3>${code}</h3><b>${esc(pos)} · VLT ${vlt}% · TSER ${tser}%</b><p>${esc(why)}</p><a href="${S.SPEC_URL}">Xem thông số</a></div></div>`;
}).join('');

const cases = B.cases.map(([href, src, alt, h, p]) =>
  `<a class="cd" href="${href}"><img src="${src}" width="640" height="427" alt="${esc(alt)}" loading="lazy" decoding="async"><div><h3>${esc(h)}</h3><p>${esc(p)}</p><span>Xem chi tiết</span></div></a>`).join('');

const glass = B.glass.map(([h, b, p, im]) => `<div class="cd">${pic(im)}<div><h3>${esc(h)}</h3><b>${esc(b)}</b><p>${esc(p)}</p></div></div>`).join('');

const review = cms ? '' : `<section class="section review" aria-label="Duyệt nội bộ"><div class="head"><div><h2>Duyệt nội bộ</h2><p>Khối này chỉ có trên bản preview, không đưa lên CMS.</p></div><span class="st">${esc(B.status || 'CHƯA DUYỆT')}</span></div><ul>${B.review.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`;


const css = fs.readFileSync(path.join(here, 'page.css'), 'utf8').trim();
let js = fs.readFileSync(path.join(here, 'page.js'), 'utf8').trim();
if (cms) {
  // Bản CMS chỉ chạy trên 3m.365group.com.vn: popup luôn gửi thật, bỏ nhánh và chữ "bản xem thử" của preview.
  const n0 = js.length;
  js = js.replace(/^\/\/ Chỉ gửi thật khi trang nằm trên 3m\.365group\.com\.vn;.*\n/m, '')
    .replace("const LIVE=location.hostname==='3m.365group.com.vn'||window.__leadTest;", 'const LIVE=true;')
    .replace(/^if\(!LIVE\)\{ok\('Đây là bản xem thử[^\n]*\n/m, '');
  if (/xem thử|__leadTest/.test(js) || js.length === n0) throw new Error('CMS: chưa bỏ được nhánh bản xem thử trong page.js');
}

let html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(B.title)}</title><meta name="description" content="${esc(B.meta)}">${cms ? '' : '<meta name="robots" content="noindex,nofollow">'}
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:locale" content="vi_VN"><meta property="og:title" content="${esc(B.title)}"><meta property="og:description" content="${esc(B.meta)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${img(B.hero.src)}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
${css}
</style></head>
<body><div class="top"><div class="wrap"><span>Nhà phân phối phim ô tô 3M tại Việt Nam · 365 Group</span><a href="tel:${S.HOTLINE.tel}">Hotline ${S.HOTLINE.label}</a></div></div>
<header class="nav"><div class="wrap"><a class="brand" href="${S.SITE}/" aria-label="3M 365 Group"><img src="${S.LOGO}" width="240" height="30" alt=""></a><nav class="navlinks"><a href="#xe">Chọn xe</a><a href="#case">Xe thực tế</a><a href="#gia">Bảng giá</a><a href="${S.WARRANTY_URL}">Bảo hành</a></nav><a class="btn red" href="#dai-ly">Tìm đại lý ↗</a></div></header>
<main><section class="hero"><picture><source media="(max-width:800px)" srcset="${B.hero.mobile.src}" width="${B.hero.mobile.w}" height="${B.hero.mobile.h}"><img class="hero-image" src="${B.hero.src}" width="${B.hero.w}" height="${B.hero.h}" alt="${esc(B.hero.alt)}" fetchpriority="high" decoding="async"></picture><div class="hero-copy wrap"><div class="eyebrow">3M Auto Film · 365 Group</div><h1>${esc(B.h1)}</h1><p>${esc(B.lead)}</p><div class="actions"><a class="btn red" href="#xe">Chọn dòng xe ↓</a><a class="btn light" href="#dai-ly">Tìm đại lý</a></div></div></section>
<div class="wrap"><div class="crumb"><div><a href="${S.SITE}/">Trang chủ</a> / <a href="${S.SITE}/phim-cach-nhiet-3m">Phim cách nhiệt</a> / ${B.brand}</div><div>Biên soạn: 365 Group · Cập nhật <time datetime="${B.dateModified}">${fmtDate(B.dateModified)}</time></div></div>
<section id="xe" class="section"><div class="head"><div><h2>Chọn dòng xe ${B.brand}</h2></div><label class="searchbox"><span aria-hidden="true">⌕</span><input id="model-search" type="search" placeholder="Tìm dòng xe..." aria-label="Tìm dòng xe"></label></div>
<div class="cartabs" role="group" aria-label="Nhóm xe">${[['all', 'Tất cả'], ...B.tabs].map(([k, l], i) => `<button data-tab="${k}" aria-pressed="${i === 0}">${esc(l)}</button>`).join('')}</div><div class="cargrid" id="car-grid">${B.cars.map(carBtn).join('')}</div><div class="carfooter"><span id="car-count" aria-live="polite"></span></div>
<div class="kg" id="gia" aria-live="polite"><div class="kg-car"><div class="kg-ph"><img id="kg-img" src="" width="800" height="450" alt="" decoding="async"></div><div class="kg-vi"><span class="for"></span><span class="gr"></span></div></div>
<div class="kg-c"><div class="kg-tabs" role="group" aria-label="Điều cần ưu tiên"></div><div class="kg-pkg"><div><small>Gói phim 3M</small><strong id="result-title"></strong></div><span class="kg-price"></span></div>
<div class="kg-specs"></div><div class="kg-bot"><p class="gn"></p><a class="btn red kg-cta" href="${S.SITE}/#lead-form">Nhận tư vấn</a></div></div></div>
</section>
<section id="case" class="section"><div class="head"><div><h2>Xe ${B.brand} đã dán phim 3M</h2></div><a class="lk" href="${B.casesMore.href}">${esc(B.casesMore.label)}</a></div><div class="cards">${cases}</div></section>
<section id="ma-phim" class="section"><div class="head"><div><h2>${esc(B.picksTitle)}</h2></div></div><div class="cards sx">${picks}</div></section>
<section class="section" id="ky-thuat"><div class="head"><div><h2>${esc(B.glassTitle)}</h2></div></div><div class="cards sx">${glass}</div></section>
<section id="dai-ly" class="section"><div class="dealer"><div><h2>${esc(B.dealerTitle)}</h2><p><a href="tel:${S.HOTLINE.tel}" style="font-weight:700;color:white">Hotline ${S.HOTLINE.label}</a></p></div><div class="dealerform"><label for="province">Tỉnh, thành phố</label><select id="province"><option value="">Tất cả tỉnh, thành phố</option>${S.PROVINCES.map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select><a href="${S.DEALER_URL}" id="dealer-link" class="btn red">Mở danh sách đại lý →</a></div></div></section>
<section class="section faq"><div class="head"><div><h2>Câu hỏi thường gặp</h2></div></div>
${B.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${faqHtml(a)}</p></details>`).join('\n')}
</section>
${review}
</div></main><footer class="foot"><div class="wrap"><div><div class="brand"><img src="${S.LOGO_DARK}" width="240" height="30" alt="3M 365 Group" loading="lazy"></div><small>Nhà phân phối ủy quyền phim cách nhiệt ô tô 3M · Hotline ${S.HOTLINE.label}</small></div><a class="btn light" href="${S.SITE}/">Về website 3M.365 Group ↗</a></div></footer>
<div class="lp-bk" hidden></div><div class="lp" id="lp" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="lp-h" hidden><button type="button" class="lp-x" aria-label="Đóng">×</button><div class="lp-side"><img src="hinh/vf9-dan-kinh-lai.webp" width="640" height="480" alt="" loading="lazy" decoding="async"></div><div class="lp-main"><h2 id="lp-h">Nhận tư vấn <em>phim 3M<span class="lp-l"> cho xe ${B.brand}</span></em></h2><p class="lp-ctx"></p><form class="lp-form" novalidate><input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="lp-hp"><label>Họ tên<input name="full_name" autocomplete="name" maxlength="60" required></label><label>Số điện thoại<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" required></label><label>Dòng xe<input name="car_model" maxlength="80"></label><label>Khu vực<select name="province" required><option value="">Chọn tỉnh/TP</option>${S.LEAD_PROVINCES.map((p) => `<option>${p}</option>`).join('')}</select></label><p class="lp-err" role="alert" hidden></p><button type="submit" class="btn red lp-sub">Gửi yêu cầu tư vấn</button></form><div class="lp-done" role="status" hidden></div><a class="lp-hot" href="tel:${S.HOTLINE.tel}">Hotline ${S.HOTLINE.label}</a></div></div>
<div class="mobilebar"><a class="btn outline" href="tel:${S.HOTLINE.tel}">Gọi tư vấn</a><a class="btn red" href="#dai-ly">Tìm đại lý</a></div>
<script>
const BRAND=${JSON.stringify(B.brand)},DEALER=${JSON.stringify(S.DEALER_URL)};
const GN=${JSON.stringify(S.GROUP_NAMES)},DEF=${JSON.stringify(B.defaultCar)};
const N=${JSON.stringify(S.NEEDS)};
${js}
</script></body></html>
`;

const outDir = cms || path.join(root, 'auto365/3m.365group.com.vn', B.outDir);
fs.mkdirSync(outDir, { recursive: true });
// Bản CMS: ảnh gom một thư mục theo nếp web 3M (/assets/images/<slug>/), đường dẫn tuyệt đối để không phụ thuộc dấu "/" cuối URL.
const IMG = `/assets/images/${B.slug}/`;
if (cms) {
  html = html.replaceAll(`${url}/hinh/`, `${S.SITE}${IMG}`).replace(/(src|srcset)="hinh\//g, `$1="${IMG}`);
  if (/hinh\//.test(html)) throw new Error('CMS: còn đường dẫn ảnh tương đối hinh/');
}
fs.writeFileSync(path.join(outDir, 'index.html'), html);
if (cms) {
  const src = path.join(root, 'auto365/3m.365group.com.vn', B.outDir, 'hinh');
  const dst = path.join(outDir, IMG);
  const used = new Set([B.hero.src, B.hero.mobile.src, ...B.cars.map((c) => 'hinh/' + c[4]), ...B.cars.map((c) => 'hinh/' + c[4].replace(/\.webp$/, '-800.webp')), ...B.cases.map((c) => c[1]), ...B.picks.map((c) => c[3]?.src), ...B.glass.map((c) => c[3]?.src)].filter(Boolean).map((p) => p.replace(/^hinh\//, '')));
  for (const f of used) { fs.mkdirSync(path.dirname(path.join(dst, f)), { recursive: true }); fs.copyFileSync(path.join(src, f), path.join(dst, f)); }
  console.log('CMS:', outDir, used.size, 'ảnh trong', IMG);
} else console.log('Preview:', path.join(outDir, 'index.html'));
