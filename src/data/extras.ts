/**
 * Page-specific media blocks inserted into the spec sheet after section `after` (0-based).
 * Gives every product page large real imagery and a moving moment (DIRECTION §5/§7). Captions say what
 * stock footage shows in generic terms; they never call it ours.
 */
type T = { en: string; zh: string };
export type ExtraBlock =
  | { type: 'video'; after: number; k: string; ratio?: string; caption: T; eyebrow?: T; title?: T; bleed?: boolean }
  | { type: 'figs'; after: number; items: { k: string; alt: T; caption: T; ratio?: string }[]; eyebrow?: T; title?: T; body?: T }
  | { type: 'diagram'; after: number; hi: string; eyebrow: T; title: T; body: T }
  | { type: 'strip'; after: number; eyebrow: T; title: T };

export const EXTRAS: Record<string, ExtraBlock[]> = {
  pp: [
    { type: 'video', after: 0, k: 'ai-loop-belt-roller-dark', ratio: '21/9', bleed: true, eyebrow: { en: 'PP belt', zh: 'PP 带' }, title: { en: 'Lighter than water. Resistant to the acids and alkalis in manure.', zh: '比水轻，耐粪便里的酸碱。' }, caption: { en: 'White PP belt over a drive roller (illustration)', zh: '绕过驱动辊的白色 PP 带（示意图）' } },
  ],
  'egg-belts': [
    { type: 'video', after: 0, k: 'ai-loop-egg-glide', ratio: '16/9', eyebrow: { en: 'In use', zh: '使用中' }, title: { en: 'A belt runs every day of the flock. It has to fit on day one.', zh: '鸡在笼里的每一天，带子都在转。进鸡那天就得装得合适。' }, caption: { en: 'Eggs gliding along a woven egg belt (illustration)', zh: '鸡蛋沿编织集蛋带滑过（示意图）' } },
    { type: 'figs', after: 2, eyebrow: { en: 'Close up', zh: '近看' }, items: [
      { k: 'client-egg-belt-woven', alt: { en: 'Roll of woven egg collection belt held in a hand', zh: '手持一卷编织集蛋带' }, caption: { en: 'Woven egg collection belt.', zh: '编织集蛋带。' } },
      { k: 'ai-egg-macro-4x5', alt: { en: 'Illustration: brown eggs resting on a woven egg belt', zh: '示意图：编织集蛋带上的褐壳鸡蛋' }, caption: { en: 'Eggs on a woven belt (illustration).', zh: '编织带上的鸡蛋（示意图）。' } },
    ] },
  ],
  welder: [
    { type: 'figs', after: 0, eyebrow: { en: 'Our welder', zh: '我们的焊机' }, title: { en: 'Made by SCS', zh: '星华兴自己做' }, body: { en: 'Our own welding equipment for joining polypropylene belts into a closed loop. Model, frequency and power supply are confirmed on your quotation.', zh: '我们自己的焊接设备，把聚丙烯带焊成闭环。型号、频率和电源随报价确认。' }, items: [
      { k: 'client-welder-unit', alt: { en: 'SCS ultrasonic spot welder: control box with handheld welding gun', zh: '星华兴超声波点焊机：主机和手持焊枪' }, caption: { en: 'SCS ultrasonic spot welder.', zh: '星华兴超声波点焊机。' }, ratio: '5/4' },
    ] },
  ],
  accessories: [
    { type: 'figs', after: 0, eyebrow: { en: 'Around the belt', zh: '带子周边' }, items: [
      { k: 'ai-belt-roller-4x5', alt: { en: 'Illustration: white belt wrapping a chrome drive roller', zh: '示意图：白色带子绕过镀铬驱动辊' }, caption: { en: 'Belt over a drive roller (illustration).', zh: '绕过驱动辊的带子（示意图）。' } },
      { k: 'ai-belt-conveyor-hall-16x9', alt: { en: 'Illustration: a flat white belt conveyor with side frame and rollers', zh: '示意图：带侧架和辊子的平面白色输送带' }, caption: { en: 'Rollers and frame around a flat belt (illustration).', zh: '平面带周边的辊子和机架（示意图）。' }, ratio: '16/10' },
    ] },
  ],
  lateral: [
    { type: 'diagram', after: 0, hi: '2', eyebrow: { en: 'Where it sits', zh: '在哪一段' }, title: { en: 'The section that collects every tier', zh: '接住各层粪的那一段' }, body: { en: 'Each tier has its own longitudinal belt; all of them drop onto one lateral belt at the row end, which passes the manure to the inclined belt.', zh: '每层一条纵向带，各层的粪都落到尾端同一条横向带上，再交给斜向带。' } },
  ],
  inclined: [
    { type: 'diagram', after: 0, hi: '3', eyebrow: { en: 'Where it sits', zh: '在哪一段' }, title: { en: 'The last section of the line', zh: '清粪线的最后一段' }, body: { en: 'The inclined belt takes everything the lateral belt delivers and carries it out of the house to a truck or the farm’s manure line.', zh: '斜向带接住横向带送来的粪，送出鸡舍，交给运粪车或场区清粪线。' } },
  ],
  about: [
    { type: 'strip', after: 0, eyebrow: { en: 'From our workshop', zh: '来自我们车间' }, title: { en: 'Real belts, real rolls.', zh: '真带子，真成卷。' } },
  ],
};
