const $=s=>document.querySelector(s);let model='',note='',tab='all',g=0,n=0,img='';
const cars=[...document.querySelectorAll('.car')],search=$('#model-search'),tabs=$('.kg-tabs'),grid=$('#car-grid');
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
function filterCars(){const q=normalize(search.value);let c=0;cars.forEach(b=>{const ok=q?normalize(b.dataset.model+' '+b.dataset.variants).includes(q):tab==='all'||b.dataset.group===tab;b.hidden=!ok;c+=ok});$('#car-count').textContent=c?c+' dòng xe':'Chưa tìm thấy dòng xe này, gọi 1900 9365 để được tư vấn.';$('.carfooter').classList.toggle('empty',!c);grid.scrollLeft=0;document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(!q&&b.dataset.tab===tab)))}
// Khối giá theo xe: xe → nhóm giá → gói, giá và mã từng vị trí kính theo điều cần ưu tiên
const POS=['Kính lái','Sườn trước','Sườn sau, kính lưng','Kính nóc (tính riêng)'];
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
// Popup nhận tư vấn. Gửi như form #lead-form của 3m.365group.com.vn: POST /lead/submit (JSON, X-CSRF-TOKEN từ meta csrf-token).
// Chỉ gửi thật khi trang nằm trên 3m.365group.com.vn; bản preview không gửi, báo rõ là bản xem thử.
(function(){const lp=$('#lp'),bk=$('.lp-bk'),F=lp.querySelector('form'),err=lp.querySelector('.lp-err'),done=lp.querySelector('.lp-done');
const K='lp3m-vinfast',DAY=864e5,T0=Date.now();let act=0,opener=null,y=0;const LIVE=location.hostname==='3m.365group.com.vn'||window.__leadTest;
const seen=()=>{try{return Date.now()-(+localStorage.getItem(K)||0)<DAY}catch(e){return false}},mark=()=>{try{localStorage.setItem(K,Date.now())}catch(e){}};
['click','input','keydown'].forEach(t=>$('#xe').addEventListener(t,()=>{act=Date.now()},true));
const busy=()=>Date.now()-act<4000||/^(INPUT|SELECT|TEXTAREA)$/.test((document.activeElement||{}).tagName||'');
function vv(){const v=window.visualViewport;lp.style.bottom=v&&matchMedia('(max-width:600px)').matches?Math.max(0,innerHeight-v.height-v.offsetTop)+'px':''}
function show(from){if(!lp.hidden)return;mark();opener=from||document.activeElement;
lp.querySelector('.lp-ctx').textContent=$('.kg .for').textContent+' · '+$('#result-title').textContent+' · '+$('.kg-price').textContent;
F.car_model.value=$('.kg .for').textContent;err.hidden=true;F.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));done.hidden=true;F.hidden=false;
y=scrollY;document.body.style.top=-y+'px';document.documentElement.classList.add('lp-open');lp.hidden=bk.hidden=false;vv();
requestAnimationFrame(()=>{lp.classList.add('on');bk.classList.add('on')});setTimeout(()=>(matchMedia('(pointer:coarse)').matches?lp:F.full_name).focus({preventScroll:true}),60)}
function close(){if(lp.hidden)return;lp.classList.remove('on');bk.classList.remove('on');lp.hidden=bk.hidden=true;document.documentElement.classList.remove('lp-open');document.body.style.top='';scrollTo({top:y,behavior:'instant'});opener&&opener.focus&&opener.focus({preventScroll:true})}
lp.querySelector('.lp-x').onclick=close;bk.onclick=close;
document.addEventListener('keydown',e=>{if(lp.hidden)return;if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='Tab'){const f=[...lp.querySelectorAll('button,input:not(.lp-hp),select,a[href]')].filter(x=>x.offsetParent),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
if(window.visualViewport){visualViewport.addEventListener('resize',vv);visualViewport.addEventListener('scroll',vv)}
lp.addEventListener('focusin',e=>{if(e.target.matches('input,select'))setTimeout(()=>e.target.scrollIntoView({block:'nearest'}),250)});
$('.kg-cta').addEventListener('click',e=>{e.preventDefault();show(e.currentTarget)});
document.querySelectorAll('a[href^="tel:"]').forEach(a=>a.addEventListener('click',mark));
F.addEventListener('submit',async e=>{e.preventDefault();const ph=F.phone.value.replace(/[^0-9+]/g,'');let m='';
let bad=null;F.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
if(!F.full_name.value.trim()){m='Vui lòng nhập họ tên.';bad=F.full_name}else if(!/^(\+?84|0)\d{9}$/.test(ph)){m='Vui lòng nhập số điện thoại hợp lệ.';bad=F.phone}else if(!F.province.value){m='Vui lòng chọn khu vực.';bad=F.province}
if(m){err.textContent=m;err.hidden=false;bad.setAttribute('aria-invalid','true');bad.focus({preventScroll:true});bad.scrollIntoView({block:'nearest'});return}err.hidden=true;
const ok=(t,pv)=>{F.hidden=true;done.textContent=t;done.classList.toggle('pv',!!pv);done.hidden=false;done.focus&&done.setAttribute('tabindex','-1');done.focus()};
if(!LIVE){ok('Đây là bản xem thử nên thông tin chưa được gửi. Quý khách vui lòng gọi hotline 1900 9365 để được tư vấn.',1);return}
const btn=F.querySelector('.lp-sub');btn.disabled=true;btn.textContent='Đang gửi...';
const body={full_name:F.full_name.value.trim(),phone:F.phone.value.trim(),service:'phim',product_interest:'Phim cách nhiệt 3M',notes:'Trang phim 3M '+BRAND+': '+lp.querySelector('.lp-ctx').textContent,type:'consultation',form:'quick_3m',car_brand:BRAND,car_model:F.car_model.value.trim(),car_year:'',province:F.province.value,preferred_date:'',contact_via:'call',website:F.website.value};
try{const r=await fetch('/lead/submit',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-CSRF-TOKEN':(document.querySelector('meta[name="csrf-token"]')||{}).content||''},body:JSON.stringify(body)});const d=await r.json().catch(()=>({}));
if(r.ok&&d.success===true)ok('365 Group sẽ liên hệ lại quý khách trong thời gian sớm nhất.');else{err.textContent=r.status===422?Object.values(d.errors||{}).map(x=>x[0]).join(' '):'Chưa gửi được, vui lòng gọi hotline 1900 9365.';err.hidden=false}}
catch(x){err.textContent='Không kết nối được máy chủ, vui lòng gọi hotline 1900 9365.';err.hidden=false}finally{btn.disabled=false;btn.textContent='Gửi yêu cầu tư vấn'}});
// Tự mở theo cách trang phim 3M: khối giá được xem ít nhất 5 giây rồi cuộn qua, ở trang hơn 20 giây; tối đa 1 lần trong 24 giờ; ?popup=1 để xem lại.
if(/[?&]popup=1/.test(location.search)){try{localStorage.removeItem(K)}catch(e){}setTimeout(()=>show(),300)}
else if('IntersectionObserver'in window){const pr=$('#gia');let vis=false,t=0;new IntersectionObserver(e=>{vis=e[0].isIntersecting},{threshold:.3}).observe(pr);
const iv=setInterval(()=>{if(document.hidden)return;if(vis)t++;else if(t>=5&&pr.getBoundingClientRect().bottom<innerHeight*.3&&Date.now()-T0>2e4&&!busy()){clearInterval(iv);if(!seen())show()}},1000)}})();
