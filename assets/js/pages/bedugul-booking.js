(() => {
'use strict';
const API='https://bali-trans-api-production.up.railway.app/api/v1/catalog/products/bedugul-tour-bali';
const $=id=>document.getElementById(id);
const form=$('bedugulBookingForm');
const state={rates:[],selected:null,customer:null,tourDate:'',quantity:1,total:0};
const money=value=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(value||0));
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const rateUnit=rate=>String(rate.rate_unit||'').toLowerCase();
const isInclusive=rate=>/inclusive|inklusif/i.test(rate.label||'')||rateUnit(rate)==='per_person';
function renderPackages(){
 const host=$('packageOptions');host.replaceChildren();
 const regular=state.rates.find(rate=>!isInclusive(rate));
 const inclusive=state.rates.find(isInclusive);
 const choices=[{rate:regular,key:'regular',name:'Regular',desc:'Paket perjalanan privat · per kendaraan'},{rate:inclusive,key:'inclusive',name:'Inclusive',desc:'Paket inklusif · per orang'}].filter(item=>item.rate&&Number(item.rate.amount)>0);
 if(choices.length!==2){host.innerHTML='<div class="package-error">Pilihan paket belum dapat dimuat lengkap. Silakan coba muat ulang halaman.</div>';return}
 choices.forEach((item,index)=>{
  const label=document.createElement('label');label.className='package-option';
  const input=document.createElement('input');input.type='radio';input.name='package';input.value=item.key;input.required=true;input.checked=index===0;
  input.addEventListener('change',()=>{state.selected=item.rate;updateQuantity();calculate()});
  const hint=document.createElement('span');hint.className='select-hint';hint.textContent=index===0?'PILIHAN PAKET':'PILIHAN PAKET';
  const title=document.createElement('strong');title.textContent=item.name;
  const price=document.createElement('span');price.className='package-price';price.textContent=money(item.rate.amount);
  const desc=document.createElement('small');desc.textContent=item.desc;
  label.append(input,hint,title,price,desc);host.append(label);
 });
 state.selected=choices[0].rate;updateQuantity();calculate();$('continueReview').disabled=false;
}
function updateQuantity(){
 const perPerson=state.selected&&rateUnit(state.selected)==='per_person';
 $('quantityLabel').innerHTML=(perPerson?'Jumlah peserta':'Jumlah kendaraan')+' <b>*</b>';
 $('quantityHint').textContent=perPerson?'Paket Inclusive dihitung berdasarkan jumlah orang.':'Paket Regular dihitung berdasarkan jumlah kendaraan.';
 const select=$('quantity'),old=Number(select.value||1);select.replaceChildren();
 for(let i=1;i<=(perPerson?20:5);i++){const option=document.createElement('option');option.value=String(i);option.textContent=String(i)+(perPerson?(i===1?' orang':' orang'):(i===1?' kendaraan':' kendaraan'));select.append(option)}
 select.value=String(Math.min(old,perPerson?20:5));state.quantity=Number(select.value);
}
function calculate(){
 if(!state.selected)return;
 state.quantity=Number($('quantity').value||1);state.total=Number(state.selected.amount)*state.quantity;
 $('unitLabel').textContent='Harga '+(rateUnit(state.selected)==='per_person'?'per orang':'per kendaraan');
 $('unitPrice').textContent=money(state.selected.amount);
 $('estimatedTotal').textContent=money(state.total);
}
$('quantity').addEventListener('change',calculate);
function reviewRows(){
 const rateUnitLabel=rateUnit(state.selected)==='per_person'?'per orang':'per kendaraan';
 const entries=[['Nama pemesan',state.customer.name],['Negara',state.customer.country],['Kota',state.customer.city],['WhatsApp',state.customer.whatsapp],['Tanggal tour',state.tourDate],['Paket',state.selected.label|| (rateUnit(state.selected)==='per_person'?'Inclusive':'Regular')],['Jumlah',state.quantity+' '+(rateUnit(state.selected)==='per_person'?'orang':'kendaraan')],['Harga satuan',money(state.selected.amount)+' '+rateUnitLabel],['Total',money(state.total)]];
 return entries.map(([key,value])=>'<div><dt>'+escapeHTML(key)+'</dt><dd>'+escapeHTML(value)+'</dd></div>').join('');
}
function setStage(number){
 document.querySelectorAll('[data-stage]').forEach(node=>node.hidden=Number(node.dataset.stage)!==number);
 document.querySelectorAll('[data-progress]').forEach(node=>{const step=Number(node.dataset.progress);node.classList.toggle('is-active',step===number);node.classList.toggle('is-done',step<number)});
 window.scrollTo({top:0,behavior:'smooth'});
}
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(!state.selected||!form.reportValidity())return;
 state.customer={country:$('country').value.trim(),city:$('city').value.trim(),name:$('customerName').value.trim(),whatsapp:$('whatsapp').value.trim()};
 state.tourDate=$('tourDate').value;
 if(!state.customer.country||!state.customer.city||!state.customer.name||!state.customer.whatsapp||!state.tourDate)return;
 calculate();$('reviewDetails').innerHTML=reviewRows();$('reviewTotal').textContent=money(state.total);$('confirmBooking').disabled=true;$('bookingConsent').checked=false;setStage(2);
});
$('editDetails').addEventListener('click',()=>setStage(1));
$('backDetails').addEventListener('click',()=>setStage(1));
$('bookingConsent').addEventListener('change',()=>{$('confirmBooking').disabled=!$('bookingConsent').checked});
$('confirmBooking').addEventListener('click',()=>{
 if(!$('bookingConsent').checked)return;
 $('confirmationDetails').innerHTML=reviewRows();
 setStage(3);
});
const today=new Date();today.setDate(today.getDate()+1);$('tourDate').min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
async function loadRates(){
 try{
  const response=await fetch(API,{headers:{Accept:'application/json'},cache:'no-store'});
  if(!response.ok)throw new Error('HTTP '+response.status);
  const product=await response.json();
  const rates=Array.isArray(product.rates)?product.rates:[];
  state.rates=rates.filter(rate=>Number(rate.amount)>0);
  renderPackages();
 }catch(error){
  console.warn('Bedugul booking rates could not be loaded.',error);
  $('packageOptions').innerHTML='<div class="package-error">Harga paket belum dapat diakses. Silakan muat ulang halaman beberapa saat lagi.</div>';
  $('unitPrice').textContent='—';$('estimatedTotal').textContent='—';$('continueReview').disabled=true;
 }
}
loadRates();
})();