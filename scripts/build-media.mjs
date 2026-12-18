// v2 media pipeline. Copies only the media the site uses into public/media and writes src/data/media.json.
//
// Sources
//   client photos  ../_source/research/images/own/own_NN.jpg  (originals; v1 crops remove captions, stickers, watermark)
//                  NOTE: the client-* files in _source/media-v2 are misnamed (names shuffled against content), so they are not used.
//   stock photo    ../_source/research/images/stock/*.jpg       (Wikimedia Commons, licence in src/data/credits.ts)
//   AI stills      ../_source/media-v2/web/img/<name>-640|1280|2048.avif|webp (already encoded; copied as-is)
//   videos         ../_source/media-v2/web/video/<name>-1280|1920.webm|mp4    (copied as-is)
//   posters        ../_source/media-v2/web/poster/<name>-poster.jpg -> 640/1280/1920 AVIF + WebP
//
// Usage: npm run media            (everything)
//        node scripts/build-media.mjs client-pp-roll-shaft,ai-loop-belt-run   (only these keys; manifest is merged)
import sharp from 'sharp';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const WORK = path.resolve(ROOT, '..');
const OWN = path.join(WORK, '_source/research/images/own');
const STOCK = path.join(WORK, '_source/research/images/stock');
const LIB = path.join(WORK, '_source/media-v2/web');
const OUT = path.join(ROOT, 'public/media');
const MANIFEST = path.join(ROOT, 'src/data/media.json');
const HERO = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/hero.json'), 'utf8'));

const W3 = [640, 1280, 2048];

/** crop = fractions of the original {x, y, w, h} */
const CLIENT = {
  'client-truck-rolls': { file: 'own_10.jpg' },
  'client-pp-row-ends': { file: 'own_11.jpg', crop: { x: 0, y: 0, w: 1, h: 0.88 } }, // sticker bottom-left
  'client-container-rolls': { file: 'own_12.jpg' },
  'client-egg-belt-woven': { file: 'own_13.jpg', crop: { x: 0, y: 0.16, w: 1, h: 0.84 } }, // burned-in caption
  'client-egg-belt-mesh': { file: 'own_14.jpg', crop: { x: 0, y: 0.15, w: 1, h: 0.85 } }, // burned-in caption
  'client-welder-bench': { file: 'own_15.jpg' },
  'client-welder-unit': { file: 'own_16.jpg', crop: { x: 0.02, y: 0.06, w: 0.76, h: 0.82 } }, // Xiaohongshu watermark
  'client-pp-roll-shaft': { file: 'own_17.jpg' },
  'client-pp-roll-close': { file: 'own_18.jpg' },
  'client-rubber-coil': { file: 'own_19.jpg', denoise: true },
  'client-rubber-detail': { file: 'own_19.jpg', denoise: true, crop: { x: 0.22, y: 0.15, w: 0.6, h: 0.6 } },
  'client-pp-winding': { file: 'own_20.jpg' },
  'client-pvc-roll': { file: 'own_21.jpg' },
  'client-pvc-detail': { file: 'own_21.jpg', crop: { x: 0.12, y: 0.08, w: 0.86, h: 0.47 } },
  'client-wechat-qr': { file: 'own_22.jpg', widths: [480, 675] },
  'client-pp-in-cages': { file: 'own_24.jpg' },
  'client-site-install': { file: 'own_25.jpg', crop: { x: 0, y: 0.115, w: 1, h: 0.885 } }, // burned-in caption
};

const STOCK_PHOTOS = {
  'stock-incline-conveyor': { file: 'stock_conveyor-material-factory.jpg' },
};

