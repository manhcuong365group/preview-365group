(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// Sơ đồ kính: bấm/Enter/Space trên vùng kính hoặc nút vị trí
const tabs=$('.pick-tabs');if(tabs)tabs.hidden=false;
const show=pos=>{$$('.pick').forEach(p=>p.classList.toggle('on',p.dataset.pos===pos));$$('.zone,.ptab').forEach(z=>{const on=z.dataset.pos===pos;z.classList.toggle('on',on);z.setAttribute('aria-pressed',on)})};
$$('.zone,.ptab').forEach(z=>{z.addEventListener('click',()=>show(z.dataset.pos));if(z.classList.contains('zone'))z.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(z.dataset.pos)}})});
show('wind');
// Lọc bảng 12 mã
$$('.filter').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.filter;$$('.filter').forEach(q=>{q.classList.toggle('on',q===b);q.setAttribute('aria-pressed',q===b)});
$$('.codes tbody tr:not(.group-row)').forEach(r=>{r.hidden=!(v==='all'||r.dataset.line===v||r.dataset.pos.split(' ').includes(v))});
$$('.codes .group-row').forEach(g=>{g.hidden=!$$(`.codes tbody tr[data-line="${g.dataset.line}"]:not(.group-row)`).some(r=>!r.hidden)})}));
// Popup tư vấn (preview: không gửi lead)
const d=$('#lead'),f=$('#lead-form'),m=$('#form-msg');let opener=null;
$$('[data-open-form]').forEach(b=>b.addEventListener('click',()=>{opener=b;m.textContent='';m.className='form-msg';d.showModal()}));
$('[data-close-form]').addEventListener('click',()=>d.close());
d.addEventListener('click',e=>{if(e.target===d)d.close()});
d.addEventListener('close',()=>{if(opener)opener.focus()});
f.addEventListener('submit',e=>{e.preventDefault();m.className='form-msg';let bad=[];
$$('[required]',f).forEach(x=>{const empty=!x.value.trim();x.classList.toggle('invalid',empty);x.setAttribute('aria-invalid',empty);if(empty)bad.push(x)});
const p=f.elements.phone,digits=p.value.replace(/[\s.\-]/g,'');
if(p.value.trim()&&!/^(0\d{9}|\+84\d{9})$/.test(digits)){p.classList.add('invalid');p.setAttribute('aria-invalid','true');m.textContent='Số điện thoại chưa đúng. Hãy nhập 10 số, ví dụ 090 123 4567.';p.focus();return}
if(bad.length){m.textContent='Vui lòng điền đủ họ tên, số điện thoại, khu vực và đời xe.';bad[0].focus();return}
m.className='form-msg ok';m.textContent='Đã nhận thông tin (bản xem trước, chưa gửi đi).'});
})();
