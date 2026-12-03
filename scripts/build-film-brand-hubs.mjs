// Dựng hub phim cách nhiệt 3M theo hãng từ khung trang VinFast.
// node scripts/build-film-brand-hubs.mjs [brand...]  (cần scratch cases.json: node scripts/build-film-brand-hubs.mjs --cases <file>)
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(import.meta.dirname, '..');
const BASE = path.join(ROOT, 'auto365/phim-cach-nhiet-o-to');
const TPL = fs.readFileSync(path.join(BASE, 'vinfast/index.html'), 'utf8').split('\r\n').join('\n');
const IMGSRC = [path.join(ROOT, 'auto365/bi-gam/theo-hang-xe/hinh')];
const TODAY = '2026-12-03', TODAY_VN = '03/12/2026', REVIEWED = '2026-11-30';
const casesArg = process.argv.indexOf('--cases');
const CASES = JSON.parse(fs.readFileSync(casesArg > 0 ? process.argv[casesArg + 1] : path.join(ROOT, 'docs/phim-cach-nhiet-hang-xe/cases.json'), 'utf8'));
const only = process.argv.slice(2).filter(a => !a.startsWith('--') && !a.endsWith('.json'));

// [tên hiển thị, mã, nhóm giá (1 Sedan, 2 SUV/MPV), loại tab, file ảnh, thư mục ảnh bi-gam nếu khác, từ khóa tìm trong tiêu đề case]
const T = { s: 'Sedan, hatchback', c: 'Coupé, mui trần', u: 'SUV, crossover', m: 'MPV', p: 'Bán tải' };
const BR = {
  toyota: { name: 'Toyota', def: 'Vios', video: [['WmsfmRIEB4g', 'Toyota Fortuner dán phim cách nhiệt 3M CR BLK: kết quả thực tế sau khi dán'], ['Qq_DXAv24qw', 'Review mã phim 3M Crystalline CR50 trên Toyota Camry']], dia: ['m-vios.webp', 'm-fortuner.webp'], diaP: [[[38,40],[48,40],[60,40],[52,33],[74,40]],[[36,40],[48,40],[64,40],[55,31],[85,42]]], cars: [
    ['Wigo', 'Wigo', 1, 's', 'm-wigo.webp'], ['Vios', 'Vios', 1, 's', 'm-vios.webp'], ['Camry', 'Camry', 1, 's', 'm-camry.webp'],
    ['Raize', 'Raize', 2, 'u', 'm-raize.webp'], ['Yaris Cross', 'YarisCross', 2, 'u', 'm-yaris-cross.webp'], ['Corolla Cross', 'CorollaCross', 2, 'u', 'm-corolla-cross.webp'],
    ['Fortuner', 'Fortuner', 2, 'u', 'm-fortuner.webp'], ['Land Cruiser Prado', 'Prado', 2, 'u', 'm-land-cruiser-prado.webp', null, ['Prado']], ['Land Cruiser', 'LC300', 2, 'u', 'm-land-cruiser-300.webp', null, ['Land Cruiser(?! Prado)']],
    ['Veloz Cross', 'Veloz', 2, 'm', 'm-veloz-cross.webp', null, ['Veloz']], ['Avanza Premio', 'Avanza', 2, 'm', 'm-avanza-premio.webp', null, ['Avanza']], ['Innova Cross', 'Innova', 2, 'm', 'm-innova-cross.webp', null, ['Innova']],
    ['Alphard', 'Alphard', 2, 'm', 'm-alphard.webp'], ['Hilux', 'Hilux', 2, 'p', 'm-hilux.webp']] },
  hyundai: { name: 'Hyundai', def: 'Accent', video: [], dia: ['m-accent.webp', 'm-santa-fe.webp'], diaP: [[[52,30],[73,31],[81,33],[57,24],[86,35]],[[44,34],[67,34],[80,33],[54,24],[89,34]]], cars: [
    ['Grand i10', 'i10', 1, 's', 'm-grand-i10.webp', null, ['i10']], ['Accent', 'Accent', 1, 's', 'm-accent.webp'], ['Elantra', 'Elantra', 1, 's', 'm-elantra.webp'],
    ['Venue', 'Venue', 2, 'u', 'm-venue.webp'], ['Creta', 'Creta', 2, 'u', 'm-creta.webp'], ['Tucson', 'Tucson', 2, 'u', 'm-tucson.webp'],
    ['Santa Fe', 'SantaFe', 2, 'u', 'm-santa-fe.webp', null, ['Santa ?Fe']], ['Palisade', 'Palisade', 2, 'u', 'm-palisade.webp'], ['Ioniq 5', 'Ioniq5', 2, 'u', 'm-ioniq-5.webp', null, ['Ioniq']],
    ['Stargazer', 'Stargazer', 2, 'm', 'm-stargazer.webp'], ['Custin', 'Custin', 2, 'm', 'm-custin.webp']] },
  mitsubishi: { name: 'Mitsubishi', def: 'Xpander', video: [], dia: ['m-attrage.webp', 'm-destinator.webp'], diaP: [[[36,40],[45,40],[61,40],[52,34],[71,40]],[[35,40],[46,40],[61,40],[57,30],[80,40]]], cars: [
    ['Mirage', 'Mirage', 1, 's', 'm-mirage.webp', 'bi-gam/mitsubishi/hinh'], ['Attrage', 'Attrage', 1, 's', 'm-attrage.webp'],
    ['Xforce', 'Xforce', 2, 'u', 'm-xforce.webp', 'bi-gam/mitsubishi/hinh', ['X-?FORCE']], ['Outlander', 'Outlander', 2, 'u', 'm-outlander.webp'], ['Pajero Sport', 'Pajero', 2, 'u', 'm-pajero-sport.webp', null, ['Pajero']],
    ['Destinator', 'Destinator', 2, 'u', 'm-destinator.webp'],
    ['Xpander', 'Xpander', 2, 'm', 'm-xpander.webp', 'bi-gam/mitsubishi/hinh', ['Xpander(?! Cross)']], ['Xpander Cross', 'XpanderCross', 2, 'm', 'm-xpander-cross.webp'],
    ['Triton', 'Triton', 2, 'p', 'm-triton.webp']] },
  ford: { name: 'Ford', def: 'Ranger', video: [['0c1xtO_Z5sA', 'Ford Everest dán phim 3M CR BLK: quy trình thay phim cách nhiệt']], dia: ['m-focus.webp', 'm-territory.webp'], diaP: [[[46,25],[70,27],[82,25],[59,18],[88,26]],[[56,35],[34,32],[24,33],[46,25],[19,35]]], cars: [
    ['Focus', 'Focus', 1, 's', 'm-focus.webp', 'bi-gam/ford/hinh'],
    ['Territory', 'Territory', 2, 'u', 'm-territory.webp'], ['Everest', 'Everest', 2, 'u', 'm-everest.webp'], ['Mustang Mach-E', 'MachE', 2, 'u', 'm-mustang-mach-e.webp', null, ['Mach']],
    ['Ranger', 'Ranger', 2, 'p', 'm-ranger.webp', null, ['Ranger(?! Raptor)']], ['Ranger Raptor', 'Raptor', 2, 'p', 'm-ranger-raptor.webp', null, ['Raptor']]] },
  kia: { name: 'Kia', def: 'Seltos', video: [['ihw76oM54fw', 'Hiệu quả phim 3M Crystalline Pro CR50 trên Kia Carnival']], dia: ['m-k3.webp', 'm-sorento.webp'], diaP: [[[46,36],[66,37],[75,38],[57,30],[82,39]],[[40,37],[61,37],[74,37],[54,27],[84,36]]], cars: [
    ['Morning', 'Morning', 1, 's', 'm-morning.webp'], ['Soluto', 'Soluto', 1, 's', 'm-soluto.webp'], ['K3', 'K3', 1, 's', 'm-k3.webp', null, ['K3\\b']], ['K5', 'K5', 1, 's', 'm-k5.webp', null, ['K5\\b']],
    ['Sonet', 'Sonet', 2, 'u', 'm-sonet.webp'], ['Seltos', 'Seltos', 2, 'u', 'm-seltos.webp'], ['Sportage', 'Sportage', 2, 'u', 'm-sportage.webp'], ['Sorento', 'Sorento', 2, 'u', 'm-sorento.webp'],
    ['Carens', 'Carens', 2, 'm', 'm-carens.webp'], ['Carnival', 'Carnival', 2, 'm', 'm-carnival.webp']] },
  mazda: { name: 'Mazda', def: 'CX5', video: [['vg4tiT4t8eE', 'Mazda CX-8 dán phim cách nhiệt 3M Crystalline CR BLK']], dia: ['m-mazda3.webp', 'm-cx-5.webp'], diaP: [[[41,43],[49,43],[61,43],[55,37],[72,44]],[[36,40],[45,40],[61,40],[54,33],[77,40]]], cars: [
    ['Mazda2', 'Mazda2', 1, 's', 'm-mazda-2.webp', 'bi-gam/mazda/hinh', ['Mazda ?2\\b']], ['Mazda3', 'Mazda3', 1, 's', 'm-mazda3.webp', null, ['Mazda ?3\\b(?! Sport)']], ['Mazda3 Sport', 'Mazda3S', 1, 's', 'm-mazda3-sport.webp', null, ['Mazda ?3 Sport']],
    ['Mazda6', 'Mazda6', 1, 's', 'm-mazda6.webp', null, ['Mazda ?6\\b']], ['Mazda 626', 'Mazda626', 1, 's', 'm-mazda-626.webp', 'bi-gam/mazda/hinh', ['Mazda ?626']], ['MX-5', 'MX5', 1, 's', 'm-mx-5.webp', 'bi-gam/mazda/hinh', ['MX-?5\\b']],
    ['CX-3', 'CX3', 2, 'u', 'm-cx-3.webp', 'bi-gam/mazda/hinh', ['CX-?3\\b']], ['CX-30', 'CX30', 2, 'u', 'm-cx-30.webp', 'bi-gam/mazda/hinh', ['CX-?30']], ['CX-5', 'CX5', 2, 'u', 'm-cx-5.webp', null, ['CX-?5\\b']],
    ['CX-8', 'CX8', 2, 'u', 'm-cx-8.webp', null, ['CX-?8\\b']], ['CX-60', 'CX60', 2, 'u', 'm-cx-60.webp', 'bi-gam/mazda/hinh', ['CX-?60']], ['CX-90', 'CX90', 2, 'u', 'm-cx-90.webp', 'bi-gam/mazda/hinh', ['CX-?90']],['BT-50', 'BT50', 2, 'p', 'm-bt-50.webp', 'bi-gam/mazda/hinh', ['BT-?50']]] },
  // 28/11: 5 hãng mới (ảnh designer trong bi-gam/<hãng>/hinh); nhóm giá theo bài đã đăng (Geely EX2 = Minicar, Peugeot 408 = SUV/MPV)
  honda: { name: 'Honda', rev: '2026-11-30', def: 'Civic', video: [], dia: ['m-city.webp', 'm-cr-v.webp'], diaP: [[[45,36],[60,38],[73,37],[60,30],[80,40]],[[47,32],[68,33],[77,32],[62,23],[84,32]]], cars: [
    ['City', 'City', 1, 's', 'm-city.webp'], ['Civic', 'Civic', 1, 's', 'm-civic.webp', null, ['Civic(?! Type)']], ['Accord', 'Accord', 1, 's', 'm-accord.webp', 'bi-gam/honda/hinh'],
    ['Brio', 'Brio', 1, 's', 'm-brio.webp', 'bi-gam/honda/hinh'], ['Jazz', 'Jazz', 1, 's', 'm-jazz.webp', 'bi-gam/honda/hinh'], ['Civic Type R', 'TypeR', 1, 's', 'm-civic-type-r.webp', 'bi-gam/honda/hinh', ['Type R']],
    ['HR-V', 'HRV', 2, 'u', 'm-hr-v.webp', null, ['HR-?V']], ['CR-V', 'CRV', 2, 'u', 'm-cr-v.webp', null, ['CR-?V']],
    ['BR-V', 'BRV', 2, 'm', 'm-br-v.webp', null, ['BR-?V']], ['Odyssey', 'Odyssey', 2, 'm', 'm-odyssey.webp', 'bi-gam/honda/hinh']] },
  bmw: { name: 'BMW', rev: '2026-11-30', def: 'S3', video: [], dia: ['m-3-series.webp', 'm-x3.webp'], diaP: [[[47,24],[79,25],[86,27],[52,11],[92,30]],[[52,20],[75,21],[83,20],[62,9],[92,23]]], cars: [
    ['3 Series', 'S3', 1, 's', 'm-3-series.webp', 'bi-gam/bmw/hinh', ['3 Series', '3\\d\\di\\b']], ['5 Series', 'S5', 1, 's', 'm-5-series.webp', 'bi-gam/bmw/hinh', ['5 Series', '5\\d\\di\\b']],
    ['2 Series Gran Coupe', 'S2', 1, 's', 'm-2-series-gran-coupe.webp', 'bi-gam/bmw/hinh', ['2 Series']], ['4 Series', 'S4', 1, 'c', 'm-4-series.webp', 'bi-gam/bmw/hinh', ['4 Series', '4\\d\\di\\b']],
    ['7 Series', 'S7', 1, 's', 'm-7-series.webp', 'bi-gam/bmw/hinh', ['7 Series', '7\\d\\dLi?\\b']], ['8 Series', 'S8', 1, 'c', 'm-8-series.webp', 'bi-gam/bmw/hinh', ['8 Series']], ['Z4', 'Z4', 1, 'c', 'm-z4.webp', 'bi-gam/bmw/hinh'],
    ['X1', 'X1', 2, 'u', 'm-x1.webp', 'bi-gam/bmw/hinh', ['X1\\b']], ['X3', 'X3', 2, 'u', 'm-x3.webp', 'bi-gam/bmw/hinh', ['X3\\b']], ['X4', 'X4', 2, 'u', 'm-x4.webp', 'bi-gam/bmw/hinh', ['X4\\b']],
    ['X5', 'X5', 2, 'u', 'm-x5.webp', 'bi-gam/bmw/hinh', ['X5\\b']], ['X6', 'X6', 2, 'u', 'm-x6.webp', 'bi-gam/bmw/hinh', ['X6\\b']], ['X7', 'X7', 2, 'u', 'm-x7.webp', 'bi-gam/bmw/hinh', ['X7\\b']]] },
  geely: { name: 'Geely', rev: '2026-11-30', def: 'EX2', video: [], dia: ['m-ex2.webp', 'm-emgrand.webp', 'm-ex5.webp'], diaP: [[[44,28],[63,30],[77,30],[60,20],[84,31]],[[43,30],[60,33],[73,32],[58,23],[82,35]],[[47,30],[69,32],[78,32],[62,21],[85,32]]], cars: [
    ['EX2', 'EX2', 0, 's', 'm-ex2.webp', 'bi-gam/geely/hinh', ['EX2']], ['Emgrand', 'Emgrand', 1, 's', 'm-emgrand.webp', 'bi-gam/geely/hinh'],
    ['EX5', 'EX5', 2, 'u', 'm-ex5.webp', 'bi-gam/geely/hinh', ['EX5']], ['Coolray', 'Coolray', 2, 'u', 'm-coolray.webp', 'bi-gam/geely/hinh'], ['Monjaro', 'Monjaro', 2, 'u', 'm-monjaro.webp', 'bi-gam/geely/hinh'],
    ['Okavango', 'Okavango', 2, 'u', 'm-okavango.webp', 'bi-gam/geely/hinh']] },
  peugeot: { name: 'Peugeot', rev: '2026-11-30', def: 'P5008', video: [], dia: ['m-508.webp', 'm-5008.webp'], diaP: [[[39,36],[52,35],[69,35],[55,27],[84,38]],[[36,33],[47,33],[70,32],[60,23],[87,32]]], cars: [
    ['208', 'P208', 1, 's', 'm-208.webp', 'bi-gam/peugeot/hinh', ['\\b208\\b']], ['508', 'P508', 1, 's', 'm-508.webp', 'bi-gam/peugeot/hinh', ['\\b508\\b']], ['308', 'P308', 1, 's', 'm-308.webp', 'bi-gam/peugeot/hinh', ['\\b308\\b']],
    ['107', 'P107', 1, 's', 'm-107.webp', 'bi-gam/peugeot/hinh', ['\\b107\\b']], ['207', 'P207', 1, 's', 'm-207.webp', 'bi-gam/peugeot/hinh', ['\\b207\\b']], ['307', 'P307', 1, 's', 'm-307.webp', 'bi-gam/peugeot/hinh', ['\\b307\\b']], ['407', 'P407', 1, 's', 'm-407.webp', 'bi-gam/peugeot/hinh', ['\\b407\\b']],
    ['408', 'P408', 2, 'u', 'm-408.webp', 'bi-gam/peugeot/hinh', ['\\b408\\b']], ['2008', 'P2008', 2, 'u', 'm-2008.webp', 'bi-gam/peugeot/hinh', ['\\b2008\\b']], ['3008', 'P3008', 2, 'u', 'm-3008.webp', 'bi-gam/peugeot/hinh', ['\\b3008\\b']], ['5008', 'P5008', 2, 'u', 'm-5008.webp', 'bi-gam/peugeot/hinh', ['\\b5008\\b']],
    ['Traveller', 'Traveller', 2, 'm', 'm-traveller.webp', 'bi-gam/peugeot/hinh'], ['Partner', 'Partner', 2, 'm', 'm-partner.webp', 'bi-gam/peugeot/hinh']] },
  mg: { name: 'MG', rev: '2026-11-30', def: 'ZS', video: [], dia: ['m-mg5.webp', 'm-zs.webp'], diaP: [[[42,27],[68,28],[80,28],[62,19],[90,32]],[[47,32],[68,33],[77,32],[62,23],[84,32]]], cars: [
    ['MG5', 'MG5', 1, 's', 'm-mg5.webp', 'bi-gam/mg/hinh', ['MG ?5\\b']], ['MG GT', 'GT', 1, 's', 'm-gt.webp', 'bi-gam/mg/hinh', ['MG ?GT\\b', '\\bGT\\b']], ['MG3', 'MG3', 1, 's', 'm-mg3.webp', 'bi-gam/mg/hinh', ['MG ?3\\b']],
    ['MG6', 'MG6', 1, 's', 'm-mg6.webp', 'bi-gam/mg/hinh', ['MG ?6\\b']], ['MG7', 'MG7', 1, 's', 'm-mg7.webp', 'bi-gam/mg/hinh', ['MG ?7\\b']], ['MG4 EV', 'MG4', 1, 's', 'm-mg4-ev.webp', 'bi-gam/mg/hinh', ['MG ?4\\b']], ['Cyberster', 'Cyberster', 1, 'c', 'm-cyberster.webp', 'bi-gam/mg/hinh'],
    ['ZS', 'ZS', 2, 'u', 'm-zs.webp', 'bi-gam/mg/hinh', ['\\bZS\\b']], ['HS', 'HS', 2, 'u', 'm-hs.webp', 'bi-gam/mg/hinh', ['MG ?HS\\b']], ['RX5', 'RX5', 2, 'u', 'm-rx5.webp', 'bi-gam/mg/hinh', ['RX ?5\\b']],
    ['G50', 'G50', 2, 'm', 'm-g50.webp', 'bi-gam/mg/hinh', ['G50']]] },
  volkswagen: { name: 'Volkswagen', rev: '2026-11-30', def: 'Viloran', video: [], dia: ['m-virtus.webp', 'm-tiguan.webp'], diaP: [[[45,36],[66,33],[75,34],[60,29],[84,38]],[[47,32],[68,33],[77,32],[62,23],[84,32]]], cars: [
    ['Virtus', 'Virtus', 1, 's', 'm-virtus.webp', 'bi-gam/volkswagen/hinh'], ['Polo', 'Polo', 1, 's', 'm-polo.webp', 'bi-gam/volkswagen/hinh'], ['Jetta', 'Jetta', 1, 's', 'm-jetta.webp', 'bi-gam/volkswagen/hinh'],
    ['Golf', 'Golf', 1, 's', 'm-golf.webp', 'bi-gam/volkswagen/hinh'], ['Passat', 'Passat', 1, 's', 'm-passat.webp', 'bi-gam/volkswagen/hinh'], ['Arteon', 'Arteon', 1, 's', 'm-arteon.webp', 'bi-gam/volkswagen/hinh'],
    ['Beetle', 'Beetle', 1, 's', 'm-beetle.webp', 'bi-gam/volkswagen/hinh'], ['Scirocco', 'Scirocco', 1, 's', 'm-scirocco.webp', 'bi-gam/volkswagen/hinh'],
    ['T-Cross', 'TCross', 2, 'u', 'm-t-cross.webp', 'bi-gam/volkswagen/hinh', ['T-?Cross']], ['Tiguan', 'Tiguan', 2, 'u', 'm-tiguan.webp', 'bi-gam/volkswagen/hinh'],
    ['Teramont', 'Teramont', 2, 'u', 'm-teramont.webp', 'bi-gam/volkswagen/hinh', ['Teramont(?! ?X)']], ['Teramont X', 'TeramontX', 2, 'u', 'm-teramont-x.webp', 'bi-gam/volkswagen/hinh', ['Teramont ?X']], ['Touareg', 'Touareg', 2, 'u', 'm-touareg.webp', 'bi-gam/volkswagen/hinh'],
    ['Viloran', 'Viloran', 2, 'm', 'm-viloran.webp', 'bi-gam/volkswagen/hinh'], ['Sharan', 'Sharan', 2, 'm', 'm-sharan.webp', 'bi-gam/volkswagen/hinh']] },
  porsche: { name: 'Porsche', rev: '2026-11-30', def: 'Panamera', video: [], dia: ['m-panamera.webp', 'm-cayenne.webp'], diaP: [[[45,36],[60,38],[73,37],[60,30],[80,40]],[[47,32],[68,33],[77,32],[60,26],[84,32]]], cars: [
    ['Panamera', 'Panamera', 1, 's', 'm-panamera.webp', 'bi-gam/porsche/hinh'], ['Taycan', 'Taycan', 1, 's', 'm-taycan.webp', 'bi-gam/porsche/hinh'], ['911', 'P911', 1, 'c', 'm-911.webp', 'bi-gam/porsche/hinh', ['\\b911\\b']],
    ['718 Boxster', 'Boxster', 1, 'c', 'm-718-boxster.webp', 'bi-gam/porsche/hinh', ['Boxster']], ['718 Cayman', 'Cayman', 1, 'c', 'm-718-cayman.webp', 'bi-gam/porsche/hinh', ['Cayman']],
    ['Macan', 'Macan', 2, 'u', 'm-macan.webp', 'bi-gam/porsche/hinh'], ['Cayenne', 'Cayenne', 2, 'u', 'm-cayenne.webp', 'bi-gam/porsche/hinh']] },
  suzuki: { name: 'Suzuki', rev: '2026-11-30', def: 'Swift', video: [], dia: ['m-ciaz.webp', 'm-xl7.webp'], diaP: [[[40,28],[60,32],[72,31],[58,19],[82,34]],[[41,27],[63,30],[77,29],[62,19],[87,29]]], cars: [
    ['Swift', 'Swift', 1, 's', 'm-swift.webp'], ['Ciaz', 'Ciaz', 1, 's', 'm-ciaz.webp', 'bi-gam/suzuki/hinh'], ['Celerio', 'Celerio', 1, 's', 'm-celerio.webp', 'bi-gam/suzuki/hinh'],
    ['Fronx', 'Fronx', 2, 'u', 'm-fronx.webp'], ['Vitara', 'Vitara', 2, 'u', 'm-vitara.webp', 'bi-gam/suzuki/hinh'], ['Jimny', 'Jimny', 2, 'u', 'm-jimny.webp', 'bi-gam/suzuki/hinh'],
    ['XL7', 'XL7', 2, 'm', 'm-xl7.webp', 'bi-gam/suzuki/hinh'], ['Ertiga', 'Ertiga', 2, 'm', 'm-ertiga.webp', 'bi-gam/suzuki/hinh']] },
  // 30/11: 7 hãng mới — Mercedes/Volvo ảnh designer bi-gam, 5 hãng ảnh NAS 261110 (_src-media/film-models)
  mercedes: { rev2: '2026-12-02', name: 'Mercedes-Benz', urlRx: 'mercedes|maybach', rev: '2026-11-30', def: 'EClass', video: [], dia: ['m-c-class.webp', 'm-glc.webp'], diaP: [[[40,26],[72,28],[84,30],[55,17],[90,34]],[[40,28],[72,27],[85,27],[60,18],[92,32]]], cars: [
    ['A-Class', 'AClass', 1, 's', 'm-a-class.webp', 'bi-gam/mercedes/hinh', ['A-?Class']], ['C-Class', 'CClass', 1, 's', 'm-c-class.webp', 'bi-gam/mercedes/hinh', ['C-?Class', '\\bC ?\\d{3}\\b']], ['CLA', 'CLA', 1, 's', 'm-cla.webp', 'bi-gam/mercedes/hinh', ['\\bCLA\\b']],
    ['E-Class', 'EClass', 1, 's', 'm-e-class.webp', 'bi-gam/mercedes/hinh', ['E-?Class', '\\bE ?\\d{3}\\b']], ['CLS', 'CLS', 1, 's', 'm-cls.webp', 'bi-gam/mercedes/hinh', ['\\bCLS\\b']], ['S-Class', 'SClass', 1, 's', 'm-s-class.webp', 'bi-gam/mercedes/hinh', ['S-?Class', '\\bS ?\\d{3}\\b']],
    ['Maybach S-Class', 'Maybach', 1, 's', 'm-maybach.webp', 'bi-gam/mercedes/hinh', ['Maybach S(?![0-9])(?! GLS)', 'Maybach S-?Class']], ['EQE', 'EQE', 1, 's', 'm-eqe.webp', 'bi-gam/mercedes/hinh', ['EQE(?! SUV)']], ['EQS', 'EQS', 1, 's', 'm-eqs.webp', 'bi-gam/mercedes/hinh', ['EQS(?! SUV)']],
    ['AMG GT', 'AMGGT', 1, 'c', 'm-amg-gt.webp', 'bi-gam/mercedes/hinh', ['AMG GT']], ['SL', 'SL', 1, 'c', 'm-sl.webp', 'bi-gam/mercedes/hinh', ['\\bSL\\b']],
    ['GLA', 'GLA', 2, 'u', 'm-gla.webp', 'bi-gam/mercedes/hinh', ['\\bGLA\\b']], ['GLB', 'GLB', 2, 'u', 'm-glb.webp', 'bi-gam/mercedes/hinh', ['\\bGLB\\b']], ['GLC', 'GLC', 2, 'u', 'm-glc.webp', 'bi-gam/mercedes/hinh', ['\\bGLC\\b(?! Coup)']], ['GLC Coupé', 'GLCC', 2, 'u', 'm-glc-coupe.webp', 'bi-gam/mercedes/hinh', ['GLC Coup']],
    ['GLE', 'GLE', 2, 'u', 'm-gle.webp', 'bi-gam/mercedes/hinh', ['\\bGLE\\b(?! Coup)']], ['GLE Coupé', 'GLEC', 2, 'u', 'm-gle-coupe.webp', 'bi-gam/mercedes/hinh', ['GLE Coup']], ['Maybach GLS', 'MGLS', 2, 'u', 'm-maybach-gls.webp', 'bi-gam/mercedes/hinh', ['Maybach GLS']], ['GLS', 'GLS', 2, 'u', 'm-gls.webp', 'bi-gam/mercedes/hinh', ['\\bGLS\\b']],
    ['G-Class', 'GClass', 2, 'u', 'm-g-class.webp', 'bi-gam/mercedes/hinh', ['G-?Class', '\\bG ?63\\b']], ['EQB', 'EQB', 2, 'u', 'm-eqb.webp', 'bi-gam/mercedes/hinh'], ['EQE SUV', 'EQESUV', 2, 'u', 'm-eqe-suv.webp', 'bi-gam/mercedes/hinh', ['EQE SUV']], ['EQS SUV', 'EQSSUV', 2, 'u', 'm-eqs-suv.webp', 'bi-gam/mercedes/hinh', ['EQS SUV']],
    ['V-Class', 'VClass', 2, 'm', 'm-v-class.webp', 'bi-gam/mercedes/hinh', ['V-?Class']]] },
  lexus: { name: 'Lexus', rev: '2026-11-30', def: 'RX', video: [], dia: ['m-es.webp', 'm-rx.webp'], diaP: [[[42,30],[69,32],[81,35],[56,22],[89,38]],[[35,30],[65,30],[78,28],[50,22],[90,34]]], cars: [
    ['IS', 'IS', 1, 's', 'm-is.webp', '../_src-media/film-models/lexus', ['\\bIS ?\\d*h?\\b']], ['ES', 'ES', 1, 's', 'm-es.webp', '../_src-media/film-models/lexus', ['\\bES ?\\d*h?\\b']], ['LS', 'LS', 1, 's', 'm-ls.webp', '../_src-media/film-models/lexus', ['\\bLS ?\\d*h?\\b']],
    ['UX', 'UX', 2, 'u', 'm-ux.webp', '../_src-media/film-models/lexus', ['\\bUX']], ['NX', 'NX', 2, 'u', 'm-nx.webp', '../_src-media/film-models/lexus', ['\\bNX']], ['RX', 'RX', 2, 'u', 'm-rx.webp', '../_src-media/film-models/lexus', ['\\bRX']],
    ['GX', 'GX', 2, 'u', 'm-gx.webp', '../_src-media/film-models/lexus', ['\\bGX']], ['LX', 'LX', 2, 'u', 'm-lx.webp', '../_src-media/film-models/lexus', ['\\bLX']], ['LM', 'LM', 2, 'm', 'm-lm.webp', '../_src-media/film-models/lexus', ['\\bLM']]] },
  volvo: { name: 'Volvo', rev: '2026-11-30', def: 'XC60', video: [], dia: ['m-s60.webp', 'm-xc60.webp'], diaP: [[[40,32],[69,28],[82,32],[56,24],[90,35]],[[35,32],[75,33],[85,33],[50,22],[93,36]]], cars: [
    ['S60', 'S60', 1, 's', 'm-s60.webp', 'bi-gam/volvo/hinh', ['\\bS ?60']], ['S90', 'S90', 1, 's', 'm-s90.webp', 'bi-gam/volvo/hinh', ['\\bS ?90']], ['V60 Cross Country', 'V60', 1, 's', 'm-v60-cc.webp', 'bi-gam/volvo/hinh', ['\\bV ?60']], ['V90 Cross Country', 'V90', 1, 's', 'm-v90-cc.webp', 'bi-gam/volvo/hinh', ['\\bV ?90']],
    ['EX30', 'EX30', 2, 'u', 'm-ex30.webp', 'bi-gam/volvo/hinh'], ['XC40', 'XC40', 2, 'u', 'm-xc40.webp', 'bi-gam/volvo/hinh', ['XC ?40']], ['EX40', 'EX40', 2, 'u', 'm-ex40.webp', 'bi-gam/volvo/hinh'], ['EC40', 'EC40', 2, 'u', 'm-ec40.webp', 'bi-gam/volvo/hinh'],
    ['XC60', 'XC60', 2, 'u', 'm-xc60.webp', 'bi-gam/volvo/hinh', ['XC ?60']], ['XC90', 'XC90', 2, 'u', 'm-xc90.webp', 'bi-gam/volvo/hinh', ['XC ?90']]] },
  subaru: { rev2: '2026-12-03', name: 'Subaru', rev: '2026-11-30', def: 'Forester', video: [], dia: ['m-wrx.webp', 'm-forester.webp'], diaP: [[[46,37],[69,35],[80,37],[58,30],[88,40]],[[44,33],[65,33],[77,33],[54,25],[89,36]]], cars: [
    ['WRX', 'WRX', 1, 's', 'm-wrx.webp', '../_src-media/film-models/subaru'], ['BRZ', 'BRZ', 1, 'c', 'm-brz.webp', '../_src-media/film-models/subaru'],
    ['XV', 'XV', 2, 'u', 'm-xv.webp', '../_src-media/film-models/subaru', ['\\bXV\\b']], ['Crosstrek', 'Crosstrek', 2, 'u', 'm-crosstrek.webp', '../_src-media/film-models/subaru'], ['Forester', 'Forester', 2, 'u', 'm-forester.webp', '../_src-media/film-models/subaru'],
    ['Outback', 'Outback', 2, 'u', 'm-outback.webp', '../_src-media/film-models/subaru'], ['Evoltis', 'Evoltis', 2, 'u', 'm-evoltis.webp', '../_src-media/film-models/subaru']] },
  jaecoo: { name: 'Jaecoo', rev: '2026-11-30', def: 'J5', video: [], dia: ['m-j5.webp', 'm-j7.webp'], diaP: [[[44,28],[69,30],[83,30],[60,19],[92,33]],[[44,28],[67,28],[80,28],[58,20],[90,32]]], cars: [
    ['J5', 'J5', 2, 'u', 'm-j5.webp', '../_src-media/film-models/jaecoo', ['\\bJ5\\b(?! EV)']], ['J5 EV', 'J5EV', 2, 'u', 'm-j5-ev.webp', '../_src-media/film-models/jaecoo', ['J5 EV']],
    ['J7', 'J7', 2, 'u', 'm-j7.webp', '../_src-media/film-models/jaecoo', ['\\bJ7\\b(?! PHEV)']], ['J7 PHEV', 'J7PHEV', 2, 'u', 'm-j7-phev.webp', '../_src-media/film-models/jaecoo', ['J7 PHEV']]] },
  jeep: { name: 'Jeep', rev: '2026-11-30', def: 'Wrangler', video: [], dia: ['m-compass.webp', 'm-grand-cherokee.webp'], diaP: [[[37,23],[71,25],[83,25],[56,15],[92,28]],[[44,25],[73,25],[85,25],[58,17],[95,28]]], cars: [
    ['Compass', 'Compass', 2, 'u', 'm-compass.webp', '../_src-media/film-models/jeep'], ['Cherokee', 'Cherokee', 2, 'u', 'm-cherokee.webp', '../_src-media/film-models/jeep', ['(?<!Grand )Cherokee']], ['Grand Cherokee', 'GrandCherokee', 2, 'u', 'm-grand-cherokee.webp', '../_src-media/film-models/jeep'],
    ['Wrangler', 'Wrangler', 2, 'u', 'm-wrangler.webp', '../_src-media/film-models/jeep', ['Wrangler', 'Rubicon']], ['Gladiator', 'Gladiator', 2, 'p', 'm-gladiator.webp', '../_src-media/film-models/jeep']] },
  'lynk-co': { name: 'Lynk & Co', rev: '2026-11-30', def: 'L06', video: [], dia: ['m-03.webp', 'm-06.webp'], diaP: [[[50,35],[75,35],[84,37],[62,28],[90,40]],[[42,33],[69,32],[80,32],[54,24],[88,36]]], cars: [
    ['03', 'L03', 1, 's', 'm-03.webp', '../_src-media/film-models/lynk-co', ['Co 03']],
    ['01', 'L01', 2, 'u', 'm-01.webp', '../_src-media/film-models/lynk-co', ['Co 01']], ['05', 'L05', 2, 'u', 'm-05.webp', '../_src-media/film-models/lynk-co', ['Co 05']], ['06', 'L06', 2, 'u', 'm-06.webp', '../_src-media/film-models/lynk-co', ['Co 06']],
    ['08', 'L08', 2, 'u', 'm-08.webp', '../_src-media/film-models/lynk-co', ['Co 08']], ['09', 'L09', 2, 'u', 'm-09.webp', '../_src-media/film-models/lynk-co', ['Co 09']]] },
  // 01/12: 8 hãng mới, ảnh designer bi-gam/<hãng>/hinh; hãng chưa đủ ca → mục ca bù ca hãng khác
  audi: { name: 'Audi', rev: '2026-12-01', def: 'Q5', video: [], dia: ['m-a4.webp', 'm-q5.webp'], diaP: [[[45,35],[62,35],[75,35],[58,29],[90,37]],[[42,33],[67,33],[81,33],[58,25],[91,33]]], cars: [
    ['A1', 'A1', 1, 's', 'm-a1.webp', 'bi-gam/audi/hinh', ['\\bA1\\b']], ['A3', 'A3', 1, 's', 'm-a3.webp', 'bi-gam/audi/hinh', ['\\bA3\\b']], ['A4', 'A4', 1, 's', 'm-a4.webp', 'bi-gam/audi/hinh', ['\\bA4\\b']], ['A5 Sportback', 'A5', 1, 's', 'm-a5-sportback.webp', 'bi-gam/audi/hinh', ['\\bA5\\b']],
    ['A6', 'A6', 1, 's', 'm-a6.webp', 'bi-gam/audi/hinh', ['\\bA6\\b']], ['A7 Sportback', 'A7', 1, 's', 'm-a7-sportback.webp', 'bi-gam/audi/hinh', ['\\bA7\\b']], ['A8', 'A8', 1, 's', 'm-a8.webp', 'bi-gam/audi/hinh', ['\\bA8\\b']], ['e-tron GT', 'eTronGT', 1, 's', 'm-e-tron-gt.webp', 'bi-gam/audi/hinh', ['e-?tron GT']],
    ['TT', 'TT', 1, 'c', 'm-tt.webp', 'bi-gam/audi/hinh', ['\\bTT\\b']], ['R8', 'R8', 1, 'c', 'm-r8.webp', 'bi-gam/audi/hinh', ['\\bR8\\b']],
    ['Q2', 'Q2', 2, 'u', 'm-q2.webp', 'bi-gam/audi/hinh', ['\\bQ2\\b']], ['Q3', 'Q3', 2, 'u', 'm-q3.webp', 'bi-gam/audi/hinh', ['\\bQ3\\b']], ['Q5', 'Q5', 2, 'u', 'm-q5.webp', 'bi-gam/audi/hinh', ['\\bQ5\\b']], ['Q7', 'Q7', 2, 'u', 'm-q7.webp', 'bi-gam/audi/hinh', ['\\bQ7\\b']],
    ['Q8', 'Q8', 2, 'u', 'm-q8.webp', 'bi-gam/audi/hinh', ['\\bQ8\\b(?! e-?tron)']], ['e-tron', 'eTron', 2, 'u', 'm-e-tron.webp', 'bi-gam/audi/hinh', ['(?<!Q8 )e-?tron(?! GT)']], ['Q8 e-tron', 'Q8eTron', 2, 'u', 'm-q8-e-tron.webp', 'bi-gam/audi/hinh', ['Q8 e-?tron']]] },
  byd: { rev2: '2026-12-02', name: 'BYD', rev: '2026-12-01', def: 'Sealion5', video: [], dia: ['m-seal.webp', 'm-sealion-6.webp'], diaP: [[[48,28],[70,28],[82,30],[62,22],[92,33]],[[46,30],[73,28],[85,28],[62,22],[94,33]]], cars: [
    ['Dolphin', 'Dolphin', 1, 's', 'm-dolphin.webp', 'bi-gam/byd/hinh'], ['Seal', 'Seal', 1, 's', 'm-seal.webp', 'bi-gam/byd/hinh', ['\\bSeal\\b(?! ?5)']], ['Seal 5', 'Seal5', 1, 's', 'm-seal-5.webp', 'bi-gam/byd/hinh', ['\\bSeal ?5']], ['Han', 'Han', 1, 's', 'm-han.webp', 'bi-gam/byd/hinh', ['\\bHan\\b']],
    ['Atto 2', 'Atto2', 2, 'u', 'm-atto-2.webp', 'bi-gam/byd/hinh', ['Atto ?2']], ['Atto 3', 'Atto3', 2, 'u', 'm-atto-3.webp', 'bi-gam/byd/hinh', ['Atto ?3']],
    ['Sealion 5', 'Sealion5', 2, 'u', 'm-sealion-5.webp', 'bi-gam/byd/hinh', ['Sealion ?5']], ['Sealion 6', 'Sealion6', 2, 'u', 'm-sealion-6.webp', 'bi-gam/byd/hinh', ['Sealion ?6']], ['Sealion 7', 'Sealion7', 2, 'u', 'm-sealion-7.webp', 'bi-gam/byd/hinh', ['Sealion ?7']],
    ['M6', 'M6', 2, 'm', 'm-m6.webp', 'bi-gam/byd/hinh', ['\\bM6\\b']]] },
  isuzu: { rev2: '2026-12-02', name: 'Isuzu', meta: ['D-Max', 'mu-X'], rev: '2026-12-01', def: 'MUX', video: [], dia: ['m-mu-x.webp', 'm-mu-x.webp'], diaP: [[[44,33],[67,32],[83,30],[60,22],[94,33]],[[44,33],[67,32],[83,30],[60,22],[94,33]]], cars: [
    ['mu-X', 'MUX', 2, 'u', 'm-mu-x.webp', 'bi-gam/isuzu/hinh', ['mu-?X']], ['mu-7', 'MU7', 2, 'u', 'm-mu-7.webp', 'bi-gam/isuzu/hinh', ['mu-?7']], ['Trooper', 'Trooper', 2, 'u', 'm-trooper.webp', 'bi-gam/isuzu/hinh'],
    ['Hi-Lander', 'HiLander', 2, 'm', 'm-hi-lander.webp', 'bi-gam/isuzu/hinh', ['Hi-?Lander']], ['D-Max', 'DMax', 2, 'p', 'm-d-max.webp', 'bi-gam/isuzu/hinh', ['D-?Max']]] },
  'land-rover': { rev2: '2026-12-02', name: 'Land Rover', meta: ['Range Rover', 'Defender', 'Discovery'], rev: '2026-12-01', urlRx: 'land-rover|range-rover', def: 'RangeRover', video: [], dia: ['m-range-rover.webp', 'm-range-rover.webp'], diaP: [[[48,33],[63,35],[79,35],[67,23],[96,33]],[[48,33],[63,35],[79,35],[67,23],[96,33]]], cars: [
    ['Range Rover', 'RangeRover', 2, 'u', 'm-range-rover.webp', 'bi-gam/land-rover/hinh', ['Range Rover(?! (Sport|Velar|Evoque))']], ['Range Rover Sport', 'RRSport', 2, 'u', 'm-range-rover-sport.webp', 'bi-gam/land-rover/hinh', ['Range Rover Sport']],
    ['Range Rover Velar', 'Velar', 2, 'u', 'm-range-rover-velar.webp', 'bi-gam/land-rover/hinh', ['Velar']], ['Range Rover Evoque', 'Evoque', 2, 'u', 'm-range-rover-evoque.webp', 'bi-gam/land-rover/hinh', ['Evoque']],
    ['Defender', 'Defender', 2, 'u', 'm-defender.webp', 'bi-gam/land-rover/hinh'], ['Discovery', 'Discovery', 2, 'u', 'm-discovery.webp', 'bi-gam/land-rover/hinh', ['Discovery(?! Sport)']], ['Discovery Sport', 'DiscoverySport', 2, 'u', 'm-discovery-sport.webp', 'bi-gam/land-rover/hinh', ['Discovery Sport']],
    ['Freelander', 'Freelander', 2, 'u', 'm-freelander.webp', 'bi-gam/land-rover/hinh']] },
  nissan: { rev2: '2026-12-02', name: 'Nissan', rev: '2026-12-01', def: 'Almera', video: [], dia: ['m-almera.webp', 'm-x-trail.webp'], diaP: [[[35,38],[48,38],[65,38],[56,30],[83,42]],[[31,40],[46,38],[67,38],[58,30],[85,42]]], cars: [
    ['Almera', 'Almera', 1, 's', 'm-almera.webp', 'bi-gam/nissan/hinh'], ['Sunny', 'Sunny', 1, 's', 'm-sunny.webp', 'bi-gam/nissan/hinh'], ['Sylphy', 'Sylphy', 1, 's', 'm-sylphy.webp', 'bi-gam/nissan/hinh'], ['Teana', 'Teana', 1, 's', 'm-teana.webp', 'bi-gam/nissan/hinh'], ['Tiida', 'Tiida', 1, 's', 'm-tiida.webp', 'bi-gam/nissan/hinh'],
    ['Kicks', 'Kicks', 2, 'u', 'm-kicks.webp', 'bi-gam/nissan/hinh'], ['Juke', 'Juke', 2, 'u', 'm-juke.webp', 'bi-gam/nissan/hinh'], ['Qashqai', 'Qashqai', 2, 'u', 'm-qashqai.webp', 'bi-gam/nissan/hinh'], ['X-Trail', 'XTrail', 2, 'u', 'm-x-trail.webp', 'bi-gam/nissan/hinh', ['X-?Trail']],
    ['Terra', 'Terra', 2, 'u', 'm-terra.webp', 'bi-gam/nissan/hinh'], ['Murano', 'Murano', 2, 'u', 'm-murano.webp', 'bi-gam/nissan/hinh'], ['Pathfinder', 'Pathfinder', 2, 'u', 'm-pathfinder.webp', 'bi-gam/nissan/hinh'], ['Patrol', 'Patrol', 2, 'u', 'm-patrol.webp', 'bi-gam/nissan/hinh'],
    ['Livina', 'Livina', 2, 'm', 'm-livina.webp', 'bi-gam/nissan/hinh', ['(?<!Grand )Livina']], ['Grand Livina', 'GrandLivina', 2, 'm', 'm-grand-livina.webp', 'bi-gam/nissan/hinh'], ['Urvan', 'Urvan', 2, 'm', 'm-urvan.webp', 'bi-gam/nissan/hinh'],
    ['Navara', 'Navara', 2, 'p', 'm-navara.webp', 'bi-gam/nissan/hinh']] },
  chevrolet: { rev2: '2026-12-02', name: 'Chevrolet', rev: '2026-12-01', def: 'Trailblazer', video: [], dia: ['m-cruze.webp', 'm-trailblazer.webp'], diaP: [[[44,30],[67,30],[77,32],[60,23],[85,33]],[[42,30],[65,30],[75,30],[58,23],[83,32]]], cars: [
    ['Spark', 'Spark', 1, 's', 'm-spark.webp', 'bi-gam/chevrolet/hinh'], ['Matiz', 'Matiz', 1, 's', 'm-matiz.webp', 'bi-gam/chevrolet/hinh'], ['Aveo', 'Aveo', 1, 's', 'm-aveo.webp', 'bi-gam/chevrolet/hinh'], ['Cruze', 'Cruze', 1, 's', 'm-cruze.webp', 'bi-gam/chevrolet/hinh'], ['Lacetti', 'Lacetti', 1, 's', 'm-lacetti.webp', 'bi-gam/chevrolet/hinh'],
    ['Trax', 'Trax', 2, 'u', 'm-trax.webp', 'bi-gam/chevrolet/hinh'], ['Captiva', 'Captiva', 2, 'u', 'm-captiva.webp', 'bi-gam/chevrolet/hinh'], ['Trailblazer', 'Trailblazer', 2, 'u', 'm-trailblazer.webp', 'bi-gam/chevrolet/hinh'],
    ['Vivant', 'Vivant', 2, 'm', 'm-vivant.webp', 'bi-gam/chevrolet/hinh'], ['Orlando', 'Orlando', 2, 'm', 'm-orlando.webp', 'bi-gam/chevrolet/hinh'], ['Colorado', 'Colorado', 2, 'p', 'm-colorado.webp', 'bi-gam/chevrolet/hinh']] },
  skoda: { name: 'Skoda', rev: '2026-12-01', def: 'Kodiaq', video: [], dia: ['m-octavia.webp', 'm-kodiaq.webp'], diaP: [[[44,33],[67,32],[79,33],[60,25],[88,37]],[[44,33],[69,32],[81,33],[58,25],[91,37]]], cars: [
    ['Slavia', 'Slavia', 1, 's', 'm-slavia.webp', 'bi-gam/skoda/hinh'], ['Octavia', 'Octavia', 1, 's', 'm-octavia.webp', 'bi-gam/skoda/hinh'],
    ['Kushaq', 'Kushaq', 2, 'u', 'm-kushaq.webp', 'bi-gam/skoda/hinh'], ['Karoq', 'Karoq', 2, 'u', 'm-karoq.webp', 'bi-gam/skoda/hinh'], ['Kodiaq', 'Kodiaq', 2, 'u', 'm-kodiaq.webp', 'bi-gam/skoda/hinh']] },
  omoda: { name: 'Omoda', rev: '2026-12-01', def: 'C5', video: [], dia: ['m-s5.webp', 'm-c5.webp'], diaP: [[[46,35],[67,33],[79,35],[62,27],[88,38]],[[46,35],[69,33],[81,35],[62,27],[90,38]]], cars: [
    ['S5', 'S5', 1, 's', 'm-s5.webp', 'bi-gam/omoda/hinh', ['\\bS5\\b']],
    ['C5', 'C5', 2, 'u', 'm-c5.webp', 'bi-gam/omoda/hinh', ['\\bC5\\b']], ['E5', 'E5', 2, 'u', 'm-e5.webp', 'bi-gam/omoda/hinh', ['\\bE5\\b']], ['C7', 'C7', 2, 'u', 'm-c7.webp', 'bi-gam/omoda/hinh', ['\\bC7\\b']]] },
  haval: { name: 'Haval', rev: '2026-12-02', fill: true, diaDir: '_src-media/film-placeholder', def: 'Jolion', video: [], dia: ['m-dia-sedan.webp', 'm-dia-suv.webp'], diaP: [[[33,42],[49,41],[64,41],[54,32],[78,43]],[[30,37],[47,37],[67,37],[56,25],[85,37]]], cars: [
    ['H6 / H6 HEV', 'H6', 2, 'u', 'm-haval-h6.webp', '../_src-media/film-placeholder', ['\\bH6\\b']], ['Jolion', 'Jolion', 2, 'u', 'm-haval-jolion.webp', '../_src-media/film-placeholder'], ['M6', 'M6', 2, 'u', 'm-haval-m6.webp', '../_src-media/film-placeholder', ['\\bM6\\b']]] },
  chery: { name: 'Chery', rev: '2026-12-02', fill: true, diaDir: '_src-media/film-placeholder', def: 'Tiggo7', video: [], dia: ['m-dia-sedan.webp', 'm-dia-suv.webp'], diaP: [[[33,42],[49,41],[64,41],[54,32],[78,43]],[[30,37],[47,37],[67,37],[56,25],[85,37]]], cars: [
    ['Tiggo 2 Pro', 'Tiggo2', 2, 'u', 'm-chery-tiggo2.webp', '../_src-media/film-placeholder', ['Tiggo ?2']], ['Tiggo 4 Pro', 'Tiggo4', 2, 'u', 'm-chery-tiggo4.webp', '../_src-media/film-placeholder', ['Tiggo ?4']], ['Tiggo 7 Pro', 'Tiggo7', 2, 'u', 'm-chery-tiggo7.webp', '../_src-media/film-placeholder', ['Tiggo ?7']], ['Tiggo 8 Pro', 'Tiggo8', 2, 'u', 'm-chery-tiggo8.webp', '../_src-media/film-placeholder', ['Tiggo ?8']]] },
  wuling: { name: 'Wuling', rev: '2026-12-02', fill: true, diaDir: '_src-media/film-placeholder', def: 'MiniEV', video: [], dia: ['m-dia-sedan.webp', 'm-dia-suv.webp'], diaP: [[[33,42],[49,41],[64,41],[54,32],[78,43]],[[30,37],[47,37],[67,37],[56,25],[85,37]]], cars: [
    ['Hongguang MiniEV', 'MiniEV', 0, 's', 'm-wuling-miniev.webp', '../_src-media/film-placeholder', ['Mini ?EV']], ['Bingo', 'Bingo', 1, 's', 'm-wuling-bingo.webp', '../_src-media/film-placeholder'], ['Grango', 'Grango', 2, 'm', 'm-wuling-grango.webp', '../_src-media/film-placeholder']] },
  hongqi: { name: 'Hongqi', rev: '2026-12-02', fill: true, diaDir: '_src-media/film-placeholder', def: 'H5', video: [], dia: ['m-dia-sedan.webp', 'm-dia-suv.webp'], diaP: [[[33,42],[49,41],[64,41],[54,32],[78,43]],[[30,37],[47,37],[67,37],[56,25],[85,37]]], cars: [
    ['H5', 'H5', 1, 's', 'm-hongqi-h5.webp', '../_src-media/film-placeholder', ['\\bH5\\b']], ['H6', 'H6', 1, 's', 'm-hongqi-h6.webp', '../_src-media/film-placeholder', ['\\bH6\\b']], ['H9', 'H9', 1, 's', 'm-hongqi-h9.webp', '../_src-media/film-placeholder', ['\\bH9\\b']], ['HS5', 'HS5', 2, 'u', 'm-hongqi-hs5.webp', '../_src-media/film-placeholder', ['\\bHS5\\b']], ['E-HS9', 'EHS9', 2, 'u', 'm-hongqi-ehs9.webp', '../_src-media/film-placeholder', ['E-?HS9']], ['HQ9', 'HQ9', 2, 'm', 'm-hongqi-hq9.webp', '../_src-media/film-placeholder', ['\\bHQ9\\b']]] },
  zeekr: { rev2: '2026-12-03', name: 'Zeekr', rev: '2026-12-02', fill: true, diaDir: '_src-media/film-placeholder', def: '7X', video: [], dia: ['m-dia-sedan.webp', 'm-dia-suv.webp'], diaP: [[[33,42],[49,41],[64,41],[54,32],[78,43]],[[30,37],[47,37],[67,37],[56,25],[85,37]]], cars: [
    ['X', 'X', 2, 'u', 'm-zeekr-x.webp', '../_src-media/film-placeholder', ['Zeekr X\\b']], ['7X', '7X', 2, 'u', 'm-zeekr-7x.webp', '../_src-media/film-placeholder', ['\\b7X\\b']], ['9X', '9X', 2, 'u', 'm-zeekr-9x.webp', '../_src-media/film-placeholder', ['\\b9X\\b']], ['009', '009', 2, 'm', 'm-zeekr-009.webp', '../_src-media/film-placeholder', ['\\b009\\b']]] },
  gac: { name: 'GAC', rev: '2026-12-02', fill: true, diaDir: '_src-media/film-placeholder', def: 'GS8', video: [], dia: ['m-dia-sedan.webp', 'm-dia-suv.webp'], diaP: [[[33,42],[49,41],[64,41],[54,32],[78,43]],[[30,37],[47,37],[67,37],[56,25],[85,37]]], cars: [
    ['GS8', 'GS8', 2, 'u', 'm-gac-gs8.webp', '../_src-media/film-placeholder', ['\\bGS8\\b']], ['M8', 'M8', 2, 'm', 'm-gac-m8.webp', '../_src-media/film-placeholder', ['\\bM8\\b']]] },
  baic: { name: 'BAIC', rev: '2026-12-02', fill: true, diaDir: '_src-media/film-placeholder', def: 'X55', video: [], dia: ['m-dia-sedan.webp', 'm-dia-suv.webp'], diaP: [[[33,42],[49,41],[64,41],[54,32],[78,43]],[[30,37],[47,37],[67,37],[56,25],[85,37]]], cars: [
    ['U5 Plus', 'U5', 1, 's', 'm-baic-u5.webp', '../_src-media/film-placeholder', ['\\bU5\\b']], ['Beijing X55', 'X55', 2, 'u', 'm-baic-x55.webp', '../_src-media/film-placeholder', ['\\bX55\\b']], ['Beijing X7', 'X7', 2, 'u', 'm-baic-x7.webp', '../_src-media/film-placeholder', ['\\bX7\\b']], ['BJ40 Plus', 'BJ40', 2, 'u', 'm-baic-bj40.webp', '../_src-media/film-placeholder', ['BJ ?40']]] },
  acura: { name: 'Acura', rev: '2026-12-02', fill: true, diaDir: '_src-media/film-placeholder', def: 'MDX', video: [], dia: ['m-dia-sedan.webp', 'm-dia-suv.webp'], diaP: [[[33,42],[49,41],[64,41],[54,32],[78,43]],[[30,37],[47,37],[67,37],[56,25],[85,37]]], cars: [
    ['TLX', 'TLX', 1, 's', 'm-acura-tlx.webp', '../_src-media/film-placeholder', ['\\bTLX\\b']], ['RDX', 'RDX', 2, 'u', 'm-acura-rdx.webp', '../_src-media/film-placeholder', ['\\bRDX\\b']], ['MDX', 'MDX', 2, 'u', 'm-acura-mdx.webp', '../_src-media/film-placeholder', ['\\bMDX\\b']], ['ZDX', 'ZDX', 2, 'u', 'm-acura-zdx.webp', '../_src-media/film-placeholder', ['\\bZDX\\b']]] },
  daewoo: { name: 'Daewoo', rev: '2026-12-03', fill: true, diaDir: '_src-media/film-placeholder', def: 'Lacetti', video: [], dia: ['m-dia-sedan.webp', 'm-dia-suv.webp'], diaP: [[[33,42],[49,41],[64,41],[54,32],[78,43]],[[30,37],[47,37],[67,37],[56,25],[85,37]]], cars: [
    ['Matiz', 'Matiz', 1, 's', 'm-daewoo-matiz.webp', '../_src-media/film-placeholder', ['Matiz']], ['Lanos', 'Lanos', 1, 's', 'm-daewoo-lanos.webp', '../_src-media/film-placeholder', ['Lanos']], ['Gentra', 'Gentra', 1, 's', 'm-daewoo-gentra.webp', '../_src-media/film-placeholder', ['Gentra']], ['Lacetti', 'Lacetti', 1, 's', 'm-daewoo-lacetti.webp', '../_src-media/film-placeholder', ['Lacetti']]] },
  mini: { name: 'MINI', rev: '2026-12-03', fill: true, diaDir: '_src-media/film-placeholder', def: 'Cooper', video: [], dia: ['m-dia-sedan.webp', 'm-dia-suv.webp'], diaP: [[[33,42],[49,41],[64,41],[54,32],[78,43]],[[30,37],[47,37],[67,37],[56,25],[85,37]]], cars: [
    ['Cooper 3 cửa / 5 cửa', 'Cooper', 1, 's', 'm-mini-cooper.webp', '../_src-media/film-placeholder', ['Cooper']], ['Clubman', 'Clubman', 1, 's', 'm-mini-clubman.webp', '../_src-media/film-placeholder', ['Clubman']], ['Countryman', 'Countryman', 2, 'u', 'm-mini-countryman.webp', '../_src-media/film-placeholder', ['Countryman']]] },
  ssangyong: { name: 'SsangYong', rev: '2026-12-03', fill: true, diaDir: '_src-media/film-placeholder', def: 'Tivoli', video: [], dia: ['m-dia-sedan.webp', 'm-dia-suv.webp'], diaP: [[[33,42],[49,41],[64,41],[54,32],[78,43]],[[30,37],[47,37],[67,37],[56,25],[85,37]]], cars: [
    ['Tivoli', 'Tivoli', 2, 'u', 'm-ssangyong-tivoli.webp', '../_src-media/film-placeholder', ['Tivoli']], ['Korando', 'Korando', 2, 'u', 'm-ssangyong-korando.webp', '../_src-media/film-placeholder', ['Korando']], ['Rexton', 'Rexton', 2, 'u', 'm-ssangyong-rexton.webp', '../_src-media/film-placeholder', ['Rexton']]] },
  infiniti: { name: 'Infiniti', rev: '2026-12-03', fill: true, diaDir: '_src-media/film-placeholder', def: 'QX60', video: [], dia: ['m-dia-sedan.webp', 'm-dia-suv.webp'], diaP: [[[33,42],[49,41],[64,41],[54,32],[78,43]],[[30,37],[47,37],[67,37],[56,25],[85,37]]], cars: [
    ['Q50', 'Q50', 1, 's', 'm-infiniti-q50.webp', '../_src-media/film-placeholder', ['\\bQ50\\b']], ['QX50', 'QX50', 2, 'u', 'm-infiniti-qx50.webp', '../_src-media/film-placeholder', ['\\bQX50\\b']], ['QX60', 'QX60', 2, 'u', 'm-infiniti-qx60.webp', '../_src-media/film-placeholder', ['\\bQX60\\b']], ['QX80', 'QX80', 2, 'u', 'm-infiniti-qx80.webp', '../_src-media/film-placeholder', ['\\bQX80\\b']]] },
};

