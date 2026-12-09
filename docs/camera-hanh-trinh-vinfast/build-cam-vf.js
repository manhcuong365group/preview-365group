const fs = require("fs");
const R = require("path").join(__dirname, "../../auto365/").split(String.fromCharCode(92)).join("/");
const src = fs.readFileSync(R + "phim-cach-nhiet-o-to/vinfast/index.html", "utf8").replace(/\r\n/g, "\n");
for (const m of ["vf3","vf5","vf6","vf7","vf8","vf9"]) fs.copyFileSync(R+"phim-cach-nhiet-o-to/vinfast/hinh/m/m-"+m+".webp", R+"camera-hanh-trinh-vinfast/hinh/m-"+m+".webp");
const css = src.match(/<style>[\s\S]*?<\/style>\n<style id="vf-tap">[\s\S]*?<\/style>/)[0];
let branch = src.match(/<section class="vf-sec" id="chi-nhanh">[\s\S]*?<\/div><\/section>\n/)[0];
if(!branch.includes('8:30 – 18:30, tất cả các ngày'))throw new Error('branch hours');
branch = branch.split('8:30 – 18:30, tất cả các ngày').join('08:30 – 18:30, T2–T7 (Chủ nhật nghỉ)');
branch = branch.replace(/xem mẫu phim 3M thực tế, đo thử trên kính xe VinFast trước khi chọn/, "xem camera thực tế và để kỹ thuật viên tư vấn vị trí lắp trên xe VinFast")
  .replace(/<small>Phim cách nhiệt 3M<\/small><b>0365 365 365<\/b>/, "<small>Camera hành trình</small><b>0365 365 911</b>")
  .replace(/tel:0365365365/g, "tel:0365365911").replace(/zalo\.me\/0365365365/g, "zalo.me/0365365911")
  .replace(/Điện tử 3M, tra theo biển số/, "Chính hãng theo từng mẫu camera");
for (const [a, b] of [["</em> gần bạn</h2>", "</em> theo tỉnh, thành</h2>"], ["chi nhánh gần bạn để xem camera", "chi nhánh gần nhất với khu vực để xem camera"]]) {
  if (branch.split(a).length !== 2) throw new Error("branch wording: " + a);
  branch = branch.replace(a, b);
}
const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const T = "https://auto365.vn/uploads/images/thumbnails/600x600xcrop/";

// models: [name, key, img, hasCase]
const MODELS = [["VF 2","VF2","m-vf2"],["VF 3","VF3","m-vf3"],["VF 5","VF5","m-vf5"],["VF 6","VF6","m-vf6"],["VF 7","VF7","m-vf7"],["VF 8","VF8","m-vf8"],["VF 9","VF9","m-vf9"],["Limo Green","Limo","m-limo-green"],["Minio Green","Minio","m-minio-green"],["Herio Green","Herio","m-herio-green"],["Nerio Green","Nerio","m-nerio-green"],["VF MPV 7","MPV7","m-vf-mpv-7"],["VF Wild","Wild","m-vf-wild"],["EC Van","ECVan","m-ec-van"]];

// products: [name, price, slug, img, brand, top, note]
const P = [
 ["70mai A510","2.690.000","camera-hanh-trinh-70mai-a510","products/camera-hanh-trinh-70mai-a510-1793001016.webp","70mai",1,"Đã lắp trên VF3, VF5"],
 ["70mai 4K A810 Lite","2.790.000","camera-hanh-trinh-70mai-4k-a810-lite","products/auto365vn-camera-hanh-trinh-70mai-4k-a810-lite-11jpg-img_6a1aa781334ab3.43724906_auto365vn-1780131713-0.jpg.webp","70mai",1,"Đã lắp trên VF3, VF8"],
 ["Vietmap TS-2K Lite","3.290.000","camera-hanh-trinh-vietmap-ts-2k-lite","product/VIETMAP/vietmap-ts-2k-lite/vietmap-ts-2k-lite-1.jpg.webp","vietmap",1,"Đã lắp trên VF3"],
 ["70mai A410 Neo","1.990.000","camera-hanh-trinh-70mai-a410-neo","products/70mai-a410neo-auto365-1792382656.webp","70mai",1,""],
 ["70mai A210","1.690.000","camera-hanh-trinh-70mai-a210","products/auto365vn-anh-dai-dien-img_6a67310c4aa3f7.64974820.jpg.webp","70mai",0,"Đã lắp trên VF3"],
 ["70mai A900","3.990.000","camera-hanh-trinh-70mai-a900","products/70mai/camera-hanh-trinh-70mai-a900-01-20261107.png.webp","70mai",0,""],
 ["70mai A900 Ultra","6.990.000","camera-hanh-trinh-70mai-a900-ultra","products/70mai/camera-hanh-trinh-70mai-a900-ultra-01-20261107.png.webp","70mai",0,""],
 ["70mai 4K A810S","4.690.000","camera-hanh-trinh-70mai-4k-a810s","products/auto365vn-a810spng-img_6985b30ccab317.96897457_auto365vn-1770369804-0.png.webp","70mai",0,""],
 ["70mai Omni X800 4K","5.990.000","camera-hanh-trinh-70mai-omni-x800","products/70mai-omni-x800-auto365-1-1792380706.webp","70mai",0,""],
 ["70mai T400","3.890.000","camera-hanh-trinh-70mai-t400","products/70mai/camera-hanh-trinh-70mai-t400-01-20261107.png.webp","70mai",0,"Đã lắp trên VF6, Limo Green"],
 ["70mai N500 lắp ẩn theo xe","2.790.000","camera-hanh-trinh-70mai-n500","products/70mai/camera-hanh-trinh-70mai-n500-01-20261107.png.webp","70mai",0,""],
 ["70mai S410 dạng gương","2.990.000","camera-hanh-trinh-70mai-s410-dang-guong","products/camera-hanh-trinh-70mai-s410-auto365-1792052514.webp","70mai",0,""],
 ["70mai M310 Plus 4K","2.100.000","camera-hanh-trinh-70mai-m310-plus-4k","products/70mai/camera-hanh-trinh-70mai-m310-plus-4k-01-20261107.png.webp","70mai",0,""],
 ["Vietmap TS-5K","5.590.000","camera-hanh-trinh-vietmap-ts-5k","product/VIETMAP/vietmap-ts-5k/vietmap-ts-5k-1.webp","vietmap",0,""],
 ["Vietmap R440 (gương)","3.990.000","camera-hanh-trinh-vietmap-r440","product/camera-hanh-trinh/vietmap/vietmap-r440/camera-hanh-trinh-vietmap-r440.jpg.webp","vietmap",0,"Đã lắp trên VF2, EC Van"],
 ["Vietmap S860","4.590.000","camera-hanh-trinh-vietmap-s860","product/camera-hanh-trinh/vietmap/vietmap-s860/vietmap-s860.jpg.webp","vietmap",0,""],
 ["Vietmap SpeedMap M2","8.980.000","vietmap-speedmap-m2","product/SpeedMap-M2/camera-hanh-trinh-m2-10.jpg.webp","vietmap",0,"Đã lắp trên VF6"],
 ["Yuemi Q5","3.900.000","camera-hanh-trinh-yuemi-q5","products/auto365vn-camera-hanh-trinh-yuemi-q5-6jpg-img_6a460e15b4cb90.14940603_auto365vn-1782976021-0.jpg.webp","khac",0,"Đã lắp trên Limo Green"],
];
const nTop = P.filter(p => p[5]).length, n70 = P.filter(p => p[4]=="70mai").length, nVm = P.filter(p => p[4]=="vietmap").length, nK = P.filter(p => p[4]=="khac").length;

// cases: [model key, title, cam, slug, img]
const N = "https://auto365.vn/uploads/images/news/";
const PV = P.filter(x => /^Đã lắp trên/.test(x[6]));
const C = [
 ["VF8","VinFast VF 8 2026 lắp camera 70mai 4K A810 Lite trước – sau","70mai 4K A810 Lite","vinfast-vf-8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau","vinfast-vf8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau-6.webp"],
 ["VF3","VinFast VF 3 Eco 2025 lắp camera hành trình 70mai A510","70mai A510","vinfast-vf-3-eco-2025-lap-camera-hanh-trinh-70mai-a510","vinfast-vf-3-eco-2025-lap-camera-hanh-trinh-70mai-a510-1791189586.webp"],
 ["VF5","VinFast VF 5 Plus 2025 lắp camera hành trình 70mai A510","70mai A510","vinfast-vf-5-2025-plus-lap-camera-hanh-trinh-70mai-a510","auto365vn-vinfast-vf-5-2025-plus-lap-camera-hanh-trinh-70mai-a510-img_6aa36c4cb26165.29973289.webp"],
 ["VF6","VinFast VF 6 Base 2025 lắp camera Vietmap SpeedMap M2","Vietmap SpeedMap M2","vinfast-vf6-2025-base-lap-camera-hanh-trinh-vietmap-speedmap-m2","vinfast-vf6-2025-base-lap-vietmap-speedmap-m2-1790663264.webp"],
 ["VF3","VinFast VF 3 lắp camera hành trình 70mai 4K A810 Lite","70mai 4K A810 Lite","vinfast-vf3-lap-camera-hanh-trinh-70mai-4k-a810-lite","auto365vn-vinfast-vf3-lap-camera-hanh-trinh-70mai-4k-a810-lite-truoc-sau-1-img_6aacae82b04da8.09607117.webp"],
 ["VF3","VinFast VF 3 Plus 2026 lắp camera Vietmap TS-2K Lite","Vietmap TS-2K Lite","vinfast-vf-3-plus-2026-lap-camera-hanh-trinh-vietmap-ts-2k-lite","vinfast-vf-3-plus-2026-lap-camera-hanh-trinh-vietmap-ts-2k-l.webp"],
 ["VF2","VinFast VF 2 2026 lắp camera hành trình Vietmap R440","Vietmap R440","vinfast-vf2-2026-lap-camera-hanh-trinh-vietmap-r440","vinfast-vf2-2026-lap-camera-hanh-trinh-vietmap-r440-1793935862.webp"],
 ["Limo","VinFast Limo Green 2025 lắp camera 70mai T400 set","70mai T400","vinfast-limo-green-2025-lap-camera-hanh-trinh-70mai-t400-set","auto365vn-vinfast-limo-green-2025-lap-camera-hanh-trinh-70mai-t400-set-7-img_6aa2299c27fe86.34979951.webp"],
 ["VF3","VinFast VF 3 Plus 2026 lắp camera 70mai A210 trước – sau","70mai A210","vinfast-vf-3-plus-2026-lap-camera-hanh-trinh-70mai-a210-truoc-sau","vinfast-vf-3-plus-2026-lap-camera-hanh-trinh-70mai-a210-truo.webp"],
 ["VF3","VinFast VF 3 Eco 2024 lắp camera hành trình 70mai A500S","70mai A500S","vinfast-vf-3-eco-2024-lap-camera-hanh-trinh-70mai-a500s","vinfast-vf-3-eco-2024-lap-camera-hanh-trinh-70mai-a500s-truo-1791360815.webp"],
 ["ECVan","VinFast EC Van 2026 lắp camera hành trình Vietmap R440","Vietmap R440","vinfast-ec-van-lap-vietmap-r440","../pages/auto365vn-vinfast-ec-van-lap-vietmap-r440-tai-auto365-img_6aa10dfb19baa1.62526529.webp"],
 ["Limo","VinFast Limo Green 2025 lắp camera hành trình Yuemi Q5","Yuemi Q5","vinfast-limo-green-2025-lap-camera-hanh-trinh-yuemi-q5","vinfast-limo-green-2025-lap-camera-hanh-trinh-yuemi-q5-6-1791867449.webp"],
];
const caseKeys = new Set(C.map(c => c[0]));
const mname = k => "VinFast " + MODELS.find(m => m[1]==k)[0];

