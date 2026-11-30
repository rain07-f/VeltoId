import fs from 'node:fs';
import path from 'node:path';

const DIST = 'dist';
const DOCS_DIR = path.join(DIST, 'docs', 'pos');
const SRC_DIR = path.join('src', 'content', 'docs-pos');
const failures = [];
const notes = [];
let checks = 0;

function check(condition, message) {
  checks += 1;
  if (!condition) failures.push(message);
  return condition;
}

const docDirs = fs
  .readdirSync(DOCS_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

const pages = new Map();
for (const slug of docDirs) {
  const file = path.join(DOCS_DIR, slug, 'index.html');
  check(fs.existsSync(file), `Missing page: ${slug}`);
  if (!fs.existsSync(file)) continue;
  pages.set(slug, fs.readFileSync(file, 'utf8'));
}

notes.push(`Documentation articles built: ${pages.size}`);

const sourceFiles = fs.readdirSync(SRC_DIR).filter((file) => file.endsWith('.md'));
check(
  sourceFiles.length === pages.size,
  `source has ${sourceFiles.length} Markdown files but ${pages.size} article pages were built`
);
for (const file of sourceFiles) {
  const slug = path.basename(file, '.md');
  check(pages.has(slug), `Markdown source not built: ${file}`);
}
notes.push(`Markdown sources: ${sourceFiles.length}`);

const titles = new Map();
const descriptions = new Map();
const usedImages = new Set();
let totalFigures = 0;
let totalImages = 0;

for (const [slug, html] of pages) {
  const url = `/docs/pos/${slug}/`;

  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
  check(h1s.length === 1, `${url}: expected 1 <h1>, found ${h1s.length}`);

  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim() ?? '';
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1]?.trim() ?? '';
  check(title.length > 10, `${url}: missing/empty <title>`);
  check(description.length > 40, `${url}: missing/short meta description`);
  if (titles.has(title)) failures.push(`${url}: duplicate title with ${titles.get(title)}`);
  titles.set(title, url);
  if (descriptions.has(description)) failures.push(`${url}: duplicate description with ${descriptions.get(description)}`);
  descriptions.set(description, url);

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? '';
  check(canonical === `https://velto.id${url}`, `${url}: canonical mismatch (${canonical})`);

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(json.replace(/&quot;/g, '"'));
    } catch {
      failures.push(`${url}: invalid JSON-LD`);
    }
  }

  check(html.includes(`class="docs-nav-link" href="${url}" aria-current="page"`), `${url}: sidebar active state missing`);

  // Figures
  const figures = [...html.matchAll(/<figure class="doc-figure">([\s\S]*?)<\/figure>/g)];
  totalFigures += figures.length;
  for (const [block] of figures) {
    const img = block.match(/<img\b([^>]*)>/)?.[1] ?? '';
    check(/\balt="[^"]+"/.test(img), `${url}: figure without alt text`);
    check(/\bwidth="\d+"/.test(img) && /\bheight="\d+"/.test(img), `${url}: figure without width/height`);
    check(/\bloading="lazy"/.test(img), `${url}: figure not lazy loaded`);
    check(/<figcaption>[^<]+<\/figcaption>/.test(block), `${url}: figure without caption`);
    const src = img.match(/\bsrc="([^"]+)"/)?.[1];
    if (src) usedImages.add(src);
  }

  const imgs = [...html.matchAll(/<img\b([^>]*)>/g)].map((match) => match[1]);
  totalImages += imgs.length;
  for (const img of imgs) {
    check(/\balt="[^"]*"/.test(img), `${url}: <img> without alt attribute`);
  }

  const tocAnchors = [...html.matchAll(/<li class="docs-toc__item"[^>]*><a href="#([^"]+)"/g)].map((m) => m[1]);
  for (const anchor of new Set(tocAnchors)) {
    check(html.includes(`id="${anchor}"`), `${url}: TOC anchor #${anchor} has no target`);
  }
  check(tocAnchors.length > 0, `${url}: table of contents is empty`);

  check(!html.includes('&amp;amp;'), `${url}: double-escaped ampersand`);
  check(!html.includes('>undefined<'), `${url}: undefined text rendered`);

  for (const [, href] of html.matchAll(/href="(\/docs\/pos\/[^"#?]*\/)"/g)) {
    const target = href.replace('/docs/pos/', '').replace(/\/$/, '');
    if (target === '') continue;
    check(fs.existsSync(path.join(DOCS_DIR, target, 'index.html')), `${url}: broken doc link ${href}`);
  }
}

for (const src of [...usedImages].sort()) {
  check(fs.existsSync(path.join(DIST, src)), `Missing image asset: ${src}`);
}
notes.push(`Figures: ${totalFigures}; images: ${totalImages}; unique screenshots: ${usedImages.size}`);

