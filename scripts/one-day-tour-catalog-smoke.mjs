import fs from 'node:fs';
import assert from 'node:assert/strict';

const page=fs.readFileSync('bali-day-tours.html','utf8');
const css=fs.readFileSync('assets/css/pages/tour-catalog.css','utf8');
const files=fs.readdirSync('data/one-day-tours').filter(file=>file.endsWith('.json'));
const data=files.map(file=>JSON.parse(fs.readFileSync('data/one-day-tours/'+file,'utf8')));
const links=[...page.matchAll(/<a class="tc-(?:photo|link)" href="\.\/([^"]+\.html)"/g)].map(match=>match[1]);

assert.ok(files.length>0,'expected at least one One Day Tour product data file');
assert.equal(links.length,files.length*2,'catalog must render image and detail links for each product');
assert.deepEqual([...new Set(links)].sort(),data.map(item=>item.source_page).sort(),'catalog links must exactly match product source pages');
for(const item of data) assert.ok(page.includes('id="'+item.source_page.replace(/\.html$/,'')+'"'),'catalog must expose a stable anchor for '+item.source_page);
assert.doesNotMatch(page,/bali-one-day-tour\.html/,'published catalogue must not contain the retired URL');
assert.match(page,/<title>Bali Day Tours – Private Full-Day Trips \| Bali Trans<\/title>/);
assert.match(page,/bali-day-tours\.html/);
assert.doesNotMatch(page,/tc-region-filter|Filter kawasan/i);
assert.match(page,/tc-editorial/);

const editorial=page.match(/<section class="tc-editorial"[\s\S]*?<\/section>/)?.[0]||'';
const editorialWords=editorial.replace(/<[^>]+>/g,' ').trim().split(/\s+/).filter(Boolean).length;
assert.ok(editorialWords>=250,'editorial copy must contain at least 250 words for SEO');

assert.match(css,/\.tc-trip-group\{margin:0 0 60px;/,'desktop category spacing must be 60px');
assert.match(css,/\.tc-trip-group\{margin-bottom:60px;/,'mobile category spacing must be 60px');
assert.match(css,/\.tc-bottom\{margin-bottom:50px;padding:30px 0;/,'desktop CTA must have 50px outer gap before the footer');
assert.match(css,/\.tc-bottom\{margin-bottom:50px;padding:23px 0\}/,'mobile CTA must have 50px outer gap before the footer');

assert.equal(fs.existsSync('bali-one-day-tour.html'),false,'retired Bali One Day Tour URL must not be generated or published');
assert.equal(fs.existsSync('assets/js/bali-one-day-tour.js'),false,'retired Bali One Day Tour script must not remain');
assert.ok(fs.existsSync('assets/js/bali-day-tours.js'),'Bali Day Tours catalogue script must exist');
assert.match(fs.readFileSync('bali-day-tours-template.html','utf8'),/assets\/js\/bali-day-tours\.js/);
assert.equal(fs.existsSync('full-day-tour-bali.html'),false,'older legacy catalogue URL must remain retired');
assert.equal(fs.existsSync('assets/js/full-day-tour-bali.js'),false,'legacy catalogue script must be deleted');
assert.equal(fs.existsSync('assets/js/pages/one-day-tour-live.js'),false,'unused legacy CMS catalogue script must be deleted');
assert.deepEqual([...page.matchAll(/href="#tc-group-([^"]+)"/g)].map(match=>match[1]),['normal','long','combination','island'],'approved catalogue group taxonomy/order must remain unchanged');

assert.deepEqual([...page.matchAll(/href="#tc-group-([^"]+)"/g)].map(m=>m[1]),['normal','long','combination','island']);
for(const label of ['Normal Trip','Long Trip','Combinations Trip','Trip Antar Pulau']) assert.ok(page.includes('>'+label+'</a>') || page.includes('>'+label+'</h3>'), 'missing category label '+label);
for(const [id,label] of Object.entries({normal:'Normal Trip',long:'Long Trip',combination:'Combinations Trip',island:'Trip Antar Pulau'})){
 const section=page.match(new RegExp('<section class="tc-trip-group"[^>]*data-group="'+id+'"[\\s\\S]*?<\\/section>'))?.[0]||'';
 assert.ok(section.includes('<h3 id="tc-heading-'+id+'">'+label+'</h3>'),id+' heading must match its category');
 const tags=[...section.matchAll(/<span class="tc-tag">([^<]+)/g)].map(m=>m[1]);
 assert.ok(tags.length>0,id+' category must contain labelled cards');
 assert.ok(tags.every(tag=>tag===label),id+' card labels must match the category');
}
console.log('Bali Day Tours catalogue smoke passed: '+files.length+' product pages, exact links, fixed taxonomy, retired route cleanup, and editorial copy of at least 250 words.');
