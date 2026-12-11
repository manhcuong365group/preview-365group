import puppeteer from 'puppeteer-core';
const url=process.argv[2], w=+process.argv[3]||375;
const b=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new'});
const p=await b.newPage();await p.setViewport({width:w,height:800,isMobile:true,hasTouch:true});
await p.goto(url,{waitUntil:'networkidle2'});
const r=await p.evaluate(()=>{
 const q=s=>[...document.querySelectorAll(s)];
 const d=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return `${e.tagName}.${e.className} ${Math.round(r.x)},${Math.round(r.width)}x${Math.round(r.height)} fs=${c.fontSize} ${(e.textContent||'').trim().slice(0,30)}`};
 const out={};
 out.btnGroups=q('.qg .buttons, .qg .hx-quick, .qg .local-mini, .qg .contact, .qg .hx-actions').map(e=>d(e)+' || '+[...e.children].map(d).join(' ## '));
 out.cookie=q('[class*=cookie],[id*=cookie],[class*=consent]').map(d);
 out.faq=q('.qg .faq summary').slice(0,2).map(d);
 out.h=q('.qg h1,.qg h2,.qg h3').map(e=>d(e));
 return out});
console.log(JSON.stringify(r,null,1));
await b.close();
