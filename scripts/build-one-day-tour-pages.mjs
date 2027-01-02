import fs from 'node:fs';
import path from 'node:path';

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

function masterSvg(className) {
  const anchor = masterMain.match(new RegExp('<a class="[^"]*' + className + '[^"]*"[^>]*>[\\s\\S]*?<\\/a>', 'i'))?.[0];
  const svg = anchor?.match(/<svg\b[\s\S]*?<\/svg>/i)?.[0];
  if (!svg) throw new Error('Master CTA SVG missing: ' + className);
  return svg;
}

const bookingSvg = masterSvg('one-day-tour-booking-cta');
const itinerarySvg = masterSvg('one-day-tour-itinerary-cta');

function normalizeSectionContent(id, source) {
  let content = source;
  if (id === 'hero') {
    for (const [className, svg] of [
      ['one-day-tour-booking-cta', bookingSvg],
      ['one-day-tour-itinerary-cta', itinerarySvg]
    ]) {
      const re = new RegExp('(<a\\b(?=[^>]*\\bclass="[^"]*' + className + '[^"]*")[^>]*>)([\\s\\S]*?)(<\\/a>)', 'i');
      content = content.replace(re, (all, open, inside, close) =>
        open + (/<svg\b/i.test(inside) ? inside : inside.trimEnd() + ' ' + svg) + close
      );
    }
    content = content.replace(
      /(<span class="one-day-tour-hero-photo-credit">[\s\S]*?)\bPexels\b(?![^<]*<\/a>)([\s\S]*?<\/span>)/i,
      (all, before, after) => before + '<a href="https://www.pexels.com/" target="_blank" rel="noopener noreferrer">Pexels</a>' + after
    );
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
    const noteMatch = content.match(/<p class="tour-itinerary-note"[^>]*>[\s\S]*?<\/p>\s*$/i);
    if (noteMatch) {
      const note = noteMatch[0].trim();
      const withoutOuterNote = content.slice(0, noteMatch.index) + content.slice(noteMatch.index + noteMatch[0].length);
      const timelineEnd = /<\/div>\s*<article class="tour-info-panel"/i;
      if (timelineEnd.test(withoutOuterNote)) {
        content = withoutOuterNote.replace(timelineEnd, note + '</div><article class="tour-info-panel"');
      }
    }
  }
  return content;
}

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