const V = [["wvhlW-YCBfQ","Mitsubishi Xpander 2024 lắp 70mai A510 – vì sao cần thêm camera sau?"],["56hFUf3zDfg","Kia Carens lắp 70mai A810 Lite – ghi trước và sau có ích gì?"],["8FqgjMdmfTo","Đánh giá 70mai A510: cảm biến Sony STARVIS 2, kết nối ứng dụng"]];

const FAQ = [
 ["Lắp camera hành trình có ảnh hưởng hệ thống điện xe VinFast không?","Kỹ thuật viên đi dây âm theo nẹp trần và trụ A, kiểm tra phương án cấp nguồn theo phiên bản xe trước khi lắp. Với xe có camera, cảm biến hỗ trợ lái sau gương, vị trí gắn camera hành trình được chọn để không che vùng quan sát của cụm cảm biến. Chủ xe nên hỏi thêm đại lý VinFast về chính sách bảo hành của xe mình."],
 ["Nên chọn camera 1 kênh hay 2 kênh cho VinFast?","Camera 1 kênh ghi hình phía trước, phù hợp xe đi phố hằng ngày. Camera 2 kênh ghi cả trước và sau, phù hợp xe đi nhiều, hay đỗ ngoài đường hoặc cần bằng chứng khi bị va chạm từ phía sau. Kỹ thuật viên tư vấn theo dòng xe và nhu cầu thực tế."],
 ["Camera có ghi hình khi xe VinFast đã tắt máy không?","Có, nếu camera hỗ trợ chế độ giám sát đỗ xe (Parking Mode) và được lắp kèm bộ kit nguồn. Parking Mode vẫn tiêu thụ điện. Kit phù hợp có thể ngắt cấp điện cho camera tại ngưỡng cài đặt để hạn chế xả sâu nguồn phụ. Kỹ thuật viên xác nhận thiết bị, điều kiện và bảo hành theo đúng phiên bản xe. Chi phí kit báo riêng theo xe. Tham khảo: hướng dẫn kit nguồn 70mai UP04 (70mai.com)."],
 ["Giá camera hành trình cho xe VinFast bao nhiêu?","Giá thiết bị niêm yết trên auto365.vn từ 1.690.000đ (70mai A210). Các mẫu đã lắp trên xe VinFast: 70mai A510 2.690.000đ, 70mai 4K A810 Lite 2.790.000đ, Vietmap TS-2K Lite 3.290.000đ, 70mai T400 3.890.000đ, Yuemi Q5 3.900.000đ, Vietmap R440 3.990.000đ, Vietmap SpeedMap M2 8.980.000đ. Đây là giá thiết bị; công lắp và phụ kiện (kit Parking Mode, thẻ nhớ) báo theo xe khi tư vấn."],
 ["Lắp camera hành trình cho VinFast ở đâu?","Chủ xe có thể đến Auto365.vn – Trụ Sở Chính, số 4/4/1/7 Đường Số 3, Phường Hiệp Bình, TP. Hồ Chí Minh (08:30–18:30 thứ Hai đến thứ Bảy, Chủ nhật nghỉ) hoặc tìm chi nhánh Auto365 theo tỉnh/thành. Hotline camera hành trình: 0365 365 911."],
];

const ld = {"@context":"https://schema.org","@graph":[
 {"@type":"WebPage","name":"Lắp camera hành trình cho xe VinFast","url":"https://auto365.vn/camera-hanh-trinh/vinfast","inLanguage":"vi","datePublished":"2026-12-03","dateModified":"2026-12-08","lastReviewed":"2026-12-08","reviewedBy":{"@type":"Person","@id":"https://auto365.vn/tac-gia/nguyen-quang-dao#person","name":"Nguyễn Quang Đạo","url":"https://auto365.vn/tac-gia/nguyen-quang-dao","jobTitle":"Giám đốc điều hành Auto365.vn – Trụ sở chính"},"publisher":{"@type":"Organization","@id":"https://auto365.vn/#organization","name":"Auto365","url":"https://auto365.vn/"}},
 {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Trang chủ","item":"https://auto365.vn/"},{"@type":"ListItem","position":2,"name":"Camera hành trình ô tô","item":"https://auto365.vn/camera-hanh-trinh"},{"@type":"ListItem","position":3,"name":"VinFast","item":"https://auto365.vn/camera-hanh-trinh/vinfast"}]},
 {"@type":"Service","@id":"https://auto365.vn/camera-hanh-trinh/vinfast#service","url":"https://auto365.vn/camera-hanh-trinh/vinfast","mainEntityOfPage":{"@id":"https://auto365.vn/camera-hanh-trinh/vinfast"},"name":"Lắp camera hành trình cho xe VinFast","serviceType":"Lắp đặt camera hành trình ô tô","areaServed":"VN","provider":{"@type":["AutoRepair","Organization"],"@id":"https://auto365.vn/#organization","name":"Auto365","url":"https://auto365.vn/","telephone":"+84365365911"},
  "hasOfferCatalog":{"@type":"OfferCatalog","name":"Camera hành trình cho VinFast","itemListElement":PV.filter(p=>C.some(c=>p[0]===c[2]||p[0].startsWith(c[2]+" "))).map(p=>({"@type":"Offer","price":p[1].replace(/\./g,""),"priceCurrency":"VND","url":"https://auto365.vn/"+p[2],"itemOffered":{"@type":"Product","name":"Camera hành trình "+p[0],"image":T+p[3]}}))}},
 {"@type":"FAQPage","mainEntity":FAQ.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}}))}
]};

