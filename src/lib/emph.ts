import type { Lang } from './types';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** `*word*` -> one emphasis: Instrument Serif italic (EN) or signal colour (ZH, never italic). */
export function emph(text: string, lang: Lang): string {
  return esc(text).replace(/\*([^*]+)\*/g, (_, w) => (lang === 'en' ? `<em>${w}</em>` : `<span class="hl">${w}</span>`));
}

/** Plain text without the emphasis markers (for titles, aria labels). */
export const plain = (text: string) => text.replace(/\*/g, '');
