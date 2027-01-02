import fs from 'node:fs';
import assert from 'node:assert/strict';
const page=fs.readFileSync('bali-private-transport.html','utf8');
const js=fs.readFileSync('assets/js/bali-private-transport.js','utf8');
const css=fs.readFileSync('assets/css/pages/tour-catalog.css','utf8');
const expected=[['Bali Car Charter','sewa-mobil-bali.html'],['Bali Airport Transfer','bali-airport-transfer.html'],['Bali Port Transfer','bali-port-transfer.html'],['Bali Intercity Transfer','bali-intercity-transfer.html']];
assert.match(page,/<title>Bali Private Transport \| Car Charter &amp; Transfers \| Bali Trans<\/title>/);
assert.match(page,/rel="canonical" href="https:\/\/baguskristiansianturi\.github\.io\/bali-trans\/bali-private-transport\.html"/);
assert.equal((page.match(/class="tc-card"/g)||[]).length,4,'catalogue must contain four transport service cards');
for(const [label,href] of expected){assert.ok(page.includes('<h4>'+label+'</h4>'),'missing '+label);assert.ok(page.includes('href="./'+href+'"'),'missing route '+href);}
assert.match(page,/Bali Intercity Transfer/,'use the established service name instead of “directly transfer”');
assert.match(page,/id="tc-transport-search"/);
assert.match(js,/applySearch/);
assert.match(css,/\.tc-card\{/);
assert.match(page,/assets\/css\/pages\/tour-catalog\.css/,'reuse Bali Day Tours catalogue design system');
assert.match(page,/global-shell\.js/,'use shared navigation and footer');
console.log('Bali Private Transport catalogue smoke: PASS');