const extraCss = `<style id="cam-vf">
.vf-pr-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr))}
@media(max-width:600px){.vf-pr-g{grid-template-columns:1fr 1fr;gap:8px}.vf-pr{padding:8px}.vf-pr b{font-size:13px}.vf-pr__p{flex-direction:column;align-items:flex-start};gap:12px;margin-top:14px}
.vf-pr{border:1px solid var(--line);border-radius:12px;background:#fff;padding:12px;display:flex;flex-direction:column;text-decoration:none;transition:border-color .15s,box-shadow .15s}
.vf-pr:hover{border-color:#c9ccd3;box-shadow:0 6px 18px rgba(20,22,27,.06)}
.vf-pr[hidden]{display:none}
.vf-pr__im{aspect-ratio:1/1;background:var(--bg);border-radius:8px;overflow:hidden;margin-bottom:10px}
.vf-pr__im img{width:100%;height:100%;object-fit:contain}
.vf-pr b{font-size:14px;font-weight:600;line-height:1.35}
.vf-pr__n{font-size:12px;color:var(--mut);margin-top:4px;min-height:1.5em}
.vf-pr__p{margin-top:auto;padding-top:8px;display:flex;align-items:baseline;justify-content:space-between;gap:6px}
.vf-pr__p strong{font-size:16px;font-weight:600}
.vf-pr__p span{font-size:12px;color:var(--red);font-weight:500}
.vf-pr-note{font-size:12px;color:var(--mut);margin:10px 0 0}
.vf-cam-hero .vf-ico li span{white-space:nowrap}
.vf-quote--hero{background:#fff;border-radius:14px;padding:18px;box-shadow:0 12px 32px rgba(20,22,27,.12);color:var(--ink)}
.vf-quote--hero h2{font-size:18px;margin:0 0 4px;font-weight:600}
.vf-quote--hero p{font-size:13px;color:var(--mut);margin:0 0 10px}
.vf-quote--hero .vf-in{margin-bottom:8px}
.vf-quote--hero .vf-ck{font-size:12px}
.vf-quote--hero .vf-btn{width:100%;justify-content:center}
.vf-hero__in.vf-cam{align-items:start}
.vf-cam-pick{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:20px;align-items:start}.vf-cam-pick>div{min-width:0}@media(max-width:960px){.vf-cam-pick{grid-template-columns:1fr}}.vf-side{position:sticky;top:80px;display:flex;flex-direction:column;gap:12px}.vf-side .vf-quote--hero{position:static}@media(max-width:960px){.vf-side{position:static}}.vf-sel{background:#fff;border:1px solid var(--line,#e5e7eb);border-radius:14px;padding:14px 16px;font-size:14px}.vf-sel__h{display:flex;align-items:center;gap:10px;margin-bottom:10px}.vf-sel__h img{width:80px;height:auto}.vf-sel__h b{font-size:17px;font-weight:600}.vf-sel__h small{display:block;color:var(--mut);font-size:12px}.vf-sel h3{font-size:13px;font-weight:600;margin:10px 0 6px;color:var(--ink)}.vf-sel p{margin:0;color:var(--mut);font-size:13px}.vf-sel__pr{display:flex;gap:10px;align-items:center;padding:6px 0;border-top:1px dashed var(--line,#e5e7eb);color:var(--ink);text-decoration:none}.vf-sel__pr img{width:48px;height:48px;object-fit:contain;border-radius:6px;background:#f6f7f8;flex:none}.vf-sel__pr span{flex:1;font-size:13px;line-height:1.3}.vf-sel__pr strong{font-size:13px;color:var(--red,#d71920);font-weight:600;white-space:nowrap}.vf-sel__pr:hover span{color:var(--red,#d71920)}.vf-sel ul{margin:0;padding:0;list-style:none}.vf-sel li{padding:5px 0;font-size:13px}.vf-sel li a{color:var(--ink)}.vf-sel__note{margin-top:8px!important;font-size:12px!important}.vf-sec{padding:8px 0!important}.vf-sec .vf-h2{padding-top:10px!important;margin-bottom:4px!important}.vf-sec .vf-sub{margin-bottom:10px!important}.vf-cx-more{display:flex;margin:12px auto 0;border:1px solid #c9ccd2!important;color:var(--ink)!important;background:#fff!important}.vf-cx-more[hidden]{display:none}.vf-w3{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.vf-w3>div{background:#fff;border:1px solid var(--line,#e5e7eb);border-radius:14px;padding:20px 18px;display:flex;flex-direction:column;gap:6px}.vf-w3i{width:44px;height:44px;border-radius:50%;background:#fdeeee;color:var(--red,#d71920);display:grid;place-items:center;margin-bottom:6px}.vf-w3i svg{width:22px;height:22px}.vf-w3 b{font-size:16px;font-weight:600;line-height:1.3}.vf-w3 p{margin:0;font-size:14px;line-height:1.55;color:var(--mut)}.vf-w3 a{margin-top:auto;padding-top:8px;font-size:13px;font-weight:600;color:var(--ink);text-decoration:none}.vf-w3 a:hover{color:var(--red,#d71920)}@media(max-width:960px){.vf-w3{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.vf-w3{gap:10px}.vf-w3>div{padding:14px}.vf-w3 b{font-size:15px}.vf-w3 p{font-size:13px}}.vf-cam-pick{grid-template-columns:minmax(0,1fr) 440px!important}.vf-lf-g{display:grid;grid-template-columns:1fr 1fr;gap:10px 12px;margin-bottom:10px}.vf-lf-f{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600;color:var(--ink);min-width:0}.vf-lf-l{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vf-lf-l i{font-style:normal;font-weight:400;color:var(--mut)}.vf-lf .vf-ck{display:flex;gap:8px;align-items:flex-start;font-size:13px!important;line-height:1.45}.vf-lf .vf-ck input{margin-top:3px;flex:none}.vf-lf .vf-ck span{display:inline}.vf-lf .vf-in:focus{outline:none;border-color:#d71920;box-shadow:0 0 0 3px rgba(215,25,32,.12)}.vf-lf-f .vf-in{margin:0!important;width:100%;font-weight:400}.vf-lf-full{grid-column:1/-1}.vf-lf textarea{resize:vertical;font:inherit}.vf-lf-ins{font-size:12px!important;margin:6px 0 10px!important}.vf-lf-ins a{color:var(--ink);font-weight:600}@media(max-width:960px){.vf-cam-pick{grid-template-columns:1fr!important}}@media(max-width:400px){.vf-lf-g{grid-template-columns:1fr}}@media(min-width:961px){.vf-cam-pick{align-items:stretch!important}.vf-cam-pick .vf-side{position:static;height:100%}.vf-cam-pick .vf-lf{height:100%;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between}}@media(max-width:900px){#kiem-tra .vf-chk{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;margin-right:-16px;padding-right:16px}#kiem-tra .vf-chk::-webkit-scrollbar{display:none}#kiem-tra .vf-chk li{flex:0 0 72%;scroll-snap-align:start}#kiem-tra .vf-chk b{white-space:normal}}@media(max-width:900px){.vf-w3{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-right:-16px;padding-right:16px}.vf-w3::-webkit-scrollbar,#vf-cases::-webkit-scrollbar{display:none}.vf-w3>div{flex:0 0 72%;scroll-snap-align:start}#vf-cases{display:grid!important;grid-template-columns:none!important;grid-template-rows:auto auto;grid-auto-flow:column;grid-auto-columns:46%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-right:-16px;padding-right:16px}}#kiem-tra .vf-chk li{padding:0!important;overflow:hidden}#kiem-tra .vf-chk li img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;background:#f3f4f6}#kiem-tra .vf-chk li b{margin:10px 14px 4px}#kiem-tra .vf-chk li span{display:block;padding:0 14px 12px}.vf-w6{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.vf-w6>article{background:#fff;border:1px solid var(--line,#e5e7eb);border-radius:12px;overflow:hidden;display:flex;flex-direction:column}.vf-w6m{display:block;position:relative;aspect-ratio:4/3;overflow:hidden;background:#f3f4f6}.vf-w6m img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover}.vf-w6>article>div{padding:16px 18px 18px;display:flex;flex-direction:column;gap:6px;flex:1}.vf-w6 h3{font-size:15px;margin:0;line-height:1.35}.vf-w6 p{margin:0;font-size:13px;line-height:1.55;color:var(--mut)}.vf-w6 a{margin-top:auto;padding-top:6px;font-size:13px;font-weight:600;color:var(--ink)}@media(max-width:900px){.vf-w6{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-right:-16px;padding-right:16px;gap:12px}.vf-w6::-webkit-scrollbar{display:none}.vf-w6>article{flex:0 0 78%;scroll-snap-align:start}}.vf-w3>div{display:grid!important;grid-template-columns:44px 1fr;column-gap:12px;row-gap:8px;align-items:center;align-content:start}.vf-w3>div>.vf-w3i{margin:0!important}.vf-w3>div>p,.vf-w3>div>a{grid-column:1/-1}.vf-cta{display:flex;align-items:center;justify-content:space-between;gap:16px;background:#fff;border:1px solid var(--line,#e5e7eb);border-left:4px solid var(--red,#d71920);border-radius:12px;padding:16px 20px}.vf-cta b{display:block;font-size:16px;font-weight:600}.vf-cta span{font-size:13px;color:var(--mut)}.vf-cta__b{display:flex;gap:8px;flex-wrap:wrap}.vf-cta__b .vf-btn{white-space:nowrap}.vf-cta__b .vf-btn--ghost{background:#fff!important;color:var(--ink)!important;border:1px solid #b9bdc4!important}@media(max-width:760px){.vf-cta{flex-direction:column;align-items:stretch}.vf-cta__b .vf-btn{flex:1;justify-content:center}}.vf-end{display:grid;grid-template-columns:minmax(0,1fr) 440px;gap:28px;align-items:center;background:#f3f4f6;border-radius:16px;padding:24px}.vf-end__tx p{color:var(--mut);font-size:14px;margin:0 0 12px}.vf-end__tx ul{margin:0 0 16px;padding:0;list-style:none}.vf-end__tx li{padding:4px 0 4px 24px;position:relative;font-size:14px}.vf-end__tx li:before{content:'✓';position:absolute;left:0;color:var(--red,#d71920);font-weight:700}.vf-end .vf-quote--hero{position:static}@media(max-width:960px){.vf-end{grid-template-columns:1fr;padding:16px}}.vf-qm{position:fixed;inset:0;z-index:1000;background:rgba(15,17,21,.55);display:flex;align-items:center;justify-content:center;padding:16px}.vf-qm[hidden]{display:none}.vf-qm__box{position:relative;width:100%;max-width:480px;max-height:calc(100vh - 32px);overflow:auto;border-radius:14px}.vf-qm .vf-quote--hero{position:static;height:auto!important;margin:0;display:block!important}.vf-qm__x{position:absolute;top:8px;right:10px;z-index:2;width:34px;height:34px;border:0;border-radius:50%;background:#f3f4f6;font-size:22px;line-height:1;cursor:pointer;color:var(--ink)}.vf-qm h2{padding-right:36px}.vf-cta--end{padding:20px 24px;background:#f3f4f6;border-color:#f3f4f6}.vf-cta--end b{font-size:18px}.vf-upd{font-size:12px!important;color:var(--mut);margin:-4px 0 12px!important}.vf-pt-w{overflow-x:auto;border:1px solid var(--line,#e5e7eb);border-radius:12px;background:#fff}.vf-pt{width:100%;border-collapse:collapse;font-size:14px}.vf-pt th{text-align:left;font-weight:600;font-size:13px;color:var(--mut);background:#f7f7f8;padding:10px 14px}.vf-pt td{padding:8px 14px;border-top:1px solid var(--line,#e5e7eb);vertical-align:middle}.vf-pt td:last-child,.vf-pt th:last-child{text-align:right;white-space:nowrap}.vf-pt td b{color:var(--red,#d71920);font-weight:600}.vf-pt a{display:flex;align-items:center;gap:10px;color:var(--ink);text-decoration:none;font-weight:500}.vf-pt a:hover{color:var(--red,#d71920)}.vf-pt img{width:44px;height:44px;object-fit:contain;border-radius:6px;background:#f6f7f8;flex:none}.vf-pt-cta{margin-top:12px}@media(max-width:600px){.vf-pt{font-size:13px}.vf-pt td,.vf-pt th{padding:8px 10px}.vf-pt img{width:36px;height:36px}.vf-pt td:nth-child(2){font-size:12px;color:var(--mut)}}.vf-case__p{font-size:13px;color:var(--mut)}.vf-case__p b{color:var(--red,#d71920);font-weight:600}.vf-case__f{flex-wrap:wrap;row-gap:4px}.vf-case__p{flex:0 0 100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vf-case__f strong{white-space:nowrap}@media(min-width:901px){.vf-hero__in{grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;gap:32px!important;align-items:center}.vf-hero__tx p{max-width:none!important}}.vf-case__loc{display:block;font-size:12px;color:var(--mut);margin-top:4px}.vf-gdw{margin-bottom:12px}.vf-gdw__h{margin-bottom:10px}.vf-gdw__h .vf-h2{margin-bottom:4px}.vf-gdw__h .vf-sub{display:block;margin:0 0 6px}.vf-gd>summary{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:14px 16px;cursor:pointer;list-style:none}.vf-gd>summary::-webkit-details-marker{display:none}.vf-gd>summary b{font-weight:600}.vf-gd>summary span{flex:1 1 auto;color:var(--mut);font-size:14px;min-width:0}.vf-gd>summary em{font-style:normal;font-size:13px;background:#f3f4f6;border-radius:999px;padding:3px 10px;white-space:nowrap}.vf-gd>summary i{font-style:normal;font-size:13px;font-weight:500;color:var(--red,#d71920);white-space:nowrap;border:1px solid currentColor;border-radius:999px;padding:4px 12px}.vf-gd>summary i:after{content:'Xem chi tiết ↓'}.vf-gd[open]>summary i:after{content:'Thu gọn ↑'}.vf-gd[open]>summary{padding-bottom:8px}.vf-gd>summary:focus-visible{outline:2px solid var(--red,#d71920);outline-offset:2px;border-radius:12px}
.vf-gdw>summary{display:flex;align-items:center;justify-content:space-between;gap:16px;cursor:pointer;list-style:none}.vf-gdw>summary::-webkit-details-marker{display:none}.vf-gdw>summary .vf-h2{margin-bottom:4px}.vf-gdw>summary .vf-sub{display:block;margin:0}.vf-gdw>summary i{font-style:normal;font-size:14px;font-weight:500;color:var(--red,#d71920);white-space:nowrap;border:1px solid currentColor;border-radius:999px;padding:6px 14px}.vf-gdw>summary i:after{content:'Xem chi tiết ↓'}.vf-gdw[open]>summary i:after{content:'Thu gọn ↑'}.vf-gdw__t{display:block;min-width:0}.vf-gdw__src{font-size:14px;margin:0 0 12px}.vf-gdw__src a{color:var(--red,#d71920)}.vf-gd{scroll-margin-top:90px}.vf-gdw>summary .vf-h2{margin:0 0 4px}.vf-gdw[open]>summary{margin-bottom:12px}.vf-gdw>.vf-sub{margin:0 0 10px}.vf-gds{display:grid;gap:10px;grid-template-columns:minmax(0,1fr);align-items:start}@media(max-width:900px){.vf-gd{scroll-snap-align:start}.vf-gdw>summary{align-items:flex-start;flex-direction:column;gap:8px}}.vf-gd__h{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;padding:14px 16px 8px}.vf-gd__h span{flex:1 1 auto}.vf-gd{border:1px solid var(--line,#e5e7eb);border-radius:12px;background:#fff}.vf-gd.is-on{border-color:var(--red,#d71920)}.vf-gd__h b{font-weight:600}.vf-gd__h span{color:var(--mut);font-size:14px}.vf-gd__h em{font-style:normal;font-size:13px;background:#f3f4f6;border-radius:999px;padding:3px 10px;white-space:nowrap}.vf-gd__b{padding:0 16px 14px;font-size:14px}.vf-gd__b p{margin:0 0 8px}.vf-gd__b ul{margin:0 0 8px;padding-left:18px}.vf-gd__b li{margin:2px 0}.vf-gd__b a{color:var(--red,#d71920)}.vf-gd__no{color:var(--mut)}.vf-vid{position:relative}.vf-vid__tag{position:absolute;top:8px;left:8px;z-index:2;background:rgba(17,17,17,.75);color:#fff;font-style:normal;font-size:11px;padding:3px 8px;border-radius:999px}.vf-gt-w{overflow-x:auto;border:1px solid var(--line,#e5e7eb);border-radius:12px;background:#fff}.vf-gt{width:100%;border-collapse:collapse;font-size:14px;min-width:720px}.vf-gt th,.vf-gt td{text-align:left;vertical-align:top;padding:10px 14px;border-top:1px solid var(--line,#e5e7eb)}.vf-gt thead th{border-top:0;background:#f7f7f8;font-size:13px;font-weight:600;color:var(--mut)}.vf-gt tbody th{font-weight:600;white-space:nowrap}.vf-gt td:nth-child(2){white-space:nowrap}.vf-gt td:nth-child(3){color:var(--mut);font-size:13px}.vf-gt td:last-child{font-size:13px}.vf-gt a{color:var(--red,#d71920)}.vf-gt tr.is-on{background:#fff4f4}.vf-gt tr.is-on th{color:var(--red,#d71920)}@media(max-width:600px){.vf-gt{font-size:13px;min-width:0}.vf-gt-w{border:0;background:none;overflow:visible}.vf-gt,.vf-gt tbody{display:block}.vf-gt thead{display:none}.vf-gt tbody{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px}.vf-gt tr{display:block;flex:0 0 80%;scroll-snap-align:start;padding:12px;border:1px solid var(--line,#e5e7eb);border-radius:12px;background:#fff}.vf-gt th,.vf-gt td{display:block;border:0;padding:2px 0;white-space:normal!important}.vf-gt tbody th{font-size:15px}.vf-gt td:nth-child(2):before{content:"Số kênh gợi ý: ";color:var(--mut)}}.vf-cx-empty a{color:var(--red,#d71920)}.vf-cx-note{font-size:13px;color:var(--mut);margin:12px 0 0}.vf-cx-note a{color:var(--red,#d71920);font-weight:500}.vf-cam-fig{margin:0}.vf-cam-fig img{width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;object-position:center 60%;border-radius:14px}@media(min-width:961px){.vf-cam-hero .vf-hero__in{grid-template-columns:1.15fr .85fr;gap:40px}}.vf-quote--hero{margin-top:0;position:sticky;top:80px;border:1px solid var(--line,#e5e7eb);box-shadow:0 6px 20px rgba(20,22,27,.08)}@media(min-width:961px){.vf-cam-pick #vf-models{grid-auto-flow:row!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;grid-auto-columns:auto!important;overflow:visible!important}}@media(max-width:960px){.vf-quote--hero{position:static}}.vf-cam-fig figcaption{font-size:12px;color:var(--mut);margin-top:6px}
@media(max-width:960px){.vf-hero__in.vf-cam{grid-template-columns:1fr}}
/* UI 09/12b – chỉ giao diện (FAQ accordion gọn có mũi tên; ca thực tế 1 hàng cuộn ngang ở mobile, không cắt chữ giá); không đổi nội dung */
.vf-faq summary{display:flex;align-items:center;min-height:48px;padding:10px 44px 10px 14px}
.vf-faq summary:after,.vf-faq details[open] summary:after{content:"";right:18px;top:50%;width:8px;height:8px;margin-top:-7px;border-right:2px solid var(--red,#d71920);border-bottom:2px solid var(--red,#d71920);transform:rotate(45deg);transition:transform .18s ease;font-size:0}
.vf-faq details[open] summary:after{transform:rotate(-135deg);margin-top:-2px}
.vf-faq summary:focus-visible{outline:2px solid var(--red,#d71920);outline-offset:2px;border-radius:8px}
@media(max-width:600px){#vf-cases{grid-template-rows:none!important;grid-auto-columns:76%!important;gap:10px!important}
#vf-cases .vf-case__b{padding:10px 12px}
#vf-cases .vf-case__t{font-size:13px}
#vf-cases .vf-case__p{white-space:normal;overflow:visible}}
@media(prefers-reduced-motion:reduce){.vf-faq summary:after{transition:none}}
</style>`;

