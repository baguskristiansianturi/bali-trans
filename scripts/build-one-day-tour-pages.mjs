import fs from 'node:fs';
import path from 'node:path';
import { renderOneDayTour } from './one-day-tour-renderer.mjs';
const dataDir='data/one-day-tours';
const master=fs.readFileSync('one-day-tour-template.html','utf8');
const files=fs.readdirSync(dataDir).filter(file=>file.endsWith('.json')).sort();
const expected=['hero','tour-highlights','tour-overview','featured-destinations','tour-itinerary','tour-packages','why-choose-this-tour','customer-reviews','closing-cta','related-one-day-tours','editorial-summary'];
if(files.length!==10)throw new Error('Expected exactly 10 One Day Tour products; found '+files.length);
const built=[];
for(const file of files){
 const data=JSON.parse(fs.readFileSync(path.join(dataDir,file),'utf8'));
 if(!data.source_page||path.basename(data.source_page)!==data.source_page||!data.source_page.endsWith('.html'))throw new Error('Invalid output filename in '+file);
 const html=renderOneDayTour(master,data);
 const main=html.match(/<main\b[\s\S]*?<\/main>/i)?.[0]||'';
 const order=[...main.matchAll(/<section\b[^>]*data-template-section="([^"]+)"/g)].map(m=>m[1]);
 if(JSON.stringify(order)!==JSON.stringify(expected))throw new Error(file+' section order differs from the 11-section master');
 if((html.match(/assets\/css\/pages\/one-day-tour\.css\?v=/g)||[]).length!==1)throw new Error(file+' must load exactly one family stylesheet');
 fs.writeFileSync(data.source_page,html);
 built.push(data.source_page);
}
console.log('Built '+built.length+' One Day Tour pages directly from the master: '+built.join(', '));