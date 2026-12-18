/** Product cards used on Home, Products hub and Manure belts hub. */
export interface Card {
  key: string;
  path: string;
  img: string;
  swatch?: 'pp' | 'pvc' | 'rubber';
  product: string; // quote form value
  en: { title: string; body: string; alt: string; mat?: string };
  zh: { title: string; body: string; alt: string; mat?: string };
}

export const CARDS: Record<string, Card> = {
  'manure-belts': {
    key: 'manure-belts', path: 'products/manure-belts/', img: 'client-pp-in-cages', product: 'pp',
    en: { title: 'Manure belts', body: 'In-cage PP belts, PVC and rubber closed-loop belts, lateral and inclined belts for the full manure line.', alt: 'White PP manure belts installed under a multi-tier poultry cage system', mat: 'PP · PVC · Rubber' },
    zh: { title: '清粪带', body: '笼内 PP 带，PVC、橡胶闭环带，尾端横向、斜向带，一条清粪线全套。', alt: '安装在多层鸡笼下的白色 PP 清粪带', mat: 'PP · PVC · 橡胶' },
  },
  'egg-belts': {
    key: 'egg-belts', path: 'products/egg-belts/', img: 'client-egg-belt-woven', product: 'egg',
    en: { title: 'Egg belt', body: 'Polypropylene egg belts matched to your cage’s egg channel.', alt: 'Roll of woven egg collection belt held in a hand', mat: 'Belt series' },
    zh: { title: '集蛋带', body: '聚丙烯集蛋带，宽度按笼子的蛋槽配。', alt: '手持一卷编织集蛋带', mat: '带子系列' },
  },
  welder: {
    key: 'welder', path: 'products/ultrasonic-welder/', img: 'client-welder-unit', product: 'welder',
    en: { title: 'Ultrasonic welder', body: 'Joins any manure belt and egg belt. We make our own.', alt: 'SCS ultrasonic spot welder: control box with handheld welding gun', mat: 'Secondary product · Our own make' },
    zh: { title: '超声波焊机', body: '焊各种清粪带、集蛋带接头，我们自己做。', alt: '星华兴超声波点焊机：主机和手持焊枪', mat: '次主打 · 自制' },
  },
  accessories: {
    key: 'accessories', path: 'products/accessories/', img: 'ai-belt-roller-4x5', product: 'accessories',
    en: { title: 'Parts & complete systems', body: 'Rollers, tensioners, scrapers, tracking devices, other equipment parts — or a complete cage system. Ask us.', alt: 'Illustration: white belt wrapping a chrome drive roller', mat: 'On request' },
    zh: { title: '配件与整套设备', body: '辊子、张紧丝杠、刮粪条、跑偏器等设备配件，或整套笼养系统，欢迎咨询。', alt: '示意图：白色带子绕过镀铬驱动辊', mat: '欢迎咨询' },
  },
  pp: {
    key: 'pp', path: 'products/manure-belts/pp/', img: 'client-pp-roll-shaft', swatch: 'pp', product: 'pp',
    en: { title: 'PP manure belt', body: 'Our main product. Fits any poultry cage system. Light and resistant to manure. Supplied in rolls.', alt: 'Roll of white PP manure belt on a steel shaft in the workshop', mat: 'Main product' },
    zh: { title: 'PP 清粪带', body: '主打产品，适配各种禽类笼养系统。轻，耐鸡粪环境。成卷供货。', alt: '车间里钢轴上的一卷白色 PP 清粪带', mat: '主打产品' },
  },
  pvc: {
    key: 'pvc', path: 'products/manure-belts/pvc/', img: 'client-pvc-roll', swatch: 'pvc', product: 'pvc',
    en: { title: 'PVC manure belt', body: 'A green PVC belt that can be delivered joined into a closed loop. Suited to RF welding.', alt: 'Green PVC manure belt roll', mat: 'PVC' },
    zh: { title: 'PVC 清粪带', body: 'PVC 闭环带，适合高频焊。用在哪一段，按您的系统问。', alt: '绿色 PVC 清粪带', mat: 'PVC' },
  },
  rubber: {
    key: 'rubber', path: 'products/manure-belts/rubber/', img: 'client-rubber-coil', swatch: 'rubber', product: 'rubber',
    en: { title: 'Rubber cross conveyor belt', body: 'A closed-loop black rubber belt for the cross conveyor at the end of the rows.', alt: 'Coiled black rubber manure belt', mat: 'Rubber' },
    zh: { title: '橡胶横向输送带', body: '黑色橡胶闭环带，用在笼组尾端的横向输送段。', alt: '盘起的黑色橡胶清粪带', mat: '橡胶' },
  },
  lateral: {
    key: 'lateral', path: 'products/manure-belts/lateral/', img: 'ai-lateral-belt-16x9', product: 'lateral',
    en: { title: 'PVC cross conveyor belt', body: 'The cross belt that collects manure from all tiers at the row end.', alt: 'Illustration: a lateral belt running across the end of a cage row', mat: 'Row end · Cross belt' },
    zh: { title: 'PVC 横向输送带', body: '在笼组尾端接住各层粪的横向带。', alt: '示意图：横向带横穿笼列尾端', mat: '笼组尾端' },
  },
  inclined: {
    key: 'inclined', path: 'products/manure-belts/inclined/', img: 'stock-incline-conveyor', product: 'inclined',
    en: { title: 'Inclined belt', body: 'Lifts manure out of the house to a truck or the farm’s manure line.', alt: 'Inclined belt conveyor carrying granular material (general industry photo)', mat: 'Out of the house' },
    zh: { title: '斜向清粪带', body: '把粪送出鸡舍，交给运粪车或场区清粪线。', alt: '斜向输送带输送颗粒物料（通用工业照片）', mat: '出舍段' },
  },
};
