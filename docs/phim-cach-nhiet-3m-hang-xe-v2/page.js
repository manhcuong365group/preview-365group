const $=s=>document.querySelector(s);let model='',note='',tab='all',variant='',g=0,n=0;
const cars=[...document.querySelectorAll('.car')],search=$('#model-search'),version=$('#version'),roof=$('#roof');
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
function filterCars(){const q=normalize(search.value);let c=0;cars.forEach(b=>{const ok=q?normalize(b.dataset.model+' '+b.dataset.variants).includes(q):tab==='all'||b.dataset.group===tab;b.hidden=!ok;c+=ok});$('#car-count').textContent=c?c+' dòng xe':'Chưa tìm thấy dòng xe này, gọi 1900 9365 để được tư vấn.';document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(!q&&b.dataset.tab===tab)))}
function render(){[...$('.groups').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===g));[...$('.needs').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n));const x=N[n];
$('.for').textContent=model?'Gói phù hợp cho '+BRAND+' '+(variant||model)+' · nhóm '+G[g][0]:'Gói phù hợp cho nhóm '+G[g][0];$('#result-title').textContent=x[1];$('.why').textContent=x[3];$('.price').textContent=x[2][g];
$('.gn').textContent=(model?note:G[g][3])+(roof.checked?' Kính nóc tính riêng: trần kính toàn cảnh bằng giá một kính lái, cửa sổ trời nhỏ bằng giá một kính sườn.':'');
$('.codes tbody').innerHTML=x[4].slice(0,roof.checked?4:3).map((c,k)=>'<tr><th scope="row">'+['Kính lái','Sườn trước','Sườn sau, kính lưng','Kính nóc'][k]+'</th><td><b>'+c[0]+'</b></td><td>'+c[1]+'%</td><td>'+c[2]+'%</td></tr>').join('')}
function clearCar(){model=note=variant='';cars.forEach(x=>x.setAttribute('aria-pressed','false'));$('#version-field').hidden=true}
const add=(box,html,fn)=>{const b=document.createElement('button');b.type='button';b.innerHTML=html;b.addEventListener('click',fn);$(box).append(b)};
G.forEach((x,i)=>add('.groups',x[2]+'<span><b>'+x[0]+'</b><small>'+x[1]+'</small></span>',()=>{if(i!==g)clearCar();g=i;render()}));
N.forEach((x,i)=>add('.needs',x[0],()=>{n=i;render()}));roof.addEventListener('change',render);
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.tab;search.value='';filterCars()}));search.addEventListener('input',filterCars);
cars.forEach(b=>b.addEventListener('click',()=>{cars.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));model=b.dataset.model;note=b.dataset.note;g=+b.dataset.g;const list=b.dataset.variants.split('|').filter(Boolean);variant=list[0]||'';$('#version-field').hidden=!list.length;version.replaceChildren(...list.map(v=>new Option(v,v)));render();$('#tu-van').scrollIntoView({behavior:'smooth',block:'start'})}));
version.addEventListener('change',()=>{variant=version.value;render()});
$('#province').addEventListener('change',e=>{$('#dealer-link').href=DEALER+(e.target.value?'?tinh='+e.target.value:'')});
filterCars();render();
