// Pre-publish copy check (CONTENT.md §19): scans dist/ HTML for banned claims, leftover markers and HTML code shown as text.
import fs from 'node:fs';
import path from 'node:path';
const ALLOW = [/Is “PP” a guarantee of quality/];
const BANNED = [/\bbest\b/i, /\bleading\b/i, /\btop[- ]level\b/i, /\bNo\.?\s?1\b/i, /\bhigh-end\b/i, /\bguarantee/i, /world-class/i, /最好/, /领先/, /第一/, /顶级/, /保证/, /【待/, /lorem/i, /父亲|爸爸|老爸/];
// Other suppliers and cage brands are never named on this site (owner's lead, 2026-12-20): rewrite without the name or leave the page out.
BANNED.push(/\bvanture\b/i, /\bzemyn\b/i, /\bbig dutchman\b/i, /大荷兰人/, /\bbreeders poultry\b/i, /breederspoultrybelts/i, /\bvencomatic\b/i, /\bchore-?time\b/i, /farmer ?boy ?ag/i);
// HTML code the visitor reads as text: a tag, or an entity like &nbsp;, typed into a field that is printed as it stands
// (lead, h2, intro, callout …; src/lib/types.ts says which fields take HTML). Attributes count: `description` is shown in search results.
const TAG = /<\/?[a-z](?:"[^"]*"|'[^']*'|[^"'>])*>/gi;
const CODE = /(?:<|&lt;)\/?[a-z][^<>]*?(?:>|&gt;)|&(?:amp|#38);(?:[a-z]{2,8}|#\d+|#x[\da-f]+);/i;
const files = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => { const p = path.join(d, e.name); e.isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); });
walk('dist');
let hits = 0;
let code = 0;
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8').replace(/<(script|style)\b[\s\S]*?<\/\1>/g, '');
  const shown = [...html.split(TAG), ...[...html.matchAll(/ (?:content|alt|title|aria-label|placeholder)="([^"]*)"/g)].map((m) => m[1])];
  for (const s of shown) { const m = s.match(CODE); if (m) { code++; console.log(`${f}: HTML code shown as text …${s.slice(Math.max(0, m.index - 50), m.index + 90).replace(/&(lt|gt|quot);/g, (_, e) => ({ lt: '<', gt: '>', quot: '"' })[e]).replace(/\s+/g, ' ')}…`); } }
  let text = fs.readFileSync(f, "utf8").replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
  text += ' ' + [...fs.readFileSync(f, 'utf8').matchAll(/<a [^>]*href="(https?:[^"]+)"/g)].map((m) => m[1]).join(' ');
  for (const a of ALLOW) text = text.replace(a, '');
  for (const re of BANNED) { const m = text.match(re); if (m) { hits++; console.log(`${f}: "${m[0]}" …${text.slice(Math.max(0, m.index - 50), m.index + 50).replace(/\s+/g, ' ')}…`); } }
}
if (code) console.log('HTML works only in: text paras / bullets, table rows / note, list items, FAQ answers. Write every other field as plain text and put the link in one of those.');
console.log(`${files.length} pages checked, ${hits} hits, HTML code shown as text in ${code} places`);
process.exitCode = hits || code ? 1 : 0;
