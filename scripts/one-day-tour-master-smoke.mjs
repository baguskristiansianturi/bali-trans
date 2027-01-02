import fs from 'node:fs';
import assert from 'node:assert/strict';

const masterHtml=fs.readFileSync('one-day-tour-template.html','utf8');
const master=masterHtml.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
assert.ok(master,'master main missing');
const slots=[...master.matchAll(/<!-- ONE-DAY-TOUR:CONTENT:([a-z0-9-]+) -->/g)].map(x=>x[1]);
const ids=['hero','tour-highlights','tour-overview','featured-destinations','tour-itinerary','tour-packages','why-choose-this-tour','customer-reviews','closing-cta','related-one-day-tours','editorial-summary'];
assert.deepEqual(slots,ids,'master slot order must match the 11-section contract');
assert.equal(new Set(slots).size,11,'master slot IDs must be unique');
assert.doesNotMatch(master,/Ubud Cultural Discovery|bedugul-editorial/i,'master structure must not contain product-specific editorial content');
assert.equal((masterHtml.match(/assets\/css\/pages\/one-day-tour\.css\?v=/g)||[]).length,1,'master must load one family stylesheet');
assert.doesNotMatch(masterHtml,/one-day-tour-master\.css|<style\b/i,'master must not load legacy override CSS or inline styles');

const dataFiles=fs.readdirSync('data/one-day-tours').filter(x=>x.endsWith('.json')).sort();
assert.ok(dataFiles.length>0,'expected at least one One Day Tour product record');
const targets=new Set();
for(const file of dataFiles){
 const data=JSON.parse(fs.readFileSync('data/one-day-tours/'+file,'utf8'));
 assert.deepEqual(Object.keys(data.sections||{}).sort(),ids.slice().sort(),file+' must provide exactly the master sections');
 assert.ok(data.source_page&&!targets.has(data.source_page),file+' source_page must be unique');
 targets.add(data.source_page);
 assert.equal((data.head.match(/assets\/css\/pages\/one-day-tour\.css\?v=/g)||[]).length,1,file+' must load the family stylesheet exactly once');
 assert.doesNotMatch(data.head,/one-day-tour-master\.css/,file+' must not load a second override stylesheet');
 assert.doesNotMatch(JSON.stringify(data.sections),/<style\b|\bstyle\s*=/i,file+' must not add inline styling outside the shared stylesheet');
 assert.ok(data.tail.includes('assets/js/locale.js')&&data.tail.includes('assets/js/global-shell.js'),file+' must retain shared locale and shell behavior');
 assert.ok(!data.tail.includes('one-day-tour-template-preview.js'),file+' must not load the master-only preview renderer');
 const packageCtas=[...data.sections['tour-packages'].matchAll(/<a\b(?=[^>]*\bone-day-tour-package-cta\b)[^>]*>([\s\S]*?)<\/a>/gi)];
 assert.ok(packageCtas.length>0,file+' must contain package CTAs');
 for(const [index,cta] of packageCtas.entries())assert.match(cta[1],/<i class="fa-brands fa-whatsapp" aria-hidden="true"><\/i><span>Tanya paket ini<\/span>/,file+' package CTA '+(index+1)+' must be authored in data');
 let expected=master;
 for(const id of slots)expected=expected.replace('<!-- ONE-DAY-TOUR:CONTENT:'+id+' -->',data.sections[id]);
 const html=fs.readFileSync(data.source_page,'utf8');
 const actual=html.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
 assert.equal(actual,expected,file+' generated page must exactly match the master and data');
 assert.equal((html.match(/assets\/css\/pages\/one-day-tour\.css\?v=/g)||[]).length,1,file+' generated page must load one shared stylesheet');
 assert.doesNotMatch(html,/one-day-tour-master\.css/,file+' generated page must not load the deleted override stylesheet');
}

// Validate reusable components inside each product slot, not only outer section wrappers.
const requiredComponents={
 hero:['one-day-tour-hero-actions','one-day-tour-button-icon','one-day-tour-hero-photo-credit'],
 'tour-highlights':['tour-benefit'],
 'tour-overview':['tour-description-layout','tour-description-copy','tour-description-media'],
 'featured-destinations':['tour-section-heading','tour-recommendation-row','tour-recommendation-card','tour-recommendation-media','tour-recommendation-overlay','tour-recommendation-body'],
 'tour-itinerary':['tour-itinerary-layout','tour-timeline','tour-timeline-item','tour-info-panel'],
 'tour-packages':['tour-pricing-layout','tour-pricing-explainer','tour-package-card','one-day-tour-package-cta'],
 'why-choose-this-tour':['tour-why-faq-layout','tour-why-panel','tour-faq-panel','tour-faq-grid'],
 'customer-reviews':['tour-reviews-heading','tour-reviews-controls','tour-review-arrow','tour-reviews-track','tour-review-card','tour-review-preview-note'],
 'closing-cta':['tour-final-cta','tour-primary-cta'],
 'related-one-day-tours':['tour-section-heading','tour-recommendation-row','tour-recommendation-card','tour-recommendation-body'],
 'editorial-summary':['tour-editorial-inner']
};
for(const file of dataFiles){
 const data=JSON.parse(fs.readFileSync('data/one-day-tours/'+file,'utf8'));
 for(const [section,classes] of Object.entries(requiredComponents)){
  for(const cls of classes)assert.match(data.sections[section],new RegExp('\\bclass="[^"]*\\b'+cls+'\\b'),file+' '+section+' must use shared master component '+cls);
 }
 assert.doesNotMatch(data.sections['featured-destinations'],/class="tour-itinerary-note"/,file+' destination section must not contain itinerary notes');
}

const css=fs.readFileSync('assets/css/pages/one-day-tour.css','utf8');
assert.ok(!fs.existsSync('assets/css/pages/one-day-tour-master.css'),'legacy second stylesheet must be deleted');
assert.doesNotMatch(css,/Bedugul|tour-recommendation-body em|one-day-tour-preview-banner/i,'shared stylesheet must not contain product-specific or unused preview rules');
assert.match(css,/\.one-day-tour-page \.tour-recommendation-overlay small\s*\{[^}]*font-size:\s*11px\s*!important;[^}]*text-transform:\s*lowercase/s,'category labels must remain lowercase 11px');
assert.match(css,/\.one-day-tour-page \.tour-benefits\s*\{[^}]*margin:\s*40px auto 0/s,'Tour Highlights spacing must remain unchanged');
assert.match(css,/\.one-day-tour-page > \.one-day-tour-hero \.bt-hero-copy\s*\{[^}]*padding:\s*30px 0 60px/s,'shared hero spacing must remain unchanged');
assert.match(css,/\.one-day-tour-page \.tour-itinerary-layout\s*\{[^}]*grid-template-columns:minmax\(0,1\.55fr\)/s,'shared itinerary desktop layout must remain available');
assert.match(css,/\.one-day-tour-page \.tour-pricing-layout\s*\{[^}]*grid-template-columns:minmax\(250px,\.88fr\)/s,'shared package desktop layout must remain available');
assert.match(css,/\.one-day-tour-page \.tour-why-faq-section \.tour-why-faq-layout\s*\{[^}]*grid-template-columns:minmax\(0,1fr\) minmax\(0,1fr\)/s,'shared Why/FAQ desktop layout must remain available');
console.log('PASS: single One Day Tour stylesheet, ten child pages including Bedugul, 11 master slots, direct data-to-page parity, and shared responsive component rules.');
