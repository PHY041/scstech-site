import type { PageDef, Lang } from '../../lib/types';
import { home } from './home';
import { productsHub, manureHub, pp, pvc, rubber, lateral, inclined, egg, welder, accessories } from './products';
import { layerCages, broiler } from './solutions';
import { guidesHub, GUIDES } from './guides';
import { recommendLineBudget } from './guides-line-budget';
import { trustQuality } from './trust-quality';
import { quality, faq, about, contact, privacy, credits } from './company';

export const PAGES: PageDef[] = [
  home, productsHub, manureHub, pp, pvc, rubber, lateral, inclined, egg, welder, accessories,
  layerCages, broiler, guidesHub, recommendLineBudget, ...GUIDES, trustQuality, quality, faq, about, contact, privacy, credits,
];

export const BY_KEY: Record<string, PageDef> = Object.fromEntries(PAGES.map((p) => [p.key, p]));

export function urlOf(page: PageDef, lang: Lang): string {
  return lang === 'en' ? `/${page.path}` : `/zh/${page.path}`;
}

/** Pages listed in the sitemap (legal pages included, 404 excluded). */
export const SITEMAP_PAGES = PAGES;
