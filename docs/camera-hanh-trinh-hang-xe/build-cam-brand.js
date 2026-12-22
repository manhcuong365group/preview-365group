// Build trang "Camera hành trình cho xe <Hãng>" cho mọi hãng có ca lắp camera trên auto365.vn.
// Dòng xe + ảnh lấy từ hub phim auto365/phim-cach-nhiet-o-to/<slug>/ ; ca thực tế lấy từ cases.json (fetch từ sitemap blog).
// Chạy: node docs/camera-hanh-trinh-hang-xe/build-cam-brand.js [slug ...]
const fs = require("fs"), path = require("path");
const R = path.join(__dirname, "../../auto365/").split(String.fromCharCode(92)).join("/");
const VFGEN = fs.readFileSync(path.join(__dirname, "../camera-hanh-trinh-vinfast/build-cam-vf.js"), "utf8");
const extraCss = VFGEN.match(/const extraCss = `([\s\S]*?)`;/)[1];
const BCOPY = require("./brand-copy.js");
const CIMG = JSON.parse(fs.readFileSync(path.join(__dirname, "case-images.json"), "utf8"));
const ALL = JSON.parse(fs.readFileSync(path.join(__dirname, "cases.json"), "utf8"));
const TODAY = "2026-12-12", TODAY_VN = "12/12/2026";
const NEW14 = ["audi", "mercedes", "peugeot"];
const NEW14B = ["jeep", "suzuki"];
// Viết lại sapo 22/12/2026, anh Đạo duyệt 22/12/2026
const NEW22 = ["acura","baic","bmw","byd","chery","chevrolet","daewoo","gac","haval","hongqi","infiniti","isuzu","jaecoo","land-rover","lexus","mg","mini","nissan","omoda","porsche","ssangyong","volkswagen","volvo","wuling","zeekr"];
const NEW12 = ["skoda", "geely", "lynk-co", "honda", "hyundai", "mazda", "subaru"];
const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
const T = "https://auto365.vn/uploads/images/thumbnails/600x600xcrop/";
const U = "https://auto365.vn/uploads/images/";

// [tên, giá ("" = không niêm yết), slug sản phẩm, ảnh]
const P = [
 ["70mai 4K A810 Lite","2.790.000","camera-hanh-trinh-70mai-4k-a810-lite",T+"products/auto365vn-camera-hanh-trinh-70mai-4k-a810-lite-11jpg-img_6a1aa781334ab3.43724906_auto365vn-1780131713-0.jpg.webp"],
 ["70mai A510","2.690.000","camera-hanh-trinh-70mai-a510",T+"products/camera-hanh-trinh-70mai-a510-1793001016.webp"],
 ["70mai A210","1.690.000","camera-hanh-trinh-70mai-a210",T+"products/auto365vn-anh-dai-dien-img_6a67310c4aa3f7.64974820.jpg.webp"],
 ["70mai T400","3.890.000","camera-hanh-trinh-70mai-t400",T+"products/70mai/camera-hanh-trinh-70mai-t400-01-20261107.png.webp"],
 ["70mai A800SE","","camera-hanh-trinh-70mai-a800se",U+"product/camera-hanh-trinh/70mai/camera-hanh-trinh-70mai-a800se/camera-hanh-trinh-70mai-a800se.jpg.webp"],
 ["70mai A500S","","camera-hanh-trinh-xiaomi-70mai-a500s",U+"product/camera-hanh-trinh/70mai/70mai-a500s/1.jpg.webp"],
 ["Vietmap TS-2K Lite","3.290.000","camera-hanh-trinh-vietmap-ts-2k-lite",T+"product/VIETMAP/vietmap-ts-2k-lite/vietmap-ts-2k-lite-1.jpg.webp"],
 ["Vietmap TS-5K","5.590.000","camera-hanh-trinh-vietmap-ts-5k",T+"product/VIETMAP/vietmap-ts-5k/vietmap-ts-5k-1.webp"],
 ["Vietmap S720","3.990.000","camera-hanh-trinh-vietmap-s720",U+"product/camera-hanh-trinh/vietmap/vietmap-s720/camera-hanh-trinh-vietmap-s720.png.webp"],
 ["Vietmap TS-C9P","1.990.000","camera-hanh-trinh-vietmap-ts-c9p",U+"product/VIETMAP/vietmap-ts-c9p/an-toan-khi-co-cam-bien-va-cham-1.jpg.webp"],
 ["Vietmap C61 Pro","3.440.000","camera-hanh-trinh-vietmap-c61-pro",U+"product/VIETMAP/vietmap-c61.jpg.webp"],
 ["Vietmap SpeedMap M1","","camera-hanh-trinh-vietmap-speedmap-m1",U+"product/camera-hanh-trinh/vietmap/vietmap-speedmap-m1.jpg.webp"],
 ["Teyes X5","","camera-hanh-trinh-x5-teyes",U+"product/camera-hanh-trinh/teyes/camera-hanh-trinh-x5-teyes.jpg.webp"],
 ["Vietmap SpeedMap M2","8.980.000","vietmap-speedmap-m2",T+"product/SpeedMap-M2/camera-hanh-trinh-m2-10.jpg.webp"],
];
const camOf = h1 => { const n = norm(h1).replace("70mai4ka810", "70maia810"); let best = null;
  for (const p of P) { const k = norm(p[0]).replace("70mai4ka810", "70maia810"); if (n.includes(k) && (!best || k.length > norm(best[0]).length)) best = p; }
  return best; };
