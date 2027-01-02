import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync('one-day-tour-template.html', 'utf8');
const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
assert.ok(main, 'One Day Tour master main is missing');

const expected = [
  'hero',
  'tour-highlights',
  'tour-overview',
  'featured-destinations',
  'tour-itinerary',
  'tour-packages',
  'why-choose-this-tour',
  'customer-reviews',
  'closing-cta',
  'related-one-day-tours',
  'editorial-summary'
];
const actual = [...main.matchAll(/<section\b[^>]*data-template-section="([^"]+)"/g)].map(match => match[1]);
assert.deepEqual(actual, expected, 'Master must contain the exact 11 sections in the approved order');
assert.equal((main.match(/<section\b/gi) || []).length, 11, 'FAQ and other components must not add top-level sections');
assert.match(main, /<div class="tour-faq-panel"[^>]*>/, 'FAQ must remain a div component inside Why Choose');
assert.doesNotMatch(main, /<section\b[^>]*class="[^"]*tour-faq-panel"/i, 'FAQ must not be a separate section');
assert.match(html, /assets\/css\/pages\/one-day-tour\.css\?v=/, 'Master must load the shared One Day Tour stylesheet');
assert.equal((html.match(/assets\/css\/pages\/one-day-tour\.css\?v=/g) || []).length, 1, 'Master must load the shared One Day Tour stylesheet exactly once');
assert.doesNotMatch(html, /one-day-tour-master\.css|one-day-tour-template\.css|one-day-tour-template-preview\.js/, 'Master must not load superseded One Day Tour assets');
assert.match(html, /assets\/js\/global-shell\.js/, 'Master must retain the shared site shell');
assert.doesNotMatch(html, /<style\b/i, 'Master must not add inline styles');
console.log('PASS: One Day Tour master has exactly 11 sections in order, FAQ inside Why Choose, one shared stylesheet and shared shell.');