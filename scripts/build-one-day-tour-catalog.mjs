import fs from 'node:fs';
import path from 'node:path';
const dataDir='data/one-day-tours';
const template=fs.readFileSync('bali-day-tours-template.html','utf8');
const marker='<!-- ONE-DAY-TOUR-CATALOG:CARDS -->';
if(template.split(marker).length!==2)throw new Error('Catalog template must contain exactly one cards marker');
const files=fs.readdirSync(dataDir).filter(file=>file.endsWith('.json')).sort();
if(files.length!==9)throw new Error('Expected 9 One Day Tour records; found '+files.length);
const escape=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const groups=[
 {id:'normal',title:'Normal Trip',description:'Pilihan perjalanan utama untuk menikmati kawasan pilihan di Bali.'},
 {id:'long',title:'Long Trip',description:'Rute dengan jangkauan destinasi lebih luas untuk pengalaman sehari yang lebih lengkap.'},
 {id:'combination',title:'Combinations Trip',description:'Gabungan kawasan dan pengalaman berbeda dalam satu perjalanan privat.'},
 {id:'island',title:'Trip Antar Pulau',description:'Jelajahi sisi timur, barat, atau gabungan pesisir Nusa Penida.'}
];
const records=files.map(file=>({file,data:JSON.parse(fs.readFileSync(path.join(dataDir,file),'utf8'))}));
const seen=new Set();
for(const {file,data} of records){
 const c=data.catalog;
 if(!c||!data.source_page||!c.title||!c.description||!c.location||!c.image||!groups.some(g=>g.id===c.group))throw new Error(file+' missing complete catalog metadata');
 if(c.groupLabel && c.groupLabel!==groups.find(g=>g.id===c.group)?.title)throw new Error(file+' category label does not match its category');
 if(seen.has(data.source_page))throw new Error('Duplicate catalog source page '+data.source_page);
 seen.add(data.source_page);
}
const cards=groups.map(group=>{
 const items=records.filter(({data})=>data.catalog.group===group.id);
 if(!items.length)return '';
 return `<section class="tc-trip-group" id="tc-group-${group.id}" data-group="${group.id}" aria-labelledby="tc-heading-${group.id}">
 <div class="tc-group-heading"><div><h3 id="tc-heading-${group.id}">${group.title}</h3><p>${group.description}</p></div></div>
 <div class="tc-grid">${items.map(({data})=>{const c=data.catalog;return `<article class="tc-card" data-search="${escape([c.title,c.location,c.description,c.regionLabel].join(' ').toLocaleLowerCase('id'))}">
  <a class="tc-photo" href="./${escape(data.source_page)}" aria-label="Buka ${escape(c.title)}"><img src="${escape(c.image)}" alt="${escape(c.imageAlt||c.title)}" loading="lazy" decoding="async"><span class="tc-tag">${escape(group.title)}</span></a>
  <div class="tc-card-body"><span class="tc-location">${escape(c.location)}</span><h4>${escape(c.title)}</h4><p>${escape(c.description)}</p><a class="tc-link" href="./${escape(data.source_page)}">Lihat detail tour <i class="fas fa-arrow-right" aria-hidden="true"></i></a></div>
 </article>`}).join('')}</div></section>`;
}).join('\n');
if((cards.match(/class="tc-card"/g)||[]).length!==records.length)throw new Error('Rendered catalog card count does not match product data');
const output=template.replace(marker,cards).replace('<meta name="robots" content="noindex,follow">','');
fs.writeFileSync('bali-day-tours.html',output);
const legacyRedirect='<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url=./bali-day-tours.html"><link rel="canonical" href="https://baguskristiansianturi.github.io/bali-trans/bali-day-tours.html"><title>Moving to Bali Day Tours | Bali Trans</title><script>window.location.replace("./bali-day-tours.html");</script></head><body><p>This catalogue has moved. <a href="./bali-day-tours.html">Continue to Bali Day Tours</a>.</p></body></html>';
fs.writeFileSync('bali-one-day-tour.html',legacyRedirect);
console.log('Generated bali-day-tours.html with '+records.length+' published tour pages and a legacy redirect.');
