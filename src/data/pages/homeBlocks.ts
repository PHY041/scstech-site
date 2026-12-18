/**
 * Home-page blocks for the v2 layout. Every sentence is taken from the v1 copy (pages/*.ts, cards.ts)
 * or from _source/research/FACTS.md (A = company facts, B = industry references). Nothing new is claimed.
 * `*word*` marks the one emphasis per heading: Instrument Serif italic in English, signal colour in Chinese.
 */
export type Mat = 'pp' | 'pvc' | 'rubber';
export interface Line {
  key: string; path: string; product: string; img: string; alt: string;
  title: string; desc: string; mats?: [Mat, string][]; tags?: string[];
  spec: [string, string][]; ask: string; link: string;
  thumbs?: { img: string; alt: string; cap: string }[];
}

/* Order = SCS priority (owner, 2026-11-23): 01 main product · 02 secondary product · 03 the series · 04 anything else. */
const linesEn: Line[] = [
  {
    key: 'pp', path: 'products/manure-belts/pp/', product: 'pp', img: 'client-pp-in-cages',
    alt: 'White PP manure belts installed under a multi-tier poultry cage system',
    title: 'PP manure belt', desc: 'Our main product. White PP manure belt for any poultry cage system — layer, broiler or breeder, any brand of cage.',
    mats: [['pp', 'PP']],
    spec: [['Fits', 'Any poultry cage system'], ['Size', 'Width, thickness and length to your cage'], ['Supplied', 'In rolls, ready to install']],
    ask: 'A photo of your cage. We work out the size and confirm it with you.', link: 'PP manure belt',
    thumbs: [
      { img: 'client-pp-roll-shaft', alt: 'Roll of white PP manure belt on a steel shaft', cap: 'PP, in rolls' },
      { img: 'client-pp-row-ends', alt: 'White PP manure belt at the ends of the cage rows', cap: 'At the row ends' },
    ],
  },
  {
    key: 'welder', path: 'products/ultrasonic-welder/', product: 'welder', img: 'client-welder-unit',
    alt: 'SCS ultrasonic spot welder: control box with handheld welding gun',
    title: 'Ultrasonic welder', desc: 'Ultrasonic welder for joining any manure belt and egg belt. We make our own.',
    spec: [['Joins', 'Manure belts and egg belts'], ['Method', 'Ultrasonic welding'], ['Supplied', 'Model, frequency and power supply confirmed with you']],
    ask: 'Which belt you need to join.', link: 'Ultrasonic welder',
  },
  {
    key: 'series', path: 'products/', product: 'egg', img: 'client-egg-belt-woven',
    alt: 'Roll of woven egg collection belt held in a hand',
    title: 'Belt series', desc: 'Egg belt, PVC manure belt, PVC cross conveyor belt and rubber cross conveyor belt — the rest of the line from one supplier.',
    mats: [['pp', 'Egg belt'], ['pvc', 'PVC'], ['rubber', 'Rubber']],
    tags: ['Egg belt', 'PVC manure belt', 'PVC cross conveyor belt', 'Rubber cross conveyor belt'],
    spec: [['Egg belt', 'Matched to your egg channel'], ['PVC', 'Manure belt and cross conveyor belt'], ['Rubber', 'Cross conveyor belt']],
    ask: 'A photo of where the belt runs.', link: 'All belts',
    thumbs: [
      { img: 'client-pvc-roll', alt: 'Green PVC belt joined into a loop, ready for packing', cap: 'PVC belt' },
      { img: 'client-rubber-coil', alt: 'Black rubber belt joined into a loop', cap: 'Rubber belt' },
    ],
  },
  {
    key: 'systems', path: 'products/accessories/', product: 'accessories', img: 'ai-layer-aisle-4x5',
    alt: 'Illustration: aisle of a modern stacked layer house',
    title: 'Parts & complete systems', desc: 'Need other equipment parts, or a complete cage system? Ask us — we sell parts in China and export complete equipment.',
    tags: ['Rollers', 'Tensioners', 'Scrapers', 'Tracking devices', 'Complete cage systems'],
    spec: [['Parts', 'For your cage system and belt width'], ['Systems', 'Complete equipment for export'], ['Start', 'Tell us what you need']],
    ask: 'A photo of the old part, or what you are building.', link: 'Parts & systems',
  },
];

