// Build trang "Camera hành trình cho xe <Hãng>" cho mọi hãng có ca lắp camera trên auto365.vn.
// Dòng xe + ảnh lấy từ hub phim auto365/phim-cach-nhiet-o-to/<slug>/ ; ca thực tế lấy từ cases.json (fetch từ sitemap blog).
// Chạy: node docs/camera-hanh-trinh-hang-xe/build-cam-brand.js [slug ...]
const fs = require("fs"), path = require("path");
const R = path.join(__dirname, "../../auto365/").split(String.fromCharCode(92)).join("/");
const VFGEN = fs.readFileSync(path.join(__dirname, "../camera-hanh-trinh-vinfast/build-cam-vf.js"), "utf8");
const extraCss = VFGEN.match(/const extraCss = `([\s\S]*?)`;/)[1];
const BCOPY = require("./brand-copy.js");
const REFC = require("./ref-cases.js");
const FIX8 = require("./fix-8-hang.js"); // vá theo phiếu 26/12/2026, 8 hãng chưa live
const R8 = require("./fix-8-rieng.js"); // chữ riêng 8 hãng
const CIMG = JSON.parse(fs.readFileSync(path.join(__dirname, "case-images.json"), "utf8"));
const ALL = JSON.parse(fs.readFileSync(path.join(__dirname, "cases.json"), "utf8"));
const SAPO17 = require("./sapo-17.js");
const TODAY = "2026-12-12", TODAY_VN = "12/12/2026";
const NEW14 = ["audi", "mercedes", "peugeot"];
const NEW14B = ["jeep", "suzuki"];
// Viết lại sapo 22/12/2026, chỉnh tiếp theo AIO, anh Đạo duyệt 22/12/2026
// 8 hãng chưa live: sapo theo AIO 22/12/2026, anh Đạo duyệt 22/12/2026
const NEW22B = ["audi","mercedes","peugeot","jeep","suzuki","skoda","geely","lynk-co"];
const NEW22 = ["acura","baic","bmw","byd","chery","chevrolet","daewoo","gac","haval","hongqi","infiniti","isuzu","jaecoo","land-rover","lexus","mg","mini","nissan","omoda","porsche","ssangyong","volkswagen","volvo","wuling","zeekr"];
const NEW12 = ["skoda", "geely", "lynk-co", "honda", "hyundai", "mazda", "subaru"];
const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
const T = "https://auto365.vn/uploads/images/thumbnails/600x600xcrop/";
const U = "https://auto365.vn/uploads/images/";

// [tên, giá ("" = không niêm yết), slug sản phẩm, ảnh]
const P = [
 ["70mai 4K A810 Lite","2.790.000","camera-hanh-trinh-70mai-4k-a810-lite",T+"products/auto365vn-camera-hanh-trinh-70mai-4k-a810-lite-11jpg-img_6a1aa781334ab3.43724906_auto365vn-1780131713-0.jpg.webp"],
 ["70mai 4K A810S","4.290.000","camera-hanh-trinh-70mai-4k-a810s",U+"products/anh-cat/6218-n25.webp"],
 ["70mai A510","2.690.000","camera-hanh-trinh-70mai-a510",T+"products/camera-hanh-trinh-70mai-a510-1793001016.webp"],
 ["70mai A210","1.790.000","camera-hanh-trinh-70mai-a210",T+"products/auto365vn-anh-dai-dien-img_6a67310c4aa3f7.64974820.jpg.webp"],
 ["70mai T400","3.690.000","camera-hanh-trinh-70mai-t400",T+"products/70mai/camera-hanh-trinh-70mai-t400-01-20261107.png.webp"],
 ["70mai A800SE","","camera-hanh-trinh-70mai-a800se",U+"product/camera-hanh-trinh/70mai/camera-hanh-trinh-70mai-a800se/camera-hanh-trinh-70mai-a800se.jpg.webp"],
 ["70mai A500S","","camera-hanh-trinh-xiaomi-70mai-a500s",U+"product/camera-hanh-trinh/70mai/70mai-a500s/1.jpg.webp"],
 ["Vietmap TS-2K Lite","3.290.000","camera-hanh-trinh-vietmap-ts-2k-lite",T+"product/VIETMAP/vietmap-ts-2k-lite/vietmap-ts-2k-lite-1.jpg.webp"],
 ["Vietmap TS-5K","5.590.000","camera-hanh-trinh-vietmap-ts-5k",T+"product/VIETMAP/vietmap-ts-5k/vietmap-ts-5k-1.webp"],
 ["Vietmap S720","3.990.000","camera-hanh-trinh-vietmap-s720",U+"product/camera-hanh-trinh/vietmap/vietmap-s720/camera-hanh-trinh-vietmap-s720.png.webp"],
 ["Vietmap TS-C9P","1.990.000","camera-hanh-trinh-vietmap-ts-c9p",U+"product/VIETMAP/vietmap-ts-c9p/an-toan-khi-co-cam-bien-va-cham-1.jpg.webp"],
 ["Vietmap C61 Pro","","camera-hanh-trinh-vietmap-c61-pro",U+"product/VIETMAP/vietmap-c61.jpg.webp"],
 ["Vietmap SpeedMap M1","","camera-hanh-trinh-vietmap-speedmap-m1",U+"product/camera-hanh-trinh/vietmap/vietmap-speedmap-m1.jpg.webp"],
 ["Teyes X5","","camera-hanh-trinh-x5-teyes",U+"product/camera-hanh-trinh/teyes/camera-hanh-trinh-x5-teyes.jpg.webp"],
 ["Vietmap SpeedMap M2","8.980.000","vietmap-speedmap-m2",T+"product/SpeedMap-M2/camera-hanh-trinh-m2-10.jpg.webp"],
];
const camOf = h1 => { const n = norm(h1).replace("70mai4ka810", "70maia810"); let best = null;
  for (const p of P) { const k = norm(p[0]).replace("70mai4ka810", "70maia810"); if (n.includes(k) && (!best || k.length > norm(best[0]).length)) best = p; }
  return best; };
// Giá bộ trước – sau niêm yết trên PDP (đối chiếu 26/12/2026)
const FR = { "70mai 4K A810S": "4.890.000", "70mai 4K A810 Lite": "3.190.000", "70mai A510": "2.990.000", "70mai A210": "2.190.000" };
const isFR = t => /trước\s*[–-]\s*sau|trước sau|trước và sau|2 kênh/i.test(t);
const casePrice = (cam, t) => { if (!cam[1]) return ""; if (cam[0] === "70mai T400") return "bộ trước/sau/cabin · <b>3.690.000đ</b>"; if (isFR(t) && FR[cam[0]]) return "bộ trước – sau · <b>" + FR[cam[0]] + "đ</b>"; if (!FR[cam[0]]) return "· <b>" + cam[1] + "đ</b>"; return "camera trước · <b>" + cam[1] + "đ</b>"; };
const priceTxt = p => p && p[1] ? p[1] + "đ" : "";

// Bí danh dòng xe khi tên trong bài khác tên trên hub phim
const ALIAS = { kia: { sedona: "Carnival" }, mercedes: { eclass: "EClass" } };
// Xe trong bài không có trên hub phim: [tên hiển thị, loại]
const EXTRA = { toyota: { innova: ["Innova", "m"] } };

const GRP = {
 s: ["Sedan, hatchback", "1–2 kênh", "Camera gọn sau gương, kiểm tra vùng gạt mưa và đường dây trụ A; camera sau gắn kính lưng, đi dây qua cốp, tránh dây sấy kính."],
 u: ["SUV, crossover", "2 kênh", "Kiểm tra cụm camera, cảm biến hỗ trợ lái sau gương (nếu có) để không che vùng quan sát; camera sau đi dây qua cốp, tránh dây sấy kính."],
 m: ["MPV, xe nhiều chỗ", "2–3 kênh", "Có thể cân nhắc 3 kênh có cabin; kiểm tra đường dây dài tới kính lưng, cửa trượt và cốp điện (nếu có)."],
 p: ["Bán tải", "2 kênh / dạng gương", "Ưu tiên 2 kênh hoặc camera gương; camera sau gắn kính cabin sau, đường dây đi qua trần và vách cabin."],
 c: ["Coupé, mui trần", "1–2 kênh", "Kính lái thấp và dốc: chọn camera thân nhỏ; với mui trần, kiểm tra vị trí camera sau và đường dây không vướng cơ cấu mui."],
 ev: ["Xe điện", "2 kênh", "Kiểm tra phương án cấp nguồn theo phiên bản xe; không che cụm camera, cảm biến hỗ trợ lái sau gương."],
};

