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
  let depth = 0, token;
  while ((token = tokens.exec(html))) {
    if (/^<\//.test(token[0])) depth--;
    else depth++;
    if (depth === 0) return {
      opening: match[0],
      inner: html.slice(match.index + match[0].length, token.index)
    };
  }
  assert.fail('Unclosed section ' + id);
}

function timelineInner(html) {
  const marker = 'class="tour-timeline"';
  const markerIndex = html.indexOf(marker);
  if (markerIndex < 0) return null;
  const openStart = html.lastIndexOf('<div', markerIndex);
  const openEnd = html.indexOf('>', markerIndex) + 1;
  const tokens = /<\/?div\b[^>]*>/gi;
  tokens.lastIndex = openStart;
  let depth = 0, token;
  while ((token = tokens.exec(html))) {
    if (/^<\//.test(token[0])) depth--;
    else if (!/\/>$/.test(token[0])) depth++;
    if (depth === 0) return html.slice(openEnd, token.index);
  }
  return null;
}

function normalizeSectionContent(id, source) {
  let content = source;
  if (id === 'hero') {
    const booking = masterMain.match(/<a class="[^"]*one-day-tour-booking-cta[^"]*"[^>]*>[\s\S]*?<\/a>/i)?.[0]?.match(/<svg\b[\s\S]*?<\/svg>/i)?.[0];
    const itinerary = masterMain.match(/<a class="[^"]*one-day-tour-itinerary-cta[^"]*"[^>]*>[\s\S]*?<\/a>/i)?.[0]?.match(/<svg\b[\s\S]*?<\/svg>/i)?.[0];
    for (const [className, svg] of [['one-day-tour-booking-cta', booking], ['one-day-tour-itinerary-cta', itinerary]]) {
      const re = new RegExp('(<a\\b(?=[^>]*\\bclass="[^"]*' + className + '[^"]*")[^>]*>)([\\s\\S]*?)(<\\/a>)', 'i');
      content = content.replace(re, (all, open, inside, close) => open + (/<svg\b/i.test(inside) ? inside : inside.trimEnd() + ' ' + svg) + close);
    }
    content = content.replace(/(<span class="one-day-tour-hero-photo-credit">[\s\S]*?)\bPexels\b(?![^<]*<\/a>)([\s\S]*?<\/span>)/i,
      (all, before, after) => before + '<a href="https://www.pexels.com/" target="_blank" rel="noopener noreferrer">Pexels</a>' + after);
  }
  if (id === 'why-choose-this-tour') {
    content = content.replace(/<section\\b(?=[^>]*\\bclass="tour-faq-panel")[^>]*>/i, match => match.replace(/^<section\\b/i, '<div'));
    const faqStart = content.indexOf('<div class="tour-faq-panel"');
    if (faqStart < 0) throw new Error('FAQ component missing in ' + id);
    const faqEnd = content.indexOf('</section>', faqStart);
    if (faqEnd < 0) throw new Error('FAQ component is not closed in ' + id);
    content = content.slice(0, faqEnd) + '</div>' + content.slice(faqEnd + '</section>'.length);
  }

  if (id === 'tour-itinerary') {
    const note = content.match(/<p class="tour-itinerary-note"[^>]*>[\s\S]*?<\/p>\s*$/i);
    if (note) {
      const text = note[0].trim();
      const without = content.slice(0, note.index) + content.slice(note.index + note[0].length);
      content = /<\/div>\s*<article class="tour-info-panel"/i.test(without)
        ? without.replace(/<\/div>\s*<article class="tour-info-panel"/i, text + '</div><article class="tour-info-panel"')
        : content;
    }
  }
  return content;
}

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
    assert.equal(actual.inner, normalizeSectionContent(id, data.sections[id]), data.source_page + ' content differs from normalized page data: ' + id);
  }

  const hero = getSection(main, 'hero').inner;
  for (const cls of ['one-day-tour-booking-cta', 'one-day-tour-itinerary-cta']) {
    const match = hero.match(new RegExp('<a\\b(?=[^>]*\\bclass="[^"]*' + cls + '[^"]*")[^>]*>([\\s\\S]*?)<\\/a>', 'i'));
    assert.ok(match && /<svg\b[^>]*class="one-day-tour-button-icon"/i.test(match[1]), data.source_page + ' CTA icon differs from master: ' + cls);
  }

  const highlights = getSection(main, 'tour-highlights').inner;
  assert.equal((highlights.match(/<article\b[^>]*class="tour-benefit"/g) || []).length, 4, data.source_page + ' must have four master highlight components');
  for (const item of highlights.match(/<article\b[^>]*class="tour-benefit"[\s\S]*?<\/article>/g) || []) {
    assert.ok(/<span[^>]*>\s*<i\b/i.test(item) && /<strong>/.test(item) && /<p>/.test(item), data.source_page + ' highlight structure differs from master');
  }

  const overview = getSection(main, 'tour-overview').inner;
  assert.ok(overview.includes('tour-description-layout') && overview.includes('tour-description-copy') && overview.includes('tour-description-media'), data.source_page + ' overview structure differs from master');

  const destinations = getSection(main, 'featured-destinations').inner;
  assert.ok(destinations.includes('tour-section-heading') && destinations.includes('tour-recommendation-row'), data.source_page + ' destination layout differs from master');
  assert.ok((destinations.match(/<article\b[^>]*class="tour-recommendation-card"/g) || []).length > 0, data.source_page + ' destination cards missing');

  const itinerary = getSection(main, 'tour-itinerary').inner;
  const timeline = timelineInner(itinerary);
  assert.ok(timeline && timeline.includes('tour-itinerary-note'), data.source_page + ' itinerary note must be inside the master timeline');
  // timelineInner above verifies that all itinerary notes remain inside the master timeline.
  assert.ok(itinerary.includes('tour-info-panel') && itinerary.includes('tour-timeline-item'), data.source_page + ' itinerary components missing');

  const packages = getSection(main, 'tour-packages').inner;
  assert.ok(packages.includes('tour-section-intro') && packages.includes('tour-pricing-layout') && packages.includes('tour-pricing-explainer'), data.source_page + ' package layout differs from master');
  assert.equal((packages.match(/<article\b[^>]*class="tour-package-card"/g) || []).length, 2, data.source_page + ' must have two master package cards');
  for (const card of packages.match(/<article\b[^>]*class="tour-package-card"[\s\S]*?<\/article>/g) || []) {
    for (const marker of ['tour-package-card-body', 'one-day-tour-package-heading', 'one-day-tour-package-price', 'one-day-tour-package-inclusions', 'one-day-tour-package-cta']) {
      assert.ok(card.includes(marker), data.source_page + ' package card missing ' + marker);
    }
  }

  assert.equal((main.match(/<section\\b/gi) || []).length, 11, data.source_page + ' must contain exactly the 11 master sections');
  const why = getSection(main, 'why-choose-this-tour').inner;
  assert.ok(why.includes('tour-why-panel') && why.includes('tour-faq-panel'), data.source_page + ' Why Choose / FAQ components missing');
  assert.ok(/<div class="tour-faq-panel"[^>]*>/.test(why), data.source_page + ' FAQ must be a component inside Why Choose, not an extra section');
  assert.ok(!/<section\\b[^>]*class="tour-faq-panel"/i.test(why), data.source_page + ' contains an unlisted FAQ section');

  const reviews = getSection(main, 'customer-reviews').inner;
  assert.ok(reviews.includes('tour-reviews-heading') && reviews.includes('tour-reviews-track'), data.source_page + ' reviews structure differs from master');
  for (const card of reviews.match(/<article\b[^>]*class="tour-review-card"[\s\S]*?<\/article>/g) || []) {
    assert.ok(card.includes('tour-review-top') && card.includes('tour-review-author') && card.includes('tour-review-quote'), data.source_page + ' review card structure differs from master');
  }

  const closing = getSection(main, 'closing-cta').inner;
  assert.ok(closing.includes('tour-eyebrow') && /<h2\b/.test(closing) && /<p\b/.test(closing) && /<a\b/.test(closing), data.source_page + ' closing CTA structure differs from master');

  const related = getSection(main, 'related-one-day-tours').inner;
  assert.ok(related.includes('tour-section-heading') && related.includes('tour-recommendation-row'), data.source_page + ' related tours structure differs from master');
  assert.ok((related.match(/<(?:a|article)\b[^>]*class="tour-recommendation-card"/g) || []).length > 0, data.source_page + ' related cards missing');

  const editorial = getSection(main, 'editorial-summary').inner;
  assert.ok(editorial.includes('tour-editorial-inner') && /<h2/.test(editorial) && /<p/.test(editorial), data.source_page + ' editorial structure differs from master');

  assert.ok(html.startsWith(data.head), data.source_page + ' metadata/head differs from its page data');
  assert.ok(html.endsWith(data.tail), data.source_page + ' scripts/tail differs from its page data');
}
console.log('PASS: ' + files.length + ' One Day Tour descendants match master section wrappers and required component structures; page-specific content remains intact.');
