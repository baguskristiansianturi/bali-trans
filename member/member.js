(()=>{'use strict';
const API=location.origin+'/api/v1';let csrfToken='';
const $=id=>document.getElementById(id);const publicProducts=new Map();
const request=async(path,method='GET',body,extraHeaders={})=>{const headers={...extraHeaders};if(body!==undefined)headers['Content-Type']='application/json';if(method!=='GET'&&csrfToken)headers['X-CSRF-Token']=csrfToken;const r=await fetch(API+path,{method,credentials:'include',headers,body:body===undefined?undefined:JSON.stringify(body)});const token=r.headers.get('X-CSRF-Token');if(token)csrfToken=token;if(r.status===204)return null;const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Permintaan gagal');return d};
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const showAccount=d=>{document.querySelector('.member-intro')?.classList.add('hidden');activateMemberView(location.hash.slice(1)||'overview',false);$('authPanel').classList.add('hidden');$('accountPanel').classList.remove('hidden');$('memberName').textContent=d.full_name;$('memberEmail').textContent=d.email||d.phone||'Nomor WhatsApp terdaftar';$('memberCountry').textContent=d.country_code?(new Intl.DisplayNames(['id'],{type:'region'}).of(d.country_code)||d.country_code):'Belum diisi';$('memberLanguage').textContent=d.preferred_language||'id';const pf=$('profileForm');if(pf){pf.elements.full_name.value=d.full_name||'';pf.elements.phone.value=d.phone||'';pf.elements.country_code.value=d.country_code||'';pf.elements.preferred_language.value=d.preferred_language||'id';$('profileEmail').value=d.email||''}loadWishlist();consumeWishlistIntent();loadItineraries();loadCart();loadBookings();loadInvoices();loadReviews();loadBookingCatalogue()};

function activateMemberView(view,updateHash=true){
 const allowed=['overview','wishlist','cart','bookings','reviews','invoices','planner','profile'];
 if(!allowed.includes(view))view='overview';
 if(view==='invoices')loadInvoices();
 if(view==='bookings')loadBookings();
 document.querySelectorAll('.tab-panel').forEach(panel=>panel.classList.toggle('hidden',panel.id!==view));
 document.querySelectorAll('.member-nav-item').forEach(button=>button.classList.toggle('active',button.dataset.view===view));
 if(updateHash&&location.hash!=='#'+view)history.replaceState(null,'','#'+view);
}
document.querySelectorAll('.member-nav-item,[data-view]').forEach(button=>button.addEventListener('click',()=>activateMemberView(button.dataset.view)));

const showAuth=()=>{document.querySelector('.member-intro')?.classList.remove('hidden');$('authPanel').classList.remove('hidden');$('accountPanel').classList.add('hidden')};
const load=async()=>{try{showAccount(await request('/member/me'))}catch{showAuth()}};
async function consumeWishlistIntent(){
 const params=new URLSearchParams(location.search),slug=String(params.get('wishlist')||'').trim(),title=String(params.get('wishlist_title')||slug).trim();
 if(!slug)return;
 const msg=$('wishlistMessage');if(msg)msg.textContent='Menyimpan pilihan ke Wishlist akun Anda…';
 activateMemberView('wishlist',false);
 try{
  const current=await request('/member/wishlist');
  const exists=(current.items||[]).some(item=>item.item_type==='product'&&item.item_ref===slug);
  if(!exists)await request('/member/wishlist','POST',{item_type:'product',item_ref:slug,title:title||slug});
  params.delete('wishlist');params.delete('wishlist_title');
  const query=params.toString();history.replaceState(null,'',location.pathname+(query?'?'+query:'')+'#wishlist');
  if(msg)msg.textContent=exists?'Produk ini sudah ada di Wishlist.':'Produk berhasil disimpan ke Wishlist.';
  await loadWishlist();
 }catch(error){if(msg)msg.textContent='Belum berhasil menyimpan Wishlist: '+error.message}
}
async function loadWishlist(){const box=$('wishlistItems');if(!box)return;box.replaceChildren(el('p','muted','Memuat…'));try{const d=await request('/member/wishlist');box.replaceChildren();if(!d.items.length){box.append(el('p','muted','Wishlist Anda masih kosong. Simpan aktivitas atau destinasi dari halaman katalog.'));return}d.items.forEach(item=>{const row=el('article','saved-item');const title=el('b','',item.title);const meta=el('small','',item.item_type+' · '+item.item_ref);const plan=el('button','secondary','Tambah ke itinerary');plan.type='button';plan.addEventListener('click',()=>{const picker=$('agendaPlan'),form=$('agendaForm');if(!picker?.value){$('agendaMessage').textContent='Buat dan pilih rencana perjalanan terlebih dahulu.';$('planner').scrollIntoView({behavior:'smooth'});return}form.elements.title.value=item.title||item.item_ref;form.elements.item_type.value=item.item_type||'activity';form.elements.item_ref.value=item.item_ref||'';form.elements.location.value='';form.scrollIntoView({behavior:'smooth',block:'center'});$('agendaMessage').textContent='Item Wishlist siap dimasukkan ke agenda. Atur tanggal dan waktunya.'});if(item.item_type==='product'){const cart=el('button','secondary','Tambah ke keranjang');cart.type='button';cart.addEventListener('click',async()=>{cart.disabled=true;try{await request('/member/cart','POST',{item_type:'product',item_ref:item.item_ref,quantity:1});cart.textContent='Masuk keranjang';loadCart()}catch(e){alert(e.message);cart.disabled=false}});row.append(cart)}const del=el('button','secondary','Hapus');del.type='button';del.addEventListener('click',async()=>{del.disabled=true;try{await request('/member/wishlist/'+encodeURIComponent(item.id),'DELETE');await loadWishlist()}catch(e){alert(e.message);del.disabled=false}});row.append(title,meta,plan,del);box.append(row)})}catch(e){box.replaceChildren(el('p','muted',e.message))}}
async function loadItineraries(){
 const box=$('itineraryItems');if(!box)return;
 box.replaceChildren(el('p','muted','Memuat rencana…'));
 try{
  const d=await request('/member/itineraries');box.replaceChildren();
  const picker=$('agendaPlan');
  if(picker){picker.replaceChildren(new Option('Pilih rencana perjalanan',''));d.items.forEach(plan=>picker.add(new Option(plan.name,plan.id)))}
  if(!d.items.length){box.append(el('p','muted','Belum ada rencana perjalanan. Buat rencana pertama Anda di atas.'));return}
  const money=(v,c='IDR')=>new Intl.NumberFormat('id-ID',{style:'currency',currency:c,maximumFractionDigits:0}).format(Number(v||0));
  for(const plan of d.items){
   const card=el('article','saved-item');card.append(el('b','',plan.name));
   const arrival=plan.arrival_at?String(plan.arrival_at).slice(0,10):'',departure=plan.departure_at?String(plan.departure_at).slice(0,10):'';
   card.append(el('small','',(arrival||'Tanggal tiba belum diatur')+' → '+(departure||'Tanggal pulang belum diatur')));
   card.append(el('small','',(plan.arrival_place||'Lokasi tiba belum diatur')+' · '+(plan.departure_place||'Lokasi pulang belum diatur')+' · '+plan.party_size+' orang'));
   card.append(el('small','', 'Anggaran rencana: '+money(plan.budget_amount,plan.currency)));
   const planActions=el('div','row-actions'),editPlan=el('button','secondary','Edit rencana'),deletePlan=el('button','secondary','Hapus rencana');
   editPlan.type='button';editPlan.addEventListener('click',()=>{const form=$('itineraryForm');form.dataset.planId=plan.id;form.elements.name.value=plan.name||'';form.elements.arrival_at.value=plan.arrival_at?new Date(plan.arrival_at).toISOString().slice(0,16):'';form.elements.departure_at.value=plan.departure_at?new Date(plan.departure_at).toISOString().slice(0,16):'';form.elements.arrival_place.value=plan.arrival_place||'';form.elements.departure_place.value=plan.departure_place||'';form.elements.party_size.value=plan.party_size||1;form.elements.budget_amount.value=plan.budget_amount||0;form.elements.notes.value=plan.notes||'';$('plannerMessage').textContent='Mode edit rencana: ubah detail lalu simpan.';form.scrollIntoView({behavior:'smooth',block:'center'})});
   deletePlan.type='button';deletePlan.addEventListener('click',async()=>{if(!confirm('Hapus rencana perjalanan beserta seluruh agendanya?'))return;try{await request('/member/itineraries/'+encodeURIComponent(plan.id),'DELETE');loadItineraries()}catch(err){alert(err.message)}});
   planActions.append(editPlan,deletePlan);card.append(planActions);
   const list=el('div','plan-items'),warnings=[],items=(await request('/member/itineraries/'+encodeURIComponent(plan.id)+'/items')).items||[];
   let estimated=0,dailyMinutes={};
   items.forEach(x=>{estimated+=Number(x.estimated_cost||0);if(x.day_date){dailyMinutes[x.day_date]=(dailyMinutes[x.day_date]||0)+Number(x.duration_minutes||0);if(arrival&&x.day_date<arrival||departure&&x.day_date>departure)warnings.push('Agenda '+x.title+' berada di luar rentang tanggal perjalanan.')}});
   const sorted=[...items].filter(x=>x.day_date&&x.starts_at).sort((a,b)=>(a.day_date+a.starts_at).localeCompare(b.day_date+b.starts_at));
   for(let i=0;i<sorted.length;i++){const a=sorted[i],mins=Number(a.duration_minutes||0),[h,m]=a.starts_at.split(':').map(Number),finish=a.ends_at?Number(a.ends_at.slice(0,2))*60+Number(a.ends_at.slice(3,5)):h*60+m+mins;
    if(a.ends_at&&finish<=h*60+m)warnings.push('Jam selesai agenda '+a.title+' tidak setelah jam mulai.');
    const next=sorted[i+1];if(next&&next.day_date===a.day_date){const [nh,nm]=next.starts_at.split(':').map(Number),nextStart=nh*60+nm;if(finish>nextStart)warnings.push('Jadwal '+a.title+' bertumpuk dengan '+next.title+'.');else if(a.location&&next.location&&a.location!==next.location&&nextStart-finish<60)warnings.push('Periksa buffer perjalanan antara '+a.location+' dan '+next.location+'. Estimasi waktu tempuh belum tersedia.')}
   }
   Object.entries(dailyMinutes).forEach(([day,minutes])=>{if(minutes>600)warnings.push('Agenda '+day+' melebihi 10 jam aktivitas terjadwal.')});
   card.append(el('small','', 'Total estimasi agenda: '+money(estimated,plan.currency)+' · Angka rencana, bukan penawaran final.'));
   if(Number(plan.budget_amount)>0)card.append(el('small','', 'Sisa terhadap anggaran rencana: '+money(Number(plan.budget_amount)-estimated,plan.currency)));
   if(warnings.length){const warn=el('div','locked-note');warn.append(el('b','', 'Perlu diperiksa'));warnings.forEach(x=>warn.append(el('p','',x)));card.append(warn)}
   if(!items.length)list.append(el('small','muted','Belum ada agenda harian.'));
   items.forEach(x=>{const row=el('div','saved-item'),summary=(x.day_date||'Tanggal fleksibel')+' · '+(x.starts_at||'Waktu bebas')+(x.ends_at?'–'+x.ends_at:'')+' · '+x.title+' · '+money(x.estimated_cost,x.currency);row.append(el('p','',summary));if(x.location)row.append(el('small','',x.location));const edit=el('button','secondary','Edit / pindahkan');edit.type='button';edit.addEventListener('click',()=>{const form=$('agendaForm');form.dataset.itemId=x.id;form.elements.itinerary_id.value=plan.id;form.elements.day_date.value=x.day_date||'';form.elements.starts_at.value=x.starts_at||'';form.elements.ends_at.value=x.ends_at||'';form.elements.item_type.value=x.item_type||'activity';form.elements.item_ref.value=x.item_ref||'';form.elements.title.value=x.title||'';form.elements.location.value=x.location||'';form.elements.estimated_cost.value=x.estimated_cost||0;form.elements.duration_minutes.value=x.duration_minutes||0;form.elements.sort_order.value=x.sort_order||0;form.elements.notes.value=x.notes||'';$('agendaMessage').textContent='Mode edit: ubah tanggal, jam, urutan, atau detail agenda lalu simpan.';form.scrollIntoView({behavior:'smooth',block:'center'})});row.append(edit);const del=el('button','secondary','Hapus agenda');del.type='button';del.addEventListener('click',async()=>{try{await request('/member/itineraries/'+encodeURIComponent(plan.id)+'/items/'+encodeURIComponent(x.id),'DELETE');loadItineraries()}catch(err){alert(err.message)}});row.append(del);list.append(row)});
   card.append(list);box.append(card)
  }
 }catch(e){box.replaceChildren(el('p','muted',e.message))}
}
async function loadBookingCatalogue(){try{const d=await request('/catalog/products?limit=100');publicProducts.clear();(d.items||[]).forEach(p=>publicProducts.set(p.id,p));const cart=$('cartProduct'),booking=$('bookingProduct'),wishlist=$('wishlistProduct');if(wishlist){wishlist.replaceChildren(new Option('Pilih produk',''));(d.items||[]).forEach(p=>wishlist.add(new Option(p.name,p.slug)))}if(cart){cart.replaceChildren(new Option('Pilih produk',''));(d.items||[]).forEach(p=>cart.add(new Option(p.name,p.slug)))}if(booking){booking.replaceChildren(new Option('Pilih produk',''));(d.items||[]).forEach(p=>booking.add(new Option(p.name,p.id)))}const fillRates=()=>{const product=publicProducts.get(booking?.value),rate=$('bookingRate');if(!rate)return;rate.replaceChildren(new Option('Pilih harga',''));(product?.rates||[]).forEach(x=>rate.add(new Option(x.label+' · '+new Intl.NumberFormat('id-ID',{style:'currency',currency:x.currency||'IDR',maximumFractionDigits:0}).format(Number(x.amount))+' / '+x.rate_unit,x.id)));if(!(product?.rates||[]).length)rate.add(new Option('Belum ada harga aktif',''))};const updateTourDateMinimum=()=>{const form=$('bookingForm'),start=form?.elements.starts_at,end=form?.elements.ends_at,product=publicProducts.get(booking?.value),isTour=['one_day_tour','multi_day_tour'].includes(product?.product_type);let min='';if(isTour){const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Makassar',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));min=new Date(Date.UTC(Number(parts.year),Number(parts.month)-1,Number(parts.day)+2)).toISOString().slice(0,10)+'T00:00'}[start,end].forEach(field=>{if(!field)return;if(min){field.min=min;if(field.value&&field.value<min)field.value=''}else field.removeAttribute('min')})};booking?.addEventListener('change',()=>{fillRates();updateTourDateMinimum()});fillRates();updateTourDateMinimum();const requestedSlug=new URLSearchParams(location.search).get('product');const requestedProduct=[...publicProducts.values()].find(p=>p.slug===requestedSlug);if(requestedProduct&&booking){booking.value=requestedProduct.id;fillRates();updateTourDateMinimum();if(location.hash==='#bookings')activateMemberView('bookings',false)}}catch(e){const cart=$('cartProduct'),booking=$('bookingProduct');if(cart)cart.replaceChildren(new Option('Katalog belum tersedia',''));if(booking)booking.replaceChildren(new Option('Katalog belum tersedia',''))}}
async function loadCart(){const box=$('cartItems');if(!box)return;try{const d=await request('/member/cart');box.replaceChildren();if(!d.items.length){box.append(el('p','muted','Keranjang Anda masih kosong.'));return}d.items.forEach(x=>{const row=el('article','saved-item');row.append(el('b','',x.title||x.item_ref),el('small','',x.quantity+' item'));const use=el('button','secondary','Lanjut booking');use.type='button';use.addEventListener('click',()=>{const product=$('bookingProduct');if(product){product.value=x.item_ref;product.dispatchEvent(new Event('change'));$('bookings').scrollIntoView({behavior:'smooth',block:'start'})}});const del=el('button','secondary','Hapus');del.type='button';del.addEventListener('click',async()=>{try{await request('/member/cart/'+encodeURIComponent(x.id),'DELETE');loadCart()}catch(e){alert(e.message)}});row.append(use,del);box.append(row)})}catch(e){box.replaceChildren(el('p','muted',e.message))}}
async function downloadMemberPDF(path,filename){const response=await fetch(API+path,{credentials:'include'});if(!response.ok)throw new Error('Dokumen tidak dapat diunduh');const blob=await response.blob(),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
async function loadMemberBookingDocuments(bookingId,host){
 host.replaceChildren(el('p','muted','Memuat dokumen pesanan…'));
 try{
  const d=await request('/member/bookings/'+encodeURIComponent(bookingId)+'/documents');host.replaceChildren();
  const addSection=(title)=>{const section=el('section','saved-item');section.append(el('b','',title));host.append(section);return section};
  const invoices=addSection('Invoice');
  if(!(d.invoices||[]).length)invoices.append(el('small','muted','Invoice belum diterbitkan.'));
  (d.invoices||[]).forEach(inv=>{const line=el('div','row-actions');line.append(el('small','',inv.invoice_number+' · '+inv.status+' · '+invoiceMoney(inv.total_amount,inv.currency)));const btn=el('button','secondary','Unduh invoice');btn.type='button';btn.addEventListener('click',()=>downloadMemberPDF('/member/invoices/'+encodeURIComponent(inv.id)+'/pdf',inv.invoice_number+'.pdf').catch(e=>alert(e.message)));line.append(btn);invoices.append(line)});
  const receipts=addSection('Kuitansi pembayaran');
  if(!(d.receipts||[]).length)receipts.append(el('small','muted','Belum ada pembayaran tercatat.'));
  (d.receipts||[]).forEach(r=>{const line=el('div','row-actions');line.append(el('small','',r.receipt_number+' · '+invoiceMoney(r.amount,r.currency)+' · '+(r.paid_at||'')));const btn=el('button','secondary','Unduh kuitansi');btn.type='button';btn.addEventListener('click',()=>downloadReceiptPDF({id:r.id,receipt_number:r.receipt_number}).catch(e=>alert(e.message)));line.append(btn);receipts.append(line)});
  const itinerary=addSection('Itinerary perjalanan');
  if(d.itinerary){itinerary.append(el('small','',d.itinerary.itinerary_number+' · '+d.itinerary.status));(d.itinerary.items||[]).forEach(item=>itinerary.append(el('small','',item.title+' · '+new Date(item.starts_at).toLocaleString('id-ID',{timeZone:'Asia/Makassar'})+' – '+new Date(item.ends_at).toLocaleTimeString('id-ID',{timeZone:'Asia/Makassar'}))));const btn=el('button','secondary','Unduh itinerary PDF');btn.type='button';btn.addEventListener('click',()=>downloadMemberPDF('/member/booking-itineraries/'+encodeURIComponent(d.itinerary.id)+'/pdf',d.itinerary.itinerary_number+'.pdf').catch(e=>alert(e.message)));itinerary.append(btn)}else itinerary.append(el('small','muted','Itinerary belum tersedia.'));
  const vouchers=addSection('E-voucher layanan');
  if(!(d.vouchers||[]).length)vouchers.append(el('small','muted','Voucher akan muncul setelah booking dikonfirmasi.'));
  (d.vouchers||[]).forEach(v=>{
   const item=el('div','saved-item');item.append(el('b','',v.voucher_number+' · '+v.status));item.append(el('small','',String(v.service?.title||'Layanan')+' · '+v.quantity+' unit · digunakan '+v.quantity_redeemed));
   const code=el('b','',v.voucher_code||'');item.append(code);
   const termsText=typeof v.terms==='string'?v.terms:(v.terms&&typeof v.terms==='object'&&Object.keys(v.terms).length?JSON.stringify(v.terms):'');if(termsText)item.append(el('small','', 'Syarat & ketentuan: '+termsText));
   if(v.redemption_instructions)item.append(el('small','', 'Petunjuk penukaran: '+v.redemption_instructions));
   const verify=el('a','secondary','Verifikasi voucher');verify.href='/voucher/'+encodeURIComponent(v.voucher_code||'');verify.target='_blank';verify.rel='noopener';item.append(verify);
   if(window.QRCode&&v.voucher_code){const qr=el('div','voucher-qr');item.append(qr);new QRCode(qr,{text:location.origin+'/voucher/'+v.voucher_code,width:150,height:150,colorDark:'#102d4d',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M})}
   item.append(el('small','', 'Berlaku: '+new Date(v.valid_from).toLocaleString('id-ID',{timeZone:'Asia/Makassar'})+' – '+new Date(v.valid_until).toLocaleString('id-ID',{timeZone:'Asia/Makassar'})));
   if(v.status==='pending_payment')item.append(el('small','muted','Menunggu pelunasan sebelum dapat digunakan.'));
   const btn=el('button','secondary','Unduh e-voucher PDF');btn.type='button';btn.addEventListener('click',()=>downloadMemberPDF('/member/service-vouchers/'+encodeURIComponent(v.id)+'/pdf',v.voucher_number+'.pdf').catch(e=>alert(e.message)));item.append(btn);vouchers.append(item)
  });
 }catch(e){host.replaceChildren(el('p','muted',e.message))}
}
async function loadBookings(){
 const box=$('bookingItems');if(!box)return;
 try{
  const d=await request('/member/bookings');box.replaceChildren();
  if(!d.items.length){box.append(el('p','muted','Belum ada pemesanan.'));return}
  d.items.forEach(x=>{
   const b=x.booking,row=el('article','saved-item'),bookingStatus=({inquiry:'Baru Masuk',pending_confirmation:'Menunggu konfirmasi',pending_payment:'Menunggu pembayaran',confirmed:'Terkonfirmasi',completed:'Selesai',cancelled:'Dibatalkan'})[b.status]||b.status,paymentStatus=({unpaid:'Belum dibayar',pending:'Menunggu pembayaran',paid:'Lunas',failed:'Gagal',refunded:'Dikembalikan'})[b.payment_status]||b.payment_status||'Belum dibayar',paymentMethod=b.payment_method==='pay_on_arrival'?'Bayar nanti di lokasi':(b.payment_method||'Belum dipilih');
   row.append(el('b','',b.booking_code+' · '+bookingStatus),el('small','',b.created_at),el('small','',invoiceMoney(b.total_amount,b.currency||'IDR')),el('small','', 'Pembayaran: '+paymentMethod+' · '+paymentStatus));
   (x.items||[]).forEach(it=>row.append(el('small','',it.product_name+' · '+it.starts_at)));
   const open=el('button','secondary','Lihat dokumen pesanan');open.type='button';const docs=el('div','saved-list');docs.classList.add('hidden');open.addEventListener('click',()=>{docs.classList.toggle('hidden');if(!docs.dataset.loaded){docs.dataset.loaded='1';loadMemberBookingDocuments(b.id,docs)}});row.append(open,docs);box.append(row)
  })
 }catch(e){box.replaceChildren(el('p','muted',e.message))}
}
let activeInvoiceId='';
const invoiceStatusLabel={draft:'Draft',issued:'Menunggu pembayaran',partially_paid:'Dibayar sebagian',paid:'Lunas',overdue:'Terlambat',cancelled:'Dibatalkan',void:'Dibatalkan'};
const invoiceMoney=(value,currency='IDR')=>new Intl.NumberFormat('id-ID',{style:'currency',currency,maximumFractionDigits:0}).format(Number(value||0));
async function downloadReceiptPDF(receipt){
 const response=await fetch(API+'/member/receipts/'+encodeURIComponent(receipt.id)+'/pdf',{credentials:'include'});
 if(!response.ok)throw new Error('Kuitansi tidak dapat diunduh');
 const blob=await response.blob(),url=URL.createObjectURL(blob),link=document.createElement('a');
 link.href=url;link.download=receipt.receipt_number+'.pdf';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
async function loadInvoices(){
 const box=$('invoiceItems');if(!box)return;
 try{
  const d=await request('/member/invoices');box.replaceChildren();
  if(!d.items.length){box.append(el('p','muted','Belum ada invoice yang diterbitkan.'));return}
  d.items.forEach(x=>{
   const row=el('article','saved-item'),status=invoiceStatusLabel[x.status]||x.status;
   row.append(el('b','',x.invoice_number+' · '+status));
   row.append(el('small','', 'Total: '+invoiceMoney(x.total_amount,x.currency)));
   row.append(el('small','', 'Dibayar: '+invoiceMoney(x.amount_paid,x.currency)+' · Sisa: '+invoiceMoney(Math.max(0,Number(x.total_amount||0)-Number(x.amount_paid||0)),x.currency)));
   if(x.due_date)row.append(el('small','', 'Jatuh tempo: '+x.due_date));
   const actions=el('div','row-actions'),open=el('button','secondary','Lihat rincian'),download=el('button','secondary','Unduh invoice PDF');
   open.type='button';open.addEventListener('click',()=>showInvoice(x.id));
   download.type='button';download.addEventListener('click',async()=>{
    download.disabled=true;
    try{const response=await fetch(API+'/member/invoices/'+encodeURIComponent(x.id)+'/pdf',{credentials:'include'});if(!response.ok)throw new Error('PDF invoice tidak dapat diunduh');const blob=await response.blob(),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=x.invoice_number+'.pdf';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
    catch(err){alert(err.message)}finally{download.disabled=false}
   });
   actions.append(open,download);row.append(actions);box.append(row);
   const receiptBox=el('div','row-actions');row.append(receiptBox);
   request('/member/invoices/'+encodeURIComponent(x.id)+'/receipts').then(receipts=>{
    (receipts.items||[]).forEach(receipt=>{
     const button=el('button','secondary','Kuitansi '+receipt.receipt_number+' · '+invoiceMoney(receipt.amount,receipt.currency));
     button.type='button';button.addEventListener('click',async()=>{button.disabled=true;try{await downloadReceiptPDF(receipt)}catch(err){alert(err.message)}finally{button.disabled=false}});
     receiptBox.append(button);
    });
   }).catch(()=>{});
  })
 }catch(e){box.replaceChildren(el('p','muted',e.message))}
}
async function showInvoice(id){
 const box=$('invoiceDetail');if(!box)return;activeInvoiceId=id;
 box.replaceChildren(el('p','muted','Memuat invoice…'));
 try{
  const x=await request('/member/invoices/'+encodeURIComponent(id));box.replaceChildren();
  const card=el('article','saved-item'),status=invoiceStatusLabel[x.status]||x.status;
  card.append(el('b','',x.invoice_number+' · '+status));
  card.append(el('small','', 'Tanggal terbit: '+(x.issue_date||'—')+' · Jatuh tempo: '+(x.due_date||'—')));
  const bill=x.bill_to||{};card.append(el('small','', 'Ditagihkan kepada: '+(bill.name||bill.full_name||'Pelanggan')));
  (x.lines||[]).forEach(line=>{card.append(el('p','',(line.description||'Layanan')+' · '+line.quantity+' × '+invoiceMoney(line.unit_price,x.currency)+' = '+invoiceMoney(line.line_total,x.currency)))});
  card.append(el('b','', 'Total: '+invoiceMoney(x.total_amount,x.currency)));
  card.append(el('small','', 'Sudah dibayar: '+invoiceMoney(x.amount_paid,x.currency)+' · Sisa: '+invoiceMoney(x.balance_due,x.currency)));
  (x.payments||[]).forEach(p=>card.append(el('small','', 'Pembayaran: '+(p.payment_method||p.provider)+' · '+p.status+' · '+invoiceMoney(p.amount,p.currency||x.currency)+' · '+(p.paid_at||''))));
  const download=el('button','secondary','Unduh invoice PDF');download.type='button';download.addEventListener('click',async()=>{try{const response=await fetch(API+'/member/invoices/'+encodeURIComponent(x.id)+'/pdf',{credentials:'include'});if(!response.ok)throw new Error('PDF invoice tidak dapat diunduh');const blob=await response.blob(),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=x.invoice_number+'.pdf';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}catch(err){alert(err.message)}});
  card.append(download);box.append(card)
 }catch(e){activeInvoiceId='';box.replaceChildren(el('p','muted',e.message))}
}
async function loadReviews(){const box=$('reviewItems');if(!box)return;try{const d=await request('/member/reviews');box.replaceChildren();if(!d.items.length){box.append(el('p','muted','Belum ada review. Review dapat dibuat setelah pemesanan selesai.'));return}d.items.forEach(x=>{const row=el('article','saved-item');row.append(el('b','',x.title||'Review Anda'),el('small','',x.rating+'/5 · '+x.status),el('p','',x.body));if(x.admin_response)row.append(el('small','', 'Balasan Bali Trans: '+x.admin_response));const edit=el('button','secondary','Edit review');edit.type='button';edit.addEventListener('click',()=>{const form=$('reviewForm');form.dataset.reviewId=x.id;form.elements.booking_id.value=x.booking_id;form.elements.booking_item_id.value=x.booking_item_id;form.elements.rating.value=String(x.rating);form.elements.title.value=x.title||'';form.elements.body.value=x.body||'';$('reviewMessage').textContent='Mode edit: perubahan akan masuk moderasi ulang.';form.scrollIntoView({behavior:'smooth',block:'center'})});row.append(edit);box.append(row)})}catch(e){box.replaceChildren(el('p','muted',e.message))}}
$('wishlistAddForm')?.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget),msg=$('wishlistMessage'),select=$('wishlistProduct'),product=publicProducts.get($('bookingProduct')?.value)||[...publicProducts.values()].find(p=>p.slug===f.get('item_ref'));msg.textContent='';try{await request('/member/wishlist','POST',{item_type:'product',item_ref:f.get('item_ref'),title:product?.name||select.selectedOptions[0]?.textContent||f.get('item_ref')});msg.textContent='Produk tersimpan di Wishlist.';loadWishlist()}catch(err){msg.textContent=err.message}});
$('cartAddForm')?.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget),msg=$('cartMessage');msg.textContent='';try{await request('/member/cart','POST',{item_type:'product',item_ref:f.get('item_ref'),quantity:Number(f.get('quantity')||1)});msg.textContent='Produk ditambahkan ke keranjang.';e.currentTarget.reset();loadCart()}catch(err){msg.textContent=err.message}});

let checkoutQuoteKey='';
const checkoutFormKey=f=>JSON.stringify(['product_id','rate_id','starts_at','ends_at','passenger_count'].map(k=>f.elements[k]?.value||''));
$('bookingForm')?.querySelectorAll('input,select,textarea').forEach(control=>control.addEventListener('change',()=>{$('checkoutSubmit').disabled=true;checkoutQuoteKey='';$('checkoutQuote').classList.add('hidden')}));
$('checkoutQuoteButton')?.addEventListener('click',async()=>{
 const form=$('bookingForm'),f=new FormData(form),msg=$('bookingMessage'),box=$('checkoutQuote'),date=v=>v?new Date(v+'+08:00').toISOString():'';
 if(!f.get('product_id')||!f.get('rate_id')||!f.get('starts_at')||!f.get('ends_at')||new Date(f.get('ends_at'))<=new Date(f.get('starts_at'))){msg.textContent='Lengkapi layanan, rate, serta jadwal yang valid.';return}
 msg.textContent='Menghitung harga resmi…';$('checkoutSubmit').disabled=true;
 try{
  const q=await request('/member/checkout/quote','POST',{product_id:f.get('product_id'),rate_id:f.get('rate_id'),starts_at:date(f.get('starts_at')),ends_at:date(f.get('ends_at')),passenger_count:Number(f.get('passenger_count')),service_timezone:'Asia/Makassar'});
  const p=q.pricing,money=new Intl.NumberFormat('id-ID',{style:'currency',currency:p.currency||'IDR',maximumFractionDigits:0});
  box.replaceChildren();box.append(el('b','', 'Rincian checkout'));
  box.append(el('p','',p.product_name+' · '+p.rate_label));
  box.append(el('p','',money.format(Number(p.unit_price))+' × '+p.quantity));
  box.append(el('p','', 'Total: '+money.format(Number(p.total))));
  box.append(el('p','', 'Pembayaran: Bayar nanti di lokasi layanan'));
  box.append(el('small','', 'Harga dihitung server. Ketersediaan dan konfirmasi akhir akan ditindaklanjuti admin melalui WhatsApp.'));
  box.classList.remove('hidden');checkoutQuoteKey=checkoutFormKey(form);$('checkoutSubmit').disabled=false;msg.textContent='Periksa rincian di atas, lalu kirim permintaan pemesanan.';
 }catch(err){msg.textContent=err.message;box.classList.add('hidden')}
});
$('bookingForm')?.addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,f=new FormData(form),msg=$('bookingMessage');if(!checkoutQuoteKey||checkoutQuoteKey!==checkoutFormKey(form)){$('checkoutSubmit').disabled=true;msg.textContent='Periksa harga terlebih dahulu sebelum mengirim checkout.';return}msg.textContent='Mengirim permintaan pemesanan…';const date=v=>v?new Date(v+'+08:00').toISOString():'';const key=(globalThis.crypto?.randomUUID?.()||('bt-'+Date.now()+'-'+Math.random().toString(36).slice(2)));$('checkoutSubmit').disabled=true;try{const result=await request('/member/bookings','POST',{payment_method:'pay_on_arrival',service_timezone:'Asia/Makassar',customer_notes:f.get('customer_notes'),item:{product_id:f.get('product_id'),rate_id:f.get('rate_id'),starts_at:date(f.get('starts_at')),ends_at:date(f.get('ends_at')),passenger_count:Number(f.get('passenger_count'))}},{'Idempotency-Key':key});msg.textContent='Permintaan '+(result.booking?.booking_code||'')+' berhasil dikirim. Status: menunggu konfirmasi. Admin Bali Trans akan menghubungi Anda melalui WhatsApp untuk memastikan jadwal dan detail layanan.';checkoutQuoteKey='';$('checkoutQuote').classList.add('hidden');form.reset();loadBookings();loadInvoices()}catch(err){msg.textContent=err.message;$('checkoutSubmit').disabled=false}});

$('reviewForm')?.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget),msg=$('reviewMessage');msg.textContent='';try{const id=e.currentTarget.dataset.reviewId;if(id){await request('/member/reviews/'+encodeURIComponent(id),'PUT',{rating:Number(f.get('rating')),title:f.get('title'),body:f.get('body')});delete e.currentTarget.dataset.reviewId;msg.textContent='Review diperbarui dan masuk moderasi ulang.'}else{await request('/member/reviews','POST',{booking_id:f.get('booking_id'),booking_item_id:f.get('booking_item_id'),rating:Number(f.get('rating')),title:f.get('title'),body:f.get('body')});msg.textContent='Review terkirim dan menunggu moderasi.'}e.currentTarget.reset();loadReviews()}catch(err){msg.textContent=err.message}});
document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));$('loginForm').classList.toggle('hidden',b.dataset.tab!=='login');$('registerForm').classList.toggle('hidden',b.dataset.tab!=='register')}));
$('profileForm')?.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget),msg=$('profileMessage');msg.textContent='';try{const d=await request('/member/me','PUT',{full_name:f.get('full_name'),phone:f.get('phone'),country_code:f.get('country_code'),preferred_language:f.get('preferred_language')});msg.textContent='Profil berhasil diperbarui.';$('memberName').textContent=d.full_name;$('memberCountry').textContent=d.country_code?(new Intl.DisplayNames(['id'],{type:'region'}).of(d.country_code)||d.country_code):'Belum diisi';$('memberLanguage').textContent=d.preferred_language||'id'}catch(err){msg.textContent=err.message}});
$('loginForm').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget),msg=$('loginMessage');msg.textContent='';try{await request('/member/login','POST',{identifier:f.get('identifier'),password:f.get('password')});e.currentTarget.reset();await load()}catch(err){msg.textContent=err.message}});
$('registerForm').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget),msg=$('registerMessage');msg.textContent='';if(!String(f.get('email')||'').trim()&&!String(f.get('phone')||'').trim()){msg.textContent='Isi email atau nomor WhatsApp untuk membuat akun.';return}let country=String(f.get('country_code'));if(country==='OTHER')country='';try{await request('/member/register','POST',{full_name:f.get('full_name'),email:f.get('email'),phone:f.get('phone'),country_code:country,preferred_language:f.get('preferred_language'),password:f.get('password')});e.currentTarget.reset();await load()}catch(err){msg.textContent=err.message}});
$('logoutButton').addEventListener('click',async()=>{try{await request('/member/logout','POST',{})}catch{}document.cookie='bt_member_session=; Max-Age=0; path=/';document.cookie='bt_member_csrf=; Max-Age=0; path=/';await load()});
$('itineraryForm')?.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget),msg=$('plannerMessage');msg.textContent='';const date=v=>v?new Date(v+'+08:00').toISOString():'';try{const planId=e.currentTarget.dataset.planId,method=planId?'PUT':'POST',path='/member/itineraries'+(planId?'/'+encodeURIComponent(planId):'');await request(path,method,{name:f.get('name'),arrival_at:date(f.get('arrival_at')),departure_at:date(f.get('departure_at')),arrival_place:f.get('arrival_place'),departure_place:f.get('departure_place'),party_size:Number(f.get('party_size')),budget_amount:Number(f.get('budget_amount')),currency:'IDR',timezone:'Asia/Makassar',notes:f.get('notes')});delete e.currentTarget.dataset.planId;e.currentTarget.reset();msg.textContent=planId?'Rencana perjalanan diperbarui.':'Rencana perjalanan tersimpan.';loadItineraries()}catch(err){msg.textContent=err.message}});
$('agendaForm')?.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget),msg=$('agendaMessage');msg.textContent='';const id=f.get('itinerary_id');try{const itemId=e.currentTarget.dataset.itemId,method=itemId?'PUT':'POST',path='/member/itineraries/'+encodeURIComponent(id)+'/items'+(itemId?'/'+encodeURIComponent(itemId):'');await request(path,method,{day_date:f.get('day_date'),starts_at:f.get('starts_at'),ends_at:f.get('ends_at'),item_type:f.get('item_type')||'activity',item_ref:f.get('item_ref')||'',title:f.get('title'),location:f.get('location'),estimated_cost:Number(f.get('estimated_cost')||0),currency:'IDR',duration_minutes:Number(f.get('duration_minutes')||0),notes:f.get('notes'),sort_order:Number(f.get('sort_order')||0)});delete e.currentTarget.dataset.itemId;msg.textContent=itemId?'Agenda diperbarui.':'Agenda tersimpan.';e.currentTarget.reset();loadItineraries()}catch(err){msg.textContent=err.message}});
let invoicePollBusy=false;
setInterval(async()=>{if(document.visibilityState!=='visible'||invoicePollBusy||!document.querySelector('#accountPanel:not(.hidden)'))return;invoicePollBusy=true;try{await loadInvoices();if(activeInvoiceId)await showInvoice(activeInvoiceId)}finally{invoicePollBusy=false}},10000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&document.querySelector('#accountPanel:not(.hidden)')){loadInvoices();if(activeInvoiceId)showInvoice(activeInvoiceId)}});
if(new URLSearchParams(location.search).get('mode')==='register')document.querySelector('[data-tab="register"]')?.click();load();
})();