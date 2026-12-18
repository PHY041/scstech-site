import type { PageDef } from '../../lib/types';

export const layerCages: PageDef = {
  key: 'layer-cages', path: 'solutions/layer-cages/', template: 'standard', heroImg: 'ai-layer-aisle-16x9', productField: 'pp',
  en: {
    title: 'Manure Belt System for Stacked Layer Cages | SCS',
    description: 'How to specify a complete manure belt system for 4–12 tier stacked layer cages: longitudinal, lateral and inclined belts, plus egg belts. Configuration guide.',
    nav: 'Layer cages', eyebrow: 'Solution · Stacked layer cages',
    h1: 'Belts for stacked layer cages',
    lead: 'A complete belt set for 4 to 12 tiers — specified section by section.',
    heroAlt: 'Illustration: aisle of a modern stacked layer house, a white belt under every tier',
    cta: 'Send a photo of your house — we size all three sections',
    sections: [
      { type: 'diagram', eyebrow: '01 / System', h2: 'The system', body: 'China’s 2023 MARA guidance defines 4–12 tier stacked housing as vertical (multi-tier) production and calls for belt-type manure removal on every tier, with longitudinal, lateral and inclined belts, so manure never reaches the floor. A set has four parts: longitudinal belts (one per tier), lateral belt, inclined belt, and drive & control.' },
      {
        type: 'table', eyebrow: '02 / Example', h2: 'Example: 8-tier house',
        head: ['Section', 'Typical material', 'Quantity', 'Notes'],
        rows: [
          ['Longitudinal (in-cage)', 'PP', '8 per row', 'Common thickness 1.0 / 1.2 mm; width to cage'],
          ['Lateral', 'Endless rubber (PVC also used)', '1 per house end', 'Width/length to end-of-row plan'],
          ['Inclined', 'Endless rubber', '1', 'Angle from height and run'],
          ['Egg belt', 'PP', '8 per row', 'Width to egg channel'],
        ],
        note: '“Typical” means common industry practice, not a fixed rule; your system drawing decides.',
      },
      { type: 'text', eyebrow: '03 / Load', h2: 'More tiers, more load', paras: ['MARA cites roughly 30–60 birds/m² for 4–8 tiers and 75–90 birds/m² for 10–12 tiers. The lateral belt receives manure from every tier, so size the lateral, inclined and drive for the whole house, not one row.'], img: { img: 'client-site-install', alt: 'Looking down through a multi-tier cage system with white manure belts on every tier', caption: 'Belts installed on every tier of a stacked cage.' } },
      { type: 'gallery', eyebrow: 'Installed', h2: 'In the house', items: [
        { img: 'client-pp-in-cages', alt: 'PP manure belts installed in a multi-tier cage system', caption: 'PP belts in a multi-tier cage.' },
        { img: 'client-pp-row-ends', alt: 'White PP manure belt installed in cage rows, worker in the aisle', caption: 'Belt fitted along the cage rows.' },
        { img: 'ai-layer-aisle-16x9', alt: 'Illustration: aisle of a stacked layer house with a white belt under every tier', caption: 'A stacked layer house (illustration).' },
      ] },
    ],
    faq: [
      { q: 'At how many tiers is a manure belt required?', a: 'We know of no tier-count mandate. MARA’s 2023 guidance (advisory) calls for belt manure removal for 4–12 tier vertical systems.' },
      { q: 'How much load must a longitudinal belt carry?', a: 'The Nanjing local standard DB3201/T 1024—2020 specifies not less than 4.8 kg/m². It is a local standard, not a national figure.' },
    ],
  },
  zh: {
    title: '层叠蛋鸡笼清粪带怎么配｜星华兴（SCS）',
    description: '4–12 层层叠蛋鸡笼整套清粪带怎么配：纵向、横向、斜向三段，加集蛋带。配置说明。',
    nav: '层叠蛋鸡笼', eyebrow: '方案 · 层叠蛋鸡笼',
    h1: '层叠蛋鸡笼配带方案',
    lead: '4–12 层的整套带子，一段一段配。',
    heroAlt: '示意图：现代层叠蛋鸡舍过道，每层笼底一条白色带子',
    cta: '发张鸡舍照片，三段一起配',
    sections: [
      { type: 'diagram', eyebrow: '01 / 系统', h2: '系统组成', body: '农业农村部 2023 年指导意见把 4–12 层叠层笼养称为立体养殖，要求采用传送带式清粪，每层配带，含纵向、横向、斜向传送带，做到“粪不落地”。一套由四部分组成：纵向带（每层一条）、横向带、斜向带、动力与控制。' },
      {
        type: 'table', eyebrow: '02 / 举例', h2: '举例：8 层笼',
        head: ['段', '常见材质', '数量', '说明'],
        rows: [
          ['纵向（笼内）', 'PP', '每列 8 条', '常见 1.0 / 1.2 毫米，宽度按笼'],
          ['横向', '环形橡胶（也有 PVC）', '尾端 1 条', '按尾端方案图'],
          ['斜向', '环形橡胶', '1 条', '角度由高度差和水平长度定'],
          ['集蛋带', 'PP', '每列 8 条', '宽度按蛋槽'],
        ],
        note: '“常见”是行业通行做法，以您的方案图为准。',
      },
      { type: 'text', eyebrow: '03 / 负荷', h2: '层数越多，负荷越大', paras: ['指导意见写的是 4–8 层约每平方米 30–60 只，10–12 层约 75–90 只。横向带接所有层的粪，横向、斜向和动力要按整栋算。'], img: { img: 'client-site-install', alt: '从下往上看多层笼组，每层都有白色清粪带', caption: '层叠笼每层都装了清粪带。' } },
      { type: 'gallery', eyebrow: '装好的样子', h2: '在鸡舍里', items: [
        { img: 'client-pp-in-cages', alt: '装在多层笼组里的 PP 清粪带', caption: '多层笼里的 PP 带。' },
        { img: 'client-pp-row-ends', alt: '沿笼列装好的白色 PP 清粪带，过道里有工人', caption: '沿笼列装好的带子。' },
        { img: 'ai-layer-aisle-16x9', alt: '示意图：层叠蛋鸡舍过道，每层笼底一条白色带子', caption: '层叠蛋鸡舍（示意图）。' },
      ] },
    ],
    faq: [
      { q: '几层以上必须用清粪带？', a: '没有查到按层数划线的强制规定；农业农村部 2023 年指导意见（技术指导）要求 4–12 层立体养殖采用传送带清粪。' },
      { q: '纵向带要承重多少？', a: '南京市地方标准 DB3201/T 1024—2020 写的是不低于 4.8 kg/m²，是地方标准，不是全国统一数值。' },
    ],
  },
};

