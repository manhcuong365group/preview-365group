// Dựng trang "Phim cách nhiệt 3M <Hãng>" thành HTML tĩnh.
//   node docs/phim-cach-nhiet-3m-hang-xe/build.mjs vinfast            -> auto365/3m.365group.com.vn/<slug>/index.html (preview)
//   node docs/phim-cach-nhiet-3m-hang-xe/build.mjs vinfast --cms DIR  -> DIR/index.html (bỏ noindex + khối Duyệt nội bộ, chép ảnh)
//   node docs/phim-cach-nhiet-3m-hang-xe/build.mjs path/to/brand.mjs --out DIR  -> dựng thử dữ liệu hãng ngoài repo
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as S from './shared.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const args = process.argv.slice(2);
const brandArg = args[0];
if (!brandArg) { console.error('Thiếu tên hãng, ví dụ: vinfast'); process.exit(1); }
const brandFile = fs.existsSync(brandArg) ? path.resolve(brandArg) : path.join(here, 'brands', `${brandArg}.mjs`);
const B = (await import(pathToFileURL(brandFile).href)).default;
const cmsDir = args.includes('--cms') ? path.resolve(args[args.indexOf('--cms') + 1]) : null;
const outDir = args.includes('--out') ? path.resolve(args[args.indexOf('--out') + 1]) : null;
const CMS = Boolean(cmsDir);

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const URL_ = `${S.SITE}/${B.slug}`;
const codeBy = Object.fromEntries(S.CODES.map(c => [c.code, c]));
const lineName = id => S.LINES.find(l => l.id === id).short;
const nb = s => esc(s).replace(/ /g, '&nbsp;');
const positions = S.POSITIONS.map(p => ({ ...p, ...(B.positions?.[p.id] || {}) }));

if (B.models.length % 2) throw new Error(`Số thẻ dòng xe phải chẵn (đang có ${B.models.length}).`);
for (const p of positions) for (const c of p.codes) if (!codeBy[c]) throw new Error(`Mã ${c} không có trong bảng 12 mã`);

// ---------- JSON-LD ----------
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${S.SITE}/#organization`, name: '365 Group', url: `${S.SITE}/`, logo: S.LOGO, telephone: S.HOTLINE.label },
    { '@type': 'WebPage', '@id': `${URL_}#webpage`, url: URL_, name: B.title, description: B.meta, inLanguage: 'vi', breadcrumb: { '@id': `${URL_}#breadcrumb` }, author: { '@id': `${S.SITE}/#organization` }, publisher: { '@id': `${S.SITE}/#organization` }, dateModified: B.dateModified },
    { '@type': 'Article', '@id': `${URL_}#article`, headline: B.headline, description: B.articleDescription, image: `${URL_}/${B.hero.src}`, mainEntityOfPage: { '@id': `${URL_}#webpage` }, author: { '@id': `${S.SITE}/#organization` }, publisher: { '@id': `${S.SITE}/#organization` }, datePublished: B.datePublished, dateModified: B.dateModified, inLanguage: 'vi' },
    { '@type': 'BreadcrumbList', '@id': `${URL_}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: `${S.SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Phim cách nhiệt 3M', item: `${S.SITE}/phim-cach-nhiet-3m` },
      { '@type': 'ListItem', position: 3, name: B.brand, item: URL_ }] },
    { '@type': 'FAQPage', '@id': `${URL_}#faq`, mainEntity: B.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ],
};

