# Dựng auto365/phim-cach-nhiet/index.html từ file nguồn V23_R5 (owner gửi).
# Giữ layout + nội dung; chỉ thêm: JSON-LD đủ, byline, ảnh auto365.vn, link hub theo hãng,
# form tư vấn thật (Khu vực) + popup, icon Zalo/Facebook/Gọi, CSS cuộn ngang mobile, khối Duyệt nội bộ.
import sys, re, json, html

src, out = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()

def sub1(old, new):
    global s
    assert s.count(old) == 1, ('not unique', old[:80], s.count(old))
    s = s.replace(old, new)

# 1. DOCTYPE trùng
s = re.sub(r'^<!DOCTYPE html>\s*<!DOCTYPE html>\s*', '<!DOCTYPE html>\n', s)

# 2. JSON-LD: thay graph cũ bằng graph đủ (FAQ lấy nguyên văn từ trang)
faq = re.findall(r'<details><summary>(.*?)</summary><p>(.*?)</p></details>', s)
assert len(faq) == 8, len(faq)
U = 'https://auto365.vn/phim-cach-nhiet'
org = {"@type": "Organization", "@id": "https://auto365.vn/#organization", "name": "Auto365", "url": "https://auto365.vn/",
       "telephone": "+84365365365"}
graph = [
    org,
    {"@type": "WebSite", "@id": "https://auto365.vn/#website", "url": "https://auto365.vn/", "name": "Auto365", "publisher": {"@id": org["@id"]}},
    {"@type": "WebPage", "@id": U + "#webpage", "url": U, "name": "Phim cách nhiệt ô tô: Cách chọn, giá và nơi dán | Auto365",
     "description": "Phim cách nhiệt ô tô: so sánh công nghệ, tham khảo giá dán trọn xe, chọn theo từng kính và tìm nơi dán uy tín tại Auto365. Xem tư liệu và hướng dẫn nghiệm thu.",
     "inLanguage": "vi", "isPartOf": {"@id": "https://auto365.vn/#website"}, "breadcrumb": {"@id": U + "#breadcrumb"},
     "primaryImageOfPage": {"@type": "ImageObject", "url": "https://auto365.vn/uploads/images/news/phim-cach-nhiet-o-to-3m/xuong-mat-tien.webp", "width": 800, "height": 533},
     "author": {"@id": org["@id"]}, "publisher": {"@id": org["@id"]}, "dateModified": "2026-12-20",
     "reviewedBy": {"@type": "Person", "name": "Đặng Minh Hoàng", "jobTitle": "Giám đốc điều hành 3M Pro Shop & 3M Training Center", "url": "https://auto365.vn/tac-gia/dang-minh-hoang", "worksFor": {"@id": org["@id"]}}, "lastReviewed": "2026-12-20",
     "mainEntity": {"@id": U + "#service"}},
    {"@type": "BreadcrumbList", "@id": U + "#breadcrumb", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Trang chủ", "item": "https://auto365.vn/"},
        {"@type": "ListItem", "position": 2, "name": "Phim cách nhiệt ô tô", "item": U}]},
    {"@type": "Service", "@id": U + "#service", "name": "Tư vấn và dán phim cách nhiệt ô tô", "serviceType": "Dán phim cách nhiệt ô tô",
     "provider": {"@id": org["@id"]}, "areaServed": {"@type": "Country", "name": "Việt Nam"}, "url": U},
    {"@type": "FAQPage", "@id": U + "#faq", "mainEntity": [
        {"@type": "Question", "name": html.unescape(q), "acceptedAnswer": {"@type": "Answer", "text": html.unescape(a)}} for q, a in faq]},
]
ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
s, n = re.subn(r'<script type="application/ld\+json">.*?</script>', '<script type="application/ld+json">' + ld.replace('</', '<\\/') + '</script>', s, flags=re.S)
assert n == 1