const models = MODELS.map(([n,k,img]) => `<button type="button" class="vf-model" data-name="${n}" data-m="${k}" aria-pressed="${k=="VF8"}">${caseKeys.has(k)?"<i>Đã lắp camera</i>":""}<img src="hinh/${img}.webp" alt="VinFast ${n}" loading="lazy" width="300" height="200"><span><b>${n}</b></span></button>`).join("");
const prods = P.map(([n,p,s,img,b,top,note]) => `<a class="vf-pr" data-b="${b}" data-top="${top}" href="https://auto365.vn/${s}" target="_blank" rel="noopener"${top?"":" hidden"}><span class="vf-pr__im"><img src="${T}${img}" alt="Camera hành trình ${esc(n)}" loading="lazy" width="600" height="600"></span><b>${n}</b><span class="vf-pr__n">${note}</span><span class="vf-pr__p"><strong>${p}đ</strong><span>Xem chi tiết →</span></span></a>`).join("\n  ");
const camP = cam => PV.find(x => x[0]===cam || x[0].startsWith(cam+" "));
const CD = {
"vinfast-vf-8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau":"Đăng 24/11/2026",
"vinfast-vf-3-eco-2025-lap-camera-hanh-trinh-70mai-a510":"Đăng 05/10/2026",
"vinfast-vf-5-2025-plus-lap-camera-hanh-trinh-70mai-a510":"Lắp 20/08/2026",
"vinfast-vf6-2025-base-lap-camera-hanh-trinh-vietmap-speedmap-m2":"Đăng 29/09/2026",
"vinfast-vf3-lap-camera-hanh-trinh-70mai-4k-a810-lite":"Lắp 03/09/2026",
"vinfast-vf-3-plus-2026-lap-camera-hanh-trinh-vietmap-ts-2k-lite":"Đăng 12/11/2026",
"vinfast-vf2-2026-lap-camera-hanh-trinh-vietmap-r440":"Đăng 06/11/2026",
"vinfast-limo-green-2025-lap-camera-hanh-trinh-70mai-t400-set":"Đăng 10/09/2026",
"vinfast-vf-3-plus-2026-lap-camera-hanh-trinh-70mai-a210-truoc-sau":"Đăng 14/11/2026",
"vinfast-vf-3-eco-2024-lap-camera-hanh-trinh-70mai-a500s":"Đăng 07/10/2026",
"vinfast-limo-green-2025-lap-camera-hanh-trinh-yuemi-q5":"Đăng 13/10/2026",
"vinfast-ec-van-lap-vietmap-r440":"Lắp 12/08/2026"};
const GR = [
 ["small","Xe nhỏ","1–2 kênh","Kính lái nhỏ: chọn camera gọn sau gương, kiểm tra vùng gạt mưa và đường dây trụ A; camera sau đi dây qua cửa sau.",["VF2","VF3","Minio"]],
 ["mid","SUV cỡ vừa","2 kênh","Kiểm tra cụm camera, cảm biến hỗ trợ lái sau gương (nếu có) để không che vùng quan sát; camera sau đi dây qua cốp, tránh dây sấy kính.",["VF5","VF6","VF7","Herio","Nerio"]],
 ["big","Xe cỡ lớn, nhiều chỗ","2–3 kênh","Có thể cân nhắc 3 kênh có cabin; kiểm tra cụm cảm biến sau gương, đường dây dài tới kính lưng và cốp điện (nếu có).",["VF8","VF9","Limo","MPV7"]],
 ["work","Bán tải, xe chở hàng","2 kênh / dạng gương","Ưu tiên 2 kênh hoặc camera gương; kiểm tra vị trí camera sau (kính cabin sau hoặc khoang hàng), đường dây qua trần, vách; cụm camera, cảm biến sau gương (nếu có).",["Wild","ECVan"]]];
const MG = Object.fromEntries(GR.flatMap(g => g[4].map(k => [k,g[0]])));
const mn = k => MODELS.find(m => m[1]===k)[0];
const camPx = cam => { const x = PV.find(y => y[0]===cam || y[0].startsWith(cam+" ")); return x ? cam+" "+x[1]+"đ" : cam; };
const guideRows = GR.map(([g,t,ch,chk,ks]) => { const cs = C.filter(c => ks.includes(c[0])); const no = ks.filter(k => !C.some(c => c[0]===k)).map(mn);
 return `<div class="vf-gd" id="vf-gd-${g}" data-g="${g}"><div class="vf-gd__h"><b>${t}</b><span>${ks.map(mn).join(", ")}</span><em>${ch}</em></div><div class="vf-gd__b"><p><strong>Điểm cần kiểm tra:</strong> ${chk}</p>${cs.length?`<p><strong>Đã lắp tại Auto365:</strong></p><ul>${cs.map(c => `<li><a href="https://auto365.vn/${c[3]}" target="_blank" rel="noopener">${c[1].replace(/^VinFast /,"").replace(/ lắp camera( hành trình)? .*/,"")} · ${camPx(c[2])}</a></li>`).join("")}</ul>`:""}${no.length?`<p class="vf-gd__no">Chưa có ca đã đăng: ${no.join(", ")} – kỹ thuật viên kiểm tra tại xe.</p>`:""}</div></div>`; }).join("\n");
