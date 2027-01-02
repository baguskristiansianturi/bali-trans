import fs from 'node:fs';
import path from 'node:path';
const dataDir='data/one-day-tours';
const master=fs.readFileSync('one-day-tour-template.html','utf8');
const main=master.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
if(!main)throw new Error('Single One Day Tour master main not found');
const slots=[...main.matchAll(/<!-- ONE-DAY-TOUR:CONTENT:([a-z0-9-]+) -->/g)].map(m=>m[1]);
if(slots.length!==11||new Set(slots).size!==11)throw new Error('Master must define exactly 11 top-level content slots; found '+slots.length);
const files=fs.readdirSync(dataDir).filter(x=>x.endsWith('.json')).sort();
const targets=new Set();
const masterCssVersion='20270102-hero-compact-spacing-1';
 const baseCssVersion='20270102-place-card-overlay-editorial-type-1';

// Package-card actions are a shared master component: preserve each product's
// WhatsApp destination while standardizing its visible icon and label.
function applyPackageCta(section){
 let count=0;
 const html=section.replace(/(<a\b(?=[^>]*\bone-day-tour-package-cta\b)[^>]*>)[\s\S]*?(<\/a>)/gi,(_match,open,close)=>{
  count++;
  return open+'<i class="fa-brands fa-whatsapp" aria-hidden="true"></i><span>Tanya paket ini</span>'+close;
 });
 if(!count)throw new Error('tour-packages section must contain at least one .one-day-tour-package-cta');
 return html;
}

for(const file of files){
 const data=JSON.parse(fs.readFileSync(path.join(dataDir,file),'utf8'));
 if(!data.source_page||typeof data.head!=='string'||typeof data.tail!=='string')throw new Error(file+' missing page metadata shell');
 if(path.basename(data.source_page)!==data.source_page||!data.source_page.endsWith('.html'))throw new Error(file+' has unsafe or invalid source_page');
 if(targets.has(data.source_page))throw new Error('Duplicate One Day Tour source_page '+data.source_page);targets.add(data.source_page);
 let rendered=main;
 for(const id of slots){
  if(typeof data.sections?.[id]!=='string')throw new Error(file+' missing section content '+id);
  const section=id==='tour-packages'?applyPackageCta(data.sections[id]):data.sections[id];
  rendered=rendered.replace('<!-- ONE-DAY-TOUR:CONTENT:'+id+' -->',section);
 }
 if(rendered.includes('ONE-DAY-TOUR:CONTENT:'))throw new Error(file+' contains unresolved master slot');
 const pageHead=data.head.replace(/(one-day-tour-master\.css\?v=)[^\"' ]+/g,'$1'+masterCssVersion).replace(/(one-day-tour\.css\?v=)[^\"' ]+/g,'$1'+baseCssVersion);
 if(!pageHead.includes('one-day-tour-master.css?v='+masterCssVersion))throw new Error(file+' master stylesheet cache version was not updated');
 if(!pageHead.includes('one-day-tour.css?v='+baseCssVersion))throw new Error(file+' base stylesheet cache version was not updated');
 fs.writeFileSync(data.source_page,pageHead+rendered+data.tail);
 console.log('Generated '+data.source_page);
}
