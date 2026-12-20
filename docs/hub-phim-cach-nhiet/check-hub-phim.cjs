// node check-hub-phim.cjs <html> <outdir>
const { chromium } = require('D:/project/preview-365group/node_modules/playwright');
const path = require('path');
(async () => {
  const [file, outDir] = process.argv.slice(2);
  const url = 'file:///' + path.resolve(file).replace(/\\/g, '/');
  const b = await chromium.launch({executablePath: process.env.CHROME});
  for (const w of [1280, 375]) {
    const p = await b.newPage({ viewport: { width: w, height: w === 375 ? 812 : 900 }, deviceScaleFactor: 1 });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(url, { waitUntil: 'networkidle' });
    await p.evaluate(async () => { document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager'); });
    await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0);await Promise.all([...document.images].map(i=>{i.decoding='sync';return i.decode().catch(()=>{})}))}); await p.waitForLoadState('networkidle'); await p.waitForTimeout(1200);
    const r = await p.evaluate(() => {
      const de = document.documentElement;
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { JSON.parse(s.textContent); return 'ok'; } catch (e) { return 'ERR ' + e.message; } });
      const over = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > de.clientWidth + 1 && !e.closest('.table-wrap,.quicknav,.topic-tabs,.facts,.cards,.brands,.position,.metrics,.process,.r4-four,.r4-illustrations,.proof-grid,.place-grid,.r4-three,.cargrid,.vf-cases,.credibility ol,.qf'); }).slice(0, 8).map(e => e.tagName + '.' + e.className);
      const heads = [...document.querySelectorAll('h1,h2')].map(h => { const lh = parseFloat(getComputedStyle(h).lineHeight); return h.tagName + ' ' + Math.round(h.getBoundingClientRect().height / lh) + 'L ' + h.textContent.trim().slice(0, 60); });
      const imgs = [...document.images].map(i => (i.naturalWidth ? 'ok ' : 'FAIL ') + i.src.slice(-50));
      return { scrollW: de.scrollWidth, clientW: de.clientWidth, ld, over, heads, imgs };
    });
    console.log(w, JSON.stringify(r, null, 1), 'errors:', errs);
    await p.screenshot({ path: path.join(outDir, `hub-phim-cach-nhiet-${w}.png`), fullPage: true });
    if (w === 375) {
      await p.click('.mobilebar [data-quote]');
      await p.waitForTimeout(200);
      await p.screenshot({ path: path.join(outDir, `hub-phim-cach-nhiet-375-popup.png`) });
      await p.click('.qf__x');
      await p.locator('#tu-lieu-thuc-te').scrollIntoViewIfNeeded();
      await p.screenshot({ path: path.join(outDir, `hub-phim-cach-nhiet-375-hoso.png`) });
    }
    await p.close();
  }
  await b.close();
})();