const linesZh: Line[] = [
  {
    key: 'pp', path: 'products/manure-belts/pp/', product: 'pp', img: 'client-pp-in-cages',
    alt: '安装在多层鸡笼下的白色 PP 清粪带',
    title: 'PP 清粪带', desc: '主打产品。白色 PP 清粪带，适配各种禽类笼养系统：蛋鸡、肉鸡、种鸡，各家笼具都能配。',
    mats: [['pp', 'PP']],
    spec: [['适配', '各种禽类笼养系统'], ['尺寸', '宽度、厚度、长度按您的笼子'], ['供货', '成卷，到场即装']],
    ask: '笼子的照片就行，尺寸我们算好再跟您确认。', link: 'PP 清粪带',
    thumbs: [
      { img: 'client-pp-roll-shaft', alt: '钢轴上的一卷白色 PP 清粪带', cap: 'PP 成卷' },
      { img: 'client-pp-row-ends', alt: '笼列端头的白色 PP 清粪带', cap: '笼列端头' },
    ],
  },
  {
    key: 'welder', path: 'products/ultrasonic-welder/', product: 'welder', img: 'client-welder-unit',
    alt: '星华兴超声波点焊机：主机和手持焊枪',
    title: '超声波焊机', desc: '焊各种清粪带、集蛋带接头的超声波焊机，我们自己做。',
    spec: [['焊接', '清粪带、集蛋带'], ['方式', '超声波焊'], ['供货', '型号、频率、电源跟您确认']],
    ask: '要焊哪种带子。', link: '超声波焊机',
  },
  {
    key: 'series', path: 'products/', product: 'egg', img: 'client-egg-belt-woven',
    alt: '手持一卷编织集蛋带',
    title: '带子系列', desc: '集蛋带、PVC 清粪带、PVC 横向输送带、橡胶横向输送带，整条线一家配齐。',
    mats: [['pp', '集蛋带'], ['pvc', 'PVC'], ['rubber', '橡胶']],
    tags: ['集蛋带', 'PVC 清粪带', 'PVC 横向输送带', '橡胶横向输送带'],
    spec: [['集蛋带', '宽度按蛋槽配'], ['PVC', '清粪带、横向输送带'], ['橡胶', '横向输送带']],
    ask: '带子装在哪儿，拍张照片。', link: '全部带子',
    thumbs: [
      { img: 'client-pvc-roll', alt: '闭环完成、准备包装的绿色 PVC 带', cap: 'PVC 带' },
      { img: 'client-rubber-coil', alt: '闭环完成的黑色橡胶带', cap: '橡胶带' },
    ],
  },
  {
    key: 'systems', path: 'products/accessories/', product: 'accessories', img: 'ai-layer-aisle-4x5',
    alt: '示意图：现代层叠蛋鸡舍过道',
    title: '配件与整套设备', desc: '需要其他设备配件，或者整套笼养系统，也欢迎咨询。国内做配件销售，也做整套设备出口。',
    tags: ['辊子', '张紧丝杠', '刮粪条', '跑偏器', '整套笼养设备'],
    spec: [['配件', '按您的笼养系统和带宽'], ['整套', '整套设备出口'], ['开始', '说说您要什么']],
    ask: '旧件照片，或者您要建什么。', link: '配件与整套设备',
  },
];