// ---------- SVG sơ đồ xe (SUV nhìn nghiêng, đầu xe bên trái) ----------
const BODY = 'M104 306L92 300C84 286 84 262 96 246C110 230 150 222 200 218L282 206L372 132C382 124 392 122 404 122L640 120C664 120 684 128 696 140L722 210C728 232 730 262 726 290L720 306L658 306A60 60 0 0 0 542 306L273 306A60 60 0 0 0 157 306Z';
const ZONES = [
  { pos: 'wind', label: 'Kính lái', glass: '286,205 373,131 392,131 306,207', hit: '266,216 366,122 414,122 320,216', lead: 'M184 76H246L328 166', dot: [330, 168], pill: [104, 76, 160] },
  { pos: 'front', label: 'Sườn trước', glass: '314,207 392,140 476,140 476,205', hit: '314,207 392,140 476,140 476,205', lead: 'M410 376V178', dot: [410, 176], pill: [372, 398, 196] },
  { pos: 'rear', label: 'Sườn sau', glass: '490,140 646,140 684,198 490,204', hit: '490,140 646,140 684,198 490,204', lead: 'M528 376V178', dot: [528, 176], pill: [574, 398, 170] },
  { pos: 'rear', label: 'Kính lưng', glass: '684,134 697,141 721,206 704,204', hit: '668,126 710,132 742,214 692,212', lead: 'M712 98V166', dot: [712, 168], pill: [706, 76, 176] },
  { pos: 'roof', label: 'Trần kính', glass: '428,117 436,104 610,102 620,117', hit: '414,124 426,96 622,94 634,124', lead: 'M500 66V108', dot: [500, 110], pill: [500, 44, 176] },
];
const zone = z => {
  const [cx, cy, w] = z.pill;
  const p = positions.find(x => x.id === z.pos);
  return `<g class="zone" data-pos="${z.pos}" tabindex="0" role="button" aria-pressed="${z.pos === 'wind'}" aria-controls="pick-${z.pos}" aria-label="${esc(z.label)}: xem mã gợi ý cho ${esc(p.name.toLowerCase())}"><polygon class="hit" points="${z.hit}"/><polygon class="glass" points="${z.glass}"/><path class="lead" d="${z.lead}"/><circle class="dot" cx="${z.dot[0]}" cy="${z.dot[1]}" r="6"/><rect class="pill" x="${cx - w / 2}" y="${cy - 22}" width="${w}" height="44" rx="22"/><text x="${cx}" y="${cy + 10}" text-anchor="middle">${esc(z.label)}</text></g>`;
};
const wheel = cx => `<circle cx="${cx}" cy="316" r="48" class="tire"/><circle cx="${cx}" cy="316" r="30" class="rim"/><path class="spoke" d="M${cx} 288V344M${cx - 27} 307L${cx + 27} 325M${cx - 27} 325L${cx + 27} 307"/><circle cx="${cx}" cy="316" r="9" class="hub"/>`;
const diagram = `<svg class="car" viewBox="20 16 780 410" role="group" aria-label="Sơ đồ vị trí kính trên SUV điện: kính lái, sườn trước, sườn sau, kính lưng và trần kính">
<defs><linearGradient id="bodyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4756"/><stop offset="1" stop-color="#1c242e"/></linearGradient></defs>
<ellipse cx="408" cy="368" rx="330" ry="11" class="shadow"/>
<path d="${BODY}" fill="url(#bodyg)" class="body"/>
<polygon points="404,122 414,100 628,98 640,120" class="roofTop"/>
<path class="trim" d="M312 210L686 200M484 206L482 300M300 210L298 296M640 204L646 262"/>
<path class="lamp" d="M98 248C120 236 160 230 196 228"/><path class="tail" d="M712 216L726 226"/>
<rect x="430" y="222" width="26" height="6" rx="3" class="handle"/><rect x="586" y="218" width="26" height="6" rx="3" class="handle"/>
<ellipse cx="294" cy="214" rx="13" ry="8" class="mirror"/>
${wheel(215)}${wheel(600)}
${ZONES.map(zone).join('')}
<polygon points="606,140 616,140 616,202 606,202" class="pillar"/>
</svg>`;

// ---------- Khối ----------
const bar = v => `<span class="bar" style="--v:${v}"></span>`;
const pick = p => `<section class="pick${p.id === 'wind' ? ' on' : ''}" id="pick-${p.id}" data-pos="${p.id}" aria-labelledby="pick-${p.id}-h">
<span class="pick-kicker">${esc(p.name)}</span><h3 id="pick-${p.id}-h">${esc(p.title)}</h3>
<table class="mini"><thead><tr><th scope="col">Mã 3M</th><th scope="col">VLT · độ sáng</th><th scope="col">TSER</th></tr></thead><tbody>
${p.codes.map(c => { const d = codeBy[c]; return `<tr><th scope="row">${nb(d.code)}</th><td><b>${d.vlt}%</b>${bar(d.vlt)}</td><td class="num"><b>${d.tser}%</b></td></tr>`; }).join('\n')}
</tbody></table><p class="pick-tip">${esc(p.tip)}</p></section>`;