// 01/12: nội dung kỹ thuật riêng từng hãng (lưu ý kính + FAQ) — chỉ đặc điểm thân xe/kính, không giá, không số liệu chưa duyệt
const EXTRA = {
  audi: { tips: [
    ['Kính lái nhiều cảm biến', 'Các dòng Audi đời mới đặt camera, cảm biến mưa – ánh sáng sau gương chiếu hậu trong; một số phiên bản có hiển thị kính lái (HUD). Kỹ thuật viên chừa đúng vùng này và kiểm tra lại HUD sau khi dán.'],
    ['Q5, Q7, Q8 và cửa sổ trời', 'Nhiều phiên bản Q5, Q7, Q8 có cửa sổ trời panorama; Q7 có hàng ghế thứ ba nên cần tính đủ kính sườn sau. Báo đúng phiên bản để Auto365 tính số ô kính.']],
    faq: [
      ['Audi có HUD dán phim kính lái được không?', 'Được, với mã kính lái đủ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35). Kỹ thuật viên chừa vùng camera, cảm biến và kiểm tra hình ảnh HUD trên xe trước khi bàn giao; chủ xe nên xem mẫu phim trên kính lái trước khi chốt.'],
      ['Audi Q7 7 chỗ dán phim khác Q5 thế nào?', 'Q7 có thêm hàng ghế thứ ba nên kính sườn sau dài hơn và nhiều ô kính hơn Q5. Giá tính theo nhóm xe trong bảng giá 3M; cửa sổ trời panorama (nếu có) tính bằng giá một kính lái.']] },
  byd: { tips: [
    ['Xe điện, điều hòa chạy bằng pin', 'Các dòng BYD đều dùng điện; phim cách nhiệt giúp giảm nắng chiếu vào cabin nên điều hòa đỡ phải làm việc khi đỗ ngoài trời. Mức chênh phụ thuộc mã phim, màu xe và điều kiện sử dụng.'],
    ['Mái kính toàn cảnh', 'Một số dòng như Seal, Sealion 7 có mái kính toàn cảnh, tùy phiên bản. Kỹ thuật viên kiểm tra loại và kích thước mái kính, hướng dẫn của hãng xe và mã phim phù hợp; nếu thi công được, chi phí phần mái được báo riêng trước khi làm.']],
    faq: [
      ['Xe điện BYD dán phim có ảnh hưởng sóng, cảm biến không?', 'Crystalline CR BLK và Ceramic IR có cấu trúc không kim loại theo tài liệu 3M. Ceramic NR có lớp phủ kim loại, nên với cấu hình có NR kỹ thuật viên kiểm tra điện thoại, GPS, thẻ thu phí và kết nối ứng dụng xe trước khi bàn giao. Vùng camera, cảm biến trên kính lái luôn được chừa.'],
      ['BYD Seal, Sealion 7 có mái kính toàn cảnh dán phim được không?', 'Tùy loại mái theo phiên bản. Kỹ thuật viên kiểm tra loại và kích thước mái kính, hướng dẫn của hãng xe và mã phim phù hợp. Nếu thi công được, chi phí phần mái được báo riêng trước khi làm.']] },
  isuzu: { tips: [
    ['D-Max: số kính theo kiểu cabin', 'D-Max bản cabin kép bốn cửa dán kính lái, các kính sườn của cabin và kính hậu cabin; thùng hàng không tính. Với bản cabin đơn (như D-CARGO), kỹ thuật viên kiểm số ô kính thực tế và báo phạm vi trước khi chốt gói.'],
    ['mu-X 7 chỗ', 'mu-X có hàng ghế thứ ba, kính sườn sau và kính hông hàng ba cần tính đủ để hàng ghế cuối cũng được che nắng.']],
    faq: [
      ['Isuzu D-Max dán phim gồm những kính nào?', 'Bản cabin kép bốn cửa dán kính lái, các kính sườn của cabin và kính hậu cabin. Với bản cabin đơn như D-CARGO, Auto365 kiểm số ô kính thực tế và báo phạm vi trước khi chốt gói. D-Max cabin kép tính theo nhóm SUV/MPV trong bảng giá 3M; kính lái chỉ dùng CR BLK 60/50/40, IR 50 hoặc NR 35, kính sườn và kính hậu dùng CR BLK 35/15 hoặc NR 25/15/5.'],
      ['D-Max chạy công trình, đường bụi có nên dán phim không?', 'Có thể dán. Phim 3M có lớp chống trầy, nhưng nên lau kính bằng khăn mềm, tránh khăn lẫn cát bụi và không dùng dao cạo trên mặt phim. Lỗi kỹ thuật được bảo hành điện tử 3M theo gói đã chọn.']] },
  'land-rover': { tips: [
    ['Kính lái có sưởi', 'Nhiều dòng Land Rover có kính lái sưởi bằng dây mảnh trong kính. Phim dán ở mặt trong không chạm dây sưởi; kỹ thuật viên vẫn kiểm tra chức năng sưởi và vùng camera, cảm biến sau khi dán.'],
    ['Defender và Range Rover có kính mái', 'Defender có thể có kính trần Alpine (ô kính nhỏ ở mép mái), Range Rover có cửa sổ trời panorama tùy phiên bản. Kính Alpine báo giá riêng theo phiên bản và số ô sau khi kiểm xe.']],
    faq: [
      ['Kính lái sưởi của Land Rover dán phim được không?', 'Được. Phim dán ở mặt trong kính, không chạm vào dây sưởi nằm trong kính. Kỹ thuật viên chọn mã kính lái đủ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35), chừa vùng camera và kiểm tra lại sưởi kính trước khi bàn giao.'],
      ['Defender có kính trần Alpine tính giá thế nào?', 'Kính Alpine của Defender được báo riêng theo phiên bản, số ô và mã phim sau khi kiểm xe. Nếu xe có cửa sổ trời panorama, hạng mục này báo thêm theo bảng giá áp dụng (panorama tính bằng giá một kính lái).']] },
  nissan: { tips: [
    ['Navara: số kính theo kiểu cabin', 'Navara cabin kép bốn cửa dán kính lái, các kính sườn và kính hậu cabin; thùng hàng không tính. Với cabin đơn, King Cab hoặc xe khác đời/thị trường, kỹ thuật viên xác nhận số ô và báo giá theo xe.'],
    ['Terra 7 chỗ', 'Terra có hàng ghế thứ ba, kính sườn sau và kính hông hàng ba cần tính đủ.']],
    faq: [
      ['Nissan Almera nên dán gói phim nào?', 'Almera thuộc nhóm Sedan trong bảng giá 3M. Chủ xe chọn mã kính lái trước theo độ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35), rồi chọn kính sườn/sau theo ngân sách. Auto365 đã thi công Crystalline Hybrid cho Almera, xem ca trong mục xe thực tế.'],
      ['Nissan Navara dán phim gồm những kính nào?', 'Navara cabin kép bốn cửa dán kính lái, các kính sườn và kính hậu cabin, tính theo nhóm SUV/MPV trong bảng giá 3M. Với cabin đơn, King Cab hoặc xe khác đời/thị trường, kỹ thuật viên xác nhận số ô kính và báo giá theo xe trước khi thi công.']] },
  chevrolet: { tips: [
    ['Xe đời cũ cần bóc phim cũ', 'Nhiều xe Chevrolet đang lưu hành như Spark, Cruze, Lacetti là đời cũ, thường đã có phim. Kỹ thuật viên bóc phim cũ, làm sạch keo và kiểm tra dây sấy kính hậu trước khi dán phim mới.'],
    ['Colorado: số kính theo kiểu cabin', 'Colorado bản cabin kép bốn cửa dán kính lái, bốn kính sườn và kính hậu cabin; thùng hàng không tính. Với bản cabin đơn, cabin mở rộng hoặc xe khác đời, kỹ thuật viên kiểm số ô thực tế trước khi báo giá.']],
    faq: [
      ['Xe Chevrolet đời cũ đã có phim, dán lại có cần bóc phim cũ không?', 'Cần. Phim mới phải dán trên kính sạch, nên kỹ thuật viên bóc phim cũ và làm sạch keo trước. Với kính hậu có dây sấy, thao tác bóc cẩn thận để không làm đứt dây; tình trạng dây sấy được kiểm tra cùng chủ xe trước khi làm.'],
      ['Chevrolet Colorado dán phim gồm những kính nào?', 'Colorado bản cabin kép bốn cửa dán kính lái, bốn kính sườn và kính hậu cabin, tính theo nhóm SUV/MPV trong bảng giá 3M. Với bản cabin đơn, cabin mở rộng hoặc xe khác đời, Auto365 kiểm số ô thực tế trước khi báo giá.']] },
  skoda: { tips: [
    ['Octavia cửa hậu kiểu liftback', 'Octavia có cửa hậu mở cả kính (liftback), kính hậu lớn và nghiêng; kỹ thuật viên dán kính hậu và kiểm tra dây sấy sau khi dán.'],
    ['Kodiaq 7 chỗ', 'Kodiaq có hàng ghế thứ ba, một số phiên bản có cửa sổ trời panorama. Báo đúng phiên bản để Auto365 tính đủ ô kính.']],
    faq: [
      ['Skoda Kodiaq có cửa sổ trời panorama dán phim thế nào?', 'Cửa sổ trời panorama tính bằng giá một kính lái. Kodiaq tính theo nhóm SUV/MPV trong bảng giá 3M; kính lái chỉ dùng CR BLK 60/50/40, IR 50 hoặc NR 35.'],
      ['Skoda Octavia dán phim khác sedan thường không?', 'Octavia tính theo nhóm Sedan trong bảng giá 3M. Khác biệt là kính hậu liftback lớn, nghiêng và có dây sấy, nên kỹ thuật viên dán và kiểm tra dây sấy sau khi dán.']] },
  subaru: { note: 'Với Forester có EyeSight, hãy xác nhận đời xe, phiên bản và tài liệu Subaru áp dụng. Xe thuộc phạm vi sổ tay quy định giữ nguyên kính chắn gió sẽ được tư vấn phim theo các vị trí kính phù hợp còn lại; Auto365 xác nhận giá theo phạm vi đó trước khi thi công.', tips: [
    ['Forester có EyeSight: kiểm tra kính lái trước', 'Sổ tay EyeSight của Subaru yêu cầu giữ kính chắn gió không phủ thêm phim với xe thuộc phạm vi tài liệu. Kỹ thuật viên đối chiếu đời xe, phiên bản và hướng dẫn áp dụng; nếu thuộc phạm vi hạn chế, kính lái được loại khỏi cấu hình và chỉ báo giá các vị trí còn lại.']],
    faq: [
      ['Subaru Forester có EyeSight có dán phim kính lái được không?', 'Tùy đời xe và tài liệu Subaru áp dụng. Sổ tay EyeSight của Subaru Việt Nam yêu cầu xe thuộc phạm vi giữ kính chắn gió không phủ thêm phim; với các xe này Auto365 chỉ tư vấn phim cho các vị trí kính còn lại và báo giá theo phạm vi đó. Một ca Forester SK 2.0i-S EyeSight tại Auto365 đã tháo CR BLK 40 khỏi kính lái sau khi đối chiếu hướng dẫn. Xe chưa rõ phiên bản cần xác nhận trước khi chốt.']] },
  omoda: { tips: [
    ['C5 và E5 bản điện', 'Omoda có C5 bản xăng và E5 bản điện. Với xe điện, phim cách nhiệt giúp giảm nắng vào cabin nên điều hòa đỡ phải làm việc khi đỗ ngoài trời; mức chênh phụ thuộc mã phim và điều kiện sử dụng.'],
    ['Kính lái có camera ADAS', 'Các phiên bản có hỗ trợ lái đặt camera sau gương chiếu hậu trong; kỹ thuật viên chừa đúng vùng camera và kiểm tra cảnh báo trên xe sau khi dán.']],
    faq: [
      ['Omoda C5 dán phim gói nào?', 'C5 tính theo nhóm SUV/MPV trong bảng giá 3M. Chọn mã kính lái trước theo độ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35), rồi chọn kính sườn/sau theo ngân sách (CR BLK 35/15 hoặc NR 25/15/5).'],
      ['Omoda E5 điện dán phim có ảnh hưởng camera ADAS không?', 'Kỹ thuật viên chừa vùng camera trên kính lái, nên phim không che ống kính. Sau khi dán, xe được kiểm tra không báo lỗi camera trước khi bàn giao.']] },
  haval: { tips: [
    ['H6 HEV là xe hybrid', 'Với bản hybrid, phim cách nhiệt giúp giảm nắng chiếu vào cabin khi đỗ ngoài trời nên điều hòa đỡ phải làm việc; mức chênh phụ thuộc mã phim, màu xe và điều kiện sử dụng.'],
    ['Kính lái có camera hỗ trợ lái', 'Các phiên bản có hỗ trợ lái đặt camera sau gương chiếu hậu trong; kỹ thuật viên chừa đúng vùng camera và kiểm tra cảnh báo trên xe sau khi dán.']],
    faq: [
      ['Haval Jolion và H6 dán phim gói nào?', 'Jolion, H6 và M6 tính theo nhóm SUV/MPV trong bảng giá 3M. Chọn mã kính lái trước theo độ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35), rồi chọn kính sườn/sau theo ngân sách (CR BLK 35/15 hoặc NR 25/15/5).'],
      ['Xe Haval có cửa sổ trời thì tính giá thế nào?', 'Tùy phiên bản. Cửa sổ trời panorama tính bằng giá một kính lái, cửa sổ trời nhỏ tính bằng giá một kính sườn; kỹ thuật viên kiểm tra loại cửa sổ trời của xe trước khi báo giá.']] },
  chery: { tips: [
    ['Tiggo 8 Pro ba hàng ghế', 'Tiggo 8 Pro có ba hàng ghế nên kính sườn sau và kính hậu che cho cả hàng ghế cuối; kỹ thuật viên tư vấn mã sườn/sau theo nhu cầu sử dụng, nên xem mẫu phim thực tế trước khi chọn.'],
    ['Kính lái có camera hỗ trợ lái', 'Các phiên bản có hỗ trợ lái đặt camera sau gương chiếu hậu trong; kỹ thuật viên chừa đúng vùng camera và kiểm tra cảnh báo trên xe sau khi dán.']],
    faq: [
      ['Chery Tiggo dán phim gói nào?', 'Tiggo 2 Pro, 4 Pro, 7 Pro và 8 Pro tính theo nhóm SUV/MPV trong bảng giá 3M. Chọn mã kính lái trước theo độ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35), rồi chọn kính sườn/sau theo ngân sách (CR BLK 35/15 hoặc NR 25/15/5).'],
      ['Chery Tiggo có cửa sổ trời thì tính giá thế nào?', 'Tùy phiên bản. Cửa sổ trời panorama tính bằng giá một kính lái, cửa sổ trời nhỏ tính bằng giá một kính sườn; kỹ thuật viên kiểm tra loại cửa sổ trời của xe trước khi báo giá.']] },
  wuling: { tips: [
    ['Hongguang MiniEV tính nhóm Minicar', 'MiniEV cỡ nhỏ, ít ô kính hơn sedan nên tính theo nhóm Minicar trong bảng giá 3M; kỹ thuật viên xác nhận số ô kính theo xe thực tế.'],
    ['Xe điện, điều hòa chạy bằng pin', 'Các dòng Wuling đang bán đều là xe điện; phim cách nhiệt giúp giảm nắng chiếu vào cabin nên điều hòa đỡ phải làm việc khi đỗ ngoài trời. Mức chênh phụ thuộc mã phim, màu xe và điều kiện sử dụng.']],
    faq: [
      ['Wuling MiniEV dán phim trọn xe giá bao nhiêu?', 'MiniEV tính theo nhóm Minicar: giá trọn xe từ 5.900.000đ với gói 3M Ceramic NR, đã gồm VAT, phim và công thi công. Các gói khác xem ở bảng giá trên trang.'],
      ['Wuling Bingo và Grango dán phim gói nào?', 'Bingo tính theo nhóm Sedan, Grango tính theo nhóm SUV/MPV trong bảng giá 3M. Chọn mã kính lái trước theo độ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35), rồi chọn kính sườn/sau theo ngân sách (CR BLK 35/15 hoặc NR 25/15/5).']] },
  hongqi: { tips: [
    ['E-HS9 là SUV điện', 'Với xe điện, phim cách nhiệt giúp giảm nắng chiếu vào cabin khi đỗ ngoài trời nên điều hòa đỡ phải làm việc; mức chênh phụ thuộc mã phim, màu xe và điều kiện sử dụng.'],
    ['Kính lái có camera hỗ trợ lái', 'Các phiên bản có hỗ trợ lái đặt camera sau gương chiếu hậu trong; kỹ thuật viên chừa đúng vùng camera và kiểm tra cảnh báo trên xe sau khi dán.']],
    faq: [
      ['Hongqi H5, H6, H9 dán phim gói nào?', 'Ba mẫu sedan H5, H6 và H9 tính theo nhóm Sedan trong bảng giá 3M. Chọn mã kính lái trước theo độ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35), rồi chọn kính sườn/sau theo ngân sách (CR BLK 35/15 hoặc NR 25/15/5).'],
      ['Hongqi HS5, E-HS9, HQ9 tính giá thế nào?', 'HS5, E-HS9 và HQ9 tính theo nhóm SUV/MPV. Xe có cửa sổ trời panorama tính thêm bằng giá một kính lái, cửa sổ trời nhỏ bằng giá một kính sườn; kỹ thuật viên kiểm tra trang bị của xe trước khi báo giá.']] },
  zeekr: { tips: [
    ['Xe điện và 9X hybrid sạc ngoài', 'Phạm vi trang gồm các mẫu điện như X, 7X, 009 và mẫu 9X hybrid sạc ngoài (PHEV, theo <a href="https://www.zeekr.eu/en-nl/models/9x" target="_blank" rel="noopener">thông số Zeekr 9X</a>). Kỹ thuật viên kiểm phiên bản, trang bị kính và hướng dẫn của hãng trước khi chọn cấu hình; phim giúp giảm nắng chiếu vào cabin khi đỗ ngoài trời, mức chênh phụ thuộc mã phim và điều kiện sử dụng.'],
    ['Mái kính toàn cảnh', 'Một số mẫu Zeekr có mái kính toàn cảnh, tùy phiên bản. Kỹ thuật viên kiểm tra loại và kích thước mái kính, hướng dẫn của hãng xe và mã phim phù hợp; nếu thi công được, chi phí phần mái được báo riêng trước khi làm.']],
    faq: [
      ['Zeekr X, 7X, 9X dán phim gói nào?', 'Ba mẫu SUV X, 7X và 9X tính theo nhóm SUV/MPV trong bảng giá 3M. Chọn mã kính lái trước theo độ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35), rồi chọn kính sườn/sau theo ngân sách (CR BLK 35/15 hoặc NR 25/15/5).'],
      ['Zeekr 009 dán phim tính giá thế nào?', '009 là MPV, tính theo nhóm SUV/MPV. Kính sườn hàng ghế sau và kính hậu tính theo bảng giá dán lẻ; nếu xe có mái kính, kỹ thuật viên kiểm tra và báo riêng phần mái trước khi làm.']] },
  gac: { tips: [
    ['M8 là MPV cửa trượt', 'M8 có cửa trượt hai bên và kính hàng ghế sau lớn; kỹ thuật viên kiểm số ô kính thực tế của phiên bản trước khi báo giá.'],
    ['Kính lái có camera hỗ trợ lái', 'Các phiên bản có hỗ trợ lái đặt camera sau gương chiếu hậu trong; kỹ thuật viên chừa đúng vùng camera và kiểm tra cảnh báo trên xe sau khi dán.']],
    faq: [
      ['GAC GS8 và M8 dán phim gói nào?', 'GS8 và M8 tính theo nhóm SUV/MPV trong bảng giá 3M. Chọn mã kính lái trước theo độ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35), rồi chọn kính sườn/sau theo ngân sách (CR BLK 35/15 hoặc NR 25/15/5).'],
      ['Xe GAC có cửa sổ trời thì tính giá thế nào?', 'Tùy phiên bản. Cửa sổ trời panorama tính bằng giá một kính lái, cửa sổ trời nhỏ tính bằng giá một kính sườn; kỹ thuật viên kiểm tra loại cửa sổ trời của xe trước khi báo giá.']] },
  baic: { tips: [
    ['Trang bị khác nhau theo lô nhập', 'BAIC tại Việt Nam có xe từ nhiều đơn vị nhập khẩu, trang bị có thể khác nhau; kỹ thuật viên kiểm cấu hình kính, camera và cảm biến của xe thực tế trước khi báo giá.'],
    ['BJ40 Plus kính đứng', 'BJ40 Plus có kính lái và kính sườn dạng đứng kiểu xe địa hình; kỹ thuật viên xác nhận phiên bản và số ô kính trước khi chốt gói.']],
    faq: [
      ['BAIC X55, X7, BJ40 Plus dán phim gói nào?', 'Ba mẫu SUV tính theo nhóm SUV/MPV trong bảng giá 3M. Chọn mã kính lái trước theo độ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35), rồi chọn kính sườn/sau theo ngân sách (CR BLK 35/15 hoặc NR 25/15/5).'],
      ['BAIC U5 Plus dán phim gói nào?', 'U5 Plus là sedan, tính theo nhóm Sedan trong bảng giá 3M; giá trọn xe từ 7.900.000đ với gói 3M Ceramic NR, đã gồm VAT, phim và công thi công.']] },
  acura: { tips: [
    ['Xe nhập khẩu, trang bị theo đời xe', 'Acura tại Việt Nam chủ yếu là xe nhập khẩu, trang bị khác nhau theo đời và thị trường; kỹ thuật viên kiểm cấu hình kính, camera và cảm biến của xe thực tế trước khi báo giá.'],
    ['ZDX là SUV điện', 'Với xe điện, phim cách nhiệt giúp giảm nắng chiếu vào cabin khi đỗ ngoài trời nên điều hòa đỡ phải làm việc; mức chênh phụ thuộc mã phim, màu xe và điều kiện sử dụng.']],
    faq: [
      ['Acura MDX, RDX dán phim gói nào?', 'MDX, RDX và ZDX tính theo nhóm SUV/MPV trong bảng giá 3M. Chọn mã kính lái trước theo độ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35), rồi chọn kính sườn/sau theo ngân sách (CR BLK 35/15 hoặc NR 25/15/5).'],
      ['Acura TLX dán phim giá bao nhiêu?', 'TLX là sedan, tính theo nhóm Sedan trong bảng giá 3M; giá trọn xe từ 7.900.000đ với gói 3M Ceramic NR, đã gồm VAT, phim và công thi công. Xe có cửa sổ trời tính thêm theo bảng giá dán lẻ.']] },
  daewoo: { tips: [
    ['Xe đời cũ, kiểm kính trước khi dán', 'Daewoo đã ngừng bán xe mới tại Việt Nam, xe đang chạy chủ yếu là Matiz, Lanos, Gentra và Lacetti đời cũ. Kỹ thuật viên kiểm tình trạng kính, gioăng và lớp phim cũ trước khi báo giá.'],
    ['Bóc phim cũ trước khi dán', 'Nhiều xe đời cũ còn lớp phim đã bạc màu hoặc bong mép; phim cũ cần bóc và làm sạch keo trước khi dán phim mới để bề mặt bám đều.']],
    faq: [
      ['Daewoo Lacetti, Gentra dán phim giá bao nhiêu?', 'Matiz, Lanos, Gentra và Lacetti tính theo nhóm Sedan trong bảng giá 3M; giá trọn xe từ 7.900.000đ với gói 3M Ceramic NR, đã gồm VAT, phim và công thi công.'],
      ['Xe Daewoo cũ còn phim cũ thì dán thế nào?', 'Kỹ thuật viên kiểm lớp phim cũ, bóc và làm sạch keo trước, sau đó dán phim mới theo vị trí kính khách chọn. Tình trạng kính được báo lại trước khi thi công.']] },
  mini: { tips: [
    ['Kính nhỏ, bo cong nhiều', 'Xe MINI có kính sườn nhỏ và kính lái đứng, nhiều chi tiết bo cong; kỹ thuật viên cắt và co nhiệt phim theo từng ô kính của xe thực tế.'],
    ['Kiểm cửa sổ trời theo phiên bản', 'Một số phiên bản MINI có cửa sổ trời toàn cảnh; mái kính được tính thêm theo bảng giá dán lẻ sau khi kỹ thuật viên kiểm xe.']],
    faq: [
      ['MINI Cooper dán phim giá bao nhiêu?', 'MINI Cooper 3 cửa, 5 cửa và Clubman tính theo nhóm Sedan trong bảng giá 3M; giá trọn xe từ 7.900.000đ với gói 3M Ceramic NR, đã gồm VAT, phim và công thi công. Cửa sổ trời tính thêm theo bảng giá dán lẻ.'],
      ['MINI Countryman dán phim gói nào?', 'Countryman tính theo nhóm SUV/MPV. Chọn mã kính lái trước theo độ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35), rồi chọn kính sườn/sau theo ngân sách (CR BLK 35/15 hoặc NR 25/15/5).']] },
  ssangyong: { tips: [
    ['Xe SUV, kính sườn sau lớn', 'Tivoli, Korando và Rexton đều là SUV, diện tích kính sườn sau và kính lưng lớn; phim cách nhiệt giúp giảm nắng chiếu vào hàng ghế sau.'],
    ['Kiểm trang bị theo đời xe', 'SsangYong tại Việt Nam có nhiều đời xe nhập khẩu khác nhau; kỹ thuật viên kiểm cảm biến, camera và tình trạng kính của xe thực tế trước khi báo giá.']],
    faq: [
      ['SsangYong Tivoli, Korando dán phim giá bao nhiêu?', 'Tivoli, Korando và Rexton tính theo nhóm SUV/MPV trong bảng giá 3M; giá trọn xe từ 9.500.000đ với gói 3M Ceramic NR, đã gồm VAT, phim và công thi công.'],
      ['SsangYong Rexton nên chọn phim kính lái nào?', 'Chọn mã kính lái theo độ sáng mong muốn: CR BLK 60/50/40, IR 50 hoặc NR 35. Kính sườn và kính sau chọn CR BLK 35/15 hoặc NR 25/15/5 theo ngân sách.']] },
  infiniti: { tips: [
    ['Xe nhập khẩu, trang bị theo đời xe', 'Infiniti đã ngừng phân phối chính hãng tại Việt Nam, xe đang chạy là xe nhập khẩu nhiều đời; kỹ thuật viên kiểm cấu hình kính, camera và cảm biến của xe thực tế trước khi báo giá.'],
    ['Kiểm cửa sổ trời theo phiên bản', 'Nhiều phiên bản QX60, QX80 có cửa sổ trời; mái kính được tính thêm theo bảng giá dán lẻ sau khi kỹ thuật viên kiểm xe.']],
    faq: [
      ['Infiniti QX60, QX80 dán phim gói nào?', 'QX50, QX60 và QX80 tính theo nhóm SUV/MPV trong bảng giá 3M. Chọn mã kính lái trước theo độ sáng (CR BLK 60/50/40, IR 50 hoặc NR 35), rồi chọn kính sườn/sau theo ngân sách (CR BLK 35/15 hoặc NR 25/15/5).'],
      ['Infiniti Q50 dán phim giá bao nhiêu?', 'Q50 là sedan, tính theo nhóm Sedan trong bảng giá 3M; giá trọn xe từ 7.900.000đ với gói 3M Ceramic NR, đã gồm VAT, phim và công thi công. Xe có cửa sổ trời tính thêm theo bảng giá dán lẻ.']] },
};

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const dec = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;/g, "'");
const vnd = n => (n * 1e6).toLocaleString('de-DE') + 'đ';
function rep(h, a, b, all) { if (!h.includes(a)) { console.warn('  ! không thấy: ' + a.slice(0, 90)); return h; } return all ? h.split(a).join(b) : h.replace(a, () => b); }
function between(h, a, b, mid) { const i = h.indexOf(a), j = h.indexOf(b, i + a.length); if (i < 0 || j < 0) throw new Error('Không thấy khối: ' + a.slice(0, 60)); return h.slice(0, i + a.length) + mid + h.slice(j); }
function filmOf(t) {
  t = t.replace(/Palisade Hybrid/i, 'Palisade');
  if (/Ceramic NR/i.test(t)) return 'Ceramic NR'; if (/Ceramic IR|IR ?15/i.test(t) && !/CR BLK/i.test(t)) return 'Ceramic IR';
  if (/Hybrid Pro/i.test(t)) return 'Crystalline Hybrid Pro'; if (/Hybrid/i.test(t)) return 'Crystalline Hybrid';
  if (/CR BLK Pro/i.test(t)) return 'Crystalline CR BLK Pro'; if (/CR BLK|CR50|CR BLK 50/i.test(t)) return 'Crystalline CR BLK'; return '';
}
function kindOf(u, t) {
  const s = u.split('/').pop();
  if (/^phim-cach-nhiet-3m-/.test(s) || /palisade-hybrid-gia/.test(s)) return 'tv';
  if (/crystalline-cr-blk-pro-cho-peugeot-408/.test(s)) return 'tv'; // V2.3 PT1 30/11: bài cấu hình tư vấn, chưa phải ca thi công
  if (/^(Tại sao|Có nên)/i.test(t)) return 'cn';
  if (/co-nen|nen-dan|co-bi-toi|gia-bao-nhieu$|dong-nao|tai-sao/.test(s) || /\?$/.test(t) && !/dán phim .*(CR BLK|Ceramic|Hybrid)/i.test(t)) return 'cn';
  return 'tt';
}