export const broiler: PageDef = {
  key: 'broiler-breeder', path: 'solutions/broiler-breeder/', template: 'standard', heroImg: 'ai-layer-aisle-16x9', productField: 'pp',
  en: {
    title: 'Manure Belts for Broiler and Breeder Cages | SCS',
    description: 'Manure belts for broiler and breeder cage systems, made to the cage drawing. Send cage model, tiers and row length for a specification.',
    nav: 'Broiler & breeder', eyebrow: 'Solution · Broiler & breeder',
    h1: 'Belts for broiler and breeder cages',
    lead: 'Different cage, same principle: the belt is built to the cage.',
    heroAlt: 'Illustration: a modern stacked cage house',
    cta: 'Send a photo of your cage',
    sections: [
      { type: 'text', eyebrow: '01 / Approach', h2: 'Built from your cage maker’s drawing', paras: ['SCS supplies parts for cage systems for layers, broilers and breeders. Broiler and breeder cages vary widely in floor width, tier count and row length, so we work from your cage maker’s drawing rather than a catalogue size.', 'The same rules apply: width follows the cage floor, a closed-loop belt is about twice the row length plus roller wrap and take-up, and the joint method must suit the material.'], img: { img: 'ai-layer-aisle-4x5', alt: 'Illustration: aisle between stacked cages with a white belt under each tier' } },
      { type: 'list', eyebrow: '02 / Send us', h2: 'Send us', items: ['Cage drawing or model', 'Tiers', 'Row length', 'Rows', 'Photos of the existing belt and rollers'] },
    ],
    faq: [
      { q: 'Are broiler cage manure belts the same as layer cage belts?', a: 'The principle is the same but dimensions differ by cage. We specify from your drawing.' },
      { q: 'Can you supply a belt for another manufacturer’s cage?', a: 'Fit depends on dimensions and rollers, not the cage brand. Send the drawing plus drive and idler roller diameters, and say whether the old belt had guide strips.' },
    ],
  },
  zh: {
    title: '肉鸡笼、种鸡笼清粪带｜星华兴（SCS）',
    description: '肉鸡笼、种鸡笼清粪带，按笼厂图纸做。发笼型、层数、列长，我们出规格。',
    nav: '肉鸡与种鸡笼', eyebrow: '方案 · 肉鸡与种鸡笼',
    h1: '肉鸡笼、种鸡笼配带',
    lead: '笼子不同，道理一样：带子按笼子做。',
    heroAlt: '示意图：现代层叠笼养鸡舍',
    cta: '发张笼子照片',
    sections: [
      { type: 'text', eyebrow: '01 / 做法', h2: '按笼厂图纸做', paras: ['星华兴（SCS）为蛋鸡、肉鸡、种鸡笼养设备供应配件。肉鸡笼、种鸡笼的笼底宽、层数、列长差别很大，所以我们按笼厂图纸做，不套目录尺寸。', '规则相同：宽度跟着笼底，闭环带约 2 倍列长加绕辊和张紧余量，接头方法要对材质。'], img: { img: 'ai-layer-aisle-4x5', alt: '示意图：从过道看层叠笼，每层笼底一条白色带子' } },
      { type: 'list', eyebrow: '02 / 请发来', h2: '请发来', items: ['笼厂图纸或型号', '层数', '列长', '列数', '现有带子和辊子的照片'] },
    ],
    faq: [
      { q: '肉鸡笼清粪带和蛋鸡笼的一样吗？', a: '原理一样，尺寸随笼子不同，按图纸定。' },
      { q: '能给别家的笼子配带吗？', a: '能不能配看尺寸和辊子，不看品牌。请发图纸、驱动辊和从动辊直径，并说明原带有无导条。' },
    ],
  },
};

