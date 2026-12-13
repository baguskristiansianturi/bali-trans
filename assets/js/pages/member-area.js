(function(){
'use strict';
const $=id=>document.getElementById(id),accountKey='baliTransMemberAccount',ordersKey='baliTransMemberOrders';
const money=n=>'Rp '+Number(n||0).toLocaleString('id-ID');
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'null')||fallback}catch{return fallback}};
let account=read(accountKey,null),orders=read(ordersKey,[]);
const params=new URLSearchParams(location.search);
if(!account){account={name:'Tamu Bali Trans',email:'',phone:''};$('memberToast').textContent='Belum ada akun demo di perangkat ini. Mulai dari pemesanan untuk membuat akun.';}
const initials=(account.name||'M').trim().charAt(0).toUpperCase();
$('memberName').textContent=account.name||'Member';$('memberEmail').textContent=account.email||'Email belum terdaftar';$('memberAvatar').textContent=initials;$('profileAvatar').textContent=initials;
$('profileName').value=account.name||'';$('profileEmail').value=account.email||'';$('profilePhone').value=account.phone||'';
const fmtDate=s=>s?new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short',year:'numeric'}).format(new Date(s+'T00:00:00')):'—';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(message){const el=$('memberToast');el.textContent=message;el.classList.add('is-visible');setTimeout(()=>el.classList.remove('is-visible'),2600);}
function persist(){try{localStorage.setItem(ordersKey,JSON.stringify(orders));return true}catch{toast('Penyimpanan browser penuh. Data belum dapat disimpan.');return false;}}
function renderOrders(){
 const filter=$('orderFilter').value,shown=orders.filter(o=>filter==='all'||o.serviceType===filter);
 $('totalOrders').textContent=orders.length;$('pendingOrders').textContent=orders.filter(o=>/Menunggu/.test(o.status||'')).length;$('invoiceCount').textContent=orders.length;
 $('ordersList').innerHTML=shown.map(o=>{
  const paid=o.paymentStatus==='Terkonfirmasi';const date=fmtDate(o.pickup?.date||o.activityDate||o.createdAt?.slice(0,10));
  const service=o.service||'Layanan perjalanan';const desc=o.vehicle?.name||o.packageName||o.ticketName||'Detail layanan';
  return '<article class="order-card"><div class="order-card-top"><div class="order-service"><span class="service-icon">▤</span><div><small>'+esc(o.invoiceNumber||o.id)+'</small><strong>'+esc(service)+' · '+esc(desc)+'</strong><p>'+date+' · '+esc(o.durationDays?o.durationDays+' hari':'Pesanan layanan')+'</p></div></div><span class="status-pill '+(paid?'is-paid':'')+'">'+esc(o.status||'Menunggu konfirmasi')+'</span></div><div class="order-card-details"><div><span>Lokasi / tujuan</span><strong>'+esc(o.pickup?.location||o.destination||'Akan diinformasikan')+'</strong></div><div><span>Metode pembayaran</span><strong>'+esc(({onsite:'Bayar di lokasi',card:'Kartu kredit/debit',bank:'Transfer bank',va:'Virtual account',qris:'QRIS'})[o.method]||o.method||'—')+'</strong></div><div><span>Status pembayaran</span><strong>'+esc(o.paymentStatus||'Menunggu pembayaran')+'</strong></div></div><div class="order-card-bottom"><div class="order-total"><small>Total pesanan</small><strong>'+money(o.total)+'</strong></div><div class="order-actions"><button class="outline-action" data-invoice="'+esc(o.id)+'">Lihat invoice</button><button class="outline-action" data-confirm="'+esc(o.id)+'">Konfirmasi pembayaran</button></div></div></article>';
 }).join('');
 $('emptyOrders').hidden=shown.length>0;$('ordersList').hidden=shown.length===0;
}
function activate(view){
 document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('is-active',b.dataset.view===view));
 document.querySelectorAll('[data-panel]').forEach(p=>p.classList.toggle('is-active',p.dataset.panel===view));
 if(view==='confirmation')populateConfirmation();
}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>activate(b.dataset.view)));
$('orderFilter').addEventListener('change',renderOrders);
function populateConfirmation(){
 const select=$('confirmOrder'),previous=select.value;select.innerHTML=orders.map(o=>'<option value="'+esc(o.id)+'">'+esc(o.invoiceNumber||o.id)+' · '+esc(o.service||'Pesanan')+' · '+money(o.total)+'</option>').join('');
 if(previous&&orders.some(o=>o.id===previous))select.value=previous;
 if(!orders.length){select.innerHTML='<option value="">Belum ada invoice</option>';$('selectedInvoice').innerHTML='Belum ada pesanan yang dapat dikonfirmasi.';return;}
 const order=orders.find(o=>o.id===select.value)||orders[0];select.value=order.id;
 $('selectedInvoice').innerHTML='Invoice terpilih<strong>'+esc(order.invoiceNumber||order.id)+'</strong><span>'+esc(order.service||'Pesanan')+' · '+money(order.total)+'</span>';
}
$('confirmOrder').addEventListener('change',populateConfirmation);
let proofData='';
$('paymentProof').addEventListener('change',()=>{
 const file=$('paymentProof').files?.[0];proofData='';
 if(!file){$('proofPreview').hidden=true;return;}
 if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>5*1024*1024){toast('Pilih gambar JPG, PNG, atau WebP maksimal 5 MB.');$('paymentProof').value='';return;}
 const reader=new FileReader();reader.onload=()=>{const image=new Image();image.onload=()=>{const scale=Math.min(1,1400/Math.max(image.width,image.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);proofData=canvas.toDataURL('image/jpeg',.72);$('proofPreview').src=proofData;$('proofPreview').hidden=false;};image.src=String(reader.result||'');};reader.readAsDataURL(file);
});
$('confirmationForm').addEventListener('submit',e=>{
 e.preventDefault();const order=orders.find(o=>o.id===$('confirmOrder').value);
 if(!order){toast('Pilih invoice terlebih dahulu.');return;}
 if(!proofData){toast('Unggah screenshot bukti pembayaran.');return;}
 order.confirmation={senderName:$('senderName').value.trim(),transferDate:$('transferDate').value,transferReference:$('transferReference').value.trim(),proofImage:proofData,submittedAt:new Date().toISOString(),status:'Menunggu pemeriksaan'};
 order.status='Menunggu verifikasi pembayaran';order.paymentStatus='Konfirmasi dikirim';
 if(persist()){renderOrders();populateConfirmation();toast('Konfirmasi pembayaran tersimpan di Member Area.');$('confirmationForm').reset();proofData='';$('proofPreview').hidden=true;}
});
function openInvoice(id){
 const o=orders.find(x=>x.id===id);if(!o)return;
 $('invoiceNumber').textContent=o.invoiceNumber||o.id;$('invoiceTotal').textContent=money(o.total);
 const rows=[['Nama pemesan',o.customer?.name||account.name],['Email',o.customer?.email||account.email],['Layanan',o.service],['Kendaraan / detail',o.vehicle?.name||o.packageName||o.ticketName||'—'],['Tanggal mulai',fmtDate(o.pickup?.date||o.activityDate)],['Tanggal selesai',fmtDate(o.return?.date)],['Lokasi',o.pickup?.location||o.destination||'—'],['Durasi',o.durationDays?o.durationDays+' hari':'—'],['Metode pembayaran',o.method||'—'],['Status',o.status||'Menunggu konfirmasi']];
 $('invoiceDetails').innerHTML=rows.map(r=>'<div class="invoice-line"><span>'+esc(r[0])+'</span><strong>'+esc(r[1])+'</strong></div>').join('');$('invoiceModal').hidden=false;
}
document.addEventListener('click',e=>{
 const inv=e.target.closest('[data-invoice]'),conf=e.target.closest('[data-confirm]');
 if(inv)openInvoice(inv.dataset.invoice);
 if(conf){activate('confirmation');$('confirmOrder').value=conf.dataset.confirm;populateConfirmation();}
 if(e.target.closest('[data-close-invoice]'))$('invoiceModal').hidden=true;
});
$('printInvoice').addEventListener('click',()=>window.print());
$('transferDate').value=new Date().toISOString().slice(0,10);
renderOrders();populateConfirmation();
if(params.get('section')==='confirm'){activate('confirmation');if(params.get('order')){$('confirmOrder').value=params.get('order');populateConfirmation();}}
else if(params.get('order')){const match=orders.find(o=>o.id===params.get('order'));if(match)toast('Pesanan '+(match.invoiceNumber||match.id)+' telah masuk ke akun Anda.');}
})();