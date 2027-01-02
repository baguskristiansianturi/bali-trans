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
 assert.ok(typeof data.head==='string'&&data.head.includes('</head>'),file+' must provide its page-specific SEO head');
 assert.ok(data.head.includes('assets/css/navigation.css'),file+' must load shared navigation CSS');
 assert.ok(data.head.includes('assets/css/pages/one-day-tour.css'),file+' must load the shared One Day Tour layout CSS');
 assert.ok(data.head.includes('assets/css/pages/one-day-tour-master.css'),file+' must load the shared One Day Tour master CSS');
 assert.ok(data.head.includes('assets/css/global-shell.css'),file+' must load shared global shell CSS');
 assert.ok(data.head.includes('fonts.googleapis.com/css2?family=Inter:'),file+' must use the shared Inter content font');
 assert.ok(data.head.includes('fonts.googleapis.com/css2?family=Manrope:'),file+' must use the shared Manrope shell font');
 assert.doesNotMatch(JSON.stringify(data.sections),/<style\\b|\\bstyle\\s*=/i,file+' must not introduce page-specific inline styling outside the shared master stylesheet');
 assert.ok(typeof data.tail==='string'&&data.tail.includes('</body>')&&data.tail.includes('</html>'),file+' must provide a complete document tail');
 assert.ok(data.tail.includes('assets/js/locale.js'),file+' must load shared locale behavior');
 assert.ok(data.tail.includes('assets/js/global-shell.js'),file+' must load the shared navbar/footer shell');
 assert.ok(!data.tail.includes('one-day-tour-template-preview.js'),file+' must not load the master-only preview renderer');
 let expected=master;
 for(const id of slots){
  let section=data.sections[id];
  if(id==='tour-packages'){
   let ctaCount=0;
   section=section.replace(/(<a\b(?=[^>]*\bone-day-tour-package-cta\b)[^>]*>)[\s\S]*?(<\/a>)/gi,(_match,open,close)=>{
    ctaCount++;
    return open+'<i class="fa-brands fa-whatsapp" aria-hidden="true"></i><span>Tanya paket ini</span>'+close;
   });
   assert.ok(ctaCount>0,file+' must have package CTA buttons');
   assert.equal((section.match(/fa-whatsapp/g)||[]).length,ctaCount,file+' package CTAs must use WhatsApp icons');
   assert.equal((section.match(/Tanya paket ini/g)||[]).length,ctaCount,file+' package CTAs must use the shared label');
  }
  expected=expected.replace('<!-- ONE-DAY-TOUR:CONTENT:'+id+' -->',section);
 }
 const html=fs.readFileSync(data.source_page,'utf8'),actual=html.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
 assert.ok(actual,file+' generated main missing');
 assert.equal(actual,expected,file+' generated page structure/content must exactly match the current master and JSON source');
 assert.ok(!actual.includes('ONE-DAY-TOUR:CONTENT:'),file+' has unresolved master slots');
 assert.ok(html.includes('one-day-tour-master.css?v=20270102-shared-category-label-11px-1'),file+' must load the current shared master stylesheet');
 for(const dependency of ['assets/css/navigation.css','assets/css/pages/one-day-tour.css','assets/css/pages/one-day-tour-master.css','assets/css/global-shell.css','assets/js/locale.js','assets/js/global-shell.js']){
  assert.ok(html.includes(dependency),file+' generated page is missing shared dependency '+dependency);
 }
 assert.ok(html.includes('fonts.googleapis.com/css2?family=Inter:'),file+' generated page must use Inter for content');
 assert.ok(html.includes('fonts.googleapis.com/css2?family=Manrope:'),file+' generated page must use Manrope for the shared shell');
 /* shared font dependencies are verified independently of page-specific SEO metadata */
 for(const dependency of [] ){
  assert.ok(html.includes(dependency),file+' generated page is missing shared dependency '+dependency);
 }
}
const destinationCardCss=fs.readFileSync('assets/css/pages/one-day-tour.css','utf8');
for(const file of dataFiles){
 const data=JSON.parse(fs.readFileSync('data/one-day-tours/'+file,'utf8'));
 const cards=[...data.sections['featured-destinations'].matchAll(/<article class="tour-recommendation-card">([\s\S]*?)<\/article>/g)];
 assert.ok(cards.length>0,file+' must contain featured destination cards');
 for(const [index,card] of cards.entries()){
  const media=card[1].match(/<div class="tour-recommendation-media">([\s\S]*?)<\/div>/)?.[1]||'';
  assert.match(media,/<span class="tour-recommendation-overlay"><small>[^<]+<\/small><\/span>$/,file+' destination '+(index+1)+' must show only its category label inside the image');
  assert.doesNotMatch(card[1],/<em>|fa-map-marker-alt|tour-recommendation-location|location-label|(?:^|>)\\s*(?:lokasi|alamat)\\s*:/i,file+' destination card must not contain separate location text or location data');
  assert.doesNotMatch(media,/<\/span><\/span>$/,file+' destination image must not contain an unmatched closing span');
  assert.doesNotMatch(card[1],/<small>DESTINASI\\s+\\d+/i,file+' must not use numbered destination labels');
 }
 assert.match(data.sections['editorial-summary'],/class="tour-editorial-inner"/,file+' Editorial Summary must use the shared typography class');
}
assert.match(destinationCardCss,/\.tour-places-section \.tour-recommendation-overlay small\{[^}]*font-size:12px/s,'Desktop destination overlay must be 12px');
assert.match(destinationCardCss,/\.tour-places-section \.tour-recommendation-overlay small\{[^}]*font-size:11px/s,'Mobile category overlay must be 11px');
assert.doesNotMatch(destinationCardCss,/tour-recommendation-body em/,'Destination cards must not retain legacy location-label styling');
assert.match(destinationCardCss,/\.tour-editorial-inner h2\{margin:0 0 12px;color:var\(--ink\);font-size:clamp\(23px,2\.6vw,30px\);font-weight:550/s,'Editorial heading must share section heading typography');
assert.match(destinationCardCss,/\.tour-editorial-inner p\{margin:0 0 14px;color:var\(--body\);font-size:14px;font-weight:400;line-height:1\.9\}/,'Editorial copy must use shared body color and size');
const masterCss=fs.readFileSync('assets/css/pages/one-day-tour-master.css','utf8');
assert.doesNotMatch(masterHtml,/<style>[\s\S]*?tour-recommendation-overlay small/i,'Category label styling must not be isolated in the preview document head');
assert.match(masterHtml,/one-day-tour-master\.css\?v=20270102-shared-category-label-11px-1/,'Master preview must load the current shared family stylesheet');
assert.match(masterCss,/\.one-day-tour-page \.tour-recommendation-overlay small\s*\{[^}]*font-size:\s*11px\s*!important;[^}]*text-transform:\s*lowercase/s,'Every One Day Tour category label must be lowercase and exactly 11px at all viewports');

