import puppeteer from 'puppeteer-core';
import fs from 'fs';
const [,, url, tag, outdir] = process.argv;
const widths = (process.argv[5]||'375,390,414').split(',').map(Number);
fs.mkdirSync(outdir,{recursive:true});
const b = await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:'new'});
for (const w of widths){
  const p = await b.newPage();
  await p.setViewport({width:w,height:800,deviceScaleFactor:1,isMobile:w<1000,hasTouch:w<1000});
  await p.goto(url,{waitUntil:'networkidle2',timeout:60000});
  await p.evaluate(()=>{document.querySelectorAll('body *').forEach(e=>{if(getComputedStyle(e).position==='fixed')e.style.display='none'})});await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0)});
  const info = await p.evaluate(()=>{
    const vw=innerWidth, o=[];
    document.querySelectorAll('.qg *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>vw+1){let a=e,c=false;while(a&&a!==document.body){const s=getComputedStyle(a);if(/(auto|scroll|hidden)/.test(s.overflowX)&&a!==e){c=true;break}a=a.parentElement}if(!c)o.push(e.tagName+'.'+(e.className||'')+' '+Math.round(r.right))}});
    const secs=[...document.querySelectorAll('.qg section, .qg > div, .qg header')].map(s=>s.id||s.className);
    return {vw,sw:document.documentElement.scrollWidth,over:o.slice(0,15),h:document.documentElement.scrollHeight}});
  console.log(w,JSON.stringify(info));
  const secs = await p.$$('.qg section');
  let i=0;
  for (const s of secs){const bb=await s.boundingBox(); if(!bb||bb.height<20){i++;continue}
    const id=await s.evaluate(e=>e.id||e.className.split(' ')[0]||'x');
    for(let k=0;k*1600<bb.height;k++){
      await p.screenshot({path:`${outdir}/${tag}-${w}-${String(i).padStart(2,'0')}-${id}${k?'-'+k:''}.png`,clip:{x:0,y:bb.y+k*1600,width:w,height:Math.min(1600,bb.height-k*1600)},captureBeyondViewport:true});
    }
    i++;}
  console.log('sections',secs.length);
  await p.close();
}
await b.close();
