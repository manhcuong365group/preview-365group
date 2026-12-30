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
  `<button type="button" class="car" data-group="${group}" data-model="${esc(model)}" data-g="${g}" data-note="${esc(note)}" data-variants="${esc(variants)}" aria-pressed="false"><img src="hinh/${file}" width="${w}" height="${h}" alt="${esc(B.brand + ' ' + model)}" loading="lazy" decoding="async"><span class="carinfo"><strong>${esc(model)}</strong><small>${label}</small></span></button>`;

const priceRows = S.PACKAGES.map(([name, link, ws, side, a, b, c]) =>
  `<tr><th scope="row">${link ? `<a href="${link}">${name}</a>` : name}</th><td data-l="Kính lái">${ws}</td><td data-l="Sườn, lưng">${side}</td><td data-l="Minicar">${a}</td><td data-l="Sedan">${b}</td><td data-l="SUV/MPV">${c}</td></tr>`).join('');

const picks = B.picks.map(([code, pos, why]) => {
  const [vlt, tser] = S.CODE[code];
  return `<div class="cd mp"><div><h3>${code}</h3><b>${esc(pos)} · VLT ${vlt}% · TSER ${tser}%</b><p>${esc(why)}</p><a href="${S.SPEC_URL}">Xem thông số</a></div></div>`;
}).join('');

const cases = B.cases.map(([href, src, alt, h, p]) =>
  `<a class="cd" href="${href}"><img src="${src}" width="640" height="427" alt="${esc(alt)}" loading="lazy" decoding="async"><div><h3>${esc(h)}</h3><p>${esc(p)}</p><span>Xem chi tiết</span></div></a>`).join('');

const glass = B.glass.map(([h, b, p]) => `<div class="cd"><div><h3>${esc(h)}</h3><b>${esc(b)}</b><p>${esc(p)}</p></div></div>`).join('');

const review = cms ? '' : `<section class="section review" aria-label="Duyệt nội bộ"><div class="head"><div><h2>Duyệt nội bộ</h2><p>Khối này chỉ có trên bản preview, không đưa lên CMS.</p></div><span class="st">CHƯA DUYỆT</span></div><ul>${B.review.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`;

const G = B.groupExamples.map((ex, i) => [S.GROUP_NAMES[i], ex, `car(${S.GROUP_SVG[i].map((v) => JSON.stringify(v)).join(',')})`, B.groupNotes[i]]);
const gJs = '[' + G.map(([n, ex, svg, note]) => `[${JSON.stringify(n)},${JSON.stringify(ex)},${svg},${JSON.stringify(note)}]`).join(',\n') + ']';

const css = fs.readFileSync(path.join(here, 'page.css'), 'utf8').trim();
const js = fs.readFileSync(path.join(here, 'page.js'), 'utf8').trim();