# 3. Hero: ảnh minh họa auto365.vn, caption, byline, bỏ <br>
sub1('src="https://auto365.vn/uploads/images/news/phim-cach-nhiet-o-to-3m/xuong-mat-tien.webp"/>',
     'src="https://auto365.vn/uploads/images/news/phim-cach-nhiet-o-to-3m/xuong-mat-tien.webp" width="800" height="533"/>')
sub1('<figcaption>Auto365.vn - Trụ Sở Chính. Ảnh từ trang dịch vụ Auto365.</figcaption>',
     '<figcaption>Ảnh minh họa – mặt tiền 3M Pro Shop.</figcaption>')
sub1('alt="Khu vực Auto365.vn - Trụ Sở Chính"', 'alt="Mặt tiền 3M Pro Shop – ảnh minh họa"')
# Bỏ câu ghi chú nội bộ đang hiện trên trang (owner 19/12)
sub1('<p class="note">Ảnh xe thực tế, hình thi công và phản hồi khách hàng cần lấy từ hồ sơ Auto365 đã xác minh trước khi xuất bản.</p>', '')
sub1('<strong>Dễ nhìn khi lái.<br/>Thoải mái khi đi xa.</strong>',
     '<strong><span class="ln">Dễ nhìn khi lái.</span> <span class="ln">Thoải mái khi đi xa.</span></strong>')
sub1('trước khi quyết định.</p><div class="hero-buttons">',
     'trước khi quyết định.</p><p class="byline">Tác giả: Auto365 · Kiểm duyệt: <a href="https://auto365.vn/tac-gia/dang-minh-hoang" target="_blank" rel="noopener">Đặng Minh Hoàng</a> (20/12/2026) · Cập nhật 20/12/2026</p><div class="hero-buttons">')

