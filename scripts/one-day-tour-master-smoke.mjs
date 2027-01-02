import fs from 'node:fs';
import assert from 'node:assert/strict';
const master=fs.readFileSync('one-day-tour-template.html','utf8').match(/<main\\b[\\s\\S]*?<\\/main>/i)?.[0];
assert.ok(master,'master main missing');
const slots=[...master.matchAll(/<!-- ONE-DAY-TOUR:CONTENT:([a-z0-9-]+) -->/g)].map(x=>x[1]);
assert.equal(slots.length,11,'master must own all 11 top-level section shells');
for(const page of ['bedugul-tour.html','bali-lovina-tour.html','ubud-and-bedugul-tour.html','nort-waterfall-and-bedugul-tour.html','bedugul-and-jatiluwih-tour.html','bedugul-and-tanah-lot-tour.html','east-nusa-penida-tour.html','west-nusa-penida-tour.html','west-and-east-nusa-penida-tour.html']){const html=fs.readFileSync(page,'utf8');const main=html.match(/<main\\b[\\s\\S]*?<\\/main>/i)?.[0];assert.ok(main,page+' main missing');assert.ok(!main.includes('ONE-DAY-TOUR:CONTENT:'),page+' contains unrendered master slot');for(const id of ['hero','tour-highlights','tour-overview','featured-destinations','tour-itinerary','tour-packages','why-choose-this-tour','customer-reviews','closing-cta','related-one-day-tours','editorial-summary'])assert.ok(main.includes('data-template-section="'+id+'"'),page+' missing '+id);}
console.log('PASS: all nine product pages are rebuilt from the one master section shell.');