// matrix: camera -> [SKU slug (public, 200), nguồn/Parking theo trang SKU]
const SK = {
 "70mai A510":["camera-hanh-trinh-70mai-a510","Cần Hardwire Kit 70mai UP03 hoặc UP04 (mua riêng)"],
 "70mai 4K A810 Lite":["camera-hanh-trinh-70mai-4k-a810-lite","Cần Hardwire Kit 70mai (mua riêng; trang SKU không nêu mã)"],
 "Vietmap TS-2K Lite":["camera-hanh-trinh-vietmap-ts-2k-lite","Cần nguồn trực tiếp phù hợp (trang SKU không nêu mã)"],
 "70mai A210":["camera-hanh-trinh-70mai-a210","Cần Hardwire Kit 70mai UP03"],
 "70mai T400":["camera-hanh-trinh-70mai-t400","Cần kit nguồn tương thích, xác nhận theo xe (trang SKU chưa thống nhất mã kit)"],
 "Vietmap R440":["camera-hanh-trinh-vietmap-r440","Cần mua thêm bộ nguồn trực tiếp (trang SKU không nêu mã)"],
 "Vietmap SpeedMap M2":["vietmap-speedmap-m2","Cần nguồn trực tiếp, mua thêm (trang SKU không nêu mã)"],
 "Yuemi Q5":["camera-hanh-trinh-yuemi-q5","Cần bộ nguồn bảo vệ điện áp (trang SKU không nêu mã)"],
 "70mai A500S":["camera-hanh-trinh-xiaomi-70mai-a500s","Cần 70mai Hardwire Kit (trang SKU không nêu mã)"]};
const srcLine = [...new Set(C.map(c=>c[2]))].map(n => { const k = SK[n]; if(!k) throw new Error("no SKU "+n); return "<a href=\"https://auto365.vn/"+k[0]+"\" target=\"_blank\" rel=\"noopener\">"+n+"</a>: "+k[1].charAt(0).toLowerCase()+k[1].slice(1); }).join("; ");
const srcNote = "<p class=\"vf-gdw__src\"><strong>Bộ nguồn theo mẫu camera (theo trang SKU):</strong> "+srcLine+". Mẫu chưa rõ bộ nguồn: xác nhận theo xe. Chi phí kit báo riêng. Xem thêm các mẫu tại <a href=\"https://auto365.vn/camera-hanh-trinh\" target=\"_blank\" rel=\"noopener\">hub camera hành trình</a>.</p>";
const cases = C.map(([k,t,cam,s,img]) => `<a class="vf-case" data-m="${k}" href="https://auto365.vn/${s}" target="_blank" rel="noopener"><span class="vf-case__img"><img src="${N}${img}" alt="${esc(t)} tại Auto365" loading="lazy" width="800" height="450"></span><span class="vf-case__b"><span class="vf-case__xe"><img src="hinh/vinfast.webp" alt="" width="40" height="20">${mname(k)}</span><span class="vf-case__t">${t}</span><span class="vf-case__loc">Trụ Sở Chính, TP.HCM · ${CD[s]||""}</span><span class="vf-case__f"><span class="vf-case__p">${camP(cam)?cam+" · <b>"+camP(cam)[1]+"đ</b>":cam}</span><strong>Xem chi tiết →</strong></span></span></a>`).join("\n  ");
const chips = ["", ...[...caseKeys]].map(k => `<button type="button" data-v="${k}" aria-pressed="${!k}">${k?MODELS.find(m=>m[1]==k)[0]:"Tất cả"}</button>`).join("");
const vids = V.map(([id,t]) => `<button type="button" class="vf-vid" data-yt="${id}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><span>▶</span>${/VinFast/.test(t)?"":`<i class="vf-vid__tag">${/^Đánh giá/.test(t)?"Đánh giá model":"Minh họa trên xe khác"}</i>`}<b>${t}</b></button>`).join("\n  ");
const carOpts = MODELS.map(([n]) => `<option${n=="VF 8"?" selected":""}>VinFast ${n}</option>`).join("") + "<option>VinFast khác</option>";

const html = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Camera hành trình cho xe VinFast – Chọn mẫu theo dòng xe | Auto365</title>
<meta name="description" content="Chọn camera hành trình theo dòng VinFast. Xem giá thiết bị từ 1.690.000đ, hồ sơ lắp thực tế và lưu ý nguồn điện, camera sau, Parking Mode trước khi đặt lịch.">
<meta name="robots" content="noindex,nofollow">
<link rel="canonical" href="https://auto365.vn/camera-hanh-trinh/vinfast">
<meta property="og:type" content="website">
<meta property="og:title" content="Lắp camera hành trình cho xe VinFast | Auto365">
<meta property="og:description" content="Chọn camera hành trình theo từng dòng VinFast, giá niêm yết và ${C.length} ca đã lắp tại Auto365.">
<meta property="og:url" content="https://auto365.vn/camera-hanh-trinh/vinfast">
<meta property="og:image" content="https://preview-365group.pages.dev/camera-hanh-trinh-vinfast/hinh/vinfast-vf8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau-5.webp">
<link rel="preload" as="image" href="hinh/vinfast-vf8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau-5.webp" fetchpriority="high">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-F1LBTQXVVB"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-F1LBTQXVVB');</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${css}
${extraCss}
</head>
<body>
<header class="vf-top"><div class="vf-wrap vf-top__in">
 <a class="vf-logo" href="https://auto365.vn">AUTO<b>365</b></a>
 <nav class="vf-nav"><a href="#chon-xe">Chọn xe</a><a href="#theo-dong-xe">Theo dòng xe</a><a href="#xe-thuc-te">Xe thực tế</a><a href="#video">Video</a><a href="#chi-nhanh">Chi nhánh</a><a href="#faq">Hỏi đáp</a></nav>
 <a class="vf-btn vf-btn--red" href="tel:0365365911">☎ 0365 365 911</a>
</div></header>

<section class="vf-hero vf-cam-hero"><div class="vf-hero__in"><div class="vf-hero__tx">
 <nav class="vf-bc" aria-label="Breadcrumb"><a href="https://auto365.vn">Trang chủ</a> › <a href="https://auto365.vn/camera-hanh-trinh">Camera hành trình</a> › <span>VinFast</span></nav>
 <h1>Camera hành trình cho xe <em>VinFast</em></h1>
 <p>Auto365 tư vấn camera 1–3 kênh cho xe VinFast, giá thiết bị từ 1.690.000đ theo model. Kỹ thuật viên kiểm tra đời xe, cảm biến và phương án cấp nguồn trước khi báo giá lắp cùng phụ kiện theo cấu hình.</p>
 <p class="vf-upd">Cập nhật 08/12/2026 · Kiểm duyệt kỹ thuật: <a href="https://auto365.vn/tac-gia/nguyen-quang-dao" rel="noopener">anh Nguyễn Quang Đạo</a> · Giá thiết bị theo niêm yết trên auto365.vn</p>
 <ul class="vf-ico">
  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg><span>Ghi hình<br>2K – 4K</span></li>
  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg><span>Ghi trước<br>và sau</span></li>
  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 17V8h4a3 3 0 0 1 0 6H9"/></svg><span>Giám sát<br>khi đỗ xe</span></li>
  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg><span>Xem video<br>trên điện thoại</span></li>
 </ul>
 <div class="vf-hero__cta"><a class="vf-btn vf-btn--red" href="#bao-gia" data-quote>Nhận báo giá</a><a class="vf-btn vf-btn--ghost" href="tel:0365365911">☎ 0365 365 911</a><a class="vf-btn vf-hero__zalo" href="https://zalo.me/0365365911" target="_blank" rel="noopener">Zalo</a></div>
</div>
<figure class="vf-cam-fig"><a href="https://auto365.vn/${C[0][3]}" target="_blank" rel="noopener"><img src="hinh/vinfast-vf8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau-5.webp" alt="VinFast VF 8 2026 sau khi lắp camera hành trình 70mai 4K A810 Lite trước – sau tại Auto365" width="1620" height="1080" fetchpriority="high"></a><figcaption>VinFast VF 8 2026 lắp 70mai 4K A810 Lite trước – sau tại Auto365</figcaption></figure>

</div></section>

<section class="vf-sec vf-step1" id="chon-xe"><div class="vf-wrap">
 <h2 class="vf-h2">Chọn dòng xe VinFast</h2>
 <p class="vf-sub">Chọn xe để xem các ca đã lắp camera tại Auto365 và gửi đúng dòng xe khi nhận tư vấn. Bên dưới là cấu hình gợi ý theo nhóm xe, nhu cầu và bộ nguồn, rồi mới đến các ca đã lắp.</p>
 <div class="vf-pick vf-cam-pick"><div><div class="vf-models" id="vf-models" role="group" aria-label="Dòng xe VinFast">${models}</div></div>
<div class="vf-side"><form class="vf-quote vf-quote--hero vf-lf" id="bao-gia" action="/api/leads" method="post" novalidate>
 <h2>Tư vấn camera cho xe VinFast</h2>
 <p>Kỹ thuật viên gọi lại tư vấn mẫu camera và báo giá lắp theo xe.</p>
 <div class="vf-lf-g">
  <label class="vf-lf-f">Họ và tên<input class="vf-in" name="fullname" placeholder="Nhập họ tên" autocomplete="name" required></label>
  <label class="vf-lf-f">Số điện thoại<input class="vf-in" name="phone" type="tel" inputmode="tel" placeholder="Nhập số điện thoại" autocomplete="tel" required></label>
  <label class="vf-lf-f">Dòng xe VinFast<select class="vf-in" name="car_model" id="f-car">${carOpts}</select></label>
  <label class="vf-lf-f">Tỉnh / thành phố<select class="vf-in" name="city" autocomplete="address-level1" required><option value="">Chọn tỉnh / thành phố</option>