const V = [["wvhlW-YCBfQ","Mitsubishi Xpander 2024 lắp 70mai A510 – vì sao cần thêm camera sau?"],["56hFUf3zDfg","Kia Carens lắp 70mai A810 Lite – ghi trước và sau có ích gì?"],["8FqgjMdmfTo","Đánh giá 70mai A510: cảm biến Sony STARVIS 2, kết nối ứng dụng"]];
// Video lắp camera đúng hãng trên auto365.vn (sitemap-video), ưu tiên đặt trước
const VB = { jeep: [["vPZLQEoKqDA","Jeep Wrangler Rubicon 2023 lắp camera hành trình Vietmap TS-C9P: xem lại video bằng cách nào?"]], hyundai: [["dEjB0n6XwDs","Hyundai Kona 2021 lắp camera hành trình Vietmap S720: 4K hay 2K 60fps?"]], toyota: [["ATL0j3DQfq0","Toyota Innova Cross 2024 lắp camera hành trình Vietmap S720: ghi hình rồi, cần cảnh báo gì?"]], kia: [["OJQbMkV-zTQ","Kia Carnival 2024 lắp camera hành trình 70mai A800SE SpeedEye: 4K đã đủ chưa?"]] };
const NW = "https://auto365.vn/uploads/images/news/";
const REL = {
 ford: [["ford-ranger-nap-thung-cao-camera-hanh-trinh-sau-trong-hay-ngoai","Ford Ranger có nắp thùng cao, nên gắn camera hành trình sau trong hay ngoài xe?",NW+"ford-ranger-nap-thung-cao-camera-hanh-trinh-sau-trong-hay-ngoai/ranger-hero.webp","Hướng dẫn"],["camera-360-ford-everest-gia-bao-nhieu","Camera 360 Ford Everest giá bao nhiêu? Có cần thay màn hình zin không?",NW+"camera-360-ford-everest-gia-bao-nhieu/everest-hero.webp","Camera 360"]],
 hyundai: [["lap-dat-camera-360-elliview-v4-cho-hyundai-santa-fe","Hyundai Santa Fe lắp camera 360 Elliview V4","https://auto365.vn/uploads/images/camera-360-Elliview-V4-S-1%282%29%281%29.jpg.webp","Ca camera 360"]],
 kia: [["kia-k3-premium-lap-camera-3-mat-elliview-y5-premium","Kia K3 1.6 Premium lắp camera 3 mắt Elliview Y5 Premium",NW+"kia-k3-premium-lap-camera-3-mat-elliview-y5-premium.webp","Ca camera 3 mắt"]],
 mitsubishi: [["camera-hanh-trinh-xpander-cross-gia-bao-nhieu","Camera hành trình Xpander Cross giá bao nhiêu? Nên chọn trước hay trước–sau?",NW+"camera-hanh-trinh-xpander-cross-gia-bao-nhieu/camera-hero.webp","Hướng dẫn"],["mitsubishi-xforce-premium-2024-lap-camera-360-do-elliview-v5mx","Mitsubishi Xforce Premium 2024 lắp camera 360 độ Elliview V5MX",NW+"auto365vn-mitsubishi-xforce-premium-2024-lap-camera-360-do-elliview-v5mx-1-img_6aa37c9d123172.66836081.webp","Ca camera 360"],["triton-4wd-at-premium-2026-camera-360-giu-man-hinh-zin","Triton 4WD AT Premium 2026 lắp camera 360 có cần thay màn hình zin?",NW+"triton-4wd-at-premium-2026-camera-360-giu-man-hinh-zin/triton-hero.webp","Ca camera 360"]],
 nissan: [["nissan-almera-2025-el-lap-camera-360-icar-ellicam-v6","Nissan Almera 2025 bản EL lắp camera 360 ICAR Ellicam V6+",NW+"nissan-almera-2025-el-lap-camera-360-icar-ellicam-v6.webp","Ca camera 360"]],
 toyota: [["toyota-yaris-2017-ban-g-lap-man-hinh-vietmap-teyes-cc3-2k-lien-camera-360","Toyota Yaris 2017 bản G lắp màn hình Vietmap Teyes CC3 2K liền camera 360",NW+"toyota-yaris-2017-ban-g-lap-man-hinh-vietmap-teyes-cc3-2k-36.webp","Ca màn hình + 360"]],
 byd: [["camera-hanh-trinh-byd-sealion-5-gia-bao-nhieu","Camera hành trình BYD Sealion 5 giá bao nhiêu? Nên chọn một hay hai kênh?",NW+"camera-hanh-trinh-byd-sealion-5-gia-bao-nhieu/camera-hanh-trinh-byd-sealion-5-gia-bao-nhieu-hero.webp","Hướng dẫn"]],
 mazda: [["camera-hanh-trinh-mazda-cx5-gia-bao-nhieu","Camera hành trình Mazda CX-5 giá bao nhiêu? Nên chọn một hay hai kênh?",NW+"camera-hanh-trinh-mazda-cx5-gia-bao-nhieu/camera-cx5-hero.webp","Hướng dẫn"]],
 mg: [["camera-hanh-trinh-mg-zs-gia-bao-nhieu","Camera hành trình MG ZS giá bao nhiêu? Nên chọn camera trước hay trước–sau?",NW+"camera-hanh-trinh-mg-zs-gia-bao-nhieu/camera-hanh-trinh-mg-zs-gia-bao-nhieu-hero.webp","Hướng dẫn"],["camera-hanh-trinh-mg-gt-gia-bao-nhieu","Camera hành trình MG GT giá bao nhiêu? Chọn trước hay trước–sau?",NW+"camera-hanh-trinh-mg-gt-gia-bao-nhieu/mgcam-hero.webp","Hướng dẫn"]],
 suzuki: [["camera-hanh-trinh-suzuki-xl7-gia-bao-nhieu","Camera hành trình Suzuki XL7 giá bao nhiêu? Nên chọn camera trước hay trước–sau?",NW+"camera-hanh-trinh-suzuki-xl7-gia-bao-nhieu/camera-hanh-trinh-suzuki-xl7-gia-bao-nhieu-hero.webp","Hướng dẫn"]],
};
const CITIES = ["An Giang","Bắc Ninh","Cà Mau","Cao Bằng","Đà Nẵng","Đắk Lắk","Điện Biên","Đồng Nai","Đồng Tháp","Gia Lai","Hà Nội","Hà Tĩnh","Hải Phòng","Hưng Yên","Khánh Hòa","Lai Châu","Lâm Đồng","Lạng Sơn","Lào Cai","Nghệ An","Ninh Bình","Phú Thọ","Quảng Ngãi","Quảng Ninh","Quảng Trị","Sơn La","Tây Ninh","Thái Nguyên","Thanh Hóa","Thành phố Hồ Chí Minh","Thành phố Huế","Tuyên Quang","Vĩnh Long","Cần Thơ"].map(c => `<option>${c}</option>`).join("");
const vnDate = d => d.length === 7 ? d.slice(5, 7) + "/" + d.slice(0, 4) : d.slice(8, 10) + "/" + d.slice(5, 7) + "/" + d.slice(0, 4);