const steps = [
  { h: 'Báo đời xe và phiên bản', p: B.stepModel },
  { h: 'Chọn mã cho từng vị trí', p: 'Kính lái, sườn trước, sườn sau, kính lưng và trần kính có thể dùng các mã khác nhau.' },
  { h: 'Thử mẫu trên xe', p: 'Kiểm tra tầm nhìn, gương, camera và ePass trước khi dán toàn bộ.' },
];
const stepList = (arr, cls) => `<ol class="${cls}">${arr.map((s, i) => `<li><i>${i + 1}</i><div><b>${esc(s.h)}</b><span>${esc(s.p)}</span></div></li>`).join('')}</ol>`;

const modelCols = n => (n === 2 ? 2 : n % 4 === 0 ? 4 : 3);
const models = `<div class="rail models cols-${modelCols(B.models.length)}">${B.models.map(m => `<article class="card model"><svg class="model-ic" viewBox="70 90 670 290" aria-hidden="true"><use href="#suv-line"/></svg><span class="model-label">${esc(m.label)}</span><h3>${esc(B.brand)} ${esc(m.name)}</h3><p><b>Kính cần chú ý:</b> ${esc(m.glass)}</p><p class="ask"><b>Hỏi đại lý:</b> ${esc(m.ask)}</p><a class="source" href="${esc(m.src.href)}" target="_blank" rel="noopener">Nguồn: ${esc(m.src.label)} ↗</a></article>`).join('\n')}</div>`;

const tableRows = S.LINES.map(l => {
  const rows = S.CODES.filter(c => c.line === l.id);
  return `<tr class="group-row" data-line="${l.id}"><th colspan="6" scope="rowgroup">${esc(l.name)} · ${rows.length} mã</th></tr>\n` + rows.map(c => `<tr data-line="${c.line}" data-pos="${c.pos.join(' ')}"><th scope="row">${nb(c.code)}<small>${esc(c.posLabel)}</small></th><td class="vlt"><b>${c.vlt}%</b>${bar(c.vlt)}</td><td class="num">${c.tser}%</td><td class="num">${c.irr}</td><td class="num">${c.uvr}</td><td><a class="source-link" href="${esc(c.src.href)}" target="_blank" rel="noopener">${esc(c.src.label)}</a></td></tr>`).join('\n');
}).join('\n');

const videos = B.videos?.length ? `<section class="section" id="video"><div class="wrap"><div class="kicker">Video thi công</div><h2>${esc(B.videosTitle)}</h2><p class="intro">${esc(B.videosIntro)}</p><div class="rail videos cols-${Math.min(B.videos.length, 3)}">${B.videos.map(v => `<figure class="card video-card"><a class="video-thumb" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener" aria-label="Xem video: ${esc(v.title)}"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" width="480" height="270" loading="lazy" alt="${esc(v.title)}"><span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></a><figcaption>${esc(v.title)}</figcaption></figure>`).join('')}</div>${B.videoMore ? `<p class="more">Xem thêm video tại <a class="text-link" href="${esc(B.videoMore.href)}">${esc(B.videoMore.label)}</a>.</p>` : ''}</div></section>` : '';

const cases = B.cases?.length ? `<section class="section alt" id="ca-xe"><div class="wrap"><div class="kicker">Xe đã dán tại đại lý</div><h2>${esc(B.casesTitle || `Xe ${B.brand} dán phim 3M tại đại lý`)}</h2><div class="rail videos cols-${Math.min(B.cases.length, 3)}">${B.cases.map(c => `<figure class="card video-card"><img src="${esc(c.img)}" width="640" height="360" loading="lazy" alt="${esc(c.alt)}"><figcaption>${esc(c.title)}<small>${esc(c.meta)}</small></figcaption></figure>`).join('')}</div></div></section>` : '';