# 4. Khối xe thi công: đúng block thẻ ca (vf-case) của các hub phim theo hãng; 1 ca thật mới nhất/hãng,
#    lấy nguyên từ auto365/phim-cach-nhiet-o-to/<hãng>/index.html (link bài + ảnh trên auto365.vn, đã kiểm 200 ngày 20/12/2026)
CASES = [
 {
  "href": "https://auto365.vn/vinfast-vf-2-dan-phim-cach-nhiet-3m-crystalline-cr-blk-va-ceramic-ir",
  "img": "https://auto365.vn/uploads/images/thumbnails/800x450xcrop/news/vinfast-vf-2-dan-phim-cach-nhiet-3m-crystalline-cr-blk-ceram.webp",
  "alt": "VinFast VF 2 dán phim cách nhiệt 3M Crystalline CR BLK và Ceramic IR",
  "xe": "VinFast VF2",
  "t": "VinFast VF 2 dán phim cách nhiệt 3M Crystalline CR BLK và Ceramic IR",
  "dt": "2026-11-10",
  "d": "10/11/2026"
 },
 {
  "href": "https://auto365.vn/toyota-alphard-dan-phim-cach-nhiet-3m-ceramic-ir",
  "img": "https://auto365.vn/uploads/images/news/toyota-alphard-dan-phim-cach-nhiet-3m-ceramic-ir.webp",
  "alt": "Toyota Alphard dán phim cách nhiệt 3M Ceramic IR: Cấu hình và bảng giá",
  "xe": "Toyota Alphard",
  "t": "Toyota Alphard dán phim cách nhiệt 3M Ceramic IR: Cấu hình và bảng giá",
  "dt": "2026-11-13",
  "d": "13/11/2026"
 },
 {
  "href": "https://auto365.vn/kia-morning-dan-phim-cach-nhiet-3m-crystalline-cr-blk",
  "img": "https://auto365.vn/uploads/images/news/kia-morning-dan-phim-cach-nhiet-3m-crystalline-cr-blk-1792476567.webp",
  "alt": "Kia Morning dán phim cách nhiệt 3M Crystalline CR BLK: Giá và cấu hình",
  "xe": "Kia Morning",
  "t": "Kia Morning dán phim cách nhiệt 3M Crystalline CR BLK: Giá và cấu hình",
  "dt": "2026-10-20",
  "d": "20/10/2026"
 },
 {
  "href": "https://auto365.vn/hyundai-santa-fe-2025-prestige-dan-phim-3m-cr-blk-cua-so-troi",
  "img": "https://auto365.vn/uploads/images/news/hyundai-santa-fe-2025-prestige-dan-phim-3m-cr-blk-cua-so-tro-4.webp",
  "alt": "Santa Fe 2025 Prestige dán 3M CR BLK 8 kính: Giá 20,2 triệu",
  "xe": "Hyundai Santa Fe",
  "t": "Santa Fe 2025 Prestige dán 3M CR BLK 8 kính: Giá 20,2 triệu",
  "dt": "2026-11-18",
  "d": "18/11/2026"
 },
 {
  "href": "https://auto365.vn/mitsubishi-outlander-dan-phim-3m-cr-blk-40-cr-blk-35",
  "img": "https://auto365.vn/uploads/images/news/mitsubishi-outlander-dan-phim-3m-cr-blk-40-cr-blk-35.webp",
  "alt": "Mitsubishi Outlander dán phim 3M CR BLK 40 kết hợp CR BLK 35",
  "xe": "Mitsubishi Outlander",
  "t": "Mitsubishi Outlander dán phim 3M CR BLK 40 kết hợp CR BLK 35",
  "dt": "2026-11-13",
  "d": "13/11/2026"
 },
 {
  "href": "https://auto365.vn/dan-phim-cach-nhiet-3m-crystalline-hybrid-pro-cho-ford-focus",
  "img": "https://auto365.vn/uploads/images/news/auto365vn-dan-phim-cach-nhiet-3m-crystalline-hybrid-pro-cho-ford-focus-12-img_6a69a4bcef8cd8.93894703.png.webp",
  "alt": "Dán phim cách nhiệt 3M Crystalline Hybrid Pro cho Ford Focus",
  "xe": "Ford Focus",
  "t": "Dán phim cách nhiệt 3M Crystalline Hybrid Pro cho Ford Focus",
  "dt": "2026-07-29",
  "d": "29/07/2026"
 },
 {
  "href": "https://auto365.vn/mazda-cx5-2025-dan-phim-3m-cr-blk-50-15",
  "img": "https://auto365.vn/uploads/images/news/mazda-cx5-2025-dan-3m-cr-blk-50-15.webp",
  "alt": "Mazda CX-5 2025 dán phim 3M CR BLK 50 &amp; 15 trên 5 kính",
  "xe": "Mazda CX-5",
  "t": "Mazda CX-5 2025 dán phim 3M CR BLK 50 &amp; 15 trên 5 kính",
  "dt": "2026-11-25",
  "d": "25/11/2026"
 },
 {
  "href": "https://auto365.vn/honda-cr-v-dan-phim-cach-nhiet-3m-cr-blk",
  "img": "https://auto365.vn/uploads/images/news/honda-cr-v-dan-phim-cach-nhiet-3m-cr-blk.webp",
  "alt": "Honda CR-V dán phim cách nhiệt 3M CR BLK: Nên chọn mã nào?",
  "xe": "Honda CR-V",
  "t": "Honda CR-V dán phim cách nhiệt 3M CR BLK: Nên chọn mã nào?",
  "dt": "2026-11-24",
  "d": "24/11/2026"
 }
]
cards = ''.join(
    '<a class="vf-case" href="' + c['href'] + '" target="_blank" rel="noopener"><span class="vf-case__img"><img src="' + c['img'] +
    '" alt="' + c['alt'] + '" loading="lazy" width="800" height="450"/><em>Ảnh minh họa</em></span><span class="vf-case__b">'
    '<span class="vf-case__k">Xe thực tế</span><span class="vf-case__xe">' + c['xe'] + '</span><span class="vf-case__t">' + c['t'] +
    '</span><span class="vf-case__f"><time datetime="' + c['dt'] + '">' + c['d'] + '</time><strong>Xem chi tiết →</strong></span></span></a>'
    for c in CASES)
