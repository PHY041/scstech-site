/**
 * Sources and licences for third-party and AI media. Copied from _source/media-v2/LICENSES.md
 * (Pexels / Pixabay / Mixkit footage, AI renders) and _source/research/images/LICENSES.md (Wikimedia Commons).
 * /credits/ renders every entry whose key is published in src/data/media.json.
 */
export interface Credit { title: string; source: string; url: string; author: string; license: string; licenseUrl: string }

const PEXELS = { source: 'Pexels', license: 'Pexels License', licenseUrl: 'https://www.pexels.com/license/' };
const PIXABAY = { source: 'Pixabay', license: 'Pixabay Content License', licenseUrl: 'https://pixabay.com/service/license-summary/' };
const MIXKIT = { source: 'Mixkit', license: 'Mixkit Stock Video Free License', licenseUrl: 'https://mixkit.co/license/#videoFree' };

export const CREDITS: Record<string, Credit> = {
  'egg-belt-rolling-eggs': { ...MIXKIT, title: 'Eggs being processed on a conveyor belt at a farm', url: 'https://mixkit.co/free-stock-video/eggs-being-processed-on-a-conveyor-belt-at-a-farm-46052/', author: 'Mixkit' },
  'poultry-house-modern-wide': { ...MIXKIT, title: 'Large farm of hens while being fed', url: 'https://mixkit.co/free-stock-video/large-farm-of-hens-while-being-fed-47106/', author: 'Mixkit' },
  'pp-pellets-hand': { ...PEXELS, title: 'White plastic pellets held in a hand', url: 'https://www.pexels.com/video/a-person-holding-a-handful-of-white-sugar-26569045/', author: 'K' },
  'conveyor-rollers': { ...PEXELS, title: 'Assembly line', url: 'https://www.pexels.com/video/assembly-line-852388/', author: 'Distill' },
  'layer-cage-aisle-hens': { ...PEXELS, title: 'Cages with chicken on farm', url: 'https://www.pexels.com/video/cages-with-chicken-on-farm-10998206/', author: 'Rasheed' },
  'broiler-house-wide': { ...PEXELS, title: 'Expansive poultry farm with numerous chickens', url: 'https://www.pexels.com/video/expansive-poultry-farm-with-numerous-chickens-39703648/', author: 'Media Dung' },
  'ship-aerial-forward': { ...PEXELS, title: 'A large container ship seen from above', url: 'https://www.pexels.com/video/a-large-container-ship-is-seen-from-above-26893760/', author: 'K' },
  'port-crane-dusk': { ...PIXABAY, title: 'Crane, container port, ship', url: 'https://pixabay.com/videos/crane-container-port-ship-129250/', author: 'bellergy' },
  'stock-incline-conveyor': { source: 'Wikimedia Commons', title: 'Conveyor belt moves material in a factory', url: 'https://commons.wikimedia.org/wiki/File:Conveyor_belt_moves_material_in_a_factory.jpg', author: 'Shixart1985', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
};

/** How each AI item was made (AI_PROMPTS.md). Stills: Gemini 3 Pro Image. ai-loop-*: camera moves rendered locally from those stills. ai-i2v-*: Seedance 2.0 image-to-video. */
export function aiTool(key: string, lang: 'en' | 'zh'): string {
  if (key.startsWith('ai-i2v-')) return lang === 'en' ? 'Image-to-video (Seedance 2.0) from an AI still' : '由 AI 静帧生成的视频（Seedance 2.0）';
  if (key.startsWith('ai-loop-')) return lang === 'en' ? 'Camera move rendered from an AI still' : '由 AI 静帧制作的镜头运动';
  return lang === 'en' ? 'AI still (Gemini 3 Pro Image)' : 'AI 静帧（Gemini 3 Pro Image）';
}

export const AI_SUBJECT: Record<string, { en: string; zh: string }> = {
  'ai-i2v-belt-roller-orange': { en: 'White belt over a steel drive roller, red rim light', zh: '白色带子绕过钢制驱动辊，红色轮廓光' },
  'ai-i2v-weld-seam': { en: 'Ultrasonic horn on an overlapped belt seam', zh: '超声波焊头压在搭接的带子接缝上' },
  'ai-loop-belt-macro': { en: 'Satin white belt surface, macro', zh: '白色带面微距' },
  'ai-loop-belt-run': { en: 'White belt running into a clean hall', zh: '白色带子伸向干净厂房深处' },
  'ai-loop-belt-roller': { en: 'White belt over a chrome drive roller', zh: '白色带子绕过镀铬驱动辊' },
  'ai-loop-egg-glide': { en: 'Brown eggs gliding on a woven egg belt, top view', zh: '俯视：褐壳鸡蛋在编织集蛋带上移动' },
  'ai-belt-macro-4x5': { en: 'White belt surface in raking light', zh: '侧光下的白色带面' },
  'ai-belt-macro-16x9': { en: 'White belt surface in raking light', zh: '侧光下的白色带面' },
  'ai-belt-texture-top-16x9': { en: 'Flat white belt texture, top view', zh: '俯视白色带面纹理' },
  'ai-belt-loop-studio-16x9': { en: 'Sculptural belt loop on a pale sweep', zh: '浅色背景上的带子环' },
  'ai-roll-edge-4x5': { en: 'Concentric layers of a wound belt roll', zh: '带卷端面的一圈圈层次' },
  'ai-roll-edge-16x9': { en: 'Concentric layers of a wound belt roll', zh: '带卷端面的一圈圈层次' },
  'ai-belt-roller-4x5': { en: 'Belt wrapping a chrome drive roller', zh: '带子绕过镀铬驱动辊' },
  'ai-loop-belt-roller-dark': { en: 'White belt over a chrome roller on graphite (motion loop)', zh: '深色背景下绕过镀铬辊的白色带子（动态循环）' },
  'ai-belt-conveyor-hall-16x9': { en: 'Flat white belt conveyor in an empty hall', zh: '空厂房里的平面白色输送带' },
  'ai-egg-belt-4x5': { en: 'Eggs on a woven egg belt at the cage front', zh: '笼前编织集蛋带上的鸡蛋' },
  'ai-egg-belt-16x9': { en: 'Eggs on a woven egg belt at the cage front', zh: '笼前编织集蛋带上的鸡蛋' },
  'ai-egg-macro-4x5': { en: 'Brown eggs on a woven egg belt, macro', zh: '编织集蛋带上的褐壳鸡蛋微距' },
  'ai-weld-seam-4x5': { en: 'Ultrasonic horn sealing a belt seam', zh: '超声波焊头封合带子接缝' },
  'ai-weld-seam-16x9': { en: 'Ultrasonic horn sealing a belt seam', zh: '超声波焊头封合带子接缝' },
  'ai-calipers-16x9': { en: 'Measuring belt thickness with a caliper', zh: '用卡尺量带子厚度' },
  'ai-layer-aisle-16x9': { en: 'Aisle of a stacked layer house (scene)', zh: '层叠蛋鸡舍过道（场景）' },
  'ai-layer-aisle-4x5': { en: 'Aisle of a stacked layer house (scene)', zh: '层叠蛋鸡舍过道（场景）' },
  'ai-lateral-belt-16x9': { en: 'Lateral belt at the end of a cage row (scene)', zh: '笼列尾端的横向带（场景）' },
};
