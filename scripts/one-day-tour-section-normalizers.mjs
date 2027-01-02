import assert from "node:assert/strict";

function masterSvg(masterMain, className) {
  const anchor = masterMain.match(new RegExp('<a class="[^"]*' + className + '[^"]*"[^>]*>[\\s\\S]*?<\\/a>', "i"))?.[0];
  const svg = anchor?.match(/<svg\b[\s\S]*?<\/svg>/i)?.[0];
  assert.ok(svg, "Master CTA SVG missing: " + className);
  return svg;
}

function findDivBounds(html, className) {
  const marker = new RegExp('\\bclass="[^"]*\\b' + className + '\\b[^"]*"', "i").exec(html);
  if (!marker) return null;
  const openingStart = html.lastIndexOf("<div", marker.index);
  const openingEnd = html.indexOf(">", marker.index) + 1;
  if (openingStart < 0 || openingEnd <= openingStart) return null;
  const tokens = /<\/?div\b[^>]*>/gi;
  tokens.lastIndex = openingStart;
  let depth = 0;
  let token;
  while ((token = tokens.exec(html))) {
    if (/^<\//.test(token[0])) depth--;
    else if (!/\/>$/.test(token[0])) depth++;
    if (depth === 0) return { openEnd: openingEnd, closeStart: token.index };
  }
  return null;
}

function normalizeHero(content, masterMain) {
  for (const [className, svg] of [
    ["one-day-tour-booking-cta", masterSvg(masterMain, "one-day-tour-booking-cta")],
    ["one-day-tour-itinerary-cta", masterSvg(masterMain, "one-day-tour-itinerary-cta")]
  ]) {
    const re = new RegExp('(<a\\b(?=[^>]*\\bclass="[^"]*' + className + '[^"]*")[^>]*>)([\\s\\S]*?)(<\\/a>)', "i");
    content = content.replace(re, (all, open, inside, close) =>
      open + (/<svg\b/i.test(inside) ? inside : inside.trimEnd() + " " + svg) + close
    );
  }
  return content.replace(
    /(<span class="one-day-tour-hero-photo-credit">[\s\S]*?)\bPexels\b(?![^<]*<\/a>)([\s\S]*?<\/span>)/i,
    (all, before, after) => before + '<a href="https://www.pexels.com/" target="_blank" rel="noopener noreferrer">Pexels</a>' + after
  );
}

function normalizeFaq(content) {
  content = content.replace(/<section\b(?=[^>]*\bclass="tour-faq-panel")[^>]*>/i, match => match.replace(/^<section\b/i, "<div"));
  const faqStart = content.indexOf('<div class="tour-faq-panel"');
  assert.ok(faqStart >= 0, "FAQ component missing in Why Choose This Tour");
  const faqEnd = content.indexOf("</section>", faqStart);
  assert.ok(faqEnd >= 0, "FAQ component closing tag is missing");
  return content.slice(0, faqEnd) + "</div>" + content.slice(faqEnd + "</section>".length);
}

function normalizeItinerary(content) {
  let timeline = findDivBounds(content, "tour-timeline");
  assert.ok(timeline, "Tour Itinerary must contain .tour-timeline");
  const notePattern = /<p\b(?=[^>]*\bclass="[^"]*\btour-itinerary-note\b[^"]*")[^>]*>[\s\S]*?<\/p>/gi;
  const externalNotes = [...content.matchAll(notePattern)].filter(match =>
    match.index < timeline.openEnd || match.index >= timeline.closeStart
  );
  if (!externalNotes.length) return content;
  const notes = externalNotes.map(match => match[0].trim());
  for (const match of [...externalNotes].reverse()) {
    content = content.slice(0, match.index) + content.slice(match.index + match[0].length);
  }
  timeline = findDivBounds(content, "tour-timeline");
  assert.ok(timeline, "Tour Itinerary timeline disappeared during normalization");
  return content.slice(0, timeline.closeStart) + "\n" + notes.join("\n") + "\n" + content.slice(timeline.closeStart);
}

function normalizeRelatedTours(content) {
  return content.replace(
    /<article\b(?=[^>]*\bclass="[^"]*\btour-recommendation-card\b[^"]*")[^>]*>[\s\S]*?<\/article>/gi,
    card => {
      const opening = card.match(/^<article\b[^>]*>/i)?.[0];
      assert.ok(opening, "Related tour card opening tag is missing");
      let nextOpening = opening.replace(/^<article\b/i, "<a");
      if (!/\bhref\s*=/.test(nextOpening)) {
        nextOpening = nextOpening.replace(/\bclass="([^"]*)"/i, (all, classes) => {
          const tokens = classes.split(/\s+/).filter(Boolean);
          if (!tokens.includes("tour-recommendation-card-pending")) tokens.push("tour-recommendation-card-pending");
          return 'class="' + tokens.join(" ") + '"';
        });
      }
      const inner = card.slice(opening.length, card.lastIndexOf("</article>"));
      return nextOpening + inner + "</a>";
    }
  );
}

export function normalizeOneDayTourSection(id, source, masterMain) {
  let content = source;
  if (id === "hero") content = normalizeHero(content, masterMain);
  if (id === "why-choose-this-tour") content = normalizeFaq(content);
  if (id === "tour-itinerary") content = normalizeItinerary(content);
  if (id === "related-one-day-tours") content = normalizeRelatedTours(content);
  return content;
}