/** AI stills from the media-v2 library. tag = show the "Illustration" microtag wherever it appears. */
const AI = {
  'ai-belt-macro-4x5': {}, 'ai-belt-macro-16x9': {}, 'ai-belt-texture-top-16x9': {}, 'ai-belt-loop-studio-16x9': {},
  'ai-roll-edge-4x5': {}, 'ai-roll-edge-16x9': {},
  'ai-belt-roller-4x5': { tag: true }, 'ai-belt-conveyor-hall-16x9': { tag: true },
  'ai-egg-belt-4x5': { tag: true }, 'ai-egg-belt-16x9': { tag: true }, 'ai-egg-macro-4x5': { tag: true },
  'ai-weld-seam-4x5': { tag: true }, 'ai-weld-seam-16x9': { tag: true }, 'ai-calipers-16x9': { tag: true },
  'ai-layer-aisle-16x9': { tag: true }, 'ai-layer-aisle-4x5': { tag: true }, 'ai-lateral-belt-16x9': { tag: true },
};

/** Videos: sizes available in the library; kind decides the caption/credit. */
const VIDEOS = {
  'ai-i2v-belt-roller-orange': { sizes: [1280], kind: 'ai', tag: true },
  'ai-i2v-weld-seam': { sizes: [1280], kind: 'ai', tag: true },
  'ai-loop-belt-macro': { sizes: [1280], kind: 'ai' },
  'ai-loop-belt-run': { sizes: [1280, 1920], kind: 'ai', tag: true },
  'ai-loop-belt-roller': { sizes: [1280, 1920], kind: 'ai', tag: true },
  'ai-loop-egg-glide': { sizes: [1280, 1920], kind: 'ai' },
  'egg-belt-rolling-eggs': { sizes: [1280], kind: 'stock' },
  'ai-loop-belt-roller-dark': { sizes: [1280, 1920], kind: 'ai', tag: true },
  'conveyor-rollers': { sizes: [1280, 1920], kind: 'stock' },
  'layer-cage-aisle-hens': { sizes: [1280, 1920], kind: 'stock' },
  'broiler-house-wide': { sizes: [1280, 1920], kind: 'stock' },
  'poultry-house-modern-wide': { sizes: [1280], kind: 'stock' },
};

const only = process.argv[2] ? new Set(process.argv[2].split(',')) : null;
const want = (k) => !only || only.has(k);
let manifest = {};
try { manifest = JSON.parse(await fs.readFile(MANIFEST, 'utf8')); } catch { /* first run */ }

await fs.mkdir(path.join(OUT, 'img'), { recursive: true });
await fs.mkdir(path.join(OUT, 'video'), { recursive: true });
await fs.mkdir(path.join(OUT, 'og'), { recursive: true });

const widthsFor = (W, list = W3) => {
  const t = list.filter((w) => w < W);
  t.push(Math.min(W, list.at(-1)));
  return [...new Set(t)].sort((a, b) => a - b);
};

async function encodeStill(key, input, def, kind) {
  const meta = await sharp(input).metadata();
  let W = meta.width, H = meta.height, region = null;
  if (def.crop) {
    const c = def.crop;
    region = { left: Math.round(c.x * W), top: Math.round(c.y * H), width: Math.round(c.w * W), height: Math.round(c.h * H) };
    W = region.width; H = region.height;
  }
  const pipe = () => {
    let p = sharp(input).rotate();
    if (region) p = p.extract(region);
    if (def.denoise) p = p.median(3);
    return p;
  };
  const widths = widthsFor(W, def.widths || W3);
  for (const w of widths) {
    const base = path.join(OUT, 'img', `${key}-${w}`);
    await pipe().resize({ width: w }).sharpen({ sigma: 0.5 }).avif({ quality: 52, effort: 4 }).toFile(`${base}.avif`);
    await pipe().resize({ width: w }).sharpen({ sigma: 0.5 }).webp({ quality: 76 }).toFile(`${base}.webp`);
  }
  manifest[key] = { type: 'img', kind, w: W, h: H, widths, ...(def.tag ? { tag: true } : {}) };
  console.log('img ', key, `${W}x${H}`, widths.join(','));
}

for (const [k, def] of Object.entries(CLIENT)) if (want(k)) await encodeStill(k, path.join(OWN, def.file), def, 'client');
for (const [k, def] of Object.entries(STOCK_PHOTOS)) if (want(k)) await encodeStill(k, path.join(STOCK, def.file), def, 'stock');

