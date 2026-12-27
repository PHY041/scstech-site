export type Lang = 'en' | 'zh';

export interface Img {
  img: string; // key in src/data/images.json
  alt: string;
  caption?: string;
  ratio?: string; // force a crop, e.g. '4/3'
  pos?: string; // object-position for the crop, e.g. 'center 40%'
}

export interface QA { q: string; a: string }

/**
 * Which fields take HTML (<strong>, <em>, <a href="…">):
 *   text `paras` and `bullets` · table `rows` and `note` · list `items` · FAQ `a`
 * Every other string is printed exactly as typed (title, description, h1, lead, h2, every `intro`, callout, steps, points,
 * facts, diagram, cards `note`, captions, alt), so a tag there reaches the visitor as code. `npm run check:copy` fails on it.
 * A source link goes in `paras` or `bullets`, not in `lead` or `intro`.
 */
export type Section =
  | { type: 'text'; id?: string; eyebrow?: string; h2: string; paras?: string[]; bullets?: string[]; img?: Img; flip?: boolean; link?: { href: string; label: string }; dark?: boolean }
  | { type: 'table'; id?: string; eyebrow?: string; h2: string; intro?: string; head: string[]; rows: string[][]; note?: string; spec?: boolean; thumbs?: string[] }
  | { type: 'callout'; tone: 'note' | 'safety'; title: string; body: string }
  | { type: 'steps'; id?: string; eyebrow?: string; h2: string; intro?: string; items: { t: string; b: string }[] }
  | { type: 'points'; id?: string; eyebrow?: string; h2: string; intro?: string; items: { t: string; b: string }[] }
  | { type: 'gallery'; id?: string; eyebrow?: string; h2: string; intro?: string; items: Img[] }
  | { type: 'list'; id?: string; eyebrow?: string; h2: string; intro?: string; items: string[]; img?: Img }
  | { type: 'cards'; id?: string; eyebrow?: string; h2: string; intro?: string; keys: string[]; note?: string }
  | { type: 'facts'; id?: string; eyebrow?: string; h2: string; rows: [string, string][] }
  | { type: 'diagram'; id?: string; eyebrow?: string; h2: string; body: string; link?: { href: string; label: string } }
  | { type: 'inlinecta'; title: string; body: string }
  | { type: 'expos'; id?: string; eyebrow?: string; h2: string };

export interface LangContent {
  title: string;
  description: string;
  nav: string; // short label (breadcrumb / cards)
  eyebrow?: string;
  h1: string;
  lead: string;
  sections: Section[];
  faq?: QA[];
  cta?: string; // in-page CTA label ("Quote this belt")
  heroAlt: string;
  heroCaption?: string;
}

export interface PageDef {
  key: string;
  path: string; // '' = home; otherwise 'products/manure-belts/pp/' (EN path, ZH = 'zh/' + path)
  template: 'standard' | 'home' | 'contact' | 'calculator' | 'faq' | 'legal' | 'guides' | 'guide';
  parents?: string[]; // page keys for breadcrumbs
  heroImg: string;
  productField?: string; // pre-fill value for the quote form
  schemaProduct?: { material?: string; madeBySCS?: boolean };
  ogKey?: string; // share image of another page (public/media/og/<ogKey>.jpg); default = key
  guide?: { published: string; updated: string; related: string[] }; // articles only: ISO dates, product card keys
  en: LangContent;
  zh: LangContent;
}
