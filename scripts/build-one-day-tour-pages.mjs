import fs from 'node:fs';
import path from 'node:path';
import { normalizeOneDayTourSection } from './one-day-tour-section-normalizers.mjs';

const dataDir = 'data/one-day-tours';
const masterHtml = fs.readFileSync('one-day-tour-template.html', 'utf8');
const masterMain = masterHtml.match(/<main\b[\s\S]*?<\/main>/i)?.[0];
if (!masterMain) throw new Error('One Day Tour master <main> is missing.');

const sectionIds = [
  'hero', 'tour-highlights', 'tour-overview', 'featured-destinations',
  'tour-itinerary', 'tour-packages', 'why-choose-this-tour',
  'customer-reviews', 'closing-cta', 'related-one-day-tours', 'editorial-summary'
];

function sectionBounds(html, id) {
  const opening = new RegExp('<section\\b(?=[^>]*\\bdata-template-section="' + id + '")[^>]*>', 'i');
  const match = opening.exec(html);
  if (!match) throw new Error('Master section missing: ' + id);
  const openEnd = match.index + match[0].length;
  const tokens = /<\/?section\b[^>]*>/gi;
  tokens.lastIndex = match.index;
  let depth = 0, token;
  while ((token = tokens.exec(html))) {
    if (/^<\//.test(token[0])) depth--;
    else depth++;
    if (depth === 0) return { start: openEnd, end: token.index };
  }
  throw new Error('Unclosed master section: ' + id);
}

function replaceSection(html, id, content) {
  const bounds = sectionBounds(html, id);
  return html.slice(0, bounds.start) + content + html.slice(bounds.end);
}

const normalizeSectionContent = (id, source) => normalizeOneDayTourSection(id, source, masterMain);

const files = fs.readdirSync(dataDir).filter(file => file.endsWith('.json')).sort();
if (!files.length) throw new Error('No One Day Tour data files found.');
const masterOrder = [...masterMain.matchAll(/<section\b[^>]*data-template-section="([^"]+)"/g)].map(match => match[1]);
const generated = [];

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'));
  if (!data.source_page || path.basename(data.source_page) !== data.source_page || !data.source_page.endsWith('.html')) {
    throw new Error('Unsafe or missing source_page in ' + file);
  }
  if (!data.head || !data.tail || !data.sections) throw new Error('Incomplete page data: ' + file);
  for (const id of sectionIds) {
    if (typeof data.sections[id] !== 'string') throw new Error(file + ' is missing section content: ' + id);
  }

  let main = masterMain;
  for (const id of sectionIds) main = replaceSection(main, id, normalizeSectionContent(id, data.sections[id]));

  const outputOrder = [...main.matchAll(/<section\b[^>]*data-template-section="([^"]+)"/g)].map(match => match[1]);
  if (JSON.stringify(masterOrder) !== JSON.stringify(outputOrder)) {
    throw new Error('Section order changed while assembling ' + data.source_page);
  }

  fs.writeFileSync(data.source_page, data.head + main + data.tail);
  generated.push(data.source_page);
}
console.log('Built ' + generated.length + ' One Day Tour pages from one master: ' + generated.join(', '));