for (const [k, def] of Object.entries(AI)) {
  if (!want(k)) continue;
  const widths = [];
  for (const w of [640, 1280, 2048]) {
    for (const ext of ['avif', 'webp']) {
      const src = path.join(LIB, 'img', `${k}-${w}.${ext}`);
      if (!existsSync(src)) continue;
      await fs.copyFile(src, path.join(OUT, 'img', `${k}-${w}.${ext}`));
      if (ext === 'webp') widths.push(w);
    }
  }
  if (!widths.length) throw new Error(`missing still ${k}`);
  const m = await sharp(path.join(LIB, 'img', `${k}-${widths.at(-1)}.webp`)).metadata();
  manifest[k] = { type: 'img', kind: 'ai', w: m.width, h: m.height, widths, ...(def.tag ? { tag: true } : {}) };
  console.log('ai  ', k, widths.join(','));
}

for (const [k, def] of Object.entries(VIDEOS)) {
  if (!want(k)) continue;
  for (const s of def.sizes) for (const ext of ['webm', 'mp4']) {
    const src = path.join(LIB, 'video', `${k}-${s}.${ext}`);
    if (!existsSync(src)) throw new Error(`missing video ${src}`);
    await fs.copyFile(src, path.join(OUT, 'video', `${k}-${s}.${ext}`));
  }
  const poster = path.join(LIB, 'poster', `${k}-poster.jpg`);
  const pm = await sharp(poster).metadata();
  const pw = widthsFor(pm.width, [640, 1280, 1920]);
  for (const w of pw) {
    const base = path.join(OUT, 'img', `${k}-poster-${w}`);
    await sharp(poster).resize({ width: w }).avif({ quality: 50, effort: 4 }).toFile(`${base}.avif`);
    await sharp(poster).resize({ width: w }).webp({ quality: 74 }).toFile(`${base}.webp`);
  }
  manifest[k] = { type: 'video', kind: def.kind, w: pm.width, h: pm.height, sizes: def.sizes, poster: `${k}-poster`, widths: pw, ...(def.tag ? { tag: true } : {}) };
  console.log('vid ', k, def.sizes.join(','), 'poster', pw.join(','));
}

// Share images (og:image, 1200x630) for every page, cut from the page's hero media.
for (const [page, h] of Object.entries(HERO)) {
  const key = h.img || h.video;
  if (only && !only.has(key) && !only.has(`og:${page}`)) continue;
  let src;
  if (h.video) src = path.join(LIB, 'poster', `${key}-poster.jpg`);
  else if (CLIENT[key]) src = null;
  else if (STOCK_PHOTOS[key]) src = path.join(STOCK, STOCK_PHOTOS[key].file);
  else src = path.join(LIB, 'img', `${key}-2048.webp`);
  let p;
  if (src) p = sharp(src);
  else {
    const def = CLIENT[key];
    const input = path.join(OWN, def.file);
    const m = await sharp(input).metadata();
    p = sharp(input).rotate();
    if (def.crop) p = p.extract({ left: Math.round(def.crop.x * m.width), top: Math.round(def.crop.y * m.height), width: Math.round(def.crop.w * m.width), height: Math.round(def.crop.h * m.height) });
  }
  await p.resize({ width: 1200, height: 630, fit: 'cover', position: 'attention' }).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(OUT, 'og', `${page}.jpg`));
}

// Drop manifest entries (and files) for keys no longer listed.
const listed = new Set([...Object.keys(CLIENT), ...Object.keys(STOCK_PHOTOS), ...Object.keys(AI), ...Object.keys(VIDEOS)]);
for (const k of Object.keys(manifest)) if (!listed.has(k)) delete manifest[k];
if (!only) {
  for (const dir of ['img', 'video']) {
    for (const f of await fs.readdir(path.join(OUT, dir))) {
      const key = f.replace(/-(poster-)?\d+\.(avif|webp|webm|mp4)$/, '');
      if (!listed.has(key)) { await fs.rm(path.join(OUT, dir, f)); console.log('removed', f); }
    }
  }
}
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await fs.writeFile(MANIFEST, JSON.stringify(sorted, null, 1) + '\n');
console.log('manifest', Object.keys(sorted).length, 'entries');
