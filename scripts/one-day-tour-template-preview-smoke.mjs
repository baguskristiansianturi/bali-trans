import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync('one-day-tour-template.html','utf8');
const data=JSON.parse(fs.readFileSync('data/one-day-tour-template-preview.json','utf8'));
const js=fs.readFileSync('assets/js/pages/one-day-tour-template-preview.js','utf8');
const ids=['hero','tour-highlights','tour-overview','featured-destinations','tour-itinerary','tour-packages','why-choose-this-tour','customer-reviews','closing-cta','related-one-day-tours','editorial-summary'];
assert.ok(html.includes('data-template-id="one-day-tour-template"'),'master identity missing');
for(const id of ids){
  assert.ok(html.includes('<!-- ONE-DAY-TOUR:CONTENT:'+id+' -->'),'master slot missing: '+id);
  assert.ok(typeof data.sections[id]==='string' && data.sections[id].trim().length>0,'preview section empty: '+id);
}
assert.deepEqual(Object.keys(data.sections).sort(),ids.slice().sort(),'preview data must contain exactly the 11 master sections');
assert.ok(html.includes('one-day-tour-template-preview.js'),'master must load its preview renderer');
assert.ok(js.includes('one-day-tour-template-preview.json'),'preview renderer must load sample data');
assert.ok(js.includes('data-template-id="one-day-tour-template"'),'preview renderer must be scoped to the master page');
console.log('PASS: populated One Day Tour master preview and all 11 demo sections.');
