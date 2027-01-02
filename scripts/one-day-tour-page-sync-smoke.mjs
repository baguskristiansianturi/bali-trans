import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const dataDir = 'data/one-day-tours';
const masterHtml = fs.readFileSync('one-day-tour-template.html', 'utf8');
const masterMain = masterHtml.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
assert.ok(masterMain, 'One Day Tour master main is missing');

const sectionIds = [
  'hero', 'tour-highlights', 'tour-overview', 'featured-destinations',
  'tour-itinerary', 'tour-packages', 'why-choose-this-tour',
  'customer-reviews', 'closing-cta', 'related-one-day-tours', 'editorial-summary'
];

function getSection(html, id) {
  const opening = new RegExp('<section\\b(?=[^>]*\\bdata-template-section="' + id + '")[^>]*>', 'i');
  const match = opening.exec(html);
  assert.ok(match, 'Missing section ' + id);
  const tokens = /<\/?section\b[^>]*>/gi;
  tokens.lastIndex = match.index;
  let depth = 0;
  let token;
  while ((token = tokens.exec(html))) {
    if (/^<\//.test(token[0])) depth--;
    else depth++;
    if (depth === 0) {
      return {
        opening: match[0],
        inner: html.slice(match.index + match[0].length, token.index)
      };
    }
  }
  assert.fail('Unclosed section ' + id);
}



function getClassNames(html) {
  const names = new Set();
  for (const match of html.matchAll(/\\bclass\\s*=\\s*(["'])(.*?)\\1/gs)) {
    for (const name of match[2].split(/\\s+/).filter(Boolean)) names.add(name);
  }
  return names;
}

// These appear only when a page has verified review ratings or a review-state note.
const optionalMasterClasses = new Set(['tour-review-stars', 'tour-review-preview-note']);

const masterOrder = [...masterMain.matchAll(/<section\b[^>]*data-template-section="([^"]+)"/g)].map(match => match[1]);
const files = fs.readdirSync(dataDir).filter(file => file.endsWith('.json')).sort();
assert.ok(files.length > 0, 'No One Day Tour data files found');

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'));
  const html = fs.readFileSync(data.source_page, 'utf8');
  const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
  assert.ok(main, data.source_page + ' has no main element');

  const outputOrder = [...main.matchAll(/<section\b[^>]*data-template-section="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(outputOrder, masterOrder, data.source_page + ' section order differs from master');

  for (const id of sectionIds) {
    const expected = getSection(masterMain, id);
    const actual = getSection(main, id);
    assert.equal(actual.opening, expected.opening, data.source_page + ' wrapper differs from master: ' + id);
    assert.equal(actual.inner, data.sections[id], data.source_page + ' content differs from its data source: ' + id);
    const expectedComponentClasses = [...getClassNames(expected.inner)]
      .filter(name => /^(tour-|one-day-tour-|bt-)/.test(name) && !optionalMasterClasses.has(name));
    const actualComponentClasses = getClassNames(actual.inner);
    const missingComponentClasses = expectedComponentClasses.filter(name => !actualComponentClasses.has(name));
    assert.deepEqual(missingComponentClasses, [], data.source_page + ' is missing master component classes in ' + id);
  }
  assert.ok(html.startsWith(data.head), data.source_page + ' metadata/head differs from its page data');
  assert.ok(html.endsWith(data.tail), data.source_page + ' scripts/tail differs from its page data');
}
console.log('PASS: ' + files.length + ' One Day Tour descendants match master section wrappers, order, and required component classes; page-specific content, metadata and scripts remain data-owned.');