old_grid = re.search(r'(<section class="soft" id="tu-lieu-thuc-te">.*?)<div class="proof-grid">.*?</article></div>', s, flags=re.S)
sub1(old_grid.group(0), old_grid.group(1) + '<div class="vf-cases">' + cards + '</div>')

# 5. Hub theo hãng: giữ link LIVE /phim-cach-nhiet/<hãng> như file nguồn (owner 20/12: link nội bộ phải là link live 200;
#    /phim-cach-nhiet-o-to/<hãng> chỉ có trên preview, 404 production)
assert len(re.findall(r'href="https://auto365\.vn/phim-cach-nhiet/(vinfast|toyota|kia|hyundai|mitsubishi|ford|mazda|honda)"', s)) == 8

# 6. Nút Tư vấn mở popup
sub1('<a class="button" href="https://auto365.vn/chi-nhanh">Tìm chi nhánh tư vấn →</a></div>',
     '<a class="button" href="https://auto365.vn/chi-nhanh">Tìm chi nhánh tư vấn →</a><button class="button outline consult-btn" type="button" data-quote="">Tư vấn theo xe</button></div>')
sub1('<a class="pill" href="https://auto365.vn/chi-nhanh">Tìm điểm thi công ↗</a>',
     '<a class="pill" href="https://auto365.vn/chi-nhanh">Tìm điểm thi công ↗</a><button class="pill" type="button" data-quote="">Tư vấn</button>')
sub1('<div class="mobilebar"><a class="button outline" href="#bang-gia">Xem bảng giá</a><a class="button" href="https://auto365.vn/chi-nhanh">Tìm chi nhánh</a></div>',
     '<div class="mobilebar"><a class="button outline" href="#bang-gia">Xem bảng giá</a><a class="button outline" href="https://auto365.vn/chi-nhanh">Tìm chi nhánh</a><button class="button" type="button" data-quote="">Tư vấn</button></div>')

# 7. Form tư vấn cuối bài: gửi thật về /api/leads, có Khu vực
FIELDS = ('<label>Họ và tên<input name="fullname" placeholder="Nhập họ tên" autocomplete="name" maxlength="80" required=""/></label>'
          '<label>Số điện thoại<input name="phone" type="tel" inputmode="tel" placeholder="Nhập số điện thoại" autocomplete="tel" required=""/></label>'
          '<label>Hãng và dòng xe<input maxlength="100" name="car_model" placeholder="Ví dụ: Toyota Corolla Cross" autocomplete="off"/></label>'
          '<label>Khu vực<input name="area" maxlength="80" placeholder="VD: TP.HCM – Thủ Đức" autocomplete="off" required=""/></label>'
          '<label>Nhu cầu<select name="need"><option>Giảm nóng khi đi ban ngày</option><option>Ưu tiên tầm nhìn ban đêm</option><option>Thay phim cũ</option><option>Tư vấn kính nóc</option></select></label>'
          '<input type="text" name="form-honey" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true"/>'
          '<label class="ck"><input type="checkbox" name="consent" required=""/><span>Tôi đồng ý để Auto365 sử dụng thông tin này để liên hệ tư vấn theo <a href="https://auto365.vn/chinh-sach-bao-mat-tai-auto365" target="_blank" rel="noopener">Chính sách bảo mật</a>.</span></label>')
old_form = re.search(r'<form class="consult-form" id="consult-r5">.*?</form>', s, flags=re.S).group(0)
sub1(old_form,
     '<form class="consult-form lead-form" id="consult-r5" action="/api/leads" method="post" novalidate="" data-form-id="hub_phim_cach_nhiet_cta">' + FIELDS +
     '<button class="button light" type="submit">Gửi thông tin tư vấn</button><p class="msg" role="status" aria-live="polite"></p>'
     '<p>Hoặc gọi <a href="tel:0365365365">0365 365 365</a> để được tư vấn.</p></form>')

