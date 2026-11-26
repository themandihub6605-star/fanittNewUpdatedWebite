// File: scripts/seo.mjs  (fanitt-website)
// Runs after `vite build`. Gives every public page its own HTML file with the right
// title, description and share tags (WhatsApp, Instagram, LinkedIn and X don't run JavaScript,
// so without this every shared link shows the home page text), plus sitemap.xml and robots.txt.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const seo = JSON.parse(readFileSync(join(root, 'src/config/seo.json'), 'utf8'));
const template = readFileSync(join(dist, 'index.html'), 'utf8');

// FAQ text comes straight from the site's own FAQ list.
async function loadFaq() {
  const out = await build({ entryPoints: [join(root, 'src/config/faq.ts')], bundle: true, format: 'esm', platform: 'node', write: false, logLevel: 'silent' });
  const mod = await import('data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64'));
  return mod.FAQ ?? [];
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function setTag(html, re, replacement) {
  if (!re.test(html)) throw new Error('seo.mjs: tag not found in index.html → ' + re);
  return html.replace(re, replacement);
}

function pageHtml(path, page, extraHead = '') {
  // Server adds a trailing slash to page folders (/brands → /brands/), so that's the address we publish.
  const url = seo.site + (path === '/' ? '/' : path + '/');
  const t = esc(page.title);
  const d = esc(page.description);
  let h = template;
  h = setTag(h, /<title>[^<]*<\/title>/, `<title>${t}</title>`);
  h = setTag(h, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${d}" />`);
  h = setTag(h, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  h = setTag(h, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  h = setTag(h, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${t}" />`);
  h = setTag(h, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${d}" />`);
  h = setTag(h, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${t}" />`);
  h = setTag(h, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${d}" />`);
  if (extraHead) h = h.replace('</head>', extraHead + '\n  </head>');
  // Readable text for browsers with JavaScript switched off.
  const links = Object.entries(seo.pages)
    .map(([p, v]) => `<a href="${p}">${esc(v.h1)}</a>`)
    .join(' · ');
  h = h.replace('<div id="root"></div>', `<div id="root"></div>\n    <noscript><h1>${esc(page.h1)}</h1><p>${esc(page.body)}</p><p>${links}</p></noscript>`);
  return h;
}

const faq = await loadFaq();
const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.flatMap((g) => g.items).map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
};

const today = new Date().toISOString().slice(0, 10);
const urls = [];
for (const [path, page] of Object.entries(seo.pages)) {
  const extra = path === '/faq' ? `    <script type="application/ld+json">${JSON.stringify(faqLd)}</script>` : '';
  const html = pageHtml(path, page, extra);
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  urls.push(`  <url><loc>${seo.site}${path === '/' ? '/' : path + '/'}</loc><lastmod>${today}</lastmod><priority>${path === '/' ? '1.0' : path.length < 11 ? '0.8' : '0.5'}</priority></url>`);
}

writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
writeFileSync(
  join(dist, 'robots.txt'),
  ['User-agent: *', 'Allow: /', ...seo.noindex.flatMap((p) => [`Disallow: ${p}$`, `Disallow: ${p}/`]), '', `Sitemap: ${seo.site}/sitemap.xml`, ''].join('\n'),
);
console.log(`✓ seo: ${urls.length} pages, sitemap.xml, robots.txt`);