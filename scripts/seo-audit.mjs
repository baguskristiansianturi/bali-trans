import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const htmlFiles = [];
const ignored = new Set(['.git', 'node_modules', '.github', 'admin']);
const walk = dir => {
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
const normalize = value => value?.replace(/\s+/g, ' ').trim() || '';
const attr = (tag, name) => {
  const match = tag?.match(new RegExp("\\b" + name + "\\s*=\\s*(['\"])(.*?)\\1", 'i'));
  return match ? normalize(match[2]) : '';
};
const textContent = value => normalize((value || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"'));
const add = (severity, file, code, message) => issues.push({
  severity, file: path.relative(root, file).replaceAll(path.sep, '/'), code, message
});
const robotsContent = source => attr(source.match(/<meta\b[^>]*name=["']robots["'][^>]*>/i)?.[0], 'content').toLowerCase();
const canonicalOf = source => attr(source.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i)?.[0], 'href');
const metas = source => [...source.matchAll(/<meta\b[^>]*>/gi)].map(match => match[0]);
const metaValue = (source, key) => {
  const tag = metas(source).find(item => attr(item, 'property') === key || attr(item, 'name') === key);
  return attr(tag, 'content');
};
const count = (source, regex) => (source.match(regex) || []).length;

const sitemapPath = path.join(root, 'sitemap.xml');
const sitemapSource = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
const sitemapUrls = new Set([...sitemapSource.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map(match => normalize(match[1])));
const robotsSource = fs.existsSync(path.join(root, 'robots.txt')) ? fs.readFileSync(path.join(root, 'robots.txt'), 'utf8') : '';
const sitemapDirective = robotsSource.match(/^\s*Sitemap:\s*(\S+)/im)?.[1] || '';
if (!sitemapSource) add('error', sitemapPath, 'missing-sitemap', 'sitemap.xml root tidak ditemukan atau kosong.');
if (sitemapDirective && !sitemapDirective.endsWith('/sitemap.xml')) {
  add('error', path.join(root, 'robots.txt'), 'sitemap-location', 'robots.txt harus menunjuk sitemap root yang aktif: ' + sitemapDirective);
}

const reservedFolders = new Set(['contoh-artikel', 'pustaka-blok', 'template']);
const articleFiles = htmlFiles.filter(file => {
  const rel = path.relative(root, file).replaceAll(path.sep, '/');
  if (!/^blog\/[^/]+\/index\.html$/.test(rel)) return false;
  if (reservedFolders.has(rel.split('/')[1])) return false;
  return !/noindex/.test(robotsContent(fs.readFileSync(file, 'utf8')));
});

for (const file of htmlFiles) {
  const source = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file).replaceAll(path.sep, '/');
  const title = textContent(source.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
  const description = metaValue(source, 'description');
  const robots = robotsContent(source);
  const canonical = canonicalOf(source);
  const h1Count = count(source, /<h1\b/gi);

  const isNoindex = /noindex/.test(robots);
  if (!title) add('error', file, 'missing-title', 'Halaman tidak memiliki elemen title.');
  if (!description && !isNoindex) add('warning', file, 'missing-description', 'Meta description belum tersedia.');
  if (description.length > 160 && !isNoindex) add('warning', file, 'long-description', 'Meta description lebih dari 160 karakter.');
  if (h1Count === 0 && !isNoindex) add('warning', file, 'missing-h1', 'Tidak ditemukan H1 pada HTML sumber.');
  if (h1Count > 1 && !isNoindex) add('warning', file, 'multiple-h1', 'Ditemukan lebih dari satu H1 pada HTML sumber.');
  if (isNoindex) add('info', file, 'noindex-internal', 'Halaman internal/preview noindex; harus tetap di luar sitemap.');

  const links = [...source.matchAll(/(?:href|src)=["']([^"']+)["']/gi)].map(match => match[1]);
  const baseHref = attr(source.match(/<base\b[^>]*>/i)?.[0], 'href') || './';
  const siteBase = new URL(baseHref, 'https://bali-trans.invalid/');
  for (const raw of links) {
    const value = raw.trim();
    if (!value || /^(?:https?:|mailto:|tel:|data:|javascript:|#|\?)/i.test(value)) continue;
    let resolved;
    try { resolved = new URL(value, siteBase); } catch { continue; }
    if (resolved.origin !== siteBase.origin) continue;
    const prefix = siteBase.pathname.endsWith('/') ? siteBase.pathname : siteBase.pathname + '/';
    if (!resolved.pathname.startsWith(prefix)) {
      add(articleFiles.includes(file) ? 'error' : 'warning', file, 'reference-outside-site-base', 'Referensi keluar dari base path situs: ' + value);
      continue;
    }
    const relative = decodeURIComponent(resolved.pathname.slice(prefix.length));
    const target = path.join(root, relative);
    const exists = fs.existsSync(target) || fs.existsSync(path.join(target, 'index.html'));
    if (!exists) add(articleFiles.includes(file) ? 'error' : 'warning', file, 'broken-local-reference', 'Referensi lokal tidak ditemukan: ' + value);
  }

  if (articleFiles.includes(file)) {
    const slug = rel.split('/')[1];
    const expectedCanonical = 'https://baguskristiansianturi.github.io/bali-trans/blog/' + slug + '/';
    const h1 = textContent(source.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '');
    const body = source.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] || '';
    const og = key => metaValue(source, 'og:' + key);
    const twitter = key => metaValue(source, 'twitter:' + key);

    if (!canonical || !/^https:\/\//i.test(canonical)) add('error', file, 'invalid-canonical', 'Canonical artikel harus berupa URL HTTPS absolut.');
    if (canonical !== expectedCanonical) add('error', file, 'non-self-canonical', 'Canonical harus menunjuk URL artikel ini: ' + expectedCanonical);
    if (canonical && !sitemapUrls.has(canonical)) add('error', file, 'missing-sitemap-entry', 'Canonical artikel tidak ditemukan di sitemap.xml: ' + canonical);
    if (h1Count !== 1 || !h1) add('error', file, 'article-h1-count', 'Artikel publik harus memiliki tepat satu H1 yang tidak kosong.');
    if (description.length < 50 || description.length > 160) add('error', file, 'article-description', 'Meta description artikel harus tersedia dan memiliki panjang 50–160 karakter.');
    if (!/index\s*,?\s*follow/i.test(robots) || /noindex|nofollow/i.test(robots)) add('error', file, 'article-robots', 'Artikel publik harus mengizinkan index,follow.');
    if (og('type') !== 'article') add('error', file, 'og-type', 'og:type artikel harus article.');
    for (const field of ['site_name', 'url', 'title', 'description', 'image', 'image:alt']) {
      if (!og(field)) add('error', file, 'missing-og-' + field.replace(':', '-'), 'Open Graph belum lengkap: og:' + field + '.');
    }
    if (og('url') !== canonical) add('error', file, 'og-url', 'og:url harus sama dengan canonical.');
    if (og('image') && !/^https:\/\//i.test(og('image'))) add('error', file, 'og-image-url', 'og:image harus berupa URL HTTPS absolut.');
    for (const field of ['card', 'title', 'description', 'image']) {
      if (!twitter(field)) add('error', file, 'missing-twitter-' + field, 'Twitter Card belum lengkap: ' + field + '.');
    }
    if (twitter('card') !== 'summary_large_image') add('error', file, 'twitter-card', 'Twitter Card artikel harus summary_large_image.');
    if (twitter('image') && twitter('image') !== og('image')) add('error', file, 'twitter-og-image', 'Gambar Twitter dan Open Graph harus konsisten.');

    const requiredClasses = [
      'bt-editorial-article', 'bt-article-breadcrumb', 'bt-editorial-header',
      'bt-editorial-cover', 'bt-editorial-layout', 'bt-editorial-toc',
      'bt-editorial-body', 'bt-editorial-lead', 'bt-editorial-ending',
      'bt-editorial-category-footer', 'bt-article-share',
      'bt-article-byline-bottom', 'bt-article-related'
    ];
    let previousIndex = -1;
    for (const cls of requiredClasses) {
      const index = body.indexOf(cls);
      if (index < 0) add('error', file, 'missing-master-component', 'Komponen utama LDP tidak ditemukan: ' + cls + '.');
      else if (index < previousIndex) add('error', file, 'master-component-order', 'Urutan komponen utama LDP tidak sesuai pada: ' + cls + '.');
      else previousIndex = index;
    }

    const headings = [...body.matchAll(/<h([1-6])\b[^>]*>/gi)].map(match => Number(match[1]));
    let previousLevel = 0;
    for (const level of headings) {
      if (previousLevel && level > previousLevel + 1) add('error', file, 'heading-skip', 'Hierarki heading melompati tingkat H' + previousLevel + ' ke H' + level + '.');
      previousLevel = level;
    }
    const ids = [...body.matchAll(/\bid=["']([^"']+)["']/gi)].map(match => match[1]);
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
    if (duplicates.length) add('error', file, 'duplicate-id', 'ID HTML duplikat: ' + [...new Set(duplicates)].join(', '));
    const toc = body.match(/<aside\b[^>]*class=["'][^"']*bt-editorial-toc[^"']*["'][^>]*>([\s\S]*?)<\/aside>/i)?.[1] || '';
    const tocTargets = [...toc.matchAll(/<a\b[^>]*href=["']#([^"']+)["'][^>]*>/gi)].map(match => match[1]);
    for (const id of tocTargets) {
      if (ids.filter(value => value === id).length !== 1) add('error', file, 'broken-toc-target', 'Tautan daftar isi #' + id + ' harus memiliki tepat satu target.');
    }
    const images = [...body.matchAll(/<img\b[^>]*>/gi)].map(match => match[0]);
    for (const img of images) {
      if (!/\balt=["'][^"']*["']/i.test(img)) add('error', file, 'image-alt', 'Gambar tidak memiliki atribut alt.');
      if (!/\bwidth=["']\d+["']/i.test(img) || !/\bheight=["']\d+["']/i.test(img)) add('error', file, 'image-dimensions', 'Gambar harus memiliki width dan height asli.');
      const imageSrc = attr(img, 'src');
      if (!imageSrc || /^(?:https?:)?\/\//i.test(imageSrc)) {
        const caption = body.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i)?.[1] || '';
        let approvedExternal = false;
        try {
          const externalUrl = new URL(imageSrc);
          approvedExternal = externalUrl.protocol === 'https:' &&
            externalUrl.hostname === 'upload.wikimedia.org' &&
            /Wikimedia Commons/i.test(textContent(caption));
        } catch {}
        if (!approvedExternal) add('error', file, 'image-not-local', 'Gambar artikel harus berasal dari aset lokal atau sumber Wikimedia Commons HTTPS yang dicantumkan pada kredit foto: ' + (imageSrc || '(src kosong)'));
      } else {
        try {
          const resolvedImage = new URL(imageSrc, siteBase);
          const prefix = siteBase.pathname.endsWith('/') ? siteBase.pathname : siteBase.pathname + '/';
          const relativeImage = decodeURIComponent(resolvedImage.pathname.startsWith(prefix) ? resolvedImage.pathname.slice(prefix.length) : '');
          const imagePath = path.join(root, relativeImage);
          if (resolvedImage.origin !== siteBase.origin || !relativeImage || !fs.existsSync(imagePath)) {
            add('error', file, 'missing-local-image', 'Aset gambar lokal tidak ditemukan: ' + imageSrc);
          } else if (fs.statSync(imagePath).size > 250 * 1024) {
            add('warning', file, 'large-image-asset', 'Aset gambar lebih dari 250 KB: ' + imageSrc);
          }
        } catch {
          add('error', file, 'invalid-local-image', 'URL aset gambar tidak valid: ' + imageSrc);
        }
      }
    }
    if (/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(source)) {
      add('error', file, 'external-font', 'Artikel tidak boleh memuat font eksternal; gunakan system font stack.');
    }
    const cover = body.match(/<figure\b[^>]*class=["'][^"']*bt-editorial-cover[^"']*["'][^>]*>([\s\S]*?)<\/figure>/i)?.[1] || '';
    const coverImg = cover.match(/<img\b[^>]*>/i)?.[0] || '';
    if (!coverImg) add('error', file, 'missing-cover', 'Artikel harus memiliki gambar cover di dalam figure master.');
    else {
      if (!/fetchpriority=["']high["']/i.test(coverImg)) add('error', file, 'cover-priority', 'Cover harus memakai fetchpriority=high.');
      if (/loading=["']lazy["']/i.test(coverImg)) add('error', file, 'cover-lazy', 'Cover tidak boleh memakai loading=lazy.');
      if (!/decoding=["']async["']/i.test(coverImg)) add('warning', file, 'cover-decoding', 'Tambahkan decoding=async pada cover bila sesuai.');
    }

    const jsonBlocks = [...source.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    const schemas = [];
    for (const block of jsonBlocks) {
      try {
        const parsed = JSON.parse(block[1]);
        schemas.push(...(Array.isArray(parsed) ? parsed : [parsed]));
      } catch {
        add('error', file, 'invalid-jsonld', 'JSON-LD tidak dapat diparse sebagai JSON yang valid.');
      }
    }
    const posting = schemas.find(item => ['BlogPosting', 'Article'].includes(item['@type']));
    const breadcrumb = schemas.find(item => item['@type'] === 'BreadcrumbList');
    if (!posting) add('error', file, 'missing-blogposting', 'JSON-LD BlogPosting/Article tidak ditemukan.');
    else {
      for (const key of ['headline', 'description', 'image', 'datePublished', 'dateModified', 'author', 'publisher', 'mainEntityOfPage', 'inLanguage']) {
        if (!posting[key]) add('error', file, 'blogposting-field', 'BlogPosting kehilangan properti ' + key + '.');
      }
      const entityUrl = typeof posting.mainEntityOfPage === 'string' ? posting.mainEntityOfPage : posting.mainEntityOfPage?.['@id'];
      if (canonical && entityUrl !== canonical) add('error', file, 'schema-canonical-mismatch', 'mainEntityOfPage harus sama dengan canonical.');
      if (posting.headline && posting.headline !== h1) add('warning', file, 'schema-headline-mismatch', 'Headline schema berbeda dari H1; pastikan keduanya konsisten.');
    }
    if (!breadcrumb || !Array.isArray(breadcrumb.itemListElement) || breadcrumb.itemListElement.length < 2) {
      add('error', file, 'missing-breadcrumb-schema', 'BreadcrumbList tidak lengkap.');
    } else {
      const visual = body.match(/<nav\b[^>]*aria-label=["']Breadcrumb["'][^>]*>([\s\S]*?)<\/nav>/i)?.[1] || '';
      const visualNames = [...visual.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>|<span[^>]*aria-current=["']page["'][^>]*>([\s\S]*?)<\/span>/gi)]
        .map(match => textContent(match[1] || match[2] || ''));
      const schemaNames = breadcrumb.itemListElement.map(item => item.name);
      if (visualNames.join('|') !== schemaNames.join('|')) add('error', file, 'breadcrumb-mismatch', 'Nama/urutan BreadcrumbList harus sama dengan breadcrumb visual.');
    }
  }
  pages.push({ file: rel, title, description, canonical, robots });
}

for (const file of htmlFiles) {
  const source = fs.readFileSync(file, 'utf8');
  if (!/noindex/.test(robotsContent(source))) continue;
  const rel = path.relative(root, file).replaceAll(path.sep, '/');
  const publicUrl = new URL(rel.replace(/(^|\\/)index\\.html$/i, '$1'), 'https://baguskristiansianturi.github.io/bali-trans/').href;
  if (sitemapUrls.has(publicUrl)) {
    add(rel.startsWith('blog/') ? 'error' : 'warning', file, 'noindex-in-sitemap', 'URL halaman noindex sendiri tidak boleh tercantum di sitemap: ' + publicUrl);
  }
}
for (const url of sitemapUrls) {
  if (/\/(?:template\/preview|pustaka-blok|contoh-artikel)(?:\/|$)/i.test(url)) {
    add('error', sitemapPath, 'internal-url-in-sitemap', 'Sitemap memuat URL internal/noindex: ' + url);
  }
}

const duplicateGroups = key => {
  const groups = new Map();
  for (const page of pages) {
    if (/noindex/.test(page.robots)) continue;
    const value = normalize(page[key]).toLowerCase();
    if (value) groups.set(value, [...(groups.get(value) || []), page.file]);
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
  '# Bali Trans — SEO monitoring report', '',
  '- HTML pages checked: ' + pages.length,
  '- Public editorial articles checked: ' + articleFiles.length,
  '- Errors: ' + counts.error,
  '- Warnings: ' + counts.warning,
  '- Informational: ' + counts.info, '',
  '## Findings', '',
  ...(issues.length ? issues.map(issue => '- **' + issue.severity.toUpperCase() + ' / ' + issue.code + '** — ' + issue.file + ': ' + issue.message) : ['No findings.']), '',
  '## Scope and limitations', '',
  'Automated checks cover source metadata, LDP component order, headings, IDs/TOC, local image assets and file sizes, external font dependencies, JSON-LD, local references, and sitemap membership.',
  'They do not verify Google rankings/indexing, factual accuracy, image licensing, originality, visual quality, live Core Web Vitals (LCP/CLS/INP), or Search Console state.',
  'Noindex findings are informational for preview/internal pages and must remain excluded from the sitemap.', ''
];
const report = lines.join('\n');
fs.mkdirSync(path.join(root, 'artifacts'), { recursive: true });
fs.writeFileSync(path.join(root, 'artifacts', 'seo-audit.md'), report);
fs.writeFileSync(path.join(root, 'artifacts', 'seo-audit.json'), JSON.stringify({
  checkedAt: new Date().toISOString(), pages, articleCount: articleFiles.length, counts, issues
}, null, 2));
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report + '\n');
console.log(report);
if (process.argv.includes('--strict') && counts.error > 0) process.exitCode = 1;
