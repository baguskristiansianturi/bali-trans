import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync('bedugul-booking.html','utf8');
const destination='https://bali-trans-api-production.up.railway.app/member/?product=bedugul-tour-bali#bookings';
assert.ok(html.includes(destination),'Legacy Bedugul booking URL must route to authenticated member checkout');
assert.ok(html.includes('noindex,nofollow'),'Redirect page must remain out of search indexing');
console.log('PASS legacy Bedugul booking URL routes to authenticated member portal');