<option>An Giang</option><option>Bắc Ninh</option><option>Cà Mau</option><option>Cao Bằng</option><option>Đà Nẵng</option><option>Đắk Lắk</option><option>Điện Biên</option><option>Đồng Nai</option><option>Đồng Tháp</option><option>Gia Lai</option><option>Hà Nội</option><option>Hà Tĩnh</option><option>Hải Phòng</option><option>Hưng Yên</option><option>Khánh Hòa</option><option>Lai Châu</option><option>Lâm Đồng</option><option>Lạng Sơn</option><option>Lào Cai</option><option>Nghệ An</option><option>Ninh Bình</option><option>Phú Thọ</option><option>Quảng Ngãi</option><option>Quảng Ninh</option><option>Quảng Trị</option><option>Sơn La</option><option>Tây Ninh</option><option>Thái Nguyên</option><option>Thanh Hóa</option><option>Thành phố Hồ Chí Minh</option><option>Thành phố Huế</option><option>Tuyên Quang</option><option>Vĩnh Long</option><option>Cần Thơ</option></select></label>
  <label class="vf-lf-f vf-lf-full">Nhu cầu<select class="vf-in" name="need" id="f-pk"><option>Chưa rõ, cần tư vấn</option><option>Camera trước</option><option selected>Camera trước + sau</option><option>Camera 3 kênh có cabin</option><option>Camera có Parking Mode</option><option>Camera có 4G / Cloud</option><option>Tư vấn chọn model</option></select></label>
  
  
  
 </div>
 <input type="text" name="form-honey" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
 <label class="vf-ck"><input type="checkbox" name="consent" required><span>Tôi đồng ý để Auto365 sử dụng thông tin này để liên hệ tư vấn theo <a href="https://auto365.vn/chinh-sach-bao-mat-tai-auto365" target="_blank" rel="noopener">Chính sách bảo mật</a>.</span></label>
 
 <button class="vf-btn vf-btn--red" type="submit">Gửi thông tin tư vấn</button>
 <div class="vf-msg" role="status"></div>
</form></div>
</div>
</div></section>

<section class="vf-sec" id="kiem-tra"><div class="vf-wrap">
 <h2 class="vf-h2">Kỹ thuật viên kiểm gì trên xe VinFast trước khi lắp</h2>
 <p class="vf-sub">Vị trí gương, cụm camera hỗ trợ lái và cách cấp nguồn khác nhau theo dòng xe và phiên bản, nên kỹ thuật viên xem trực tiếp trên xe rồi mới chốt vị trí lắp.</p>
 <ul class="vf-chk">
  <li><img src="https://auto365.vn/uploads/images/pages/auto365vn-vinfast-vf3-70mai-4k-a810-lite-02-camera-truoc-img_6ab5f81165c290.21369568.webp" alt="Camera trước 70mai 4K A810 Lite gắn sau gương trên VinFast VF 3 tại Auto365" loading="lazy" width="800" height="450"><b>Vị trí camera trước</b><span>Gắn sau gương chiếu hậu, trong vùng gạt mưa, không che cụm camera, cảm biến hỗ trợ lái nếu xe có.</span></li>
  <li><img src="https://auto365.vn/uploads/images/pages/ky-thuat-viebn-tien-hanh-lap-dat-camera-hanh-trinh-1791349247.webp" alt="Kỹ thuật viên Auto365 lắp camera hành trình trên VinFast VF 3" loading="lazy" width="800" height="450"><b>Đường đi dây</b><span>Đi dây âm theo nẹp trần, trụ A và gioăng cửa; không để dây lộ hay vướng túi khí rèm.</span></li>
  <li><img src="https://auto365.vn/uploads/images/pages/ky-thuat-vien-lap-dat.webp" alt="Kỹ thuật viên Auto365 lắp camera Vietmap TS-2K Lite trên VinFast VF 3 Plus 2026" loading="lazy" width="800" height="450"><b>Nguồn điện</b><span>Kỹ thuật viên kiểm tra phương án cấp nguồn theo phiên bản xe. Với Parking Mode, kỹ thuật viên xác nhận model và kit nguồn phù hợp trước khi lắp.</span></li>
  <li><img src="https://auto365.vn/uploads/images/pages/auto365vn-vinfast-vf3-70mai-4k-a810-lite-02-camera-sau-img_6ab5f81e007693.27269645.webp" alt="Camera sau 70mai A810 Lite gắn trên kính lưng VinFast VF 3" loading="lazy" width="800" height="450"><b>Camera sau</b><span>Kiểm kính lưng, đường sấy kính và vị trí đi dây qua cốp để camera sau ghi hình rõ.</span></li>
  <li><img src="https://auto365.vn/uploads/images/pages/vinfast-vf8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau-4.webp" alt="Kiểm tra video camera 70mai trên điện thoại khi bàn giao VinFast VF 8 tại Auto365" loading="lazy" width="800" height="450"><b>Bàn giao</b><span>Cài app, kiểm tra ghi hình ngày – đêm, hướng dẫn trích xuất video và chính sách bảo hành.</span></li>
 </ul>
</div></section>

<section class="vf-sec" id="theo-dong-xe"><div class="vf-wrap">
 <details class="vf-gdw" id="vf-gdw"><summary aria-expanded="false"><span class="vf-gdw__t"><h2 class="vf-h2">Chọn camera theo nhóm xe <em>VinFast</em></h2><span class="vf-sub">Số kênh gợi ý, điểm cần kiểm tra và các ca đã lắp theo 4 nhóm xe.</span></span><i></i></summary>
 <p class="vf-sub">Parking Mode: cần camera hỗ trợ và kit nguồn phù hợp, kỹ thuật viên xác nhận model và kit theo phiên bản xe.</p>
 ${srcNote}
 <div class="vf-gds">
${guideRows}
 </div>
 </details>
</div></section>

<section class="vf-sec" id="luu-y"><div class="vf-wrap">
 <h2 class="vf-h2">Chọn camera theo nhu cầu: cần <em>lưu ý</em> gì?</h2>
 <div class="vf-w3">
  <div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg></span><b>1 kênh hay 2 kênh</b><p>1 kênh ghi phía trước, đủ cho xe đi phố. 2 kênh ghi thêm phía sau, phù hợp xe đi nhiều hoặc hay đỗ ngoài đường.</p></div>
  <div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 15V9l2.5 3L12 9v6M15 9h2a2 2 0 0 1 0 6h-2z"/></svg></span><b>Độ phân giải</b><p>Bản 2K đủ đọc biển số ban ngày ở cự ly gần; bản 4K cho chi tiết tốt hơn khi cần trích xuất video sự cố.</p></div>
  <div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 17V8h4a3 3 0 0 1 0 6H9"/></svg></span><b>Giám sát đỗ xe</b><p>Cần camera hỗ trợ Parking Mode. Chế độ này vẫn tiêu thụ điện, nên cần kit ngắt điện theo ngưỡng để hạn chế xả sâu nguồn phụ.</p></div>
  <div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M12 16v4M9 20h6"/></svg></span><b>Dạng lắp</b><p>Camera nhỏ gắn sau gương gọn trong khoang lái; camera dạng gương (S410, R440) thay màn hình gương; N500 lắp ẩn theo xe.</p></div>
 </div>
</div></section>

<section class="vf-sec vf-sec--g" id="xe-thuc-te"><div class="vf-wrap">
 <div class="vf-cx-hd"><div><h2 class="vf-h2">Xe <em>VinFast</em> đã lắp camera hành trình tại Auto365</h2></div><a class="vf-btn vf-cx-all" href="https://auto365.vn/camera-hanh-trinh" target="_blank" rel="noopener">Xem tất cả camera hành trình →</a></div>
 <div class="vf-cx-f"><span>Dòng xe:</span><div class="vf-cx-chips" id="vf-chips">${chips}</div></div>
 <div class="vf-cases" id="vf-cases">
  ${cases}
 </div>
 <button type="button" class="vf-btn vf-btn--ghost vf-cx-more" id="vf-cx-more" hidden></button>
 <p class="vf-cx-note">Giá thiết bị niêm yết trên auto365.vn. Công lắp và phụ kiện (kit nguồn Parking Mode, thẻ nhớ) báo theo xe khi tư vấn. <a href="https://auto365.vn/camera-hanh-trinh" target="_blank" rel="noopener">Xem bảng giá đầy đủ các mẫu camera →</a></p>
 <p class="vf-cx-empty" id="vf-cx-empty" hidden>Chưa có ca đã đăng cho dòng xe này. <span id="vf-cx-hint"></span> <a href="#theo-dong-xe" onclick="return vfOpenG()">Xem điểm cần kiểm tra cho nhóm xe ↓</a> · <button type="button" id="vf-cx-reset">Xem tất cả ca</button></p>
</div></section>



<section class="vf-sec"><div class="vf-wrap"><div class="vf-cta"><div><b>Chưa chọn được mẫu camera cho xe?</b><span>Gửi dòng xe và nhu cầu, kỹ thuật viên Auto365 tư vấn mẫu phù hợp và báo giá lắp.</span></div><div class="vf-cta__b"><a class="vf-btn vf-btn--red" href="#bao-gia" data-quote>Nhận báo giá</a><a class="vf-btn vf-btn--ghost" href="tel:0365365911">☎ 0365 365 911</a><a class="vf-btn vf-hero__zalo" href="https://zalo.me/0365365911" target="_blank" rel="noopener">Zalo</a></div></div></div></section>

<section class="vf-sec" id="video"><div class="vf-wrap">
 <h2 class="vf-h2">Video lắp đặt &amp; trải nghiệm camera</h2>
 <p class="vf-sub">Video của Auto365 về các mẫu camera đã lắp cho xe VinFast. Clip quay trên xe hãng khác chỉ minh họa model camera; vị trí lắp và đi dây trên VinFast được kiểm tra theo từng xe.</p>
 <div class="vf-vids">
  ${vids}
 </div>
</div></section>



<section class="vf-sec"><div class="vf-wrap"><div class="vf-cta"><div><b>Muốn xem mẫu camera thực tế trên xe VinFast?</b><span>Chủ xe có thể ghé chi nhánh Auto365 hoặc để lại số điện thoại để được gọi lại.</span></div><div class="vf-cta__b"><a class="vf-btn vf-btn--red" href="#bao-gia" data-quote>Nhận báo giá</a><a class="vf-btn vf-btn--ghost" href="tel:0365365911">☎ 0365 365 911</a><a class="vf-btn vf-hero__zalo" href="https://zalo.me/0365365911" target="_blank" rel="noopener">Zalo</a></div></div></div></section>

