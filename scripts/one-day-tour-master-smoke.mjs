import fs from 'node:fs';
import assert from 'node:assert/strict';
const masterHtml=fs.readFileSync('one-day-tour-template.html','utf8');
const master=masterHtml.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
assert.ok(master,'master main missing');
const slots=[...master.matchAll(/<!-- ONE-DAY-TOUR:CONTENT:([a-z0-9-]+) -->/g)].map(x=>x[1]);
assert.equal(slots.length,11,'master must own exactly 11 top-level section shells');
assert.equal(new Set(slots).size,slots.length,'master slot IDs must be unique');
assert.doesNotMatch(master,/Ubud Cultural Discovery|bedugul-editorial/i,'generic master must not retain page-specific Ubud/Bedugul labels');
const dataFiles=fs.readdirSync('data/one-day-tours').filter(x=>x.endsWith('.json')).sort();
assert.ok(dataFiles.length>0,'at least one One Day Tour content record is required');
const ids=['hero','tour-highlights','tour-overview','featured-destinations','tour-itinerary','tour-packages','why-choose-this-tour','customer-reviews','closing-cta','related-one-day-tours','editorial-summary'];
assert.deepEqual(slots,ids,'master slot order must match the approved One Day Tour section contract');
const targets=new Set();
for(const file of dataFiles){
 const data=JSON.parse(fs.readFileSync('data/one-day-tours/'+file,'utf8'));
 assert.deepEqual(Object.keys(data.sections||{}).sort(),ids.slice().sort(),file+' must provide exactly the master slots');
 assert.ok(data.source_page&&!targets.has(data.source_page),file+' source_page must be unique');
 targets.add(data.source_page);
 let expected=master;
 for(const id of slots)expected=expected.replace('<!-- ONE-DAY-TOUR:CONTENT:'+id+' -->',data.sections[id]);
 const html=fs.readFileSync(data.source_page,'utf8'),actual=html.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
 assert.ok(actual,file+' generated main missing');
 assert.equal(actual,expected,file+' generated page structure/content must exactly match the current master and JSON source');
 assert.ok(!actual.includes('ONE-DAY-TOUR:CONTENT:'),file+' has unresolved master slots');
}
console.log('PASS: shared One Day Tour master, '+dataFiles.length+' data records, and exact generated-page parity.');
