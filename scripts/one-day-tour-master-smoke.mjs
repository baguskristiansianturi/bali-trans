import fs from 'node:fs';
import assert from 'node:assert/strict';
const master=fs.readFileSync('one-day-tour-template.html','utf8').match(/<main\b[\s\S]*?<\/main>/i)?.[0];
assert.ok(master,'master main missing');
const slots=[...master.matchAll(/<!-- ONE-DAY-TOUR:CONTENT:([a-z0-9-]+) -->/g)].map(x=>x[1]);
assert.equal(slots.length,11,'master must own all 11 top-level section shells');
const dataFiles=fs.readdirSync('data/one-day-tours').filter(x=>x.endsWith('.json'));
assert.equal(dataFiles.length,9,'exactly nine One Day Tour content records are required');
const ids=['hero','tour-highlights','tour-overview','featured-destinations','tour-itinerary','tour-packages','why-choose-this-tour','customer-reviews','closing-cta','related-one-day-tours','editorial-summary'];
for(const file of dataFiles){
 const data=JSON.parse(fs.readFileSync('data/one-day-tours/'+file,'utf8'));
 assert.equal(Object.keys(data.sections).length,11,file+' must provide 11 top-level section content blocks');
 const html=fs.readFileSync(data.source_page,'utf8'),main=html.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
 assert.ok(main,file+' generated main missing');assert.ok(!main.includes('ONE-DAY-TOUR:CONTENT:'),file+' has unresolved slot');
 for(const id of ids)assert.ok(main.includes('data-template-section="'+id+'"'),file+' missing '+id);
}
console.log('PASS: one master, nine JSON content records, nine generated product pages.');
