import fs from 'node:fs';
import assert from 'node:assert/strict';

const page=fs.readFileSync('bali-one-day-tour.html','utf8');
const files=fs.readdirSync('data/one-day-tours').filter(file=>file.endsWith('.json'));
const data=files.map(file=>JSON.parse(fs.readFileSync('data/one-day-tours/'+file,'utf8')));
const links=[...page.matchAll(/<a class="tc-(?:photo|link)" href="\.\/([^"]+\.html)"/g)].map(match=>match[1]);

assert.equal(files.length,9,'expected nine One Day Tour product data files');
assert.equal(links.length,18,'catalog must render image and detail links for each product');
assert.deepEqual([...new Set(links)].sort(),data.map(item=>item.source_page).sort(),'catalog links must exactly match product source pages');
assert.match(page,/<title>Bali One Day Tour Packages \| Bali Trans<\/title>/);
assert.match(page,/bali-one-day-tour\.html/);
assert.doesNotMatch(page,/tc-region-filter|Filter kawasan/i);
assert.match(page,/tc-editorial/);

const editorial=page.match(/<section class="tc-editorial"[\s\S]*?<\/section>/)?.[0]||'';
const editorialWords=editorial.replace(/<[^>]+>/g,' ').trim().split(/\s+/).filter(Boolean).length;
assert.ok(editorialWords<=200,'editorial copy must not exceed 200 words');
assert.equal(fs.existsSync('full-day-tour-bali.html'),false,'legacy catalogue URL must be deleted');
assert.equal(fs.existsSync('assets/js/full-day-tour-bali.js'),false,'legacy catalogue script must be deleted');
assert.equal(fs.existsSync('assets/js/pages/one-day-tour-live.js'),false,'unused legacy CMS catalogue script must be deleted');
assert.deepEqual([...page.matchAll(/href="#tc-group-([^"]+)"/g)].map(match=>match[1]),['normal','long','combination','island'],'approved catalogue group taxonomy/order must remain unchanged');

assert.deepEqual([...page.matchAll(/href="#tc-group-([^"]+)"/g)].map(m=>m[1]),['normal','long','combination','island']);
for(const label of ['Normal Trip','Long Trip','Combinations Trip','Trip Antar Pulau']) assert.ok(page.includes('>'+label+'</a>') || page.includes('>'+label+'</h3>'), 'missing category label '+label);
console.log('One Day Tour catalogue smoke passed: nine product pages, exact links, fixed taxonomy, no legacy route/filter, and editorial copy under 200 words.');
