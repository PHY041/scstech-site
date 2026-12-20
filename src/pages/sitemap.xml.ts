import { SITE } from '../config/site';
import { execFileSync } from 'node:child_process';
import { PAGES } from '../data/pages/index';

/** Which data file holds each page's text, by page key. Anything not listed here is in products.ts. */
const FILES: Record<string, string[]> = {
  home: ['home', 'homeBlocks'],
  'layer-cages': ['solutions'], 'broiler-breeder': ['solutions'], guides: ['guides'],
  quality: ['company'], faq: ['company'], about: ['company'], contact: ['company'], privacy: ['company'], credits: ['company'],
};

/** Last commit date of the page's text, not the build date: search engines and Hive's daily
 *  index check treat a new lastmod as "this page changed". Needs full git history (fetch-depth: 0);
 *  without it the tag is left out rather than guessed. */
function lastmod(files: string[]): string {
  try {
    if (execFileSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8' }).trim() !== 'false') return '';
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', ...files.map((f) => `src/data/pages/${f}.ts`)], { encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}

export function GET() {
  const urls = PAGES.flatMap((p) => {
    const en = `${SITE.url}/${p.path}`;
    const zh = `${SITE.url}/zh/${p.path}`;
    const alt = `<xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="zh-CN" href="${zh}"/><xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>`;
    const pr = p.path === '' ? '1.0' : p.template === 'legal' ? '0.2' : p.path.startsWith('products') ? '0.9' : '0.7';
    // articles carry their own date, so adding one does not re-date the others
    const day = p.guide ? p.guide.updated : lastmod(FILES[p.key] ?? ['products']);
    const mod = day ? `<lastmod>${day}</lastmod>` : '';
    return [en, zh].map((u) => `<url><loc>${u}</loc>${alt}${mod}<priority>${pr}</priority></url>`);
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