<section class="vf-sec" id="vi-sao"><div class="vf-wrap">
 <h2 class="vf-h2">Vì sao nên chọn hệ thống <em>Auto365</em> để lắp camera hành trình?</h2>
 <div class="vf-w6">
  <article><span class="vf-w6m"><img src="hinh/auto365vn-vinfast-vf3-70mai-4k-a810-lite-01-tong-quan-img_6ab5f806802ba2.09836227.webp" alt="VinFast VF 3 cùng hộp camera 70mai 4K A810 Lite chính hãng tại Auto365" loading="lazy" width="800" height="533"></span><div><h3>Chọn mẫu theo đúng dòng VinFast</h3><p>Kính lái, gương và cụm camera hỗ trợ lái khác nhau từ VF 2, VF 3 đến VF 8, VF 9; kỹ thuật viên chọn mẫu và vị trí lắp theo từng xe.</p><a href="#chon-xe">Chọn dòng xe →</a></div></article>
  <article><span class="vf-w6m"><img src="hinh/auto365vn-vinfast-limo-green-2025-lap-camera-hanh-trinh-70mai-t400-set-1-img_6aa228b5890068.06683292.webp" alt="VinFast Limo Green 2025 cùng hộp camera hành trình 70mai T400 Set tại Auto365" loading="lazy" width="800" height="533"></span><div><h3>Camera chính hãng, bảo hành theo hãng</h3><p>Đại lý lắp đặt chính thức 70mai; Vietmap, Yuemi có nguồn gốc rõ ràng. Khui hộp trước mặt khách, bảo hành theo chính sách từng hãng.</p></div></article>
  <article><span class="vf-w6m"><img src="hinh/auto365vn-nghiem-thu-70mai-t400-vinfast-vf6-2025-img_6a9fbbd0c0c779.60955729.webp" alt="Kỹ thuật viên nghiệm thu camera 70mai T400 trên VinFast VF6 trước khi bàn giao" loading="lazy" width="800" height="533"></span><div><h3>Lắp đúng cách cho xe điện VinFast</h3><p>Kiểm tra phương án cấp nguồn theo phiên bản xe; với Parking Mode xác nhận model và kit nguồn phù hợp; không che cụm camera hỗ trợ lái.</p><a href="#kiem-tra">Xem các điểm kiểm tra →</a></div></article>
  <article><span class="vf-w6m"><img src="hinh/auto365vn-vinfast-vf6-tu-van-tai-chi-nhanh.webp" alt="VinFast VF 6 tại chi nhánh Auto365" loading="lazy" width="1200" height="675"></span><div><h3>Kiểm tra trước khi giao, 90+ chi nhánh</h3><p>Test ghi hình, cài app và hướng dẫn xem video trên điện thoại trước khi giao xe; lắp và bảo hành tại hệ thống Auto365 toàn quốc.</p><a href="#chi-nhanh">Xem danh sách chi nhánh →</a></div></article>
 </div>
</div></section>

${branch}
<section class="vf-sec vf-sec--g" id="faq"><div class="vf-wrap">
 <div class="vf-faq">
  <h2 class="vf-h2">Câu hỏi thường gặp</h2>
${FAQ.map(([q,a],i) => `  <details${i?"":" open"}><summary>${q}</summary><p>${a}</p></details>`).join("\n")}
 </div>
</div></section>

<section class="vf-sec" id="dat-lich"><div class="vf-wrap"><div class="vf-cta vf-cta--end"><div><b>Đặt lịch lắp camera hành trình cho xe VinFast</b><span>✓ Tư vấn theo đúng dòng xe · ✓ Kiểm tra cấp nguồn theo phiên bản xe · ✓ Bảo hành chính hãng</span></div><div class="vf-cta__b"><a class="vf-btn vf-btn--red" href="#bao-gia" data-quote>Nhận báo giá</a><a class="vf-btn vf-btn--ghost" href="tel:0365365911">☎ 0365 365 911</a><a class="vf-btn vf-hero__zalo" href="https://zalo.me/0365365911" target="_blank" rel="noopener">Zalo</a></div></div></div></section>

<div class="vf-qm" id="vf-qm" hidden role="dialog" aria-modal="true" aria-labelledby="vf-qm-t"><div class="vf-qm__box"><button type="button" class="vf-qm__x" aria-label="Đóng">×</button><form class="vf-quote vf-quote--hero vf-lf" id="bao-gia-m" action="/api/leads" method="post" novalidate>
 <h2 id="vf-qm-t">Nhận báo giá camera cho xe VinFast</h2>
 <p>Kỹ thuật viên gọi lại tư vấn mẫu camera và báo giá lắp theo xe.</p>
 <div class="vf-lf-g">
  <label class="vf-lf-f">Họ và tên<input class="vf-in" name="fullname" placeholder="Nhập họ tên" autocomplete="name" required></label>
  <label class="vf-lf-f">Số điện thoại<input class="vf-in" name="phone" type="tel" inputmode="tel" placeholder="Nhập số điện thoại" autocomplete="tel" required></label>
  <label class="vf-lf-f">Dòng xe VinFast<select class="vf-in" name="car_model" id="f-car-m">${carOpts}</select></label>
  <label class="vf-lf-f">Tỉnh / thành phố<select class="vf-in" name="city" autocomplete="address-level1" required><option value="">Chọn tỉnh / thành phố</option>
<option>An Giang</option><option>Bắc Ninh</option><option>Cà Mau</option><option>Cao Bằng</option><option>Đà Nẵng</option><option>Đắk Lắk</option><option>Điện Biên</option><option>Đồng Nai</option><option>Đồng Tháp</option><option>Gia Lai</option><option>Hà Nội</option><option>Hà Tĩnh</option><option>Hải Phòng</option><option>Hưng Yên</option><option>Khánh Hòa</option><option>Lai Châu</option><option>Lâm Đồng</option><option>Lạng Sơn</option><option>Lào Cai</option><option>Nghệ An</option><option>Ninh Bình</option><option>Phú Thọ</option><option>Quảng Ngãi</option><option>Quảng Ninh</option><option>Quảng Trị</option><option>Sơn La</option><option>Tây Ninh</option><option>Thái Nguyên</option><option>Thanh Hóa</option><option>Thành phố Hồ Chí Minh</option><option>Thành phố Huế</option><option>Tuyên Quang</option><option>Vĩnh Long</option><option>Cần Thơ</option></select></label>
  <label class="vf-lf-f vf-lf-full">Nhu cầu<select class="vf-in" name="need" id="f-pk-m"><option>Chưa rõ, cần tư vấn</option><option>Camera trước</option><option selected>Camera trước + sau</option><option>Camera 3 kênh có cabin</option><option>Camera có Parking Mode</option><option>Camera có 4G / Cloud</option><option>Tư vấn chọn model</option></select></label>
  
  
  
 </div>
 <input type="text" name="form-honey" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
 <label class="vf-ck"><input type="checkbox" name="consent" required><span>Tôi đồng ý để Auto365 sử dụng thông tin này để liên hệ tư vấn theo <a href="https://auto365.vn/chinh-sach-bao-mat-tai-auto365" target="_blank" rel="noopener">Chính sách bảo mật</a>.</span></label>
 
 <button class="vf-btn vf-btn--red" type="submit">Gửi thông tin tư vấn</button>
 <div class="vf-msg" role="status"></div>
