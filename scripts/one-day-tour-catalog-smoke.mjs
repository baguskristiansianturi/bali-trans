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