# Script form cũ (chỉ tạo nội dung trên thiết bị) -> bỏ; giữ handler ảnh hero
old_js = re.search(r"<script>\(\(\)=>\{const f=document.getElementById\('consult-r5'\).*?</script>", s, flags=re.S).group(0)
sub1(old_js, "<script>(()=>{const i=document.querySelector('.hero-photo img');if(i)i.addEventListener('error',e=>{e.target.closest('figure').hidden=true})})();</script>")

# 8. Popup + icon liên hệ + Duyệt nội bộ + script lead
ICON_ZALO = '<svg viewBox="0 0 48 48" aria-hidden="true"><text x="24" y="30" text-anchor="middle" font-family="Arial,sans-serif" font-size="15" font-weight="800" fill="#fff">Zalo</text></svg>'
ICON_FB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z"/></svg>'
ICON_TEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>'
EXTRA = (
    '<nav class="fab" aria-label="Liên hệ nhanh">'
    '<a class="fab-zalo" href="https://zalo.me/0365365365" target="_blank" rel="noopener" aria-label="Nhắn Zalo 0365 365 365">' + ICON_ZALO + '</a>'
    '<a class="fab-fb" href="https://www.facebook.com/Auto365.vn" target="_blank" rel="noopener" aria-label="Facebook Auto365">' + ICON_FB + '</a>'
    '<a class="fab-tel" href="tel:0365365365" aria-label="Gọi 0365 365 365">' + ICON_TEL + '</a></nav>'
    '<div class="qf" id="qf" hidden="" role="dialog" aria-modal="true" aria-labelledby="qf-t"><div class="qf__box"><button type="button" class="qf__x" aria-label="Đóng">×</button>'
    '<form class="lead-form" id="qf-form" action="/api/leads" method="post" novalidate="" data-form-id="hub_phim_cach_nhiet_popup"><h3 id="qf-t">Nhận tư vấn phim cách nhiệt theo xe</h3>'
    '<p>Chia sẻ loại xe, khu vực và nhu cầu; Auto365 gọi lại tư vấn phương án theo từng vị trí kính.</p>' + FIELDS +
    '<button type="submit">Gửi thông tin</button><p class="msg" role="status" aria-live="polite"></p></form></div></div>'
    '<aside id="internal-check" class="icChk" hidden="" aria-label="Duyệt nội bộ (chỉ preview)"><div class="container">'
    '<b>Duyệt nội bộ — chỉ hiện trên preview, xoá khi lên production</b>'
    '<p class="icStatus">Trạng thái: <strong>ĐÃ DUYỆT</strong> — anh Đặng Minh Hoàng, Giám đốc điều hành 3M Pro Shop &amp; 3M Training Center, ngày 20/12/2026 (theo xác nhận của owner).</p>'
    '<p>Bản dựng 19/12/2026 từ file owner gửi Auto365_Hub_Phim_Cach_Nhiet_V23_R5.html, thay bản hub cũ cùng slug /phim-cach-nhiet; 20/12/2026 thêm khối 8 thẻ xe thi công (1 ca thật mới nhất mỗi hãng, lấy từ hub phim theo hãng). 20/12/2026 link hub hãng dùng URL live /phim-cach-nhiet/&lt;hãng&gt; (200 trên production).</p></div></aside>'
)
sub1('<div class="mobilebar">', EXTRA + '<div class="mobilebar">')

