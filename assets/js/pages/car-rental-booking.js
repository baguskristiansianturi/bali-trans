(function(){
'use strict';
const $=id=>document.getElementById(id),params=new URLSearchParams(location.search);
const money=n=>'Rp '+Math.round(n).toLocaleString('id-ID');
const safe=(v,fallback='')=>v==null||v===''?fallback:String(v);
const selectedPassengers=Number(params.get('passengers')||0);
const vehicle={
 name:safe(params.get('vehicleName'),'Toyota Avanza'),
 category:safe(params.get('category'),'Kendaraan pilihan'),
 seats:Number(params.get('seats')||6),
 price:Number(params.get('price')||450000),
 image:safe(params.get('image'),'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=480&q=80')
};
if(!Number.isFinite(vehicle.price)||vehicle.price<=0)vehicle.price=450000;
$('vehicleName').textContent=vehicle.name;$('vehicleCategory').textContent=vehicle.category.toUpperCase();
$('vehicleMeta').textContent=(selectedPassengers?selectedPassengers+' penumpang dipilih · ':'Kapasitas hingga ')+vehicle.seats+' · Harga per hari';$('vehicleImage').src=vehicle.image;
$('summaryVehicleImage').src=vehicle.image;$('summaryVehicleName').textContent=vehicle.name;$('summaryVehicleCapacity').textContent=(selectedPassengers?selectedPassengers+' penumpang dipilih · ':'Kapasitas ')+vehicle.seats+' penumpang';
$('termsVehicleImage').src=vehicle.image;$('termsVehicleName').textContent=vehicle.name;
$('changeVehicle').addEventListener('click',()=>location.href='./sewa-mobil-bali.html#fleet');
$('checkoutBack').href='./sewa-mobil-bali.html#fleet';

const today=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
const pickupDate=$('pickupDate'),returnDate=$('returnDate'),pickupTime=$('pickupTime'),returnTime=$('returnTime');
pickupDate.min=today();returnDate.min=today();
pickupDate.value=params.get('start')||params.get('pickupDate')||'';
returnDate.value=params.get('end')||params.get('returnDate')||'';
$('pickupLocation').value=params.get('location')||'';
if(!pickupTime.value)pickupTime.value='09:00';
if(!returnTime.value)returnTime.value='09:00';
pickupDate.addEventListener('change',()=>{returnDate.min=pickupDate.value||today();if(returnDate.value&&returnDate.value<pickupDate.value)returnDate.value='';});
function dateTime(date,time){if(!date||!time)return null;const a=date.split('-').map(Number),b=time.split(':').map(Number);return new Date(a[0],a[1]-1,a[2],b[0],b[1],0,0);}
function getDuration(){
 const start=dateTime(pickupDate.value,pickupTime.value),end=dateTime(returnDate.value,returnTime.value);
 if(!start||!end||end<=start)return null;
 const hours=(end-start)/3600000;
 return {hours,days:Math.max(1,Math.ceil(hours/24)),start,end};
}
function formatDate(date,time){if(!date)return '—';const d=new Date(date+'T00:00:00');return new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short',year:'numeric'}).format(d)+(time?' · '+time:'');}
function method(){return document.querySelector('input[name="paymentMethod"]:checked')?.value||'onsite';}
const methodNames={onsite:'Bayar di lokasi',card:'Kartu kredit / debit',bank:'Transfer bank',va:'Virtual account',qris:'QRIS'};
let booking={duration:null,total:0,method:'onsite'};
function updateSummary(){
 const duration=getDuration();booking.duration=duration;
 const days=duration?duration.days:1,total=vehicle.price*days;booking.total=total;booking.method=method();
 $('summarySchedule').textContent=formatDate(pickupDate.value,pickupTime.value)+' – '+formatDate(returnDate.value,returnTime.value);
 $('summaryDuration').textContent=duration?days+' hari ('+Math.ceil(duration.hours)+' jam)':'Periksa jadwal';
 $('summaryLocation').textContent=$('pickupLocation').value.trim()||'—';
 $('summaryCustomer').textContent=$('customerName').value.trim()||'—';
 $('summaryPhone').textContent=$('customerPhone').value.trim()||'—';
 $('pricePerDay').textContent=money(vehicle.price);$('priceDuration').textContent=days+' hari';$('bookingTotal').textContent=money(total);
 $('termsVehicleDates').textContent=formatDate(pickupDate.value,pickupTime.value)+' – '+formatDate(returnDate.value,returnTime.value);
 $('termsVehicleLocation').textContent=$('pickupLocation').value.trim()||'Lokasi belum diisi';
 $('termsTotal').textContent=money(total);$('termsPaymentMethod').textContent=methodNames[booking.method];
 $('finalTotal').textContent=money(total);$('finalMethod').textContent=methodNames[booking.method];
}
['input','change'].forEach(eventName=>{
 ['pickupDate','pickupTime','returnDate','returnTime','pickupLocation','customerName','customerEmail','customerPhone'].forEach(id=>$(id).addEventListener(eventName,updateSummary));
});
document.querySelectorAll('input[name="paymentMethod"]').forEach(input=>input.addEventListener('change',()=>{
 document.querySelectorAll('.payment-card').forEach(card=>card.classList.toggle('is-selected',card.querySelector('input').checked));updateSummary();
}));
function stage(n){
 document.querySelectorAll('.checkout-stage').forEach(el=>{const active=Number(el.dataset.stage)===n;el.hidden=!active;el.classList.toggle('is-visible',active)});
 document.querySelectorAll('[data-progress]').forEach(el=>{const step=Number(el.dataset.progress);el.classList.toggle('is-active',step===n||step===Math.min(n,3));el.classList.toggle('is-done',step<n)});
 window.scrollTo({top:0,behavior:'smooth'});
}
function validateDetails(){
 const required=['pickupDate','pickupTime','returnDate','returnTime','pickupLocation','customerName','customerEmail','customerPhone'];
 for(const id of required){const el=$(id);if(!el.value.trim()){el.focus();el.reportValidity();return false;}}
 if(returnDate.value<pickupDate.value){returnDate.setCustomValidity('Tanggal selesai harus setelah atau sama dengan tanggal mulai.');returnDate.reportValidity();returnDate.setCustomValidity('');return false;}
 const duration=getDuration();if(!duration){returnTime.focus();returnTime.setCustomValidity('Waktu selesai harus setelah waktu mulai.');returnTime.reportValidity();returnTime.setCustomValidity('');return false;}
 const email=$('customerEmail').value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){$('customerEmail').setCustomValidity('Masukkan alamat email yang valid.');$('customerEmail').reportValidity();$('customerEmail').setCustomValidity('');return false;}\n const phone=$('customerPhone').value.replace(/[\s()-]/g,'');if(!/^\+?[0-9]{8,16}$/.test(phone)){$('customerPhone').setCustomValidity('Masukkan nomor WhatsApp yang valid.');$('customerPhone').reportValidity();$('customerPhone').setCustomValidity('');return false;}
 return true;
}
$('rentalBookingForm').addEventListener('submit',e=>{e.preventDefault();if(!validateDetails())return;updateSummary();stage(2)});
document.querySelectorAll('[data-edit="1"]').forEach(b=>b.addEventListener('click',()=>stage(1)));
document.querySelectorAll('[data-edit="2"]').forEach(b=>b.addEventListener('click',()=>stage(2)));
document.querySelectorAll('[data-back]').forEach(b=>b.addEventListener('click',()=>stage(Number(b.dataset.back))));
$('toTerms').addEventListener('click',()=>{updateSummary();stage(3)});
$('acceptTerms').addEventListener('change',()=>{$('continuePayment').disabled=!$('acceptTerms').checked;$('termsError').hidden=$('acceptTerms').checked;});
$('continuePayment').addEventListener('click',()=>{
 if(!$('acceptTerms').checked){$('termsError').hidden=false;$('acceptTerms').focus();return;}
 updateSummary();const selected=booking.method;
 $('finalMethod').textContent=methodNames[selected];
 if(selected==='onsite'){
  $('finalPaymentTitle').textContent='Pembayaran di lokasi';
  $('finalPaymentDescription').textContent='Anda memilih untuk membayar langsung saat layanan berlangsung.';
  $('onsiteNotice').hidden=false;$('gatewayNotice').hidden=true;$('finalPaymentIcon').textContent='✓';$('finishBooking').textContent='Konfirmasi pemesanan';
 }else{
  $('finalPaymentTitle').textContent='Lanjutkan pembayaran online';
  $('finalPaymentDescription').textContent='Metode pembayaran pilihan Anda sudah tercatat pada rancangan pemesanan.';
  $('onsiteNotice').hidden=true;$('gatewayNotice').hidden=false;$('finalPaymentIcon').textContent='⌑';$('finishBooking').textContent='Simulasikan pembayaran berhasil';
 }
 const payload={
  service:'car-rental',vehicle:{name:vehicle.name,category:vehicle.category,seats:vehicle.seats,pricePerDay:vehicle.price},
  pickup:{date:pickupDate.value,time:pickupTime.value,location:$('pickupLocation').value.trim()},
  return:{date:returnDate.value,time:returnTime.value},durationDays:booking.duration.days,
  customer:{name:$('customerName').value.trim(),email:$('customerEmail').value.trim(),whatsapp:$('customerPhone').value.trim()},
  paymentMethod:selected,total:booking.total,currency:'IDR',termsAccepted:true,
  status:'frontend-preview-not-submitted'
 };
 window.BALI_TRANS_BOOKING_DRAFT=payload;
 window.dispatchEvent(new CustomEvent('bali-trans:booking-ready',{detail:payload}));
 stage(4);
});
$('finishBooking').addEventListener('click',()=>{
 const isOnline=booking.method!=='onsite';
 const ref='BT-DEMO-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,7).toUpperCase();
 if(window.BALI_TRANS_BOOKING_DRAFT){
  window.BALI_TRANS_BOOKING_DRAFT.status='simulated-success';
  window.BALI_TRANS_BOOKING_DRAFT.demoReference=ref;
  window.BALI_TRANS_BOOKING_DRAFT.paymentStatus=isOnline?'simulated-paid':'pay-at-location';
 }
 $('successReference').textContent=ref;
 $('successAmount').textContent=money(booking.total);
 $('successPayment').textContent=isOnline?'Pembayaran berhasil (simulasi)':'Bayar di lokasi · Tanpa deposit';
 $('successStatus').textContent=isOnline?'LUNAS · SIMULASI':'PESANAN · SIMULASI';
 $('successTitle').textContent=isOnline?'Pembayaran berhasil!':'Pemesanan berhasil disiapkan!';
 $('successDescription').textContent=isOnline
  ?'Alur pembayaran berhasil diselesaikan dalam mode simulasi. Tidak ada dana yang ditarik.'
  :'Permintaan pemesanan berhasil diselesaikan dalam mode simulasi. Pembayaran dilakukan langsung saat layanan berlangsung.';
 $('successIcon').textContent='✓';
 const customer={name:$('customerName').value.trim(),email:$('customerEmail').value.trim(),phone:$('customerPhone').value.trim()};
 const order={
  id:ref,invoiceNumber:'INV-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,6).toUpperCase(),
  service:'Sewa Mobil',serviceType:'car-rental',vehicle:{name:vehicle.name,category:vehicle.category,seats:vehicle.seats,image:vehicle.image,pricePerDay:vehicle.price},
  pickup:{date:pickupDate.value,time:pickupTime.value,location:$('pickupLocation').value.trim()},
  return:{date:returnDate.value,time:returnTime.value},durationDays:booking.duration.days,
  customer,method:booking.method,total:booking.total,currency:'IDR',status:isOnline?'Menunggu verifikasi':'Menunggu layanan',
  paymentStatus:isOnline?'Menunggu konfirmasi':'Bayar di lokasi',createdAt:new Date().toISOString(),
  demo:true,termsAccepted:true
 };
 try{
  const accountKey='baliTransMemberAccount',ordersKey='baliTransMemberOrders';
  localStorage.setItem(accountKey,JSON.stringify({name:customer.name,email:customer.email,phone:customer.phone,createdAt:new Date().toISOString()}));
  const orders=JSON.parse(localStorage.getItem(ordersKey)||'[]');orders.unshift(order);localStorage.setItem(ordersKey,JSON.stringify(orders));
 }catch(err){console.warn('Member demo storage unavailable',err);}
 window.BALI_TRANS_BOOKING_DRAFT=Object.assign({},window.BALI_TRANS_BOOKING_DRAFT||{},order);
 $('openMemberArea').href='./member-area.html?order='+encodeURIComponent(order.id);
 $('memberRedirectNote').textContent='Membuka Member Area secara otomatis dalam 3 detik…';
 stage(5);
 window.setTimeout(()=>{location.href='./member-area.html?order='+encodeURIComponent(order.id);},3000);
});
updateSummary();
})();