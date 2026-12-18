import { SITE } from '../config/site';
import { PAGES } from '../data/pages/index';

export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = PAGES.flatMap((p) => {
    const en = `${SITE.url}/${p.path}`;
    const zh = `${SITE.url}/zh/${p.path}`;
    const alt = `<xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="zh-CN" href="${zh}"/><xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>`;
    const pr = p.path === '' ? '1.0' : p.template === 'legal' ? '0.2' : p.path.startsWith('products') ? '0.9' : '0.7';
    return [en, zh].map((u) => `<url><loc>${u}</loc>${alt}<lastmod>${today}</lastmod><priority>${pr}</priority></url>`);
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