const indexPath = path.join(DIST, 'docs', 'search-index.json');
if (check(fs.existsSync(indexPath), 'search-index.json missing')) {
  const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
  check(Array.isArray(index.docs), 'search index has no docs array');
  check(index.docs.length === pages.size, `search index has ${index.docs.length} docs, expected ${pages.size}`);
  for (const doc of index.docs) {
    check(pages.has(doc.id), `search index references unknown doc ${doc.id}`);
    check(doc.title && doc.description && doc.category, `search index entry ${doc.id} missing metadata`);
    check(doc.url === `/docs/pos/${doc.id}/`, `search index entry ${doc.id} has inconsistent URL (${doc.url})`);
    check(doc.text.length > 300, `search index entry ${doc.id} has too little text`);
    check(doc.headings.length > 0, `search index entry ${doc.id} has no headings`);
  }
  notes.push(
    'Search index: ' + index.docs.length + ' documents, ' + Math.round(fs.statSync(indexPath).size / 1024) + ' KB'
  );

  const categories = new Set(index.docs.map((doc) => doc.category));
  notes.push(`Categories with articles: ${categories.size}`);

  const haystack = new Map(
    index.docs.map((doc) => [
      doc.id,
      `${doc.title} ${doc.description} ${doc.headings.join(' ')} ${doc.keywords.join(' ')} ${doc.text}`.toLowerCase(),
    ])
  );
  const search = (query) => {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    return index.docs.filter((doc) => tokens.every((token) => haystack.get(doc.id)?.includes(token)));
  };
  check(search('refund').some((doc) => doc.id === 'refund-dan-void'), 'search cannot find refund article');
  check(search('printer thermal').some((doc) => doc.id === 'struk-dan-cetak'), 'search cannot find printer guidance');
  check(search('laba rugi').some((doc) => doc.id === 'laporan-laba-rugi'), 'search cannot find profit/loss article');

  const hubPath = path.join(DOCS_DIR, 'index.html');
  if (check(fs.existsSync(hubPath), 'documentation hub page missing')) {
    const hub = fs.readFileSync(hubPath, 'utf8');
    check(hub.includes(`${pages.size} artikel`), `hub does not show "${pages.size} artikel"`);
    check(hub.includes(`${categories.size} kategori`), `hub does not show "${categories.size} kategori"`);

    const sidebarLinks = [...hub.matchAll(/class="docs-nav-link" href="([^"]+)"/g)].map((match) => match[1]);
    check(
      new Set(sidebarLinks).size === pages.size,
      `sidebar lists ${new Set(sidebarLinks).size} unique articles, expected ${pages.size}`
    );
    for (const slug of pages.keys()) {
      check(sidebarLinks.includes(`/docs/pos/${slug}/`), `article missing from sidebar: ${slug}`);
    }

    const steps = hub.match(/<ol class="docs-hub__steps">([\s\S]*?)<\/ol>/)?.[1] ?? '';
    const stepLinks = [...steps.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
    check(stepLinks.length > 0, 'hub "Mulai dari sini" has no links');
    for (const href of stepLinks) {
      const target = href.replace('/docs/pos/', '').replace(/\/$/, '');
      check(fs.existsSync(path.join(DOCS_DIR, target, 'index.html')), `hub start link is broken: ${href}`);
    }

    for (const [, href] of hub.matchAll(/href="(\/docs\/pos\/[^"#?]*\/)"/g)) {
      const target = href.replace('/docs/pos/', '').replace(/\/$/, '');
      if (target === '') continue;
      check(fs.existsSync(path.join(DOCS_DIR, target, 'index.html')), `hub has broken doc link ${href}`);
    }

    notes.push(`Sidebar: ${new Set(sidebarLinks).size} unique links; start-here: ${stepLinks.length}`);
  }
}

const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
check(sitemap.includes('https://velto.id/docs/pos/'), 'sitemap missing /docs/pos/');
for (const slug of pages.keys()) {
  check(sitemap.includes(`https://velto.id/docs/pos/${slug}/`), `sitemap missing ${slug}`);
}
notes.push('Sitemap entries: ' + (sitemap.match(/<loc>/g) ?? []).length);

const docsHomePath = path.join(DIST, 'docs', 'index.html');
if (check(fs.existsSync(docsHomePath), 'docs product hub missing')) {
  const docsHome = fs.readFileSync(docsHomePath, 'utf8');
  check(
    docsHome.includes(`${pages.size} artikel`),
    `docs hub does not show the actual article count (${pages.size} artikel)`
  );
}

const legacyRoutes = [
  'index.html',
  'platform/index.html',
  'products/index.html',
  'products/pos/index.html',
  'products/wpdash/index.html',
  'solutions/index.html',
  'solutions/retail/index.html',
  'solutions/food-and-beverage/index.html',
  'solutions/multi-outlet/index.html',
  'resources/index.html',
  'blog/index.html',
  'company/about/index.html',
  'company/contact/index.html',
  'legal/privacy/index.html',
  'legal/terms/index.html',
  '404.html',
];
for (const route of legacyRoutes) check(fs.existsSync(path.join(DIST, route)), `Existing route disappeared: ${route}`);

const home = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
check(home.includes('/docs/pos/'), 'site header/footer does not link to docs');

for (const [, html] of pages) {
  check(!/<img[^>]+srcset=/.test(html), 'unexpected srcset found in docs images');
}

console.log(notes.join('\n'));
console.log(`\nChecks run: ${checks}`);
if (failures.length > 0) {
  console.error(`FAILURES (${failures.length}):`);
  for (const failure of failures) console.error(' - ' + failure);
  process.exit(1);
}
console.log('ALL CHECKS PASSED');