const dealers = `<div class="rail dealers cols-4">${S.DEALERS.map(d => `<article class="card dealer"><span class="region">${esc(d.region)}</span><h3>${esc(d.name)}</h3><p class="addr">${esc(d.addr)}</p><a class="tel" href="tel:${d.tel}">${esc(d.telLabel)}</a><a class="detail" href="${esc(d.href)}">Xem điểm dán</a></article>`).join('\n')}</div>`;

const review = CMS ? '' : `<section class="section review-wrap"><div class="wrap"><div class="review"><h3>Duyệt nội bộ · CHƯA DUYỆT</h3><p>Khối này chỉ hiển thị trên preview và không thuộc gói CMS.</p><ul>${B.review.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div></div></section>`;

const icon = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
};

const css = fs.readFileSync(path.join(here, 'page.css'), 'utf8').replace(/\s*\n\s*/g, '');
const js = fs.readFileSync(path.join(here, 'page.js'), 'utf8');

const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${CMS ? '' : '<meta name="robots" content="noindex,nofollow">\n'}<title>${esc(B.title)}</title>
<link rel="canonical" href="${URL_}">
<meta name="description" content="${esc(B.meta)}">
<meta property="og:type" content="article"><meta property="og:locale" content="vi_VN">
<meta property="og:title" content="${esc(B.title)}">
<meta property="og:description" content="${esc(B.ogDescription)}">
<meta property="og:url" content="${URL_}">
<meta property="og:image" content="${URL_}/${B.ogImage}">
<script>document.documentElement.classList.add('js')</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="${B.hero.src}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${css}</style>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="suv-line" viewBox="0 0 800 430"><path d="${BODY}" fill="none" stroke="currentColor" stroke-width="10" stroke-linejoin="round"/><path d="M314 207L392 140H476V205ZM490 140H646L684 198L490 204Z" fill="currentColor" opacity=".18" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/><circle cx="215" cy="316" r="40" fill="#fff" stroke="currentColor" stroke-width="10"/><circle cx="600" cy="316" r="40" fill="#fff" stroke="currentColor" stroke-width="10"/></symbol></svg>
<header class="head"><div class="wrap head-in"><a class="logo" href="${S.SITE}/" aria-label="3M - 365 Group, nhà phân phối ủy quyền 3M tại Việt Nam"><img src="${S.LOGO}" width="240" height="30" alt=""></a><nav class="nav" aria-label="Điều hướng chính"><a href="${S.SITE}/phim-cach-nhiet-3m">Phim cách nhiệt 3M</a><a href="${S.SITE}/phim-3m-xe-viet.html">Phim 3M xe Việt</a><a href="${S.SITE}/dai-ly-phim-cach-nhiet-3m-vn.html">Hệ thống đại lý</a></nav><a class="phone" href="tel:${S.HOTLINE.tel}">${icon.phone}<span>${S.HOTLINE.label}</span></a></div></header>
<main>
<section class="hero"><div class="wrap hero-in"><div class="hero-txt"><nav class="crumb" aria-label="Breadcrumb"><a href="${S.SITE}/">Trang chủ</a><span aria-hidden="true">›</span><a href="${S.SITE}/phim-cach-nhiet-3m">Phim cách nhiệt 3M</a><span aria-hidden="true">›</span><span aria-current="page">${esc(B.brand)}</span></nav><div class="eyebrow">365 Group · 3M Authorized Distributor</div><h1>${esc(B.h1)}</h1><p class="lead">${esc(B.lead)}</p><div class="actions"><button class="btn btn-red" type="button" data-open-form>Tư vấn chọn mã</button><a class="btn btn-line" href="tel:${S.HOTLINE.tel}">Gọi ${S.HOTLINE.label}</a>${B.priceLink ? `<a class="btn btn-ghost" href="${esc(B.priceLink.href)}" target="_blank" rel="noopener">${esc(B.priceLink.label)} ↗</a>` : ''}</div><p class="byline">365 Group · Cập nhật ${B.dateModified.split('-').reverse().join('/')}</p></div><figure class="hero-fig${B.hero.w === B.hero.h ? ' sq' : ''}" style="--ar:${B.hero.w}/${B.hero.h}"><img src="${B.hero.src}" width="${B.hero.w}" height="${B.hero.h}" alt="${esc(B.hero.alt)}" fetchpriority="high"><figcaption>${esc(B.hero.caption)}</figcaption></figure></div></section>

