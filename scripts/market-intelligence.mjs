import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const registry = JSON.parse(fs.readFileSync(path.join(root, 'research/competitors.json'), 'utf8'));
const timeoutMs = 12000;
const userAgent = 'BaliTransMarketResearchBot/1.0 (+https://baguskristiansianturi.github.io/bali-trans/)';
const clean = (s = '') => s.replace(/<script\\b[\\s\\S]*?<\\/script>/gi, ' ').replace(/<style\\b[\\s\\S]*?<\\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&#39;|&apos;/gi, "'").replace(/&quot;/gi, '"').replace(/\\s+/g, ' ').trim();
const match = (html, re) => html.match(re)?.[1] ? clean(html.match(re)[1]) : '';
async function get(url) {
  const response = await fetch(url, { headers: { 'user-agent': userAgent, accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' }, signal: AbortSignal.timeout(timeoutMs), redirect: 'follow' });
  return { status: response.status, url: response.url, type: response.headers.get('content-type') || '', body: response.ok ? (await response.text()).slice(0, 2_000_000) : '' };
}
async function allowedByRobots(origin, target) {
  try {
    const r = await get(new URL('/robots.txt', origin).href);
    if (!r.body) return true;
    let group = false;
    for (const raw of r.body.split(/\\r?\\n/)) {
      const line = raw.split('#')[0].trim();
      if (!line) continue;
      const [key, ...rest] = line.split(':');
      const value = rest.join(':').trim();
      if (/^user-agent$/i.test(key.trim())) group = value === '*' || /BaliTransMarketResearchBot/i.test(value);
      else if (group && /^disallow$/i.test(key.trim()) && value) {
        const pathName = new URL(target).pathname;
        if (pathName.startsWith(value)) return false;
      }
    }
    return true;
  } catch { return true; }
}
function extract(html, base) {
  const title = match(html, /<title\\b[^>]*>([\\s\\S]*?)<\\/title>/i);
  const description = match(html, /<meta\\b(?=[^>]*name=['"]description['"])[^>]*content=['"]([^'"]*)['"][^>]*>/i);
  const headings = [...html.matchAll(/<h[1-3]\\b[^>]*>([\\s\\S]*?)<\\/h[1-3]>/gi)].map(m => clean(m[1])).filter(Boolean).slice(0, 35);
  const anchors = [...html.matchAll(/<a\\b[^>]*href=['"]([^'"]+)['"][^>]*>([\\s\\S]*?)<\\/a>/gi)];
  const links = anchors.map(m => ({ url: (() => { try { return new URL(m[1], base).href; } catch { return ''; } })(), text: clean(m[2]) })).filter(x => x.url);
  const blogLinks = links.filter(x => /blog|article|journal|guide|news|story/i.test(x.url + ' ' + x.text)).slice(0, 30);
  const priceMentions = [...new Set((clean(html).match(/(?:IDR|Rp\\.?|USD|\\$)\\s?[\\d,.]+(?:\\s?(?:k|m|million|thousand))?/gi) || []))].slice(0, 20);
  const canonical = match(html, /<link\\b(?=[^>]*rel=['"]canonical['"])[^>]*href=['"]([^'"]+)['"][^>]*>/i);
  return { title, description, headings, blogLinks, priceMentions, canonical, internalLinkCount: links.filter(x => { try { return new URL(x.url).hostname === new URL(base).hostname; } catch { return false; } }).length };
}
const results = [];
for (const competitor of registry.competitors) {
  const observedAt = new Date().toISOString();
  try {
    const origin = new URL(competitor.url).origin;
    if (!(await allowedByRobots(origin, competitor.url))) {
      results.push({ name: competitor.name, url: competitor.url, observedAt, status: 'skipped-robots', note: 'robots.txt disallows this page path.' });
      continue;
    }
    const page = await get(competitor.url);
    results.push({ name: competitor.name, url: competitor.url, observedAt, status: page.status, finalUrl: page.url, ...extract(page.body, page.url) });
  } catch (error) {
    results.push({ name: competitor.name, url: competitor.url, observedAt, status: 'fetch-error', error: String(error).slice(0, 240) });
  }
}
const report = { generatedAt: new Date().toISOString(), market: registry.market, methodology: 'Public homepage observation only. No login, paywall, CAPTCHA bypass, private analytics, or sales data. Prices and links are page snippets, not verified quotes or availability.', competitors: results };
fs.mkdirSync(path.join(root, 'artifacts'), { recursive: true });
fs.writeFileSync(path.join(root, 'artifacts', 'market-intelligence.json'), JSON.stringify(report, null, 2));
const lines = ['# Bali Trans — public competitor intelligence', '', '- Generated: ' + report.generatedAt, '- Competitors configured: ' + results.length, '', '> Public page observations only. This report does not reveal competitor revenue, bookings, conversion rates, or private sales.', ''];
for (const c of results) {
  lines.push('## ' + c.name, '', '- Website: ' + c.url, '- Status: ' + c.status, '- Observed: ' + c.observedAt);
  if (c.title) lines.push('- Page title: ' + c.title);
  if (c.description) lines.push('- Description: ' + c.description);
  if (c.headings?.length) lines.push('- Visible topic headings: ' + c.headings.join(' · '));
  if (c.priceMentions?.length) lines.push('- Price-like text (unverified snippets): ' + c.priceMentions.join(', '));
  if (c.blogLinks?.length) lines.push('- Article/content links: ' + c.blogLinks.map(x => '[' + (x.text || x.url) + '](' + x.url + ')').join(' · '));
  if (c.error) lines.push('- Fetch note: ' + c.error);
  lines.push('');
}
lines.push('## What this cannot tell us', '', 'Competitor sales, profit, booking volume, advertising spend, actual keyword rankings, search volume, and conversion rates are not public homepage facts. Obtain authorized analytics or report these as unknown.', '');
const markdown = lines.join('\\n');
fs.writeFileSync(path.join(root, 'artifacts', 'market-intelligence.md'), markdown);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown + '\\n');
console.log(markdown);