// Giá bộ trước – sau niêm yết trên PDP (đối chiếu 10/12/2026)
const FR = { "70mai 4K A810 Lite": "3.190.000", "70mai A510": "2.990.000", "70mai A210": "2.100.000" };
const isFR = t => /trước\s*[–-]\s*sau|trước sau|trước và sau|2 kênh/i.test(t);
const casePrice = (cam, t) => { if (!cam[1]) return ""; if (cam[0] === "70mai T400") return "bộ trước/sau/cabin · <b>3.890.000đ</b>"; if (isFR(t) && FR[cam[0]]) return "bộ trước – sau · <b>" + FR[cam[0]] + "đ</b>"; if (!FR[cam[0]]) return "· <b>" + cam[1] + "đ</b>"; return "camera trước · <b>" + cam[1] + "đ</b>"; };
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
 const OTHER = C.length && C.length < 3 ? ALL.filter(c => !norm(c.s).startsWith(prefix) && !norm(c.h1).startsWith(prefix) && !/^vinfast/.test(c.s)).map(c => ({ ...c, t: c.h1.replace(/s*|s*Auto365$/, "").replace(/s*tại Auto365$/, ""), cm: c.cam ? P.find(p => p[0] === c.cam) : camOf(c.h1) })).filter(c => c.cm).sort((x, y) => (myCams.has(y.cm[0]) - myCams.has(x.cm[0])) || y.date.localeCompare(x.date)).slice(0, 4) : [];
 const NC = !C.length; let HERO = C[0] || { img: "https://auto365.vn/uploads/images/pages/ky-thuat-viebn-tien-hanh-lap-dat-camera-hanh-trinh-1791349247.webp", t: "Kỹ thuật viên Auto365 lắp camera hành trình", s: "camera-hanh-trinh" };
 const caseKeys = [...new Set(C.map(c => c.k))];
 if (slug === "kia") { const cv = MODELS.find(m => m.k === "Carnival"); if (cv) cv.n = "Carnival/Sedona"; }
 const M = k => MODELS.find(m => m.k === k);
 const def = NC ? MODELS.find(m => m.img) : M(C[0].k);
 const cams = [...new Map(C.map(c => [c.cam[0], c.cam])).values()];
 const camsP = cams.filter(p => p[1]).sort((a, b) => +a[1].replace(/\./g, "") - +b[1].replace(/\./g, ""));
 // ---- nhóm xe theo loại thân xe trên hub phim
 const types = Object.keys(GRP).filter(t => MODELS.some(m => m.t === t));
 const MG = Object.fromEntries(MODELS.map(m => [m.k, m.t]));
 const guideRows = types.map(g => { const [tt, ch, chk] = GRP[g], ks = MODELS.filter(m => m.t === g), cs = C.filter(c => M(c.k).t === g), no = ks.filter(m => !caseKeys.includes(m.k)).map(m => m.n);
  return `<div class="vf-gd" data-g="${g}"><div class="vf-gd__h"><b>${tt}</b><span>${ks.map(m => m.n).join(", ")}</span><em>${ch}</em></div><div class="vf-gd__b"><p><strong>Điểm cần kiểm tra:</strong> ${chk}</p>${cs.length ? `<p><strong>Đã lắp tại Auto365:</strong></p><ul>${cs.map(c => `<li><a href="https://auto365.vn/${c.s}" target="_blank" rel="noopener">${c.t.slice(B.length + 1).replace(/^Benz /, "").replace(/ lắp .*/, "")} · ${c.cam[0]}${c.cam[1] ? " " + casePrice(c.cam, c.t).replace(/<\/?b>/g, "").replace(/^· /, "") : ""}</a></li>`).join("")}</ul>` : ""}${no.length ? `<p class="vf-gd__no">Chưa có ca đã đăng: ${no.join(", ")} – kỹ thuật viên kiểm tra tại xe.</p>` : ""}</div></div>`; }).join("\n");
 const nGr = types.length;
 const SLOT = [/camera (trước|chính)|gần gương|sau gương|gương chiếu hậu/i, /dây|kỹ thuật viên|thi công|trụ A|nẹp|trần/i, /nguồn|cầu chì|kit|hộp|bộ sản phẩm|set/i, /camera sau|kính (hậu|lưng|sau)|cửa hậu/i, /ứng dụng|điện thoại|app|giao diện/i];
 const POOL = C.flatMap(c => (CIMG[c.s] || []).map(x => ({ ...x, alt: x.alt.replace(/^Hình \d+[.:]\s*/, "").trim(), c })));
 { const bad = x => /minh họa|mô phỏng|hộp|thân máy|thumbnail|infographic|sơ đồ/i.test(x.alt) || /-tn|thumb|hop-san-pham|than-may|hop-camera/i.test(x.src); const ok = x => !bad(x) && !/hiển thị|màn hình|giao diện/i.test(x.alt + x.src) && !/hien-thi|man-hinh/.test(x.src); let pk = null; for (const pass of [1, 2]) { for (const c of C) { const x = (CIMG[c.s] || []).find(x => x.src !== c.img && ok(x) && (pass === 2 || x.alt.includes(B))); if (x) { pk = { ...c, img: x.src, t: x.alt.replace(/^Hình \d+[.:]\s*/, "").replace(/\s*tại Auto365.*$|\.\s*$/, "").trim() || c.t }; break; } } if (pk) break; } if (pk) HERO = pk; }
 const RIMG = JSON.parse(fs.readFileSync(path.join(__dirname, "rel-images.json"), "utf8"));
 for (const [u] of (REL[slug] || [])) for (const x of (RIMG[u] || [])) if (/thi công thật|trong ca|ca [A-Z0-9]|ca CX-5|ca Mazda|Ảnh tham khảo: (A510|camera sau|thao tác)/i.test(x.alt) && !/mockup|mô phỏng|minh họa|infographic|sơ đồ|nguồn hãng|checklist|giá/i.test(x.alt)) POOL.push({ c: { s: u, t: B }, src: x.src, alt: x.alt.replace(/^Ảnh (thi công thật Auto365|tham khảo): /,"").replace(/. (Bài|Ảnh|Không|Hotline|vị trí xe|quan sát)[^]*$/,"").trim() });
 const used = new Set(), usedCase = {};
 const KI = SLOT.map(re => { const cand = POOL.filter(x => re.test(x.alt) && !used.has(x.src)).sort((a, b) => (usedCase[a.c.s] || 0) - (usedCase[b.c.s] || 0))[0];
  if (!cand) return { re: true }; used.add(cand.src); usedCase[cand.c.s] = (usedCase[cand.c.s] || 0) + 1;
  const alt = /Ford|Toyota|Kia|Honda|Hyundai|Mazda|Mitsubishi|Subaru|Audi|Jeep|Mercedes|Peugeot|Suzuki/.test(cand.alt) ? cand.alt : cand.alt + " – " + cand.c.t.replace(/ lắp .*/, "");
  return { src: cand.src, alt }; });
 KI.forEach((k, i) => { if (k && k.re) { const c2 = POOL.filter(x => !used.has(x.src) && !/^Hình|trong bộ ảnh|trong hồ sơ/.test(x.alt)).sort((a, b) => (usedCase[a.c.s] || 0) - (usedCase[b.c.s] || 0))[0] || POOL.find(x => !used.has(x.src)); if (!c2) { KI[i] = null; return; } used.add(c2.src); usedCase[c2.c.s] = (usedCase[c2.c.s] || 0) + 1; KI[i] = { src: c2.src, alt: /Ford|Toyota|Kia|Honda|Hyundai|Mazda|Mitsubishi|Subaru|Audi|Jeep|Mercedes|Peugeot|Suzuki/.test(c2.alt) ? c2.alt : c2.alt + " – " + c2.c.t.replace(/ lắp .*/, "") }; } });
 const kimg = (i, def) => KI[i] ? `<img src="${KI[i].src}" alt="${esc(KI[i].alt)}" loading="lazy" width="800" height="450">` : def;
 const BC = BCOPY[slug]; if (!BC) throw new Error("thiếu brand-copy: " + slug);
 const HS = [...slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
 const pick = (i, arr) => arr[(HS + i * 5) % arr.length];
 const TOPM = MODELS.filter(m => m.img).slice(0, 3).map(m => B + " " + m.n), TOP = TOPM.join(", ");
 const GN = types.map(t => GRP[t][0].toLowerCase()).join(", ");
 const CAMS = cams.map(p => p[0]).slice(0, 3).join(", ");
 const LAST = C[0] ? C[0].t.replace(/ lắp .*/, "") : "";
 // ---- markup
 const logo = hasLogo ? `<img src="hinh/logo.webp" alt="" width="40" height="20">` : "";
 const models = MODELS.filter(m => m.img).map(m => `<button type="button" class="vf-model" data-name="${esc(m.n)}" data-m="${m.k}" aria-pressed="${m === def}">${caseKeys.includes(m.k) ? "<i>Đã lắp camera</i>" : ""}<img src="hinh/${m.img}.webp" alt="${esc(B + " " + m.n)}" loading="lazy" width="300" height="200"><span><b>${m.n}</b></span></button>`).join("");
 const cases = C.map(c => `<a class="vf-case" data-m="${c.k}" href="https://auto365.vn/${c.s}" target="_blank" rel="noopener"><span class="vf-case__img"><img src="${c.img}" alt="${esc(c.t)} tại Auto365" loading="lazy" width="800" height="450"></span><span class="vf-case__b"><span class="vf-case__xe">${logo}${B} ${/sedona/i.test(c.t) ? "Sedona" : /carnival/i.test(c.t) ? "Carnival" : M(c.k).n}</span><span class="vf-case__t">${c.t}</span><span class="vf-case__loc">Trụ Sở Chính, TP.HCM · ${c.d}</span><span class="vf-case__f"><span class="vf-case__p">${c.cam[1] ? c.cam[0] + " " + casePrice(c.cam, c.t) : c.cam[0]}</span><strong>Xem chi tiết →</strong></span></span></a>`).join("\n  ");
 const chips = ["", ...caseKeys].map(k => `<button type="button" data-v="${k}" aria-pressed="${!k}">${k ? M(k).n : "Tất cả"}</button>`).join("");
 const bre = new RegExp(B.split("-")[0], "i");
 const VL = [...(VB[slug] || []), ...V.filter(v => !(VB[slug] || []).some(x => x[0] === v[0]))].slice(0, 3);
 const vids = VL.map(([id, t]) => `<button type="button" class="vf-vid" data-yt="${id}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><span>▶</span>${bre.test(t) ? "" : `<i class="vf-vid__tag">${/^Đánh giá/.test(t) ? "Đánh giá model" : "Minh họa trên xe khác"}</i>`}<b>${t}</b></button>`).join("\n  ");
 const carOpts = MODELS.map(m => `<option${m === def ? " selected" : ""}>${esc(B + " " + m.n)}</option>`).join("") + `<option>${B} khác</option>`;
 // ---- branch block từ hub phim
 let branch = src.match(/<section class="vf-sec" id="chi-nhanh">[\s\S]*?<\/div><\/section>\n/)[0];
 if (!branch.includes("8:30 – 18:30, tất cả các ngày")) throw new Error("branch hours " + slug);
 branch = branch.split("8:30 – 18:30, tất cả các ngày").join("08:30 – 18:30, T2–T7 (Chủ nhật nghỉ)")
  .replace(/xem mẫu phim 3M thực tế, đo thử trên kính xe [^<.]+ trước khi chọn/, `xem camera thực tế và để kỹ thuật viên tư vấn vị trí lắp trên xe ${B}`)
  .replace(/<small>Phim cách nhiệt 3M<\/small><b>0365 365 365<\/b>/, "<small>Camera hành trình</small><b>0365 365 911</b>")
  .replace(/tel:0365365365/g, "tel:0365365911").replace(/zalo\.me\/0365365365/g, "zalo.me/0365365911")
  .replace(/Điện tử 3M, tra theo biển số/, "Chính hãng theo từng mẫu camera").split("chi nhánh gần bạn").join("chi nhánh gần nhất với khu vực").split("</em> gần bạn</h2>").join("</em> theo tỉnh, thành</h2>");
 if (/0365 ?365 ?365|phim 3M/i.test(branch)) throw new Error("branch còn nội dung phim " + slug);
 const css = src.match(/<style>[\s\S]*?<\/style>\n<style id="vf-tap">[\s\S]*?<\/style>/)[0];
 // ---- FAQ
 const camList = camsP.map(p => p[0] + (p[0]==="70mai T400" ? " bộ trước/sau/cabin " : FR[p[0]] ? " camera trước " + p[1] + "đ, bộ trước – sau " + FR[p[0]] : " " + p[1]) + "đ").join(", ");
 const FAQ = [
  [`Lắp camera hành trình có ảnh hưởng hệ thống điện xe ${B} không?`, `Kỹ thuật viên đi dây âm theo nẹp trần và trụ A, kiểm tra phương án cấp nguồn theo đời xe và phiên bản trước khi lắp. Với xe có camera, cảm biến hỗ trợ lái sau gương, vị trí gắn camera hành trình được chọn để không che vùng quan sát của cụm cảm biến. Chủ xe nên hỏi thêm đại lý ${B} về chính sách bảo hành của xe mình.`],
  [`Nên chọn camera 1 kênh hay 2 kênh cho xe ${B}?`, pick(17, [`Với xe ${B}, camera 1 kênh ghi hình phía trước, phù hợp đi phố hằng ngày.`, `Camera 1 kênh chỉ ghi phía trước, phù hợp xe ${B} chủ yếu đi phố.`]) + ` Camera 2 kênh ghi cả trước và sau, phù hợp xe đi nhiều, hay đỗ ngoài đường hoặc cần bằng chứng khi bị va chạm từ phía sau. Xe nhiều chỗ có thể cân nhắc 3 kênh có cabin. Kỹ thuật viên tư vấn theo dòng xe và nhu cầu thực tế.`],
  [`Camera có ghi hình khi xe ${B} đã tắt máy không?`, `Có, nếu camera hỗ trợ chế độ giám sát đỗ xe (Parking Mode) và được lắp kèm bộ kit nguồn. Parking Mode vẫn tiêu thụ điện. Kit phù hợp có thể ngắt cấp điện cho camera tại ngưỡng cài đặt để hạn chế xả ắc quy. Kỹ thuật viên xác nhận thiết bị, điều kiện và bảo hành theo đúng phiên bản xe. Chi phí kit báo riêng theo xe. Tham khảo: hướng dẫn kit nguồn 70mai UP04 (70mai.com).`],
  [`Giá camera hành trình cho xe ${B} bao nhiêu?`, `Giá thiết bị niêm yết trên auto365.vn từ 1.690.000đ (70mai A210, chỉ camera trước; bộ trước – sau A210 2.100.000đ).${camList ? ` Các mẫu đã lắp trên xe ${B} tại Auto365: ${camList}.` : ""} Đây là giá thiết bị; công lắp và phụ kiện (kit Parking Mode, thẻ nhớ) báo theo xe khi tư vấn.`],
  [`Lắp camera hành trình cho xe ${B} ở đâu?`, `Chủ xe có thể đến Auto365.vn – Trụ Sở Chính, số 4/4/1/7 Đường Số 3, Phường Hiệp Bình, TP. Hồ Chí Minh (08:30–18:30 thứ Hai đến thứ Bảy, Chủ nhật nghỉ) hoặc tìm chi nhánh Auto365 theo tỉnh/thành. Hotline camera hành trình: 0365 365 911.`],
 ];
 FAQ.unshift(...BC.faq);
 const sents = BC.intro.match(/[^.]+\./g).map(x => x.trim());
 const FACT = sents.find(x => !/Auto365/.test(x)) || sents[0];
 const CM = [...new Set(C.map(c => M(c.k).n))].join(", ");
 const LEAD_X = {
  "acura": "Camera hành trình cho xe Acura (MDX, RDX, TLX, ZDX) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy nhỏ gắn lệch về phía ghế phụ, ngoài vùng quan sát của cụm camera AcuraWatch (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A; điểm lấy nguồn được kiểm tra theo từng đời xe vì xe nhập mỗi thị trường bố trí hộp cầu chì khác nhau.",
  "baic": "Camera hành trình cho xe BAIC (Beijing X7, X55, U5 Plus, BJ40 Plus) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên bộ 2 kênh trước sau và chỉnh góc camera trước để ghi đủ mặt đường, không lấy nhiều nắp capo. Hệ thống đi dây âm theo nẹp trần, trụ A; với BJ40 cửa sau mở ngang, dây camera sau đi qua phía bản lề trên và cấp nguồn theo từng phiên bản.",
  "bmw": "Camera hành trình cho xe BMW (3 Series, 5 Series, X1, X3, X5, X7) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy nhỏ gắn trong vùng chấm đen, lệch khỏi cụm camera hỗ trợ lái và cảm biến mưa (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A; với xe đặt ắc quy ở cốp, điểm lấy nguồn và kit Parking Mode được chọn theo cách bố trí này.",
  "byd": "Camera hành trình cho xe BYD (Atto 3, Dolphin, Seal, Sealion 6, M6) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera hỗ trợ lái (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A, lấy nguồn từ hệ thống 12V, không can thiệp phần điện cao áp; Parking Mode dùng kit ngắt theo ngưỡng điện áp.",
  "chery": "Camera hành trình cho xe Chery (Tiggo 2 Pro, Tiggo 4 Pro, Tiggo 7 Pro, Tiggo 8 Pro) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương, lắp độc lập với camera 360 theo xe (nếu có); với Tiggo 8 Pro ba hàng ghế, chủ xe có thể cân nhắc bộ 3 kênh có camera cabin. Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  "chevrolet": "Camera hành trình cho xe Chevrolet (Spark, Cruze, Captiva, Trailblazer, Colorado) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương; với bán tải Colorado, camera sau gắn trên kính cabin sau. Phần lớn xe đã qua sử dụng nên kỹ thuật viên kiểm tra cầu chì, giắc nối và ắc quy trước, sau đó đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  "daewoo": "Camera hành trình cho xe Daewoo (Lacetti, Gentra, Matiz, Lanos) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy nhỏ để không che tầm nhìn, nhất là trên kính lái cỡ nhỏ của Matiz. Do xe đã dùng lâu năm, kỹ thuật viên kiểm tra cầu chì và ắc quy trước, sau đó đi dây âm theo nẹp trần, trụ A và cấp nguồn qua cầu chì có bảo vệ.",
  "gac": "Camera hành trình cho xe GAC (GS8, M8) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương, không che cụm camera hỗ trợ lái (nếu xe có); với MPV M8, chủ xe có thể cân nhắc bộ 3 kênh có camera cabin. Hệ thống đi dây âm theo nẹp trần, trụ A, dây camera sau đủ dài cho thân xe cỡ lớn và cấp nguồn theo từng đời xe.",
  "haval": "Camera hành trình cho xe Haval (H6, H6 HEV, Jolion, M6) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch khỏi cụm camera hỗ trợ lái, cảm biến mưa (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A, chừa độ dư dây ở cửa cốp để không bị kéo căng; với bản hybrid, nguồn 12V được kiểm tra trước khi lắp.",
  "hongqi": "Camera hành trình cho xe Hongqi (H5, H9, HS5, E-HS9, HQ9) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy nhỏ nằm khuất sau gương để giữ khoang lái gọn. Hệ thống đi dây âm theo nẹp trần, trụ A, tháo nẹp bằng dụng cụ chuyên dụng; với E-HS9 thuần điện, nguồn lấy từ hệ thống 12V và Parking Mode dùng kit ngắt theo ngưỡng điện áp.",
  "infiniti": "Camera hành trình cho xe Infiniti (Q50, QX50, QX60, QX80) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương, tránh cụm cảm biến có vị trí khác nhau theo đời xe. Hệ thống đi dây âm theo nẹp trần, trụ A; với QX80 cỡ lớn, dây camera sau đi theo trần và cột D tới cửa cốp, ắc quy được kiểm tra trước khi dùng Parking Mode.",
  "isuzu": "Camera hành trình cho xe Isuzu (D-Max, mu-X, Hi-Lander) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên giá đỡ chắc và dây cố định kỹ cho xe hay chạy đường dài, đường xấu. Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe; với bán tải D-Max, camera sau gắn trên kính cabin sau, còn mu-X 7 chỗ có thể dùng bộ 3 kênh có camera cabin.",
  "jaecoo": "Camera hành trình cho xe Jaecoo (J5, J5 EV, J7, J7 PHEV) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera hỗ trợ lái (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A, không khoan cắt nội thất; với bản EV và PHEV, nguồn lấy từ hệ thống 12V qua hộp cầu chì.",
  "land-rover": "Camera hành trình cho xe Land Rover (Range Rover, Range Rover Sport, Evoque, Defender, Discovery) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên vị trí sau gương, tránh vùng dây sấy kính lái và cụm cảm biến (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe; với Defender cửa sau mở ngang, dây camera sau đi qua phía bản lề trên.",
  "lexus": "Camera hành trình cho xe Lexus (ES, RX, NX, LX, GX, LM) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera Lexus Safety System+ (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A; với bản hybrid, nguồn 12V lấy qua hộp cầu chì, không can thiệp hệ thống hybrid.",
  "mg": "Camera hành trình cho xe MG (MG5, ZS, HS, RX5, MG7, MG4 EV) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch khỏi cụm camera MG Pilot (nếu xe có); xe đi phố như MG5 có thể chọn bộ 1 kênh hoặc 2 kênh. Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe, riêng MG4 EV lấy từ hệ thống 12V.",
  "mini": "Camera hành trình cho xe MINI (Cooper, Clubman, Countryman) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy nhỏ gắn sát sau gương để không chiếm tầm nhìn trên kính lái nhỏ. Hệ thống đi dây âm theo nẹp trần, trụ A, dây camera sau qua cửa cốp; một số bản đặt ắc quy ở cốp nên điểm lấy nguồn được chọn theo từng đời xe.",
  "nissan": "Camera hành trình cho xe Nissan (Almera, Kicks, X-Trail, Terra, Navara) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương; với bán tải Navara, camera sau gắn trên kính cabin sau. Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe; với Kicks e-Power, nguồn 12V lấy qua hộp cầu chì, không can thiệp hệ thống e-Power.",
  "omoda": "Camera hành trình cho xe Omoda (C5, S5, C7, E5) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương, chỉnh góc theo kính lái dốc và gắn lệch khỏi cụm camera hỗ trợ lái (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe; với E5 thuần điện, nguồn lấy từ hệ thống 12V.",
  "porsche": "Camera hành trình cho xe Porsche (Macan, Cayenne, Panamera, Taycan, 911) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy nhỏ gắn sát gương, nhất là trên 911 có kính lái dốc và khoang lái gọn. Hệ thống đi dây âm theo nẹp trần, trụ A, tháo nẹp bằng dụng cụ chuyên dụng và cấp nguồn theo từng đời xe; với Taycan thuần điện, nguồn lấy từ hệ thống 12V.",
  "ssangyong": "Camera hành trình cho xe SsangYong (Rexton, Korando, Tivoli, Musso) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương; với Rexton 7 chỗ, chủ xe có thể cân nhắc bộ 3 kênh có camera cabin, còn bán tải Musso gắn camera sau trên kính cabin sau. Hệ thống đi dây âm theo nẹp trần, trụ A; ắc quy và cầu chì được kiểm tra trước khi lấy nguồn.",
  "volkswagen": "Camera hành trình cho xe Volkswagen (Tiguan, Teramont, Touareg, Viloran, Virtus, Polo) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương, không che cụm camera hỗ trợ lái và cảm biến mưa (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và lấy nguồn qua chân cầu chì phụ; với MPV Viloran, chủ xe có thể chọn bộ 3 kênh có camera cabin.",
  "volvo": "Camera hành trình cho xe Volvo (XC40, XC60, XC90, S90, EX30) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn, gắn lệch ngoài vùng quan sát của cụm camera Pilot Assist sau gương (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe; với bản Recharge và xe thuần điện, nguồn lấy từ hệ thống 12V.",
  "wuling": "Camera hành trình cho xe Wuling (Hongguang MiniEV, Bingo) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy nhỏ gắn sát gương cho kính lái cỡ nhỏ; xe chủ yếu đi phố có thể chọn bộ 1 kênh hoặc 2 kênh. Hệ thống đi dây âm theo nẹp trần, trụ A và lấy nguồn từ ắc quy 12V, vì vậy nên cân nhắc thời gian đỗ trước khi dùng Parking Mode.",
  "zeekr": "Camera hành trình cho xe Zeekr (X, 7X, 9X, 009) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera hỗ trợ lái (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A, lấy nguồn 12V qua hộp cầu chì, không can thiệp phần điện cao áp; Parking Mode dùng kit ngắt theo ngưỡng điện áp.",
  audi: "Camera hành trình cho xe Audi (A4, A6, Q3, Q5, Q7, TT) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy nhỏ gắn trong vùng chấm đen sau gương, lệch khỏi cụm cảm biến mưa và camera hỗ trợ lái (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và lấy nguồn qua chân cầu chì phụ theo từng đời xe.",
  mercedes: "Camera hành trình cho xe Mercedes-Benz (C-Class, E-Class, GLC, GLE, S-Class) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thiết kế gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera, cảm biến hỗ trợ lái (nếu xe có). Hệ thống đi dây âm theo nẹp trần, phía ngoài túi khí rèm và cấp nguồn theo từng đời xe.",
  peugeot: "Camera hành trình cho xe Peugeot (2008, 3008, 408, 5008) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn trong vùng chấm đen sau gương và gắn lệch khỏi cụm camera hỗ trợ lái (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A, không vướng tầm nhìn i-Cockpit và cấp nguồn theo từng đời xe.",
  jeep: "Camera hành trình cho xe Jeep (Wrangler, Grand Cherokee, Gladiator, Compass) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và chỉnh góc theo kính lái dựng đứng, gắn lệch khỏi cụm camera hỗ trợ lái (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A; với Wrangler mui tháo rời, dây camera sau đi theo khung xe và cấp nguồn theo từng đời xe.",
  suzuki: "Camera hành trình cho xe Suzuki (Swift, XL7, Ertiga, Jimny, Ciaz) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy nhỏ gắn sát gương để không che tầm nhìn trên kính lái cỡ nhỏ. Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  skoda: "Camera hành trình cho xe Skoda (Kodiaq, Karoq, Octavia, Slavia, Kushaq) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera hỗ trợ lái (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  geely: "Camera hành trình cho xe Geely (Coolray, Monjaro, Okavango, EX5) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera hỗ trợ lái ADAS (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  "lynk-co": "Camera hành trình cho xe Lynk & Co (01, 05, 06, 08, 09) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera hỗ trợ lái ADAS (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  toyota: "Camera hành trình cho xe Toyota (Vios, Yaris, Corolla Cross, Veloz, Innova, Fortuner, Camry) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera Toyota Safety Sense (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  ford: "Camera hành trình cho xe Ford (Ranger, Everest, Territory, Transit, EcoSport) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera Ford Co-Pilot360 (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  mitsubishi: "Camera hành trình cho xe Mitsubishi (Xpander, Xforce, Attrage, Outlander, Pajero Sport, Triton) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương; với xe chạy gia đình hoặc dịch vụ như Xpander, chủ xe thường chọn bộ 2 kênh trước sau. Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  kia: "Camera hành trình cho xe Kia (Morning, K3, Sonet, Seltos, Sorento, Carens, Carnival) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương; với MPV đông chỗ như Carens, Carnival, nhiều chủ xe chọn bộ 2 kênh hoặc 3 kênh có camera cabin. Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  honda: "Camera hành trình cho xe Honda (City, Civic, CR-V, HR-V, BR-V) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thiết kế gọn sau gương và gắn lệch ngoài vùng quan sát của cụm Honda Sensing (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  hyundai: "Camera hành trình cho xe Hyundai (Accent, Grand i10, Elantra, Creta, Kona, Tucson, Santa Fe, Custin) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera Hyundai SmartSense (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  mazda: "Camera hành trình cho xe Mazda (Mazda2, Mazda3, CX-3, CX-5, CX-30, CX-8) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn sau gương và gắn lệch ngoài vùng quan sát của cụm camera i-Activsense (nếu xe có). Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe.",
  subaru: "Camera hành trình cho xe Subaru (Forester, Outback, XV) là thiết bị ghi hình hỗ trợ giám sát hành trình và bảo vệ xe khi đỗ, ưu tiên thân máy gọn và gắn lệch ngoài vùng quan sát của cụm camera kép EyeSight phía trên kính lái. Hệ thống đi dây âm theo nẹp trần, trụ A và cấp nguồn theo từng đời xe."
 };
 const LEAD = LEAD_X[slug] || `Chọn camera hành trình cho xe ${B} theo dòng xe, vị trí gắn và nhu cầu ghi hình khi đỗ. ${FACT.length > 130 ? FACT.split(/;\s*/)[0].replace(/\.?$/, ".") : FACT} ${NC ? `Kỹ thuật viên kiểm tra xe trước khi tư vấn mẫu, lắp tại Trụ Sở Chính TP.HCM và hơn 90 chi nhánh.` : `Auto365 tư vấn và lắp camera hành trình cho xe ${B} tại Trụ Sở Chính TP.HCM và hơn 90 chi nhánh, kèm ảnh thi công các ca thực tế.`}`;
 const URL = "https://auto365.vn/camera-hanh-trinh/" + slug;
 const ld = { "@context": "https://schema.org", "@graph": [
  { "@type": "WebPage", "name": "Lắp camera hành trình cho xe " + B, "url": URL, "description": LEAD, "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".vf-lead", "#faq summary"] }, "inLanguage": "vi", "datePublished": NEW14.includes(slug) ? "2026-12-14" : TODAY, "dateModified": NEW22.includes(slug) ? "2026-12-22" : NEW14B.includes(slug) ? "2026-12-14" : NEW14.includes(slug) ? "2026-12-14" : NEW12.includes(slug) ? "2026-12-12" : TODAY, "lastReviewed": NEW22.includes(slug) ? "2026-12-22" : NEW14B.includes(slug) ? "2026-12-14" : NEW14.includes(slug) ? "2026-12-14" : NEW12.includes(slug) ? "2026-12-12" : "2026-12-11", "reviewedBy": { "@type": "Person", "@id": "https://auto365.vn/tac-gia/nguyen-quang-dao#person", "name": "Nguyễn Quang Đạo", "url": "https://auto365.vn/tac-gia/nguyen-quang-dao", "jobTitle": "Giám đốc điều hành Auto365.vn – Trụ sở chính" }, "publisher": { "@type": "Organization", "name": "Auto365", "url": "https://auto365.vn/" }, "primaryImageOfPage": HERO.img },
  { "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Trang chủ", "item": "https://auto365.vn/" }, { "@type": "ListItem", "position": 2, "name": "Camera hành trình ô tô", "item": "https://auto365.vn/camera-hanh-trinh" }, { "@type": "ListItem", "position": 3, "name": B, "item": URL }] },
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
 <div class="vf-msg" role="status"></div>`;
 const DM = def || MODELS.find(m => m.img); const img2 = DM ? { img: "hinh/" + DM.img + ".webp", t: B + " " + DM.n } : { img: "https://auto365.vn/uploads/images/pages/ky-thuat-viebn-tien-hanh-lap-dat-camera-hanh-trinh-1791349247.webp", t: "Kỹ thuật viên Auto365 lắp camera hành trình" }; let img3 = { img: "https://auto365.vn/uploads/images/pages/ky-thuat-viebn-tien-hanh-lap-dat-camera-hanh-trinh-1791349247.webp", t: "Kỹ thuật viên Auto365 đi dây camera hành trình" };
 const pickU = re => { const x = POOL.filter(p => !used.has(p.src) && re.test(p.alt))[0] || null; if (x) used.add(x.src); return x; };
 const k3 = pickU(/kỹ thuật viên|thi công|lắp đặt|căn chỉnh/i), k4 = pickU(/ứng dụng|điện thoại|app|màn hình|giao/i);
 if (k3) img3 = { img: k3.src, t: k3.alt };
 const BG4 = k4 ? { img: k4.src, t: k4.alt } : { img: "https://auto365.vn/uploads/images/pages/vinfast-vf8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau-4.webp", t: "Kiểm tra video camera trên điện thoại khi bàn giao tại Auto365" };
 const A810 = P[0];

 const html = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Camera hành trình cho xe ${B} – Chọn mẫu theo dòng xe | Auto365</title>
<meta name="description" content="Chọn camera hành trình theo dòng xe ${B}. ${NC ? "Xem" : "Xem ca lắp thực tế tại Auto365,"} mẫu camera phù hợp và lưu ý nguồn điện, camera sau, Parking Mode trước khi đặt lịch.">
<meta name="robots" content="noindex,nofollow">
<link rel="canonical" href="${URL}">
<meta property="og:type" content="website">
<meta property="og:title" content="Lắp camera hành trình cho xe ${B} | Auto365">
<meta property="og:description" content="Chọn camera hành trình theo từng dòng xe ${B}, giá niêm yết${NC ? " và điểm cần kiểm tra trước khi lắp" : " và " + C.length + " ca đã lắp tại Auto365"}.">
<meta property="og:url" content="${URL}">
<meta property="og:image" content="${HERO.img}">
<link rel="preload" as="image" href="${HERO.img}" fetchpriority="high">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-F1LBTQXVVB"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-F1LBTQXVVB');</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${css}
${extraCss}
</head>
<body>
<header class="vf-top"><div class="vf-wrap vf-top__in">
 <a class="vf-logo" href="https://auto365.vn">AUTO<b>365</b></a>
 <nav class="vf-nav"><a href="#chon-xe">Chọn xe</a>${NC ? '' : '<a href="#xe-thuc-te">Xe thực tế</a>'}<a href="#video">Video</a><a href="#chi-nhanh">Chi nhánh</a><a href="#faq">Hỏi đáp</a></nav>
 <a class="vf-btn vf-btn--red" href="tel:0365365911">☎ 0365 365 911</a>
</div></header>

<section class="vf-hero vf-cam-hero"><div class="vf-hero__in"><div class="vf-hero__tx">
 <nav class="vf-bc" aria-label="Breadcrumb"><a href="https://auto365.vn">Trang chủ</a> › <a href="https://auto365.vn/camera-hanh-trinh">Camera hành trình</a> › <span>${B}</span></nav>
 <h1>Camera hành trình cho xe <em>${B}</em></h1>
 <p class="vf-lead">${LEAD}</p>
 <p class="vf-upd">Cập nhật ${NEW22.includes(slug) ? "22/12/2026" : NEW14B.includes(slug) ? "14/12/2026" : NEW14.includes(slug) ? "14/12/2026" : NEW12.includes(slug) ? "12/12/2026" : TODAY_VN} · Kiểm duyệt kỹ thuật: <a href="https://auto365.vn/tac-gia/nguyen-quang-dao" rel="noopener">anh Nguyễn Quang Đạo</a> ·${NC ? "" : " " + C.length + " ca lắp thực tế tại Auto365 ·"} Giá thiết bị theo niêm yết trên auto365.vn</p>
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
 <p class="vf-sub">${NC ? "Chọn xe để gửi đúng dòng xe khi nhận tư vấn camera." : "Chọn xe để xem các ca đã lắp camera tại Auto365 và gửi đúng dòng xe khi nhận tư vấn."}</p>
 <div class="vf-pick vf-cam-pick"><div><div class="vf-models" id="vf-models" role="group" aria-label="Dòng xe ${B}">${models}</div></div>
<div class="vf-side"><form class="vf-quote vf-quote--hero vf-lf" id="bao-gia" action="/api/leads" method="post" novalidate>
 <h2>Tư vấn camera hành trình cho xe ${B}</h2>
 <p>Kỹ thuật viên gọi lại tư vấn mẫu camera và báo giá lắp theo xe.</p>
 ${formBody("f-car", "f-pk")}
</form></div>
</div>
</div></section>

<section class="vf-sec" id="kiem-tra"><div class="vf-wrap">
 <h2 class="vf-h2">Lắp camera hành trình cho xe ${B}: kỹ thuật viên kiểm gì trước khi lắp</h2>
 <p class="vf-sub">${pick(3, [
  `Vị trí gương, cụm camera hỗ trợ lái và cách cấp nguồn khác nhau theo dòng xe và đời xe, nên kỹ thuật viên xem trực tiếp trên xe ${B} rồi mới chốt vị trí lắp.`,
  `${TOPM[0] || B} và ${TOPM[1] || "các dòng khác"} khác nhau về kính lái, nẹp trần và cách lấy nguồn; năm bước dưới đây được làm trên từng xe trước khi lắp.`,
  `Mỗi dòng ${B} (${GN}) có cách đi dây và vị trí gắn camera riêng. Kỹ thuật viên kiểm tra năm điểm sau ngay trên xe.`])}</p>
 <ul class="vf-chk">
  <li>${kimg(0, `<img src="https://auto365.vn/uploads/images/pages/auto365vn-vinfast-vf3-70mai-4k-a810-lite-02-camera-truoc-img_6ab5f81165c290.21369568.webp" alt="Camera trước 70mai 4K A810 Lite gắn sau gương chiếu hậu tại Auto365" loading="lazy" width="800" height="450">`)}<b>Vị trí camera trước</b><span>Camera hành trình xe ${B} gắn sau gương chiếu hậu, trong vùng gạt mưa, không che tầm nhìn người lái.</span></li>
  <li>${kimg(1, `<img src="https://auto365.vn/uploads/images/pages/ky-thuat-viebn-tien-hanh-lap-dat-camera-hanh-trinh-1791349247.webp" alt="Kỹ thuật viên Auto365 đi dây camera hành trình" loading="lazy" width="800" height="450">`)}<b>Đường đi dây</b><span>Dây camera đi âm theo nẹp trần, trụ A và gioăng cửa xe ${B}; không để dây lộ hay vướng túi khí rèm.</span></li>
  <li>${kimg(2, `<img src="https://auto365.vn/uploads/images/pages/ky-thuat-vien-lap-dat.webp" alt="Kỹ thuật viên Auto365 lắp camera hành trình Vietmap" loading="lazy" width="800" height="450">`)}<b>Nguồn điện</b><span>Kỹ thuật viên kiểm tra phương án cấp nguồn theo đời xe. Với Parking Mode, kỹ thuật viên xác nhận model và kit nguồn phù hợp trước khi lắp.</span></li>
  <li>${kimg(3, `<img src="https://auto365.vn/uploads/images/pages/auto365vn-vinfast-vf3-70mai-4k-a810-lite-02-camera-sau-img_6ab5f81e007693.27269645.webp" alt="Camera sau 70mai A810 Lite gắn trên kính lưng" loading="lazy" width="800" height="450">`)}<b>Camera sau</b><span>Với camera hành trình trước sau cho xe ${B}, kỹ thuật viên kiểm kính lưng, đường sấy kính và vị trí đi dây qua cốp để camera sau ghi hình rõ.</span></li>
  <li>${kimg(4, `<img src="https://auto365.vn/uploads/images/pages/vinfast-vf8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau-4.webp" alt="Kiểm tra video camera 70mai trên điện thoại khi bàn giao tại Auto365" loading="lazy" width="800" height="450">`)}<b>Bàn giao</b><span>Bàn giao xe ${B}: cài app, kiểm tra ghi hình ngày – đêm, hướng dẫn trích xuất video và chính sách bảo hành.</span></li>
 </ul>
</div></section>

<style>h1{font-size:clamp(24px,2.6vw,32px)!important;line-height:1.2!important}@media(max-width:767px){.vf-chk>*,.vf-gds>*,.vf-vids>*,.vf-w3>*,.vf-w6>*{flex:0 0 78vw!important;width:78vw!important;max-width:none!important;min-width:0!important}.vf-gds>*{flex-basis:74vw!important;width:74vw!important}}</style>

<section class="vf-sec vf-sec--g" id="xe-thuc-te"${NC ? " hidden" : ""}><div class="vf-wrap">
 <div class="vf-cx-hd"><div><h2 class="vf-h2">Xe <em>${B}</em> đã lắp camera hành trình tại Auto365</h2></div><a class="vf-btn vf-cx-all" href="https://auto365.vn/camera-hanh-trinh" target="_blank" rel="noopener">Xem tất cả camera hành trình →</a></div>
 ${slug === "kia" ? `<p class="vf-sub">Sedona là tên Kia dùng cho dòng MPV này tại Việt Nam trước khi đổi sang Carnival; bộ lọc gộp “Carnival/Sedona”, còn thẻ ca giữ đúng tên và đời xe. Trang bị hỗ trợ lái khác nhau giữa các đời, kỹ thuật viên kiểm tra theo từng xe trước khi lắp.</p>` : ""}<div class="vf-cx-f"><span>Dòng xe:</span><div class="vf-cx-chips" id="vf-chips">${chips}</div></div>
 <div class="vf-cases" id="vf-cases">
  ${cases}
 </div>
 <button type="button" class="vf-btn vf-btn--ghost vf-cx-more" id="vf-cx-more" hidden></button>
 <p class="vf-cx-note">Giá trên thẻ là giá thiết bị tham khảo theo đúng cấu hình của ca (camera trước hoặc bộ trước – sau), niêm yết trên auto365.vn đã gồm VAT; không phải số tiền khách của ca đã trả. Công lắp và phụ kiện (kit nguồn Parking Mode, thẻ nhớ) báo theo xe khi tư vấn. <a href="https://auto365.vn/camera-hanh-trinh" target="_blank" rel="noopener">Xem bảng giá đầy đủ các mẫu camera →</a></p>
 <p class="vf-cx-empty" id="vf-cx-empty" hidden>Chưa có ca đã đăng cho dòng xe này. <a href="#theo-dong-xe" onclick="document.getElementById('vf-gdw').open=true">Xem điểm cần kiểm tra cho nhóm xe ↓</a> · <button type="button" id="vf-cx-reset">Xem tất cả ca</button></p>
</div></section>

${OTHER.length ? `<section class="vf-sec" id="ca-xe-khac"><div class="vf-wrap">
 <h2 class="vf-h2">Ca lắp cùng mẫu camera trên xe hãng khác</h2>
 <p class="vf-sub">Auto365 đã đăng ${C.length} ca camera hành trình trên xe ${B}. Các ca dưới đây là xe hãng khác, lắp cùng mẫu camera hoặc cùng quy trình tại Auto365.vn – Trụ Sở Chính, để tham khảo vị trí lắp, đi dây và bàn giao.</p>
 <div class="vf-cases">${OTHER.map(c => `<a class="vf-case" href="https://auto365.vn/${c.s}" target="_blank" rel="noopener"><span class="vf-case__img"><img src="${c.img}" alt="${esc(c.t)}" loading="lazy" width="800" height="450"></span><span class="vf-case__b"><span class="vf-case__xe">Xe hãng khác · ${c.cm[0]}</span><span class="vf-case__t">${c.t}</span><span class="vf-case__f"><strong>Đọc bài →</strong></span></span></a>`).join("")}</div>
</div></section>

` : ""}${(REL[slug] || []).length ? `<section class="vf-sec" id="lien-quan"><div class="vf-wrap">
 <h2 class="vf-h2">Bài viết khác về camera trên xe <em>${B}</em></h2>
 <p class="vf-sub">Ca lắp camera 360, camera 3 mắt và bài hướng dẫn chọn camera theo dòng xe ${B} đã đăng trên auto365.vn.</p>
 <div class="vf-cases">${REL[slug].map(([u, t, im, tag]) => `<a class="vf-case" href="https://auto365.vn/${u}" target="_blank" rel="noopener"><span class="vf-case__img"><img src="${im}" alt="${esc(t)}" loading="lazy" width="800" height="450"></span><span class="vf-case__b"><span class="vf-case__xe">${tag}</span><span class="vf-case__t">${t}</span><span class="vf-case__f"><strong>Đọc bài →</strong></span></span></a>`).join("")}</div>
</div></section>

` : ""}<section class="vf-sec" id="theo-dong-xe"><div class="vf-wrap">
 <details class="vf-gdw" id="vf-gdw"><summary><span><h2 class="vf-h2">Chọn camera hành trình theo nhóm xe <em>${B}</em></h2><span class="vf-sub">Số kênh gợi ý, điểm kỹ thuật viên kiểm tra ${NC ? "" : "và các ca đã lắp "}theo ${nGr} nhóm xe.</span></span><i>Xem chi tiết</i></summary>
 <p class="vf-sub">Parking Mode: cần camera hỗ trợ và kit nguồn phù hợp, kỹ thuật viên xác nhận model và kit theo đời xe.</p>
 <div class="vf-gds">
${guideRows}
 </div>
 </details>
</div></section>

<section class="vf-sec"><div class="vf-wrap"><div class="vf-cta"><div>${pick(4, [`<b>Chưa chọn được mẫu camera cho xe?</b><span>Gửi dòng xe và nhu cầu, kỹ thuật viên Auto365 tư vấn mẫu phù hợp và báo giá lắp.</span>`, `<b>Phân vân giữa 1 kênh và 2 kênh cho ${B}?</b><span>Để lại dòng xe, kỹ thuật viên gợi ý mẫu theo cách chủ xe sử dụng xe.</span>`, `<b>Cần báo giá camera cho xe ${B}?</b><span>Báo dòng xe và đời xe, Auto365 gọi lại với mẫu gợi ý và chi phí lắp.</span>`])}</div>${ctaBtns}</div></div></section>

<section class="vf-sec" id="video"><div class="vf-wrap">
 <h2 class="vf-h2">Video lắp đặt &amp; trải nghiệm camera</h2>
 <p class="vf-sub">${pick(5, [`Video của Auto365 về các mẫu camera thường lắp. Clip quay trên xe hãng khác chỉ minh họa model camera; vị trí lắp và đi dây trên xe ${B} được kiểm tra theo từng xe.`, `Các clip dưới đây giới thiệu model camera Auto365 hay lắp. Clip quay trên xe hãng khác chỉ để xem chất lượng hình; cách lắp trên ${B} tùy từng xe.`, `Xem thử hình ảnh ghi được và cách dùng ứng dụng. Xe trong clip có thể khác hãng; vị trí camera trên ${B} được chốt khi kiểm tra xe.`])}</p>
 <div class="vf-vids">
  ${vids}
 </div>
</div></section>

<section class="vf-sec" id="luu-y"><div class="vf-wrap">
 <h2 class="vf-h2">Chọn camera hành trình cho xe ${B} cần <em>lưu ý</em> gì?</h2>
 <div class="vf-w3">
  <div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg></span><b>1 kênh hay 2 kênh</b><p>${pick(7, [`1 kênh ghi phía trước, đủ cho xe đi phố. 2 kênh ghi thêm phía sau, phù hợp xe đi nhiều hoặc hay đỗ ngoài đường.`, `Đi phố là chính thì 1 kênh là đủ. Xe ${B} hay đi đường dài hoặc đỗ ngoài trời nên chọn 2 kênh để có thêm hình phía sau.`, `Camera trước ghi phần lớn sự cố. Camera sau giúp có thêm bằng chứng lúc bị va chạm phía đuôi xe.`])}</p></div>
  <div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 15V9l2.5 3L12 9v6M15 9h2a2 2 0 0 1 0 6h-2z"/></svg></span><b>Độ phân giải</b><p>${pick(8, [`Bản 2K đủ đọc biển số ban ngày ở cự ly gần; bản 4K cho chi tiết tốt hơn khi cần trích xuất video sự cố.`, `2K phù hợp nhu cầu cơ bản; 4K giữ chi tiết tốt hơn khi phóng to đoạn video để xem biển số hay tình huống.`, `Độ phân giải cao giúp xem lại rõ hơn, nhưng cần thẻ nhớ dung lượng lớn hơn. Kỹ thuật viên tư vấn mức phù hợp.`])}</p></div>
  <div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 17V8h4a3 3 0 0 1 0 6H9"/></svg></span><b>Giám sát đỗ xe</b><p>${pick(9, [`Cần camera hỗ trợ Parking Mode. Chế độ này vẫn tiêu thụ điện, nên cần kit ngắt điện theo ngưỡng để hạn chế xả ắc quy.`, `Muốn ghi hình khi xe tắt máy, cần camera có Parking Mode và kit nguồn tự ngắt khi điện áp ắc quy xuống thấp.`, `Parking Mode giúp ghi lại va chạm lúc đỗ; kit nguồn đi kèm ngắt điện ở ngưỡng cài đặt để bảo vệ ắc quy.`])}</p></div>
  <div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M12 16v4M9 20h6"/></svg></span><b>Dạng lắp</b><p>${pick(10, [`Camera nhỏ gắn sau gương gọn trong khoang lái; camera dạng gương (S410, R440) thay màn hình gương; N500 lắp ẩn theo xe.`, `Có ba kiểu: thân nhỏ sau gương, dạng gương có màn hình (S410, R440) và lắp ẩn theo xe (N500).`, `Muốn gọn chọn camera sau gương; muốn có màn hình xem lùi chọn dạng gương; muốn kín đáo chọn bản lắp ẩn.`])}</p></div>
  ${BC.notes.map(([h, p]) => `<div><span class="vf-w3i"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v2H3z"/><circle cx="7.5" cy="13" r="1"/><circle cx="16.5" cy="13" r="1"/></svg></span><b>${h}</b><p>${p}</p></div>`).join("\n  ")}
 </div>
</div></section>

<section class="vf-sec"><div class="vf-wrap"><div class="vf-cta"><div>${pick(6, [`<b>Muốn xem mẫu camera thực tế trên xe ${B}?</b><span>Chủ xe có thể ghé chi nhánh Auto365 hoặc để lại số điện thoại để được gọi lại.</span>`, `<b>Xem camera trước khi lắp cho ${B}</b><span>Mẫu trưng bày có tại chi nhánh; gọi trước để kỹ thuật viên chuẩn bị theo dòng xe.</span>`, `<b>Đặt hẹn kiểm tra xe ${B}</b><span>Kỹ thuật viên xem vị trí gương, nguồn điện rồi gợi ý mẫu camera ngay tại xe.</span>`])}</div>${ctaBtns}</div></div></section>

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
 <p>Kỹ thuật viên gọi lại tư vấn mẫu camera và báo giá lắp theo xe.</p>
 ${formBody("f-car-m", "f-pk-m")}
</form></div></div>
<footer class="vf-foot"><div class="vf-wrap"><b>Auto365 – thuộc 365Group</b> · Hotline camera <a href="tel:0365365911">0365 365 911</a> · <a href="https://auto365.vn/camera-hanh-trinh">Tất cả camera hành trình</a></div></footer>
<nav class="vf-float" aria-label="Liên hệ nhanh"><a href="tel:0365365911">☎ Gọi ngay</a><a href="https://zalo.me/0365365911" target="_blank" rel="noopener">Zalo</a></nav>

<script>
var BR=${JSON.stringify(B)},VF_MG=${JSON.stringify(MG)},VF_CASES=${JSON.stringify(C.map(c => [c.k, c.cam[0], c.s]))},VF_IMG=${JSON.stringify(Object.fromEntries(MODELS.filter(m => m.img).map(m => [m.k, m.img])))},VF_PR=${JSON.stringify(cams.map(p => [p[0], p[1], p[2], p[3]]))};
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var cases=$$('#vf-cases .vf-case'),chips=$$('#vf-chips button'),empty=$('#vf-cx-empty');
var cxAll=false,cxMore=$('#vf-cx-more');function cxCap(){return innerWidth<=900?99:8}
function filterCases(k){chips.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===k)});var n=0,cap=cxCap();cases.forEach(function(c){var on=!k||c.dataset.m===k;if(on)n++;c.hidden=!on||(!cxAll&&n>cap)});empty.hidden=n>0;cxMore.hidden=cxAll||n<=cap;cxMore.textContent='Xem thêm '+(n-cap)+' ca thực tế ↓';cxMore.dataset.k=k||''}
chips.forEach(function(b){b.addEventListener('click',function(){cxAll=false;filterCases(b.dataset.v)})});
cxMore.addEventListener('click',function(){cxAll=true;filterCases(cxMore.dataset.k)});
$('#vf-cx-reset').addEventListener('click',function(){filterCases('')});
filterCases('');
function setCar(nm){['#f-car','#f-car-m'].forEach(function(i){var c=$(i);if(c&&c.value!==nm)c.value=nm})}
['#f-car','#f-car-m'].forEach(function(i){var c=$(i);if(c)c.addEventListener('change',function(){setCar(c.value);var m=$$('#vf-models .vf-model').filter(function(x){return BR+' '+x.dataset.name===c.value})[0];$$('#vf-models .vf-model').forEach(function(x){x.setAttribute('aria-pressed',x===m)});if(m){cxAll=false;filterCases(m.dataset.m)}})});
$$('#vf-models .vf-model').forEach(function(b){b.addEventListener('click',function(){
 $$('#vf-models .vf-model').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
 var nm=BR+' '+b.dataset.name;setCar(nm);
 cxAll=false;filterCases(b.dataset.m);var g=VF_MG[b.dataset.m];$$('.vf-gd').forEach(function(d){d.classList.toggle('is-on',d.dataset.g===g)});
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
  if(j&&j.success===true){show('Đã nhận thông tin. Kỹ thuật viên Auto365 sẽ gọi lại tư vấn camera cho '+f.car_model.value+'. Cần gấp: gọi 0365 365 911.',true);if(window.gtag)gtag('event','generate_lead',{form_id:'camera_${slug.replace(/-/g, "_")}'+(id==='#bao-gia'?'':'_popup')});f.reset()}else throw 0;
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
 fs.writeFileSync(OUT + "index.html", html);
 console.log("ok", slug, B, "models", MODELS.length, "cases", C.length, "groups", nGr, html.length);
 return { slug, B, n: C.length };
}

const args = process.argv.slice(2);
const slugs = args.length ? args : fs.readdirSync(R + "phim-cach-nhiet-o-to").filter(d => d !== "hinh" && d !== "vinfast" && fs.existsSync(R + "phim-cach-nhiet-o-to/" + d + "/index.html"));
const done = slugs.map(build).filter(Boolean);
fs.writeFileSync(path.join(__dirname, "built.json"), JSON.stringify(done, null, 1));