LEAD_JS = r"""<script id="lead-js">(function(){var qf=document.getElementById('qf'),last=null;
function show(f,t,ok){var m=f.querySelector('.msg');m.textContent=t;m.className='msg '+(ok?'ok':'err')}
function open(b){last=b;qf.hidden=false;document.body.style.overflow='hidden';qf.querySelector('[name=fullname]').focus()}
function close(){qf.hidden=true;document.body.style.overflow='';if(last)last.focus()}
document.querySelectorAll('[data-quote]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();open(b)})});
qf.querySelector('.qf__x').addEventListener('click',close);qf.addEventListener('click',function(e){if(e.target===qf)close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!qf.hidden)close()});
document.querySelectorAll('form.lead-form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();if(f['form-honey'].value)return;
var name=f.fullname.value.trim(),phone=f.phone.value.replace(/[\s.\-]/g,'');
if(!name)return show(f,'Vui lòng nhập họ tên.');
if(!/^0(3|5|7|8|9)\d{8}$/.test(phone))return show(f,'Số điện thoại chưa đúng (vd: 0365 365 365).');
if(!f.area.value.trim())return show(f,'Vui lòng nhập khu vực (tỉnh/thành, quận/huyện).');
if(!f.consent.checked)return show(f,'Vui lòng xác nhận đồng ý để Auto365 liên hệ.');
var d=new FormData(f),q=new URLSearchParams(location.search);d.delete('form-honey');
d.set('phone',phone);d.set('consent','1');d.set('form_id',f.getAttribute('data-form-id'));d.set('service','Phim cách nhiệt ô tô');d.set('source_page','Hub phim cách nhiệt ô tô');d.set('source_url',location.href);d.set('referrer',document.referrer||'');
['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid','fbclid'].forEach(function(k){d.set(k,q.get(k)||'')});
var btn=f.querySelector('button[type=submit]');btn.disabled=true;
fetch(f.action,{method:'POST',body:d}).then(function(r){return r.json()}).then(function(j){
if(j&&j.success===true){show(f,'Đã nhận thông tin. Auto365 sẽ gọi lại tư vấn. Cần gấp: gọi 0365 365 365.',true);f.reset()}else throw 0
}).catch(function(){show(f,'Chưa gửi được. Vui lòng gọi 0365 365 365 hoặc nhắn Zalo.')}).then(function(){btn.disabled=false})})})})();
(function(){if(/pages\.dev$|github\.io$|^localhost$|^127\.0\.0\.1$|^$/.test(location.hostname)){var x=document.getElementById('internal-check');if(x)x.hidden=false}})();</script>"""
sub1('</body></html>', LEAD_JS + '</body></html>')