</form></div></div>
<!-- INTERNAL-REVIEW-ONLY: xoá khối này khi lên live (cùng file auto365/camera-hanh-trinh-vinfast/phieu-duyet/) -->
<style>.icChk{padding:18px 0;background:#fffbea;border-top:2px dashed #d9a400;font-size:13.5px;color:#333;overflow-wrap:anywhere}.icChk p{margin:6px 0 0}.icChk a{color:var(--red,#d71920);font-weight:700}.icU3{margin:8px 0 0!important}</style>
<aside id="internal-check" class="icChk" hidden aria-label="Kiểm tra nội bộ (chỉ preview)"><div class="vf-wrap"><b>Kiểm tra nội bộ — chỉ hiện trên preview, xoá khi lên production</b><p>Kiểm duyệt kỹ thuật: Nguyễn Quang Đạo (lastReviewed 08/12/2026).</p><p>Hồ sơ: <a href="phieu-duyet/PHIEU_U3_CAMERA_VINFAST_V23_DA_DUYET_20261208.pdf" target="_blank" rel="noopener">Phiếu duyệt U3 V2.3 bản 08/12/2026 (PDF)</a></p><p class="icU3"><b>Bản 08/12/2026: PASS – ĐÃ DUYỆT</b> (SHA bản trang ghi trong phiếu). Nguyễn Quang Đạo – Kỹ thuật: ĐÃ DUYỆT theo xác nhận owner 08/12/2026 · Ngọc Trân – SEO: ĐÃ KIỂM TRA VÀ XÁC NHẬN PASS · <a href="phieu-duyet/PHIEU_U3_CAMERA_VINFAST_V23_DA_DUYET_20261208.pdf" target="_blank" rel="noopener">Xem phiếu bản 08/12</a></p><p class="icU3"><b>Bản trước, nghiệm thu U3 V2.3 (05/12/2026): PASS – ĐÃ DUYỆT</b> · Nguyễn Quang Đạo – Kỹ thuật · Ngọc Trân – SEO · <a href="phieu-duyet/PHIEU_U3_CAMERA_VINFAST_V23_DA_DUYET_20261205.pdf" target="_blank" rel="noopener">Xem phiếu bản 05/12</a></p><p class="icU3"><b>Bổ sung hồ sơ KD-27 (08/12/2026): đã duyệt theo xác nhận owner.</b> Thêm ma trận dòng xe × mẫu camera × bộ nguồn (sau đó đã gộp vào accordion nhóm xe, xem dòng bên dưới), đưa phần chọn cấu hình lên trước danh sách ca. <a href="phieu-duyet/HO-SO-NOP-LAI-KD-27-20261208.pdf" target="_blank" rel="noopener">Hồ sơ nộp lại KD-27 (PDF)</a></p><p class="icU3"><b>Sau duyệt 08/12:</b> aec80a42 bỏ bảng ma trận, gộp bộ nguồn và nhóm xe vào accordion cả block theo yêu cầu owner, không đổi dữ liệu.</p><p class="icU3"><b>Tái kiểm Codex 07/12: 9,35/10 (từ 8,50).</b> Đã sửa: câu hướng dẫn + mở nhóm xe khi dòng xe chưa có ca; Service schema thêm url, @id và liên kết Organization Auto365. Chờ IT: route production /camera-hanh-trinh/vinfast (404), canonical/sitemap/link hub, ảnh og:image trên host auto365.vn, thử lead UAT 2 form, bỏ noindex (xem HANDOFF).</p><p><b>Giao diện 09/12/2026 – đợt b (sau lần duyệt 08/12):</b> chỉ đổi giao diện theo quy tắc UI của owner 09/12 (FAQ dạng accordion gọn có mũi tên, câu đầu mở sẵn; khối xe đã lắp thành 1 hàng cuộn ngang ở 375, dòng mẫu camera · giá không còn bị cắt chữ). Nội dung kỹ thuật giữ nguyên: không đổi chữ, giá, thông số, mã sản phẩm, hotline, kết luận. Build script <code>docs/camera-hanh-trinh-vinfast/build-cam-vf.js</code> đã đồng bộ lại với bản đang duyệt (đưa câu chữ sửa 09/12 vào script). Ảnh trước/sau 1280 và 375: <code>docs/camera-hanh-trinh-vinfast/bang-chung-ui-0912b/</code>.</p></div></aside>
<script id="internal-check-js">(function(){if(/(pages.dev|github.io)$|^(localhost|127.0.0.1)$/.test(location.hostname)){var x=document.getElementById("internal-check");if(x)x.hidden=false}})();</script>
<!-- /INTERNAL-REVIEW-ONLY -->
<footer class="vf-foot"><div class="vf-wrap"><b>Auto365 – thuộc 365Group</b> · Hotline camera <a href="tel:0365365911">0365 365 911</a> · <a href="https://auto365.vn/camera-hanh-trinh">Tất cả camera hành trình</a></div></footer>
<nav class="vf-float" aria-label="Liên hệ nhanh"><a href="tel:0365365911">☎ Gọi ngay</a><a href="https://zalo.me/0365365911" target="_blank" rel="noopener">Zalo</a></nav>

<script>
var VF_GC=${JSON.stringify(Object.fromEntries(GR.map(g=>[g[0],g[3]])))},VF_MG=${JSON.stringify(MG)},VF_CASES=${JSON.stringify(C.map(c=>[c[0],c[2],c[3]]))},VF_IMG=${JSON.stringify(Object.fromEntries(MODELS.map(m=>[m[1],m[2]])))},VF_PR=${JSON.stringify(PV.map(x=>[x[0],x[1],x[2],T+x[3]]))};
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var car=$('#f-car'),cases=$$('#vf-cases .vf-case'),chips=$$('#vf-chips button'),empty=$('#vf-cx-empty');
var cxAll=false,cxMore=$('#vf-cx-more');function cxCap(){return innerWidth<=900?99:8}
function vfSetOn(k){var g=VF_MG[k];$$('.vf-gd').forEach(function(d){d.classList.toggle('is-on',d.dataset.g===g)})}
function syncW(){var w=document.getElementById('vf-gdw'),m=w&&w.querySelector('summary');if(m)m.setAttribute('aria-expanded',w.open?'true':'false')}
window.vfOpenG=function(k){if(k)vfSetOn(k);var w=document.getElementById('vf-gdw');if(w){w.open=true;syncW()}var d=document.querySelector('.vf-gd.is-on')||w;if(!d)return true;d.scrollIntoView({behavior:'smooth',block:'start'});return false};
(function(){var w=document.getElementById('vf-gdw');if(!w)return;syncW();w.addEventListener('toggle',syncW);if(/^#(vf-gd-|theo-dong-xe)/.test(location.hash)&&location.hash!=='#theo-dong-xe'){w.open=true;syncW()}})();
function filterCases(k){vfSetOn(k);chips.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===k)});var n=0,cap=cxCap();cases.forEach(function(c){var on=!k||c.dataset.m===k;if(on)n++;c.hidden=!on||(!cxAll&&n>cap)});empty.hidden=n>0;var hh=$('#vf-cx-hint');if(hh){var gg=VF_GC[VF_MG[k]];hh.textContent=gg?'Điểm kỹ thuật viên kiểm tra theo nhóm xe: '+gg:''}if(n===0){var gw=$('#vf-gdw');if(gw){gw.open=true;syncW()}}cxMore.hidden=cxAll||n<=cap;cxMore.textContent='Xem thêm '+(n-cap)+' ca thực tế ↓';cxMore.dataset.k=k||''}
chips.forEach(function(b){b.addEventListener('click',function(){cxAll=false;filterCases(b.dataset.v)})});
cxMore.addEventListener('click',function(){cxAll=true;filterCases(cxMore.dataset.k)});
$('#vf-cx-reset').addEventListener('click',function(){filterCases('')});
filterCases('');
function setCar(nm){['#f-car','#f-car-m'].forEach(function(i){var c=$(i);if(c&&c.value!==nm)c.value=nm})}
['#f-car','#f-car-m'].forEach(function(i){var c=$(i);if(c)c.addEventListener('change',function(){setCar(c.value);var m=$$('#vf-models .vf-model').filter(function(x){return 'VinFast '+x.dataset.name===c.value})[0];$$('#vf-models .vf-model').forEach(function(x){x.setAttribute('aria-pressed',x===m)});if(m){cxAll=false;filterCases(m.dataset.m)}})});
$$('#vf-models .vf-model').forEach(function(b){b.addEventListener('click',function(){
 $$('#vf-models .vf-model').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
 var nm='VinFast '+b.dataset.name;setCar(nm);selCar(b.dataset.m,b.dataset.name);
 cxAll=false;filterCases(b.dataset.m);var g=VF_MG[b.dataset.m];$$('.vf-gd').forEach(function(d){d.classList.toggle('is-on',d.dataset.g===g)});
 if(window.gtag)gtag('event','select_model',{model:nm});
})});
function selCar(k,name){
 var cs=VF_CASES.filter(function(c){return c[0]===k}),seen={},cams=[];
 cs.forEach(function(c){if(seen[c[1]])return;seen[c[1]]=1;var p=VF_PR.filter(function(x){return x[0].replace('Vietmap ','')===c[1].replace('Vietmap ','')||x[0]===c[1]})[0];if(p)cams.push(p)});
 var h='<div class="vf-sel__h"><img src="hinh/'+VF_IMG[k]+'.webp" alt="" width="80" height="45"><div><small>Xe đang chọn</small><b>VinFast '+name+'</b></div></div>';
 if(cs.length){
  if(cams.length)h+='<h3>Camera đã lắp trên xe này</h3>'+cams.map(function(p){return '<a class="vf-sel__pr" href="https://auto365.vn/'+p[2]+'" target="_blank" rel="noopener"><img src="'+p[3]+'" alt="" width="48" height="48" loading="lazy"><span>'+p[0]+'</span><strong>'+p[1]+'đ</strong></a>'}).join('');
  h+='<h3>'+cs.length+' ca thực tế tại Auto365</h3><ul>'+cs.slice(0,2).map(function(c){return '<li><a href="https://auto365.vn/'+c[2]+'" target="_blank" rel="noopener">'+name+' lắp '+c[1]+' →</a></li>'}).join('')+'</ul>'+(cs.length>2?'<a class="vf-sel__a" href="#xe-thuc-te">Xem tất cả '+cs.length+' ca ↓</a>':'');
  h+='<p class="vf-sel__note">Giá thiết bị niêm yết trên auto365.vn; công lắp và phụ kiện báo theo xe.</p>';
 } else h+=(VF_GC[VF_MG[k]]?'<p><strong>Điểm kiểm tra theo nhóm xe:</strong> '+VF_GC[VF_MG[k]]+' <a href="#theo-dong-xe" onclick="return vfOpenG(\\''+k+'\\')">Xem nhóm xe ↓</a></p>':'')+'<p>Chưa có ca công khai trên dòng xe này. Gửi thông tin bên dưới, kỹ thuật viên kiểm tra vị trí gương, đường đi dây và nguồn trên xe rồi tư vấn mẫu phù hợp.</p>';
 var e=$('#vf-sel');if(e)e.innerHTML=h}
selCar('VF8','VF 8');
$$('.vf-vid').forEach(function(b){b.addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.title=b.textContent.replace('▶','').trim();f.className='vf-vid vf-vid--on';f.style.cssText='width:100%;aspect-ratio:16/9;border:0;border-radius:12px';b.replaceWith(f)})});
['#bao-gia','#bao-gia-m'].forEach(function(id){var f=$(id),msg=$('.vf-msg',f);
function show(t,ok){msg.textContent=t;msg.className='vf-msg '+(ok?'ok':'err')}
f.addEventListener('submit',function(e){e.preventDefault();
 if(f['form-honey'].value)return;
 var name=f.fullname.value.trim(),phone=f.phone.value.replace(/[\\s.\\-]/g,'');
 if(!name)return show('Vui lòng nhập họ tên.');
 if(!/^0(3|5|7|8|9)\\d{8}$/.test(phone))return show('Số điện thoại chưa đúng (vd: 0365 365 911).');
 if(!f.city.value)return show('Vui lòng chọn tỉnh / thành phố.');
 if(!f.consent.checked)return show('Vui lòng xác nhận đồng ý để Auto365 liên hệ.');
 var d=new FormData(f),q=new URLSearchParams(location.search);d.delete('form-honey');
 d.set('phone',phone);d.set('consent',f.consent.checked?'1':'0');d.set('package_name',f.need.value);d.set('service','Camera hành trình');d.set('source_page','Camera hành trình VinFast');d.set('source_url',location.href);d.set('referrer',document.referrer||'');
 ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid','fbclid'].forEach(function(k){d.set(k,q.get(k)||'')});
 var btn=$('button[type=submit]',f);btn.disabled=true;
 fetch(f.action,{method:'POST',body:d}).then(function(r){return r.json()}).then(function(j){
  if(j&&j.success===true){show('Đã nhận thông tin. Kỹ thuật viên Auto365 sẽ gọi lại tư vấn camera cho '+f.car_model.value+'. Cần gấp: gọi 0365 365 911.',true);if(window.gtag)gtag('event','generate_lead',{form_id:id==='#bao-gia'?'camera_vinfast':'camera_vinfast_popup'});f.reset()}else throw 0;
 }).catch(function(){show('Chưa gửi được. Vui lòng gọi 0365 365 911 hoặc nhắn Zalo.')}).then(function(){btn.disabled=false});
});
});
var qm=$('#vf-qm'),qlast=null;
function qOpen(t){qlast=t;setCar($('#f-car').value);qm.hidden=false;document.body.style.overflow='hidden';var m=$('.vf-msg',qm);m.textContent='';m.className='vf-msg';$('[name=fullname]',qm).focus();if(window.gtag)gtag('event','open_quote_form')}
function qClose(){qm.hidden=true;document.body.style.overflow='';if(qlast)qlast.focus()}
$$('[data-quote]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();qOpen(b)})});
$('.vf-qm__x',qm).addEventListener('click',qClose);
qm.addEventListener('click',function(e){if(e.target===qm)qClose()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!qm.hidden)qClose()});
})();
</script>
</body>
</html>
`;
fs.writeFileSync(R + "camera-hanh-trinh-vinfast/index.html", html);
console.log("ok", html.length);
