import { SITE } from '../config/site';
import type { Lang, PageDef, QA } from './types';
import { BY_KEY, urlOf } from '../data/pages/index';

const abs = (p: string) => SITE.url + p;

export function organization(lang: Lang) {
  return {
    '@type': 'Organization',
    '@id': `${SITE.url}/#org`,
    name: SITE.legalNameEn,
    alternateName: [SITE.legalNameZh, 'SCS', '星华兴'],
    legalName: SITE.legalNameZh,
    url: SITE.url + '/',
    // our own site plus the company's older site (same legal entity); both owned by this company
    sameAs: [SITE.url + '/', 'https://www.scstech.com.cn/'],
    logo: `${SITE.url}/logo-512.png`,
    email: SITE.email,
    telephone: SITE.office.display,
    foundingDate: SITE.foundingDate,
    address: { '@type': 'PostalAddress', addressLocality: 'Tianjin', addressCountry: 'CN' },
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, telephone: SITE.mobile.display, availableLanguage: ['en', 'zh'] },
      { '@type': 'ContactPoint', contactType: 'customer service', telephone: SITE.office.display, availableLanguage: ['zh'] },
    ],
    description: lang === 'en'
      ? 'Supplier of PP, PVC and rubber manure belts and egg collection belts for poultry cage systems; makes its own ultrasonic belt welder.'
      : '主打 PP 清粪带，适配各种禽类笼养系统；自制超声波焊机，焊清粪带、集蛋带接头；另有集蛋带、PVC 清粪带、PVC 和橡胶横向输送带。',
    disambiguatingDescription: lang === 'en'
      ? 'SCS Technology (Tianjin) Co., Ltd. (星华兴科技（天津）有限公司) is a poultry equipment belt supplier headquartered in Tianjin, China. It is not affiliated with any similarly named company, including entities registered abroad under names containing "SCS".'
      : '星华兴科技（天津）有限公司（SCS Technology (Tianjin) Co., Ltd.）是总部在天津的禽舍输送带供应商，与任何名称相近的公司（包括在境外以 SCS 字样注册的主体）均无关联。',
  };
}

export function website(lang: Lang) {
  return { '@type': 'WebSite', '@id': `${SITE.url}/#site`, url: SITE.url + '/', name: lang === 'en' ? 'SCS Technology (Tianjin)' : '星华兴（SCS）', inLanguage: lang === 'en' ? 'en' : 'zh-CN', publisher: { '@id': `${SITE.url}/#org` } };
}

export function breadcrumbs(page: PageDef, lang: Lang) {
  const items = [{ name: lang === 'en' ? 'Home' : '首页', url: lang === 'en' ? '/' : '/zh/' }];
  for (const k of page.parents ?? []) items.push({ name: BY_KEY[k][lang].nav, url: urlOf(BY_KEY[k], lang) });
  items.push({ name: page[lang].nav, url: urlOf(page, lang) });
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.url) })),
  };
}

export function product(page: PageDef, lang: Lang) {
  const c = page[lang];
  return {
    '@type': 'Product',
    name: c.h1,
    description: c.description,
    image: `${SITE.url}/media/og/${page.key}.jpg`,
    brand: { '@type': 'Brand', name: 'SCS' },
    // manufacturer only where SCS making the product is confirmed (PP belt, welder); others are supplied
    ...(page.schemaProduct?.madeBySCS ? { manufacturer: { '@id': `${SITE.url}/#org` } } : {}),
    ...(page.schemaProduct?.material ? { material: page.schemaProduct.material } : {}),
    url: abs(urlOf(page, lang)),
  };
}

export function faqPage(items: QA[]) {
  const strip = (s: string) => s.replace(/<[^>]+>/g, '');
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: strip(f.q), acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })),
  };
}

/** A guide article. Author and publisher are the company; dates are the ones shown on the page. */
export function article(page: PageDef, lang: Lang) {
  const c = page[lang];
  const url = abs(urlOf(page, lang));
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: c.h1,
    description: c.description,
    image: `${SITE.url}/media/og/${page.ogKey ?? page.key}.jpg`,
    datePublished: page.guide!.published,
    dateModified: page.guide!.updated,
    inLanguage: lang === 'en' ? 'en' : 'zh-CN',
    author: { '@id': `${SITE.url}/#org` },
    publisher: { '@id': `${SITE.url}/#org` },
    isPartOf: { '@id': `${SITE.url}/#site` },
    mainEntityOfPage: url,
  };
}

export function graph(page: PageDef, lang: Lang) {
  const nodes: object[] = [organization(lang), website(lang)];
  if (page.key !== 'home') nodes.push(breadcrumbs(page, lang));
  const isProduct = page.parents?.includes('products') && page.key !== 'manure-belts';
  if (isProduct) nodes.push(product(page, lang));
  if (page.guide) nodes.push(article(page, lang));
  const f = page[lang].faq;
  if (f && f.length) nodes.push(faqPage(f));
  return { '@context': 'https://schema.org', '@graph': nodes };
}