# 9. CSS bổ sung (giữ palette gốc)
CSS = r"""
/* Dựng 19/12/2026: byline, ảnh thẻ hồ sơ, form thật, popup, icon liên hệ, duyệt nội bộ, mobile cuộn ngang */
.ln{display:block}.byline{font-size:13px;color:#aab4b8;margin:14px 0 0}
.navlinks button.pill{font-size:14px}.consult-btn{width:100%;margin-top:10px;color:var(--ink)}
.vf-cases{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.vf-case{border:1px solid var(--line);border-radius:12px;overflow:hidden;text-decoration:none;background:#fff;display:flex;flex-direction:column;color:var(--ink)}
.vf-case:hover{border-color:#b52b27}
.vf-case__img{position:relative;display:block}.vf-case__img img{display:block;aspect-ratio:16/9;object-fit:cover;width:100%;height:auto;background:#111}
.vf-case__img em{position:absolute;left:8px;bottom:8px;background:#fff;color:var(--ink);font-style:normal;font-size:12px;font-weight:600;padding:3px 8px;border-radius:6px}
.vf-case__b{padding:12px 14px;display:flex;flex-direction:column;gap:4px;flex:1}
.vf-case__k{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.03em;color:#15803d}
.vf-case__xe{font-weight:650}
.vf-case__t{font-size:14px;color:var(--muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.vf-case__f{display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:8px;font-size:12px;color:var(--muted)}
.vf-case__f strong{color:var(--red);font-size:13px}
@media(max-width:1000px){.vf-cases{grid-template-columns:repeat(2,minmax(0,1fr))}}
.consult-form .hp{position:absolute;left:-9999px}.consult-form .ck{display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:1.45}.consult-form .ck input{width:auto;margin-top:3px}.consult-form .ck a{color:#fff}.byline a{color:inherit}
.lead-form .msg{font-size:14px;font-weight:650}.consult-form .msg.ok{color:#d9f7e6}.consult-form .msg.err{color:#fff3c4}
.qf{position:fixed;inset:0;z-index:1000;background:rgba(15,17,21,.55);display:flex;align-items:center;justify-content:center;padding:12px}.qf[hidden]{display:none}
.qf__box{position:relative;width:100%;max-width:480px;max-height:calc(100vh - 24px);overflow:auto;background:#fff;border-radius:12px;padding:20px;box-shadow:0 20px 60px rgba(0,0,0,.35)}
.qf__x{position:absolute;top:8px;right:10px;width:36px;height:36px;border:0;border-radius:50%;background:#f1f3f4;font-size:22px;line-height:1;cursor:pointer;color:var(--ink)}
.qf h3{font-size:21px;letter-spacing:-.02em;margin:0 40px 6px 0}.qf p{font-size:13px;color:var(--muted);margin:0 0 12px}
.qf label{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700;margin-bottom:10px}
.qf input,.qf select{font:inherit;font-size:16px;font-weight:400;padding:10px 12px;border:1px solid #cbd2d4;border-radius:6px;width:100%;background:#fff;color:var(--ink)}
.qf .hp{position:absolute;left:-9999px}.qf .ck{flex-direction:row;gap:8px;align-items:flex-start;font-weight:400;line-height:1.45}.qf .ck input{width:auto;margin-top:3px}.qf .ck a{color:var(--red)}
.qf button[type=submit]{width:100%;min-height:46px;border:0;border-radius:6px;background:var(--red);color:#fff;font-weight:750;font-size:16px;cursor:pointer}
.lead-form button[disabled]{opacity:.6}.qf .msg.ok{color:#18794e}.qf .msg.err{color:var(--red)}
.fab{position:fixed;right:16px;bottom:20px;z-index:20;display:flex;flex-direction:column;gap:10px}
.fab a{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.fab svg{width:26px;height:26px}.fab .fab-zalo svg{width:44px;height:44px}
.fab-zalo{background:#0068ff}.fab-fb{background:#1877f2}.fab-tel{background:#34b233}
.icChk{padding:18px 0;background:#fffbea;border-top:2px dashed #d9a400;font-size:13.5px;color:#333}.icChk p{margin:6px 0 0}.icStatus strong{color:#18794e}
@media(max-width:500px){
.mobilebar .button{padding:10px 6px}.r4-proof-link span{flex:none}.icChk{padding-bottom:90px}.fab{bottom:76px;right:12px}.fab a{width:44px;height:44px}
.navlinks a.pill{display:none}
.facts,.cards,.brands,.position,.metrics,.process,.r4-four,.r4-illustrations,.proof-grid,.place-grid,.r4-three,.cargrid,.vf-cases,.credibility ol{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;gap:12px;padding-bottom:8px;scrollbar-width:thin}
.facts>*,.cards>*,.brands>*,.position>*,.metrics>*,.process>*,.r4-four>*,.r4-illustrations>*,.proof-grid>*,.place-grid>*,.r4-three>*,.vf-cases>*{flex:0 0 80%;scroll-snap-align:start;min-width:0}
.cargrid>*{flex:0 0 44%;scroll-snap-align:start}
.credibility ol{list-style:none;padding-left:0}.credibility li{flex:0 0 80%;scroll-snap-align:start;background:#fff;border:1px solid var(--line);border-radius:6px;padding:12px}
.facts,.metrics{background:none;border:0}.fact{border:1px solid var(--line)}
.metrics{gap:8px}.metric{border-radius:6px}
}
"""
sub1('</style><link href="https://auto365.vn/phim-cach-nhiet" rel="canonical"/>', CSS + '</style><link href="https://auto365.vn/phim-cach-nhiet" rel="canonical"/>')

open(out, 'w', encoding='utf-8', newline='\n').write(s)
print('ok', len(s))