<section class="section picker" id="chon-ma"><div class="wrap"><div class="kicker">Chọn mã theo vị trí kính</div><h2>Mã phim 3M gợi ý cho từng vị trí kính</h2><p class="intro"><b>VLT</b> là tỉ lệ ánh sáng đi qua kính: số càng cao, kính càng sáng. <b>TSER</b> là tỉ lệ năng lượng mặt trời được cản lại: số càng cao, trong xe càng mát.</p>
<div class="pick-layout"><div class="diagram">${diagram}</div><div class="pick-side"><div class="pick-tabs" role="group" aria-label="Chọn vị trí kính" hidden>${positions.map(p => `<button type="button" class="ptab${p.id === 'wind' ? ' on' : ''}" data-pos="${p.id}" aria-pressed="${p.id === 'wind'}" aria-controls="pick-${p.id}">${esc(p.name)}</button>`).join('')}</div>${positions.map(pick).join('\n')}</div></div>
${stepList(steps, 'steps')}</div></section>

<section class="section alt" id="dong-xe"><div class="wrap"><div class="kicker">Dòng xe ${esc(B.brand)}</div><h2>${esc(B.modelsTitle)}</h2><p class="intro">${esc(B.modelsIntro)}</p>${models}</div></section>

<section class="section" id="thong-so"><div class="wrap"><div class="kicker">Tra 12 mã 3M</div><h2>Thông số 12 mã phim 3M theo dòng phim</h2><p class="intro"><b>IRR</b> là tỉ lệ tia hồng ngoại bị cản trong dải đo của 3M; <b>UVR</b> là tỉ lệ tia cực tím bị cản. Khi so mức mát, hãy xem TSER trước.</p>
<div class="filters" role="group" aria-label="Lọc bảng mã">${[['all', 'Tất cả 12 mã'], ['wind', 'Kính lái'], ['side', 'Sườn · lưng'], ['roof', 'Trần kính'], ['cr', 'CR BLK'], ['ir', 'Ceramic IR'], ['nr', 'Ceramic NR']].map(([v, t], i) => `<button type="button" class="filter${i ? '' : ' on'}" data-filter="${v}" aria-pressed="${!i}">${t}</button>`).join('')}</div>
<div class="table-wrap" tabindex="0" role="region" aria-label="Bảng thông số 12 mã phim 3M, cuộn ngang để xem thêm"><table class="codes"><thead><tr><th scope="col">Mã · vị trí</th><th scope="col">VLT</th><th scope="col">TSER</th><th scope="col">IRR</th><th scope="col">UVR</th><th scope="col">Nguồn</th></tr></thead><tbody>
${tableRows}
</tbody></table></div><p class="table-note">${esc(S.TABLE_NOTE)}</p>
<h3 class="sub">Bạn ưu tiên điều gì?</h3><div class="rail prio">${S.PRIORITIES.map(p => `<article class="card priority"><h4>${esc(p.h)}</h4><p>${p.html}</p></article>`).join('')}</div></div></section>

<section class="section alt" id="dong-phim"><div class="wrap"><div class="kicker">Ba dòng phim trên xe điện</div><h2>Cấu trúc phim quyết định cách kiểm tra sau khi dán</h2><div class="rail tech">${S.TECH.map(t => `<article class="card tech-card"><span class="tag">${esc(t.tag)}</span><h3>${esc(t.h)}</h3><p>${esc(t.p)}</p></article>`).join('')}</div><p class="more">Đọc thêm <a class="text-link" href="${S.SITE}/phim-cach-nhiet-3m-khong-nhieu-song">phim 3M và nhiễu sóng</a> hoặc <a class="text-link" href="${S.SITE}/thong-so-ky-thuat-3m.html">thông số kỹ thuật 3M</a>.</p></div></section>

