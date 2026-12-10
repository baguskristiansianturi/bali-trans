import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const htmlFiles = [];
const ignored = new Set(['.git', 'node_modules', '.github', 'admin']);
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignored.has(entry.name)) walk(path.join(dir, entry.name));
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      htmlFiles.push(path.join(dir, entry.name));
    }
  }
};
walk(root);

const issues = [];
const pages = [];
const normalize = (value) => value?.replace(/\s+/g, ' ').trim() || '';
const attr = (tag, name) => {
  const match = tag.match(new RegExp('\\b' + name + '\\s*=\\s*["\\']([^"\\']*)["\\']', 'i'));
  return match ? normalize(match[1]) : '';
};
const add = (severity, file, code, message) => issues.push({
  severity, file: path.relative(root, file).replaceAll(path.sep, '/'), code, message
});

for (const file of htmlFiles) {
  const source = fs.readFileSync(file, 'utf8');
  const title = normalize(source.match(/<title\\b[^>]*>([\\s\\S]*?)<\\/title>/i)?.[1]?.replace(/<[^>]+>/g, ''));
  const descriptionTag = source.match(/<meta\\b[^>]*name=["']description["'][^>]*>/i)?.[0] || '';
  const description = attr(descriptionTag, 'content');
  const robotsTag = source.match(/<meta\\b[^>]*name=["']robots["'][^>]*>/i)?.[0] || '';
  const robots = attr(robotsTag, 'content').toLowerCase();
  const canonicalTag = source.match(/<link\\b[^>]*rel=["']canonical["'][^>]*>/i)?.[0] || '';
  const canonical = attr(canonicalTag, 'href');
  const h1Count = (source.match(/<h1\\b/gi) || []).length;

  if (!title) add('error', file, 'missing-title', 'Halaman tidak memiliki elemen title.');
  if (!description) add('warning', file, 'missing-description', 'Meta description belum tersedia.');
  if (description.length > 160) add('warning', file, 'long-description', 'Meta description lebih dari 160 karakter.');
  if (h1Count === 0) add('warning', file, 'missing-h1', 'Tidak ditemukan H1 pada HTML sumber (SPA dapat merender H1 saat runtime).');
  if (h1Count > 1) add('warning', file, 'multiple-h1', 'Ditemukan lebih dari satu H1 pada HTML sumber.');
  if (!canonical) add('warning', file, 'missing-canonical', 'Canonical belum ditetapkan; pastikan strategi URL sebelum indeksasi.');
  if (/noindex/.test(robots)) add('info', file, 'noindex-preview', 'Halaman masih noindex; sesuai kebijakan preview sampai peluncuran disetujui.');

  const links = [...source.matchAll(/(?:href|src)=["']([^"']+)["']/gi)].map(match => match[1]);
  for (const raw of links) {
    const value = raw.trim();
    if (!value || /^(?:https?:|mailto:|tel:|data:|javascript:|#|\?)/i.test(value)) continue;
    const clean = decodeURIComponent(value.split(/[?#]/, 1)[0]);
    if (!clean) continue;
    const target = clean.startsWith('/')
      ? path.join(root, clean.replace(/^\/+/, ''))
      : path.resolve(path.dirname(file), clean);
    if (!fs.existsSync(target)) add('error', file, 'broken-local-reference', 'Referensi lokal tidak ditemukan: ' + value);
  }

  pages.push({ file: path.relative(root, file), title, description, canonical, robots });
}

const duplicateGroups = (key) => {
  const groups = new Map();
  for (const page of pages) {
    const value = normalize(page[key]).toLowerCase();
    if (!value) continue;
    groups.set(value, [...(groups.get(value) || []), page.file]);
  }
  return [...groups.entries()].filter(([, files]) => files.length > 1);
};
for (const [value, files] of duplicateGroups('title')) {
  issues.push({ severity: 'warning', file: files.join(', '), code: 'duplicate-title', message: 'Title duplikat: ' + value });
}
for (const [value, files] of duplicateGroups('description')) {
  issues.push({ severity: 'warning', file: files.join(', '), code: 'duplicate-description', message: 'Meta description duplikat: ' + value });
}

const counts = Object.fromEntries(['error', 'warning', 'info'].map(level => [level, issues.filter(issue => issue.severity === level).length]));
const lines = [
  '# Bali Trans — SEO monitoring report',
  '',
  '- HTML pages checked: ' + pages.length,
  '- Errors: ' + counts.error,
  '- Warnings: ' + counts.warning,
  '- Informational: ' + counts.info,
  '',
  '## Findings',
  '',
  ...(issues.length ? issues.map(issue => '- **' + issue.severity.toUpperCase() + ' / ' + issue.code + '** — ' + issue.file + ': ' + issue.message) : ['No findings.']),
  '',
  '## Policy',
  '',
  'This automated source audit does not verify Google rankings, live indexing, Core Web Vitals, factual accuracy, image licensing, or the quality/originality of article content.',
  'Preview noindex findings are informational and must not be removed until the canonical launch domain and publication approval are confirmed.',
  ''
];
const report = lines.join('\n');
fs.mkdirSync(path.join(root, 'artifacts'), { recursive: true });
fs.writeFileSync(path.join(root, 'artifacts', 'seo-audit.md'), report);
fs.writeFileSync(path.join(root, 'artifacts', 'seo-audit.json'), JSON.stringify({ checkedAt: new Date().toISOString(), pages, counts, issues }, null, 2));
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + '\n');
console.log(report);
if (process.argv.includes('--strict') && counts.error > 0) process.exitCode = 1;