function caseList(slug, B) {
  const rx = c => new RegExp('(' + (c[6] || [c[0].replace(/ /g, ' ?')]).join('|') + ')', 'i');
  return CASES.filter(o => new RegExp(B.urlRx || slug, 'i').test(o.u)).map(o => {
    const t = dec(o.t).replace(/\s*\|\s*Auto365$/, ''), car = B.cars.find(c => rx(c).test(t) || rx(c).test(o.u.replace(/-/g, ' ')));
    return car && { u: o.u, t, img: o.img, d: o.d.slice(0, 10), car, brand: B.name, k: kindOf(o.u, t), f: filmOf(t) };
  }).filter(Boolean).sort((a, b) => b.d.localeCompare(a.d));
}

for (const [slug, B] of Object.entries(BR)) {
  if (only.length && !only.includes(slug)) continue;
  const N = B.name, out = path.join(BASE, slug), hm = path.join(out, 'hinh/m');
  fs.mkdirSync(hm, { recursive: true }); fs.mkdirSync(path.join(out, 'hinh/goi'), { recursive: true });
  for (const f of fs.readdirSync(path.join(BASE, 'vinfast/hinh'))) if (/^(cert-|ewarranty|pro-shop-thi-cong)/.test(f)) fs.copyFileSync(path.join(BASE, 'vinfast/hinh', f), path.join(out, 'hinh', f));
  for (const f of fs.readdirSync(path.join(BASE, 'vinfast/hinh/goi'))) fs.copyFileSync(path.join(BASE, 'vinfast/hinh/goi', f), path.join(out, 'hinh/goi', f));
  { const lg = path.join(ROOT, 'auto365/phim-3m-hcm/hinh/logo', slug + '.webp'); if (fs.existsSync(lg)) fs.copyFileSync(lg, path.join(out, 'hinh/logo.webp')); }
  for (const c of B.cars) fs.copyFileSync(path.join(ROOT, c[5] ? 'auto365/' + c[5] : 'auto365/bi-gam/theo-hang-xe/hinh', c[4]), path.join(hm, c[4]));
  for (const d of B.dia) if (!fs.existsSync(path.join(hm, d)) && B.diaDir) fs.copyFileSync(path.join(ROOT, B.diaDir, d), path.join(hm, d));
  for (const d of B.dia) if (!fs.existsSync(path.join(hm, d))) throw new Error('Thiếu ảnh sơ đồ ' + d);

  // ---- case ----
  const list = caseList(slug, B);
  // 01/12: hãng ít/chưa có ca thực tế → bù bằng ca đã thi công của hãng khác (ghi đúng tên xe), mục đổi tên "Xe thực tế đã thi công tại Auto365"
  const nOwnTT = list.filter(o => o.k === 'tt').length;
  const fill = nOwnTT >= 3 || (B.rev !== '2026-12-01' && !B.fill) ? [] : Object.entries(BR).filter(([s2]) => s2 !== slug).flatMap(([s2, B2]) => caseList(s2, B2).filter(o => o.k === 'tt')).sort((a, b) => b.d.localeCompare(a.d)).slice(0, 6 - nOwnTT);
  const cardsHtml = (fill.length ? list.filter(o => o.k === 'tt') : list).concat(fill).map(o => {
    const loai = o.f || 'Phim 3M', dd = o.d.split('-').reverse().join('/'), other = o.brand !== N;
    return `  <a class="vf-case"${o.k !== 'tt' ? ' data-tv="1"' : ''} data-m="${other ? 'x-' + o.car[1] : o.car[1]}" data-loai="${loai}" href="${o.u}" target="_blank" rel="noopener"><span class="vf-case__img"><img src="${o.img}" alt="${esc(o.t)}" loading="lazy" width="800" height="450"></span><span class="vf-case__b"><span class="vf-case__xe">${o.brand} ${o.car[0]}</span><span class="vf-case__t">${esc(o.t)}</span><span class="vf-case__f"><time datetime="${o.d}">${dd}</time><strong>Xem chi tiết →</strong></span></span></a>\n`;
  }).join('');
  const caseCars = B.cars.filter(c => list.some(o => o.car === c));
  const loais = [...new Set(list.concat(fill).map(o => o.f || 'Phim 3M'))].sort();
  const TV = {}; for (const o of list.slice().reverse()) if (o.k === 'tv') TV[o.car[0]] = o.u;
  const hero = list.find(o => o.k === 'tt') || list[0] || fill[0];

  const mini = B.cars.filter(c => c[2] === 0).map(c => c[0]), sedan = B.cars.filter(c => c[2] === 1).map(c => c[0]), suv = B.cars.filter(c => c[2] === 2).map(c => c[0]);
  const lowP = mini.length ? 5.9 : sedan.length ? 7.9 : 9.5;
  const priceTxt = `Giá dán trọn xe theo bảng giá 3M: ${mini.length ? `nhóm Minicar (${mini.join(', ')}) từ 5.900.000đ, ` : ''}${sedan.length ? `nhóm Sedan (${sedan.join(', ')}) từ 7.900.000đ, ` : ''}nhóm SUV/MPV (${suv.join(', ')}) từ 9.500.000đ, đã gồm VAT.`;
  const grpTxt = `${mini.length ? 'Minicar: ' + mini.join(', ') + ' · ' : ''}${sedan.length ? 'Sedan: ' + sedan.join(', ') + ' · ' : ''}SUV/MPV: ${suv.join(', ')}.`;

  let h = TPL;
  // head + schema
  h = rep(h, 'Dán phim cách nhiệt 3M cho VinFast VF3–VF9 tại Auto365: giá trọn xe từ 5.900.000đ', `Dán phim cách nhiệt 3M cho ${N} ${(B.meta || B.cars.slice(0, 3).map(c => c[0])).join(', ')}… tại Auto365: giá trọn xe từ ${vnd(lowP)}`);
  h = rep(h, 'hinh/hero-vinfast.webp', 'hinh/pro-shop-thi-cong.webp', true); // hero: ảnh thật thi công tại 3M Pro Shop (không dùng thumbnail bài có chữ)
  h = rep(h, 'https://preview-365group.pages.dev/phim-cach-nhiet-o-to/vinfast/' + hero.img, hero.img);
  h = rep(h, '"lowPrice":"5900000"', `"lowPrice":"${lowP * 1e6}"`);
  h = h.replace(/"dateModified":"[^"]*"/, `"dateModified":"${TODAY}"`).replace(/"lastReviewed":"[^"]*"/, `"lastReviewed":"${B.rev2 || B.rev || REVIEWED}"`).replace(/Cập nhật \d\d\/\d\d\/\d{4}/, 'Cập nhật ' + TODAY_VN);
  h = rep(h, 'Giá dán trọn xe theo bảng giá 3M: Minicar (VF 2, VF 3, Minio Green) từ 5.900.000đ, Sedan (Herio Green, Fadil, Lux A2.0) từ 7.900.000đ, SUV/MPV (VF 5, VF 6, VF 7, VF 8, VF 9, VF MPV 7, VF Wild, VF e34, Nerio Green, Limo Green, EC Van, Lux SA2.0, President) từ 9.500.000đ, đã gồm VAT.', priceTxt, true);
  h = rep(h, 'theo từng model VinFast', `theo từng dòng ${N}`, true);
  // hero
  h = rep(h, 'Chọn cấu hình phim 3M theo từng dòng VinFast từ VF3 đến VF9: giá trọn xe từ 5.900.000đ', `Chọn cấu hình phim 3M theo từng dòng ${N} từ ${B.cars[0][0]} đến ${B.cars[B.cars.length - 1][0]}: giá trọn xe từ ${vnd(lowP)}`);
  h = h.replace(/alt="VinFast VF 5 dán phim 3M Crystalline CR BLK 50 tại Auto365"/, 'alt="Kỹ thuật viên Auto365 dán phim cách nhiệt 3M tại 3M Pro Shop"');
  // bộ lọc dòng xe
  const tabs = Object.keys(T).filter(k => B.cars.some(c => c[3] === k));
  h = h.replace(/<div class="vf-tabs" role="(?:tablist|group)" aria-label="Lọc dòng xe">[\s\S]*?<\/div>/, `<div class="vf-tabs" role="tablist" aria-label="Lọc dòng xe"><button type="button" data-t="all" aria-pressed="true">Tất cả (${B.cars.length})</button>${tabs.map(k => `<button type="button" data-t="${k}" aria-pressed="false">${T[k]} (${B.cars.filter(c => c[3] === k).length})</button>`).join('')}</div>`);
  const tvList = B.cars.filter(c => TV[c[0]]);
  h = h.replace(/<p class="vf-mlinks">[\s\S]*?<\/p>/, tvList.length ? `<p class="vf-mlinks">Tư vấn phim 3M theo dòng xe: ${tvList.map(c => `<a href="${TV[c[0]]}" target="_blank" rel="noopener">${c[0]}</a>`).join(' · ')}</p>` : '');
  // JS data
  h = h.replace(/var cur=0,TV=\{[^}]*\};/, `var cur=0,TV=${JSON.stringify(TV).replace(/"/g, "'")};`);
  // thứ tự xe: có ca thực tế trước (nhiều ca hơn trước), rồi nhiều bài hơn, rồi thứ tự gốc
  const nTT = c => list.filter(o => o.k === 'tt' && o.car === c).length, nAll = c => list.filter(o => o.car === c).length;
  const carsSorted = B.cars.map((c, i) => [c, i]).sort((x, y) => (nTT(y[0]) > 0) - (nTT(x[0]) > 0) || nTT(y[0]) - nTT(x[0]) || nAll(y[0]) - nAll(x[0]) || x[1] - y[1]).map(x => x[0]);
  h = h.replace(/var CARS=\[[\s\S]*?\]\];/, 'var CARS=' + JSON.stringify(carsSorted.map(c => c.slice(0, 5))).replace(/"/g, "'") + ';');
  // badge "Đã thi công" chỉ đếm ca thực tế (thẻ case không còn nhãn loại)
  h = h.replace("if(!a.querySelector('.vf-case__k--g'))NC[a.dataset.m]", "if(a.dataset.tv!=='1')NC[a.dataset.m]");
  h = rep(h, "(c[1]==='VF8')", `(c[1]==='${B.def}')`);
  h = rep(h, "(F.m?' '+F.m.replace('VF','VF '):'')", "(F.m?' '+((CARS.filter(function(c){return c[1]===F.m})[0]||[F.m])[0]):'')");
  h = h.replace(/var SR=\{[^}]*\};/, 'var SR={};').replace(/ *\/\/ Kính nóc theo tài liệu VinFast[^\n]*\n/, '');
  const D3 = B.dia.length === 3; // có ảnh sơ đồ riêng cho Minicar
  h = h.replace(/var DIMG=\[[^\]]*\];/, D3 ? `var DIMG=['${B.dia[0]}','${B.dia[1]}','${B.dia[2]}'];` : `var DIMG=['${B.dia[0]}','${B.dia[0]}','${B.dia[1]}'];`);
  h = h.replace(/var DIA=\[[^;]*\];/, D3 ? `var DIA=[DIAP[0],DIAP[1],DIAP[2]];` : `var DIA=[DIAP[0],DIAP[0],DIAP[1]];`);
  h = h.replace(/var DP=\{[\s\S]*?\]\]\},/, `var DP={},DIAP=${JSON.stringify(B.diaP || [[[35, 44], [48, 44], [66, 44], [62, 36], [80, 46]], [[33, 42], [55, 42], [72, 42], [65, 34], [90, 42]]])},`);
  h = h.replace(/NC\.VF5=NC\.VF5\|\|1;?/, '');
  // sơ đồ: ẩn tab Minicar
  if (!sedan.length) h = rep(h, '<button type="button" data-d="1">Sedan</button>', '<button type="button" data-d="1" hidden>Sedan</button>');
  if (!mini.length) h = rep(h, '<button type="button" data-d="0">Minicar</button>', '<button type="button" data-d="0" hidden>Minicar</button>');
  // bảng giá
  h = rep(h, 'Bảng giá trọn xe 6 gói phim 3M theo nhóm xe VinFast', 'Bảng giá trọn xe 6 gói phim 3M theo nhóm xe ' + N);
  h = rep(h, 'Minicar: VF 2, VF 3, Minio Green · Sedan: Herio Green, Fadil, Lux A2.0 · SUV/MPV: các dòng còn lại.', grpTxt);
  // case
  h = h.replace(/(<div class="vf-cx-chips" data-f="m">)[\s\S]*?(<\/div>)/, `$1<button type="button" data-v="" aria-pressed="true">Tất cả</button>${caseCars.map(c => `<button type="button" data-v="${c[1]}" aria-pressed="false">${c[0]}</button>`).join('')}$2`);
  h = h.replace(/(<div class="vf-cx-chips" data-f="loai">)[\s\S]*?(<\/div>)/, `$1<button type="button" data-v="" aria-pressed="true">Tất cả</button>${loais.map(l => `<button type="button" data-v="${l}" aria-pressed="false">${l}</button>`).join('')}$2`);
  h = between(h, '<div class="vf-cases" id="vf-cases">\n', ' <a class="vf-case-fill"', cardsHtml);
  // video
  const vids = [...B.video, ['N-hSgRJJkVg', 'So sánh 3 loại phim chống nóng 3M – tại sao giá khác nhau?'], ['vAU-r8cXXZA', 'Phim cách nhiệt 3M Ceramic NR – phản xạ nhiệt thế hệ mới']].slice(0, 3);
  h = h.replace(/<div class="vf-vids">[\s\S]*?<\/div>/, '<div class="vf-vids">\n' + vids.map(v => `  <button type="button" class="vf-vid" data-yt="${v[0]}"><img src="https://i.ytimg.com/vi/${v[0]}/hqdefault.jpg" alt="" loading="lazy"><span>▶</span><b>${v[1]}</b></button>`).join('\n') + '\n </div>');
  if (!B.video.length) h = rep(h, 'Video dán phim cách nhiệt VinFast tại Auto365', 'Video phim cách nhiệt 3M tại Auto365');
  h = rep(h, ' (VF7, VF8…)', '');
  h = rep(h, 'Cửa sổ trời panorama (như VF 8, VF 9) tính', 'Cửa sổ trời panorama tính');
  // bỏ khối prerender của VinFast (chạy lại scripts/prerender-vinfast-film.mjs <slug>)
  h = h.replace(/<!--pre-->[\s\S]*?<!--\/pre-->/g, '');
  // URL + tên hãng còn lại
  h = rep(h, 'phim-cach-nhiet-o-to/vinfast', 'phim-cach-nhiet-o-to/' + slug, true);
  h = h.replace(/landing_3m_vinfast/g, 'landing_3m_' + slug).replace(/VinFast/g, N);
  const left = h.match(/.{40}(vinfast|VF ?\d|Minio|Fadil|Lux A).{40}/gi);
  if (left) console.warn(slug, 'CÒN SÓT:', left.slice(0, 8));
  // bảng giá: bỏ cột Minicar (không có xe hãng này thuộc nhóm Minicar)
  if (!mini.length) { const a = h.indexOf('<th scope="col">Nhóm Minicar</th>'), e = h.indexOf('</table>', a);
    if (a > -1) h = h.slice(0, a) + h.slice(a, e).replace('<th scope="col">Nhóm Minicar</th>', '').replace(/(<tr><th scope="row">.*?<\/th><td>[^<]*<\/td>)<td>[^<]*<\/td>/g, '$1') + h.slice(e); }
  // F1 26/11: bấm thẻ đổi xe phải xoá vị trí đã chọn ở xe cũ (giống đổi xe trong form)
  h = h.replace("models.forEach(function(b){b.addEventListener('click',function(){window.VFUP=1;pick(b)})});", "models.forEach(function(b){b.addEventListener('click',function(){window.VFUP=1;var ch=b.getAttribute('aria-pressed')!=='true';if(ch&&typeof ST!=='undefined'){ST.forEach(function(s){s.on=false});PZV=''}pick(b);if(ch&&typeof drawPz==='function')drawPz()})});"); // template VinFast đã vá thì bỏ qua
  // V2.3 FN1 30/11: không gộp Ceramic NR vào nhóm không kim loại (catalog NR 03/2026 trang 2) — sửa cả hiển thị lẫn FAQ/JSON-LD
  const NRTXT = 'Crystalline CR BLK và Ceramic IR có cấu trúc không kim loại theo tài liệu 3M. Ceramic NR dùng cấu trúc Nano Reflective có lớp phủ kim loại; với cấu hình có NR, kỹ thuật viên kiểm tra điện thoại, GPS và thẻ thu phí không dừng trên xe trước khi bàn giao.';
  h = h.split('<div><b>Xe điện</b><p>Phim 3M Crystalline và Ceramic không chứa lớp kim loại, không gây nhiễu sóng điện thoại, GPS hay thẻ thu phí không dừng.</p></div>').join('<div><b>Sóng điện thoại, GPS, thẻ thu phí</b><p>' + NRTXT + '</p></div>');
  h = h.split('Phim 3M Crystalline và Ceramic không chứa lớp kim loại nên không gây nhiễu sóng điện thoại, GPS hay thẻ thu phí không dừng.').join(NRTXT);
  if (/không chứa lớp kim loại/.test(h)) console.warn(slug, 'CÒN câu kim loại cũ');
  // V2.3 P2 30/11: bộ lọc là nhóm nút (aria-pressed), không phải tablist
  h = h.replace('<div class="vf-tabs" role="tablist" aria-label="Lọc dòng xe">', '<div class="vf-tabs" role="group" aria-label="Lọc dòng xe">');
  if (fill.length) {
    h = h.replace(/<h2 class="vf-h2">Xe <em>[^<]*<\/em> đã dán phim tại Auto365 và tư vấn theo xe<\/h2>/, '<h2 class="vf-h2">Xe thực tế đã thi công tại <em>Auto365</em></h2><p class="vf-sub">' + (nOwnTT ? 'Gồm ca ' + N + ' và ca hãng khác để tham khảo.' : 'Ca hãng khác để tham khảo, chưa có ca ' + N + ' được đăng.') + (list.some(o => o.k !== 'tt') ? ' Bài tư vấn cho xe ' + N + ': ' + list.filter(o => o.k !== 'tt').map(o => '<a href="' + o.u + '" target="_blank" rel="noopener">' + esc(o.t) + '</a>').join(' · ') : '') + '</p>');
    if (!/Xe thực tế đã thi công tại <em>Auto365/.test(h)) console.warn(slug, 'không đổi được tiêu đề mục ca');
    if (!caseCars.length) h = h.replace('<div class="vf-cx-f"><span>Dòng xe:</span>', '<div class="vf-cx-f" hidden><span>Dòng xe:</span>').replace('.vf-cx-f{display:flex;', '.vf-cx-f[hidden]{display:none}\n.vf-cx-f{display:flex;');
    h = rep(h, "' hồ sơ " + N + "'+(F.m?", "' hồ sơ'+(F.m?");
  }
  // 01/12: nội dung kỹ thuật riêng hãng
  const X = EXTRA[slug];
  if (slug === 'subaru') {
    h = rep(h, '<div class="vf-lc-cols" aria-hidden="true">', '<label class="vf-es" style="display:flex;gap:8px;align-items:flex-start;margin:0 0 10px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;font-size:13px;line-height:1.45;cursor:pointer"><input type="checkbox" id="vf-es" style="width:20px;height:20px;flex:0 0 auto;margin:0"><span><b>Xe thuộc phạm vi giữ nguyên kính lái</b> (Forester có EyeSight theo sổ tay Subaru): bỏ kính lái khỏi tạm tính</span></label>\n   <div class="vf-lc-cols" aria-hidden="true">');
    h = rep(h, "function drawPz(){var sum=0,parts=[];", "function drawPz(){var sum=0,parts=[];if(ES)ST[0].on=false;");
    h = rep(h, "var dis=i>=4&&(ST[9-i].on||nsr);", "var dis=(i>=4&&(ST[9-i].on||nsr))||(ES&&i===0);");
    h = rep(h, "var PZV='',LINE=0,", "var ES=false,PZV='',LINE=0,");
    h = rep(h, "if(base>pk.p[gi]){", "if(!ES&&base>pk.p[gi]){");
    h = rep(h, "lc.addEventListener('change',function(e){", "lc.addEventListener('change',function(e){if(e.target.id==='vf-es'){ES=e.target.checked;drawPz();render(last[0],last[1]);return}");
    h = rep(h, "  last=[g,m];\n }", "  if(ES)grid.insertAdjacentHTML('afterbegin','<p class=\"vf-sub\" role=\"note\" style=\"border-left:3px solid var(--red);padding:8px 12px;background:#fff7f7;color:#333\">Giá gói trọn xe bên dưới đã gồm kính lái nên không áp dụng cho xe giữ nguyên kính lái. Dùng phần <a href=\"#vf-lc\">Tính giá dán lẻ</a> cho các vị trí còn lại; Auto365 xác nhận giá trước khi thi công.</p>');\n  last=[g,m];\n }");
    h = rep(h, '<input type="hidden" name="positions">', '<input type="hidden" name="positions"><input type="hidden" name="windshield">');
    h = rep(h, "  if(ctx==='pz'&&PZV){", "  var wk=fm.querySelector('[name=windshield]');if(wk)wk.value=ES?'Giữ nguyên kính lái (EyeSight)':'';fpk.disabled=!!ES;[].forEach.call(sc.options,function(o){o.disabled=!!ES&&o.text!=='Theo vị trí đã chọn'&&o.text!=='Kính sườn + kính lưng'&&o.text!=='Cửa sổ trời'});\n  if(ES){fpk.value='';sc.value='Theo vị trí đã chọn';hp.value=(PZV?PZV+' · ':'')+'Giữ nguyên kính lái (EyeSight), báo giá các vị trí kính còn lại'}\n  else if(ctx==='pz'&&PZV){");
    h = rep(h, "if(ch&&typeof ST!=='undefined'){ST.forEach(function(s){s.on=false});PZV=''}", "if(ch&&typeof ST!=='undefined'){ST.forEach(function(s){s.on=false});PZV='';ES=false;var ec=document.getElementById('vf-es');if(ec)ec.checked=false}");
    h = rep(h, "{ST.forEach(function(s){s.on=false});pick(b)}", "{ST.forEach(function(s){s.on=false});PZV='';ES=false;var ec=document.getElementById('vf-es');if(ec)ec.checked=false;pick(b);drawPz();syncQ('gen')}");
  }
  if (X && X.note) h = rep(h, '<p class="vf-sub" id="vf-s2sub">', '<p class="vf-sub" style="border-left:3px solid var(--red);padding:8px 12px;background:#fff7f7;color:#333" role="note">' + X.note + '</p>\n <p class="vf-sub" id="vf-s2sub">');
  if (X) {
    const jq = t => JSON.stringify(t).slice(1, -1);
    h = rep(h, '<div><b>Sóng điện thoại, GPS, thẻ thu phí</b>', X.tips.map(t => '<div><b>' + t[0] + '</b><p>' + t[1] + '</p></div>\n  ').join('') + '<div><b>Sóng điện thoại, GPS, thẻ thu phí</b>');
    const fi = h.indexOf('<div class="vf-faq">'), fe = h.indexOf('<details><summary>', fi);
    h = h.slice(0, fe) + X.faq.map(q => '\n  <details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>').join('') + h.slice(fe);
    h = rep(h, '"@type":"FAQPage","mainEntity":[\n', '"@type":"FAQPage","mainEntity":[\n' + X.faq.map(q => '{"@type":"Question","name":"' + jq(q[0]) + '","acceptedAnswer":{"@type":"Answer","text":"' + jq(q[1]) + '"}},\n').join(''));
  }
  fs.writeFileSync(path.join(out, 'index.html'), h);
  console.log(slug, 'xe', B.cars.length, 'bù', fill.length, 'case', list.length, '(tt', list.filter(o => o.k === 'tt').length + ')', 'TV', Object.keys(TV).length);
}