<section class="section" id="dai-ly"><div class="wrap"><div class="kicker">Đại lý 3M toàn quốc</div><h2>${esc(B.dealersTitle)}</h2><p class="intro">${esc(B.dealersIntro)}</p>${dealers}<div class="dealer-foot"><div><h3 class="sub">Khi đến điểm dán, kiểm ba việc</h3>${stepList(S.CHECKS, 'checks')}</div><a class="btn btn-red" href="${S.SITE}/dai-ly-phim-cach-nhiet-3m-vn.html">Xem toàn bộ đại lý</a></div></div></section>
${videos}${cases}
<section class="section alt" id="hoi-dap"><div class="wrap"><div class="kicker">Câu hỏi thường gặp</div><h2>Giải đáp trước khi đặt lịch</h2><div class="faq">${B.faq.map((f, i) => `<details${i ? '' : ' open'}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div></div></section>

<section class="cta"><div class="wrap cta-in"><div><h2>${esc(B.ctaTitle)}</h2><p>${esc(B.ctaText)}</p></div><div class="cta-act"><button class="btn btn-red" type="button" data-open-form>Nhận tư vấn</button><a class="btn btn-line" href="tel:${S.HOTLINE.tel}">Gọi ${S.HOTLINE.label}</a></div></div></section>
${review}
</main>
<footer class="foot"><div class="wrap foot-in"><img src="${S.LOGO_DARK}" width="240" height="30" alt="3M · 365 Group" loading="lazy"><p>365 Group · Nhà phân phối ủy quyền phim cách nhiệt ô tô 3M · Hotline <a href="tel:${S.HOTLINE.tel}">${S.HOTLINE.label}</a> · <a href="${S.ZALO}">Zalo tư vấn</a></p><p>Số liệu kỹ thuật theo tài liệu 3M trong điều kiện đo tham chiếu; kết quả trên xe còn phụ thuộc kính nguyên bản.</p></div></footer>
<dialog class="modal" id="lead" aria-labelledby="lead-h"><div class="modal-inner"><div class="modal-head"><div><h2 id="lead-h">Tư vấn chọn mã phim 3M</h2><p>Để lại thông tin, đại lý gần bạn sẽ gọi lại để tư vấn mã cho từng vị trí kính.</p></div><button class="close" type="button" aria-label="Đóng" data-close-form>×</button></div><form class="form-grid" id="lead-form" action="/api/leads" method="post" novalidate><label>Họ tên<input name="name" type="text" autocomplete="name" required></label><label>Số điện thoại<input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="090 123 4567" required aria-describedby="form-msg"></label><label>Khu vực<select name="area" required><option value="">Chọn tỉnh/thành</option>${S.PROVINCES.map(p => `<option>${esc(p)}</option>`).join('')}</select></label><label>Đời xe<input name="vehicle" type="text" placeholder="${esc(B.vehicleExample)}" required></label><label class="full">Vị trí kính<select name="position"><option>Kính lái</option><option>Kính sườn trước</option><option>Kính sườn sau</option><option>Kính lưng</option><option>Trần kính</option><option>Nhiều vị trí</option></select></label><button class="btn btn-red" type="submit">Gửi yêu cầu</button><p class="form-msg" id="form-msg" role="status" aria-live="polite"></p></form></div></dialog>
<script>${js}</script>
</body>
</html>
`;

const target = cmsDir || outDir || path.join(root, 'auto365', '3m.365group.com.vn', B.slug);
fs.mkdirSync(target, { recursive: true });
fs.writeFileSync(path.join(target, 'index.html'), html);
if (cmsDir) {
  const src = path.join(root, 'auto365', '3m.365group.com.vn', B.slug);
  fs.mkdirSync(path.join(cmsDir, 'hinh'), { recursive: true });
  for (const f of new Set([B.hero.src, B.ogImage])) fs.copyFileSync(path.join(src, f), path.join(cmsDir, f));
}
console.log('Đã dựng', path.join(target, 'index.html'), CMS ? '(CMS)' : '(preview)');