const html = `<!doctype html>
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
<div class="stats"><div class="wrap"><div><b>10 năm</b>Bảo hành điện tử 3M</div><div><b>${S.PACKAGES.length} gói</b>Phim 3M chính hãng</div><div><b>${B.cars.length} dòng xe</b>${B.brand} có gói phim và giá</div><div><b>${S.PROVINCES.length} tỉnh, thành</b>Có đại lý phim 3M</div></div></div>
<div class="wrap"><div class="crumb"><div><a href="${S.SITE}/">Trang chủ</a> / <a href="${S.SITE}/phim-cach-nhiet-3m">Phim cách nhiệt</a> / ${B.brand}</div><div>Biên soạn: 365 Group · Cập nhật <time datetime="${B.dateModified}">${fmtDate(B.dateModified)}</time></div></div>
<section id="xe" class="section"><div class="head"><div><h2>Chọn dòng xe ${B.brand}</h2><p>Bấm vào xe để xem gói phim phù hợp, giá trọn xe và lưu ý về kính của dòng xe đó.</p></div><label class="searchbox"><span aria-hidden="true">⌕</span><input id="model-search" type="search" placeholder="Tìm dòng xe..." aria-label="Tìm dòng xe"></label></div>
<div class="cartabs" role="group" aria-label="Nhóm xe">${[['all', 'Tất cả'], ...B.tabs].map(([k, l], i) => `<button data-tab="${k}" aria-pressed="${i === 0}">${esc(l)}</button>`).join('')}</div><div class="cargrid" id="car-grid">${B.cars.map(carBtn).join('')}</div><div class="carfooter"><span id="car-count" aria-live="polite"></span></div></section>
<section class="section" id="tu-van"><div class="head"><div><h2>Chọn phim theo xe và nhu cầu</h2><p>Chọn nhóm xe và điều cần ưu tiên, bảng bên dưới đổi theo.</p></div></div>
<p class="lb">Nhóm xe</p><div class="groups" role="group" aria-label="Nhóm xe"></div>
<p class="lb">Điều cần ưu tiên</p><div class="ctl"><div class="needs" role="group" aria-label="Nhu cầu"></div>
<label class="roof"><input type="checkbox" id="roof"> Xe có trần kính hoặc cửa sổ trời</label></div>
<div class="pick" aria-live="polite"><div><span class="for"></span><h3 id="result-title"></h3><div class="version-field" id="version-field" hidden><label for="version">Phiên bản xe</label><select id="version"></select></div><p class="why"></p><div class="price"></div><p class="pn">Giá trọn xe, đã gồm phim, công dán và VAT.</p><a class="btn red" href="#dai-ly">Tìm đại lý 3M</a></div>
<div class="codes"><table><thead><tr><th scope="col">Vị trí kính</th><th scope="col">Mã 3M</th><th scope="col">Độ sáng (VLT)</th><th scope="col">Cản nhiệt (TSER)</th></tr></thead><tbody></tbody></table><p class="gn"></p><p class="note">VLT càng cao kính càng sáng, TSER càng cao càng cản nhiệt. Số liệu trên kính xanh 6 mm.</p></div></div></section>
<section id="case" class="section"><div class="head"><div><h2>Xe ${B.brand} đã dán phim 3M</h2><p>${esc(B.casesIntro)}</p></div><a class="lk" href="${B.casesMore.href}">${esc(B.casesMore.label)}</a></div><div class="cards">${cases}</div></section>
<section class="section" id="gia"><div class="head"><div><h2>Giá dán phim cách nhiệt 3M cho xe ${B.brand}</h2><p>Dán phim 3M trọn xe ${B.brand} có giá từ 5,9 đến 12,9 triệu đồng với Minicar, 7,9 đến 15,5 triệu với Sedan và 9,5 đến 18,3 triệu với SUV/MPV. Giá đã gồm phim, công dán và VAT, chưa gồm kính nóc.</p></div></div>
<div class="tb"><table class="gia"><thead><tr><th scope="col">Gói phim</th><th scope="col">Kính lái</th><th scope="col">Kính sườn, kính lưng</th><th scope="col">Minicar</th><th scope="col">Sedan</th><th scope="col">SUV/MPV</th></tr></thead><tbody>${priceRows}</tbody></table></div>
<p class="more">${S.PRICE_NOTE}</p>
<h3 class="mh">${esc(B.picksTitle)}</h3><p class="desc">${esc(B.picksIntro)} Bảng đủ 12 mã ở trang <a class="u" href="${S.SPEC_URL}">thông số kỹ thuật phim 3M</a>.</p><div class="cards picks">${picks}</div></section>
<section class="section" id="ky-thuat"><div class="head"><div><h2>${esc(B.glassTitle)}</h2><p>${esc(B.glassIntro)}</p></div></div><div class="cards">${glass}</div></section>
<section id="dai-ly" class="section"><div class="dealer"><div><h2>${esc(B.dealerTitle)}</h2><p>${esc(B.dealerText)}</p><p><a href="tel:${S.HOTLINE.tel}" style="font-weight:700;color:white">Hotline ${S.HOTLINE.label}</a></p></div><div class="dealerform"><label for="province">Tỉnh, thành phố</label><select id="province"><option value="">Tất cả tỉnh, thành phố</option>${S.PROVINCES.map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select><a href="${S.DEALER_URL}" id="dealer-link" class="btn red">Mở danh sách đại lý →</a></div></div></section>
<section class="section faq"><div class="head"><div><h2>Câu hỏi thường gặp</h2></div></div>
${B.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${faqHtml(a)}</p></details>`).join('\n')}
</section>
<div class="sources"><strong>Nguồn:</strong> ${B.sources.map(([l, h]) => `<a href="${h}">${esc(l)}</a>`).join(' · ')}</div>
${review}
</div></main><footer class="foot"><div class="wrap"><div><div class="brand"><img src="${S.LOGO_DARK}" width="240" height="30" alt="3M 365 Group" loading="lazy"></div><small>Nhà phân phối ủy quyền phim cách nhiệt ô tô 3M · Hotline ${S.HOTLINE.label}</small></div><a class="btn light" href="${S.SITE}/">Về website 3M.365 Group ↗</a></div></footer>
<div class="mobilebar"><a class="btn outline" href="tel:${S.HOTLINE.tel}">Gọi tư vấn</a><a class="btn red" href="#dai-ly">Tìm đại lý</a></div>
<script>
const BRAND=${JSON.stringify(B.brand)},DEALER=${JSON.stringify(S.DEALER_URL)};
const car=(body,glass,a,b)=>\`<svg viewBox="0 0 176 92" aria-hidden="true"><path d="\${body}" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="\${glass}" fill="currentColor" opacity=".3"/><g fill="#fff" stroke="currentColor" stroke-width="5"><circle cx="\${a}" cy="72" r="12"/><circle cx="\${b}" cy="72" r="12"/></g></svg>\`;
const G=${gJs};
const N=${JSON.stringify(S.NEEDS)};
${js}
</script></body></html>
`;

const outDir = cms || path.join(root, 'auto365/3m.365group.com.vn', B.outDir);
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'index.html'), html);
if (cms) {
  const src = path.join(root, 'auto365/3m.365group.com.vn', B.outDir, 'hinh');
  fs.mkdirSync(path.join(outDir, 'hinh'), { recursive: true });
  const used = new Set([B.hero.src, B.hero.mobile.src, ...B.cars.map((c) => 'hinh/' + c[4]), ...B.cases.map((c) => c[1])].map((p) => p.replace(/^hinh\//, '')));
  for (const f of used) fs.copyFileSync(path.join(src, f), path.join(outDir, 'hinh', f));
  console.log('CMS:', outDir, used.size, 'ảnh');
} else console.log('Preview:', path.join(outDir, 'index.html'));
