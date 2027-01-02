import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {renderOneDayTour} from './one-day-tour-renderer.mjs';
const master=fs.readFileSync('one-day-tour-template.html','utf8');
const bedugulAdapter=fs.readFileSync('assets/js/pages/bedugul-live.js','utf8');
assert.doesNotMatch(bedugulAdapter,/document\.createElement|document\.createTextNode|\.hidden\s*=|one-day-tour-preview-banner/, 'Bedugul CMS adapter must not create new component tags or hide master sections');
assert.match(bedugulAdapter,/cloneNode\(true\)/, 'Bedugul CMS adapter must clone existing master components');
const files=fs.readdirSync('data/one-day-tours').filter(file=>file.endsWith('.json')).sort();
const expected=['hero','tour-highlights','tour-overview','featured-destinations','tour-itinerary','tour-packages','why-choose-this-tour','customer-reviews','closing-cta','related-one-day-tours','editorial-summary'];
assert.equal(files.length,10);
for(const file of files){
 const data=JSON.parse(fs.readFileSync(path.join('data/one-day-tours',file),'utf8'));
 assert.equal(data.schema_version,3,file+' schema version');
 assert.ok(data.content&&data.seo&&!data.sections&&!data.head&&!data.tail,file+' must be semantic data only');
 assert.doesNotMatch(JSON.stringify(data),/<\/?(?:section|div|article|p|span|a)\b|class\s*=|<svg\b|style\s*=|(?:fas|far|fab|fa-solid|fa-brands)\s+fa-/i,file+' contains HTML/design/icon markup');
 assert.equal(data.content.highlights.length,4,file+' highlights must remain four');
 assert.ok(data.content.destinations.cards.length&&data.content.itinerary.items.length,file+' must retain destination and itinerary records');
 assert.equal(data.content.packages.cards.length,2,file+' must retain two package options');
 assert.ok(data.content.whyChoose.reasons.length&&data.content.whyChoose.faq.items.length,file+' must retain Why Choose and FAQ records');
 const expectedHtml=renderOneDayTour(master,data),actual=fs.readFileSync(data.source_page,'utf8');
 assert.equal(actual,expectedHtml,file+' must be a deterministic render of current master and product data');
 const main=actual.match(/<main\b[\s\S]*?<\/main>/i)?.[0]||'';
 assert.deepEqual([...main.matchAll(/<section\b[^>]*data-template-section="([^"]+)"/g)].map(m=>m[1]),expected,file+' must have exactly the master section order');
 assert.equal((actual.match(/assets\/css\/pages\/one-day-tour\.css\?v=/g)||[]).length,1,file+' must inherit one family stylesheet');
 const cmsAdapter='./assets/js/pages/bedugul-live.js?v=20270102-master-compatible-1';
 assert.equal(actual.includes(cmsAdapter),data.source_page==='bedugul-tour.html',file+' Bedugul CMS adapter must be included only on the Bedugul product');
 assert.ok(!/bedugul-reviews\.js|data-odt-/.test(actual),file+' contains a duplicate review script or unfinished marker');
 assert.equal((actual.match(/class="tour-package-card"/g)||[]).length,2,file+' must use the shared two-card package layout');
 for(const packageCard of data.content.packages.cards) assert.ok(actual.includes('<span>'+packageCard.cta.label+'</span>'),file+' package CTA label must populate the master-owned span exactly once');

 assert.equal((actual.match(/class="tour-review-card"/g)||[]).length,data.content.reviews.items.length,file+' review records must use repeated master component');
 const relatedStart=main.indexOf('data-template-section="related-one-day-tours"');
 const relatedEnd=main.indexOf('</section>',relatedStart);
 const relatedSection=relatedStart>=0&&relatedEnd>=0?main.slice(relatedStart,relatedEnd+10):'';
 assert.ok(relatedSection.length,file+' must include related One Day Tour section');
 for(const card of data.content.related.cards){if(card.href){assert.ok([...["./bali-lovina-tour.html","./bedugul-and-jatiluwih-tour.html","./bedugul-and-tanah-lot-tour.html","./bedugul-tour.html","./east-nusa-penida-tour.html","./nort-waterfall-and-bedugul-tour.html","./nusadua-and-ubud-tour.html","./ubud-and-bedugul-tour.html","./west-and-east-nusa-penida-tour.html","./west-nusa-penida-tour.html"]].includes(card.href),file+' related-card links must point to a real One Day Tour detail page');assert.equal(card.ctaText,'Lihat detail tour',file+' linked related-card CTA must describe its detail destination');}else{assert.ok(!card.ctaText,file+' non-interactive related cards must not advertise a click action');}}
 assert.equal((relatedSection.match(/<em>/g)||[]).length,data.content.related.cards.filter(card=>card.href).length,file+' only linked related cards may show a CTA');
 assert.ok(relatedSection.includes('<i class="fas fa-arrow-right" aria-hidden="true"></i>')||data.content.related.cards.every(card=>!card.href),'Linked related cards must use the master arrow-right CTA icon');
 assert.ok(fs.readFileSync('assets/css/pages/one-day-tour.css','utf8').includes('.tour-related-section .tour-recommendation-body>em{display:inline-flex;align-items:center;gap:6px;margin-top:auto;color:#176b87;font-size:11px'),'Related-card CTA must remain smaller than the card title');
}
console.log('PASS: all ten descendants are exact deterministic renders of master markup from semantic JSON data.');
