// Khối "Ca lắp trên xe hãng khác" cho 25 hãng chưa có ca (25/12/2026).
// Chọn tay theo kiểu thân xe / nguồn điện tương tự. Khóa = slug bài ca trên auto365.vn; ca VinFast lấy từ trang camera-hanh-trinh-vinfast.
const N = "https://auto365.vn/uploads/images/news/";
const VF = [
 { s: "vinfast-vf-8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau", h1: "VinFast VF 8 2026 lắp camera 70mai 4K A810 Lite trước – sau", img: N + "vinfast-vf8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau-6.webp", date: "2026-11-24", lap: "" },
 { s: "vinfast-vf-5-2025-plus-lap-camera-hanh-trinh-70mai-a510", h1: "VinFast VF 5 Plus 2025 lắp camera hành trình 70mai A510", img: N + "auto365vn-vinfast-vf-5-2025-plus-lap-camera-hanh-trinh-70mai-a510-img_6aa36c4cb26165.29973289.webp", date: "", lap: "20/08/2026" },
 { s: "vinfast-vf6-2025-base-lap-camera-hanh-trinh-vietmap-speedmap-m2", h1: "VinFast VF 6 Base 2025 lắp camera Vietmap SpeedMap M2", img: N + "vinfast-vf6-2025-base-lap-vietmap-speedmap-m2-1790663264.webp", date: "2026-09-29", lap: "" },
 { s: "vinfast-vf-3-eco-2025-lap-camera-hanh-trinh-70mai-a510", h1: "VinFast VF 3 Eco 2025 lắp camera hành trình 70mai A510", img: N + "vinfast-vf-3-eco-2025-lap-camera-hanh-trinh-70mai-a510-1791189586.webp", date: "2026-10-05", lap: "" },
 { s: "vinfast-vf-3-plus-2026-lap-camera-hanh-trinh-vietmap-ts-2k-lite", h1: "VinFast VF 3 Plus 2026 lắp camera Vietmap TS-2K Lite", img: N + "vinfast-vf-3-plus-2026-lap-camera-hanh-trinh-vietmap-ts-2k-l.webp", date: "2026-11-12", lap: "" },
 { s: "vinfast-vf2-2026-lap-camera-hanh-trinh-vietmap-r440", h1: "VinFast VF 2 2026 lắp camera hành trình Vietmap R440", img: N + "vinfast-vf2-2026-lap-camera-hanh-trinh-vietmap-r440-1793935862.webp", date: "2026-11-06", lap: "" },
 { s: "vinfast-limo-green-2025-lap-camera-hanh-trinh-70mai-t400-set", h1: "VinFast Limo Green 2025 lắp camera 70mai T400 set", img: N + "auto365vn-vinfast-limo-green-2025-lap-camera-hanh-trinh-70mai-t400-set-7-img_6aa2299c27fe86.34979951.webp", date: "2026-09-10", lap: "" },
];
// mã ngắn → [slug, kiểu xe]
const K = {
 vf8: ["vinfast-vf-8-2026-lap-camera-70mai-4k-a810-lite-truoc-sau", "SUV điện"], vf5: ["vinfast-vf-5-2025-plus-lap-camera-hanh-trinh-70mai-a510", "SUV điện"], vf6: ["vinfast-vf6-2025-base-lap-camera-hanh-trinh-vietmap-speedmap-m2", "SUV điện"],
 vf3: ["vinfast-vf-3-eco-2025-lap-camera-hanh-trinh-70mai-a510", "Xe điện cỡ nhỏ"], vf3p: ["vinfast-vf-3-plus-2026-lap-camera-hanh-trinh-vietmap-ts-2k-lite", "Xe điện cỡ nhỏ"], vf2: ["vinfast-vf2-2026-lap-camera-hanh-trinh-vietmap-r440", "Xe điện cỡ nhỏ"], limo: ["vinfast-limo-green-2025-lap-camera-hanh-trinh-70mai-t400-set", "MPV điện"],
 ex5: ["geely-ex5-2025-lap-vietmap-speedmap-m1", "SUV điện"], lynk: ["lynk-co-06-2024-hyper-pro-lap-70mai-a800se", "SUV"], kodiaq: ["skoda-kodiaq-style-2024-lap-vietmap-speedmap-m1-truoc-sau", "SUV"],
 tt: ["audi-tt-roadster-2014-lap-camera-hanh-trinh-70mai-a800se", "Xe mui trần"], e280: ["mercedes-benz-e-class-e280-2009-lap-camera-hanh-trinh-vietmap-ts-2k-lite", "Sedan"], p3008: ["peugeot-3008-2025-gt-lap-camera-hanh-trinh-vietmap-ts-5k", "SUV"],
 wrangler: ["jeep-wrangler-rubicon-2023-lap-camera-hanh-trinh-vietmap-ts-c9p", "SUV địa hình"], lc: ["toyota-land-cruiser-vx-2007-lap-camera-hanh-trinh-70mai-a800se", "SUV cỡ lớn"], pajero: ["mitsubishi-pajero-gls-3-0-v6-2016-lap-camera-70mai-4k-a810-lite-truoc-sau", "SUV"], outback: ["subaru-outback-2017-2-5i-s-lap-vietmap-s720", "Xe gầm cao"],
 cx8: ["mazda-cx-8-2022-luxury-lap-camera-hanh-trinh-70mai-a800se", "SUV"], cx30: ["mazda-cx-30-2024-luxury-lap-camera-hanh-trinh-70mai-4k-a810-lite", "SUV đô thị"], kona: ["hyundai-kona-2021-lap-camera-hanh-trinh-vietmap-s720", "SUV đô thị"], eco16: ["ford-ecosport-titanium-1-5-at-2016-lap-camera-hanh-trinh-vietmap-ts-2k-lite", "SUV đô thị"], eco17: ["ford-ecosport-2017-titanium-lap-camera-hanh-trinh-vietmap-ts-5k", "SUV đô thị"],
 out19: ["mitsubishi-outlander-2-0-cvt-2019-lap-camera-hanh-trinh-vietmap-ts-2k-lite", "SUV"], out20: ["mitsubishi-outlander-2020-lap-camera-hanh-trinh-70mai-a510", "SUV"], ev22: ["ford-everest-2022-lap-camera-hanh-trinh-70mai-4k-a810-lite", "SUV"], ev19: ["ford-everest-2019-lap-camera-hanh-trinh-70mai-a510", "SUV"],
 for20: ["toyota-fortuner-2020-lap-camera-hanh-trinh-vietmap-c61-pro", "SUV"], for19: ["toyota-fortuner-2019-lap-camera-hanh-trinh-70mai-a800se", "SUV"], for15: ["toyota-fortuner-2015-trd-sportivo-lap-camera-hanh-trinh-70mai-a800se", "SUV"],
 hilux: ["toyota-hilux-2-8-4x4-at-2021-lap-camera-hanh-trinh-70mai-t400", "Bán tải"], r18: ["ford-ranger-xlt-22l-2018-lap-camera-70mai-4k-a810-lite-truoc-sau", "Bán tải"], r20: ["ford-ranger-xls-2020-lap-camera-hanh-trinh-70mai-a500s-truoc-sau", "Bán tải"], r24: ["ford-ranger-stormtrak-2024-lap-camera-hanh-trinh-70mai-a800se", "Bán tải"],
 carnival: ["kia-carnival-2-2d-luxury-2023-lap-camera-70mai-4k-a810-lite-truoc-sau", "MPV"], custin: ["hyundai-custin-2024-lap-camera-hanh-trinh-70mai-a510", "MPV"], innova15: ["toyota-innova-2-0v-2015-lap-camera-hanh-trinh-vietmap-ts-2k-lite", "MPV"],
 camry: ["toyota-camry-2-5g-2013-lap-camera-70mai-4k-a810-lite-truoc-sau", "Sedan"], city17: ["honda-city-15-cvt-2017-lap-camera-hanh-trinh-70mai-a500s", "Sedan"], city20: ["honda-city-1-5-top-2020-lap-camera-hanh-trinh-70mai-a510", "Sedan"], city21: ["honda-city-rs-2021-lap-camera-hanh-trinh-70mai-t400-set", "Sedan"], elantra: ["hyundai-elantra-at-2024-lap-camera-hanh-trinh-vietmap-ts-2k-lite", "Sedan"], mazda3: ["mazda-3-sedan-15l-2017-lap-camera-hanh-trinh-70mai-a500s", "Sedan"],
 swift: ["suzuki-swift-glx-2024-lap-camera-hanh-trinh-70mai-a800se", "Hatchback"],
};
const PICK = {
 acura: "e280 cx8 p3008 camry", baic: "wrangler lynk kodiaq out19", bmw: "e280 p3008 cx8 tt", byd: "vf8 ex5 vf6 limo", chery: "lynk cx8 kona out20", chevrolet: "eco16 r18 swift innova15",
 daewoo: "camry city17 mazda3 swift", gac: "carnival custin kodiaq ev22", haval: "lynk p3008 cx30 out19", hongqi: "e280 camry ex5 cx8", infiniti: "lc e280 pajero outback", isuzu: "hilux r20 for20 ev19",
 jaecoo: "lynk ex5 cx30 vf5", "land-rover": "wrangler lc pajero kodiaq", lexus: "lc camry carnival for20", mg: "city20 kona elantra vf5", mini: "swift tt vf3 eco17", nissan: "r24 city21 for19 kona",
 omoda: "cx30 ex5 kona vf6", porsche: "tt e280 p3008 vf8", ssangyong: "for15 r18 eco16 out20", volkswagen: "kodiaq carnival elantra cx8", volvo: "outback e280 kodiaq vf8", wuling: "vf3p vf2 vf3 swift", zeekr: "vf8 ex5 limo lynk",
};
module.exports = (slug, ALL) => (PICK[slug] || "").split(" ").filter(Boolean).map(k => { const [s, ty] = K[k]; const c = VF.find(x => x.s === s) || ALL.find(x => x.s === s); if (!c) throw new Error("ref-cases: thiếu ca " + s); return { ...c, ty }; });
