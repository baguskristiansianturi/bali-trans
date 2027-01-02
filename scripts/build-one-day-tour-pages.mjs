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
const cssVersion='20270102-one-day-tour-single-css-1';

for(const file of files){
 const data=JSON.parse(fs.readFileSync(path.join(dataDir,file),'utf8'));
 if(!data.source_page||typeof data.head!=='string'||typeof data.tail!=='string')throw new Error(file+' missing page metadata shell');
 if(path.basename(data.source_page)!==data.source_page||!data.source_page.endsWith('.html'))throw new Error(file+' has unsafe or invalid source_page');
 if(targets.has(data.source_page))throw new Error('Duplicate One Day Tour source_page '+data.source_page);targets.add(data.source_page);
 let rendered=main;
 for(const id of slots){
  if(typeof data.sections?.[id]!=='string')throw new Error(file+' missing section content '+id);
  rendered=rendered.replace('<!-- ONE-DAY-TOUR:CONTENT:'+id+' -->',data.sections[id]);
 }
 if(rendered.includes('ONE-DAY-TOUR:CONTENT:'))throw new Error(file+' contains unresolved master slot');
 const pageHead=data.head.replace(/(one-day-tour\.css\?v=)[^\"' ]+/g,'$1'+cssVersion);
 if(!pageHead.includes('one-day-tour.css?v='+cssVersion))throw new Error(file+' shared stylesheet cache version was not updated');
 if(pageHead.includes('one-day-tour-master.css'))throw new Error(file+' must not load a separate One Day Tour override stylesheet');
 fs.writeFileSync(data.source_page,pageHead+rendered+data.tail);
 console.log('Generated '+data.source_page);
}
