const $=s=>document.querySelector(s);let model='',note='',tab='all',variant='',g=0,n=0;
const cars=[...document.querySelectorAll('.car')],search=$('#model-search'),version=$('#version');
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
function filterCars(){const q=normalize(search.value);let c=0;cars.forEach(b=>{const ok=q?normalize(b.dataset.model+' '+b.dataset.variants).includes(q):tab==='all'||b.dataset.group===tab;b.hidden=!ok;c+=ok});$('#car-count').textContent=c?c+' dòng xe':'Chưa tìm thấy dòng xe này, gọi 1900 9365 để được tư vấn.';document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(!q&&b.dataset.tab===tab)))}
// Khối giá theo xe: xe → nhóm giá → giá và mã từng vị trí kính theo điều cần ưu tiên
function render(){[...$('.needs').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n));const x=N[n];
$('.for').textContent=BRAND+' '+(variant||model);$('.gr').textContent='Nhóm giá '+GN[g];
$('.gn').textContent=note+' Kính nóc tính riêng: trần kính toàn cảnh bằng giá một kính lái, cửa sổ trời nhỏ bằng giá một kính sườn.';
$('.same').textContent='Cùng nhóm giá: '+cars.filter(b=>+b.dataset.g===g).map(b=>b.dataset.model).join(', ')+'.';
$('#result-title').textContent=x[1];$('.price').textContent=x[2][g];
$('.codes tbody').innerHTML=x[4].map((c,k)=>'<tr><th scope="row">'+['Kính lái','Sườn trước','Sườn sau, kính lưng','Kính nóc (nếu có)'][k]+'</th><td><b>'+c[0]+'</b></td><td>'+c[1]+'%</td><td>'+c[2]+'%</td></tr>').join('')}
function pickCar(b,scroll){cars.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));model=b.dataset.model;note=b.dataset.note;g=+b.dataset.g;const list=b.dataset.variants.split('|').filter(Boolean);variant=list[0]||'';$('#version-field').hidden=!list.length;version.replaceChildren(...list.map(v=>new Option(v,v)));render();if(scroll)$('#gia').scrollIntoView({behavior:'smooth',block:'nearest'})}
N.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.textContent=x[0];b.addEventListener('click',()=>{n=i;render()});$('.needs').append(b)});
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.tab;search.value='';filterCars()}));search.addEventListener('input',filterCars);
cars.forEach(b=>b.addEventListener('click',()=>pickCar(b,true)));
version.addEventListener('change',()=>{variant=version.value;render()});
$('#province').addEventListener('change',e=>{$('#dealer-link').href=DEALER+(e.target.value?'?tinh='+e.target.value:'')});
filterCars();pickCar(cars.find(b=>b.dataset.model===DEF)||cars[0],false);
