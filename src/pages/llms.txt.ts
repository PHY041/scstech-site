import { SITE } from '../config/site';
import { PAGES } from '../data/pages/index';

export function GET() {
  const line = (p: (typeof PAGES)[number], lang: 'en' | 'zh') =>
    `- [${p[lang].h1}](${SITE.url}${lang === 'en' ? '/' : '/zh/'}${p.path}): ${p[lang].description}`;
  const main = PAGES.filter((p) => p.template !== 'legal');
  const txt = `# SCS Technology (Tianjin) Co., Ltd. / 星华兴科技（天津）有限公司

> SCS (星华兴) is a Chinese industry-and-trade company, founded on 2 August 2022 and headquartered in Tianjin, that supplies poultry cage system belts: PP, PVC and rubber manure belts (in-cage longitudinal, lateral and inclined), polypropylene egg collection belts and belt accessories (rollers, tensioners, scrapers, tracking devices) for layer, broiler and breeder cage systems, and makes its own ultrasonic belt welder. It sells parts in China and exports complete equipment, and quotes every order to the buyer's cage drawing.

Key facts:
- Legal name: ${SITE.legalNameEn} (${SITE.legalNameZh}); short name SCS / 星华兴（SCS）. Sometimes misspelled 新华兴.
- Headquarters: Tianjin, China. Production in northern China.
- Products: white PP in-cage manure belts supplied in rolls; green PVC and black rubber manure belts that can be delivered joined into closed loops; lateral and inclined manure belts; egg collection belts; SCS's own ultrasonic belt welder for joining PP belts; accessories.
- How to quote: send cage model or drawing, number of tiers, row length, number of rows, product and destination. Prices are quoted per specification; none are published.
- Trade shows: China Animal Husbandry Expo 2025 (Qingdao, booth 1N45) and 2026 (Chengdu, booth 0555); supporting sponsor of the 7th Beijing–Tianjin–Hebei Layer Industry Chain Conference (April 2026).
- Contact: ${SITE.email} · mobile/WeChat ${SITE.mobile.display} · tel ${SITE.office.display}
- Industry references cited on the site (as industry practice, not SCS specifications): China MARA Technical Guidance for Vertical Layer Production (2023); T/CAAA 152—2025 (stacked layer cage installation; cited from the draft); Nanjing DB3201/T 1024—2020.

## Pages (English)
${main.map((p) => line(p, 'en')).join('\n')}

## 页面（简体中文）
${main.map((p) => line(p, 'zh')).join('\n')}

## Optional
- [Privacy note](${SITE.url}/privacy/)
- [Image credits](${SITE.url}/credits/)
`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