function build(slug) {
 const FD = R + "phim-cach-nhiet-o-to/" + slug + "/", OUT = R + "camera-hanh-trinh-" + slug + "/";
 const src = fs.readFileSync(FD + "index.html", "utf8");
 const B = src.match(/<h1>Phim cách nhiệt xe <em>([^<]+)<\/em>/)[1];
 const prefix = norm(slug === "mercedes" ? "mercedes-benz" : B);
 fs.mkdirSync(OUT + "hinh", { recursive: true });
 // ---- dòng xe từ hub phim
 const MODELS = [...src.matchAll(/class="vf-model" data-name="([^"]+)" data-m="([^"']+)" data-g="\d" data-t="([a-z]+)"[^>]*>(?:<i>[^<]*<\/i>)?<img src="hinh\/m\/([^"]+)\.webp"/g)]
  .map(m => ({ n: m[1], k: m[2], t: GRP[m[3]] ? m[3] : "u", img: m[4] }));
 if (!MODELS.length) for (const m of src.matchAll(/\['([^']+)','([^']+)',\d,'([a-z]+)','(m-[^']+)\.webp'\]/g)) if (!MODELS.some(x => x.k === m[2])) MODELS.push({ n: m[1], k: m[2], t: GRP[m[3]] ? m[3] : "u", img: m[4] });
 for (const m of MODELS) fs.copyFileSync(FD + "hinh/m/" + m.img + ".webp", OUT + "hinh/" + m.img + ".webp");
 const hasLogo = fs.existsSync(FD + "hinh/logo.webp"); if (hasLogo) fs.copyFileSync(FD + "hinh/logo.webp", OUT + "hinh/logo.webp");

 // ---- ca thực tế
 const C = ALL.filter(c => norm(c.s).startsWith(prefix) || norm(c.h1).startsWith(prefix)).sort((a, b) => b.date.localeCompare(a.date)).map(c => {
  const t = c.h1.replace(/\s*\|\s*Auto365$/, "").replace(/\s*tại Auto365$/, "").replace(/–/g, " – ").replace(/ +/g, " ").replace(/trước-sau/g, "trước – sau");
  const rest = norm(t).slice(prefix.length);
  let m = null;
  for (const [a, k] of Object.entries(ALIAS[slug] || {})) if (rest.startsWith(a)) m = MODELS.find(x => x.k === k);
  if (!m) for (const x of MODELS) if ((rest.startsWith(norm(x.n)) || norm(t).startsWith(norm(x.n))) && (!m || norm(x.n).length > norm(m.n).length)) m = x;
  if (!m) for (const [a, [n, ty]] of Object.entries(EXTRA[slug] || {})) if (rest.startsWith(a)) { m = MODELS.find(x => x.k === "x" + norm(n)); if (!m) { m = { n, k: "x" + norm(n), t: ty, img: null }; MODELS.push(m); } }
  if (!m) throw new Error(slug + ": chưa map được dòng xe cho " + t);
  const cam = c.cam ? P.find(p => p[0] === c.cam) : camOf(t); if (!cam) throw new Error("camera? " + t);
  return { k: m.k, t, cam, s: c.s, img: c.img, d: c.lap ? "Lắp " + c.lap : "Đăng " + vnDate(c.date) };
 });
 const myCams = new Set(C.map(c => c.cam[0]));
 const OTHER = C.length && C.length < 3 ? ALL.filter(c => !norm(c.s).startsWith(prefix) && !norm(c.h1).startsWith(prefix) && !/^vinfast/.test(c.s) && (!c.add || slug === "mg")).map(c => ({ ...c, t: c.h1.replace(/s*|s*Auto365$/, "").replace(/s*tại Auto365$/, ""), cm: c.cam ? P.find(p => p[0] === c.cam) : camOf(c.h1) })).filter(c => c.cm).sort((x, y) => (myCams.has(y.cm[0]) - myCams.has(x.cm[0])) || y.date.localeCompare(x.date)).slice(0, 4) : [];
 const sameN = OTHER.filter(c => myCams.has(c.cm[0])).length, SAME = sameN === OTHER.length;
 const NC = !C.length;
 const GOM = OTHER.length > 0; // hãng 1–2 ca: gom chung với ca xe hãng khác, xe đúng hãng đứng trước (owner chốt 31/12/2026)
 const RC = NC ? REFC(slug, ALL).map(c => { const t = c.h1.replace(/\s*\|\s*Auto365$/, "").replace(/\s*tại Auto365$/, "").replace(/–/g, " – ").replace(/ +/g, " ").replace(/trước-sau/g, "trước – sau"); return { ...c, t, d: c.lap ? "Lắp " + c.lap : "Đăng " + vnDate(c.date) }; }) : [];
 const refSec = NC ? `<section class="vf-sec vf-sec--g" id="ca-xe-khac"><div class="vf-wrap">
 <h2 class="vf-h2">Ca lắp camera trên xe hãng khác cùng kiểu xe</h2>
 <p class="vf-sub">Các xe dưới đây là xe hãng khác có kiểu thân xe hoặc nguồn điện tương tự, lắp tại Auto365.vn – Trụ Sở Chính.</p>
 <div class="vf-cases">${RC.map(c => `<a class="vf-case" href="https://auto365.vn/${c.s}" target="_blank" rel="noopener"><span class="vf-case__img"><img src="${c.img}" alt="${esc(c.t)} tại Auto365" loading="lazy" width="800" height="450"></span><span class="vf-case__b"><span class="vf-case__xe">Xe hãng khác · ${c.ty}</span><span class="vf-case__t">${c.t}</span><span class="vf-case__loc">Trụ Sở Chính, TP.HCM · ${c.d}</span><span class="vf-case__f"><strong>Đọc bài →</strong></span></span></a>`).join("")}</div>
</div></section>` : "";
 let HERO = C[0] || { img: "https://auto365.vn/uploads/images/pages/ky-thuat-viebn-tien-hanh-lap-dat-camera-hanh-trinh-1791349247.webp", t: "Kỹ thuật viên Auto365 lắp camera hành trình", s: "camera-hanh-trinh-o-to" };
 const caseKeys = [...new Set(C.map(c => c.k))];
 if (slug === "kia") { const cv = MODELS.find(m => m.k === "Carnival"); if (cv) cv.n = "Carnival/Sedona"; }
 const M = k => MODELS.find(m => m.k === k);
 const def = NC ? MODELS.find(m => m.img) : M(C[0].k);
 const cams = [...new Map(C.map(c => [c.cam[0], c.cam])).values()];
 const camsP = cams.filter(p => p[1]).sort((a, b) => +a[1].replace(/\./g, "") - +b[1].replace(/\./g, ""));
 // ---- nhóm xe theo loại thân xe trên hub phim
 const types = Object.keys(GRP).filter(t => MODELS.some(m => m.t === t));
 const MG = Object.fromEntries(MODELS.map(m => [m.k, m.t]));
 const guideRows = FIX8[slug] ? FIX8[slug].cards.map(([ns, tt, need, chk, plan, has]) => { const ks = ns.map(n => { const m = MODELS.find(m => m.n === n); if (!m) throw new Error(slug + ": không có dòng " + n); return m.k; }); return `<div class="vf-gd" data-k="${esc(ks.join("|"))}"><div class="vf-gd__h"><b>${tt}</b><em>${has ? "Đã có ca lắp" : "Kiểm tra tại xe"}</em></div><div class="vf-gd__b"><p><strong>Nhu cầu:</strong> ${need}</p><p><strong>Điểm cần kiểm tra:</strong> ${chk}</p><p><strong>Phương án:</strong> ${plan}</p></div></div>`; }).join("\n") : types.map(g => { const [tt, ch, chk] = GRP[g], ks = MODELS.filter(m => m.t === g);
  return `<div class="vf-gd" data-g="${g}"><div class="vf-gd__h"><b>${tt}</b><span>${ks.map(m => m.n).join(", ")}</span><em>${ch}</em></div><div class="vf-gd__b"><p><strong>Điểm cần kiểm tra:</strong> ${chk}</p></div></div>`; }).join("\n");
 const nGr = types.length;
 const SLOT = [/camera (trước|chính)|gần gương|sau gương|gương chiếu hậu/i, /dây|kỹ thuật viên|thi công|trụ A|nẹp|trần/i, /nguồn|cầu chì|kit|hộp|bộ sản phẩm|set/i, /camera sau|kính (hậu|lưng|sau)|cửa hậu/i, /ứng dụng|điện thoại|app|giao diện/i];
 const POOL = C.flatMap(c => (CIMG[c.s] || []).map(x => ({ ...x, alt: x.alt.replace(/^Hình \d+[.:]\s*/, "").trim(), c })));
 { const bad = x => /minh họa|mô phỏng|hộp|thân máy|thumbnail|infographic|sơ đồ/i.test(x.alt) || /-tn|thumb|hop-san-pham|than-may|hop-camera/i.test(x.src); const ok = x => !bad(x) && !/hiển thị|màn hình|giao diện/i.test(x.alt + x.src) && !/hien-thi|man-hinh/.test(x.src); let pk = null; for (const pass of [1, 2]) { for (const c of C) { const x = (CIMG[c.s] || []).find(x => x.src !== c.img && ok(x) && (pass === 2 || x.alt.includes(B))); if (x) { pk = { ...c, img: x.src, t: x.alt.replace(/^Hình \d+[.:]\s*/, "").replace(/\s*tại Auto365.*$|\.\s*$/, "").trim() || c.t }; break; } } if (pk) break; } if (pk) HERO = pk; }
 // Mercedes: ảnh đầu trang là camera đã gắn cạnh gương, không dùng ảnh ngoại thất xe đời cũ (owner 31/12/2026)
 if (slug === "mercedes") HERO = { ...C[0], img: "https://auto365.vn/uploads/images/pages/can-canh-camera-hanh-trinh.webp", t: "Camera Vietmap TS-2K Lite lắp trên Mercedes-Benz E280 2009" };
 const NM = MODELS.filter(m => m.img).length, COLS = Math.min(4, Math.ceil(NM / 4)); // khung xe cao bằng form bên cạnh, thẻ nhỏ 4 hàng, dư thì cuộn; ít xe thì ảnh trái tên phải (owner 31/12/2026)
 const RIMG = JSON.parse(fs.readFileSync(path.join(__dirname, "rel-images.json"), "utf8"));
 for (const [u] of (REL[slug] || [])) for (const x of (RIMG[u] || [])) if (/thi công thật|trong ca|ca [A-Z0-9]|ca CX-5|ca Mazda|Ảnh tham khảo: (A510|camera sau|thao tác)/i.test(x.alt) && !/mockup|mô phỏng|minh họa|infographic|sơ đồ|nguồn hãng|checklist|giá/i.test(x.alt)) POOL.push({ c: { s: u, t: B }, src: x.src, alt: x.alt.replace(/^Ảnh (thi công thật Auto365|tham khảo): /,"").replace(/. (Bài|Ảnh|Không|Hotline|vị trí xe|quan sát)[^]*$/,"").trim() });
 const used = new Set(slug === "mercedes" ? [HERO.img] : []), usedCase = {};
 const KI = SLOT.map(re => { const cand = POOL.filter(x => re.test(x.alt) && !used.has(x.src)).sort((a, b) => (usedCase[a.c.s] || 0) - (usedCase[b.c.s] || 0))[0];
  if (!cand) return { re: true }; used.add(cand.src); usedCase[cand.c.s] = (usedCase[cand.c.s] || 0) + 1;
  const alt = /Ford|Toyota|Kia|Honda|Hyundai|Mazda|Mitsubishi|Subaru|Audi|Jeep|Mercedes|Peugeot|Suzuki/.test(cand.alt) ? cand.alt : cand.alt + " – " + cand.c.t.replace(/ lắp .*/, "");
  return { src: cand.src, alt }; });
 KI.forEach((k, i) => { if (k && k.re) { const c2 = POOL.filter(x => !used.has(x.src) && !/^Hình|trong bộ ảnh|trong hồ sơ/.test(x.alt)).sort((a, b) => (usedCase[a.c.s] || 0) - (usedCase[b.c.s] || 0))[0] || POOL.find(x => !used.has(x.src)); if (!c2) { KI[i] = null; return; } used.add(c2.src); usedCase[c2.c.s] = (usedCase[c2.c.s] || 0) + 1; KI[i] = { src: c2.src, alt: /Ford|Toyota|Kia|Honda|Hyundai|Mazda|Mitsubishi|Subaru|Audi|Jeep|Mercedes|Peugeot|Suzuki/.test(c2.alt) ? c2.alt : c2.alt + " – " + c2.c.t.replace(/ lắp .*/, "") }; } });
 const kimg = (i, def) => KI[i] ? `<img src="${KI[i].src}" alt="${esc(KI[i].alt)}" loading="lazy" width="800" height="450">` : def;
 const X = FIX8[slug], RR = R8[slug];
 const BC = X ? { ...BCOPY[slug], notes: BCOPY[slug].notes.map((v, i) => (X.notes || {})[i] || v), faq: BCOPY[slug].faq.map((v, i) => (X.faq || {})[i] || v) } : BCOPY[slug]; if (!BC) throw new Error("thiếu brand-copy: " + slug);
 const HS = [...slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
 const pick = (i, arr) => arr[(HS + i * 5) % arr.length];
 const TOPM = MODELS.filter(m => m.img).slice(0, 3).map(m => B + " " + m.n), TOP = TOPM.join(", ");
 const GN = types.map(t => GRP[t][0].toLowerCase()).join(", ");
 const CAMS = cams.map(p => p[0]).slice(0, 3).join(", ");
 const LAST = C[0] ? C[0].t.replace(/ lắp .*/, "") : "";
 // ---- markup
 const logo = hasLogo ? `<img src="hinh/logo.webp" alt="" width="40" height="20">` : "";
 const models = MODELS.filter(m => m.img).sort((a, b) => (b === def) - (a === def)).map(m => `<button type="button" class="vf-model" data-name="${esc(m.n)}" data-m="${m.k}" aria-pressed="${m === def}">${caseKeys.includes(m.k) ? "<i>Đã lắp camera</i>" : ""}<img src="hinh/${m.img}.webp" alt="${esc(B + " " + m.n)}" loading="lazy" width="300" height="200"><span><b>${m.n}</b></span></button>`).join("");
 const cases = C.map(c => `<a class="vf-case" data-m="${c.k}" href="https://auto365.vn/${c.s}" target="_blank" rel="noopener"><span class="vf-case__img"><img src="${c.img}" alt="${esc(c.t)} tại Auto365" loading="lazy" width="800" height="450"></span><span class="vf-case__b"><span class="vf-case__xe">${logo}${M(c.k).n.startsWith(B) ? "" : B + " "}${/sedona/i.test(c.t) ? "Sedona" : /carnival/i.test(c.t) ? "Carnival" : M(c.k).n}</span><span class="vf-case__t">${c.t}</span><span class="vf-case__loc">Trụ Sở Chính, TP.HCM · ${c.d}</span><span class="vf-case__f"><span class="vf-case__p"${X ? ` style="white-space:normal"` : ""}>${c.cam[1] ? c.cam[0] + " " + casePrice(c.cam, c.t).replace(/\s*·\s*<b>.*<\/b>/, "") : c.cam[0]}${X && !/trước/.test(c.cam[1] ? casePrice(c.cam, c.t) : "") ? " " + X.cfg : ""}</span>${X ? `<span class="vf-case__loc" style="white-space:normal">Parking Mode: ${X.pk}</span>` : ""}<strong>Xem chi tiết →</strong></span></span></a>`).join("\n  ");
 const chips = ["", ...caseKeys].map(k => `<button type="button" data-v="${k}" aria-pressed="${!k}">${k ? M(k).n : "Tất cả"}</button>`).join("");
 const bre = new RegExp(B.split("-")[0], "i");
 const VL = [...(VB[slug] || []), ...V.filter(v => !(VB[slug] || []).some(x => x[0] === v[0]))].slice(0, 3);
 const vids = VL.map(([id, t]) => `<button type="button" class="vf-vid" data-yt="${id}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><span>▶</span>${bre.test(t) ? "" : `<i class="vf-vid__tag">${/^Đánh giá/.test(t) ? "Đánh giá model" : "Minh họa trên xe khác"}</i>`}<b>${t}</b></button>`).join("\n  ");
 const carOpts = MODELS.map(m => `<option${m === def ? " selected" : ""}>${esc(B + " " + m.n)}</option>`).join("") + `<option>${B} khác</option>`;
 // ---- branch block từ hub phim
 let branch = src.match(/<section class="vf-sec" id="chi-nhanh">[\s\S]*?<\/div><\/section>\n/)[0];
 branch = branch.replace(/\s*<p class="vf-sub">[^<]*<\/p>/, "");
 if (!branch.includes("8:30 – 18:30, tất cả các ngày")) throw new Error("branch hours " + slug);
 branch = branch.split("8:30 – 18:30, tất cả các ngày").join("08:30 – 18:30, T2–T7 (Chủ nhật nghỉ)")
  .replace(/xem mẫu phim 3M thực tế, đo thử trên kính xe [^<.]+ trước khi chọn/, `xem camera thực tế và để kỹ thuật viên tư vấn vị trí lắp trên xe ${B}`)
  .replace(/<small>Phim cách nhiệt 3M<\/small><b>0365 365 365<\/b>/, "<small>Camera hành trình</small><b>0365 365 911</b>")
  .replace(/tel:0365365365/g, "tel:0365365911").replace(/zalo\.me\/0365365365/g, "zalo.me/0365365911")
  .replace(/Điện tử 3M, tra theo biển số/, "Chính hãng theo từng mẫu camera").split("chi nhánh gần bạn").join("chi nhánh gần nhất với khu vực").split("</em> gần bạn</h2>").join("</em> theo tỉnh, thành</h2>");
 if (/0365 ?365 ?365|phim 3M/i.test(branch)) throw new Error("branch còn nội dung phim " + slug);
 const css = src.match(/<style>[\s\S]*?<\/style>\n<style id="vf-tap">[\s\S]*?<\/style>/)[0];
 // ---- FAQ
 const camList = camsP.map(p => p[0] + (p[0]==="70mai T400" ? " bộ trước/sau/cabin " + p[1] : FR[p[0]] ? " camera trước " + p[1] + "đ, bộ trước – sau " + FR[p[0]] : " " + p[1]) + "đ").join(", ");
 const FAQ = [
  [`Lắp camera hành trình có ảnh hưởng hệ thống điện xe ${B} không?`, `Kỹ thuật viên đi dây âm theo nẹp trần và trụ A, kiểm tra phương án cấp nguồn theo đời xe và phiên bản trước khi lắp. Với xe có camera, cảm biến hỗ trợ lái sau gương, vị trí gắn camera hành trình được chọn để không che vùng quan sát của cụm cảm biến. Chủ xe nên hỏi thêm đại lý ${B} về chính sách bảo hành của xe mình.`],
  [`Nên chọn camera 1 kênh hay 2 kênh cho xe ${B}?`, pick(17, [`Với xe ${B}, camera 1 kênh ghi hình phía trước, phù hợp đi phố hằng ngày.`, `Camera 1 kênh chỉ ghi phía trước, phù hợp xe ${B} chủ yếu đi phố.`]) + ` Camera 2 kênh ghi cả trước và sau, phù hợp xe đi nhiều, hay đỗ ngoài đường hoặc cần bằng chứng khi bị va chạm từ phía sau. Xe nhiều chỗ có thể cân nhắc 3 kênh có cabin. Kỹ thuật viên tư vấn theo dòng xe và nhu cầu thực tế.`],
  [`Camera có ghi hình khi xe ${B} đã tắt máy không?`, `Có, nếu camera hỗ trợ chế độ giám sát đỗ xe (Parking Mode) và được lắp kèm bộ kit nguồn. Parking Mode vẫn tiêu thụ điện. Kit phù hợp có thể ngắt cấp điện cho camera tại ngưỡng cài đặt để hạn chế xả ắc quy. Kỹ thuật viên xác nhận thiết bị, điều kiện và bảo hành theo đúng phiên bản xe. Chi phí kit báo riêng theo xe. Tham khảo: hướng dẫn kit nguồn 70mai UP04 (70mai.com).`],
  [`Giá camera hành trình cho xe ${B} bao nhiêu?`, `Giá thiết bị niêm yết trên auto365.vn (đối chiếu 26/12/2026) từ 1.790.000đ (70mai A210, chỉ camera trước; bộ trước – sau A210 2.190.000đ).${X ? " " + X.price : camList ? ` Các mẫu đã lắp trên xe ${B} tại Auto365: ${camList}.` : ""} ${(X && X.tail) || "Đây là giá thiết bị đã gồm VAT; công lắp và phụ kiện (kit Parking Mode, thẻ nhớ) báo theo xe khi tư vấn."}`],
  [`Lắp camera hành trình cho xe ${B} ở đâu?`, `Chủ xe có thể đến Auto365.vn – Trụ Sở Chính, số 4/4/1/7 Đường Số 3, Phường Hiệp Bình, TP. Hồ Chí Minh (08:30–18:30 thứ Hai đến thứ Bảy, Chủ nhật nghỉ) hoặc tìm chi nhánh Auto365 theo tỉnh/thành. Hotline camera hành trình: 0365 365 911.`],
 ];
 if (RR) RR.f.forEach((a, i) => { FAQ[i][1] = a; });
 FAQ.unshift(...BC.faq);
 const sents = BC.intro.match(/[^.]+\./g).map(x => x.trim());
 const FACT = sents.find(x => !/Auto365/.test(x)) || sents[0];
 const CM = [...new Set(C.map(c => M(c.k).n))].join(", ");
 const LEAD_X = {
  "acura": "Camera hành trình cho xe Acura là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với MDX, RDX, TLX, nên chọn thân máy nhỏ, gắn lệch về phía ghế phụ để không che cụm camera AcuraWatch (nếu xe có). Dây đi âm theo trụ A, nguồn lấy từ hộp cầu chì theo từng đời xe nhập.",
  "baic": "Camera hành trình cho xe BAIC là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với Beijing X7, X55, BJ40 Plus, bộ 2 kênh trước – sau giúp ghi đủ hai đầu xe. Camera trước gắn sau gương; trên BJ40 cửa sau mở ngang, dây camera sau đi qua phía bản lề trên.",
  "bmw": "Camera hành trình cho xe BMW là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với 3 Series, 5 Series, X3, X5, nên chọn thân máy nhỏ gắn trong vùng chấm đen, tránh cụm camera hỗ trợ lái (nếu xe có). Nhiều xe BMW đặt ắc quy ở cốp nên điểm lấy nguồn được chọn theo từng đời xe.",
  "byd": "Camera hành trình cho xe BYD là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với Atto 3, Dolphin, Seal, Sealion 6, nên chọn thân máy gọn gắn sau gương, tránh cụm camera hỗ trợ lái (nếu xe có). Nguồn lấy từ hệ thống 12V, không can thiệp phần điện cao áp.",
  "chery": "Camera hành trình cho xe Chery là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Tiggo 4 Pro, Tiggo 7 Pro phù hợp bộ 2 kênh trước – sau; Tiggo 8 Pro ba hàng ghế có thể dùng bộ 3 kênh có cabin. Camera gắn sau gương, hoạt động độc lập với camera 360 theo xe (nếu có).",
  "chevrolet": "Camera hành trình cho xe Chevrolet là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Spark, Cruze, Captiva phù hợp thân máy gọn gắn sau gương; bán tải Colorado gắn camera sau trên kính cabin sau. Với xe đã qua sử dụng, cần kiểm tra cầu chì và ắc quy trước khi lấy nguồn.",
  "daewoo": "Camera hành trình cho xe Daewoo là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với Lacetti, Gentra, Matiz, nên chọn thân máy nhỏ để không che tầm nhìn; bộ 1 hoặc 2 kênh có thể đủ dùng hằng ngày. Xe đã dùng lâu năm cần kiểm tra cầu chì và ắc quy trước khi lấy nguồn.",
  "gac": "Camera hành trình cho xe GAC là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. SUV GS8 phù hợp bộ 2 kênh trước – sau; MPV M8 chở gia đình có thể dùng bộ 3 kênh có cabin. Camera gắn sau gương, tránh cụm camera hỗ trợ lái (nếu xe có), dây camera sau đi âm trong trần.",
  "haval": "Camera hành trình cho xe Haval là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với H6, Jolion, nên chọn thân máy gọn gắn sau gương, tránh cụm camera hỗ trợ lái và cảm biến mưa (nếu xe có). Dây camera sau chừa độ dư ở cửa cốp; bản hybrid cần kiểm tra nguồn 12V trước khi lắp.",
  "hongqi": "Camera hành trình cho xe Hongqi là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với H5, H9, HS5, nên chọn thân máy nhỏ nằm khuất sau gương để khoang lái gọn. Dây đi âm theo nẹp trần, trụ A; E-HS9 thuần điện lấy nguồn từ hệ thống 12V, không can thiệp phần điện cao áp.",
  "infiniti": "Camera hành trình cho xe Infiniti là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với QX50, QX60, QX80, nên chọn thân máy gọn gắn sau gương, tránh cụm cảm biến theo từng đời xe. Trên QX80 cỡ lớn, dây camera sau đi trong trần và cột D; ắc quy cần kiểm tra trước khi dùng Parking Mode.",
  "isuzu": "Camera hành trình cho xe Isuzu là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. D-Max gắn camera sau trên kính cabin sau; mu-X 7 chỗ có thể dùng bộ 3 kênh có cabin. Xe hay chạy đường dài, đường xấu nên chọn giá đỡ chắc, dây đi âm theo trụ A và cố định kỹ.",
  "jaecoo": "Camera hành trình cho xe Jaecoo là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với J5, J7, nên chọn thân máy gọn gắn sau gương, tránh cụm camera hỗ trợ lái (nếu xe có). Dây đi âm, không khoan cắt nội thất; bản EV và PHEV lấy nguồn từ hệ thống 12V qua hộp cầu chì.",
  "land-rover": "Camera hành trình cho xe Land Rover là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với Range Rover, Discovery, Defender, camera nên gắn sau gương, tránh vùng dây sấy kính lái và cụm cảm biến (nếu xe có). Trên Defender cửa sau mở ngang, dây camera sau đi qua phía bản lề trên.",
  "lexus": "Camera hành trình cho xe Lexus là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với ES, RX, NX, LX, nên chọn thân máy gọn gắn sau gương, tránh cụm camera Lexus Safety System+ (nếu xe có). Bản hybrid lấy nguồn 12V qua hộp cầu chì, không can thiệp hệ thống hybrid.",
  "mg": "Camera hành trình cho xe MG là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. MG5 đi phố có thể dùng bộ 1 kênh hoặc 2 kênh; ZS, HS, RX5 phù hợp bộ 2 kênh trước – sau. Camera gắn sau gương, tránh cụm camera MG Pilot (nếu xe có); MG4 EV lấy nguồn từ hệ thống 12V.",
  "mini": "Camera hành trình cho xe MINI là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Cooper, Clubman, Countryman có kính lái nhỏ nên chọn thân máy nhỏ, gắn sát sau gương. Dây camera sau đi qua cửa cốp; một số bản đặt ắc quy ở cốp nên điểm lấy nguồn được chọn theo từng đời xe.",
  "nissan": "Camera hành trình cho xe Nissan là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Almera phù hợp bộ 1 hoặc 2 kênh thân nhỏ; bán tải Navara gắn camera sau trên kính cabin sau. Dây đi âm theo nẹp trần, trụ A; Kicks e-Power lấy nguồn 12V, không can thiệp hệ thống e-Power.",
  "omoda": "Camera hành trình cho xe Omoda là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với C5, E5, nên chọn thân máy gọn gắn sau gương, chỉnh góc theo kính lái dốc và tránh cụm camera hỗ trợ lái (nếu xe có). E5 thuần điện lấy nguồn từ hệ thống 12V, không can thiệp phần điện cao áp.",
  "porsche": "Camera hành trình cho xe Porsche là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Macan, Cayenne, Panamera phù hợp thân máy nhỏ gắn sau gương; 911 kính lái dốc nên chọn loại rất nhỏ, gắn sát gương. Dây đi âm theo nẹp trần, trụ A; Taycan thuần điện lấy nguồn từ hệ thống 12V.",
  "ssangyong": "Camera hành trình cho xe SsangYong là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Tivoli, Korando phù hợp bộ 2 kênh trước – sau; Rexton 7 chỗ có thể dùng bộ 3 kênh có cabin. Bán tải Musso gắn camera sau trên kính cabin sau; ắc quy và cầu chì cần kiểm tra trước khi lấy nguồn.",
  "volkswagen": "Camera hành trình cho xe Volkswagen là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Tiguan, Teramont, Virtus phù hợp bộ 2 kênh trước – sau; MPV Viloran có thể dùng bộ 3 kênh có cabin. Camera gắn sau gương, tránh cảm biến mưa và camera hỗ trợ lái (nếu xe có), nguồn lấy qua chân cầu chì phụ.",
  "volvo": "Camera hành trình cho xe Volvo là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. XC40, XC60 phù hợp bộ 2 kênh trước – sau; XC90 bảy chỗ có thể dùng bộ 3 kênh có cabin. Camera gắn lệch khỏi cụm Pilot Assist sau gương (nếu xe có); bản Recharge lấy nguồn từ hệ thống 12V.",
  "wuling": "Camera hành trình cho xe Wuling là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Hongguang MiniEV, Bingo có kính lái nhỏ, chủ yếu đi phố nên phù hợp thân máy nhỏ, bộ 1 hoặc 2 kênh. Camera gắn sát gương, nguồn lấy từ ắc quy 12V; cần cân nhắc thời gian đỗ trước khi dùng Parking Mode.",
  "zeekr": "Camera hành trình cho xe Zeekr là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với Zeekr X, 7X, 009, nên chọn thân máy gọn, gắn lệch khỏi cụm camera hỗ trợ lái sau gương (nếu xe có). Nguồn lấy từ hệ thống 12V qua hộp cầu chì; Parking Mode dùng kit ngắt theo ngưỡng điện áp.",
  "audi": "Camera hành trình cho xe Audi là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với A4, A6, Q3, Q5, Q7, nên chọn thân máy nhỏ gắn trong vùng chấm đen sau gương, tránh cảm biến mưa và camera hỗ trợ lái (nếu xe có). Nguồn lấy qua chân cầu chì phụ, không cắt nối dây zin.",
  "mercedes": "Camera hành trình cho xe Mercedes-Benz là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với C-Class, E-Class, GLC, GLE, nên chọn thân máy gọn gắn sau gương, tránh cụm camera hỗ trợ lái (nếu xe có). Dây đi âm theo nẹp trần, phía ngoài túi khí rèm, nguồn lấy theo từng đời xe.",
  "peugeot": "Camera hành trình cho xe Peugeot là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với 2008, 3008, 408, 5008, nên chọn thân máy gọn gắn trong vùng chấm đen sau gương, tránh cụm camera hỗ trợ lái (nếu xe có). Dây đi âm theo nẹp trần, trụ A, không vướng tầm nhìn i-Cockpit.",
  "jeep": "Camera hành trình cho xe Jeep là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với Wrangler, Grand Cherokee, Gladiator, nên chọn thân máy gọn gắn sau gương và chỉnh góc theo kính lái dựng đứng. Trên Wrangler mui tháo rời, dây camera sau đi theo khung xe; nguồn lấy theo từng đời xe.",
  "suzuki": "Camera hành trình cho xe Suzuki là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Swift, Jimny, Ciaz có kính lái cỡ nhỏ nên chọn thân máy nhỏ, gắn sát gương; XL7, Ertiga phù hợp bộ 2 kênh trước – sau. Dây đi âm theo nẹp trần, trụ A, nguồn lấy theo từng đời xe.",
  "skoda": "Camera hành trình cho xe Skoda là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với Kodiaq, Karoq, Slavia, Kushaq, nên chọn thân máy gọn gắn sau gương, tránh cụm camera hỗ trợ lái (nếu xe có). Dây đi âm theo nẹp trần, trụ A, nguồn lấy từ hộp cầu chì theo từng đời xe.",
  "geely": "Camera hành trình cho xe Geely là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với Coolray, Monjaro, Okavango, EX5, nên chọn thân máy gọn gắn sau gương, tránh cụm camera hỗ trợ lái (nếu xe có). Dây đi âm theo nẹp trần, trụ A; EX5 thuần điện lấy nguồn từ hệ thống 12V.",
  "lynk-co": "Camera hành trình cho xe Lynk & Co là thiết bị gắn trên kính lái để ghi hình khi xe chạy, và khi đỗ nếu có Parking Mode. Với 01, 05, 06, 08, 09, nên chọn thân máy gọn gắn sau gương, tránh cụm camera hỗ trợ lái (nếu xe có). Dây đi âm theo nẹp trần, trụ A; bản PHEV lấy nguồn từ hệ thống 12V, không can thiệp phần điện cao áp.",
  toyota: "Camera hành trình cho xe Toyota tại Auto365.vn gồm loại 1 kênh, 2 kênh trước – sau hoặc 3 kênh có cabin, chọn theo dòng xe và nhu cầu ghi hình khi đỗ.",
  ford: "Camera hành trình cho xe Ford tại Auto365.vn gồm loại 1 kênh, 2 kênh trước – sau hoặc 3 kênh có cabin, chọn theo dòng xe và nhu cầu ghi hình khi đỗ.",
  mitsubishi: "Camera hành trình cho xe Mitsubishi tại Auto365.vn gồm loại 1 kênh, 2 kênh trước – sau hoặc 3 kênh có cabin, chọn theo dòng xe và nhu cầu ghi hình khi đỗ.",
  kia: "Camera hành trình cho xe Kia tại Auto365.vn gồm loại 1 kênh, 2 kênh trước – sau hoặc 3 kênh có cabin, chọn theo dòng xe và nhu cầu ghi hình khi đỗ.",
  honda: "Camera hành trình cho xe Honda (City, Civic, CR-V, HR-V, BR-V) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thiết kế gọn sau gương và gắn lệch ngoài vùng quan sát của cụm Honda Sensing (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  hyundai: "Camera hành trình cho xe Hyundai (Accent, Grand i10, Elantra, Creta, Kona, Tucson, Santa Fe, Custin) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera Hyundai SmartSense (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  mazda: "Camera hành trình cho xe Mazda (Mazda2, Mazda3, CX-3, CX-5, CX-30, CX-8) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera i-Activsense (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  subaru: "Camera hành trình cho xe Subaru (Forester, Outback, XV) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn và gắn lệch ngoài vùng quan sát của cụm camera kép EyeSight phía trên kính lái. Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe."
 };
 // Sapo 17 hãng có ca: sapo-17.js (owner chốt 30/12/2026)
 const LEAD = SAPO17[slug] || (X && X.lead) || LEAD_X[slug] || `Chọn camera hành trình cho xe ${B} theo dòng xe, vị trí gắn và nhu cầu ghi hình khi đỗ. ${FACT.length > 130 ? FACT.split(/;\s*/)[0].replace(/\.?$/, ".") : FACT} ${NC ? `Kỹ thuật viên kiểm tra xe trước khi tư vấn mẫu, lắp tại Trụ Sở Chính TP.HCM và hơn 90 chi nhánh.` : `Auto365 tư vấn và lắp camera hành trình cho xe ${B} tại Trụ Sở Chính TP.HCM và hơn 90 chi nhánh, kèm ảnh thi công các ca thực tế.`}`;
 const URL = "https://auto365.vn/camera-hanh-trinh/" + slug;
 const ld = { "@context": "https://schema.org", "@graph": [
  { "@type": "WebPage", "name": "Lắp camera hành trình cho xe " + B, "url": URL, "description": LEAD, "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".vf-lead", "#faq summary"] }, "inLanguage": "vi", "datePublished": ["toyota", "ford", "mitsubishi", "kia"].includes(slug) ? "2026-12-10" : NEW14.includes(slug) ? "2026-12-14" : TODAY, "dateModified": "2026-12-31", "lastReviewed": SAPO17[slug] ? "2026-12-30" : NEW22.includes(slug) ? "2026-12-25" : NEW22B.includes(slug) ? "2026-12-26" : NEW14B.includes(slug) ? "2026-12-14" : NEW14.includes(slug) ? "2026-12-14" : NEW12.includes(slug) ? "2026-12-12" : "2026-12-11", "reviewedBy": { "@type": "Person", "@id": "https://auto365.vn/tac-gia/nguyen-quang-dao#person", "name": "Nguyễn Quang Đạo", "url": "https://auto365.vn/tac-gia/nguyen-quang-dao", "jobTitle": "Giám đốc điều hành Auto365.vn – Trụ sở chính" }, "publisher": { "@type": "Organization", "name": "Auto365", "url": "https://auto365.vn/" }, "primaryImageOfPage": HERO.img },
  { "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Trang chủ", "item": "https://auto365.vn/" }, { "@type": "ListItem", "position": 2, "name": "Camera hành trình ô tô", "item": "https://auto365.vn/camera-hanh-trinh-o-to" }, { "@type": "ListItem", "position": 3, "name": B, "item": URL }] },
  { "@type": "Service", "name": "Lắp camera hành trình cho xe " + B, "serviceType": "Lắp đặt camera hành trình ô tô", "areaServed": "VN", "provider": { "@type": "AutoRepair", "name": "Auto365", "url": "https://auto365.vn/", "telephone": "+84365365911" },
   "hasOfferCatalog": { "@type": "OfferCatalog", "name": "Camera hành trình cho " + B, "itemListElement": camsP.flatMap(p => { const o = (pr, cfg) => ({ "@type": "Offer", "price": pr.replace(/\./g, ""), "priceCurrency": "VND", "priceSpecification": { "@type": "PriceSpecification", "price": pr.replace(/\./g, ""), "priceCurrency": "VND", "valueAddedTaxIncluded": true }, "description": "Giá thiết bị tham khảo " + cfg + ", đã gồm VAT; công lắp, bộ kit và thẻ nhớ báo giá riêng.", "url": "https://auto365.vn/" + p[2], "itemOffered": { "@type": "Product", "name": "Camera hành trình " + p[0] + " (" + cfg + ")", "image": p[3] } }); if (p[0] === "70mai T400") return [o(p[1], "bộ trước/sau/cabin")]; if (FR[p[0]]) return [o(p[1], "camera trước"), o(FR[p[0]], "bộ trước – sau")]; return [o(p[1], "theo cấu hình trên trang sản phẩm")]; }) } },
  { "@type": "FAQPage", "mainEntity": FAQ.map(([q, a]) => ({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": a } })) },
 ] };
 const ctaBtns = `<div class="vf-cta__b"><a class="vf-btn vf-btn--red" href="#bao-gia" data-quote>Nhận báo giá</a><a class="vf-btn vf-btn--ghost" href="tel:0365365911">☎ 0365 365 911</a><a class="vf-btn vf-hero__zalo" href="https://zalo.me/0365365911" target="_blank" rel="noopener">Zalo</a></div>`;
 const formBody = (carId, pkId) => `<div class="vf-lf-g">
  <label class="vf-lf-f">Họ và tên<input class="vf-in" name="fullname" placeholder="Nhập họ tên" autocomplete="name" required></label>
  <label class="vf-lf-f">Số điện thoại<input class="vf-in" name="phone" type="tel" inputmode="tel" placeholder="Nhập số điện thoại" autocomplete="tel" required></label>
  <label class="vf-lf-f">Dòng xe ${B}<select class="vf-in" name="car_model" id="${carId}">${carOpts}</select></label>
  <label class="vf-lf-f">Tỉnh / thành phố<select class="vf-in" name="city" autocomplete="address-level1" required><option value="">Chọn tỉnh / thành phố</option>${CITIES}</select></label>
  <label class="vf-lf-f vf-lf-full">Nhu cầu<select class="vf-in" name="need" id="${pkId}"><option>Chưa rõ, cần tư vấn</option><option>Camera trước</option><option selected>Camera trước + sau</option><option>Camera 3 kênh có cabin</option><option>Camera có Parking Mode</option><option>Camera có 4G / Cloud</option><option>Tư vấn chọn model</option></select></label>
 </div>
 <input type="text" name="form-honey" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
 <label class="vf-ck"><input type="checkbox" name="consent" required><span>Tôi đồng ý để Auto365 sử dụng thông tin này để liên hệ tư vấn theo <a href="https://auto365.vn/chinh-sach-bao-mat-tai-auto365" target="_blank" rel="noopener">Chính sách bảo mật</a>.</span></label>
 <button class="vf-btn vf-btn--red" type="submit">Gửi thông tin tư vấn</button>
 <div class="vf-msg" role="status"></div>
 <div class="vf-lf-alt"><a href="tel:0365365911">Gọi 0365 365 911</a><a href="https://zalo.me/0365365911" target="_blank" rel="noopener">Nhắn Zalo</a></div>`;
 const DM = def || MODELS.find(m => m.img); const img2 = DM ? { img: "hinh/" + DM.img + ".webp", t: B + " " + DM.n } : { img: "https://auto365.vn/uploads/images/pages/ky-thuat-viebn-tien-hanh-lap-dat-camera-hanh-trinh-1791349247.webp", t: "Kỹ thuật viên Auto365 lắp camera hành trình" }; let img3 = { img: "https://auto365.vn/uploads/images/pages/ky-thuat-viebn-tien-hanh-lap-dat-camera-hanh-trinh-1791349247.webp", t: "Kỹ thuật viên Auto365 đi dây camera hành trình" };
 const pickU = re => { const x = POOL.filter(p => !used.has(p.src) && re.test(p.alt))[0] || null; if (x) used.add(x.src); return x; };
 const k3 = pickU(/kỹ thuật viên|thi công|lắp đặt|căn chỉnh/i), k4 = pickU(/ứng dụng|điện thoại|app|màn hình|giao/i);
 if (k3) img3 = { img: k3.src, t: k3.alt };
 const BG4 = k4 ? { img: k4.src, t: k4.alt } : { img: "https://auto365.vn/uploads/images/pages/vinfast-vf8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau-4.webp", t: "Kiểm tra video camera trên điện thoại khi bàn giao tại Auto365" };
 // Ảnh nhỏ cạnh mục lưu ý: ảnh camera đã gắn, ưu tiên ca đúng hãng chưa dùng, rồi ca hãng khác cùng mẫu
 const NOTE = (() => { const ok = x => /vị trí|gương|kính lái|camera trước/i.test(x.alt) && !/^bộ camera|hộp|minh họa|mô phỏng|màn hình|hiển thị|trước khi|cảm biến/i.test(x.alt) && x.src !== HERO.img && !used.has(x.src);
  const car = c => c.t.replace(/ (lắp|nâng cấp|sử dụng) .*/, ""); let x = POOL.find(ok);
  if (!x) for (const c of [...OTHER, ...RC]) { const y = (CIMG[c.s] || []).find(ok); if (y) { x = { ...y, c }; break; } }
  if (!x) return { src: U + "pages/auto365vn-vinfast-vf3-70mai-4k-a810-lite-02-camera-truoc-img_6ab5f81165c290.21369568.webp", t: "Camera trước 70mai A810 Lite lắp trên VinFast VF 3" };
  used.add(x.src); const a = x.alt.replace(/^Hình \d+[.:]\s*/, "").replace(/\s*tại Auto365.*$|\.\s*$/, "").trim(), n = car(x.c); return { src: x.src, t: norm(a).includes(norm(n).slice(0, 8)) ? a : a + " – " + n }; })();
 const A810 = P[0];

 const html = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${RR ? esc(RR.title) : `Camera hành trình cho xe ${B} – Chọn mẫu theo dòng xe | Auto365`}</title>
<meta name="description" content="${RR ? esc(RR.desc) : `Chọn camera hành trình theo dòng xe ${B}. ${NC ? "Xem" : "Xem ca lắp thực tế tại Auto365,"} mẫu camera phù hợp và lưu ý nguồn điện, camera sau, Parking Mode trước khi đặt lịch.`}">
<meta name="robots" content="noindex,nofollow">
<link rel="canonical" href="${URL}">
<meta property="og:type" content="website">
<meta property="og:title" content="Lắp camera hành trình cho xe ${B} | Auto365">
<meta property="og:description" content="Chọn camera hành trình theo từng dòng xe ${B}, giá niêm yết${NC ? " và điểm cần kiểm tra trước khi lắp" : " và " + C.length + " ca đã lắp tại Auto365"}.">
<meta property="og:url" content="${URL}">
<meta property="og:image" content="${HERO.img}">
<link rel="preload" as="image" href="${HERO.img}" fetchpriority="high">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${css}
${extraCss}
${["honda","hyundai","peugeot"].includes(slug) ? "<style>@media(max-width:767px){.vf-case__xe{flex-wrap:wrap}.vf-case__xe img{width:auto;max-width:64px;object-fit:contain}}</style>\n" : ""}<style>#vf-models.is-fit{grid-template-columns:repeat(${COLS},minmax(0,1fr))!important;position:relative;align-content:start;padding:0;margin:0}#vf-models.is-fit .vf-model{display:flex;flex-direction:column;min-height:0;height:100%;box-sizing:border-box}#vf-models.is-fit .vf-model img{flex:1 1 0;min-height:0;aspect-ratio:auto;object-fit:contain;background:#fff}#vf-models.is-fit .vf-model span{flex:none;padding:7px 12px 9px}${COLS < 3 ? "#vf-models.is-fit .vf-model{flex-direction:row;align-items:center}#vf-models.is-fit .vf-model img{flex:0 0 auto;width:" + (COLS === 1 ? 200 : 170) + "px;height:auto;max-height:calc(100% - 12px);margin-left:8px}#vf-models.is-fit .vf-model span{flex:1;min-width:0}" : ""}#vf-models.is-fit.is-scroll{overflow-x:hidden!important;overflow-y:scroll!important;padding-right:8px;scrollbar-width:thin;scrollbar-color:#9aa0aa #eceef2}</style>
${GOM ? "<style>.vf-cases--gom{margin-top:14px}.vf-cases--gom .vf-case__b{height:100%}.vf-cases--gom .vf-case__f{margin-top:auto}</style>\n" : ""}</head>
<body>
<header class="vf-top"><div class="vf-wrap vf-top__in">
 <a class="vf-logo" href="https://auto365.vn">AUTO<b>365</b></a>
 <nav class="vf-nav"><a href="#chon-xe">Chọn xe</a>${NC ? '' : '<a href="#xe-thuc-te">Xe thực tế</a>'}<a href="#video">Video</a><a href="#chi-nhanh">Chi nhánh</a><a href="#faq">Hỏi đáp</a></nav>
 <a class="vf-btn vf-btn--red" href="tel:0365365911">☎ 0365 365 911</a>
</div></header>

<section class="vf-hero vf-cam-hero"><div class="vf-hero__in"><div class="vf-hero__tx">
 <nav class="vf-bc" aria-label="Breadcrumb"><a href="https://auto365.vn">Trang chủ</a> › <a href="https://auto365.vn/camera-hanh-trinh-o-to">Camera hành trình</a> › <span>${B}</span></nav>
 <h1>Camera hành trình cho xe <em>${B}</em></h1>
 <p class="vf-lead">${LEAD}</p>
 <p class="vf-upd">Cập nhật 31/12/2026 · Kiểm duyệt kỹ thuật: <a href="https://auto365.vn/tac-gia/nguyen-quang-dao" rel="noopener">anh Nguyễn Quang Đạo</a> ·${NC ? "" : " " + C.length + " ca lắp thực tế tại Auto365 ·"} Giá thiết bị theo niêm yết trên auto365.vn</p>
 <ul class="vf-ico">
  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg><span>Ghi hình<br>2K – 4K</span></li>
  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/></svg><span>Ghi trước<br>và sau</span></li>
  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 17V8h4a3 3 0 0 1 0 6H9"/></svg><span>Giám sát<br>khi đỗ xe</span></li>
  <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg><span>Xem video<br>trên điện thoại</span></li>
 </ul>
 <div class="vf-hero__cta"><a class="vf-btn vf-btn--red" href="#bao-gia" data-quote>Nhận báo giá</a><a class="vf-btn vf-btn--ghost" href="tel:0365365911">☎ 0365 365 911</a><a class="vf-btn vf-hero__zalo" href="https://zalo.me/0365365911" target="_blank" rel="noopener">Zalo</a></div>
</div>
<figure class="vf-cam-fig"><a href="https://auto365.vn/${HERO.s}" target="_blank" rel="noopener"><img src="${HERO.img}" alt="${esc(HERO.t)}${NC ? "" : " tại Auto365"}" width="1200" height="750" fetchpriority="high"></a><figcaption>${NC ? HERO.t : HERO.t + " tại Auto365"}</figcaption></figure>
</div></section>

<section class="vf-sec vf-step1" id="chon-xe"><div class="vf-wrap">
 <h2 class="vf-h2">Chọn dòng xe ${B}</h2>
 <div class="vf-pick vf-cam-pick"><div><div class="vf-models" id="vf-models" role="group" aria-label="Dòng xe ${B}">${models}</div></div>
<div class="vf-side"><form class="vf-quote vf-quote--hero vf-lf" id="bao-gia" action="/api/leads" method="post" novalidate>
 <h2>Tư vấn camera hành trình cho xe ${B}</h2>
 <p>Kỹ thuật viên liên hệ lại tư vấn mẫu camera và báo giá lắp theo xe.</p>
 ${formBody("f-car", "f-pk")}
</form></div>
</div>
</div></section>

<section class="vf-sec" id="kiem-tra"><div class="vf-wrap">
 <h2 class="vf-h2">Lắp camera hành trình cho xe ${B}: kỹ thuật viên kiểm gì trước khi lắp</h2>
 <ul class="vf-chk">
  <li>${kimg(0, `<img src="https://auto365.vn/uploads/images/pages/auto365vn-vinfast-vf3-70mai-4k-a810-lite-02-camera-truoc-img_6ab5f81165c290.21369568.webp" alt="Camera trước 70mai 4K A810 Lite gắn sau gương chiếu hậu tại Auto365" loading="lazy" width="800" height="450">`)}<b>Vị trí camera trước</b><span>${RR ? RR.chk[0] : `Camera hành trình xe ${B} gắn sau gương chiếu hậu, trong vùng gạt mưa, không che tầm nhìn người lái.`}</span></li>
  <li>${kimg(1, `<img src="https://auto365.vn/uploads/images/pages/ky-thuat-viebn-tien-hanh-lap-dat-camera-hanh-trinh-1791349247.webp" alt="Kỹ thuật viên Auto365 đi dây camera hành trình" loading="lazy" width="800" height="450">`)}<b>Đường đi dây</b><span>${RR ? RR.chk[1] : `Dây camera đi âm theo nẹp trần, trụ A và gioăng cửa xe ${B}; không để dây lộ hay vướng túi khí rèm.`}</span></li>
  <li>${kimg(2, `<img src="https://auto365.vn/uploads/images/pages/ky-thuat-vien-lap-dat.webp" alt="Kỹ thuật viên Auto365 lắp camera hành trình Vietmap" loading="lazy" width="800" height="450">`)}<b>Nguồn điện</b><span>${RR ? RR.chk[2] : `Kỹ thuật viên kiểm tra phương án cấp nguồn theo đời xe. Với Parking Mode, kỹ thuật viên xác nhận model và kit nguồn phù hợp trước khi lắp.`}</span></li>
  <li>${kimg(3, `<img src="https://auto365.vn/uploads/images/pages/auto365vn-vinfast-vf3-70mai-4k-a810-lite-02-camera-sau-img_6ab5f81e007693.27269645.webp" alt="Camera sau 70mai A810 Lite gắn trên kính lưng" loading="lazy" width="800" height="450">`)}<b>Camera sau</b><span>${RR ? RR.chk[3] : `Với camera hành trình trước sau cho xe ${B}, kỹ thuật viên kiểm kính lưng, đường sấy kính và vị trí đi dây qua cốp để camera sau ghi hình rõ.`}</span></li>
  <li>${kimg(4, `<img src="https://auto365.vn/uploads/images/pages/vinfast-vf8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau-4.webp" alt="Kiểm tra video camera 70mai trên điện thoại khi bàn giao tại Auto365" loading="lazy" width="800" height="450">`)}<b>Bàn giao</b><span>${RR ? RR.chk[4] : `Bàn giao xe ${B}: cài app, kiểm tra ghi hình ngày – đêm, hướng dẫn trích xuất video và chính sách bảo hành.`}</span></li>
 </ul>
</div></section>

<style>.vf-lf.vf-quote--hero{padding:0 22px 20px;border:1px solid #e3e6eb;border-radius:16px;overflow:hidden;box-shadow:0 14px 36px rgba(20,22,27,.10)}
.vf-lf.vf-quote--hero h2{margin:0 -22px;padding:20px 22px 4px;background:#15171c;color:#fff;font-size:19px;line-height:1.35;font-weight:700;border-top:4px solid #d71920}
.vf-lf.vf-quote--hero h2+p{margin:0 -22px 18px;padding:0 22px 18px;background:#15171c;color:#c9cdd5;font-size:14px;line-height:1.5}
.vf-lf.vf-quote--hero{justify-content:flex-start}.vf-lf .vf-lf-g{display:grid;grid-template-columns:1fr 1fr;gap:14px 12px;margin:0}.vf-cam-pick{margin-top:14px}
.vf-ly{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:28px;align-items:center;margin-top:12px}
.vf-ly .vf-w3{display:block!important;margin:0!important;padding:0!important;overflow:visible!important;background:#fff;border:1px solid var(--line,#e5e7eb);border-radius:14px}
.vf-ly .vf-w3>div{display:grid!important;grid-template-columns:36px 190px minmax(0,1fr)!important;gap:4px 14px!important;align-items:center;width:auto!important;border:0;border-radius:0;padding:12px 16px;background:none}
.vf-ly .vf-w3>div+div{border-top:1px solid var(--line,#e5e7eb)}
.vf-ly .vf-w3>div>.vf-w3i{width:36px;height:36px}.vf-ly .vf-w3i svg{width:18px;height:18px}
.vf-ly .vf-w3>div>p{grid-column:auto}
.vf-ly__f{margin:0}.vf-ly__f img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:14px}.vf-ly__f figcaption{margin-top:6px;font-size:12px;color:var(--mut)}
@media(max-width:1023px){.vf-ly{grid-template-columns:minmax(0,1fr) 240px;gap:18px}.vf-ly .vf-w3>div{grid-template-columns:36px minmax(0,1fr)!important}.vf-ly .vf-w3>div>p{grid-column:2}}
@media(max-width:767px){.vf-ly{grid-template-columns:1fr}.vf-ly__f{max-width:260px;margin:0 auto}}.vf-cam-pick>.vf-side{align-self:start;height:auto}.vf-cam-pick>.vf-side>.vf-quote--hero{height:auto!important;min-height:0}
.vf-lf .vf-lf-f{display:block;margin:0;font-size:13px;font-weight:600;color:#3a3f4a}
.vf-lf .vf-lf-full{grid-column:1/-1}
.vf-lf .vf-in{display:block;height:46px;margin:6px 0 0!important;padding:0 12px;background-color:#f6f7f9;border:1px solid #dfe2e8;border-radius:10px;font-size:15px;font-weight:500;color:#15171c;transition:border-color .15s,box-shadow .15s,background-color .15s}
.vf-lf .vf-in::placeholder{color:#757b87;font-weight:400}
.vf-lf select.vf-in{appearance:none;-webkit-appearance:none;padding-right:34px;text-overflow:ellipsis;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%235d6370' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 13px center}
.vf-lf .vf-in:hover{border-color:#b9bec8}
.vf-lf .vf-in:focus{outline:0;background-color:#fff;border-color:#d71920;box-shadow:0 0 0 3px rgba(215,25,32,.14)}
.vf-lf .vf-ck{display:flex;gap:10px;align-items:flex-start;margin:16px 0;font-size:13px;line-height:1.5;color:#5d6370}
.vf-lf .vf-ck input{flex:none;width:18px;height:18px;margin:1px 0 0;accent-color:#d71920}
.vf-lf .vf-ck a{color:#15171c;text-decoration:underline}
.vf-lf button.vf-btn--red{height:50px;border-radius:10px;font-size:16px;box-shadow:0 6px 16px rgba(215,25,32,.24)}
.vf-lf-alt{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.vf-lf-alt a{display:flex;align-items:center;justify-content:center;height:44px;border:1px solid #dfe2e8;border-radius:10px;font-size:14px;font-weight:600;color:#15171c;text-decoration:none;white-space:nowrap}
.vf-lf-alt a+a{color:#0057d9;border-color:#bcd4fb;background:#f3f8ff}
@media(max-width:400px){.vf-lf .vf-lf-g{grid-template-columns:1fr}.vf-lf.vf-quote--hero{padding:0 16px 18px}.vf-lf.vf-quote--hero h2{margin:0 -16px;padding:18px 16px 4px}.vf-lf.vf-quote--hero h2+p{margin:0 -16px 16px;padding:0 16px 16px}}
.vf-lf .vf-in{min-width:0}
.vf-lf select.vf-in{font-weight:400!important;padding:0 28px 0 11px!important;background-position:right 11px center!important;font-size:14.5px!important}
.vf-qm__x{color:#fff!important;background:rgba(255,255,255,.16)!important;z-index:2}.vf-qm .vf-lf.vf-quote--hero h2{padding-right:56px}
h1{font-size:clamp(24px,2.6vw,32px)!important;line-height:1.2!important}@media(max-width:767px){.vf-chk>*,.vf-gds>*,.vf-vids>*,.vf-w3>*,.vf-w6>*{flex:0 0 78vw!important;width:78vw!important;max-width:none!important;min-width:0!important}.vf-gds>*{flex-basis:74vw!important;width:74vw!important}}</style>

${NC ? refSec : `<section class="vf-sec vf-sec--g" id="xe-thuc-te"><div class="vf-wrap">
 <div class="vf-cx-hd"><div><h2 class="vf-h2">${GOM ? `Ca lắp camera hành trình trên xe <em>${B}</em> và xe hãng khác` : `Xe <em>${B}</em> đã lắp camera hành trình tại Auto365`}</h2></div><a class="vf-btn vf-cx-all" href="https://auto365.vn/camera-hanh-trinh-o-to" target="_blank" rel="noopener">Xem tất cả camera hành trình →</a></div>
 ${slug === "kia" ? `<p class="vf-sub">Sedona là tên Kia dùng cho dòng MPV này tại Việt Nam trước khi đổi sang Carnival; bộ lọc gộp “Carnival/Sedona”, còn thẻ ca giữ đúng tên và đời xe. Trang bị hỗ trợ lái khác nhau giữa các đời, kỹ thuật viên kiểm tra theo từng xe trước khi lắp.</p>` : ""}${GOM ? "" : `<div class="vf-cx-f"><span>Dòng xe:</span><div class="vf-cx-chips" id="vf-chips">${chips}</div></div>`}
 <div class="vf-cases${GOM ? " vf-cases--gom" : ""}" id="vf-cases">
  ${cases}${GOM ? "\n  " + OTHER.slice(0, 3).map(c => `<a class="vf-case" href="https://auto365.vn/${c.s}" target="_blank" rel="noopener"><span class="vf-case__img"><img src="${c.img}" alt="${esc(c.t)} tại Auto365" loading="lazy" width="800" height="450"></span><span class="vf-case__b"><span class="vf-case__xe">Xe hãng khác</span><span class="vf-case__t">${c.t.replace(/–/g, " – ").replace(/ +/g, " ")}</span><span class="vf-case__loc">Trụ Sở Chính, TP.HCM · ${c.lap ? "Lắp " + c.lap : "Đăng " + vnDate(c.date)}</span><span class="vf-case__f"><span class="vf-case__p">${c.cm[0]}</span><strong>Xem chi tiết →</strong></span></span></a>`).join("\n  ") : ""}
 </div>
${GOM ? "" : ` <button type="button" class="vf-btn vf-btn--ghost vf-cx-more" id="vf-cx-more" hidden></button>
 <p class="vf-cx-empty" id="vf-cx-empty" hidden>Chưa có ca đã đăng cho dòng xe này. <a href="#theo-dong-xe" onclick="document.getElementById('vf-gdw').open=true">Xem điểm cần kiểm tra theo ${X ? "dòng" : "nhóm"} xe ↓</a> · <button type="button" id="vf-cx-reset">Xem tất cả ca</button></p>
`}</div></section>`}

${(REL[slug] || []).length ? `<section class="vf-sec" id="lien-quan"><div class="vf-wrap">
 <h2 class="vf-h2">Bài viết khác về camera trên xe <em>${B}</em></h2>
 <div class="vf-cases">${REL[slug].map(([u, t, im, tag]) => `<a class="vf-case" href="https://auto365.vn/${u}" target="_blank" rel="noopener"><span class="vf-case__img"><img src="${im}" alt="${esc(t)}" loading="lazy" width="800" height="450"></span><span class="vf-case__b"><span class="vf-case__xe">${tag}</span><span class="vf-case__t">${t}</span><span class="vf-case__f"><strong>Đọc bài →</strong></span></span></a>`).join("")}</div>
</div></section>

` : ""}<section class="vf-sec" id="theo-dong-xe"><div class="vf-wrap">
 <details class="vf-gdw" id="vf-gdw"><summary><span><h2 class="vf-h2">Chọn camera hành trình theo ${X ? "dòng" : "nhóm"} xe <em>${B}</em></h2><span class="vf-sub">${X ? "Nhu cầu, điểm kỹ thuật viên kiểm tra và phương án lắp cho từng dòng." : `Số kênh gợi ý và điểm kỹ thuật viên kiểm tra theo ${nGr} nhóm xe.`}</span></span><i>Xem chi tiết</i></summary>
 <p class="vf-sub">Parking Mode: cần camera hỗ trợ và kit nguồn phù hợp, kỹ thuật viên xác nhận model và kit theo đời xe.</p>
 <div class="vf-gds">
${guideRows}
 </div>
 </details>
</div></section>

<section class="vf-sec"><div class="vf-wrap"><div class="vf-cta"><div>${pick(4, [`<b>Chưa chọn được mẫu camera cho xe?</b><span>Gửi dòng xe và nhu cầu, kỹ thuật viên Auto365 tư vấn mẫu phù hợp và báo giá lắp.</span>`, `<b>Phân vân giữa 1 kênh và 2 kênh cho ${B}?</b><span>Để lại dòng xe, kỹ thuật viên gợi ý mẫu theo cách chủ xe sử dụng xe.</span>`, `<b>Cần báo giá camera cho xe ${B}?</b><span>Báo dòng xe và đời xe, Auto365 liên hệ lại với mẫu gợi ý và chi phí lắp.</span>`])}</div>${ctaBtns}</div></div></section>

<section class="vf-sec" id="video"><div class="vf-wrap">
 <h2 class="vf-h2">Video lắp đặt &amp; trải nghiệm camera</h2>
 <p class="vf-sub">Clip có thể quay trên xe hãng khác, chỉ minh họa mẫu camera.</p>
 <div class="vf-vids">
  ${vids}
 </div>
</div></section>

<section class="vf-sec" id="luu-y"><div class="vf-wrap">
 <h2 class="vf-h2">Chọn camera hành trình cho xe ${B} cần <em>lưu ý</em> gì?</h2>
 <div class="vf-ly"><div class="vf-w3">
  <div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg></span><b>1 kênh hay 2 kênh</b><p>${RR ? RR.k[0] : pick(7, [`1 kênh ghi phía trước, đủ cho xe đi phố. 2 kênh ghi thêm phía sau, phù hợp xe đi nhiều hoặc hay đỗ ngoài đường.`, `Đi phố là chính thì 1 kênh là đủ. Xe ${B} hay đi đường dài hoặc đỗ ngoài trời nên chọn 2 kênh để có thêm hình phía sau.`, `Camera trước ghi phần lớn sự cố. Camera sau giúp có thêm bằng chứng lúc bị va chạm phía đuôi xe.`])}</p></div>
  <div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 15V9l2.5 3L12 9v6M15 9h2a2 2 0 0 1 0 6h-2z"/></svg></span><b>Độ phân giải</b><p>${RR ? RR.k[1] : pick(8, [`Bản 2K đủ đọc biển số ban ngày ở cự ly gần; bản 4K cho chi tiết tốt hơn khi cần trích xuất video sự cố.`, `2K phù hợp nhu cầu cơ bản; 4K giữ chi tiết tốt hơn khi phóng to đoạn video để xem biển số hay tình huống.`, `Độ phân giải cao giúp xem lại rõ hơn, nhưng cần thẻ nhớ dung lượng lớn hơn. Kỹ thuật viên tư vấn mức phù hợp.`])}</p></div>
  <div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 17V8h4a3 3 0 0 1 0 6H9"/></svg></span><b>Giám sát đỗ xe</b><p>${RR ? RR.k[2] : pick(9, [`Cần camera hỗ trợ Parking Mode. Chế độ này vẫn tiêu thụ điện, nên cần kit ngắt điện theo ngưỡng để hạn chế xả ắc quy.`, `Muốn ghi hình khi xe tắt máy, cần camera có Parking Mode và kit nguồn tự ngắt khi điện áp ắc quy xuống thấp.`, `Parking Mode giúp ghi lại va chạm lúc đỗ; kit nguồn đi kèm ngắt điện ở ngưỡng cài đặt để bảo vệ ắc quy.`])}</p></div>
  <div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M12 16v4M9 20h6"/></svg></span><b>Dạng lắp</b><p>${RR ? RR.k[3] : pick(10, [`Camera nhỏ gắn sau gương gọn trong khoang lái; camera dạng gương (S410, R440) thay màn hình gương; N500 lắp ẩn theo xe.`, `Có ba kiểu: thân nhỏ sau gương, dạng gương có màn hình (S410, R440) và lắp ẩn theo xe (N500).`, `Muốn gọn chọn camera sau gương; muốn có màn hình xem lùi chọn dạng gương; muốn kín đáo chọn bản lắp ẩn.`])}</p></div>
  ${BC.notes.map(([h, p]) => `<div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v2H3z"/><circle cx="7.5" cy="13" r="1"/><circle cx="16.5" cy="13" r="1"/></svg></span><b>${h}</b><p>${p}</p></div>`).join("\n  ")}
 </div><figure class="vf-ly__f"><img src="${NOTE.src}" alt="${esc(NOTE.t)}" loading="lazy" width="800" height="600"><figcaption>${NOTE.t}</figcaption></figure></div>
</div></section>

<section class="vf-sec"><div class="vf-wrap"><div class="vf-cta"><div>${pick(6, [`<b>Muốn xem mẫu camera thực tế trên xe ${B}?</b><span>Chủ xe có thể ghé chi nhánh Auto365 hoặc để lại số điện thoại để được liên hệ lại.</span>`, `<b>Xem camera trước khi lắp cho ${B}</b><span>Mẫu trưng bày có tại chi nhánh; gọi trước để kỹ thuật viên chuẩn bị theo dòng xe.</span>`, `<b>Đặt hẹn kiểm tra xe ${B}</b><span>Kỹ thuật viên xem vị trí gương, nguồn điện rồi gợi ý mẫu camera ngay tại xe.</span>`])}</div>${ctaBtns}</div></div></section>

<section class="vf-sec" id="vi-sao"><div class="vf-wrap">
 <h2 class="vf-h2">Lắp camera hành trình xe ${B} tại <em>Auto365</em> gồm những gì?</h2>
 <div class="vf-w6">
  <article><span class="vf-w6m"><img src="${img2.img}" alt="${esc(img2.t)}" loading="lazy" width="300" height="200"></span><div><h3>${pick(11, [`Chọn mẫu theo đúng dòng xe ${B}`, `Tư vấn theo từng dòng ${B}`, `Mẫu camera hợp với xe ${B}`])}</h3><p>${pick(12, [`Kính lái, gương và cụm cảm biến khác nhau theo dòng xe và đời xe; kỹ thuật viên chọn mẫu và vị trí lắp theo từng xe.`, `Trang này có ${MODELS.filter(m => m.img).length} dòng ${B} để chọn; kỹ thuật viên gợi ý mẫu và vị trí gắn theo đúng xe.`, `${TOP} có kính lái và gương khác nhau, nên mẫu camera và vị trí gắn được chọn riêng cho từng xe.`])}</p><a href="#chon-xe">Chọn dòng xe →</a></div></article>
  <article><span class="vf-w6m"><img src="${A810[3]}" alt="Camera hành trình 70mai 4K A810 Lite chính hãng tại Auto365" loading="lazy" width="600" height="600"></span><div><h3>Camera chính hãng, bảo hành theo hãng</h3><p>Đại lý lắp đặt chính thức 70mai; Vietmap có nguồn gốc rõ ràng. Khui hộp trước mặt khách, bảo hành theo chính sách từng hãng.</p></div></article>
  <article><span class="vf-w6m"><img src="${img3.img}" alt="${esc(img3.t)}" loading="lazy" width="800" height="533"></span><div><h3>Đặt lịch tại chi nhánh gần nhất</h3><p>Chủ xe ${B} đặt lịch qua hotline 0365 365 911 hoặc Zalo, chọn lắp tại Trụ Sở Chính TP.HCM hoặc chi nhánh Auto365 gần nhà.</p><a href="#chi-nhanh">Tìm chi nhánh →</a></div></article>
  <article><span class="vf-w6m"><img src="${BG4.img}" alt="${esc(BG4.t)}" loading="lazy" width="800" height="450"></span><div><h3>Bảo hành tại hệ thống Auto365</h3><p>Camera lỗi trong thời gian bảo hành được tiếp nhận tại Trụ Sở Chính và hơn 90 chi nhánh; điều kiện và thời hạn theo chính sách từng hãng camera.</p><a href="#faq">Xem câu hỏi thường gặp →</a></div></article>
 </div>
</div></section>

${branch}
<section class="vf-sec vf-sec--g" id="faq"><div class="vf-wrap">
 <div class="vf-faq">
  <h2 class="vf-h2">Câu hỏi thường gặp</h2>
${FAQ.map(([q, a]) => `  <details><summary>${q}</summary><p>${a}</p></details>`).join("\n")}
 </div>
</div></section>

<section class="vf-sec" id="dat-lich"><div class="vf-wrap"><div class="vf-cta vf-cta--end"><div><b>${pick(16, [`Đặt lịch lắp camera hành trình cho xe ${B}`, `Lắp camera hành trình cho ${B} tại Auto365`, `Nhận tư vấn camera cho xe ${B}`])}</b><span>✓ Tư vấn theo đúng dòng xe · ✓ Kiểm tra cấp nguồn theo đời xe · ✓ Bảo hành chính hãng</span></div>${ctaBtns}</div></div></section>

<div class="vf-qm" id="vf-qm" hidden role="dialog" aria-modal="true" aria-labelledby="vf-qm-t"><div class="vf-qm__box"><button type="button" class="vf-qm__x" aria-label="Đóng">×</button><form class="vf-quote vf-quote--hero vf-lf" id="bao-gia-m" action="/api/leads" method="post" novalidate>
 <h2 id="vf-qm-t">Nhận báo giá camera hành trình xe ${B}</h2>
 <p>Kỹ thuật viên liên hệ lại tư vấn mẫu camera và báo giá lắp theo xe.</p>
 ${formBody("f-car-m", "f-pk-m")}
</form></div></div>
<footer class="vf-foot"><div class="vf-wrap"><b>Auto365 – thuộc 365Group</b> · Hotline camera <a href="tel:0365365911">0365 365 911</a> · <a href="https://auto365.vn/camera-hanh-trinh-o-to">Tất cả camera hành trình</a></div></footer>
<nav class="vf-float" aria-label="Liên hệ nhanh"><a href="tel:0365365911">☎ Gọi ngay</a><a href="https://zalo.me/0365365911" target="_blank" rel="noopener">Zalo</a></nav>

<script>
var BR=${JSON.stringify(B)},VF_MG=${JSON.stringify(MG)},VF_CASES=${JSON.stringify(C.map(c => [c.k, c.cam[0], c.s]))},VF_IMG=${JSON.stringify(Object.fromEntries(MODELS.filter(m => m.img).map(m => [m.k, m.img])))},VF_PR=${JSON.stringify(cams.map(p => [p[0], p[1], p[2], p[3]]))};
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
${NC || GOM ? `var cxAll=false;function filterCases(){}
` : `var cases=$$('#vf-cases .vf-case'),chips=$$('#vf-chips button'),empty=$('#vf-cx-empty');
var cxAll=false,cxMore=$('#vf-cx-more');function cxCap(){return innerWidth<=900?99:8}
function filterCases(k){chips.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===k)});var n=0,cap=cxCap();cases.forEach(function(c){var on=!k||c.dataset.m===k;if(on)n++;c.hidden=!on||(!cxAll&&n>cap)});empty.hidden=n>0;cxMore.hidden=cxAll||n<=cap;cxMore.textContent='Xem thêm '+(n-cap)+' ca thực tế ↓';cxMore.dataset.k=k||''}
chips.forEach(function(b){b.addEventListener('click',function(){cxAll=false;filterCases(b.dataset.v)})});
cxMore.addEventListener('click',function(){cxAll=true;filterCases(cxMore.dataset.k)});
$('#vf-cx-reset').addEventListener('click',function(){filterCases('')});
filterCases('');
`}var mBox=$('#vf-models'),mForm=$('#bao-gia');
function fitCars(){mBox.classList.remove('is-fit','is-scroll');mBox.style.maxHeight=mBox.style.gridAutoRows='';if(innerWidth<768||mForm.getBoundingClientRect().left<mBox.getBoundingClientRect().right-4)return;var n=mBox.children.length,all=Math.ceil(n/${COLS}),rows=Math.min(4,all);mBox.classList.add('is-fit');var H=mForm.offsetHeight,g=parseFloat(getComputedStyle(mBox).rowGap)||0;mBox.style.gridAutoRows=(H-g*(rows-1))/rows+'px';mBox.style.maxHeight=H+'px';if(all>rows)mBox.classList.add('is-scroll')}
function seeCar(b){if(b&&mBox.classList.contains('is-scroll'))mBox.scrollTop+=b.getBoundingClientRect().top-mBox.getBoundingClientRect().top}
fitCars();addEventListener('load',fitCars);addEventListener('resize',function(){var y=mBox.scrollTop;fitCars();mBox.scrollTop=y});
function setCar(nm){['#f-car','#f-car-m'].forEach(function(i){var c=$(i);if(c&&c.value!==nm)c.value=nm})}
['#f-car','#f-car-m'].forEach(function(i){var c=$(i);if(c)c.addEventListener('change',function(){setCar(c.value);var m=$$('#vf-models .vf-model').filter(function(x){return BR+' '+x.dataset.name===c.value})[0];seeCar(m);$$('#vf-models .vf-model').forEach(function(x){x.setAttribute('aria-pressed',x===m)});if(m){cxAll=false;filterCases(m.dataset.m)}})});
$$('#vf-models .vf-model').forEach(function(b){b.addEventListener('click',function(){
 $$('#vf-models .vf-model').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
 var nm=BR+' '+b.dataset.name;setCar(nm);
 cxAll=false;filterCases(b.dataset.m);var g=VF_MG[b.dataset.m];$$('.vf-gd').forEach(function(d){d.classList.toggle('is-on',d.dataset.k?d.dataset.k.split('|').indexOf(b.dataset.m)>-1:d.dataset.g===g)});
 if(window.gtag)gtag('event','select_model',{model:nm});
})});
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
 d.set('phone',phone);d.set('consent',f.consent.checked?'1':'0');d.set('package_name',f.need.value);d.set('service','Camera hành trình');d.set('source_page','Camera hành trình '+BR);d.set('source_url',location.href);d.set('referrer',document.referrer||'');
 ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','gbraid','wbraid','fbclid'].forEach(function(k){d.set(k,q.get(k)||'')});
 var btn=$('button[type=submit]',f);btn.disabled=true;
 fetch(f.action,{method:'POST',body:d}).then(function(r){return r.json()}).then(function(j){
  if(j&&j.success===true){show('Đã nhận thông tin. Kỹ thuật viên Auto365 sẽ liên hệ lại tư vấn camera cho '+f.car_model.value+'. Cần gấp: gọi 0365 365 911.',true);if(window.gtag)gtag('event','generate_lead',{form_id:'camera_${slug.replace(/-/g, "_")}'+(id==='#bao-gia'?'':'_popup')});f.reset()}else throw 0;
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
 fs.writeFileSync(OUT + "index.html", X ? html.replace(/Auto365(?!\.vn)/g, "Auto365.vn") : html);
 console.log("ok", slug, B, "models", MODELS.length, "cases", C.length, "groups", nGr, html.length);
 return { slug, B, n: C.length };
}

const args = process.argv.slice(2);
const slugs = args.length ? args : fs.readdirSync(R + "phim-cach-nhiet-o-to").filter(d => d !== "hinh" && d !== "vinfast" && fs.existsSync(R + "phim-cach-nhiet-o-to/" + d + "/index.html"));
const done = slugs.map(build).filter(Boolean);
fs.writeFileSync(path.join(__dirname, "built.json"), JSON.stringify(done, null, 1));
