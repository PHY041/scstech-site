import manifest from './media.json';

export interface MediaMeta {
  type: 'img' | 'video';
  kind: 'client' | 'stock' | 'ai';
  w: number;
  h: number;
  /** still widths (for a video: its poster widths) */
  widths: number[];
  /** video widths available (1280 / 1920) */
  sizes?: number[];
  poster?: string;
  /** AI scene or product stand-in: show the "Illustration" microtag */
  tag?: boolean;
}

export const MEDIA = manifest as Record<string, MediaMeta>;

export function media(k: string): MediaMeta {
  const m = MEDIA[k];
  if (!m) throw new Error(`Unknown media key: ${k} (add it to scripts/build-media.mjs and run npm run media)`);
  return m;
}

/** File stem of the still that represents a key (videos use their poster). */
export const stem = (k: string) => (media(k).type === 'video' ? `${k}-poster` : k);

export function srcset(k: string, ext: 'avif' | 'webp', max = Infinity): string {
  const m = media(k);
  return m.widths.filter((w, i) => w <= max || i === 0).map((w) => `/media/img/${stem(k)}-${w}.${ext} ${w}w`).join(', ');
}

/** A mid-size WebP for the <img src> fallback. */
export function fallbackSrc(k: string): { src: string; w: number; h: number } {
  const m = media(k);
  const w = m.widths.find((x) => x >= 1200) ?? m.widths[m.widths.length - 1];
  return { src: `/media/img/${stem(k)}-${w}.webp`, w, h: Math.round((m.h / m.w) * w) };
}

export const videoSrc = (k: string, size: number, ext: 'webm' | 'mp4') => `/media/video/${k}-${size}.${ext}`;
