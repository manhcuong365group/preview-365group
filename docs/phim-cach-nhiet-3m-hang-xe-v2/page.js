const $=s=>document.querySelector(s);let model='',note='',tab='all',g=0,n=0,img='';
const cars=[...document.querySelectorAll('.car')],search=$('#model-search'),tabs=$('.kg-tabs'),grid=$('#car-grid');
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
function filterCars(){const q=normalize(search.value);let c=0;cars.forEach(b=>{const ok=q?normalize(b.dataset.model+' '+b.dataset.variants).includes(q):tab==='all'||b.dataset.group===tab;b.hidden=!ok;c+=ok});$('#car-count').textContent=c?c+' dòng xe':'Chưa tìm thấy dòng xe này, gọi 1900 9365 để được tư vấn.';$('.carfooter').classList.toggle('empty',!c);grid.scrollLeft=0;document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(!q&&b.dataset.tab===tab)))}
// Khối giá theo xe: xe → nhóm giá → gói, giá và mã từng vị trí kính theo điều cần ưu tiên
const POS=['Kính lái','Sườn trước','Sườn sau, kính lưng','Kính nóc (nếu có)'];
function tabHint(){tabs.classList.toggle('more',tabs.scrollLeft+tabs.clientWidth<tabs.scrollWidth-2);tabs.classList.toggle('more-l',tabs.scrollLeft>2)}
function render(){const bs=[...tabs.children];bs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));const x=N[n],b=bs[n];
if(tabs.scrollWidth>tabs.clientWidth)tabs.scrollTo({left:b.offsetLeft-(tabs.clientWidth-b.offsetWidth)/2,behavior:'smooth'});
$('#kg-img').src=img;$('#kg-img').alt=BRAND+' '+model;
$('.kg .for').textContent=BRAND+' '+model;$('.kg .gr').textContent='Nhóm giá '+GN[g];$('.kg .gn').textContent=note;
$('#result-title').textContent=x[1];$('.kg-price').textContent=x[2][g];
$('.kg-specs').innerHTML=x[4].map((c,k)=>'<div class="kg-sp"><span class="kg-pos">'+POS[k]+'</span><b>'+c[0]+'</b><span>Sáng '+c[1]+'%</span><span>Cản nhiệt (TSER) '+c[2]+'%</span></div>').join('')}
function pickCar(b,scroll){cars.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));model=b.dataset.model;note=b.dataset.note;g=+b.dataset.g;img=b.querySelector('img').getAttribute('src').replace(/\.webp$/,'-800.webp');render();if(grid.scrollWidth>grid.clientWidth){const l=b.offsetLeft-grid.offsetLeft,r=l+b.offsetWidth;if(l<grid.scrollLeft||r>grid.scrollLeft+grid.clientWidth)grid.scrollTo({left:l-14,behavior:scroll?'smooth':'auto'})}
if(scroll){const k=$('#gia').getBoundingClientRect();if(k.top>innerHeight-120||k.bottom<80)$('#gia').scrollIntoView({behavior:'smooth',block:'start'})}}
N.forEach((x,i)=>{const b=document.createElement('button');b.type='button';b.textContent=x[0];b.addEventListener('click',()=>{n=i;render()});tabs.append(b)});
tabs.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const f=[...tabs.children].indexOf(document.activeElement);n=((f<0?n:f)+d+N.length)%N.length;render();tabs.children[n].focus()});
tabs.addEventListener('scroll',tabHint,{passive:true});addEventListener('resize',tabHint);
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.tab;search.value='';filterCars()}));search.addEventListener('input',filterCars);
cars.forEach(b=>b.addEventListener('click',()=>pickCar(b,true)));
$('#province').addEventListener('change',e=>{$('#dealer-link').href=DEALER+(e.target.value?'?tinh='+e.target.value:'')});
filterCars();pickCar(cars.find(b=>b.dataset.model===DEF)||cars[0],false);tabHint();