export const HOME = {
  en: {
    eyebrow: 'SCS Technology (Tianjin) Co., Ltd.',
    h1Lines: ['PP manure belt', 'for *any* poultry', 'cage system.'],
    ctaSecondary: 'WeChat us',
    ticker: ['PP manure belt', 'Ultrasonic welder', 'Egg belt', 'PVC manure belt', 'PVC cross conveyor belt', 'Rubber cross conveyor belt', 'Parts & complete systems'],
    statement: {
      eyebrow: 'Fit first',
      text: 'There is no universal belt width. It follows the cage. So we start from yours.',
      aside: 'You don’t have to measure anything. Send us a photo of your cage — or the drawing, if you have it. We work out the belt and confirm material, thickness, width, length and joint with you before anything is made.',
      caption: 'PP belt surface, close up (illustration)',
    },
    lines: { eyebrow: 'Products', h2: 'One main belt. *Everything around it.*', intro: 'PP manure belt is what we are known for. The welder, the belt series and the parts around it come from the same team.', tell: 'Just send', quote: 'Ask', all: 'All products' },
    linesData: linesEn,
    how: {
      eyebrow: 'How the belt works', h2: 'One manure line, three belt sections',
      lead: 'In a stacked layer house, every tier has its own longitudinal belt under the cage. At the end of the row, a lateral belt collects manure from all tiers and passes it to an inclined belt that carries it out of the house. SCS supplies belts for all three sections, so the hand-offs are planned together.',
      steps: [
        { t: 'Longitudinal', sub: 'Under every tier', spec: [['Material', 'PP is common inside the cage'], ['Width', 'To your cage drawing; there is no universal width'], ['Thickness', 'Specified per order; 1.0 or 1.2 mm is common on stacked layer cages*']] },
        { t: 'Lateral', sub: 'End of the row', spec: [['Job', 'Collects manure falling from all tiers'], ['Material', 'Endless rubber is common; PVC is also used*'], ['Tell us', 'Length and width at the row end']] },
        { t: 'Inclined', sub: 'Out of the house', spec: [['Angle', 'arctan (height difference ÷ horizontal run); no universal value*'], ['Tell us', 'Height difference, horizontal run, belt width']] },
      ],
      foot: '* Industry practice and published standards, not an SCS specification.',
      link: 'See the layer-cage solution',
    },
    tiers: { k1: '4 to 12 tiers.', k2: 'Each with its own belt.', line: 'China’s 2023 technical guidance for stacked layer houses calls for belt-type manure removal with a belt under every tier, so manure never reaches the floor.', src: 'Industry practice: MARA, Technical Guidance for Vertical Layer Production (2023).' },
    why: {
      eyebrow: 'Why SCS', h2: 'Why buyers specify *with SCS*',
      items: [
        { t: 'Fit first.', b: 'There is no universal belt width — it follows the cage. We start from your cage drawing or measured cage floor, tiers and row length.' },
        { t: 'The right joint for the material.', b: 'PP is non-polar, so conventional RF (high-frequency) welding is generally unsuitable; PP belts are joined by ultrasonic or hot-plate welding. We make our own ultrasonic belt welder.' },
        { t: 'The whole line from one supplier.', b: 'In-cage, lateral and inclined belts plus egg belts — one specification sheet, one shipment.' },
        { t: 'Engineering answers, not slogans.', b: 'Our guides cite China’s 2023 MARA technical guidance and current industry standards, so you can check every recommendation.' },
      ],
    },
    weld: { q: 'The joint follows *the material.*', b: 'PP belts are joined by ultrasonic or hot-plate welding. PVC suits RF welding. We make our own ultrasonic belt welder for PP.', link: 'Ultrasonic belt welder', cap: 'Ultrasonic welders in assembly', note: 'Ultrasonic horn on a belt seam' },
    film: { eyebrow: 'Egg collection belt in a layer house', l1: 'A belt runs every day of the flock.', l2: 'It has to fit on day one.', cap: 'Eggs gliding along a woven egg belt (illustration)', link: 'Egg collection belts' },
    shop: {
      eyebrow: 'From our workshop', h2a: 'From our workshop.', h2b: 'Real belts, real rolls.',
      intro: 'Headquartered in Tianjin, China, with production in northern China.',
      items: [
        { img: 'client-pp-winding', alt: 'White PP manure belt being wound on a winding machine', cap: 'White PP manure belt being wound' },
        { img: 'client-pp-roll-close', alt: 'Finished roll of white PP manure belt', cap: 'Finished roll of white PP manure belt' },
        { img: 'client-rubber-coil', alt: 'Black rubber manure belt joined into a closed loop', cap: 'Black rubber manure belt, closed loop' },
        { img: 'client-pvc-roll', alt: 'Green PVC manure belt, closed loop, ready for packing', cap: 'Green PVC manure belt, closed loop, ready for packing' },
        { img: 'client-site-install', alt: 'Looking up through a stacked cage with a white manure belt on every tier', cap: 'Belts in use on site' },
      ],
      base: 'Base', baseV: 'Tianjin, China, with production in northern China.', shows: 'Seen at', drag: 'Drag or swipe',
    },
    process: {
      eyebrow: 'From photo to delivery', h2: 'How an order is built',
      items: [
        { t: 'Send a photo', b: 'A phone photo of your cage on WeChat or email. Add the drawing if you have one.' },
        { t: 'We size it, you confirm', b: 'We work out material, thickness, width, length and joint, and confirm each one with you.' },
        { t: 'Preparation', b: 'Belts are prepared to the confirmed specification and wound into rolls, or joined into closed loops where specified.' },
        { t: 'Packing & shipment', b: 'Rolls are packed for delivery; measure width and thickness on arrival against the quotation.' },
      ],
      figs: [
        { img: 'client-truck-rolls', alt: 'Flatbed truck loaded with palletised belt rolls', cap: 'Rolls loaded for delivery' },
        { img: 'client-container-rolls', alt: 'Container loaded with wrapped belt rolls', cap: 'Wrapped rolls loaded into a container' },
      ],
    },
    calc: { eyebrow: 'Calculator', h2: 'How many square metres of belt do you need?', body: 'A closed-loop belt runs the row twice — once carrying manure, once returning. Enter belt width, row length, tiers and rows to get an estimate in m² and linear metres, then send it to us for a checked quotation.' },
    faq: { eyebrow: 'FAQ', h2: 'Questions buyers ask', all: 'All questions' },
    quote: { eyebrow: 'Contact', h2: 'Just send a photo. *Or leave your number.*', lead: 'Send a photo of your cage on WhatsApp, WeChat or by email, or leave your number below. We work out the sizes and confirm them with you. Other equipment parts or a complete system — ask us too.' },
  },
  zh: {
    eyebrow: '星华兴科技（天津）有限公司',
    h1Lines: ['PP 清粪带，', '适配*各种*', '禽类笼养系统。'],
    ctaSecondary: '加微信',
    ticker: ['PP 清粪带', '超声波焊机', '集蛋带', 'PVC 清粪带', 'PVC 横向输送带', '橡胶横向输送带', '配件与整套设备'],
    statement: {
      eyebrow: '先对尺寸',
      text: '清粪带没有统一的宽度，跟着笼子走。所以我们\u200b从您的笼子开始。',
      aside: '不用您量。拍张笼子照片发来，有图纸更好。材质、厚度、宽度、长度和接头我们来算，生产前跟您逐项确认。',
      caption: 'PP 带面近景（示意图）',
    },
    lines: { eyebrow: '产品', h2: '主打一条带，*周边全配齐。*', intro: 'PP 清粪带是我们的主打。焊机、带子系列和周边配件，同一个团队供应。', tell: '只需发来', quote: '咨询', all: '全部产品' },
    linesData: linesZh,
    how: {
      eyebrow: '清粪带怎么工作', h2: '一条清粪线，三段带子',
      lead: '层叠蛋鸡舍里，每层笼底一条纵向带；笼组尾端的横向带接住各层落下的粪，交给斜向带送出鸡舍。三段带子星华兴（SCS）都做，交接口一起规划。',
      steps: [
        { t: '纵向带', sub: '每层笼底', spec: [['材质', '笼内常用 PP'], ['宽度', '按笼厂图纸，没有统一宽度'], ['厚度', '按订单确认；层叠蛋鸡笼常见 1.0 或 1.2 毫米*']] },
        { t: '横向带', sub: '笼组尾端', spec: [['作用', '接住各层落下的粪'], ['材质', '常用环形橡胶带，也有 PVC*'], ['告诉我们', '尾端长度和宽度']] },
        { t: '斜向带', sub: '送出鸡舍', spec: [['角度', 'arctan（高度差 ÷ 水平长度），没有通用值*'], ['告诉我们', '高度差、水平长度、带宽']] },
      ],
      foot: '* 行业通行做法和公开标准，不是 SCS 的规格。',
      link: '看层叠笼方案',
    },
    tiers: { k1: '4–12 层，', k2: '每层一条带。', line: '农业农村部 2023 年指导意见：层叠笼养采用传送带式清粪，每层笼底配传送带，做到粪不落地。', src: '行业做法：农业农村部《蛋鸡立体养殖技术指导意见》（2023）。' },
    why: {
      eyebrow: '为什么选 SCS', h2: '买家为什么认 *SCS*',
      items: [
        { t: '先对尺寸。', b: '清粪带没有统一的标准宽度，跟着笼子走。我们从您的笼厂图纸或量好的笼底、层数、列长开始配。' },
        { t: '材质对焊法。', b: 'PP 是非极性材料，常规高频焊一般不适合，PP 带用超声波焊或热熔焊。超声波焊机我们自己做。' },
        { t: '一家配齐整条线。', b: '笼内带、横向带、斜向带加上集蛋带，一张规格单，一次发货。' },
        { t: '讲清楚，不喊口号。', b: '我们的选型说明都注明依据（农业农村部 2023 年指导意见、行业标准），每一条都能核对。' },
      ],
    },
    weld: { q: '接头，*跟着材质走。*', b: 'PP 带用超声波焊或热熔焊，PVC 适合高频焊。焊 PP 的超声波焊机我们自己做。', link: '超声波焊机', cap: '组装中的超声波焊机', note: '超声波焊头压在带子接缝上' },
    film: { eyebrow: '蛋鸡舍里的集蛋带', l1: '鸡在笼里的每一天，带子都在转。', l2: '进鸡那天就得装得合适。', cap: '鸡蛋沿编织集蛋带滑过（示意图）', link: '集蛋带' },
    shop: {
      eyebrow: '来自我们车间', h2a: '来自我们车间。', h2b: '真带子，真成卷。',
      intro: '总部位于天津，在华北设有生产。',
      items: [
        { img: 'client-pp-winding', alt: '收卷机上正在收卷的白色 PP 清粪带', cap: '正在收卷的白色清粪带' },
        { img: 'client-pp-roll-close', alt: '打卷完成的白色 PP 清粪带', cap: '打卷完成的白色清粪带' },
        { img: 'client-rubber-coil', alt: '闭环完成的黑色橡胶清粪带', cap: '闭环完成的黑色橡胶清粪带' },
        { img: 'client-pvc-roll', alt: '闭环完成、准备包装的绿色 PVC 清粪带', cap: '闭环完成、准备包装的绿色 PVC 清粪带' },
        { img: 'client-site-install', alt: '从下往上看层叠笼，每层都有白色清粪带', cap: '使用现场' },
      ],
      base: '总部', baseV: '天津，在华北设有生产。', shows: '参展', drag: '拖动或滑动',
    },
    process: {
      eyebrow: '从照片到交货', h2: '一张订单怎么做出来',
      items: [
        { t: '发张照片', b: '微信或邮件发一张笼子照片，有图纸一起发。' },
        { t: '我们算，您确认', b: '材质、厚度、宽度、长度、接头我们来算，逐项跟您确认。' },
        { t: '备货', b: '按确认的规格备带，成卷，或按约定接成闭环。' },
        { t: '包装发货', b: '打包发运；到货后多处量宽度、厚度，和报价单对一遍。' },
      ],
      figs: [
        { img: 'client-truck-rolls', alt: '平板车上码放整齐的带卷', cap: '装车待发的带卷' },
        { img: 'client-container-rolls', alt: '装满缠膜带卷的集装箱', cap: '装柜的带卷' },
      ],
    },
    calc: { eyebrow: '用量计算', h2: '一栋鸡舍，要多少平方清粪带？', body: '闭环带上段承粪、回程空返，各走一个列长。输入带宽、列长、层数、列数，先算出平方米和延长米的估算，再发给我们核对报价。' },
    faq: { eyebrow: '常见问题', h2: '采购常问', all: '全部问题' },
    quote: { eyebrow: '联系我们', h2: '发张照片，*或者留个电话。*', lead: '微信或邮件发一张笼子照片，或在下面留个电话。尺寸我们来算，再跟您确认。需要其他设备配件或整套系统，也欢迎咨询。' },
  },
};