export const calculator: PageDef = {
  key: 'belt-calculator', path: 'solutions/belt-calculator/', template: 'calculator', heroImg: 'ai-belt-texture-top-16x9', productField: 'pp',
  en: {
    title: 'Manure Belt Calculator: How Many m² Do I Need? | SCS',
    description: 'Estimate manure belt quantity for a poultry house: width × (2 × row length + allowance) × tiers × rows. Free calculator, then send it for a checked quote.',
    nav: 'Belt calculator', eyebrow: 'Sizing guide',
    h1: 'How many metres of manure belt do I need?',
    lead: 'Estimate your belt quantity in a minute. We’ll check it against your drawing before you order.',
    heroAlt: 'Illustration: flat white belt surface seen from above',
    sections: [
      { type: 'points', eyebrow: 'Inputs', h2: 'Where the numbers come from', items: [
        { t: 'Width', b: 'Cage drawing (no universal width).' },
        { t: 'Row length', b: 'Tape or drawing; if rows differ, calculate each.' },
        { t: 'Tiers & rows', b: 'Count the tiers; take the number of rows from the drawing.' },
        { t: 'Allowance', b: 'Wrap around drive and idler rollers plus take-up travel (the T/CAAA 152—2025 draft requires at least 400 mm of tension adjustment at the idler).' },
      ] },
      { type: 'text', eyebrow: 'Rough sizing', h2: 'Only know the flock size?', paras: ['You can only estimate the order of magnitude. At 450–540 cm² of cage floor per hen (MARA), 100,000 hens need 4,500–5,400 m² of cage floor; with the return run, belt quantity is roughly 9,000–10,800 m². Order from the drawing, not from this estimate.'] },
      { type: 'callout', tone: 'note', title: 'Lateral and inclined belts', body: 'The calculator covers in-cage belts only. Lateral and inclined belts are sized from the end-of-house layout.' },
    ],
    faq: [
      { q: 'Why multiply the row length by two?', a: 'A manure belt is a closed loop: the upper run carries manure and the lower run returns, each the length of the row.' },
      { q: 'Is belt area just row length × width?', a: 'No — that is only the upper run of one tier. Use width × (2 × row length + allowance) × tiers × rows.' },
      { q: 'Should I add an allowance?', a: 'Yes. The belt wraps around both end rollers and needs take-up travel. Take the figure from the cage drawing.' },
    ],
  },
  zh: {
    title: '清粪带用量计算器：一栋鸡舍要多少平方｜星华兴（SCS）',
    description: '清粪带用量 ≈ 带宽 ×（列长 × 2 ＋ 余量）× 层数 × 列数。在线估算，再发给我们核对报价。',
    nav: '用量计算', eyebrow: '用量计算',
    h1: '清粪带要多少米？',
    lead: '一分钟估出用量，下单前我们按图纸再核一遍。',
    heroAlt: '示意图：俯视平整的白色带面',
    sections: [
      { type: 'points', eyebrow: '输入', h2: '数从哪来', items: [
        { t: '带宽', b: '看笼厂图纸（没有统一宽度）。' },
        { t: '列长', b: '卷尺量或看图纸，各列不一样就分列算。' },
        { t: '层数和列数', b: '层数数一下；列数看图纸。' },
        { t: '余量', b: '绕过驱动辊、从动辊的长度加张紧行程（T/CAAA 152—2025 征求意见稿要求从动辊张紧调节范围不小于 400 毫米）。' },
      ] },
      { type: 'text', eyebrow: '粗估', h2: '只知道养多少只？', paras: ['只能估量级。按每只 450–540 平方厘米笼床（农业农村部），10 万只约 4,500–5,400 平方米笼床，加回程约 9,000–10,800 平方米。订货以图纸为准，别按这个估算下料。'] },
      { type: 'callout', tone: 'note', title: '横向、斜向另算', body: '计算器只算笼内纵向带，横向、斜向按尾端现场尺寸另算。' },
    ],
    faq: [
      { q: '为什么列长要乘 2？', a: '清粪带是闭环，上段承粪、下段回程，各走一个列长。' },
      { q: '面积是不是列长乘带宽？', a: '不是，那只是一层的上段。用 带宽 ×（2 × 列长 ＋ 余量）× 层数 × 列数。' },
      { q: '要不要留余量？', a: '要。带子要绕过两端辊子，还要留张紧行程，余量按笼厂图纸定。' },
    ],
  },
};