assert.match(masterCss,/\.tour-benefits\s*\{[^}]*background:\s*transparent/s,'Tour Highlights panel must have no background');
assert.match(masterCss,/\.tour-benefits\s*\{[^}]*margin:\s*40px auto 0/s,'Tour Highlights must begin 40px below the Hero');
assert.match(masterCss,/\.one-day-tour-page > \.one-day-tour-hero \.bt-hero-copy\s*\{[^}]*padding:\s*30px 0 60px/s,'Hero copy must use 30px top and 60px bottom spacing');

assert.match(masterCss,/\.one-day-tour-page \.tour-editorial-section\s*\{[^}]*margin-top:\s*60px/s,'Editorial section must retain the 60px gap used by all sections after Tour Highlights');
assert.match(masterCss,/\.tour-benefits\s*\{[^}]*border:\s*0/s,'Tour Highlights panel must have no border');
assert.match(masterCss,/\.tour-benefit>span\s*\{[^}]*background:\s*transparent/s,'Tour Highlights icon must not sit in a background chip');
const baseCss=fs.readFileSync('assets/css/pages/one-day-tour.css','utf8');
assert.match(baseCss,/\.one-day-tour-page \.tour-benefit>span\s*\{[^}]*border-radius:\s*0[^}]*background:\s*transparent/s,'Base Tour Highlights icon must have no circular background');
assert.match(baseCss,/\.one-day-tour-page \.tour-benefit>span\s*\{[^}]*width:auto[^}]*height:auto/s,'Base Tour Highlights icon must not reserve a circular box');
console.log('PASS: shared One Day Tour master, '+dataFiles.length+' data records, exact generated-page parity, shared shell dependencies, WhatsApp package CTAs, and unboxed Tour Highlights.');

assert.match(masterCss,/\.one-day-tour-page\s*>\s*\.one-day-tour-hero\s+\.tour-breadcrumb\s*\{[^}]*margin:\s*0 0 45px/s,'Desktop breadcrumb-to-eyebrow rhythm must remain 45px');
assert.match(masterCss,/\.one-day-tour-page\s*>\s*\.one-day-tour-hero\s+\.bt-hero-copy\s*\{[^}]*padding:\s*30px 0 60px/s,'Hero copy must use 30px top and 60px bottom content spacing');
assert.match(masterCss,/\.one-day-tour-page\s*>\s*\.one-day-tour-hero\s+\.bt-hero-content\s*\{[^}]*min-height:\s*0/s,'Hero content must size to its content rather than a fixed minimum height');
assert.match(masterCss,/\.one-day-tour-page\s*>\s*\.one-day-tour-hero\s+\.bt-hero-content h1\s*\{[^}]*margin:\s*0 0 15px/s,'Hero title-to-description spacing must be 15px');
assert.match(masterCss,/\.one-day-tour-page\s*>\s*\.one-day-tour-hero\s+\.one-day-tour-hero-actions\s*\{[^}]*margin-top:\s*20px/s,'Hero description-to-button spacing must be 20px');
assert.match(masterCss,/\.bt-eyebrow\s*\{[^}]*line-height:\s*15px/s,'Hero eyebrow line height must remain 15px for the title rhythm');



assert.match(masterCss,/\.one-day-tour-page\s*>\s*\.one-day-tour-hero\s*\{[^}]*min-height:\s*0/s,'One Day Tour Hero must use content-led height');
assert.doesNotMatch(masterCss,/\.one-day-tour-page\s*>\s*\.one-day-tour-hero\s+\.one-day-tour-hero-actions\s+\.tour-primary-cta\s*\{[^}]*\b(?:min-height|padding)\s*:/s,'Hero spacing must preserve the original CTA dimensions');

assert.match(masterCss,/\.one-day-tour-page\s*>\s*\.one-day-tour-hero\s+\.bt-eyebrow\s*\{[^}]*font-size:\s*13px/s,'Desktop One Day Tour hero eyebrow must be 13px');
assert.match(masterCss,/@media\s*\(max-width:\s*1024px\)[\s\S]*?\.one-day-tour-page\s*>\s*\.one-day-tour-hero\s+\.bt-eyebrow\s*\{[^}]*font-size:\s*13px/s,'Mobile/tablet One Day Tour hero eyebrow must be 13px');
