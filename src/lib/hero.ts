/** `sizes` for interior hero images. PageView's preload `imagesizes` must use the same value, or the image is fetched twice.
 * Phones get `480px` for cover heroes so a ~1280 px source is chosen at DPR 2–3 instead of the 1920 desktop still. */
export const HERO_SIZES: Record<string, string> = {
  split: '(min-width: 900px) 60vw, 100vw',
  mosaic: '(min-width: 900px) 34vw, 62vw',
  cover: '(max-width: 700px) 480px, (max-aspect-ratio: 16/9) 178vh, 100vw',
};
export const heroSizes = (layout: string) => HERO_SIZES[layout] ?? HERO_SIZES.cover;
