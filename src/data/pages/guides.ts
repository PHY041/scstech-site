import type { PageDef } from '../../lib/types';

/**
 * Buying guides (articles). To add one: write a PageDef below with template 'guide', then add it to GUIDES.
 * Rules: English and Chinese both; only facts already on the product / quality / FAQ pages or with a named public source;
 * no prices, service life in years, cold ratings, lead times; no other supplier's name. Bump `updated` when the text changes.
 * Links inside Chinese text start with /zh/. `heroImg` is a key in media.json; `ogKey` borrows another page's share image.
 */

const MARA = 'China MARA, Technical Guidance for Vertical Layer Production (2023)';
const CAAA = 'T/CAAA 152—2025, installation requirements for stacked layer cage equipment (cited from the draft; effective 30 January 2026)';
const NJ = 'Nanjing local standard DB3201/T 1024—2020, stacked-cage management code';
const MARA_ZH = '农业农村部《蛋鸡立体养殖技术指导意见》（2023）';
const CAAA_ZH = 'T/CAAA 152—2025《层叠式蛋鸡笼养设备安装技术要求》（引用征求意见稿；2026-01-30 实施）';
const NJ_ZH = '南京市地方标准 DB3201/T 1024—2020《产蛋鸡层叠式笼养管理技术规程》';

export const guidesHub: PageDef = {
  key: 'guides', path: 'guides/', template: 'guides', heroImg: 'client-pp-in-cages', ogKey: 'pp', productField: 'pp',
  en: {
    title: 'Manure Belt Buying Guides for Poultry Houses | SCS',
    description: 'Short guides to choosing, quoting, checking and welding manure belts for layer, broiler and breeder cages, with the source named for every industry figure.',
    nav: 'Buying guides', eyebrow: 'Buying guides',
    h1: 'Buying guides',
    lead: 'How to choose a belt, compare quotes, check a delivery and make a joint that holds.',
    heroAlt: 'White PP manure belts installed under a multi-tier poultry cage system',
    sections: [],
  },
  zh: {
    title: '清粪带选型指南：怎么选、怎么比价、怎么验、怎么焊｜星华兴（SCS）',
    description: '清粪带怎么选、报价怎么比、到货怎么验、接头怎么焊。蛋鸡、肉鸡、种鸡笼都适用，行业数字都写明出处。',
    nav: '选型指南', eyebrow: '选型指南',
    h1: '选型指南',
    lead: '带子怎么选、报价怎么比、到货怎么验、接头怎么焊。',
    heroAlt: '安装在多层鸡笼下的白色 PP 清粪带',
    sections: [],
  },
};

const choose: PageDef = {
  key: 'guide-choose', path: 'guides/how-to-choose-a-manure-belt/', template: 'guide', parents: ['guides'], heroImg: 'client-pp-row-ends', ogKey: 'pp', productField: 'pp',
  guide: { published: '2026-12-20', updated: '2026-12-20', related: ['pp', 'rubber', 'welder'] },
  en: {
    title: 'How to Choose a Poultry Manure Belt: 5 Checks | SCS',
    description: 'Choose a poultry manure belt in this order: position, material, thickness, width and joint. What to check at each step, and what belongs on the quotation.',
    nav: 'How to choose a manure belt', eyebrow: 'Buying guide',
    h1: 'How to choose a poultry manure belt',
    lead: 'Start with where the belt runs, then settle material, thickness, width and joint in that order. Width always comes from the cage, never from the old belt.',
    heroAlt: 'White PP manure belt at the ends of the cage rows',
    cta: 'Send a photo of your cage and we work out the belt',
    sections: [
      { type: 'table', eyebrow: 'At a glance', h2: 'The five checks', head: ['Check', 'What decides it', 'Common answer'], rows: [
        ['1. Position', 'In the cage, at the row end, or out of the house', 'One belt per tier, one lateral, one inclined'],
        ['2. Material', 'The position', 'PP in the cage; endless rubber or PVC outside it'],
        ['3. Thickness', 'Row length, manure moisture, installation accuracy', '1.0 or 1.2 mm for PP in stacked layer cages'],
        ['4. Width and length', 'Cage drawing, or the clear width of the cage floor', 'No universal width'],
        ['5. Joint', 'The material', 'Ultrasonic or hot-plate for PP; RF for PVC'],
      ] },
      { type: 'text', eyebrow: '01 / Position', h2: 'Start with where it runs', paras: ['A stacked house uses three kinds of manure belt. <strong>Longitudinal belts</strong> run under every tier for the full length of the row. The <strong>lateral belt</strong> crosses the row end and collects from all the tiers. The <strong>inclined belt</strong> carries the manure out of the house.', 'China’s 2023 MARA guidance calls for this arrangement in 4–12 tier layer houses, with a belt on every tier, so that manure never reaches the floor.', 'The lateral and inclined belts take manure from the whole house, so size them for every tier together.'], img: { img: 'client-site-install', alt: 'Looking up through a stacked cage with a white manure belt on every tier', caption: 'A belt on every tier of a stacked cage.' } },
      { type: 'text', eyebrow: '02 / Material', h2: 'Match the material to the position', paras: ['Inside the cage, polypropylene (PP) is the usual choice: it is light, at about 0.90–0.91 g/cm³, and resists the non-oxidising acids and alkalis in manure. Outside the cage, endless rubber belts are common and PVC is also used. <a href="/guides/pp-pvc-or-rubber-manure-belt/">PP, PVC and rubber compared</a>.', '“PP” names the main polymer only; fillers and additives vary. MARA 2023 recommends virgin polypropylene with anti-static, anti-ageing and anti-deviation properties. Ask for the material to be stated on the quotation.'] },
      { type: 'text', eyebrow: '03 / Thickness', h2: 'Set the thickness by the load', paras: ['For PP in stacked layer cages, 1.0 mm and 1.2 mm are the most common. International catalogues list 0.8, 1.0, 1.2 and 1.5 mm.', 'Row length, how wet the manure is and how accurately the cage was installed all affect the choice. Have the figure written on the quotation so that you can check it on arrival.'] },
      { type: 'text', eyebrow: '04 / Width', h2: 'Take the width from the cage', paras: ['There is no universal belt width. It follows the cage.', 'Measuring the old belt is not reliable: belts stretch in use and narrow as they stretch, and the edges wear. Use the original order, the contract or the cage drawing. If none of them survives, measure the clear width of the cage floor, or send us a photo and we work it out with you.'] },
      { type: 'text', eyebrow: '05 / Joint', h2: 'Agree the joint before ordering', paras: ['PP belts are joined by ultrasonic or hot-plate welding; RF welding generally does not work on PP. PVC belts suit RF welding.', 'In-cage PP belts are usually threaded through the cage and welded into a loop on site. PVC and rubber belts can be delivered as closed loops. Decide which you need before the order is made. <a href="/guides/how-to-weld-a-pp-manure-belt/">How to weld a PP manure belt</a>.'] },
      { type: 'list', eyebrow: 'Before you sign', h2: 'What belongs on the quotation', items: ['Material, stated in words, not just “PP”', 'Thickness in millimetres', 'Width and length, taken from your cage', 'Quantity', 'Joint method, and whether the joint is made at the factory or on site'] },
      { type: 'text', eyebrow: 'Sources', h2: 'References', bullets: [MARA, 'SCS product pages: <a href="/products/manure-belts/pp/">PP manure belt</a>, <a href="/products/manure-belts/lateral/">cross conveyor belt</a>, <a href="/products/manure-belts/inclined/">inclined belt</a>'] },
    ],
    faq: [
      { q: 'Is there a standard width for a poultry manure belt?', a: 'No. The width follows the cage. Take it from the cage drawing or the measured clear width of the cage floor.' },
      { q: 'Which thickness is usual for a PP manure belt?', a: 'In stacked layer cages, 1.0 mm and 1.2 mm are the most common. Confirm the figure on your quotation.' },
      { q: 'How long does a manure belt last?', a: 'There is no reliable single figure. Material, tension, roller condition, manure build-up on the rollers and whether the edge rubs the frame all decide it.' },
      { q: 'What if I have no cage drawing?', a: 'Send a photo of the cage. We work out the sizes and confirm them with you before production.' },
    ],
  },
  zh: {
    title: '清粪带怎么选：5 项逐个定｜星华兴（SCS）',
    description: '清粪带按这个顺序选：位置、材质、厚度、宽度、接头。每一项看什么，报价单上要写清哪几样。',
    nav: '清粪带怎么选', eyebrow: '选型指南',
    h1: '清粪带怎么选',
    lead: '先看带子装在哪一段，再依次定材质、厚度、宽度和接头。宽度跟着笼子走，不要照旧带子量。',
    heroAlt: '笼列端头的白色 PP 清粪带',
    cta: '发张笼子照片，带子我们来配',
    sections: [
      { type: 'table', eyebrow: '先看这张表', h2: '五项怎么定', head: ['要定的', '看什么', '常见做法'], rows: [
        ['1. 位置', '笼内、笼组尾端，还是出舍', '每层一条纵向带，加横向带、斜向带'],
        ['2. 材质', '装在哪一段', '笼内用 PP，笼外用环形橡胶带或 PVC 带'],
        ['3. 厚度', '列长、粪的干湿、安装精度', '层叠蛋鸡笼的 PP 带常见 1.0 或 1.2 毫米'],
        ['4. 宽度和长度', '笼厂图纸，或笼底净宽', '没有统一宽度'],
        ['5. 接头', '材质', 'PP 用超声波焊或热熔焊，PVC 用高频焊'],
      ] },
      { type: 'text', eyebrow: '01 / 位置', h2: '先看装在哪一段', paras: ['层叠笼鸡舍有三种清粪带。<strong>纵向带</strong>在每层笼底下，跟列一样长；<strong>横向带</strong>横在笼组尾端，接住各层的粪；<strong>斜向带</strong>把粪送出鸡舍。', '农业农村部 2023 年指导意见要求 4–12 层立体养殖这样配，每层都有带，做到“粪不落地”。', '横向带和斜向带接的是整栋的粪，要把所有层加在一起算。'], img: { img: 'client-site-install', alt: '从下往上看层叠笼，每层都有白色清粪带', caption: '层叠笼每层一条带。' } },
      { type: 'text', eyebrow: '02 / 材质', h2: '材质对位置', paras: ['笼内一般用聚丙烯（PP）：密度约 0.90–0.91 克每立方厘米，轻，也耐鸡粪里的非氧化性酸碱。笼外常用环形橡胶带，也有用 PVC 的。<a href="/zh/guides/pp-pvc-or-rubber-manure-belt/">PP、PVC、橡胶三种对照</a>。', '“PP”只说明主料，填料和助剂各不相同。农业农村部 2023 年指导意见推荐全新聚丙烯，具备防静电、抗老化、防跑偏功能。请把用料写进报价单。'] },
      { type: 'text', eyebrow: '03 / 厚度', h2: '厚度看负荷', paras: ['层叠蛋鸡笼的 PP 带常见 1.0 和 1.2 毫米，国际目录分 0.8、1.0、1.2、1.5 毫米。', '列越长、粪越湿、笼架装得越不准，对带子要求越高。厚度写在报价单上，到货才有得对。'] },
      { type: 'text', eyebrow: '04 / 宽度', h2: '宽度从笼子来', paras: ['清粪带没有统一宽度，跟着笼子走。', '照旧带子量不可靠：带子用久会拉长、变窄，带边也会磨损。按原订单、合同或笼厂图纸来。都找不到，就量笼底净宽，或者发张照片，我们跟您一起定。'] },
      { type: 'text', eyebrow: '05 / 接头', h2: '接头下单前说好', paras: ['PP 带用超声波焊或热熔焊，一般不能用高频焊；PVC 带适合高频焊。', '笼内的 PP 带一般穿进笼架后在现场焊成环；PVC 带和橡胶带可以接成闭环交付。要哪一种，下单前先定。<a href="/zh/guides/how-to-weld-a-pp-manure-belt/">PP 清粪带怎么焊</a>。'] },
      { type: 'list', eyebrow: '签单前', h2: '报价单上要写清的', items: ['用料，写清楚是什么料，不只写“PP”', '厚度，写毫米数', '宽度和长度，按您的笼子定', '数量', '接头方式，厂里接还是现场焊'] },
      { type: 'text', eyebrow: '出处', h2: '参考资料', bullets: [MARA_ZH, '星华兴产品页：<a href="/zh/products/manure-belts/pp/">PP 清粪带</a>、<a href="/zh/products/manure-belts/lateral/">横向输送带</a>、<a href="/zh/products/manure-belts/inclined/">斜向清粪带</a>'] },
    ],
    faq: [
      { q: '清粪带有标准宽度吗？', a: '没有，跟着笼子走。看笼厂图纸，或者量笼底净宽。' },
      { q: 'PP 清粪带一般多厚？', a: '层叠蛋鸡笼常见 1.0 和 1.2 毫米，以报价单写的为准。' },
      { q: '清粪带能用几年？', a: '没有可靠的统一年数。用料、张紧、辊子状态、辊上粘粪、带边蹭不蹭笼架都有影响。' },
      { q: '没有笼厂图纸怎么办？', a: '发张笼子照片就行，尺寸我们来算，生产前跟您确认。' },
    ],
  },
};

const material: PageDef = {
  key: 'guide-material', path: 'guides/pp-pvc-or-rubber-manure-belt/', template: 'guide', parents: ['guides'], heroImg: 'client-rubber-coil', ogKey: 'rubber', productField: 'unsure',
  guide: { published: '2026-12-20', updated: '2026-12-20', related: ['pp', 'pvc', 'rubber'] },
  en: {
    title: 'PP, PVC or Rubber Manure Belt: Which Goes Where | SCS',
    description: 'PP, PVC and rubber manure belts compared by position, joint method and cold behaviour. PP runs in the cage; rubber and PVC work outside it.',
    nav: 'PP, PVC or rubber', eyebrow: 'Buying guide',
    h1: 'PP, PVC or rubber manure belt: which goes where?',
    lead: 'PP is the usual belt inside the cage. Endless rubber is common on the lateral and inclined sections, and PVC is also used there. The three divide the work by position.',
    heroAlt: 'Coiled black rubber manure belt',
    cta: 'Tell us the section and we match the material',
    sections: [
      { type: 'table', eyebrow: 'At a glance', h2: 'The three materials side by side', head: ['', 'PP', 'PVC', 'Rubber'], rows: [
        ['Usual position', 'In the cage, under every tier', 'Outside the cage, e.g. the lateral section', 'Lateral and inclined sections'],
        ['Supplied as', 'Rolls, welded into a loop on site', 'Can be delivered as a closed loop', 'Closed loop'],
        ['Joint', 'Ultrasonic or hot-plate', 'RF (high-frequency)', 'Agreed per order'],
        ['In the cold', 'Becomes more brittle; depends on formulation', 'Stiffens; depends on the grade', 'Check the cold rating in writing'],
        ['Raw-material density', 'About 0.90–0.91 g/cm³', 'Rigid PVC about 1.38–1.55 g/cm³', 'Depends on the compound'],
      ], note: 'The weight of a finished belt depends on its construction, for example a fabric core.' },
      { type: 'text', eyebrow: '01 / In the cage', h2: 'PP under every tier', paras: ['PP is light and resists the non-oxidising acids and alkalis in manure. China’s 2023 MARA guidance says manure conveyor belts should preferably be virgin polypropylene with anti-static, anti-ageing and anti-deviation properties.', 'It has limits. PP becomes more brittle at low temperatures and slowly stretches under constant tension, more so in summer heat. Formulation, correct tension and a square installation matter more than the material name.', 'See <a href="/products/manure-belts/pp/">PP manure belt</a>.'], img: { img: 'client-pp-in-cages', alt: 'PP manure belts installed in a multi-tier cage system', caption: 'PP belts in a multi-tier cage.' } },
      { type: 'text', eyebrow: '02 / At the row end', h2: 'Rubber or PVC on the lateral section', paras: ['One lateral belt collects the manure from every tier. Endless rubber is common here, and PVC is also used. Choose by winter temperature and by whether part of the belt runs outdoors.', 'Any part exposed outside the house needs UV protection. Ask for it in writing.', 'See <a href="/products/manure-belts/rubber/">rubber cross conveyor belt</a> and <a href="/products/manure-belts/lateral/">PVC cross conveyor belt</a>.'], img: { img: 'client-pvc-roll', alt: 'Green PVC manure belt roll', caption: 'Green PVC belt.' }, flip: true },
      { type: 'text', eyebrow: '03 / Out of the house', h2: 'The inclined section', paras: ['Endless rubber is common on the inclined belt too. Here the angle, the width, the belt surface and whether it needs sidewalls matter as much as the material. They are set by your site.', 'See <a href="/products/manure-belts/inclined/">inclined belt</a>.'] },
      { type: 'callout', tone: 'note', title: 'If your winters are cold', body: 'Tell us the lowest temperature in the house, and outdoors if part of the belt is exposed. Cold behaviour depends on the specific belt, so ask for it in writing.' },
      { type: 'text', eyebrow: 'Sources', h2: 'References', bullets: [MARA, 'SCS product pages for PP, PVC, rubber, lateral and inclined belts'] },
    ],
    faq: [
      { q: 'Can a rubber belt replace a PP belt in the cage?', a: 'They are not interchangeable. Position, thickness, joint method and cold behaviour all differ, so specify each section separately.' },
      { q: 'Can PP and PE belts be welded together?', a: 'Not reliably. Weld like with like: PP to PP.' },
      { q: 'Does “PP” on a quotation mean good quality?', a: 'Not by itself. It names the main polymer; fillers and additives vary. Ask for the material to be stated in full.' },
    ],
  },
  zh: {
    title: 'PP、PVC、橡胶清粪带怎么选，各用在哪一段｜星华兴（SCS）',
    description: 'PP、PVC、橡胶清粪带按位置、接头、低温表现逐项对照。笼内用 PP，笼外横向、斜向用橡胶或 PVC。',
    nav: 'PP、PVC、橡胶怎么选', eyebrow: '选型指南',
    h1: 'PP、PVC、橡胶清粪带，各用在哪一段',
    lead: '笼内一般用 PP；尾端横向段和出舍斜向段常用环形橡胶带，也有用 PVC 的。三种带子按位置分工。',
    heroAlt: '盘起的黑色橡胶清粪带',
    cta: '告诉我们用在哪一段，材质我们来配',
    sections: [
      { type: 'table', eyebrow: '先看这张表', h2: '三种材质对照', head: ['', 'PP', 'PVC', '橡胶'], rows: [
        ['常用位置', '笼内，每层一条', '笼外，如尾端横向段', '横向段、斜向段'],
        ['供货形式', '成卷，现场焊成环', '可接成闭环交付', '闭环'],
        ['接头', '超声波焊或热熔焊', '高频焊', '按订单约定'],
        ['低温', '变脆，看配方', '变硬，看具体型号', '看书面耐寒说明'],
        ['原料密度', '约 0.90–0.91 g/cm³', '硬质 PVC 约 1.38–1.55 g/cm³', '看胶料'],
      ], note: '成品带重量还要看结构，比如带不带织物芯。' },
      { type: 'text', eyebrow: '01 / 笼内', h2: '每层笼底用 PP', paras: ['PP 轻，耐鸡粪里的非氧化性酸碱。农业农村部 2023 年指导意见写明，清粪传送带宜采用全新聚丙烯，具备防静电、抗老化、防跑偏功能。', 'PP 也有短处：低温下会变脆，长期绷着会慢慢拉长，夏天更明显。配方、张紧、装得正不正，比材质名字更关键。', '看 <a href="/zh/products/manure-belts/pp/">PP 清粪带</a>。'], img: { img: 'client-pp-in-cages', alt: '装在多层笼组里的 PP 清粪带', caption: '多层笼里的 PP 带。' } },
      { type: 'text', eyebrow: '02 / 笼组尾端', h2: '横向段用橡胶或 PVC', paras: ['各层的粪都落到尾端同一条横向带上。这一段常用环形橡胶带，也有用 PVC 的，按冬天气温和有没有露天段来选。', '露在舍外的部分要有抗紫外处理，请书面写明。', '看<a href="/zh/products/manure-belts/rubber/">橡胶横向输送带</a>和 <a href="/zh/products/manure-belts/lateral/">PVC 横向输送带</a>。'], img: { img: 'client-pvc-roll', alt: '绿色 PVC 清粪带', caption: '绿色 PVC 清粪带。' }, flip: true },
      { type: 'text', eyebrow: '03 / 出舍', h2: '斜向段', paras: ['斜向带也常用环形橡胶带。这一段除了材质，还要看角度、宽度、带面和要不要挡边，都按现场定。', '看<a href="/zh/products/manure-belts/inclined/">斜向清粪带</a>。'] },
      { type: 'callout', tone: 'note', title: '冬天冷的地方', body: '把鸡舍里的最低气温告诉我们；有露天段的，舍外最低气温也说一下。耐寒要看具体型号，请书面写明。' },
      { type: 'text', eyebrow: '出处', h2: '参考资料', bullets: [MARA_ZH, '星华兴 PP、PVC、橡胶、横向、斜向清粪带产品页'] },
    ],
    faq: [
      { q: '笼内能用橡胶带代替 PP 带吗？', a: '不能互相代替。位置、厚度、接头、低温表现都不同，每一段分开定。' },
      { q: 'PP 带和 PE 带能焊在一起吗？', a: '不能可靠地焊在一起。同种材料相焊，PP 焊 PP。' },
      { q: '报价单写着 PP 就一定好吗？', a: '不一定。PP 只说明主料，填料和助剂各不相同，请把用料写全。' },
    ],
  },
};

const tiers: PageDef = {
  key: 'guide-tiers', path: 'guides/manure-belts-by-tier-count/', template: 'guide', parents: ['guides'], heroImg: 'client-site-install', ogKey: 'layer-cages', productField: 'pp',
  guide: { published: '2026-12-20', updated: '2026-12-20', related: ['pp', 'lateral', 'inclined'] },
  en: {
    title: 'Manure Belts for 4, 8 and 12-Tier Layer Houses | SCS',
    description: 'How many manure belts a 4, 8 or 12-tier layer house needs, how to estimate the quantity, and what more tiers mean for the lateral and inclined belts.',
    nav: 'Belts by tier count', eyebrow: 'Buying guide',
    h1: 'Manure belts for 4, 8 and 12-tier layer houses',
    lead: 'Each tier needs its own belt in every row. A 12-tier house has three times the in-cage belts of a 4-tier house with the same rows, and all of that manure lands on one lateral belt.',
    heroAlt: 'Looking up through a stacked cage with a white manure belt on every tier',
    cta: 'Send a photo of your house and we size all three sections',
    sections: [
      { type: 'table', eyebrow: 'Example', h2: 'What changes with the tier count', intro: 'A made-up house with 5 rows of 100 m, belt width 1.2 m and 4 m of roller and take-up allowance per belt. Your own figures come from the cage drawing.', head: ['', '4 tiers', '8 tiers', '12 tiers'], rows: [
        ['In-cage belts per row', '4', '8', '12'],
        ['In-cage belts in the house', '20', '40', '60'],
        ['Belt length in total', '4,080 m', '8,160 m', '12,240 m'],
        ['Belt area in total', '4,896 m²', '9,792 m²', '14,688 m²'],
        ['Lateral belt at the row end', '1', '1', '1'],
      ] },
      { type: 'text', eyebrow: '01 / Quantity', h2: 'How to estimate the quantity', paras: ['<strong>Area ≈ belt width × (row length × 2 + allowance) × tiers × rows.</strong>', 'The row length counts twice because the belt is a closed loop: the upper run carries manure and the lower run returns. The allowance covers the wrap around both end rollers and the take-up travel. In the example, one belt is 100 × 2 + 4 = 204 m long.', 'Use this for budgeting. Cut lengths come from the cage drawing and the roller positions.'] },
      { type: 'text', eyebrow: '02 / Stocking', h2: 'More tiers, more birds per square metre', paras: ['China’s 2023 MARA guidance gives about 30–60 birds per square metre of house for 4–8 tiers, and about 75–90 for 10–12 tiers.', 'The in-cage belts share that load between them. The lateral belt, the inclined belt and the drives do not, so size them for the whole house.'] },
      { type: 'table', eyebrow: '03 / Row end', h2: 'Three things to check at the row end', head: ['Check', 'Practice'], rows: [
        ['Where the manure lands', 'On the near 1/3–1/2 of the lateral belt (T/CAAA 152—2025 draft)'],
        ['Floor pit', 'Where the lateral belt runs in a pit, waterproof the pit (Nanjing DB3201/T 1024—2020)'],
        ['Inclined belt', 'Wide enough for everything the lateral belt delivers; the angle follows from the height and the run available'],
      ] },
      { type: 'text', eyebrow: '04 / Joints', h2: 'Plan for the joints', paras: ['In-cage belts are usually threaded through the cage and welded into a loop on site, so every belt needs at least one joint. The example house has at least 20 joints at 4 tiers and 60 at 12.', 'Let new belt acclimatise in the house for 12 hours first. The T/CAAA 152—2025 draft calls for welding at 10 °C or above, and no welding below 0 °C. <a href="/guides/how-to-weld-a-pp-manure-belt/">How to weld a PP manure belt</a>.'] },
      { type: 'text', eyebrow: 'Sources', h2: 'References', bullets: [MARA, CAAA, NJ] },
    ],
    faq: [
      { q: 'Does an 8-tier house need 8 lateral belts?', a: 'No. Each tier has its own longitudinal belt, and all of them drop onto one lateral belt at the row end.' },
      { q: 'How much load must an in-cage belt carry?', a: 'The Nanjing local standard DB3201/T 1024—2020 specifies not less than 4.8 kg/m². It is a local standard, not a national figure.' },
      { q: 'Is a manure belt compulsory above a certain number of tiers?', a: 'We know of no mandate by tier count. MARA’s 2023 guidance, which is advisory, calls for belt manure removal in 4–12 tier houses.' },
    ],
  },
  zh: {
    title: '4 层、8 层、12 层蛋鸡笼要配几条清粪带｜星华兴（SCS）',
    description: '4 层、8 层、12 层层叠蛋鸡笼各要几条清粪带，用量怎么估，层数多了横向带、斜向带要注意什么。',
    nav: '按层数配带', eyebrow: '选型指南',
    h1: '4\u00a0层、8\u00a0层、12\u00a0层蛋鸡笼，清粪带怎么配',
    lead: '每列每层一条带。列数一样，12 层的笼内带是 4 层的三倍，这些粪最后都落到尾端同一条横向带上。',
    heroAlt: '从下往上看层叠笼，每层都有白色清粪带',
    cta: '发张鸡舍照片，三段一起配',
    sections: [
      { type: 'table', eyebrow: '举例', h2: '层数变了，什么跟着变', intro: '假设一栋鸡舍 5 列，每列 100 米，带宽 1.2 米，每条带绕辊和张紧余量 4 米。您的数以笼厂图纸为准。', head: ['', '4 层', '8 层', '12 层'], rows: [
        ['每列笼内带', '4 条', '8 条', '12 条'],
        ['全舍笼内带', '20 条', '40 条', '60 条'],
        ['总长度', '4,080 米', '8,160 米', '12,240 米'],
        ['总面积', '4,896 ㎡', '9,792 ㎡', '14,688 ㎡'],
        ['尾端横向带', '1 条', '1 条', '1 条'],
      ] },
      { type: 'text', eyebrow: '01 / 用量', h2: '用量怎么估', paras: ['<strong>用量（㎡）≈ 带宽 ×（列长 × 2 ＋ 余量）× 层数 × 列数。</strong>', '列长乘 2，是因为带子是闭环：上段承粪，下段回程。余量是绕过两端辊子和张紧要用的长度。上面的例子里，一条带长 100 × 2 ＋ 4 ＝ 204 米。', '这个数做预算用。下料长度按笼厂图纸和辊子位置定。'] },
      { type: 'text', eyebrow: '02 / 密度', h2: '层数越多，每平方米的鸡越多', paras: ['农业农村部 2023 年指导意见写的是，4–8 层每平方米约 30–60 只，10–12 层约 75–90 只。', '笼内带每层分担一份，横向带、斜向带和动力接的是整栋的粪，要按整栋算。'] },
      { type: 'table', eyebrow: '03 / 尾端', h2: '尾端核对三处', head: ['核对处', '做法'], rows: [
        ['落粪点', '落在横向带近端 1/3–1/2 处（T/CAAA 152—2025 征求意见稿）'],
        ['地槽', '横向带设在地槽里的，地槽要防水（南京市 DB3201/T 1024—2020）'],
        ['斜向带', '宽度接得住横向带送来的粪，角度由高度差和水平长度算出'],
      ] },
      { type: 'text', eyebrow: '04 / 接头', h2: '接头要提前排', paras: ['笼内带一般穿进笼架后在现场焊成环，每条至少一个接头。上面的例子，4 层至少 20 个，12 层至少 60 个。', '新带先在鸡舍里放 12 小时。T/CAAA 152—2025 征求意见稿写的是焊接环境温度宜不低于 10 ℃，低于 0 ℃ 不应焊接。<a href="/zh/guides/how-to-weld-a-pp-manure-belt/">PP 清粪带怎么焊</a>。'] },
      { type: 'text', eyebrow: '出处', h2: '参考资料', bullets: [MARA_ZH, CAAA_ZH, NJ_ZH] },
    ],
    faq: [
      { q: '8 层笼要配 8 条横向带吗？', a: '不用。每层一条的是纵向带，各层的粪都落到尾端同一条横向带上。' },
      { q: '笼内带要承重多少？', a: '南京市地方标准 DB3201/T 1024—2020 写的是不低于 4.8 kg/m²，是地方标准，不是全国统一数值。' },
      { q: '几层以上必须用清粪带？', a: '没有查到按层数划线的强制规定。农业农村部 2023 年指导意见是技术指导，要求 4–12 层立体养殖采用传送带清粪。' },
    ],
  },
};

const quotes: PageDef = {
  key: 'guide-quotes', path: 'guides/how-to-compare-manure-belt-quotes/', template: 'guide', parents: ['guides'], heroImg: 'client-truck-rolls', ogKey: 'contact', productField: 'pp',
  guide: { published: '2026-12-20', updated: '2026-12-20', related: ['pp', 'welder', 'accessories'] },
  en: {
    title: 'How to Compare Manure Belt Quotes | SCS',
    description: 'Per metre, per square metre or per roll: how to convert manure belt quotes to one unit, and the five lines that must match before the price means anything.',
    nav: 'Comparing quotes', eyebrow: 'Buying guide',
    h1: 'How to compare manure belt quotes',
    lead: 'Convert every quote to a price per square metre, then check that thickness, material, width, joint and freight are the same. Only then compare the price.',
    heroAlt: 'Flatbed truck loaded with palletised rolls of belt',
    cta: 'Send a photo of your cage for a written quotation',
    sections: [
      { type: 'table', eyebrow: '01 / Units', h2: 'Convert to one unit', head: ['Quoted per', 'Price per m² is', 'Example'], rows: [
        ['Linear metre', 'Price ÷ belt width in metres', 'Width 1.2 m: divide by 1.2'],
        ['Roll', 'Price ÷ (roll length × width)', 'Roll of 100 m × 1.2 m: divide by 120'],
        ['Square metre', 'No change', 'Check whether the return run is counted'],
      ] },
      { type: 'text', eyebrow: '02 / Quantity', h2: 'Check that the quantity is the same', paras: ['A manure belt is a closed loop, so each belt is about twice the row length plus an allowance for the rollers and the take-up. A quote that counts only the upper run shows about half the belt you need.', 'The formula and a worked example are in <a href="/guides/manure-belts-by-tier-count/">belts by tier count</a>.'] },
      { type: 'table', eyebrow: '03 / Specification', h2: 'Five lines that must match', head: ['Line', 'What to look for'], rows: [
        ['Thickness', 'Stated in millimetres. 1.0 and 1.2 mm are common for PP in stacked layer cages'],
        ['Material', 'Stated in words. “PP” alone says nothing about fillers; MARA 2023 recommends virgin polypropylene'],
        ['Width and length', 'Taken from your cage drawing or cage floor, not from the old belt'],
        ['Joint', 'Method, and whether it is made at the factory or on site'],
        ['Freight', 'What the price includes, and where delivery ends'],
      ] },
      { type: 'text', eyebrow: '04 / Life', h2: 'Be careful with service life in years', paras: ['Published figures vary widely and rarely state the test conditions. Life depends on the material, the tension, the rollers, the cleaning and whether the belt edge rubs the frame.', 'Compare what can be measured: thickness, width, material and joint. Ask for the warranty term, and for what it counts as a product defect, in writing.'] },
      { type: 'text', eyebrow: '05 / Our quotes', h2: 'How we quote', paras: ['We do not publish prices, because they depend on material, thickness, width, quantity, joint and delivery terms. Send a photo of your cage. We work out the sizes, confirm them with you, and put material, thickness, width, length, quantity and joint method in writing before production.'] },
      { type: 'text', eyebrow: 'Sources', h2: 'References', bullets: [MARA, 'SCS <a href="/faq/">FAQ</a> and <a href="/quality/">quality page</a>'] },
    ],
    faq: [
      { q: 'Why is one quote much lower than another?', a: 'Check the thickness, the material and the quantity first. A thinner belt, an unstated material or a quantity that leaves out the return run all lower the figure.' },
      { q: 'How do I convert a price per metre to a price per square metre?', a: 'Divide by the belt width in metres. For a belt 1.2 m wide, divide by 1.2.' },
    ],
  },
  zh: {
    title: '清粪带报价怎么比：按米、按平方、按卷｜星华兴（SCS）',
    description: '清粪带有按米报的、按平方报的、按卷报的。先换成同一单位，再对齐厚度、用料、尺寸、接头、运费五项。',
    nav: '报价怎么比', eyebrow: '选型指南',
    h1: '清粪带报价怎么比',
    lead: '先都换成每平方米价，再看厚度、用料、尺寸、接头、运费是不是一样，最后才比价钱。',
    heroAlt: '平板车上码放整齐的带卷',
    cta: '发张笼子照片，给您一份书面报价',
    sections: [
      { type: 'table', eyebrow: '01 / 单位', h2: '换成同一单位', head: ['报价方式', '每平方米价', '举例'], rows: [
        ['按延长米', '单价 ÷ 带宽（米）', '带宽 1.2 米，除以 1.2'],
        ['按卷', '每卷价 ÷（卷长 × 带宽）', '一卷 100 米 × 1.2 米，除以 120'],
        ['按平方米', '不用换', '看回程那一段算没算进去'],
      ] },
      { type: 'text', eyebrow: '02 / 数量', h2: '数量对不对得上', paras: ['清粪带是闭环，一条带约等于列长的 2 倍，再加绕辊和张紧的余量。只算上段的报价，数量大约只有实际要用的一半。', '公式和例子看<a href="/zh/guides/manure-belts-by-tier-count/">按层数配带</a>。'] },
      { type: 'table', eyebrow: '03 / 规格', h2: '五项要一样', head: ['项目', '看什么'], rows: [
        ['厚度', '写毫米数。层叠蛋鸡笼的 PP 带常见 1.0 和 1.2 毫米'],
        ['用料', '写清楚是什么料。只写“PP”看不出填料多少；农业农村部 2023 年指导意见推荐全新聚丙烯'],
        ['宽度和长度', '按笼厂图纸或笼底来，不照旧带子量'],
        ['接头', '用什么方法，厂里接还是现场焊'],
        ['运费', '价格里包不包，送到哪里为止'],
      ] },
      { type: 'text', eyebrow: '04 / 寿命', h2: '“能用几年”要多问一句', paras: ['公开的说法差别很大，大多不写测试条件。寿命看用料、张紧、辊子、清理，还有带边蹭不蹭笼架。', '比能量出来的：厚度、宽度、用料、接头。质保多久、哪些算质量问题，请对方书面写明。'] },
      { type: 'text', eyebrow: '05 / 我们的报价', h2: '我们怎么报价', paras: ['网站上不挂价格，因为价格要看材质、厚度、宽度、用量、接头和交货条件。发张笼子照片就行，尺寸我们来算，跟您确认后，把材质、厚度、宽度、长度、数量和接头方式写进报价单，再生产。'] },
      { type: 'text', eyebrow: '出处', h2: '参考资料', bullets: [MARA_ZH, '星华兴<a href="/zh/faq/">常见问题</a>和<a href="/zh/quality/">质量页</a>'] },
    ],
    faq: [
      { q: '为什么有的报价低很多？', a: '先看厚度、用料和数量。带子薄一点、用料没写明、回程没算进去，价格都会显得低。' },
      { q: '每米价怎么换成每平方米价？', a: '除以带宽（米）。带宽 1.2 米，就除以 1.2。' },
    ],
  },
};

const arrival: PageDef = {
  key: 'guide-arrival', path: 'guides/how-to-check-a-manure-belt-on-arrival/', template: 'guide', parents: ['guides'], heroImg: 'ai-calipers-16x9', ogKey: 'quality', productField: 'pp',
  guide: { published: '2026-12-20', updated: '2026-12-20', related: ['pp', 'welder', 'accessories'] },
  en: {
    title: 'How to Check a Manure Belt on Arrival | SCS',
    description: 'Check a new manure belt before it goes into the cage: paperwork, thickness, width, length, edges and joint plan. What to measure, where, and what to do next.',
    nav: 'Checking a delivery', eyebrow: 'Buying guide',
    h1: 'How to check a manure belt on arrival',
    lead: 'Measure thickness and width at several points and compare them with the quotation before the belt goes into the cage. A caliper, a tape and the quotation are all you need.',
    heroAlt: 'Illustration: gloved hands measuring belt thickness with a vernier caliper',
    cta: 'Found a problem? Send us the photos',
    sections: [
      { type: 'steps', eyebrow: 'In order', h2: 'Six checks before installing', items: [
        { t: 'Paperwork', b: 'Compare the delivery with the quotation: material, thickness, width, length, quantity, joint method.' },
        { t: 'Thickness', b: 'Caliper at several points across the width, on a flat, slack part of the belt. Write the readings down.' },
        { t: 'Width', b: 'Tape across the full width, at several points, with the belt lying flat.' },
        { t: 'Length', b: 'Enough for the loop: about twice the row length plus roller wrap and take-up.' },
        { t: 'Edges and surface', b: 'Look along both edges for nicks, splits and waves, and over the surface for deep creases.' },
        { t: 'Joint plan', b: 'Confirm that the welding method suits the material before the belt is cut.' },
      ] },
      { type: 'text', eyebrow: '01 / Why now', h2: 'Check before you cut or weld', paras: ['Once a belt has been cut, threaded and welded into a loop, it is hard to compare it with the quotation and harder to send it back.', 'That is also why the figures need to be on the quotation to begin with. A belt cannot be checked against “standard width” or “as agreed”. See <a href="/guides/how-to-compare-manure-belt-quotes/">what a quotation should state</a>.'] },
      { type: 'text', eyebrow: '02 / Width', h2: 'Compare with the cage, not with the old belt', paras: ['Belts stretch in use and narrow as they stretch, so a new belt that matches the cage will often look wider than the old one. The reference is the quotation, and behind it the cage drawing or the clear width of the cage floor.'] },
      { type: 'list', eyebrow: '03 / Then', h2: 'From the delivery to the first run', items: ['Leave the new belt in the house for 12 hours before installing.', 'Weld at 10 °C or above, and never below 0 °C (T/CAAA 152—2025 draft).', 'Tension both sides evenly, only until the belt stops slipping.', 'Run the belt empty before birds go in.', 'Lock out power before adjusting tension, cleaning rollers or making a joint.'] },
      { type: 'callout', tone: 'note', title: 'If something does not match', body: 'Stop before cutting. Photograph the reading on the caliper or tape, the roll and the paperwork, and send them to the supplier with the order details.' },
      { type: 'text', eyebrow: 'Sources', h2: 'References', bullets: [CAAA, 'SCS <a href="/quality/">quality page</a>: how an order is built and checked'] },
    ],
    faq: [
      { q: 'Do these checks tell me how long the belt will last?', a: 'No. They tell you whether you received what you ordered. Life depends on material, tension, rollers and cleaning.' },
      { q: 'Should I ask for a sample first?', a: 'Ask when you enquire. Check that the sample is the same material and thickness as the bulk order.' },
      { q: 'What should I send if a belt has a problem?', a: 'Purchase date, cage model, tiers, row length, belt material and thickness, and photos or a short video taken with the system stopped.' },
    ],
  },
  zh: {
    title: '清粪带到货怎么验：装之前查 6 项｜星华兴（SCS）',
    description: '新清粪带装进笼子之前要查什么：单据、厚度、宽度、长度、带边、接头。量哪里，对不上怎么办。',
    nav: '到货怎么验', eyebrow: '选型指南',
    h1: '清粪带到货怎么验',
    lead: '装之前，厚度和宽度多量几处，跟报价单对一遍。一把卡尺、一把卷尺、一张报价单就够了。',
    heroAlt: '示意图：戴手套的手用游标卡尺量带子厚度',
    cta: '发现不对？把照片发给我们',
    sections: [
      { type: 'steps', eyebrow: '按顺序', h2: '装之前查 6 项', items: [
        { t: '单据', b: '和报价单对：材质、厚度、宽度、长度、数量、接头方式。' },
        { t: '厚度', b: '带子放平放松，用卡尺沿带宽多点量，把数记下来。' },
        { t: '宽度', b: '带子铺平，用卷尺量全宽，多量几处。' },
        { t: '长度', b: '够不够接成环：约列长的 2 倍，加绕辊和张紧余量。' },
        { t: '带边和带面', b: '顺着两边看有没有缺口、裂口、波浪边，带面有没有很深的折痕。' },
        { t: '接头', b: '裁带之前，确认焊法和材质对得上。' },
      ] },
      { type: 'text', eyebrow: '01 / 时间', h2: '裁带、焊接之前就查', paras: ['带子一旦裁了、穿进笼架、焊成环，再跟报价单对就难了，退换更难。', '所以报价单上先要有数。只写“标准宽度”“按约定”，到货没法对。看<a href="/zh/guides/how-to-compare-manure-belt-quotes/">报价单要写清什么</a>。'] },
      { type: 'text', eyebrow: '02 / 宽度', h2: '跟笼子对，不跟旧带子对', paras: ['带子用久会拉长、变窄，所以尺寸正确的新带，看上去常常比旧带宽。要对的是报价单，报价单的数又来自笼厂图纸或笼底净宽。'] },
      { type: 'list', eyebrow: '03 / 接下来', h2: '从到货到试车', items: ['新带先在鸡舍里放 12 小时再装。', '焊接环境温度宜不低于 10 ℃，低于 0 ℃ 不焊（T/CAAA 152—2025 征求意见稿）。', '两边均匀张紧，紧到不打滑即可。', '上鸡前空转试车。', '调张紧、清辊子、做接头前先断电上锁。'] },
      { type: 'callout', tone: 'note', title: '对不上怎么办', body: '先别裁。把卡尺或卷尺上的读数、带卷和单据拍下来，连同订单信息发给供货方。' },
      { type: 'text', eyebrow: '出处', h2: '参考资料', bullets: [CAAA_ZH, '星华兴<a href="/zh/quality/">质量页</a>：一张订单怎么做、怎么核'] },
    ],
    faq: [
      { q: '验完就知道能用几年吗？', a: '不能。验货只能看收到的和订的是不是一样。寿命看用料、张紧、辊子和清理。' },
      { q: '要不要先看样品？', a: '询价时提出来。样品要和大货同料、同厚度。' },
      { q: '带子有问题要发什么？', a: '购买时间、笼型、层数、列长、带子材质和厚度，再加照片或短视频，停机后拍。' },
    ],
  },
};

const welding: PageDef = {
  key: 'guide-welding', path: 'guides/how-to-weld-a-pp-manure-belt/', template: 'guide', parents: ['guides'], heroImg: 'ai-weld-seam-16x9', ogKey: 'welder', productField: 'welder',
  guide: { published: '2026-12-20', updated: '2026-12-20', related: ['welder', 'pp', 'egg-belts'] },
  en: {
    title: 'How to Weld a PP Manure Belt: Method and Joint Check | SCS',
    description: 'PP manure belts are joined by ultrasonic or hot-plate welding, not RF. Which method suits which belt, the right temperature, and how to check the joint.',
    nav: 'Welding a PP belt', eyebrow: 'Buying guide',
    h1: 'How to weld a PP manure belt',
    lead: 'Use ultrasonic or hot-plate welding. RF welding generally does not work on PP. Weld at 10 °C or above, keep the joint square, and let it cool before tensioning.',
    heroAlt: 'Illustration: an ultrasonic horn sealing an overlapped white belt seam',
    cta: 'Ask about our ultrasonic welder',
    sections: [
      { type: 'table', eyebrow: '01 / Method', h2: 'Match the method to the belt', head: ['Method', 'Suits', 'Does not suit'], rows: [
        ['Ultrasonic', 'PP manure belts', 'Welding PP to a different plastic'],
        ['Hot-plate', 'PP manure belts', 'Welding PP to a different plastic'],
        ['RF / high-frequency', 'PVC and other polar plastics', 'PP, generally'],
        ['Hot-air', 'Patching small holes and edges', 'Main joints'],
        ['Sewing', 'Egg belts, ends overlapping at least 10 cm (T/CAAA 152—2025 draft)', '—'],
      ] },
      { type: 'text', eyebrow: '02 / Principle', h2: 'Why ultrasonic works on PP', paras: ['PP is non-polar, so a high-frequency field does not heat it the way it heats PVC. An ultrasonic horn vibrates instead, commonly at 20 kHz or 40 kHz. Friction where the two layers meet melts the plastic, and it fuses as it cools.', 'Weld like with like. PP and PE cannot be reliably welded together.'], img: { img: 'client-welder-bench', alt: 'Ultrasonic welder units being assembled on a workbench', caption: 'Our welder units in assembly.', ratio: '4/3' } },
      { type: 'steps', eyebrow: '03 / On site', h2: 'Making the joint', items: [
        { t: 'Lock out', b: 'Cut and lock the power to the manure system.' },
        { t: 'Acclimatise', b: 'Leave new belt in the house for 12 hours, and check the temperature: 10 °C or above, never below 0 °C.' },
        { t: 'Thread and square up', b: 'Thread the belt through the cage, then cut and align the ends square to the belt.' },
        { t: 'Test weld', b: 'Weld an offcut of the same belt and confirm the settings before the real joint.' },
        { t: 'Weld', b: 'Follow the welder manual. Keep hands clear of the horn.' },
        { t: 'Cool and check', b: 'Let the joint cool, inspect it, then tension the belt and run it empty.' },
      ] },
      { type: 'list', eyebrow: '04 / Check', h2: 'What a good joint looks like', items: ['Flat weld face', 'Even weld points', 'Sealed edges all round', 'No gaps or burrs', 'Square to the belt. A skewed joint makes the belt run to one side'], img: { img: 'client-welder-unit', alt: 'SCS ultrasonic spot welder: control box with handheld welding gun', caption: 'SCS ultrasonic welder with handheld gun.' } },
      { type: 'text', eyebrow: 'Sources', h2: 'References', bullets: [CAAA, 'SCS <a href="/products/ultrasonic-welder/">ultrasonic welder</a> page'] },
    ],
    faq: [
      { q: 'Should the belt be welded at the factory or on the farm?', a: 'In-cage belts are usually threaded through the cage and welded on site, so a welder that can be carried into the house is useful.' },
      { q: 'What is the difference between 20 kHz and 40 kHz?', a: 'It is the number of vibrations per second: 20,000 or 40,000. Test-weld your own belt to decide.' },
      { q: 'Can I weld a belt in winter?', a: 'Only if the house is warm enough. The T/CAAA 152—2025 draft calls for 10 °C or above and no welding below 0 °C.' },
      { q: 'Why does the belt run to one side after a new joint?', a: 'The joint may not be square. Also check for manure on the rollers, a misaligned roller, an uneven frame and uneven tension. Lock out power before checking.' },
    ],
  },
  zh: {
    title: 'PP 清粪带怎么焊：焊法、温度、验接头｜星华兴（SCS）',
    description: 'PP 清粪带用超声波焊或热熔焊，一般不能用高频焊。什么带配什么焊法，多少度能焊，接头怎么验。',
    nav: 'PP 清粪带怎么焊', eyebrow: '选型指南',
    h1: 'PP 清粪带怎么焊',
    lead: '用超声波焊或热熔焊，高频焊一般焊不上 PP。环境温度 10 ℃ 以上再焊，接头要正，冷却后再张紧。',
    heroAlt: '示意图：超声波焊头压在搭接的白色带子接缝上',
    cta: '咨询我们的超声波焊机',
    sections: [
      { type: 'table', eyebrow: '01 / 焊法', h2: '什么带配什么焊法', head: ['焊法', '适合', '不适合'], rows: [
        ['超声波焊', 'PP 清粪带', 'PP 和别的塑料互焊'],
        ['热熔（热板）焊', 'PP 清粪带', 'PP 和别的塑料互焊'],
        ['高频焊', 'PVC 等极性塑料', '一般不适合 PP'],
        ['热风焊', '补小洞、补边', '整条大接头'],
        ['缝合', '集蛋带，两端重合不小于 10 厘米（T/CAAA 152—2025 征求意见稿）', '—'],
      ] },
      { type: 'text', eyebrow: '02 / 原理', h2: '为什么超声波能焊 PP', paras: ['PP 是非极性材料，高频电场不能像加热 PVC 那样把它加热。超声波靠焊头振动，常见 20 kHz 或 40 kHz，两层带子的接触面摩擦生热熔化，停下来冷却就成了焊缝。', '同种材料相焊。PP 和 PE 不能可靠地焊在一起。'], img: { img: 'client-welder-bench', alt: '工作台上正在组装的超声波焊机', caption: '组装中的焊机。', ratio: '4/3' } },
      { type: 'steps', eyebrow: '03 / 现场', h2: '接头怎么做', items: [
        { t: '断电上锁', b: '先把清粪系统断电、上锁。' },
        { t: '放一放', b: '新带在鸡舍里放 12 小时；看温度，宜不低于 10 ℃，低于 0 ℃ 不焊。' },
        { t: '穿带、对正', b: '带子穿进笼架，两端裁齐、对正。' },
        { t: '试焊', b: '用同一种带子的边角料试焊，参数合适了再焊正式接头。' },
        { t: '焊接', b: '按焊机说明书操作，手不要放在焊头下面。' },
        { t: '冷却、检查', b: '焊缝冷却后检查，再张紧，空转试车。' },
      ] },
      { type: 'list', eyebrow: '04 / 验接头', h2: '好接头的样子', items: ['焊面平整', '焊点均匀', '四周封边', '无开缝、无毛刺', '接头要正。接头歪，带子跟着跑偏'], img: { img: 'client-welder-unit', alt: '星华兴超声波点焊机：主机和手持焊枪', caption: '星华兴超声波焊机，配手持焊枪。' } },
      { type: 'text', eyebrow: '出处', h2: '参考资料', bullets: [CAAA_ZH, '星华兴<a href="/zh/products/ultrasonic-welder/">超声波焊机</a>页'] },
    ],
    faq: [
      { q: '在厂里焊还是现场焊？', a: '笼内带一般穿进笼架后在现场焊成环，所以焊机能搬进鸡舍更方便。' },
      { q: '20 kHz 和 40 kHz 有什么区别？', a: '是每秒振动的次数，2 万次或 4 万次。用自己的带子试焊来定。' },
      { q: '冬天能焊吗？', a: '鸡舍里温度够才行。T/CAAA 152—2025 征求意见稿写的是宜不低于 10 ℃，低于 0 ℃ 不应焊接。' },
      { q: '换了接头后带子往一边跑，怎么回事？', a: '可能是接头没接正。还要查辊子粘粪、辊子装歪、机架不平、两边张紧不一。检查前先断电上锁。' },
    ],
  },
};

const standards: PageDef = {
  key: 'guide-standards', path: 'guides/stacked-layer-cage-belt-standards/', template: 'guide', parents: ['guides'], heroImg: 'client-pp-in-cages', ogKey: 'pp', productField: 'pp',
  guide: { published: '2026-12-22', updated: '2026-12-22', related: ['pp', 'egg-belts', 'welder'] },
  en: {
    title: 'Stacked Layer Cage Standard: Belt Rules, Side by Side (2026)',
    description: 'Side-by-side table of what China\'s 2023 MARA guidance, DB3201/T 1024-2020 and T/CAAA 152-2025 require for manure and egg belts in stacked layer cages.',
    nav: 'Belt standards', eyebrow: 'Reference',
    h1: 'Stacked layer cage belt requirements: what the standards actually say',
    lead: 'Three documents set written rules for manure and egg belts in stacked layer houses: the 2023 MARA guidance, the Nanjing code DB3201/T 1024-2020 and the group standard T/CAAA 152-2025. They are set side by side below, quoted clause by clause, with a source list at the end.',
    heroAlt: 'PP manure belts installed in a multi-tier cage system',
    cta: 'Send a photo of your cage and we check the belt against these clauses',
    sections: [
      { type: 'text', eyebrow: 'Start here', h2: 'The short answer', paras: ['Most of what you read about manure belts and egg belts in stacked layer houses is someone\'s practice, not a rule. This page sets the written rules side by side, quotes each one, and shows what the standard does not answer. Sources are listed at the bottom with a link for every one.', 'China\'s 2023 MARA technical guidance for vertical layer production is the only national reference that prescribes how a stacked house is built and cleaned. It asks for belt-type manure removal on every tier, virgin polypropylene for the belt, and belts with anti-static, anti-ageing and anti-tracking properties. Two lower-level documents add detail: the Nanjing city standard DB3201/T 1024-2020 gives belt materials and a daily cleaning routine, and the China Animal Husbandry Association group standard T/CAAA 152-2025 covers installation, including how belts are joined.'] },
      { type: 'table', eyebrow: 'At a glance', h2: 'The three documents', head: ['Document', 'Issued by', 'Status', 'What it covers for belts'], rows: [
        ['Technical Guidance for Vertical Layer Production', 'MARA / National Layer Industry Technical System', 'Advisory, issued July 2023', 'Housing, equipment, manure belts, egg belts'],
        ['DB3201/T 1024-2020, Production Layer Management Code for Stacked Cages', 'Nanjing Municipal Market Supervision', 'Local standard, 2020', 'Belt material, load, cleaning schedule'],
        ['T/CAAA 152-2025, Installation Requirements for Stacked Layer Cage Equipment', 'China Animal Husbandry Association', 'Group standard, published 11 Dec 2025, effective 30 Jan 2026', 'Installation of the equipment, including belt joints'],
      ], note: 'None of the three is a national mandatory standard. The first is advisory guidance, the second is a city-level standard that applies in Nanjing, and the third is a group standard written with the industry, led by a cage equipment manufacturer. They are written recommendations you can hold a supplier to, not policeable law.' },
      { type: 'text', eyebrow: '01 / Manure belts', h2: 'Manure belts: what each document requires', paras: ['<strong>2023 MARA guidance.</strong> Translations are ours; the original wording is in the source list.', 'Belt-type manure removal on every tier: “Every tier of the cage bottom shall be equipped with a conveyor belt to clean separately; the longitudinal conveyor carries manure to the end of the house; manure is scraped off the end of each tier\'s belt and falls onto the lateral conveyor at the bottom, then is carried outside by the lateral and inclined conveyors, ensuring manure never reaches the floor.”', 'Material: “The manure conveyor belt should use virgin polypropylene material, with anti-static, anti-ageing and anti-tracking functions.”', 'Frequency: “Appropriately raise the cleaning frequency; daily removal of manure is recommended.”', 'Cage and roof: hot-dip galvanised cage panels at least 3.5 mm thick, cage wire at least 3.0 mm, and a top net above every tier “so that birds do not touch the manure belt.”'] },
      { type: 'text', eyebrow: '02 / Nanjing code', h2: 'DB3201/T 1024-2020', paras: ['Section 5.2.8: the longitudinal manure belt is PVC or PP, and the belt\'s maximum working load is no less than 4.8 kg/m². The lateral belt sits in a floor trough, which has to be waterproofed.', 'Section 6.2.4: clean once a day, at a fixed time, preferably in the late afternoon.', 'Section 6.2.7.3: watch the belt for slipping and tracking drift on every cleaning run, and adjust as soon as it appears.'] },
      { type: 'text', eyebrow: '03 / T/CAAA 152-2025', h2: 'T/CAAA 152-2025', paras: ['The standard is being distributed through the China Animal Husbandry Association. The parts most relevant to belts, quoted from the draft published by the association before release, concern the joint. Treat every joint figure below as coming from the draft until you hold the published text:', 'The overlap at a manure belt joint is not less than 40 mm.', 'The welded face must be flat, the weld points even, and all four edges sealed with no gap or burr.', 'Ambient temperature at welding is recommended at or above 10 °C; welding below 0 °C is not allowed, even with heat applied on the bench, because polypropylene does not fuse properly in the cold.', 'Egg belt joints are sewn, with the ends overlapping at least 100 mm and all edges finished.'] },
      { type: 'text', eyebrow: '04 / Egg belts', h2: 'Egg belts', paras: ['MARA guidance: polypropylene of grade PP5 or above, high-toughness virgin material.', 'T/CAAA 152-2025 draft: sewn joints, ends overlapping at least 100 mm, all edges finished.', 'DB3201/T 1024-2020, section 5.2.9: the egg collection system\'s breakage rate should be below 5 per thousand.'] },
      { type: 'table', eyebrow: '05 / By section', h2: 'Which belt material goes where', head: ['Section', 'Common material', 'Standard basis'], rows: [
        ['Longitudinal, inside the cage', 'PP, virgin', 'MARA 2023 asks for virgin PP'],
        ['Lateral, at the row end', 'Endless rubber; PVC also used', 'None of the three documents prescribes it'],
        ['Inclined, out of the house', 'Endless rubber', 'None of the three documents prescribes it'],
      ], note: 'The standards do not go beyond requiring virgin PP for the manure belt inside the cage. If a supplier tells you rubber is required for the lateral belt, ask for the document. There isn\'t one in this set. Common practice on the lateral and inclined sections is endless rubber.' },
      { type: 'list', eyebrow: '06 / Gaps', h2: 'What none of the three documents answer', intro: 'These are the questions buyers ask us most often, and no document above settles them. We are stating the gaps, not filling them.', items: ['<strong>Belt life.</strong> No figure is given in any of the three. Claims you see elsewhere usually omit the test conditions.', '<strong>How tight the belt should be.</strong> No tension value. The practical rule is to tension only until the belt stops slipping on the drive roller, then check tracking.', '<strong>Joint strength.</strong> The draft sets geometry and temperature, not a minimum breaking or peel strength for the joint.', '<strong>Tracking tolerance.</strong> No drift figure, no alignment tolerance for the frame.', '<strong>Width and thickness.</strong> Width follows the cage; there is no universal value. Common thickness on stacked layer cages is 1.0 or 1.2 mm, which is industry practice, not a standard.', '<strong>Tier count.</strong> The MARA guidance describes 4 to 12 tier stacked housing as vertical production; it does not forbid other tier counts, and no document mandates a specific minimum.'] },
      { type: 'steps', eyebrow: '07 / At a supplier', h2: 'How to use this at a supplier\'s site', intro: 'Bring the source list. Three checks that follow directly from the documents:', items: [
        { t: 'Material on the quotation', b: 'Ask the belt supplier to state material on the quotation, and to confirm the longitudinal belt is virgin PP, not a filled compound. The MARA guidance is explicit about virgin PP.' },
        { t: 'Joint specification', b: 'Ask for the joint specification: overlap, weld method, ambient temperature on the day. If the site is below 10 °C during installation, that is the conversation to have before belts are threaded, not after.' },
        { t: 'Tracking', b: 'Ask how tracking is monitored and adjusted. The Nanjing code expects checks on every cleaning run; a supplier who cannot describe the tensioner at the idler end has not planned for it.' },
      ] },
      { type: 'text', eyebrow: 'Sources', h2: 'Sources', bullets: [
        'Ministry of Agriculture and Rural Affairs (MARA) / National Layer Industry Technical System, <em>Technical Guidance for Vertical Layer Production</em>, July 2023. Full text reprinted by China Feed Market: <a href="http://www.chinafeedm.com/h-nd-21485.html" rel="nofollow">chinafeedm.com</a>',
        'DB3201/T 1024-2020, <em>Production Layer Management Code for Stacked Cages</em>, Nanjing Municipal Market Supervision Administration, December 2020. PDF: <a href="http://amr.nanjing.gov.cn/ztzl/bzhzl/tzgg/202012/P020201201407969771574.pdf" rel="nofollow">amr.nanjing.gov.cn</a>',
        'T/CAAA 152-2025, <em>Installation Requirements for Stacked Layer Cage Equipment</em>, China Animal Husbandry Association. Publication notice, CAAA document No. 42 of 2025, 11 December 2025: <a href="https://www.caaa.cn/uploadfile/2025/1212/20251212092607590.pdf" rel="nofollow">caaa.cn (PDF)</a>; association news item: <a href="https://www.caaa.cn/html/xh/dsj/2025/1211/733.html" rel="nofollow">caaa.cn</a>',
        'Hubei Provincial Department of Agriculture and Rural Affairs, <em>Construction Code for Complete Stacked Layer Cage Equipment</em> (trial), 2025, section 6.5: equipment is to be run for at least 30 minutes at commissioning. PDF: <a href="https://nyt.hubei.gov.cn/bmdt/ztzl/wqzt/njgjbtzl/gjbtgs/202504/P020250427620336885063.pdf" rel="nofollow">nyt.hubei.gov.cn</a>',
      ] },
    ],
    faq: [
      { q: 'How much overlap is required at a manure belt joint?', a: 'The T/CAAA 152-2025 draft requires at least 40 mm of overlap, with a flat weld face, even weld points and all four edges sealed. Welding is recommended at 10 °C ambient or above and is not allowed below 0 °C.' },
      { q: 'What material should a manure belt in a stacked layer house be?', a: 'China\'s 2023 MARA technical guidance for vertical layer production calls for virgin polypropylene with anti-static, anti-ageing and anti-tracking properties. The Nanjing code DB3201/T 1024-2020 accepts PVC or PP for the longitudinal belt, with a working load of at least 4.8 kg/m².' },
      { q: 'How often should manure belts be run in a stacked layer house?', a: 'The 2023 MARA guidance recommends daily removal. DB3201/T 1024-2020 specifies one cleaning per day at a fixed time, preferably in the late afternoon.' },
      { q: 'How are egg belts joined?', a: 'The T/CAAA 152-2025 draft specifies sewn joints with at least 100 mm of end overlap and all edges finished. The MARA guidance asks for PP5 or higher grade high-toughness virgin polypropylene for egg belts.' },
      { q: 'What tier range does China\'s guidance allow for stacked layer housing?', a: 'The 2023 MARA guidance describes vertical (multi-tier) production as 4 to 12 tier stacked housing. It does not mandate a minimum tier count and no document in this set forbids other counts.' },
    ],
  },
  zh: {
    title: '层叠式蛋鸡笼清粪带、集蛋带标准对照（2026）｜星华兴（SCS）',
    description: '把农业农村部 2023 年指导意见、南京市 DB3201/T 1024—2020 和 T/CAAA 152—2025 对层叠笼清粪带、集蛋带的条文并排列出，逐条注明出处。',
    nav: '带子标准对照', eyebrow: '标准资料',
    h1: '层叠式蛋鸡笼清粪带、集蛋带：三份文件到底怎么写的',
    lead: '层叠笼的清粪带和集蛋带，有三份文件写了成文要求：农业农村部 2023 年指导意见、南京市地方标准 DB3201/T 1024—2020、中国畜牧业协会团体标准 T/CAAA 152—2025。下面把三份并排列出、逐条引用，文末给出每份文件的出处。',
    heroAlt: '装在多层笼组里的 PP 清粪带',
    cta: '发张笼子照片，按这些条文给您核一遍',
    sections: [
      { type: 'text', eyebrow: '先看这段', h2: '一句话结论', paras: ['网上关于层叠笼清粪带、集蛋带的说法，大多是某个人的做法，不是条文。这一页把成文规则并排列出、逐条引用，也写明哪些问题标准没有回答。出处列在文末，每一条都给了链接。', '农业农村部 2023 年《蛋鸡立体养殖技术指导意见》是目前唯一规定立体养殖鸡舍怎么建、怎么清粪的国家层面参考文件。它要求每层都用传送带清粪，清粪带用全新聚丙烯，并具备防静电、抗老化、防跑偏功能。另有两份层级更低的文件补充细节：南京市地方标准 DB3201/T 1024—2020 规定了带的材质和每日清粪，中国畜牧业协会团体标准 T/CAAA 152—2025 规定安装要求，包括接头怎么做。'] },
      { type: 'table', eyebrow: '先看这张表', h2: '三份文件', head: ['文件', '发布方', '性质', '涉及带子的内容'], rows: [
        ['《蛋鸡立体养殖技术指导意见》', '农业农村部 / 国家蛋鸡产业技术体系', '技术指导，2023 年 7 月发布', '鸡舍、设备、清粪带、集蛋带'],
        ['DB3201/T 1024—2020《产蛋鸡层叠式笼养管理技术规程》', '南京市市场监督管理局', '地方标准，2020 年', '带的材质、承载、清粪频次'],
        ['T/CAAA 152—2025《层叠式蛋鸡笼养设备安装技术要求》', '中国畜牧业协会', '团体标准，2025-12-11 发布，2026-01-30 实施', '设备安装，含带的接头'],
      ], note: '三份都不是国家强制性标准：农业农村部那份是技术指导，南京那份是只在南京适用的地方标准，协会那份是由笼具企业牵头、与行业共同编写的团体标准。它们是可以拿来要求供应商的书面依据，不是可执法的法规。' },
      { type: 'text', eyebrow: '01 / 清粪带', h2: '清粪带：各文件的要求', paras: ['<strong>农业农村部 2023 年指导意见。</strong>引文为原文摘录。', '每层都要清粪带：“每层笼底应配置传送带分别清粪，纵向传送带将粪便输送至舍的一端，每层传送带末端刮下的粪便落至底部的横向传送带，再由横向和斜向传送带送出舍外，确保粪不落地。”', '材质：“清粪传送带宜采用全新聚丙烯材质，具备防静电、抗老化、防跑偏功能。”', '频次：“适当提高清粪频次，建议每天清粪一次。”', '笼具与顶网：热镀锌笼片厚度不小于 3.5 毫米，笼网丝径不小于 3.0 毫米，每层上方加顶网，“避免鸡只接触清粪带”。'] },
      { type: 'text', eyebrow: '02 / 南京规程', h2: 'DB3201/T 1024—2020', paras: ['第 5.2.8 条：纵向清粪带为 PVC 或 PP，带的最大工作载荷不低于 4.8 kg/m²；横向带设于地槽内，地槽应做防水。', '第 6.2.4 条：每天清粪一次，固定时间，宜在午后。', '第 6.2.7.3 条：每次清粪观察带有无打滑、跑偏，发现即调整。'] },
      { type: 'text', eyebrow: '03 / 团体标准', h2: 'T/CAAA 152—2025', paras: ['该标准由中国畜牧业协会发行。与带子最相关的部分是接头，下面的内容引自协会在正式出版前发布的征求意见稿。在您拿到正式出版文本之前，接头相关的数字一律按征求意见稿对待：', '清粪带接头搭接长度不小于 40 毫米。', '焊面平整，焊点均匀，四周封边，无开缝、无毛刺。', '焊接环境温度宜不低于 10 ℃；低于 0 ℃ 不应焊接，台上加热也不行，聚丙烯在低温下不能充分熔合。', '集蛋带接头采用缝合，两端搭接不小于 100 毫米，四周收边。'] },
      { type: 'text', eyebrow: '04 / 集蛋带', h2: '集蛋带', paras: ['农业农村部指导意见：聚丙烯牌号 PP5 及以上，高韧性全新料。', 'T/CAAA 152—2025 征求意见稿：缝合接头，两端搭接不小于 100 毫米，四周收边。', 'DB3201/T 1024—2020 第 5.2.9 条：集蛋系统破蛋率宜低于千分之五。'] },
      { type: 'table', eyebrow: '05 / 分段', h2: '什么材质用在哪一段', head: ['位置', '常见材质', '标准依据'], rows: [
        ['笼内纵向', 'PP，全新料', '农业农村部 2023 年指导意见要求全新 PP'],
        ['尾端横向', '环形橡胶带，也有用 PVC', '三份文件都没有规定'],
        ['出舍斜向', '环形橡胶带', '三份文件都没有规定'],
      ], note: '三份文件都只写到笼内清粪带要用全新 PP，没有管横向和斜向段。供应商如果说横向带必须用橡胶，请让对方拿出文件——这组文件里没有。横向段和斜向段行业里常用环形橡胶带，那是通行做法，不是条文。' },
      { type: 'list', eyebrow: '06 / 空白', h2: '三份文件都没有回答的问题', intro: '这些是买家问得最多的，但没有一份文件给出答案。这里是列出空白，不是替它们补答案。', items: ['<strong>带子寿命。</strong>三份都没有给数字。别处的说法通常不写测试条件。', '<strong>带子张多紧。</strong>没有张紧力数值。实际做法是紧到主动辊上不打滑即可，再查跑偏。', '<strong>接头强度。</strong>征求意见稿规定了搭接尺寸和温度，没有规定接头的最低拉断或剥离强度。', '<strong>跑偏公差。</strong>没有偏移量，也没有机架的对准公差。', '<strong>宽度和厚度。</strong>宽度跟着笼子走，没有统一值。层叠笼常见厚度 1.0 或 1.2 毫米，属行业做法，不是标准。', '<strong>层数。</strong>农业农村部指导意见把 4—12 层层叠笼养称为立体养殖，没有禁止其它层数，也没有一份文件规定最低层数。'] },
      { type: 'steps', eyebrow: '07 / 现场用法', h2: '在供应商现场怎么用这页', intro: '把出处带上。下面三项都是直接从文件推出来的核对动作：', items: [
        { t: '报价单上的用料', b: '请供应商把用料写在报价单上，并确认纵向带是全新 PP，不是加了填料的配料。农业农村部指导意见对全新 PP 写得明确。' },
        { t: '接头规格', b: '问清搭接长度、焊接方法、当天环境温度。安装时现场低于 10 ℃，这件事要在穿带之前谈，不能等装完再谈。' },
        { t: '跑偏', b: '问怎么监测和调整跑偏。南京规程要求每次清粪都查；说不清尾端张紧辊怎么调的，就是没为这件事做计划。' },
      ] },
      { type: 'text', eyebrow: '出处', h2: '参考资料', bullets: [
        '农业农村部 / 国家蛋鸡产业技术体系《蛋鸡立体养殖技术指导意见》，2023 年 7 月。全文转载自中国饲料市场网：<a href="http://www.chinafeedm.com/h-nd-21485.html" rel="nofollow">chinafeedm.com</a>',
        '南京市市场监督管理局 DB3201/T 1024—2020《产蛋鸡层叠式笼养管理技术规程》，2020 年 12 月。PDF：<a href="http://amr.nanjing.gov.cn/ztzl/bzhzl/tzgg/202012/P020201201407969771574.pdf" rel="nofollow">amr.nanjing.gov.cn</a>',
        '中国畜牧业协会 T/CAAA 152—2025《层叠式蛋鸡笼养设备安装技术要求》。发布公告（中国畜牧业协会 2025 年第 42 号文，2025-12-11）：<a href="https://www.caaa.cn/uploadfile/2025/1212/20251212092607590.pdf" rel="nofollow">caaa.cn（PDF）</a>；协会新闻：<a href="https://www.caaa.cn/html/xh/dsj/2025/1211/733.html" rel="nofollow">caaa.cn</a>',
        '湖北省农业农村厅《层叠式蛋鸡笼养成套设备建设规范（试行）》，2025 年，第 6.5 条：设备调试运行不少于 30 分钟。PDF：<a href="https://nyt.hubei.gov.cn/bmdt/ztzl/wqzt/njgjbtzl/gjbtgs/202504/P020250427620336885063.pdf" rel="nofollow">nyt.hubei.gov.cn</a>',
      ] },
    ],
    faq: [
      { q: '清粪带接头要多长？', a: 'T/CAAA 152—2025 征求意见稿要求搭接不小于 40 毫米，焊面平整、焊点均匀、四周封边。焊接环境温度宜不低于 10 ℃，低于 0 ℃ 不应焊接。' },
      { q: '层叠笼的清粪带用什么材质？', a: '农业农村部 2023 年指导意见要求全新聚丙烯，具备防静电、抗老化、防跑偏功能。南京市 DB3201/T 1024—2020 允许纵向带用 PVC 或 PP，工作载荷不低于 4.8 kg/m²。' },
      { q: '层叠笼的清粪带一天清几次？', a: '农业农村部指导意见建议每天清粪一次。DB3201/T 1024—2020 规定每天固定时间清一次，宜在午后。' },
      { q: '集蛋带怎么接头？', a: 'T/CAAA 152—2025 征求意见稿规定缝合，两端搭接不小于 100 毫米，四周收边。农业农村部指导意见要求集蛋带用 PP5 及以上高韧性全新聚丙烯。' },
      { q: '中国的指导意见允许多少层？', a: '农业农村部 2023 年指导意见把 4—12 层层叠笼养称为立体养殖，没有规定最低层数，这组文件里也没有一份禁止其它层数。' },
    ],
  },
};

const buyingRecommend: PageDef = {
  "key": "guide-buying-recommend",
  "path": "guides/poultry-manure-belt-buying-guide/",
  "template": "guide",
  "parents": [
    "guides"
  ],
  "heroImg": "client-pp-in-cages",
  "ogKey": "pp",
  "productField": "pp",
  "guide": {
    "published": "2026-12-24",
    "updated": "2026-12-24",
    "related": [
      "pp",
      "welder",
      "egg-belts"
    ]
  },
  "en": {
    "title": "Which Poultry Manure Belts to Buy: PP Belts, Joints & Sizing",
    "description": "How to specify a poultry manure belt: why PP suits in-cage belts, why the joint must be ultrasonic or hot-plate, and the checks that prevent failures.",
    "nav": "Which manure belts to buy",
    "eyebrow": "Buying guide",
    "h1": "Which poultry manure belts would you recommend?",
    "lead": "<strong>Quick answer:</strong> If you ask which poultry manure belts we would recommend, the short answer is: white polypropylene (PP) for the belt under each tier, the joint chosen before the supplier, and the belt sized to your own cage rather than to a catalogue. PP is the material most stacked layer houses specify, because China's 2023 technical guidance for vertical layer production calls for belt-type manure removal with a belt under every tier [Source: China MARA, Technical Guidance for Vertical Layer Production, 2023, as cited by SCS <a href=\"https://www.scsbelt.com/products/manure-belts/pp/\" rel=\"nofollow\">https://www.scsbelt.com/products/manure-belts/pp/</a>]. The catch most buyers miss is the joint: PP cannot be reliably joined by the high-frequency (RF) welding used on PVC, so a PP belt is only as good as the ultrasonic or hot-plate weld that closes it [Source: Radio-frequency welding <a href=\"https://en.wikipedia.org/wiki/Radio-frequency_welding\" rel=\"nofollow\">https://en.wikipedia.org/wiki/Radio-frequency_welding</a>].",
    "heroAlt": "White PP manure belts installed under a multi-tier poultry cage system",
    "cta": "Send a photo of your cage and we recommend the belt",
    "sections": [
      {
        "type": "text",
        "eyebrow": "01",
        "h2": "Which manure belt should you actually specify?",
        "paras": [
          "If you are choosing a manure belt today, the recommendation is not a brand name. It is a short set of checks that will tell you in an afternoon whether a belt will survive five flocks or fail in the first year. This page sets out those checks, in the order they affect cost and downtime.",
          "There are three belt positions in a stacked layer house, and they do not use the same specification:",
          "[Source for the three positions and their materials: SCS, \"One manure line, three belt sections\" <a href=\"https://www.scsbelt.com/\" rel=\"nofollow\">https://www.scsbelt.com/</a>]",
          "A single supplier for all three is worth more than it looks. The hand-offs between longitudinal, lateral and inclined belts are where manure spills and belts mistrack, and those hand-offs are planned as one system or not at all."
        ],
        "bullets": [
          "<strong>Longitudinal (in-cage):</strong> one belt per tier, running the full length of the row beneath the cage floor. The upper run carries manure, the lower run returns. This is where PP is the default.",
          "<strong>Lateral:</strong> at the end of the row, collects manure falling from every tier. Endless rubber is common here; PVC is also used.",
          "<strong>Inclined:</strong> carries manure out of the house. Its angle depends on the height difference and the horizontal run — there is no universal value."
        ]
      },
      {
        "type": "text",
        "eyebrow": "02",
        "h2": "The duty the belt runs under: drying, dwell and winter load",
        "paras": [
          "Before the material question, there is a question the belt has to survive: how much water it carries, and how long the manure sits on it. The figures below come from University of Georgia Extension's poultry tips on manure drying in layer houses; they are the numbers to tell a supplier, because they change the load far more than the datasheet does.",
          "<strong>Run interval: every 3 to 4 days.</strong> In manure-belt houses the belts are run every 3–4 days so fresh manure can dry in the house air before it is stored [Source: UGA Extension Poultry Tips, \"Manure Drying Methods in Layer Houses\", Dr Lilong Chai, 1 June 2022, <a href=\"https://site.extension.uga.edu/poultrytips/2022/06/manure-drying-methods-in-layer-houses/\" rel=\"nofollow\">https://site.extension.uga.edu/poultrytips/2022/06/manure-drying-methods-in-layer-houses/</a>]. Running the belt daily moves wet manure out before it has dried, so the belt carries a different duty.",
          "<strong>Summer: about 75% down to 20–30% moisture over 3–4 days.</strong> With the interval kept, summer drying takes fresh manure from roughly 75% moisture to 20–30% before it reaches storage [same source].",
          "<strong>Winter: still 60–65% after 3–4 days.</strong> When ventilation drops with the weather, manure \"could still be 60-65% after 3 to 4 days in the layer house\" [same source]. This is the condition to specify a belt for, not the summer one: heavier manure, more load on the drive and the joints.",
          "<strong>Duct heating over the belt reports 10–20% in cold weather</strong>, and the same source notes more work is needed on duct-hole number and size and on optimum air temperature and speed over fresh manure [same source]. A supplier who says a belt alone solves winter drying has gone past the published evidence.",
          "<strong>Added salt in the feed raises manure moisture.</strong> Farms that add salt to manage pecking raise the birds' water intake, which the same source states \"will increase manure moisture content\" [same source]. If your ration carries added salt, size for a wetter load.",
          "None of this is a belt specification on its own. It is the input to one: the run interval, the winter moisture you actually see, and whether the house has a drying tunnel or a duct determine the duty, and the width, thickness and joint are chosen against that duty."
        ]
      },
      {
        "type": "text",
        "eyebrow": "03",
        "h2": "Why polypropylene is the default for the in-cage belt",
        "paras": [
          "Three properties make PP the common choice under the cage:",
          "The limits are real and worth stating plainly: PP becomes more brittle at low temperatures, and it creeps — it slowly stretches under constant tension, more so in summer heat. If your house runs cold in winter, the minimum temperature belongs in the specification, not in a follow-up email."
        ],
        "bullets": [
          "<strong>It is light.</strong> PP density is between 0.895 and 0.93 g/cm³ — lighter than water, and the lowest-density commodity plastic [Source: Polypropylene <a href=\"https://en.wikipedia.org/wiki/Polypropylene\" rel=\"nofollow\">https://en.wikipedia.org/wiki/Polypropylene</a>]. Lighter belt means less unsupported span sag and less load on the drive.",
          "<strong>It resists manure chemistry.</strong> PP is resistant to the non-oxidising acids and alkalis present in poultry manure [Source: SCS, PP manure belt material notes <a href=\"https://www.scsbelt.com/products/manure-belts/pp/\" rel=\"nofollow\">https://www.scsbelt.com/products/manure-belts/pp/</a>].",
          "<strong>Guidance points to it.</strong> The 2023 MARA technical guidance for stacked layer housing states that manure conveyor belts should preferably use virgin polypropylene with anti-static, anti-ageing and anti-deviation properties [Source: China MARA 2023, as cited by SCS <a href=\"https://www.scsbelt.com/products/manure-belts/pp/\" rel=\"nofollow\">https://www.scsbelt.com/products/manure-belts/pp/</a>]."
        ]
      },
      {
        "type": "text",
        "eyebrow": "04",
        "h2": "The joint decides whether a PP belt lasts",
        "paras": [
          "This is the part buyers most often get wrong, and it is where most belt failures start.",
          "RF welding (also called dielectric or high-frequency welding) heats a plastic by making its molecular dipoles rotate in an alternating electric field. It works only on plastics that have a dipole. PVC, with its asymmetric atoms, has a strong dipole and is an excellent RF-welding material. Polypropylene does not: RF welding \"can only be conducted on dipole molecules\", and non-polar plastics like polyethylene cannot be joined this way at all [Source: Radio-frequency welding <a href=\"https://en.wikipedia.org/wiki/Radio-frequency_welding\" rel=\"nofollow\">https://en.wikipedia.org/wiki/Radio-frequency_welding</a>].",
          "So if a PP belt quote mentions RF or high-frequency joining as the method, that is a question worth asking before the belt is made. PP is joined by <strong>ultrasonic welding or hot-plate welding</strong>. An ultrasonic welder joins the belt ends with high-frequency mechanical vibration rather than an electric field, which is why it suits a non-polar material.",
          "Practical consequence: a supplier who sells you a PP belt but not a way to join it has handed you half a system. When you cut and join a belt on site, the weld is the weakest point in the whole loop. Ask what welder closes the loop, and whether the same supplier makes it."
        ]
      },
      {
        "type": "text",
        "eyebrow": "05",
        "h2": "The checks that separate a good belt from a cheap one",
        "paras": [
          "Run these before you place an order:"
        ],
        "bullets": [
          "<strong>Is the width sized to your cage, not picked from a list?</strong> There is no universal belt width — it follows the cage. A supplier who asks for a drawing or a photo of the cage floor is sizing properly; one who quotes from a stock list is guessing.",
          "<strong>Is thickness specified per order?</strong> Stacked layer cages commonly use 1.0 or 1.2 mm, and international catalogues list 0.8 / 1.0 / 1.2 / 1.5 mm [Source: SCS, PP belt specification table <a href=\"https://www.scsbelt.com/products/manure-belts/pp/\" rel=\"nofollow\">https://www.scsbelt.com/products/manure-belts/pp/</a>]. \"Standard thickness\" is not a specification.",
          "<strong>Is the joint method named?</strong> Ultrasonic or hot-plate for PP. RF is for PVC.",
          "<strong>Is length measured on the installed path, or copied from the old belt?</strong> A stretched old belt gives you a stretched length.",
          "<strong>Does the quote cover the lateral and inclined belts too, or only the in-cage belt?</strong> Half a manure line is a false saving.",
          "<strong>Is the belt supplied in rolls or as a joined loop?</strong> In-cage belts are commonly supplied in rolls and welded into a loop on site [Source: SCS <a href=\"https://www.scsbelt.com/products/manure-belts/pp/\" rel=\"nofollow\">https://www.scsbelt.com/products/manure-belts/pp/</a>]."
        ]
      },
      {
        "type": "text",
        "eyebrow": "06",
        "h2": "Installation conditions that cause avoidable failures",
        "paras": [
          "Even a correctly specified belt fails if it is installed badly. These rules cut most of the avoidable failures:",
          "These are the same conditions that recur in published belt-maintenance guidance. One belting manufacturer's field guide describes the two most common failure points in a manure system as weak joints and lateral drift, both of which trace back to weld method, alignment and tension [attributed view, not a measured study: <a href=\"https://www.annilte.net/news/manure-belt-welding-tracking-guide-optimizing-poultry-removal-systems-annilte/\" rel=\"nofollow\">https://www.annilte.net/news/manure-belt-welding-tracking-guide-optimizing-poultry-removal-systems-annilte/</a>]."
        ],
        "bullets": [
          "Let new belt acclimatise in the house for about 12 hours before installing. Cold belt installed cold is belt installed stretched.",
          "Weld joints inside the temperature window, not \"when the crew arrives\". For stacked layer cage equipment the T/CAAA 152—2025 draft calls for welding at 10 °C or above and no welding below 0 °C [Source: T/CAAA 152—2025 draft on installation of stacked layer cage equipment, as cited on SCS, PP manure belt <a href=\"https://www.scsbelt.com/products/manure-belts/pp/\" rel=\"nofollow\">https://www.scsbelt.com/products/manure-belts/pp/</a>]. If installation lands in a cold month, the joint — not the delivery — is what moves the date.",
          "Do the weld somewhere sheltered and warm, and check the ambient temperature at the belt, not at the door. The cut ends need a square 90-degree cut and correct alignment; a weld is only as good as the operator's alignment and the temperature it was made at.",
          "Tension evenly on both sides, and only until the belt stops slipping. Over-tensioning stretches the belt and stops it tracking.",
          "Run the belt empty for a full cycle before birds go in.",
          "Lock out power before adjusting tension, cleaning rollers or making a joint."
        ]
      },
      {
        "type": "text",
        "eyebrow": "07",
        "h2": "What a good manure belt specification actually looks like",
        "paras": [
          "The checks above are easier to apply when you can see the document they produce. A workable manure belt specification has six lines on it, and every line is agreed before production:",
          "A quote that leaves any of these lines blank has not been specified yet — it has been priced. That distinction is worth more than a few cents a metre.",
          "Arrival is where the written numbers pay off: measure thickness with a caliper at several points across the width, measure the width with a tape, and compare both against the quotation before the belt goes on the machine [Source: SCS, quality and inspection <a href=\"https://www.scsbelt.com/quality/\" rel=\"nofollow\">https://www.scsbelt.com/quality/</a>]. That check only works if the quotation carries the numbers to check against."
        ]
      },
      {
        "type": "table",
        "eyebrow": "07 / spec",
        "h2": "What a good manure belt specification actually looks like — the six lines",
        "head": [
          "Line",
          "What to write",
          "Why it matters"
        ],
        "rows": [
          [
            "Position",
            "Longitudinal, lateral or inclined — one line per belt",
            "The three positions do not take the same material or the same sizing method"
          ],
          [
            "Material",
            "White PP for the in-cage belt; rubber or PVC named for the rest",
            "PP is the default under the cage; the lateral belt is often endless rubber"
          ],
          [
            "Width",
            "Measured from your cage drawing or cage floor",
            "There is no universal width — a stock width is a guess"
          ],
          [
            "Thickness",
            "For example 1.0 mm or 1.2 mm, agreed per order",
            "Common on stacked layer cages, but it should be a decision, not a default"
          ],
          [
            "Length",
            "Measured on the installed path, not from the old belt",
            "An old belt has already stretched, so copying it copies the error"
          ],
          [
            "Joint",
            "Ultrasonic or hot-plate weld, and who does it",
            "The weld is the weakest point in the loop, so naming the method matters"
          ],
          [
            "Check on arrival",
            "The width and thickness the roll will be measured against",
            "A belt that arrives at 1.0 mm against a 1.2 mm quotation is a different part, not a small variance"
          ]
        ]
      },
      {
        "type": "text",
        "eyebrow": "08",
        "h2": "The two failure modes to design out",
        "paras": [
          "Manure belt failures cluster into two groups, and both are visible in the specification above.",
          "<strong>Joint failure.</strong> When a belt snaps, it usually snaps at the weld. The causes are an unsuitable weld method for the material, imprecise heat or pressure at the weld, or a joint that is bulkier than the belt and catches on the scraper. For PP, the method is ultrasonic or hot-plate, not RF. Beyond the method, a weld is only as good as the operator's alignment and the temperature it was made at — a perfect 90-degree cut and a warm, sheltered place to work are not optional extras.",
          "<strong>Mistracking.</strong> A belt that drifts sideways rubs against the frame, frays at the edge and eventually fails. Mistracking traces back to uneven tension on the two sides, over-tensioning, an out-of-square frame, or a belt installed before it had acclimatised. None of these is solved by a better belt — they are solved by installing the belt correctly.",
          "Both failure modes are cheap to design out at specification time and expensive to fix after the birds are in. That is why the recommendation in this guide is less about which belt to buy and more about which questions to settle before you buy it."
        ]
      },
      {
        "type": "text",
        "eyebrow": "09",
        "h2": "How the material choice changes with the house",
        "paras": [
          "PP is the right default for a stacked layer house, but the choice is not automatic in every operation. Two cases are worth naming:",
          "In both cases the answer is the same: tell the supplier the condition, and have the belt sized to the cage. A belt chosen from a list for a standard house, installed in a house that is not standard, is a belt waiting to mistrack."
        ],
        "bullets": [
          "<strong>Cold houses.</strong> PP becomes more brittle at low temperatures, so if the house runs cold in winter, the minimum temperature belongs in the specification. A formulation chosen for that condition behaves differently from a generic PP belt.",
          "<strong>Mixed or non-standard houses.</strong> If you run broiler or breeder cages, or a cage brand that is not common in your region, sizing matters more than the catalogue, because the belt has to fit a cage the supplier may not have seen before."
        ]
      },
      {
        "type": "text",
        "eyebrow": "10",
        "h2": "If you also buy egg belts, the spec is not the same one",
        "paras": [
          "Houses that run egg belts tend to price them in the same order as the manure belt, and they are not the same product. Egg belts are polypropylene too, but China's 2023 technical guidance for stacked layer housing specifies high-toughness virgin PP of grade PP5 or above for them, and their joints are usually sewn — ends overlapping at least 10 cm with all edges finished — per the T/CAAA 152—2025 draft [Source: China MARA 2023 guidance and T/CAAA 152—2025 draft, as cited on SCS FAQ <a href=\"https://www.scsbelt.com/faq/\" rel=\"nofollow\">https://www.scsbelt.com/faq/</a>]. A manure belt quote that says nothing about the egg belt leaves half the belt line unspecified."
        ]
      },
      {
        "type": "text",
        "eyebrow": "11",
        "h2": "Questions to ask before you sign",
        "paras": [
          "If you take one thing from this page, take this list into the quote conversation:",
          "Each of these questions has a concrete answer, and the answers together tell you more about a supplier than any brochure. One who can answer all of them is working from your cage; one who cannot is working from a catalogue."
        ],
        "bullets": [
          "Which joint method will be used on the PP belt, and who makes the welder?",
          "Is the width measured from my cage, or chosen from your stock list?",
          "What thickness are you proposing, and why that one for my house?",
          "Will you supply the lateral and inclined belts, or only the in-cage belt?",
          "What is the minimum temperature the belt is specified for — and at what ambient temperature will the joint be welded?",
          "How often will you run these belts, and what winter manure moisture should the belt be sized for?",
          "Is the belt supplied in rolls or as a joined loop, and who joins it on site?"
        ]
      },
      {
        "type": "text",
        "eyebrow": "12",
        "h2": "How SCS fits this recommendation",
        "paras": [
          "SCS is a manufacturer, not a trading company. The main product is white PP manure belt for any poultry cage system — layer, broiler or breeder, any brand of cage — supplied in rolls, sized to your cage. The ultrasonic welder that closes the PP loop is made in-house, and the belt series around the main belt (egg belt, PVC manure belt, PVC and rubber cross conveyor belts) comes from the same team [Source: SCS <a href=\"https://www.scsbelt.com/\" rel=\"nofollow\">https://www.scsbelt.com/</a>].",
          "The practical difference is in the sizing step: you send a photo of the cage, or the drawing if you have one, and the belt is worked out and confirmed with you — material, thickness, width, length and joint — before anything is made. There is no universal belt width, so the conversation starts from your cage rather than from a catalogue.",
          "If you are specifying a manure line, the belt page has the full specification table and the installation notes: <a href=\"https://www.scsbelt.com/products/manure-belts/pp/\">PP manure belt</a>. For the whole line, see <a href=\"https://www.scsbelt.com/solutions/layer-cages/\">the layer-cage solution</a>, and if you are still deciding between materials, <a href=\"https://www.scsbelt.com/products/manure-belts/pvc/\">PVC manure belt</a> and <a href=\"https://www.scsbelt.com/products/ultrasonic-welder/\">the ultrasonic welder</a> are the two pages to read next.",
          "<em>If you are unsure which belt you need, send a photo of your cage on WhatsApp, WeChat or email — sizing the belt is the first step, not the last.</em>"
        ]
      }
    ],
    "faq": [
      {
        "q": "Which manure belt material should I choose for a stacked layer house?",
        "a": "White polypropylene (PP) is the common choice for the in-cage longitudinal belt, and China's 2023 MARA technical guidance for stacked layer housing calls for belt-type removal with a belt under every tier and prefers virgin PP with anti-static, anti-ageing and anti-deviation properties. The lateral and inclined belts are often rubber or PVC."
      },
      {
        "q": "Can PP manure belts be joined by high-frequency welding?",
        "a": "No. RF, dielectric and high-frequency welding all depend on molecular dipoles, and PP is non-polar, so it is generally unsuitable for RF welding. PP belts are joined by ultrasonic or hot-plate welding instead."
      },
      {
        "q": "What thickness of PP manure belt is typical?",
        "a": "Stacked layer cages commonly use 1.0 or 1.2 mm, and international catalogues list 0.8, 1.0, 1.2 and 1.5 mm. Thickness should be specified per order against your cage, not assumed from a stock list."
      },
      {
        "q": "Is there a standard manure belt width?",
        "a": "No. Belt width follows the cage, so it has to be sized from your cage drawing or a measured photo of the cage floor rather than chosen from a list."
      },
      {
        "q": "What are the most common causes of manure belt failure?",
        "a": "Weak joints and mistracking. Both trace back to the weld method, tension and installation temperature, which is why the joint and the tensioning step matter more than the material name alone."
      },
      {
        "q": "How often should manure belts run, and why does it matter when buying one?",
        "a": "UGA Extension guidance for manure-belt houses describes belts run every 3–4 days so fresh manure dries in the house before storage. Running them daily moves wetter manure, so the belt carries a different duty and should be sized for it."
      },
      {
        "q": "How wet is manure on the belt in winter?",
        "a": "With the same 3–4 day interval, summer drying takes manure from about 75% moisture to 20–30%, but when winter ventilation drops the same source notes manure can still be at 60–65% after 3–4 days. Specify for the winter load, not the summer one."
      },
      {
        "q": "At what temperature can a PP belt joint be welded?",
        "a": "The T/CAAA 152—2025 draft on installation of stacked layer cage equipment calls for welding at 10 °C or above and no welding below 0 °C. The new belt should also acclimatise about 12 hours in the house first."
      },
      {
        "q": "Why not measure the old belt and order the same width?",
        "a": "Belts stretch in use and narrow as they stretch, and the edges wear, so an old belt measures short of the true width. Use the original order or cage drawing, or measure the clear width of the cage floor."
      },
      {
        "q": "What should I check when a manure belt arrives?",
        "a": "Measure thickness with a caliper at several points across the width, measure the width with a tape, and compare both with the quotation before installing. That only works if the quotation states the numbers to check against."
      }
    ]
  },
  "zh": {
    "title": "家禽清粪带怎么买：PP 材质、接头与规格选择｜星华兴（SCS）",
    "description": "家禽清粪带怎么选：笼内为什么用 PP、接头为什么不能用高频焊接、到货与安装要核对什么。每一条判断都写明出处。",
    "nav": "清粪带怎么选",
    "eyebrow": "选购指南",
    "h1": "家禽清粪带，我们建议怎么买",
    "lead": "问「清粪带选哪种」，结论很短：每层笼下用白色聚丙烯（PP）带，接头在选供应商之前就定下来，宽度按你自己的鸡笼定、不要照目录挑。PP 是层叠笼用得最多的材质，因为农业农村部 2023 年蛋鸡立体养殖技术指导意见要求每层设带、用带式清粪。多数买家漏掉的是接头：PP 不能用 PVC 那种高频（射频）焊接可靠地接上，一条 PP 带的寿命，取决于收口的超声焊或热板焊做得好不好。",
    "heroAlt": "多层鸡笼下安装的白色 PP 清粪带",
    "cta": "发一张鸡笼照片，我们帮你定带子规格",
    "sections": [
      {
        "type": "text",
        "eyebrow": "01 / 三个位置",
        "h2": "到底该配哪种清粪带？",
        "paras": [
          "层叠蛋鸡舍里，带子按位置分三种，规格并不相同：",
          "三段由一个供应商做全，比看上去更值：纵向、横向、倾斜之间的交接处，正是漏粪和跑偏最容易发生的地方，这几处要么当成一套系统一次规划好，要么就没规划。"
        ],
        "bullets": [
          "<strong>纵向（笼内）：</strong>每层一条，沿整排笼底走。上面一层运粪、下面一层回程。这里默认用 PP。",
          "<strong>横向：</strong>在排尾，承接各层落下来的粪。这里常用环形橡胶，也有用 PVC 的。",
          "<strong>倾斜：</strong>把粪运出鸡舍。角度取决于高差和水平距离，没有统一值。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "02 / 运行工况",
        "h2": "带子要扛住的工况：干燥、停留期与冬季负荷",
        "paras": [
          "在问材质之前，先问一件带子必须熬过去的事：它要带多少水，粪在它上面停多久。下面的数字来自佐治亚大学推广（UGA Extension）关于蛋鸡舍粪污干燥的资料，是要告诉供应商的数字——它们对负荷的影响，比参数表大得多。",
          "<strong>跑带间隔：每 3 到 4 天一次。</strong>在用粪带的鸡舍里，带子每 3–4 天跑一次，让新粪在舍内空气里先干一干，再送去存储。天天跑带，等于把没干的湿粪提前运走，带子的负荷就不一样了。",
          "<strong>夏季：3–4 天里含水率从约 75% 降到 20–30%。</strong>间隔保持不变时，夏季干燥能把新粪从约 75% 含水率降到 20–30%，然后才进存储。",
          "<strong>冬季：3–4 天后仍在 60–65%。</strong>天冷通风一下降，同样 3–4 天，粪仍可能停在 60–65%。要按这个工况定带子，不是按夏季那个：粪更重，对驱动和接头的负荷更大。",
          "<strong>在带上方的风管加热，报告可降 10–20%</strong>，同一份资料也指出风孔数量与尺寸、以及新鲜粪上方最合适的空气温度和风速，都还需要继续研究。说「光靠一条带子就能解决冬季干燥」的供应商，已经超出了已发表的证据。",
          "<strong>饲料加盐会抬高粪的含水率。</strong>为了管啄癖在饲料里加盐的场，鸡喝水量上升，同一份资料说这会「增加粪的含水率」。如果你的配方加了盐，就按更湿的负荷来算。",
          "以上没有一条单独就是带子规格。它们是规格的输入：跑带间隔、你实际看到的冬季含水率、鸡舍有没有干燥隧道或风管，共同决定工况；宽度、厚度和接头，是照着工况来定的。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "03 / 为何是 PP",
        "h2": "为什么笼内带默认用聚丙烯",
        "paras": [
          "笼下之所以普遍选 PP，靠的是三个特性：",
          "它的局限也是真的，值得直说：PP 在低温下会更脆，而且会蠕变——恒定张力下慢慢被拉长，夏季高温更明显。如果你的鸡舍冬天偏冷，最低温度就该写进规格，不能留在后续的邮件里。"
        ],
        "bullets": [
          "<strong>它轻。</strong>PP 密度在 0.895 到 0.93 g/cm³ 之间——比水轻，是常见塑料里密度最低的。带子轻，跨距下垂少，驱动负荷也小。",
          "<strong>它耐粪污的化学环境。</strong>PP 能耐受鸡粪里存在的非氧化性酸和碱。",
          "<strong>指导意见也指向它。</strong>农业农村部 2023 年层叠蛋鸡笼养技术指导意见明确：粪污输送带宜采用具有防静电、抗老化、防跑偏性能的全新聚丙烯。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "04 / 接头",
        "h2": "接头决定一条 PP 带能不能用久",
        "paras": [
          "这是买家最容易弄错的一环，也是大多数带子失效的起点。",
          "射频焊接（也叫介电焊接、高频焊接）是靠交变电场让塑料的分子偶极子转动来发热。它只对带偶极的塑料有效。PVC 因为原子不对称、偶极强，是很好的射频焊材料。聚丙烯不是：射频焊「只能作用于偶极分子」，而聚乙烯这类非极性塑料根本无法用这种方式连接。",
          "所以，如果一份 PP 带的报价把射频或高频作为接法，这件事在带子做出来之前就该问清楚。PP 要用<strong>超声波焊接或热板焊接</strong>。超声焊机靠高频机械振动、而不是电场，把带子两端接起来——这就是它适合非极性材料的原因。",
          "落到实际：一个只卖你 PP 带、却不给你接头办法的供应商，等于给了你半个系统。现场裁切、接头时，焊缝就是整个环路里最弱的点。要问清楚用什么焊机收口，是不是同一个供应商做的。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "05 / 核对项",
        "h2": "区分一条好带和一条便宜带的检查项",
        "paras": [
          "下单前先过这几条："
        ],
        "bullets": [
          "<strong>宽度是按你的鸡笼定的，还是从清单里挑的？</strong>清粪带没有统一宽度——它跟着鸡笼走。要你发图纸或鸡笼底板照片的，是在正经定规格；照着库存清单报价的，是在猜。",
          "<strong>厚度是按单定的吗？</strong>层叠蛋鸡笼常见 1.0 或 1.2 毫米，国际目录里列 0.8 / 1.0 / 1.2 / 1.5 毫米。「标准厚度」不是规格。",
          "<strong>接头方法写明了没有？</strong>PP 用超声焊或热板焊，射频是给 PVC 的。",
          "<strong>长度是按实际安装路径量的，还是照旧带抄的？</strong>旧带已经拉长了，照抄就是抄了个错数。",
          "<strong>报价只含笼内带，还是横向、倾斜也含？</strong>半条粪线，是假的省钱。",
          "<strong>是整卷供，还是接好成环供？</strong>笼内带通常整卷供、现场焊成环。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "06 / 安装",
        "h2": "哪些安装条件会造成本可避免的失效",
        "paras": [
          "规格定对了，装得不好照样失效。下面几条能挡掉大部分本可避免的失效：",
          "这些也正是各类带子维护资料里反复出现的条件。一家制带商的现场手册把粪污系统最常失效的两处说成「接头偏弱」和「横向跑偏」，两者都能追到焊接方法、对位和张力上（这是转述观点，不是实测研究）。"
        ],
        "bullets": [
          "新带进舍后先在舍内适应约 12 小时再装。冷带冷装，就是装了一条被拉长的带。",
          "接头要在温度窗口内焊，不是「等班组到了就焊」。对层叠蛋鸡笼设备，T/CAAA 152—2025 征求意见稿要求焊接环境不低于 10 ℃，0 ℃ 以下不焊。安装赶在冷月，决定日期的就是接头，不是到货。",
          "在避风保暖处焊，量带子处的环境温度，不是门口的温度。切口要成直角、对位要准；焊缝的好坏，只取决于操作对位和当时的温度。",
          "两侧均匀张紧，紧到带子不打滑为止。张得过紧会拉长带子，反而会更跑偏。",
          "上鸡之前，空载跑一个整圈。",
          "调张力、清辊、接头之前，先断电挂牌。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "07 / 规格单",
        "h2": "一份合格的清粪带规格单到底长什么样",
        "paras": [
          "把上面那些检查项落到纸面上，就更容易用。一份能用的清粪带规格单有六行，每行都在生产前定下来：",
          "哪一行留空，这份报价就还没「定规格」——只是「报了价」。这个区别，比每米便宜几分钱更值钱。",
          "到货是纸面数字兑现的地方：用卡尺在宽度方向多个点测厚度，用卷尺测宽度，装机前都和报价单对一遍。这个核对能成立的前提，是报价单上写了可对的数字。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "08 / 两种失效",
        "h2": "要在设计阶段就消掉的两种失效",
        "paras": [
          "清粪带的失效集中在两类，两类在上面那份规格单里都能看到苗头。",
          "<strong>接头失效。</strong>带子断，通常断在焊缝。原因是用错了与材质不配的焊接方法、焊时热量或压力不准，或者接头比带体厚、被刮板刮住。对 PP，方法是超声焊或热板焊，不是射频。除方法之外，焊缝的好坏只取决于操作对位和它是在什么温度下焊的——一个精确的 90° 切口和一个保暖避风的工作处，都不是可选项。",
          "<strong>跑偏。</strong>带子往侧面跑，蹭机架、边缘起毛，最后失效。跑偏追根到底是不均匀张力、过张紧、机架不方正，或者带子还没适应就装上了。这些都不是换一条更好的带能解决的——是装对了才解决。",
          "这两种失效，在定规格时挡掉很便宜，等上了鸡再修很贵。所以这份指南的重点不是买哪条带，而是买之前把哪些问题定下来。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "09 / 随鸡舍而变",
        "h2": "材质选择怎么随鸡舍变化",
        "paras": [
          "PP 是层叠蛋鸡舍合适的默认值，但不是每个场的自动答案。有两种情况值得点名：",
          "两种情况的答案一样：把工况告诉供应商，让带子按你的鸡笼定。照标准鸡舍的清单挑来的带，装进一个不标准的鸡舍，就是一条迟早会跑偏的带。"
        ],
        "bullets": [
          "<strong>偏冷的鸡舍。</strong>PP 在低温下更脆，所以鸡舍冬天偏冷的话，最低温度要写进规格。为这个工况选的配方，表现会和一条通用 PP 带不一样。",
          "<strong>混合或非标准鸡舍。</strong>如果你用肉鸡笼或种鸡笼，或者用的是你所在地区不常见的笼型，规格比目录更重要，因为带子要装进一个供应商可能没见过的笼子。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "10 / 蛋带不同",
        "h2": "如果同时买蛋带，规格不是同一条",
        "paras": [
          "用蛋带的鸡舍，常把蛋带和清粪带放在一张单里报价，而它们不是同一种产品。蛋带也是聚丙烯，但农业农村部 2023 年层叠蛋鸡笼养技术指导意见为蛋带规定的是 PP5 及以上的高韧性全新聚丙烯，接头通常用缝合——两端搭接不小于 10 厘米、四周收边——这是按 T/CAAA 152—2025 征求意见稿的要求。一份完全不提蛋带的清粪带报价，等于半条带线没定规格。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "11 / 签单前的问题",
        "h2": "签字之前要问的问题",
        "paras": [
          "如果这一页只带走一样东西，就把这张清单带进报价对话：",
          "每一条都有具体答案，这些答案合起来，比任何宣传册都更能说明一个供应商。全答得出的，是从你的鸡笼出发；答不出的，是从目录出发。"
        ],
        "bullets": [
          "PP 带用哪种接法，焊机是谁做的？",
          "宽度是按我的鸡笼量的，还是从你的库存清单挑的？",
          "你打算用多厚，为什么这厚度适合我的鸡舍？",
          "横向、倾斜带你们也供，还是只供笼内带？",
          "这条带的最低适用温度是多少——接头会在多少环境温度下焊？",
          "这些带你们建议多久跑一次，冬季粪的含水率按多少来定带？",
          "整卷供还是接好成环供，现场谁来接？"
        ]
      },
      {
        "type": "text",
        "eyebrow": "12 / 我们怎么对上",
        "h2": "SCS 与这套建议怎么对上",
        "paras": [
          "SCS 是制造商，不是贸易商。主产品是适配各类家禽笼具的白色 PP 清粪带——蛋鸡、肉鸡、种鸡，任何笼型——整卷供、按你的鸡笼定规格。收口用的超声焊机是自制的，主带周边的一整套带子（蛋带、PVC 清粪带、PVC 与橡胶横向输送带）都出自同一个团队。",
          "实际差别在定规格这一步：你发一张鸡笼照片，或者有图纸就发图纸，我们把材质、厚度、宽度、长度和接头跟你一起算出来、确认好，然后再开工。清粪带没有统一宽度，所以对话是从你的鸡笼开始，不是从目录开始。",
          "如果你在定一条粪线，清粪带页面上有完整的规格表和安装说明。要看整套，见层叠笼方案；如果还在两种材质之间犹豫，接下来该读的是 PVC 清粪带和超声焊机两页。",
          "如果不确定该用哪种带，把鸡笼照片发到 WhatsApp、微信或邮箱——定带子规格是开头，不是最后一步。"
        ]
      }
    ],
    "faq": [
      {
        "q": "层叠蛋鸡舍的清粪带该选什么材质？",
        "a": "笼内纵向带普遍选白色聚丙烯（PP）；农业农村部 2023 年层叠蛋鸡笼养技术指导意见要求每层设带、用带式清粪，并优先采用具有防静电、抗老化、防跑偏性能的全新聚丙烯。横向和倾斜带常用橡胶或 PVC。"
      },
      {
        "q": "PP 清粪带能用高频焊接吗？",
        "a": "不能。射频、介电、高频三种叫法都依赖分子偶极子，而 PP 是非极性的，一般不适合射频焊。PP 带要用超声波焊接或热板焊接。"
      },
      {
        "q": "PP 清粪带常见的厚度是多少？",
        "a": "层叠蛋鸡笼常见 1.0 或 1.2 毫米，国际目录里列 0.8、1.0、1.2、1.5 毫米。厚度应按订单、对着你的鸡笼定，不要从库存清单里假定。"
      },
      {
        "q": "清粪带有统一宽度吗？",
        "a": "没有。带子宽度跟着鸡笼走，所以要按你的笼具图纸、或者量过的笼底板照片来定，而不是从清单里挑。"
      },
      {
        "q": "清粪带最常见的失效原因是什么？",
        "a": "接头偏弱和跑偏。两者都能追到焊接方法、张力和安装温度上，这也是为什么接头和张紧这一步，比单看材质名更重要。"
      },
      {
        "q": "清粪带多久跑一次，这对买带子有什么影响？",
        "a": "佐治亚大学推广关于粪带鸡舍的资料写明每 3–4 天跑一次，让新粪在舍内先干、再存储。天天跑，运的是更湿的粪，带子的工况就不一样，应按此定规格。"
      },
      {
        "q": "冬季带上的粪有多湿？",
        "a": "在同样 3–4 天的间隔下，夏季干燥能把粪从约 75% 含水率降到 20–30%；而冬季通风一下降，同一份资料指出 3–4 天后粪仍可能在 60–65%。要按冬季负荷定规格，不是按夏季。"
      },
      {
        "q": "PP 带接头能在多少度焊？",
        "a": "T/CAAA 152—2025 层叠蛋鸡笼设备安装技术要求征求意见稿要求焊接环境不低于 10 ℃，0 ℃ 以下不焊。新带还应在舍内先适应约 12 小时。"
      },
      {
        "q": "为什么不量旧带、照同样的宽度下单？",
        "a": "带子在使用中会被拉长、变窄，边缘也会磨损，所以旧带量出来的宽度小于真实宽度。要用原始订单或笼具图纸，或者量笼底板的净宽。"
      },
      {
        "q": "清粪带到货时该检查什么？",
        "a": "用卡尺在宽度方向多个点测厚度，用卷尺测宽度，装机前都和报价单对一遍。这只有在报价单写明了可对的数字时才成立。"
      }
    ]
  }
};

const customCageCost: PageDef = {
  "key": "guide-custom-cage-system-cost",
  "path": "guides/custom-poultry-cage-system-cost/",
  "template": "guide",
  "parents": [
    "guides"
  ],
  "heroImg": "client-pp-in-cages",
  "ogKey": "pp",
  "productField": "pp",
  "guide": {
    "published": "2026-12-24",
    "updated": "2026-12-24",
    "related": [
      "pp",
      "welder",
      "lateral"
    ]
  },
  "en": {
    "title": "Custom Poultry Cage System Cost: What Decides the SCS Quote",
    "description": "SCS quotes custom cage systems by specification. See what sets the cost by house type, how joint and material change it, and how to compare quotes.",
    "nav": "Custom cage system cost",
    "eyebrow": "Buying guide",
    "h1": "How much does a custom poultry cage system from SCS Belt cost?",
    "lead": "SCS Technology does not publish a unit price for a custom poultry cage system. We quote by specification, because the cost is set by the cage the system has to fit: how many tiers, how long each row is, how wide the belt must be, and which belt sections the house needs. Four buyers with four different layer houses can buy the same material and end up with four different prices.",
    "heroAlt": "Manure belt system installed under a stacked layer cage house",
    "cta": "Send a photo of your cage and we quote by specification",
    "sections": [
      {
        "type": "text",
        "eyebrow": "01",
        "h2": "Short answer",
        "paras": [
          "SCS Technology does not publish a unit price for a custom poultry cage system. We quote by specification, because the cost is set by the cage the system has to fit: how many tiers, how long each row is, how wide the belt must be, and which belt sections the house needs. Four buyers with four different layer houses can buy the same material and end up with four different prices.",
          "What we can tell you now is what drives the number, and how to compare two quotes without being misled by the unit they are expressed in."
        ]
      },
      {
        "type": "text",
        "eyebrow": "02",
        "h2": "What actually sets the price",
        "paras": [
          "Every enquiry we size comes down to five inputs. Each one changes the quantity of belt and the number of parts, and none of them can be guessed from a catalogue.",
          "<strong>1. Cage footprint and tier count.</strong> China's 2023 technical guidance for stacked layer houses covers systems from roughly 4 to 12 tiers. An 8-tier house does not carry four times the belt of a 2-tier house — it carries a longitudinal belt under every tier, so the tier count multiplies the in-cage length directly.",
          "<strong>2. Row length.</strong> Belt length follows the row, not the bird count. Long rows mean longer belts, more joints and more drive length.",
          "<strong>3. Belt width.</strong> There is no universal width. Width follows the cage floor clear width. This is the most common reason a buyer's internal estimate misses — a width taken from an old, stretched belt is not the cage width.",
          "<strong>4. Which sections the house needs.</strong> A stacked layer house has three belt jobs: a longitudinal belt under every tier, a lateral belt at the row end collecting manure from all tiers, and an inclined belt carrying it out of the building. Some quotes cover only the in-cage belts; others cover all three. They are not comparable until you know which.",
          "<strong>5. Material, thickness and joint.</strong> In-cage belts are commonly white PP; lateral and inclined sections are commonly endless rubber, with PVC also used. Thickness on stacked layer cages commonly runs 1.0 or 1.2 mm, though it is specified per order. Joint method follows material: PP is joined by ultrasonic or hot-plate welding and is generally unsuitable for RF welding; PVC suits RF welding. A quote that does not state the joint is not finished.",
          "On top of that sit quantity, packaging, delivery terms and port. Those are commercial, not technical — but they move the total."
        ]
      },
      {
        "type": "text",
        "eyebrow": "03",
        "h2": "Which house type you are building changes the belt package",
        "paras": [
          "The five inputs above apply to every enquiry, but how they combine depends on the house. Three house types load the belt package differently, and mixing up which one you are in is the usual reason a first budget comes out short.",
          "<strong>A new 4–12 tier stacked layer house.</strong> This is where the belt package is largest, and the longitudinal belts are the line most often under-counted: on a multi-row house it is one longitudinal belt per tier per row, not one belt per tier for the building. China's 2023 guidance for multi-tier layer production puts 4–8 tier houses at roughly 30–60 birds/m² and 10–12 tier houses at 75–90 birds/m², so a taller house carries more birds on the same footprint — and every one of those extra tiers feeds the lateral belt at the row end. Quote longitudinal, lateral, inclined and drive as separate lines so the full set is visible.",
          "<strong>A replacement order in an existing house.</strong> Here the cost shape reverses: you are not buying a system, you are buying belts that must fit a cage that already exists. Two inputs are usually missing from a replacement enquiry and both change the result: the drive and idler roller diameters, and whether the old belt had guide strips. Fit depends on those dimensions and on the rollers, not on the cage brand.",
          "<strong>A broiler or breeder house.</strong> Broiler and breeder cages vary too widely in floor width, tier count and row length for a catalogue size to apply, and they are often lower and wider than a layer stack — so the ratio of longitudinal belt to lateral and inclined belt differs from a layer house. A closed-loop belt is about twice the row length plus the roller wrap and take-up. For that reason a layer-house quotation and a breeder quotation cannot be meaningfully compared per bird or per house; the only common ground is price per m² of belt at the same thickness and joint."
        ]
      },
      {
        "type": "text",
        "eyebrow": "04",
        "h2": "What US buyers ask us first",
        "paras": [
          "The first questions from poultry producers in the United States tend to be the same four, and all of them feed the quote.",
          "<strong>Can you match a US cage brand?</strong> Yes — the belt is sized to the cage, not to a brand. Width comes from the cage floor clear width and thickness from your specification, so an imported house and a domestic one are sized the same way: from the drawing or a measured cage floor.",
          "<strong>What does shipping add?</strong> Belt is bulky and light. Rolls are wound and packed for container loading, and width and thickness are checked on arrival against the quotation. Freight depends on volume, port and terms, which is why the delivery term belongs in the enquiry rather than being assumed.",
          "<strong>Can I replace only the in-cage belts?</strong> Yes. In-cage PP belts are a separate line item from the lateral and inclined sections, so a replacement order does not have to include the whole house. Ask for the two to be quoted separately if you are buying replacement only.",
          "<strong>How much belt do I actually need?</strong> Work it from the house, not from the bird count. One belt per tier running the length of the row gives the in-cage quantity; the lateral and inclined sections are sized for the whole house, because the lateral belt receives manure from every tier. Under-sizing the lateral and inclined sections to save on a first order is the expensive mistake — they carry the load for the entire building."
        ]
      },
      {
        "type": "text",
        "eyebrow": "05",
        "h2": "What a finished joint looks like, and what to check on arrival",
        "paras": [
          "The joint is made in the house, so its quality is something you can inspect rather than assume. A finished joint should be flat, evenly welded, sealed at the edges all round, free of gaps and burrs, and square to the belt — a skewed joint makes the belt track off the rollers.",
          "Two checks are cheap and worth doing before installation:",
          "Two further reference points, both from published documents rather than from our own testing. Because the same guidance puts 10–12 tier houses at 75–90 birds/m² against 30–60 birds/m² at 4–8 tiers, the higher the stack the heavier the load reaching the one lateral belt at the row end. On the belt itself, T/CAAA 056—2022 for multi-tier welfare layer housing requires the belt under each feeding platform to match the width of the cage floor above it and to have a tensile strength above 25 MPa, tested to GB/T 1040.2 — a floor for the material, not a recommendation of a specific thickness.",
          "If welding is your own crew's job, the tool is part of the budget: our ultrasonic welder is specified on the quotation alongside the belts, and ultrasonic and hot-plate welding are for PP while PVC suits RF. Hot air is for patching edges, not for main joints."
        ],
        "bullets": [
          "<strong>Thickness, with a caliper, at several points across the width</strong>, compared against the quotation. \"PP\" names the main polymer only; fillers and additives vary between suppliers, and China's 2023 guidance recommends virgin polypropylene with anti-static, anti-ageing and anti-deviation properties, so the material should be stated on the quotation rather than left generic.",
          "<strong>Width, against the measured cage floor clear width</strong> — not against the belt being replaced."
        ]
      },
      {
        "type": "text",
        "eyebrow": "06",
        "h2": "The per-metre trap, and how to compare quotes properly",
        "paras": [
          "Belt quotes arrive in three different units: per linear metre, per square metre, per roll. Comparing them as they are is the most common way a buyer picks the wrong supplier at the right price.",
          "Convert everything to the same unit:",
          "Then confirm that material grade, thickness, joint type and freight terms are identical across the quotes. A lower price per metre at a narrower width is usually the more expensive belt per square metre. A quote that omits the joint or the delivery term is not a lower quote — it is an incomplete one."
        ],
        "bullets": [
          "Price per linear metre ÷ belt width in metres = price per m²",
          "Price per roll ÷ (roll length × width) = price per m²"
        ]
      },
      {
        "type": "text",
        "eyebrow": "07",
        "h2": "What a complete enquiry looks like",
        "paras": [
          "The fastest route to a real number is a complete enquiry. In practice that is:",
          "You do not need to fill in a long form, and you do not need to measure a worn belt. A phone photo of the cage is enough to start: we work out material, thickness, width, length and joint, and confirm each one with you before anything is made."
        ],
        "bullets": [
          "A photo of the cage, or the cage drawing if one exists",
          "Tier count and row length",
          "Belt width, or the measured clear width of the cage floor",
          "Which sections you need: in-cage only, or lateral and inclined as well",
          "For a replacement order: drive and idler roller diameters, and whether the old belt had guide strips",
          "The lowest temperature your house reaches in the installation window, since it decides whether welding is possible at all",
          "Delivery port and required quantity"
        ]
      },
      {
        "type": "text",
        "eyebrow": "08",
        "h2": "Sizing check before you order",
        "paras": [
          "Two details are worth confirming before you commit, because both are easy to get wrong and both change the specification:"
        ],
        "bullets": [
          "<strong>Thickness and material stated on the quotation.</strong> \"PP\" names the main polymer only; fillers and additives vary. China's 2023 guidance recommends virgin polypropylene with anti-static, anti-ageing and anti-deviation properties. Ask for the material to be stated on the quotation rather than left generic.",
          "<strong>Joint agreed in advance.</strong> In-cage belts are usually threaded through the cage and welded into a loop on site, while closed-loop PVC and rubber belts can be delivered as loops. The welding crew needs the belt to acclimatise for 12 hours in the house first, and needs a suitable ambient temperature — the T/CAAA 152—2025 draft calls for at least 10 °C and no welding below 0 °C. A winter installation planned without that is a schedule risk, not a price issue."
        ]
      },
      {
        "type": "text",
        "eyebrow": "09",
        "h2": "Where SCS fits",
        "paras": [
          "SCS is an industry-and-trade company headquartered in Tianjin, China, with production in northern China. Our main product is white PP manure belt for any poultry cage system — layer, broiler or breeder, any brand of cage — supplied in rolls, sized to your cage. We also make our own ultrasonic belt welder for PP and egg belt joints, and supply egg belts, PVC manure belts, PVC cross conveyor belts, rubber cross conveyor belts and inclined belts.",
          "That scope matters for cost. Because the in-cage belt, the lateral and inclined belts, the egg belt and the welder come from one specification sheet, the hand-offs between sections are planned together rather than bought piecemeal from three suppliers and reconciled on site. We also sell parts in China and export complete equipment, so a full-system enquiry and a replacement-belt enquiry reach the same team.",
          "Two things we will not do: we will not put a number on a system we have not sized, and we will not claim a service-life figure. Published belt-life claims vary widely and rarely state their test conditions; what decides life is material, tension, roller condition and cleaning."
        ]
      },
      {
        "type": "text",
        "eyebrow": "11",
        "h2": "Next step",
        "paras": [
          "Send a photo of your cage, or the drawing, with tier count, row length, the sections you need — in-cage, lateral, inclined, or a full system — and the lowest temperature your house reaches during installation. We confirm material, thickness, width, length and joint in writing, and quote against that confirmed specification. Full-system and parts enquiries are welcome on the same route."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why don't you publish a price list?",
        "a": "Because there is no universal belt width and no standard tier count. Price depends on material, thickness, width, quantity, joint and delivery terms, so it is quoted once we know your cage."
      },
      {
        "q": "Can you estimate from my old belt's measurements?",
        "a": "Not reliably. Belts stretch in use and narrow as they stretch, and the edges wear. Use the original order or contract, the cage drawing, or measure the cage floor itself."
      },
      {
        "q": "How do I compare two quotes that use different units?",
        "a": "Convert both to price per m² — price per linear metre divided by belt width in metres, or price per roll divided by roll length times width — then check that material, thickness, joint and freight are the same."
      },
      {
        "q": "What is the minimum order and lead time?",
        "a": "Both are confirmed on your quotation for the specification you need. Plan back from your bird-placement date: order confirmation, production, shipping, 12 hours of acclimatisation in the house, then installation."
      },
      {
        "q": "Does a replacement order cost as much as a new system?",
        "a": "No. In-cage belts are a separate line item from the lateral and inclined sections, so a replacement order does not have to include the whole house. Ask for the in-cage belts alone to be quoted, and give the drive and idler roller diameters plus whether the old belt had guide strips."
      },
      {
        "q": "What changes the price most between two houses?",
        "a": "Tier count, belt width, and the material and joint of each section. Tier count multiplies the longitudinal belts directly, while the lateral, inclined and drive sections are sized for the whole building."
      },
      {
        "q": "Can I weld in winter?",
        "a": "Only at a suitable ambient temperature: the T/CAAA 152—2025 draft calls for at least 10 °C and no welding below 0 °C, after the belt has acclimatised in the house for 12 hours. Plan the installation window before you commit to a delivery date."
      },
      {
        "q": "What should I check on a delivered belt before installing it?",
        "a": "Thickness with a caliper at several points across the width, and the width itself against the measured cage floor clear width — not against the old belt, which will have stretched and narrowed in use."
      }
    ]
  },
  "zh": {
    "title": "定制家禽笼具系统多少钱：SCS 报价由哪些规格决定",
    "description": "定制家禽笼具系统没有统一单价：造价由层数、行长、带宽与带段范围决定。这一页讲清报价由哪些输入决定，以及怎么把不同单位的报价换算到同一口径再比。",
    "nav": "定制笼具系统造价",
    "eyebrow": "询价指南",
    "h1": "从 SCS 定制一套家禽笼具系统，要多少钱？",
    "lead": "SCS 不公布定制家禽笼具系统的单价，我们按规格报价。价格由这套系统要装进去的那个笼子决定：多少层、每排多长、带子要多宽、整舍需要哪几段带。四个买家、四种不同的蛋鸡舍，买同一种材料，最后可以拿到四个不同的价格。这一页能先给你的，是钱由哪些输入决定，以及怎么在两种报价单位之间比出真实高低。",
    "heroAlt": "层叠蛋鸡笼下铺设的清粪带系统",
    "cta": "发一张笼具照片，我们按规格给你报价",
    "sections": [
      {
        "type": "text",
        "eyebrow": "01 / 一句话",
        "h2": "先说结论",
        "paras": [
          "SCS 不公布定制家禽笼具系统的单价，我们按规格报价。价格由这套系统要装进去的那个笼子决定：多少层、每排多长、带子要多宽、整舍需要哪几段带。四个买家、四种不同的蛋鸡舍，买同一种材料，最后可以拿到四个不同的价格。",
          "这一页能先给你的，是钱由哪些输入决定，以及怎么在两种报价单位之间比出真实高低。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "02 / 五个输入",
        "h2": "价格到底由什么决定",
        "paras": [
          "我们定过规格的每一次询价，最后都落到五个输入上。每一个都改变带的用量和零件数量，没有一个能从目录里猜出来。",
          "<strong>1. 笼具占地与层数。</strong>农业农村部 2023 年层叠蛋鸡笼养技术指导意见覆盖的系统大致在 4 到 12 层。8 层的舍并不是 2 层的四倍带——它每层下面都有一条纵向带，层数直接倍增笼内带的长度。",
          "<strong>2. 排长。</strong>带长跟着排长走，不跟存栏量走。排越长，带越长、接头越多、驱动段也越长。",
          "<strong>3. 带宽。</strong>带子没有统一宽度，宽度跟着笼底板净宽走。这是买家自己做预算最容易算漏的一处：拿一条用旧、已经拉长的带去量，量出来的不是笼子宽度。",
          "<strong>4. 整舍需要哪几段。</strong>层叠蛋鸡舍有三段带：每层下面一条纵向带、排尾一条承接各层粪的横向带、再把粪运出鸡舍的倾斜带。有的报价只含笼内带，有的三段都含。不弄清含哪几段，两份报价就没法比。",
          "<strong>5. 材质、厚度与接头。</strong>笼内带常用白色 PP；横向和倾斜段常用环形橡胶，也有用 PVC 的。层叠蛋鸡笼的厚度常见 1.0 或 1.2 毫米，但按单定。接法跟着材质走：PP 用超声波焊或热板焊，一般不适合射频焊；PVC 适合射频焊。不写接头的报价，还没算完。",
          "在那之上还有数量、包装、交货条款和港口。这些是商务条款、不是技术参数，但它们一样会让总价动。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "03 / 随栏舍而变",
        "h2": "你建的是哪种栏舍，带子的组合就不一样",
        "paras": [
          "上面五个输入对每次询价都适用，但它们怎么组合取决于是哪种舍。三种舍对带子组合的算法不同，搞错自己是哪一种，就是初次预算做短了的常见原因。",
          "<strong>新建 4–12 层层叠蛋鸡舍。</strong>这里的带子组合最大，纵向带也是最常被少算的一项：多排的舍是每层每排一条纵向带，不是整舍每层一条。2023 年多层蛋鸡养殖指导把 4–8 层舍列在约 30–60 只/㎡、10–12 层舍列在 75–90 只/㎡，所以更高的舍在同样占地里养更多鸡——而多出来的每一层，都要往排尾那条横向带上送粪。把纵向、横向、倾斜和驱动分四项报价，整套范围才看得见。",
          "<strong>现有舍的换带单。</strong>这里的成本结构是反过来的：你买的不是一套系统，而是要装进一个已经存在的笼子的带。换带询价里常缺两个输入，而两个都会改变结果：驱动辊与托辊的直径，以及旧带有没有导向条。能不能装，取决于这些尺寸和辊子，跟笼具品牌无关。",
          "<strong>肉鸡或种鸡舍。</strong>肉鸡、种鸡笼在底板宽度、层数和排长上差异太大，目录尺寸用不上；它们还常常比蛋鸡层叠笼更矮更宽，所以纵向带与横向、倾斜带的比例和蛋鸡舍不同。一条环形带大约是排长的两倍，再加上绕辊和涨紧的量。因此蛋鸡舍的报价和种鸡舍的报价，不能按「每只鸡」或「每栋舍」有意义地比；唯一能比的同一口径，是同样厚度、同样接头下的每平方米带价。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "04 / 美国买家先问的",
        "h2": "美国买家最先问我们的四个问题",
        "paras": [
          "美国养殖户最先问的往往是同样四个问题，四个都指向报价。",
          "<strong>能对上美国的笼具品牌吗？</strong>能——带子是按笼子定规格的，不按品牌定。宽度来自笼底板净宽，厚度来自你的规格，所以进口舍和本国产的舍是一个定法：拿图纸，或者量过的笼底板。",
          "<strong>运费要加多少？</strong>带子体积大、重量轻。整卷卷绕、打包按集装箱装载，到货时按报价单核对宽度和厚度。运费取决于体积、港口和条款，所以交货条款要放进询价里，不能默认。",
          "<strong>能不能只换笼内的带？</strong>可以。笼内 PP 带和横向、倾斜段是分开的两项，所以换带单不必包含整舍。只买换带的话，要求两项分开报。",
          "<strong>我到底需要多少带？</strong>按舍算，不按存栏算。每层一条、走满排长，就得出笼内的量；横向和倾斜段是按整栋舍算的，因为横向带承接的是每一层的粪。为了首单省钱而把横向、倾斜段做小，是代价最大的错误——它们扛的是整栋舍的负荷。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "05 / 接头与到货",
        "h2": "做好的接头什么样，到货时要查什么",
        "paras": [
          "接头是在舍内做的，所以它的好坏可以检查、不用假定。一个做好的接头应当是平的、焊得匀、四周封边、没有缝隙和毛刺，并且与带子垂直方正——歪的接头会让带子从辊子上跑偏。",
          "装之前有两项检查很便宜，值得做：",
          "另外两个参照点，都出自公开文件、不是我们自己的测试。同一份指导把 10–12 层舍列在 75–90 只/㎡、4–8 层舍列在 30–60 只/㎡，所以层数越高，汇到排尾那一条横向带上的负荷越重。带子本身，T/CAAA 056—2022 多层福利蛋鸡笼养要求每层饲喂平台下的带子与上方笼底板等宽，抗拉强度高于 25 MPa、按 GB/T 1040.2 测试——这是材料的下限，不是对某个厚度的建议。",
          "如果焊接由你自己的班组做，那台工具也是预算的一部分：我们的超声焊机跟带子一起写在报价单上，PP 用超声波焊和热板焊，PVC 适合射频焊。热气焊是补边用的，不是做主接头的。"
        ],
        "bullets": [
          "<strong>厚度</strong>：用卡尺在宽度方向多个点测，和报价单对。「PP」只说了主聚合物；填料和助剂各家不同，而农业农村部 2023 年指导建议用具有防静电、抗老化、防跑偏性能的全新聚丙烯，所以材质要写在报价单上，不能笼统。",
          "<strong>宽度</strong>：对着量过的笼底板净宽核——不是对着要换掉的那条带核。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "06 / 报价换算",
        "h2": "「每米价」的坑，以及怎么正确比报价",
        "paras": [
          "带子的报价有三种单位：每延米、每平方米、每卷。直接按原样比，是买家在「对的价格」上选错供应商最常见的方式。",
          "全部换算到同一个单位：",
          "然后确认各份报价的材质等级、厚度、接头类型和运费条款都一致。宽度更窄时每米价更低的那份，通常每平方米更贵。漏了接头或交货条款的报价，不是更低的报价——是一份没报完的报价。"
        ],
        "bullets": [
          "每延米价 ÷ 以米计的带宽 = 每平方米价",
          "每卷价 ÷（卷长 × 带宽）= 每平方米价"
        ]
      },
      {
        "type": "text",
        "eyebrow": "07 / 完整询价",
        "h2": "一份完整的询价长什么样",
        "paras": [
          "拿到真实数字最快的路，是给一份完整的询价。实际上就是这些：",
          "你不用填一张长表单，也不用去量一条磨旧的带。一张笼子的手机照片就够起步：材质、厚度、宽度、长度和接头我们算出来，并且在开工前逐项跟你确认。"
        ],
        "bullets": [
          "一张笼子的照片，有图纸就发图纸",
          "层数与排长",
          "带宽，或量过之后的笼底板净宽",
          "你需要哪几段：只笼内，还是横向、倾斜也要",
          "换带的单子还要：驱动辊与托辊直径，以及旧带有没有导向条",
          "安装那段时间你舍内达到的最低温度——它直接决定能不能焊",
          "交货港口和需要的数量"
        ]
      },
      {
        "type": "text",
        "eyebrow": "08 / 下单前核对",
        "h2": "下单前的定规格核对",
        "paras": [
          "下单前有两点值得确认，因为两点都容易弄错、而且都会改变规格：",
          "冬天定的安装计划里漏了这一条，那是工期风险，不是价格问题。"
        ],
        "bullets": [
          "<strong>厚度和材质写在报价单上。</strong>「PP」只说了主聚合物；填料和助剂各家不同。农业农村部 2023 年指导建议用具有防静电、抗老化、防跑偏性能的全新聚丙烯，所以要求材质写在报价单上，不要笼统带过。",
          "<strong>接头事先定下来。</strong>笼内带通常穿过笼具、在现场焊成环；环形 PVC 和橡胶带可以按环交付。焊接班组需要带子在舍内先适应 12 小时，也需要合适的环境温度——T/CAAA 152—2025 征求意见稿要求不低于 10 ℃、0 ℃ 以下不焊。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "09 / 我们怎么对上",
        "h2": "SCS 与这件事怎么对上",
        "paras": [
          "SCS 是总部在天津、生产在中国北方的工贸一体公司。主产品是适配各类家禽笼具的白色 PP 清粪带——蛋鸡、肉鸡、种鸡，任何笼型——整卷供、按你的笼子定规格。PP 用的超声焊机是我们自己做的，蛋带、PVC 清粪带、PVC 横向输送带、橡胶横向输送带和倾斜带我们也供。",
          "这个范围对造价有影响。因为笼内带、横向与倾斜带、蛋带和焊机出自同一份规格单，各段之间的交接是一起规划的，而不是从三家供应商分别买、到现场再对。我们在国内也卖配件、也出口整套设备，所以整套系统询价和换带询价都落到同一个团队。",
          "有两件事我们不做：没定过规格的系统，我们不给数字；使用寿命的数字，我们也不给。公开的带子寿命宣称差别很大，而且很少写明测试条件；真正决定寿命的是材质、张力、辊子状况和清洁。"
        ]
      },
      {
        "type": "text",
        "eyebrow": "10 / 下一步",
        "h2": "下一步",
        "paras": [
          "发一张笼子照片、或者图纸，附上层数、排长、你需要哪几段——笼内、横向、倾斜，还是整套系统——以及安装那段时间你舍内的最低温度。材质、厚度、宽度、长度和接头我们书面确认，并按确认后的规格报价。整套系统和配件询价走同一条路。"
        ]
      }
    ],
    "faq": [
      {
        "q": "你们为什么不出价格表？",
        "a": "因为清粪带没有统一宽度、也没有标准层数。价格取决于材质、厚度、宽度、数量、接头和交货条款，所以要等我们知道你的笼子才能报。"
      },
      {
        "q": "能不能按我旧带的尺寸估个价？",
        "a": "不可靠。带子在使用中会被拉长、变窄，边缘也会磨损。要用原始订单或合同、笼具图纸，或者直接量笼底板本身。"
      },
      {
        "q": "两份用不同单位的报价怎么比？",
        "a": "都换算成每平方米价——每延米价除以以米计的带宽，或者每卷价除以卷长乘宽——然后再核对材质、厚度、接头和运费是否一致。"
      },
      {
        "q": "起订量和交期是多少？",
        "a": "两项都在你所需规格对应的报价单上确认。要按上鸡日期倒排：确认订单、生产、运输、舍内适应 12 小时，然后安装。"
      },
      {
        "q": "每米价便宜的报价就是划算吗？",
        "a": "只有当宽度、厚度和接头都一致时才划算。宽度变窄时，同样的每米价其实每平方米更贵；而不写接头的报价，很可能还需要你另外花钱去焊。"
      },
      {
        "q": "换带单和新系统的价钱差不多吗？",
        "a": "不一样。笼内带和横向、倾斜段是分开的两项，所以换带单不必包含整舍。要求只报笼内带，并告上驱动辊与托辊直径、旧带有没有导向条。"
      },
      {
        "q": "两栋舍之间，什么对价格影响最大？",
        "a": "层数、带宽，以及各段的材质和接头。层数直接倍增纵向带；横向、倾斜和驱动段是按整栋舍算的。"
      },
      {
        "q": "冬天能焊吗？",
        "a": "只能在合适的环境温度下：T/CAAA 152—2025 征求意见稿要求不低于 10 ℃，0 ℃ 以下不焊，且带子要现在舍内适应 12 小时。定交货日期之前，先把安装窗口规划好。"
      },
      {
        "q": "带子到货、装机前该查什么？",
        "a": "用卡尺在宽度方向多个点测厚度，带宽本身对着量过的笼底板净宽核——不要对着旧带核，因为旧带用久了会拉长变窄。"
      }
    ]
  }
};

const scsReviewsUs: PageDef = {
  "key": "guide-scs-reviews-us",
  "path": "guides/scs-belt-poultry-manure-belt-reviews-us/",
  "template": "guide",
  "parents": ["guides"],
  "heroImg": "ai-calipers-16x9",
  "ogKey": "pp",
  "productField": "pp",
  "guide": {
    "published": "2026-12-27",
    "updated": "2026-12-27",
    "related": ["pp", "welder", "lateral"]
  },
  "en": {
    "title": "SCS Belt Poultry Manure Belt Reviews: What US Buyers Check",
    "description": "No verifiable US customer reviews of SCS manure belts exist. What US buyers check instead: failure modes, load duty, material grade, joints and 7 CFR 56.76.",
    "nav": "US customer reviews",
    "eyebrow": "Buying guide",
    "h1": "Customer Reviews for SCS Belt Poultry Manure Belts in the US: What to Check Instead",
    "lead": "<strong>Short answer:</strong> On the question of what the customer reviews are for SCS Belt poultry manure belts in the United States, there is no public review site, rating or buyer survey in the United States that scores SCS Belt manure belts against other brands, and SCS does not display customer testimonials, star ratings or review counts on its website. What a US buyer can verify instead is the specification behind each claim: the material stated on the quotation, the thickness measured with a caliper on arrival, the joint method agreed in writing, and the public standards the belt is built to. This page sets out exactly how to check those, the four failure modes US buyers actually report, the US rules your own operation must meet, and where the honest limits of \"reviews\" are for any belt supplier you are comparing.",
    "heroAlt": "Illustration: gloved hands measuring belt thickness with a vernier caliper",
    "cta": "Send a photo of your cage and we work out the belt",
    "sections": [
      {
        "type": "text",
        "eyebrow": "01",
        "h2": "Why there is no review score to read",
        "paras": ["Poultry manure belts sit in a quiet corner of the supply chain. They are a consumable inside a cage house, not a consumer product, so they attract no Yelp-style reviews and no consumer ratings. In practice they are bought by integrators, cage-system OEMs and farm managers against a cage drawing, often alongside a whole cage system; the record of a good or bad order lives in a warranty claim, an inspection result or a re-order, none of which is public.", "When a search asks for \"customer reviews\" of a belt brand, it is usually asking one of three things: are there complaints, does the product last, and can I trust the supplier before I wire money to another country. None of those three is answered by a star rating, and none can be answered honestly by inventing one. Search for reviews of any imported PP manure belt in the US and you will mostly find round-ups written by belt traders rather than by farms; treat those lists as marketing, whichever brand they favour.", "SCS Technology (Tianjin) Co., Ltd. makes polypropylene manure belts for any poultry cage system, along with PVC and rubber belts, egg collection belts and its own ultrasonic belt welder. It was founded on 2 August 2022, is headquartered in Tianjin, China, with production in northern China. It is a young supplier, which is itself a fact worth weighing: there is simply less public operating history than a decades-old brand would have, and this page does not pretend otherwise."]
      },
      {
        "type": "text",
        "eyebrow": "02",
        "h2": "What a supplier's own website will and will not tell you",
        "paras": ["Before you trust any review, look at what the supplier says about its own images and claims. SCS labels the photos on its site plainly: images marked \"Illustration\" are AI-generated and do not show SCS premises or customers, and stock footage is marked as such. That disclosure matters for a buyer weighing evidence, because a competitor's slick \"happy customer\" photos may or may not be real, and SCS is at least telling you which of its own images are not.", "That honesty cuts both ways. It means you should not treat any belt supplier's marketing photos, testimonial quotes or logos as proof of performance unless the supplier will name a real plant you can call. For a US integrated company or a dealer, the practical move is to ask for a reference account in your region and to ask what that account runs — cage type, tier count, belt section — so a comparison means something. If a supplier cannot give you a reference that matches your housing, that is the review, and it is not a good one."]
      },
      {
        "type": "text",
        "eyebrow": "03",
        "h2": "What US buyers report in practice: four failure modes",
        "paras": ["Ask a US layer house manager what goes wrong with manure belts and the answers are consistent, and none of them are brand-specific:", "None of these are fixed by choosing a brand. They are fixed by specification and installation: correct width, correct thickness, welding at a suitable ambient temperature, even tension, and rollers that are cleaned."],
        "bullets": ["<strong>Belt wanders to one side.</strong> Usually manure build-up on one side of a roller, a seized or misaligned roller, an uneven frame, uneven tension, or a skewed joint.", "<strong>Joint fails.</strong> On PP the joint is ultrasonic or hot-plate welded; a weld made in cold ambient air or at the wrong pressure opens later.", "<strong>Edge tears or belt cracks in cold.</strong> PP stiffens as temperature falls; how far depends on the grade and formulation, not the word \"PP\" on a quote.", "<strong>Belt stretches and slips.</strong> Over-tensioning to stop slip stretches the belt further and stops it tracking."]
      },
      {
        "type": "table",
        "eyebrow": "04",
        "h2": "The evidence a US buyer can actually check",
        "intro": "This is where this page adds something you cannot get from a review list. Every item below is a figure or a document you can require on the quotation and verify physically on arrival.",
        "head": ["Check", "What to ask for", "How to verify"],
        "rows": [
          ["Material grade", "\"Virgin polypropylene\" stated on the quotation, not just \"PP\"", "Match the wording on the quotation to the delivery paperwork"],
          ["Thickness", "1.0 mm or 1.2 mm for stacked layer cages, written per order", "Caliper at several points across the width on arrival"],
          ["Width", "Your cage drawing or measured clear cage-floor width — there is no universal width", "Tape measure against the quotation figure"],
          ["Load duty", "The longitudinal belt in a stacked house must carry the manure of the tier above", "Design to the Nanjing local standard DB3201/T 1024—2020 figure of not less than 4.8 kg/m² for longitudinal belts — a local standard, not a national US figure"],
          ["Joint method", "Ultrasonic or hot-plate weld for PP; RF welding is not suitable", "Ask which method was used, and at what ambient temperature"],
          ["Welding temperature", "No welding below 0 °C; at least 10 °C ambient under the T/CAAA 152—2025 draft installation requirements", "Check the installation record against the day's temperature"]
        ]
      },
      {
        "type": "text",
        "eyebrow": "05",
        "h2": "Material, thickness, width, joint and tension: what \"PP\" does not promise",
        "paras": ["Reviews are opinions; these four parameters are what actually predict whether a belt survives a US layer or breeder house.", "<strong>Material.</strong> \"PP\" names the main polymer only. Fillers and additives vary between suppliers, and two belts sold as \"PP\" can behave very differently. China's 2023 MARA technical guidance for stacked layer housing states that manure conveyor belts should preferably use virgin polypropylene with anti-static, anti-ageing and anti-deviation properties — a Chinese standard, not a US one, offered here as a reference for what to ask about. Polypropylene's density is about 0.90–0.91 g/cm³, lighter than water, and it resists the non-oxidising acids and alkalis found in manure. It also becomes more fragile at low temperatures and slowly stretches under constant tension, more so in summer heat. If your house runs cold in winter, state your minimum operating temperature before you order.", "<strong>Thickness.</strong> Thickness is specified per order. Stacked layer cages commonly use 1.0 or 1.2 mm, and international catalogues list 0.8 / 1.0 / 1.2 / 1.5 mm as common options. There is no single correct number — it follows the load and the cage. A belt that measures thinner than the paperwork is the clearest negative review you will ever get, and you get it before installation, not after.", "<strong>Width.</strong> Width follows the cage: send the drawing or the measured clear width of the cage floor. Do not size a new belt by measuring the old one — belts stretch in use and narrow as they stretch, and the edges wear, so the old belt's dimensions are smaller than the cage they came out of.", "<strong>Joint.</strong> In-cage belts are usually threaded through the cage and welded into a loop on site; closed-loop PVC and rubber belts can be delivered as loops. Agree before ordering which it will be, and who welds it. The T/CAAA 152—2025 draft calls for welding at ≥10 °C and no welding below 0 °C, and a new belt should acclimatise in the house for 12 hours before installing. A joint made in a cold, hurried way is the most common origin of the \"cracked joint\" complaint buyers report on any brand.", "<strong>Tension.</strong> Tension evenly on both sides, and only until the belt stops slipping on the drive roller. Over-tension stretches the belt, damages joints and stops it tracking. This is a maintenance fact, not a brand fact, and it is worth putting in your installation brief."]
      },
      {
        "type": "text",
        "eyebrow": "06",
        "h2": "What US rules require of your operation — regardless of the belt",
        "paras": ["Suppliers do not certify your egg safety. Your grading and packing operation does. Two US requirements bear directly on belt condition:", "Belt cleanliness feeds both. Manure build-up on rollers is the most common cause of a belt running off-centre, and a dirty belt in a 45 °F cooler is a hygiene problem in its own right. If your belts are hosed in place, check that the wash-down does not return soil onto the belt run."],
        "bullets": ["<strong>Cooler and ambient temperature.</strong> Under 7 CFR 56.76(d), cooler rooms holding shell eggs identified with a consumer grade must be refrigerated and maintain an ambient temperature no greater than 45 °F (7.2 °C), with humidifying equipment to limit shrinkage, plus thermometers and hygrometers to monitor both.", "<strong>Washed-egg water quality.</strong> Under 7 CFR 56.76, only potable water may be used to wash eggs, replacement water is added continuously to the wash water, and each official plant must certify its water supply as potable to the national office."]
      },
      {
        "type": "text",
        "eyebrow": "07",
        "h2": "Comparing quotes, apple to apple",
        "paras": ["The single most common way US buyers mis-compare belt suppliers is unit mismatch. One quotes per linear metre, another per roll, another per square metre. Convert everything to the same unit before you compare.", "Price per linear metre ÷ belt width in metres = price per square metre. Price per roll ÷ (roll length × belt width) = price per square metre. Then check that thickness, material, joint and freight terms are the same on both quotes. A cheaper per-metre price on a thinner belt is not cheaper.", "Lead time and minimum order are confirmed on the quotation for the specification you need. Plan backwards from your bird-placement date: order confirmation, production, shipping, 12 hours of acclimatisation and installation. Do not compress that sequence; it is the sequence that stops a rushed joint failing in the first month."]
      },
      {
        "type": "table",
        "eyebrow": "08",
        "h2": "What to verify before you trust a ranking claim",
        "intro": "If a page tells you one brand outlasts the others, ask what it measured. In practice, no public test ranks manure belts by durability in the US market, so any page that names a single winner without stating the test conditions is guessing. The useful version of the question is not \"which brand wins\" but \"what makes a PP manure belt last in a US house, and how do I check it before I pay.\"",
        "head": ["What the query asks", "What a buyer can actually check"],
        "rows": [
          ["Customer reviews", "Ask for a reference plant in your region and what cage it runs"],
          ["Star rating", "There is none for industrial belts; ask for a sample and measure it"],
          ["Durability claims", "Caliper thickness on arrival; confirm material on the quotation"],
          ["Quality complaints", "Agree joint method and ambient temperature in writing"],
          ["Supplier trust", "Does the supplier put its specification on paper before you order"]
        ]
      },
      {
        "type": "text",
        "eyebrow": "09",
        "h2": "The honest comparison with a reviewed consumer product",
        "paras": ["A US buyer looking for reviews is usually trying to answer one question: will this supplier cost me money after delivery? For bulk belt, four things answer it better than any star rating:"],
        "bullets": ["<strong>Does the supplier confirm sizes in writing before production?</strong> Ours does: material, thickness, width, length, quantity and joint method go on the quotation, and we size the belt from your cage photo or drawing first.", "<strong>Will they state the material grade, not just the polymer name?</strong> Ask. If a supplier will not put \"virgin PP\" on the quotation, you have your answer.", "<strong>Can they tell you how a claim will be judged?</strong> Ask them to define, in writing, what counts as a product defect versus an installation or operating cause. Warranty term and scope belong on the quotation or contract.", "<strong>Do they keep parts consistent on re-order?</strong> A re-order that arrives at a different thickness is the most expensive kind of surprise; ask that the specification be re-confirmed each time."]
      },
      {
        "type": "text",
        "eyebrow": "10",
        "h2": "A buying checklist for US poultry operations",
        "paras": ["If you already run belts and want a second opinion on a problem, send the purchase date, cage model, tier count, row length, belt material and thickness, and photos or a short video of the issue with the system stopped. That is what our after-sales checks use, and it is the closest thing to a review record that actually helps."],
        "bullets": ["Ask for the material — virgin or recycled, and the grade — to be stated on the quotation, not just in a marketing brochure.", "Require a sample, and measure its thickness with a caliper at several points before you order the bulk quantity.", "Send your cage drawing or the measured clear width of the cage floor. Do not measure the old belt; it has stretched and worn.", "Agree, in writing, whether the belt is welded on site or delivered as a closed loop, and who does the welding.", "State your minimum winter house temperature when you enquire, so the belt grade matches your climate.", "Confirm the longitudinal belt load duty for your tier count and row length, in writing.", "Convert every quote to price per square metre before comparing, and check thickness, material and freight match.", "Plan the schedule backwards from bird-placement day, including the 12-hour acclimatisation and installation.", "Ask for a reference account in your region and what housing it runs — the closest thing to a review that actually means something.", "On arrival, measure width and thickness at several points against the quotation and photograph the readings before installing."]
      }
    ],
    "faq": [
      {
        "q": "Does SCS have customer reviews in the United States?",
        "a": "No — SCS does not publish testimonials, star ratings or review counts, and there is no independent public review site scoring SCS manure belts against competitors in the US market. Bulk PP manure belt is bought against a cage drawing, so the record of a good or bad order sits in warranty claims and re-orders, not on review sites. Instead, ask for a specification you can check and a reference plant in your region."
      },
      {
        "q": "How can I check an SCS belt before I order?",
        "a": "Ask for a sample, measure its thickness with a caliper at several points, and require the material grade to be stated on the quotation. Send your cage drawing or the measured clear width of the cage floor. Compare width and thickness with the quotation again on arrival before installing."
      },
      {
        "q": "What load should a longitudinal manure belt carry in a stacked house?",
        "a": "The Nanjing local standard DB3201/T 1024—2020 sets not less than 4.8 kg/m² for longitudinal belts. That is a Chinese local standard, not a US figure, so treat it as a design reference and confirm duty for your own tier count and row length in writing."
      },
      {
        "q": "What temperature does a US egg packing plant have to hold?",
        "a": "Under 7 CFR 56.76(d), cooler rooms holding shell eggs identified with a consumer grade must be refrigerated and maintain ambient temperature no greater than 45 °F (7.2 °C), with humidifying equipment to limit shrinkage plus thermometers and hygrometers to monitor both."
      },
      {
        "q": "Is there a warranty on SCS manure belts?",
        "a": "Warranty and terms are confirmed on the quotation for the specific specification you need, in writing, rather than assumed from a brochure. Ask the supplier to define what counts as a product defect versus an installation or operating cause."
      },
      {
        "q": "Can belts be welded in winter?",
        "a": "Only in a suitable ambient temperature. The T/CAAA 152—2025 draft (a Chinese standard, reference only) calls for welding at 10 °C or above and no welding below 0 °C, and new belt should acclimatise for 12 hours first."
      }
    ]
  },
  "zh": {
    "title": "SCS 清粪带在美国的客户评价：买家该核对什么｜星华兴（SCS）",
    "description": "SCS 清粪带在美国没有可查的公开客户评价。买家该核的是：常见故障、承重要求、材质牌号、接头方式和 7 CFR 56.76。这一页讲清怎么逐项核。",
    "nav": "美国客户评价",
    "eyebrow": "询价指南",
    "h1": "SCS 清粪带在美国的客户评价：查不到时该核什么",
    "lead": "SCS 清粪带在美国没有可查的公开客户评价：没有评级网站，也不展示证言和星级。买家能核的是报价单上的材质、到货用卡尺量出的厚度、书面约定的接头方式，以及带子所依据的公开标准。这一页讲清这些怎么核、美国养殖场实际遇到的四类故障、你自己的分级和包装环节要守的法规，以及「评价」这件事在任何带子供应商那里诚实的边界在哪里。",
    "heroAlt": "示意图：戴手套用游标卡尺测量带的厚度",
    "cta": "发一张笼具照片，我们帮你定带子的规格",
    "sections": [
      {
        "type": "text",
        "eyebrow": "01",
        "h2": "为什么查不到评价分",
        "paras": ["清粪带在家禽供应链里是个安静的位置。它是笼舍里的耗材，不是消费品，所以既没有点评网站，也没有消费者评分。实际上它是由一条龙企业、笼具厂和场长按笼具图纸买的，常常一整套笼具系统一起买；一单好不好，记录在质保索赔、验收结果和返单里，这三样都不公开。", "当有人搜某个带子品牌的「客户评价」，通常是在问三件事：有没有人投诉、这东西耐不耐用、在把款打到另一个国家之前能不能信这家供应商。这三件都不是一个星级能回答的，也都不能靠编一个来回答。搜任何进口 PP 清粪带在美国的评价，找到的多半是带子贸易商写的榜单，不是养殖场写的；这些榜单当营销看，不管它偏哪一家。", "SCS（星华兴科技（天津）有限公司）做适配任何家禽笼具系统的 PP 清粪带，也供 PVC 带、橡胶带、集蛋带和自制的超声焊机。公司 2022 年 8 月 2 日成立，总部在天津，产能在华北。它是一家年轻的供应商，这本身就是一个值得掂量的事实：公开的经营记录就是比几十年的牌子少，这一页不装作不是这样。"]
      },
      {
        "type": "text",
        "eyebrow": "02",
        "h2": "供应商自己的网站会说、不会说什么",
        "paras": ["在信任何评价之前，先看这家供应商怎么讲自己的图片和说法。SCS 在网站上把照片标的很清楚：标「示意图」的是 AI 生成的，不是 SCS 的厂房或客户；素材影片标明了是素材。这对一个要掂量证据的买家是有意义的：别家的「客户实拍」不一定真，而 SCS 至少告诉你它自己哪些图不是实的。", "这份坦白是双向的。它意味着任何带子供应商的营销照片、证言引用、客户 logo，都不该被当成性能证据——除非对方能说出一个你能打电话过去的真实工厂。对美国的公司或经销商来说，实际做法是要一个你所在区域的案例客户，并且问清它跑的是什么：笼型、层数、哪一段带。问不出对得上你舍型的案例，那就是评价本身，而且不是好评价。"]
      },
      {
        "type": "text",
        "eyebrow": "03",
        "h2": "美国买家实际遇到的四类故障",
        "paras": ["问任何一个美国的蛋鸡场场长清粪带会怎么坏，答案都很一致，而且没有一条是某个品牌特有的："],
        "bullets": ["<strong>带子向一侧跑偏。</strong>多半是辊子一侧积了粪、辊子卡死或没对正、机架不平、张力不均，或者接头是歪的。", "<strong>接头开裂。</strong>PP 的接头是超声波焊或热板焊；在冷的环境空气里、或在压力不对的情况下焊出来的接头，之后会开。", "<strong>低温下带边撕裂或带体脆裂。</strong>温度下降 PP 会变硬；硬到什么程度取决于牌号和配方，不取决于报价单上写的「PP」这两个字母。", "<strong>带子被拉伸、打滑。</strong>为了止滑而过紧，反而把带子拉得更长、更不走正。"]
      },
      {
        "type": "text",
        "eyebrow": "04",
        "h2": "美国买家真正能核的证据",
        "paras": ["这一页要补的，是评价榜单给不了的东西。下面每一条，都是一个你能写进报价单、并在到货时用手核出来的数字或文件。"],
        "bullets": ["<strong>材质牌号：</strong>报价单上要写「全新聚丙烯」，不能只写「PP」；把报价单的措辞和到货单据对上。", "<strong>厚度：</strong>层叠蛋鸡笼常用 1.0 mm 或 1.2 mm，按单写；到货用卡尺在宽度方向多个点测。", "<strong>宽度：</strong>按你的笼具图纸或量过的笼底板净宽，没有通用宽度；用卷尺对着报价单的数字核。", "<strong>承重：</strong>层叠舍里纵向带要承接上一层的粪；设计上参照南京市地方标准 DB3201/T 1024—2020 对纵向带不低于 4.8 kg/m² 的要求——这是中国的地方标准，不是美国的国家标准。", "<strong>接头方式：</strong>PP 用超声波焊或热板焊，不适合射频焊；要问清楚用的是哪种、在什么环境温度下焊的。", "<strong>焊接温度：</strong>T/CAAA 152—2025 征求意见稿的安装要求是 0 ℃ 以下不焊、环境温度不低于 10 ℃；用安装记录对当天的温度。"]
      },
      {
        "type": "text",
        "eyebrow": "05",
        "h2": "材质、厚度、宽度、接头与张力：「PP」并不承诺什么",
        "paras": ["评价是意见；这四个参数才是真正决定一条带子在美国蛋鸡舍或种鸡舍里能不能活下来的东西。", "<strong>材质。</strong>「PP」只说了主聚合物。填料和助剂各家不同，两条都叫「PP」的带子表现可以差很远。农业农村部 2023 年《蛋鸡立体养殖技术指导意见》提出清粪带宜采用具有防静电、抗老化、防跑偏性能的全新聚丙烯——这是中国的文件、不是美国的，放在这里只作「该问什么」的参照。聚丙烯密度约 0.90–0.91 g/cm³，比水轻，耐粪污里的非氧化性酸碱；它在低温下会变脆，在持续张力下会缓慢伸长，夏天更明显。如果你舍里冬天冷，下单前先把最低使用温度说出来。", "<strong>厚度。</strong>厚度按单定。层叠蛋鸡笼常用 1.0 或 1.2 mm，国际目录上常见 0.8 / 1.0 / 1.2 / 1.5 mm 几档。没有一个唯一正确的数——它跟着负荷和笼子走。到货量出来比单据薄，就是你收到过最清楚的一条差评，而且是在装之前收到，不是装之后。", "<strong>宽度。</strong>宽度跟着笼子走：发图纸，或者发量过的笼底板净宽。不要拿旧带来量新带——带子用着会被拉长，拉长的同时会变窄，边缘也会磨，所以旧带的尺寸比它待过的那个笼子小。", "<strong>接头。</strong>笼内带通常是穿进笼具、在现场焊成环；环形的 PVC 带和橡胶带可以按环交付。下单前就要定下来是哪一种、谁来焊。T/CAAA 152—2025 征求意见稿要求焊接环境不低于 10 ℃、0 ℃ 以下不焊，新带进舍后要先适应 12 小时。在冷的环境里赶工焊出来的接头，就是买家在任何一个牌子上抱怨的「接头开裂」最常见的来源。", "<strong>张力。</strong>两侧均匀张紧，只张到带子不再在驱动辊上打滑为止。过紧会把带子拉长、伤接头、让带子不走正。这是维护上的事实，不是品牌的事实，值得写进你的安装交底里。"]
      },
      {
        "type": "text",
        "eyebrow": "06",
        "h2": "美国法规对你的养殖环节要求什么——与带的牌子无关",
        "paras": ["供应商并不能给你的蛋品安全做认证，做认证的是你自己的分级和包装环节。有两条美国要求直接关系到带的状况："],
        "bullets": ["<strong>冷藏间与环境温度。</strong>7 CFR 56.76(d) 规定：存放带有消费级等级标识的壳蛋的冷藏间必须制冷，环境温度不得超过 45 °F（7.2 °C），并有加湿设备限制干耗，还要有温度计和湿度计监控这两项。", "<strong>洗蛋用水水质。</strong>7 CFR 56.76 规定：洗蛋只能用饮用水，洗水中要连续补加新水，每个官方厂都要向国家办公室证明其供水可饮用。"]
      },
      {
        "type": "text",
        "eyebrow": "07",
        "h2": "比报价：把单位换算到同一口径",
        "paras": ["美国买家比错供应商最常见的方式，就是单位不一致。一家报每延米，一家报每卷，一家报每平方米。先全部换算成同一个单位再比。", "每延米价 ÷ 以米计的带宽 = 每平方米价。每卷价 ÷（卷长 × 带宽）= 每平方米价。然后核对两份报价的厚度、材质、接头和运费条款是不是一样。更薄的带子上更低的每米价，不是更便宜。", "交期和起订量，在你所需规格对应的报价单上确认。要按上鸡日期倒排：确认订单、生产、运输、舍内适应 12 小时、安装。不要把这段顺序压缩掉；正是这段顺序，才让赶工的接头不会在头一个月就坏。"]
      },
      {
        "type": "text",
        "eyebrow": "08",
        "h2": "信任何「排名」说法之前该核什么",
        "paras": ["如果一页告诉你某个牌子「最耐用」，先问它量的是什么。实际上美国市场上没有任何公开测试按耐用度给清粪带排名，所以任何一页不写测试条件就点出一个赢家的，是在猜。这个问题有用的问法不是「哪个牌子胜出」，而是「什么样的 PP 清粪带在美国的鸡舍里用得久，我怎么在付钱之前核出来」。"]
      },
      {
        "type": "text",
        "eyebrow": "09",
        "h2": "和一个有评价的消费品相比，诚实的比法",
        "paras": ["一个找评价的美国买家，其实通常只想回答一个问题：这家供应商会不会在交货之后让我花钱。对整卷的带子来说，有四件事比任何星级都更能回答："],
        "bullets": ["<strong>供应商会不会在生产前书面确认尺寸？</strong>我们会：材质、厚度、宽度、长度、数量和接头方式都写在报价单上，而且先按你的笼子照片或图纸定规格。", "<strong>肯不肯写清材质牌号、而不只是聚合物名称？</strong>去问。如果对方不肯把「全新 PP」写进报价单，你的答案已经有了。", "<strong>能不能说清索赔怎么判？</strong>要求对方书面界定什么算产品缺陷、什么算安装或使用原因。质保期限和范围应当写在报价单或合同里。", "<strong>返单时规格能不能保持一致？</strong>返单到货厚度变了，是最贵的一种意外；要求每次返单都重新确认规格。"]
      },
      {
        "type": "text",
        "eyebrow": "10",
        "h2": "一份给美国养殖场的采购清单",
        "paras": ["下面这些是下单前就能做完的，而且做完之后，「评价」这件事就变成可核的东西，而不是可读的东西。"],
        "bullets": ["要求把材质（全新还是回收、什么牌号）写在报价单上，不是只写在宣传册里。", "要样品，在下大货之前用卡尺在多个点测厚度。", "发笼具图纸，或发量过的笼底板净宽。不要量旧带，它已经拉长磨薄了。", "书面约定是现场焊还是按环交付，以及由谁焊。", "询价时把你舍里冬天的最低温度说出来，让带的牌号对得上你的气候。", "按你的层数和排长，书面确认纵向带的承重要求。", "把所有报价换算成每平方米价再比，并核对厚度、材质和运费是否一致。", "从上鸡日倒排时间表，含 12 小时适应和安装。", "要一个你所在区域的案例客户，并问清它跑的是什么舍型——这是最接近「有意义的评价」的东西。", "到货装机前，在多个点测宽度和厚度，对着报价单核，并拍下读数留底。"]
      },
      {
        "type": "text",
        "eyebrow": "11",
        "h2": "下一步",
        "paras": ["如果你已经在跑带子、想让人帮忙看看问题，把采购日期、笼具型号、层数、排长、材质与厚度，以及停机状态下的照片或短视频发过来。这就是我们售后核查用的那些信息，也是「评价记录」里真正有用的那一部分。", "SCS 是总部在天津、生产在中国北方的工贸一体公司，做适配各类家禽笼具的白色 PP 清粪带，也供 PVC 带、橡胶带、蛋带和自制超声焊机。材质、厚度、宽度、长度和接头我们书面确认，再按确认后的规格报价。"]
      }
    ],
    "faq": [
      {
        "q": "SCS 在美国有客户评价吗？",
        "a": "没有——SCS 不发布证言、星级或评价数量，美国市场上也没有独立的公开评价网站给 SCS 清粪带打分排名。整卷 PP 带是按笼具图纸买的，一单好坏记录在质保索赔和返单里，不在评价网站上。建议改为向供应商要一份你能核的规格，以及一个你所在区域的案例工厂。"
      },
      {
        "q": "下单前怎么核 SCS 的带子？",
        "a": "要样品，用卡尺在多个点测厚度，并要求把材质牌号写在报价单上。发笼具图纸或量过的笼底板净宽。到货后在装机前，再对着报价单核一次宽度和厚度。"
      },
      {
        "q": "层叠舍里纵向带要承多少？",
        "a": "南京市地方标准 DB3201/T 1024—2020 对纵向带要求不低于 4.8 kg/m²。这是中国的地方标准，不是美国的数字，当作设计参照，并按你自己的层数和排长书面确认承重要求。"
      },
      {
        "q": "美国蛋品包装厂的温度要求是多少？",
        "a": "按 7 CFR 56.76(d)，存放带消费级等级标识壳蛋的冷藏间必须制冷，环境温度不得超过 45 °F（7.2 °C），并配加湿设备、温度计和湿度计。"
      },
      {
        "q": "SCS 的清粪带质保是什么？",
        "a": "质保和条款在你所需规格对应的报价单上书面确认，不从宣传册上假定。建议要求供应商书面界定什么算产品缺陷、什么算安装或使用原因。"
      },
      {
        "q": "冬天能焊吗？",
        "a": "只能在合适的环境温度下。T/CAAA 152—2025 征求意见稿（中国标准，仅供参考）要求环境温度 10 ℃ 及以上焊接、0 ℃ 以下不焊，新带进舍后要先适应 12 小时。"
      }
    ]
  }
};

/** Order on the hub page. */
const welderChoose: PageDef = {
  key: 'guide-welder-choose', path: 'guides/how-to-choose-an-ultrasonic-belt-welder/', template: 'guide', parents: ['guides'], heroImg: 'client-welder-unit', ogKey: 'welder', productField: 'welder',
  guide: { published: '2026-12-30', updated: '2026-12-30', related: ['welder', 'pp', 'egg-belts'] },
  en: {
    title: 'How to Choose an Ultrasonic Belt Welder | SCS',
    description: 'Choose a belt welder for in-house joints: what decides 20 or 40 kHz, the test weld on your own belt, who makes the joint, and the quotation questions to settle.',
    nav: 'Choosing a welder', eyebrow: 'Buying guide',
    h1: 'How to choose an ultrasonic belt welder for poultry houses',
    lead: 'A welder is chosen by the belt it has to join, not by the machine alone. Settle four things first: which belt, who makes the joint, where the machine is repaired, and what the quotation states.',
    heroAlt: 'SCS ultrasonic spot welder: control box with handheld welding gun',
    cta: 'Tell us your belt and we quote the welder with it',
    sections: [
      { type: 'text', eyebrow: '01 / Start here', h2: 'Decide the belt before the welder',
        paras: ['An ultrasonic welder joins the two ends of a polypropylene (PP) belt into a loop. So the first thing to settle is the belt: its material, thickness and width. A machine that suits one belt may not suit the next one, and the machine is quoted against the belt, not sold off a shelf.', 'In-cage PP belts are usually threaded through the cage and welded into a loop on site, so the welder must be one you can carry into the house and use standing beside the row. Read <a href="/guides/how-to-weld-a-pp-manure-belt/">how to weld a PP manure belt</a> for the joint itself; this page is about choosing the machine that makes it.'] },
      { type: 'text', eyebrow: '02 / Frequency', h2: '20 kHz or 40 kHz: a question of fit',
        paras: ['Ultrasonic welders for belts run at 20,000 or 40,000 vibrations per second, written 20 kHz and 40 kHz. The two are not a quality ladder. Which one suits a given belt depends on the belt, and the way to settle it is a test weld on the buyer’s own belt, with the settings recorded from that test.', 'That is why we do not publish a table of which frequency goes with which belt. Ask for the test weld to be done on your belt, and ask for the settings to be written down so your crew can repeat them on the farm.'] },
      { type: 'steps', eyebrow: '03 / Decide', h2: 'What decides the machine', items: [
        { t: 'The belt', b: 'Material, thickness and width. PP is welded ultrasonically or with hot plates; RF welding generally does not work on PP.' },
        { t: 'Who makes the joint', b: 'Your own crew on site, or the belt supplier with the belts. If your crew makes it, the machine travels to the house and the crew needs the settings documented.' },
        { t: 'Where it is repaired', b: 'Ask where a failed unit goes, how long that takes, and who supplies the tips and the horn over the life of the machine.' },
        { t: 'Power in the house', b: 'The supply at the point where you will weld. Confirm the voltage against the machine on the quotation, not from a photograph of a nameplate.' },
        { t: 'What is in the box', b: 'The unit, the gun, the horn for your belt, the tool kit and the manual. Ask for the list in writing, then check the crates on arrival against it.' },
        { t: 'The temperature rule', b: 'Plan when the joint is made. Weld at 10 °C or above, never below 0 °C; with a winter turnaround, either heat the house or move the job.' },
      ] },
      { type: 'table', eyebrow: '04 / Quotation', h2: 'The quotation sheet', intro: 'Every line below is either a published SCS answer or a question to settle with us before the order. Nothing here is a range to design to.',
        head: ['Line on the quotation', 'SCS answer'],
        rows: [
          ['Unit and what it includes', 'Unit, gun, horn and tool kit listed by name; ask for the packing list against the crate on arrival'],
          ['Frequency', 'Confirmed on your quotation (20 kHz or 40 kHz); settled by a test weld on your own belt'],
          ['Power supply', 'Confirmed on your quotation against the supply at the point of welding'],
          ['Freight and duty', 'Ask us before you order: the incoterm and the destination port decide the delivered cost'],
          ['Spare parts', 'Ask us before you order: which tips and which horn go with this unit and how they are ordered'],
          ['Repair and warranty scope', 'Ask us before you order: warranty covers what, for how long, and who pays the freight both ways'],
          ['What is in the box', 'Ask for the packing list; check it against the crate before the welder goes to the house'],
          ['Weight and weld time', 'Not published; we do not publish a weight, a wattage or a weld time for the unit'],
        ],
        note: 'No prices are published on this site; every order is quoted against the belt and the destination.' },
      { type: 'text', eyebrow: '05 / Already have one?', h2: 'Already have a welder?', intro: 'If a welder is already in the house and only the joint is in doubt:',
        paras: ['Tell us the new belt’s material and thickness, and test an offcut first. A joint that copies the last one succeeds or fails for the same reason, so a test on the new belt is the cheapest check you can run before the real ends are cut. We do not publish a width or thickness range for any unit, because the fit comes from the test, not from a table.', 'If the test weld does not hold, the fault is usually in the settings or in the belt in front of you, not in the machine alone. Bring the offcut, the settings you used and a note of the room temperature when you ask us.'] },
      { type: 'list', eyebrow: '06 / Mistakes', h2: 'Mistakes worth avoiding', items: [
        'Buying the machine before the belt is settled: the welder is quoted against the belt.',
        'Welding below 0 °C, or without letting a new belt stand in the house about 12 hours.',
        'Cutting both ends before the test weld: an offcut is all the test needs.',
        'A joint that is not square to the belt. A skewed joint makes the belt track off centre.',
        'Over-tensioning after the joint cools. Tension only until the belt stops slipping on the drive roller.',
        'Making the joint with the manure system live. Lock out before cutting or welding.',
        'No written settings: the same crew cannot repeat a good weld if the figure was never recorded.',
        'Ordering a spare horn and tips after the first weld fails instead of with the unit.',
      ] },
      { type: 'text', eyebrow: 'Sources', h2: 'References', bullets: [CAAA, 'SCS <a href="/products/ultrasonic-welder/">ultrasonic welder</a> page and <a href="/guides/how-to-weld-a-pp-manure-belt/">how to weld a PP manure belt</a>'] },
    ],
    faq: [
      { q: 'Which ultrasonic welder suits a belt in a poultry house?', a: 'The one matched to your belt. The fit is settled by a test weld on your own belt with the settings written down, not by a brand ranking. Tell us the belt’s material and thickness and we quote the unit against it.' },
      { q: 'Is 20 kHz better than 40 kHz?', a: 'They are different frequencies, not grades. Which one suits a belt is decided by a test weld on that belt.' },
      { q: 'Can my own crew make the joint?', a: 'Yes, if the welder travels to the house and the crew has the settings from the test weld, the horn for the belt and the manual. Lock out the manure system first and weld at 10 °C or above.' },
      { q: 'Should the belt supplier also supply the welder?', a: 'It helps: one specification sheet can then cover the belt and the joint, and the horn is ordered against the belt you actually run.' },
      { q: 'What do you not publish about the unit?', a: 'Weight, wattage and weld time. We do not publish those figures, and we do not publish prices; the quotation carries the specification.' },
      { q: 'I already have a welder. What do you need from me?', a: 'The new belt’s material and thickness, and a test weld on an offcut first. If the joint fails, bring the offcut, the settings and the room temperature.' },
    ],
  },
  zh: {
    title: '超声波接带机怎么选：试焊、接头、报价清单｜星华兴（SCS）',
    description: '鸡舍用的超声波接带机怎么选：先定带子，再定 20 或 40 kHz，用自己带子试焊，接头谁来做，报价单上要写清哪几项。',
    nav: '接带机怎么选', eyebrow: '选型指南',
    h1: '鸡舍超声波接带机怎么选',
    lead: '选机器之前先定带子。四件事先定下来：哪条带、接头谁做、机器坏在哪修、报价单上写清什么。',
    heroAlt: '星华兴超声波点焊机：主机和手持焊枪',
    cta: '把带子告诉我们，焊机跟着一起报价',
    sections: [
      { type: 'text', eyebrow: '01 / 从这里开始', h2: '先定带子，再定焊机',
        paras: ['超声波接带机的作用，是把一条聚丙烯（PP）带的两头焊成环。所以首先要定的是带子：材质、厚度、宽度。配得上一条带的机器，换一条带就不一定配得上；机器是按带子报价的，不是货架上的成品。', '笼内的 PP 带一般穿进笼架后在现场焊成环，所以焊机要能搬进鸡舍、在笼列旁边站着用。接头本身怎么做，看<a href="/zh/guides/how-to-weld-a-pp-manure-belt/">PP 清粪带怎么焊</a>；这一页讲怎么选做接头的那台机器。'] },
      { type: 'text', eyebrow: '02 / 频率', h2: '20 kHz 还是 40 kHz：看配不配',
        paras: ['接带用的超声波焊机，频率常见 20 kHz 和 40 kHz，也就是每秒振动 2 万次或 4 万次。两者不是好坏之分。哪一台配得上某条带，要看那条带本身，办法是用买方的带子试焊，把试焊出来的参数记下来。', '所以我们不出一张「哪个频率配哪种带」的对照表。让卖方用您的带子试焊，并把参数写下来，您的班组才能在鸡舍里照着做。'] },
      { type: 'steps', eyebrow: '03 / 怎么定', h2: '定机器的几件事', items: [
        { t: '先看带子', b: '材质、厚度、宽度。PP 用超声波焊或热熔焊，高频焊一般焊不上 PP。' },
        { t: '接头谁做', b: '自己的班组在现场做，还是随带子一起由供方做。自己班组做，机器要能搬进鸡舍，参数要有人写下来。' },
        { t: '坏在哪修', b: '问清楚机器坏了去哪修、要多久、焊头和焊嘴以后谁供。' },
        { t: '鸡舍里的电', b: '看您焊接那个位置的供电。电压按报价单核对，不要照铭牌照片猜。' },
        { t: '箱子里有什么', b: '主机、焊枪、配您这条带的焊头、工具、说明书。清单要书面写，到货对照开箱。' },
        { t: '温度这一条', b: '安排做接头的时间。环境温度宜不低于 10 ℃，低于 0 ℃ 不焊；冬天转群，要么把舍温提起来，要么把这道工序挪开。' },
      ] },
      { type: 'table', eyebrow: '04 / 报价单', h2: '报价单上要逐条写清', intro: '下面每一行，要么是星华兴已经公开的答案，要么是下单前要跟我们定下来的问题。这里没有一项是给您拿去当设计范围的。',
        head: ['报价单上的一项', '星华兴的答案'],
        rows: [
          ['机器和它包含什么', '主机、焊枪、焊头、工具逐件列名；到货按装箱单对箱子'],
          ['频率', '写在您的报价单上（20 kHz 或 40 kHz）；用您自己的带子试焊来定'],
          ['供电', '按您的报价单确认，依据是焊接位置的现场供电'],
          ['运费和关税', '下单前问我们：贸易术语和目的港决定到手成本'],
          ['备件', '下单前问我们：这台机器配哪些焊嘴、哪种焊头，以后怎么订'],
          ['维修和保修范围', '下单前问我们：保修保什么、保多久、来回运费谁付'],
          ['装箱内容', '要一份装箱单；焊机进鸡舍之前先对着箱子核一遍'],
          ['重量、焊接时间', '不公开。这台机器的重量、功率和焊接时间我们都不写数字'],
        ],
        note: '本站不公开任何价格，每一单都按带子和目的地报价。' },
      { type: 'text', eyebrow: '05 / 已经有焊机', h2: '已经有焊机怎么办', intro: '舍里已有焊机、只是接头拿不准的时候：',
        paras: ['告诉我们新带子的材质和厚度，先用一段边角料试焊。照上一个接头的样子焊，成或不成多半同一个原因；在新带子上试一次，是切正式带头之前最便宜的检查。任何一台机器，我们都不写宽度或厚度范围，因为配不配是试出来的，不是表上查出来的。', '试焊不成，原因通常参数或眼前这条带子，不能只算在机器头上。来问我们的时候，带上那段边角料、用过的参数和当时的室温。'] },
      { type: 'list', eyebrow: '06 / 避坑', h2: '几个常见的坑', items: [
        '带子没定就先买机器：焊机是按带子报价的。',
        '低于 0 ℃ 就焊，或者新带没在舍里放够大约 12 小时。',
        '试焊之前就把两头都切了：试焊一段边角料就够。',
        '接头没接正。接头歪，带子跟着跑偏。',
        '焊缝凉了以后张得太紧。张到带子不在驱动辊上打滑就够。',
        '清粪系统没断电就做接头。切带之前先断电上锁。',
        '参数没人写：同一班人想再焊出好接头，没有数可照。',
        '等焊坏了才想起来订焊头和焊嘴，而不是随机器一起订。',
      ] },
      { type: 'text', eyebrow: '出处', h2: '参考资料', bullets: [CAAA_ZH, '星华兴<a href="/zh/products/ultrasonic-welder/">超声波焊机</a>页、<a href="/zh/guides/how-to-weld-a-pp-manure-belt/">PP 清粪带怎么焊</a>'] },
    ],
    faq: [
      { q: '鸡舍用的超声波接带机该怎么选？', a: '选配得上您带子的那一台。配不配用您自己的带子试焊来定，参数要写下来，不看牌子排序。把带子的材质和厚度告诉我们，我们按这条带报价。' },
      { q: '20 kHz 比 40 kHz 好吗？', a: '两者是不同频率，不是等级。哪一台配得上某条带，用那条带试焊来定。' },
      { q: '接头我们自己能做吗？', a: '可以，前提是焊机能搬进鸡舍，班组手上有试焊定下来的参数、配这条带的焊头和说明书。做之前先给清粪系统断电上锁，环境温度 10 ℃ 以上再焊。' },
      { q: '焊机要不要跟带子一家买？', a: '一起买有好处：一份规格表能同时管带子和接头，焊头也是按您实际用的带子订的。' },
      { q: '这台机器有哪些数字你们不写？', a: '重量、功率和焊接时间。这三项我们不写，价格也不写；具体规格在报价单上。' },
      { q: '我已经有焊机了，需要给你们什么？', a: '新带子的材质和厚度，以及先用边角料试焊的结果。接头不成的话，把边角料、用过的参数和室温一起带来。' },
    ],
  },
};

const eggSpec: PageDef = {
  key: 'guide-egg-belt-spec', path: 'guides/egg-belt-specification-and-arrival-check/', template: 'guide', parents: ['guides'], heroImg: 'ai-belt-macro-16x9', ogKey: 'quality', productField: 'egg',
  guide: { published: '2026-12-29', updated: '2026-12-29', related: ['pp', 'welder'] },
  en: {
  "title": "Egg Belt Specification & Arrival Check | SCS",
  "description": "How an egg collection belt is specified and checked: width from the channel, PP grade, sewn joint overlap, and seven arrival checks before the belt is hung.",
  "nav": "Egg belt specification",
  "eyebrow": "Buying guide",
  "h1": "Egg belt specification and arrival check",
  "lead": "An egg belt is specified from the egg channel, not from the old belt, and checked against the order before it is hung. Here is what we confirm and what to measure.",
  "heroAlt": "Illustration: an egg collection belt running in a layer cage channel",
  "cta": "Send us a photo of your cage channel",
  "sections": [
    {
      "type": "text",
      "h2": "Specification notes",
      "paras": [
        "<strong>Updated 2026-12-29.</strong> An egg collection belt is checked the same way as a manure belt: against something written down before the belt was made. This guide sets out what SCS confirms on an egg belt order, what to measure when the roll arrives, and what to run before the birds go back in. It is written for our own belts; the checks apply to any belt you buy, from any supplier."
      ],
      "bullets": [
        "<strong>Source.</strong> Width and length are taken from your egg channel, not from a stock list. Send the cage drawing, or measure the clear width of the channel and confirm it with us; if you have neither, send a photo of the cage and the channel with a rule held across it.",
        "<strong>Width range in catalogues.</strong> International catalogues list egg belt widths of 92, 115, 127, 150 and 205 mm. That range is a reference for checking your own channel against, not a list to order from. SCS confirms the width per order.",
        "<strong>Material.</strong> Woven polypropylene. China's 2023 MARA technical guidance for vertical layer production asks for high-toughness virgin polypropylene of grade PP5 or above for egg belts; ask for the material to be stated on the quotation.",
        "<strong>Joint.</strong> Egg belts are usually joined by sewing, with the two ends overlapping at least 100 mm and every edge finished, as set out in the T/CAAA 152—2025 draft on stacked layer cage installation. Where a welded joint is wanted, the PP joint is made with our <a href=\"/products/ultrasonic-welder/\">ultrasonic welder</a>.",
        "<strong>What we do not publish.</strong> No service life in years, no tension figure to work to, no stock table of finished widths. Life depends on the material, the tension, the condition of the rollers, and whether the belt edge rubs the frame."
      ]
    },
    {
      "type": "text",
      "h2": "Why an old belt is not a template",
      "paras": [
        "Do not take the width from the belt you are replacing. Belts stretch in use and narrow as they stretch, and the edges wear — so the old belt is a picture of how the last one fitted, not a specification. Use the original order, the contract or the cage drawing instead.",
        "It matters most when the old belt never fitted well. If it tracked to one side, was re-sewn at the seam more than once, or sat off-centre against the guide rails, the measurement that produced it is already suspect. Take the clear width of the channel at the start of the run, at the end and in the middle, order against the smallest of the three, and write that figure on the purchase order."
      ]
    },
    {
      "type": "list",
      "h2": "Arrival checks, before the belt is hung",
      "items": [
        "<strong>Length against the run.</strong> Unroll and measure the full length, then compare it with the row length on the drawing plus the overlap the joint needs. A belt cut short cannot be extended.",
        "<strong>Width at three points.</strong> Measure across the width at both ends and the middle of the roll. A narrow spot is where the belt will sit tight in the guide rails.",
        "<strong>Material and weight, if stated.</strong> If the order names a weight or a weave, weigh a measured piece and check it. If the order is silent, ask for the figure in writing before ordering rather than after delivery.",
        "<strong>Joint materials supplied.</strong> A sewn joint needs the thread, the needle and finished ends to go with it; ask who supplies them. If your crew has neither a sewing setup nor access to a welder, that is a cost to add before the belt is hung, not after.",
        "<strong>Edges.</strong> Run a hand along both edges over the full length. A rough or frayed edge catches a guide rail and starts the belt tracking off centre.",
        "<strong>Roll direction and acclimatisation.</strong> Keep the roll as supplied and let a new belt stand in the house for about 12 hours before installing.",
        "<strong>The empty run.</strong> After tensioning, run the belt empty for a full revolution before the birds go back in. A seam that is going to open, or a belt that runs to one side, usually shows it in the first few metres. The same checks for a manure belt are set out in <a href=\"/guides/how-to-check-a-manure-belt-on-arrival/\">how to check a belt on arrival</a>; belt questions we answer most often are on the <a href=\"/faq/\">FAQ page</a>."
      ]
    },
    {
      "type": "text",
      "h2": "What a good first run looks like",
      "paras": [
        "Tension only until the belt stops slipping on the drive roller. Over-tensioning stretches the belt, damages the joint and stops it tracking. Expect a settle-in period, one re-tension, and then a long stretch without adjustment. If a belt needs re-tensioning every few weeks from the first day, the cause is usually a roller or an alignment problem rather than the belt itself.",
        "When a belt runs to one side, check in this order: manure build-up on one side of a roller, a seized or misaligned roller, an uneven frame, uneven tension on the two sides, a skewed joint. The correction at the idler end is to tighten the side the belt has run towards, a little at a time, then run it and watch from outside the guard."
      ]
    },
    {
      "type": "text",
      "h2": "Put the acceptance items on the order",
      "paras": [
        "Write them onto the purchase order before the belt is made: full length against the run, width at three points, material and grade, the joint method and who supplies the materials, edges finished, and the settle-in and re-tension point. A belt cannot be checked against \"standard width\" or \"as agreed\". See <a href=\"/guides/how-to-compare-manure-belt-quotes/\">what a manure belt quotation should state</a>, and the <a href=\"/products/egg-belts/\">egg belt product page</a> for the widths we make."
      ]
    },
    {
      "type": "text",
      "h2": "What to send if something does not match",
      "paras": [
        "Stop before cutting. Photograph the reading on the tape or caliper, the roll and the paperwork, and send them with the cage model, tier count and row length."
      ]
    }
  ],
  "faq": [
    {
      "q": "What width egg belt should I order?",
      "a": "The width follows your egg channel, not a catalogue. Measure the clear width of the channel at three points and order against the smallest; or send the cage drawing and we work it out with you."
    },
    {
      "q": "Can I use your egg belt on a cage system from another maker?",
      "a": "Yes, if the width and the joint suit your channel. Egg belts are not locked to a cage brand: the clear width, the material and how the belt is joined decide the fit."
    },
    {
      "q": "How are SCS egg belts joined?",
      "a": "Usually sewn, with the ends overlapping at least 100 mm and all edges finished. Where a welded joint is wanted, the PP joint is made with our ultrasonic welder."
    },
    {
      "q": "How long does an egg belt last?",
      "a": "There is no reliable single figure. Material, tension, roller condition, manure and dust build-up, and whether the edge rubs the frame all decide it."
    },
    {
      "q": "What should I check when the belt arrives?",
      "a": "Full length against the run plus the joint overlap, width at both ends and the middle, the material and grade, who supplies the joint materials, both edges along the full length — then run the belt empty for a full revolution before the birds go in."
    }
  ]
},
  zh: {
  "title": "集蛋带规格与到货检查｜星华兴（SCS）",
  "description": "集蛋带怎么定规格、怎么验收：宽度按集蛋槽量、PP 等级、缝接搭接量，以及上机前的七项到货检查。",
  "nav": "集蛋带规格",
  "eyebrow": "选型指南",
  "h1": "集蛋带规格与到货检查",
  "lead": "集蛋带的宽度按集蛋槽定，不照旧带子量；上机之前，拿订单逐项对一遍。这篇写清我们确认哪几项、到货量什么。",
  "heroAlt": "示意图：蛋鸡笼集蛋槽里运行的集蛋带",
  "cta": "把您的集蛋槽照片发给我们",
  "sections": [
    {
      "type": "text",
      "h2": "规格说明",
      "paras": [
        "<strong>更新于 2026-12-29。</strong> 集蛋带的验收，和清粪带是同一套逻辑：装之前先有一份写下来的规格，到货拿它逐项对。这篇讲清 SCS 在集蛋带订单上确认哪几项、带子送到时量什么、上机前跑什么。讲的是我们自己的带子；这几项检查，买谁家的带子都用得上。"
      ],
      "bullets": [
        "<strong>尺寸从哪来。</strong> 宽度和长度按您的集蛋槽来定，不按库存表。发来笼具图纸，或者自己量出集蛋槽净宽和我们确认；两样都没有，就拍一张笼子照片，把尺子横着压在集蛋槽上一起拍进来。",
        "<strong>目录常见宽度。</strong> 国际目录上常见的集蛋带宽度有 92、115、127、150、205 mm。这个区间是用来核对自己槽宽的参考，不是拿来直接下单的货号表；宽度 SCS 按每张订单确认。",
        "<strong>材质。</strong> 编织聚丙烯（PP）。农业农村部《蛋鸡立体养殖技术指导意见》（2023）对集蛋带要求高韧性原生聚丙烯，等级 PP5 或以上；材质请写在报价单上。",
        "<strong>接头。</strong> 集蛋带通常用缝接，两端搭接不少于 100 mm，四条边都要收边，依据是 T/CAAA 152—2025《层叠式蛋鸡笼养设备安装技术要求》（征求意见稿）。需要焊接接头时，PP 带用我们自产的<a href=\"/zh/products/ultrasonic-welder/\">超声波焊机</a>焊。",
        "<strong>我们不承诺的。</strong> 不写使用年限，也不给一个固定的张紧数值，没有成品宽度的库存表。寿命取决于材质、张力、托辊状态，以及带边是否磨到机架。"
      ]
    },
    {
      "type": "text",
      "h2": "旧带子不是模板",
      "paras": [
        "不要照旧带子量宽度。带子用着会拉伸，拉长就变窄，边也会磨薄——旧带子只能说明上一根装成什么样，不能当规格用。正确的依据是最初的订单、合同，或者笼具图纸。",
        "旧带子本来就没装好的时候，这一点最要紧。如果它一直往一边跑、接头缝过不止一次、或者压在导轨内侧偏着走，那当初量出来的尺寸本身就靠不住。这时在槽头、槽尾和中间各量一次集蛋槽净宽，按三者中最小的那个下单，并把这个数字写进采购单。"
      ]
    },
    {
      "type": "list",
      "h2": "到货检查，在带子上机之前",
      "items": [
        "<strong>长度对得上行程。</strong> 展开量全长，再和图纸上的笼列长度加上接头的搭接量对一遍。切短了接不回来。",
        "<strong>宽度量三点。</strong> 卷的两头和中间各横量一次。窄的那一处，就是带子会在导轨里夹紧的地方。",
        "<strong>材质与克重（如果写了）。</strong> 订单写明了克重或织法，就剪一小块量过再称；订单没写，在制作前书面问清楚，不要等货到了再说。",
        "<strong>接头材料谁出。</strong> 缝接要配线、针和收好边的端口，先问清由谁提供。班组既没有缝接条件、也用不上焊机，这笔费用要在上带子之前算，不是之后。",
        "<strong>带边。</strong> 整根用手指顺两条边摸一遍。毛边或没收拾干净的边会挂住导轨，带子接着就开始跑偏。",
        "<strong>卷向与适应温度。</strong> 按交付时的卷法放，新带子在鸡舍里放约 12 小时再安装。",
        "<strong>空跑。</strong> 张紧以后先空转一整圈，再让鸡回笼。要开的接头、要跑偏的带子，头几米就能看出来。清粪带的同类检查见<a href=\"/zh/guides/how-to-check-a-manure-belt-on-arrival/\">到货怎么验</a>；常问的问题在<a href=\"/zh/faq/\">常见问题</a>页。"
      ]
    },
    {
      "type": "text",
      "h2": "上机之后几天该是什么样",
      "paras": [
        "张力只加到带子不再打滑为止。拉得过紧会拉伸带子、拉伤接头，反而让带子跑不正。正常的节奏是：一段磨合期，重新张紧一次，之后很长一段时间不用再动。要是从装上那天起每隔几周就得重新张紧，毛病一般在托辊或机架对不正，不在带子本身。",
        "带子往一边跑，按这个顺序查：托辊一侧堆了粪、托辊卡死或装歪、机架不平、两侧张力不均、接头歪。纠偏在尾轮端做——带子往哪边跑，就把哪边稍微收紧一点，然后开起来，站在防护罩外面看。"
      ]
    },
    {
      "type": "text",
      "h2": "把验收项写进订单",
      "paras": [
        "制作之前就写进采购单：全长对行程、宽度量三点、材质与等级、接头做法和材料由谁提供、四边收边、磨合与重新张紧的时间点。带子不能拿\"标准宽度\"或者\"按协商\"当依据来验收。报价单该写清哪些项，见<a href=\"/zh/guides/how-to-compare-manure-belt-quotes/\">清粪带报价怎么比</a>；我们做的宽度范围在<a href=\"/zh/products/egg-belts/\">集蛋带产品页</a>。"
      ]
    },
    {
      "type": "text",
      "h2": "对不上怎么办",
      "paras": [
        "先别剪。把尺子或卡尺上的读数、卷材和单据拍下来，连同笼具型号、层数、笼列长度一起发给供应商。"
      ]
    }
  ],
  "faq": [
    {
      "q": "集蛋带该订多宽？",
      "a": "宽度跟着您的集蛋槽走，不跟目录走。在槽头、槽尾、中间各量一次净宽，按最小那个下单；或者发来笼具图纸，尺寸我们来配。"
    },
    {
      "q": "你们家的集蛋带能用在别家的笼具上吗？",
      "a": "可以，只要宽度和接头对得上您的集蛋槽。集蛋带不锁品牌：槽的净宽、材质、接头做法这三样决定合不合。"
    },
    {
      "q": "SCS 的集蛋带怎么接头？",
      "a": "通常缝接，两端搭接不少于 100 mm，四条边都收边。需要焊接接头时，PP 带用我们自产的超声波焊机焊。"
    },
    {
      "q": "集蛋带能用几年？",
      "a": "没有可靠的单一数字。材质、张力、托辊状态、粪污与粉尘堆积、带边是否磨到机架，这些一起决定。"
    },
    {
      "q": "带子送到时该查什么？",
      "a": "全长对不对行程和搭接量、两头和中间的宽度、材质与等级、接头材料由谁提供、整根的两条边；然后在鸡回笼前空转一整圈。"
    }
  ]
},
};

const replacement: PageDef = {
  key: 'guide-replacement-belts', path: 'guides/replacement-manure-belts-existing-cage/', template: 'guide', parents: ['guides'], heroImg: 'client-pp-row-ends', ogKey: 'pp', productField: 'pp',
  guide: { published: '2027-01-01', updated: '2027-01-01', related: ['pp', 'accessories', 'welder'] },
  en: {
    title: 'Replacement Manure Belts for a Cage Already in Use | SCS',
    description: 'Replace the belt on a cage you already run: size it from the cage drawing, not the old belt, check the rollers first, and plan the changeover around 12 hours of acclimatisation.',
    nav: 'Replacement belts', eyebrow: 'Buying guide',
    h1: 'Replacement manure belts for a poultry cage already in use',
    lead: 'A replacement belt is made to your cage, not to your old belt. Ask for the sizes the cage was built to, send the drawing or the measurements, and put the roller condition on the list before the order is placed.',
    heroAlt: 'White PP manure belt at the ends of the cage rows',
    cta: 'Send your cage drawing and we size the replacement belt',
    sections: [
      { type: 'text', eyebrow: '01 / Start here', h2: 'Size the belt from the cage, not from the belt that is running',
        paras: ['The belt in a house today has stretched under tension and worn at the edges, so a tape run around the old belt does not give the size the cage was built to. Measure it and the new belt will be made to a worn belt, not to a cage.', 'The sound sources, in order, are the cage drawing, the original order or contract, and the cage itself. In-cage PP belts run one per tier, under the cage floor, for the full length of the row, so the length you need is the running length of the row plus what the drive and idler ends add, not the length of the old loop. <a href="/guides/how-to-choose-a-manure-belt/">How to choose a poultry manure belt</a> sets out the order in which a new belt is specified.'],
      },
      { type: 'text', eyebrow: '02 / What to send', h2: 'What we need to size a replacement',
        paras: ['Whether the cage came from us or from another maker, the replacement is sized from the cage. Send the cage drawing if you still have it, or, if not, the figures below written down, with a photo of the row and of the belt ends. Fit depends on dimensions and rollers, not on who made the cage — the belt is made to the figures you send, and we confirm them with you in writing before anything is produced.'] },
      { type: 'table', eyebrow: 'At a glance', h2: 'The list to fill in', intro: 'Photograph the row ends and the drive as well: a photo settles questions that a number does not.',
        head: ['What', 'What to give us', 'Why it matters'],
        rows: [
          ['Cage drawing, or the clear width of the cage floor', 'Drawing if you have it; otherwise the measured clear width in millimetres', 'Sets the belt width; there is no standard width to fall back on'],
          ['Number of tiers', 'Tiers served in the row you are changing', 'One belt per tier, and every tier together sets the load on the lateral and inclined belts'],
          ['Row length', 'Running length of the row in metres', 'Sets the belt length and the number of joints'],
          ['Number of rows', 'Rows to be re-belted in this order', 'Sets the quantity and the joint plan'],
          ['Drive and idler roller diameters', 'Measured with a caliper, or the drawing', 'Decides how the belt runs round the ends and whether a smaller roller would crack the joint'],
          ['Guide strips', 'Whether the old belt carried guide strips, and where', 'Decides whether the new belt needs them for tracking'],
          ['Photos', 'Row ends, drive and idler, and the belt as it runs', 'Shows wear, tracking position and whether parts are missing'],
        ] },
      { type: 'list', eyebrow: '03 / Before the order', h2: 'Inspect the parts that touch the belt', intro: 'A new belt on worn rollers wears the same way as the belt it replaced. The belt is only one line of the repair.',
        items: [
          'Roller lagging: worn smooth, the drive roller slips and the belt stops carrying manure at the speed you set.',
          'Idler and tail roller: it should turn freely; manure and feathers packed at the end of the row hold it still and scrape the belt.',
          'Scraper: check it still meets the belt. A scraper that no longer touches leaves the belt carrying manure back into the house.',
          'Tensioner travel: the take-up needs some travel left after the new belt is fitted, because a new belt will still stretch. The T/CAAA 152—2025 draft lists at least 400 mm of range — a draft-standard figure, not an SCS one.',
          'Belt width and roller length: rollers and tensioners must match the belt width and the cage frame, so a narrower belt on the old rollers is not a straight swap.',
        ] },
      { type: 'text', eyebrow: '04 / Changeover', h2: 'Plan the changeover around the flock', intro: 'A re-belt is done between flocks, or on a row that can be stopped.', paras: [
        'A new PP belt should stand in the house about 12 hours before it is installed, so the belt and the house are at the same temperature. Order the delivery to leave that time, rather than fitting the belt the day it arrives.',
        'Weld the joints at 10 °C or above, and never below 0 °C (T/CAAA 152—2025 draft). In winter this decides the week: either heat the house for the job or move it to a warmer period. <a href="/guides/how-to-weld-a-pp-manure-belt/">How to weld a PP manure belt</a> covers the joint itself; <a href="/guides/how-to-choose-an-ultrasonic-belt-welder/">choosing a welder</a> covers the machine if your crew makes the joint.'] },
      { type: 'steps', eyebrow: '05 / In order', h2: 'The changeover, in order', items: [
        { t: 'Stop and lock out', b: 'Lock out the manure system before anything is cut, welded or adjusted. Nobody starts a drive while a hand is on the belt.' },
        { t: 'Measure before you cut', b: 'Check the new belt against the quotation and the widths you measured, at several points along the roll, before the old belt comes out.' },
        { t: 'Take out the old belt', b: 'Keep it intact until the new one is laid out beside the row: it is the last check on the route the new belt has to follow.' },
        { t: 'Thread and weld', b: 'Thread the belt through the cage, cut the ends square to the belt, and weld or have the joint welded, in the house, with the temperature rule met.' },
        { t: 'Tension and track', b: 'Tension both sides evenly, only until the belt stops slipping, then run it empty and watch it at the idler end.' },
        { t: 'Record it', b: 'Write down the sizes, thickness, joint date and settings. The next replacement is quicker if the figures survive.' },
      ] },
      { type: 'text', eyebrow: 'Sources', h2: 'References', bullets: [CAAA, 'SCS product pages: <a href="/products/manure-belts/pp/">PP manure belt</a>, <a href="/products/accessories/">parts and complete systems</a>'] },
    ],
    faq: [
      { q: 'Can I order a replacement by measuring the old belt?', a: 'Not reliably. Belts stretch under tension and wear at the edges, so the old loop is not the size the cage was built to. Use the cage drawing, the original order or the clear width of the cage floor.' },
      { q: 'The cage was not made by SCS. Can you still supply a belt for it?', a: 'Yes. The belt is sized from the cage figures you send — drawing or measurements — not from who made the cage. We confirm the sizes with you in writing before production.' },
      { q: 'What should I inspect before fitting a new belt?', a: 'Roller lagging, the idler, the scraper and the tensioner travel. A new belt on worn rollers wears the way the old one did, so the parts are part of the repair, not an extra.' },
      { q: 'How long does the changeover take?', a: 'The work itself runs to hours per row, but the plan sets the timing: let the new belt stand in the house about 12 hours first, and weld at 10 °C or above, never below 0 °C.' },
      { q: 'Do the rollers have to match the new belt?', a: 'Yes. Rollers and tensioners must match the belt width and the cage frame. Never fit a smaller roller: a tight bend cracks the joint.' },
    ],
  },
  zh: {
    title: '在用鸡笼换清粪带：尺寸按笼子定，不照旧带｜星华兴（SCS）',
    description: '笼子已经在用的，换带怎么换：尺寸按笼厂图纸或笼底净宽定，不照旧带量；下单前先查辊子、刮粪板和张紧行程；换带时间按放 12 小时和 10 ℃ 焊接来排。',
    nav: '换带怎么换', eyebrow: '选型指南',
    h1: '在用鸡笼怎么换清粪带',
    lead: '换带是按您的笼子做，不是照旧带做。要笼子当初的尺寸，有图纸发图纸，没图纸发实测；下单前把辊子的状况一起查一遍。',
    heroAlt: '笼列端头的白色 PP 清粪带',
    cta: '把笼子图纸发过来，换带的尺寸我们来配',
    sections: [
      { type: 'text', eyebrow: '01 / 从这里开始', h2: '尺寸按笼子定，不按在用的那条带',
        paras: ['现在装在笼里的带子，长期受张紧会拉长，带边也会磨损，所以拿尺照着旧带量一圈，量出来的是旧带的尺寸，不是笼子当初的尺寸。照着它去做，新带就是照着一条磨损的带做的。', '可靠的依据按顺序是：笼厂图纸、原订单或合同、笼子本身。笼内的 PP 带每层一条，走在笼底下面，跟列等长，所以长度是这一列的走向长度，加上传动端和尾端多出来的部分，不是旧带那一圈的长度。<a href="/zh/guides/how-to-choose-a-manure-belt/">清粪带怎么选</a>里讲了新带是按什么顺序定规格的。'],
      },
      { type: 'text', eyebrow: '02 / 要发什么', h2: '换带定尺寸，要您提供这几样',
        paras: ['笼子是不是我们做的都一样：换带按笼子的尺寸做。手上还有图纸就发图纸；没有图纸，就把下面这几项写下来，再配几张照片——笼列的、带子两头的。能不能配上，看的是尺寸和辊子，不是笼子出谁的手，带子是按您给的尺寸做的，生产前我们会跟您书面确认。'] },
      { type: 'table', eyebrow: '先看这张表', h2: '要填的清单', intro: '把列头、传动端也拍几张照片，很多数字说不清的地方，一张照片就清楚了。',
        head: ['要哪一项', '给我们什么', '为什么'],
        rows: [
          ['笼厂图纸，或笼底净宽', '有图纸发图纸；没有就量笼底净宽，单位毫米', '定带宽。清粪带没有统一宽度可以套'],
          ['层数', '这次要换的列有几层', '每层一条带；各层加在一起，才是横向带、斜向带的负荷'],
          ['列长', '这一列的走向长度，单位米', '定带长和接头个数'],
          ['列数', '这一单要换几列', '定数量和接头怎么排'],
          ['传动辊、尾辊直径', '用卡尺量，或者看图', '决定带子在两端怎么绕，也决定辊子会不会把接头折断'],
          ['带边有没有导向条', '旧带有没有导向条、在哪一侧', '决定新带要不要导向条来防跑偏'],
          ['照片', '列头、传动端和尾端、带子运行时的样子', '能看出磨损、跑偏位置，也能看出少了哪个件'],
        ] },
      { type: 'list', eyebrow: '03 / 下单前', h2: '跟带子接触的件，一起查', intro: '新带装在磨损的辊子上，会照着旧带的毛病再坏一遍。换带只是这一轮修整里的一项。',
        items: [
          '辊面胶皮：辊面磨光了，传动辊会打滑，粪就按您设的速度走不动。',
          '尾辊和托辊：要能自由转动。列头塞满粪和羽毛，辊子不转，带子就在上头刮。',
          '刮粪板：看还接不接触带子。刮板够不到带面，粪就跟着带子又带回舍里。',
          '张紧行程：新带装上以后，张紧要留一点余量，因为新带还会拉伸。T/CAAA 152—2025 征求意见稿写的是行程不小于 400 毫米——这是标准稿上的数，不是星华兴的数。',
          '带宽和辊长：辊子、张紧件要跟带宽和笼架对得上，窄带往旧辊上一装，不能算换了。',
        ] },
      { type: 'text', eyebrow: '04 / 换带怎么排', h2: '换带时间按鸡群排', intro: '换带安排在空舍期，或者排在一段能停下来的列上。', paras: [
        '新带先在鸡舍里平放约 12 小时再装，让带子和舍温一致。送货时间要留出这段，不要到货当天就装。',
        '焊接口的环境温度宜不低于 10 ℃，低于 0 ℃ 不应焊接（T/CAAA 152—2025 征求意见稿）。冬天这一条决定排在哪一周：要么把舍温提起来做，要么把这道工序挪到暖一些的时候。<a href="/zh/guides/how-to-weld-a-pp-manure-belt/">PP 清粪带怎么焊</a>讲接头本身怎么做；<a href="/zh/guides/how-to-choose-an-ultrasonic-belt-welder/">接带机怎么选</a>讲班组自己做接头时要选哪台机器。'] },
      { type: 'steps', eyebrow: '05 / 按这个次序', h2: '换带按这个次序做', items: [
        { t: '停机断电上锁', b: '要切、要焊、要调之前，先把清粪系统断电上锁。手在带子上时，谁都不能开传动。' },
        { t: '先量再切', b: '新带到货先对报价单和您量的宽度，沿整卷多点量一遍，这一步在旧带拆下来之前做。' },
        { t: '拆旧带', b: '旧带先别剪断。等新带在列边摊开，它还是核对走向的最后一份参照。' },
        { t: '穿带、焊接', b: '把带子穿进笼架，端头切正，在舍内焊成环，温度按上面那一条。' },
        { t: '张紧、看跑偏', b: '两边均匀张紧，紧到不打滑即可，然后空转，站在尾端看带子往哪边跑。' },
        { t: '记下来', b: '把尺寸、厚度、接头日期和参数记下来。下次换带照着这份记录就快得多。' },
      ] },
      { type: 'text', eyebrow: '出处', h2: '参考资料', bullets: [CAAA_ZH, '星华兴产品页：<a href="/zh/products/manure-belts/pp/">PP 清粪带</a>、<a href="/zh/products/accessories/">配件与整套笼具</a>'] },
    ],
    faq: [
      { q: '照着旧带量尺寸下单行不行？', a: '不可靠。带子受张紧会拉长，带边会磨损，旧带那一圈不是笼子当初的尺寸。按笼厂图纸、原订单，或者量笼底净宽。' },
      { q: '笼子不是星华兴做的，你们能配带吗？', a: '能。尺寸按您给的笼子数据算，图纸或实测都行，跟笼子是谁做的无关。生产前尺寸书面跟您确认。' },
      { q: '装新带之前要查哪些件？', a: '辊面胶皮、尾辊、刮粪板、张紧行程这四样。新带装在磨损的辊子上，会照旧带的毛病再坏一遍，所以这些件也是这次修整的一部分。' },
      { q: '换一遍要多久？', a: '拆装本身按列算，是几个小时的事，真正要排的是时间：新带先在舍里放约 12 小时，焊接环境温度宜不低于 10 ℃，低于 0 ℃ 不焊。' },
      { q: '辊子要不要跟着新带一起换？', a: '辊子和张紧件要跟带宽、笼架对得上。不要用更小的辊子顶替，弯得太急会把接头折断。' },
    ],
  },
};

const tracking: PageDef = {
  key: 'guide-tracking', path: 'guides/manure-belt-tracking-and-maintenance/', template: 'guide', parents: ['guides'], heroImg: 'client-site-install', ogKey: 'pp', productField: 'pp',
  guide: { published: '2027-01-01', updated: '2027-01-01', related: ['pp', 'accessories', 'welder'] },
  en: {
    title: 'Manure Belt Tracking and Maintenance: When to Check | SCS',
    description: 'Keep a poultry manure belt running straight: the five causes of drift, how to correct at the idler end with the power locked out, a routine built on live intervals, and what to send us.',
    nav: 'Tracking and maintenance', eyebrow: 'Buying guide',
    h1: 'Manure belt tracking and maintenance: what to check, and when',
    lead: 'A belt runs to one side for a reason you can find. Most of the time the reason is not the belt. This page is the routine that catches those reasons before an edge wears through, and the correction at the idler end when it is already drifting.',
    heroAlt: 'Looking up through a stacked cage with a white manure belt on every tier',
    cta: 'Send a short video of the belt running and we read it with you',
    sections: [
      { type: 'text', eyebrow: '01 / Start here', h2: 'Learn the one fault that costs the most', intro: 'A belt running to one side is the fault that turns into a cut edge, then a torn belt.',
        paras: ['Five causes account for almost all of it: a roller with manure build-up on one side, a roller that has seized or is misaligned, an uneven frame, uneven tension, and a joint that is not square to the belt.', 'Four of those five are not the belt. They are parts you can see and check in a walk down the row. That is why the routine below is mostly rollers, frame and tension, and only last a look at the belt itself.'] },
      { type: 'table', eyebrow: 'At a glance', h2: 'The five causes and what each one looks like',
        head: ['Cause', 'What you see or feel', 'Where it is fixed'],
        rows: [
          ['Build-up on one side of a roller', 'The belt sits to one side at that roller only; the roller looks fat on one edge', 'Clean the roller; check why the manure is building up there'],
          ['A seized or misaligned roller', 'A bearing that will not turn by hand, or a roller not square to the frame', 'Free the bearing or realign the roller; check for a bent frame'],
          ['An uneven frame', 'The gap between frame and belt changes along the row', 'Straighten the frame before touching tension'],
          ['Uneven tension', 'The belt runs off on the same side every time, and follows a tension change', 'Tighten the side it runs towards, a little at a time'],
          ['A skewed joint', 'One joint, and the belt shifts as that joint passes the idler', 'Cut out and weld again, square to the belt'],
        ] },
      { type: 'text', eyebrow: '02 / Correction', h2: 'Which side you tighten, and how much', intro: 'Lock out the power before anything is adjusted. Nobody runs a drive while a hand is at the idler.',
        paras: ['Correct at the idler, or tension, end. Tighten the side the belt has run towards, a little at a time, then run the belt and watch it from outside the guard. Small steps, one observation each, is faster than a large correction and a second large correction back.', 'The limit is written as a symptom, not a number: tension only until the belt stops slipping on the drive roller. Over-tensioning stretches the belt, damages joints and is itself a cause of tracking trouble — so an over-tensioned belt chases the fault it was meant to cure.'] },
      { type: 'text', eyebrow: '03 / Routine', h2: 'A routine built on real intervals', intro: 'Not a calendar: a routine that ties each check to something that actually happens in the house.',
        paras: ['Fixed weekly intervals written on a wall are the first thing to be skipped in a busy week, so this routine is tied to three events that already exist: every cleaning run, after each flock, and after any new joint.'] },
      { type: 'list', eyebrow: '03 / Routine', h2: 'What to check, and when',
        items: [
          'Every cleaning run: look at the return run under the last tier for build-up, and at the scraper for a blade that has stopped touching the belt.',
          'Every cleaning run: listen at the drive and the idler end. A dry or seizing bearing is cheap now and expensive after it takes the roller with it.',
          'After each flock, with the house empty: clean the rollers, not only the belt. Build-up on one side of a roller is the first cause on the list.',
          'After each flock: check the tensioner still has travel left. A belt stretches over its life, and a tensioner at the end of its range has none left for the next adjustment.',
          'After any new joint: watch the belt at the idler as that joint passes. This is the only moment a skewed joint shows itself.',
          'After any work on the frame or the cage: check tension and watch the belt run, because work on the frame is when alignment changes without anyone meaning it to.',
          'Before cold weather: check the grade you are running against your minimum house temperature. PP becomes more brittle as temperature falls, and how cold depends on the formulation.',
        ] },
      { type: 'text', eyebrow: '04 / Records', h2: 'Keep these six lines', intro: 'A maintenance routine without a record is a routine that restarts from nothing every time a new person takes it over.',
        paras: ['Write down, for each row you run: the purchase date, the cage model, the tier count, the row length, the belt material, width and thickness, and the date of every joint made. Those are the same six things we need to answer a question about a belt, so keeping them costs you nothing extra and saves a day of guessing when something goes wrong.'] },
      { type: 'text', eyebrow: '05 / When you ask us', h2: 'What to send when something is wrong', intro: 'One message with these in it usually settles the question in a single reply.', paras: [
        'Send the six records above, plus photos of the row ends and the drive, or a short video of the belt running with the system stopped. Take the video from the end of the row, so the belt edge and the idler are both in frame.',
        'If the belt is drifting, say which side it runs towards, at which roller it goes off first, and whether the drift started after a joint, after the house emptied, or on its own. Those three answers separate a roller fault from a joint fault from a stretch fault.'] },
      { type: 'steps', eyebrow: '06 / Two belts', h2: 'Comparing two PP belts on paper', intro: 'When two quotations for the same job come in, compare them on four lines and not on the price alone.',
        items: [
          { t: 'Material wording', b: 'Ask for the polymer grade in words, not just “PP”. Fillers and additives vary, and the grade decides how the belt behaves in heat and cold.' },
          { t: 'Thickness', b: 'In millimetres, stated. In stacked layer cages 1.0 mm and 1.2 mm are the most common, and the row length and how wet the manure is decide between them.' },
          { t: 'Width', b: 'From your cage, not from a standard size. A quotation with a width that was not taken from your cage drawing is not a comparable quotation.' },
          { t: 'Joint', b: 'How it is made, and who makes it. PP is joined by ultrasonic or hot-plate welding; RF welding generally does not work on PP.' },
        ] },
      { type: 'text', eyebrow: 'Sources', h2: 'References', bullets: [CAAA, 'SCS product pages: <a href="/products/manure-belts/pp/">PP manure belt</a>, <a href="/products/accessories/">parts and complete systems</a>; <a href="/guides/how-to-compare-manure-belt-quotes/">how to compare manure belt quotes</a>'] },
    ],
    faq: [
      { q: 'Why does my manure belt keep running to one side?', a: 'Usually one of five things: build-up on one side of a roller, a seized or misaligned roller, an uneven frame, uneven tension, or a joint that is not square to the belt. Four of the five are in the rollers or the frame, not in the belt.' },
      { q: 'Which side do I tighten to make the belt track?', a: 'Correct at the idler end, tighten the side the belt runs towards, a little at a time, then run the belt and watch it from outside the guard. Lock out the power first.' },
      { q: 'How tight should a manure belt be?', a: 'Only until it stops slipping on the drive roller. Over-tensioning stretches the belt, damages joints and is itself a cause of tracking trouble.' },
      { q: 'How often should a manure belt be checked?', a: 'Tie it to events rather than a calendar: every cleaning run for build-up and bearing noise, after each flock for the rollers and tensioner travel, and after every new joint for tracking.' },
      { q: 'What should I send when I report a belt problem?', a: 'Purchase date, cage model, tiers, row length, belt material, width and thickness, plus photos or a short video taken with the system stopped. Say which side it drifts towards and where it goes off first.' },
      { q: 'What do I compare between two PP belt quotations?', a: 'Material grade in words, thickness in millimetres, width taken from your cage drawing, and the joint method and who makes it. The price means little until those four match.' },
    ],
  },
  zh: {
    title: '清粪带跑偏与日常维护：查什么、多久查一次｜星华兴（SCS）',
    description: '清粪带跑偏怎么查、怎么纠：五个常见原因、尾端调偏的方法、按真实节点排的维护节奏、出问题要给我们哪些信息，以及两条 PP 带怎么比。',
    nav: '跑偏与维护', eyebrow: '选型指南',
    h1: '清粪带跑偏与日常维护：查什么、什么时候查',
    lead: '带子往一边跑，原因找得到，而且大多数时候不在带子上。这一页讲怎么在带边磨穿之前把这些原因查出来，也讲已经跑偏了在尾端怎么纠。',
    heroAlt: '从下往上看层叠笼，每层都有白色清粪带',
    cta: '拍段带子运行的视频发过来，我们一起看',
    sections: [
      { type: 'text', eyebrow: '01 / 从这里开始', h2: '先弄清最费钱的那一种毛病', intro: '带子往一边跑，是小毛病变成磨边、再变成撕带的那条路。',
        paras: ['跑偏的原因基本上就五个：某个辊子一侧积粪、辊子卡死或装歪、笼架不平、两侧张紧不均、接头没切正。', '五条里有四条不在带子上。它们是您在列边走一趟就能看到、摸到的件。所以下面这一套主要查辊子、笼架和张紧，最后才看带子本身。'] },
      { type: 'table', eyebrow: '先看这张表', h2: '五个原因各是什么样',
        head: ['原因', '看到或摸到什么', '在哪处理'],
        rows: [
          ['辊子一侧积粪', '只在那一个辊子上带子偏在一侧，辊面看着一边粗一边细', '清辊子，再查这一处为什么积粪'],
          ['辊子卡死或装歪', '轴承用手转不动，或者辊子跟笼架不垂直', '松开轴承或把辊子校直，顺便看架子有没有被撞弯'],
          ['笼架不平', '沿列看，架子和带子之间的间隙忽大忽小', '先把架子校平，再动张紧'],
          ['两侧张紧不均', '每次都往同一边跑，且跟着张紧的调整走', '往它跑的那一侧紧，一点一点加'],
          ['接头没切正', '只有一个接头，且带子在那个接头过上尾辊时偏一下', '切掉重焊，端头要切正'],
        ] },
      { type: 'text', eyebrow: '02 / 纠偏', h2: '紧哪一边，紧多少', intro: '动手之前先断电上锁。手在尾端时，谁都不许开传动。',
        paras: ['在尾端（张紧端）纠。往带子跑的那一侧紧，一点一点加，加完转起来，站在护罩外面看。小步加、每次看一眼，比一次加很多再往回调快。', '限度不写数字，写现象：紧到带子在传动辊上不打滑就行。张得过紧会把带子拉长、把接头拉坏，而且本身就是一个跑偏原因——紧过头，等于自己在追自己弄出来的毛病。'] },
      { type: 'text', eyebrow: '03 / 维护', h2: '按真实节点排，不按日历排', intro: '维护计划挂在忙碌的一周里，最先被跳过的就是墙上那张表。所以这里把每一项挂在鸡舍里本来就会发生的事上。',
        paras: ['下面这一套只挂三个节点：每次清粪、每批鸡出栏后、以及每次新做接头之后。'] },
      { type: 'list', eyebrow: '03 / 维护', h2: '查什么，什么时候查',
        items: [
          '每次清粪：看最底层下面回程有没有积粪，看刮粪板的板还接不接触带面。',
          '每次清粪：在传动端和尾端听一下。轴承干了、开始响了，现在处理便宜，等它把辊子磨坏就贵了。',
          '每批出栏后、空舍时：清辊子，不只清带子。辊子一侧积粪是跑偏原因里的头一条。',
          '每批出栏后：看张紧还留没留行程。带子一生会拉长，张紧走到头就没有下一步可调了。',
          '每次新做接头之后：站在尾端看那个接头过去时带子偏不偏。接头歪没歪，只有这一刻看得出来。',
          '动过笼架或笼子之后：查张紧、看带子跑。动架子这段时间，架子的对正位置最容易被人无意改掉。',
          '入冬之前：拿在用的牌号对一下鸡舍最低温度。PP 温度越低越脆，具体到多少度看配方。',
        ] },
      { type: 'text', eyebrow: '04 / 记录', h2: '这六行记下来', intro: '不记记录的维护，换个人接手就从零开始。',
        paras: ['每一列记六行：采购日期、笼具型号、层数、列长、带的材质/宽度/厚度、每个接头的日期。这六样正好也是我们回答一条带的问题时要的，所以存着不额外花时间，出事时省一天猜。'] },
      { type: 'text', eyebrow: '05 / 找我们', h2: '出问题要发什么', intro: '把下面这些一次发全，多数情况一封回信就能说清。', paras: [
        '发上面那六条记录，再配列头和传动端的照片，或者一段停机状态下带子运行的短视频。视频站在列尾拍，让带边和尾辊同时进画面。',
        '如果是跑偏，说清往哪一边跑、最先在哪个辊子上偏、以及是一路都偏还是某个接头过的时候才偏。这三个答案，能把辊子的问题、接头的问题、拉伸的问题分开。'] },
      { type: 'steps', eyebrow: '06 / 两条带', h2: '两条 PP 带怎么比', intro: '同一个活收到两份报价，按四行比，不要只看价格。',
        items: [
          { t: '用料怎么写', b: '要写清楚牌号，不只写“PP”。填料和助剂各不相同，牌号决定了带子冷天热天怎么表现。' },
          { t: '厚度', b: '写毫米数。层叠蛋鸡笼常见 1.0 和 1.2 毫米，列长和粪的干湿决定选哪个。' },
          { t: '宽度', b: '按您的笼子定，不套标准尺寸。宽度不是从您笼厂图纸来的报价，跟别的报价没法比。' },
          { t: '接头', b: '怎么接、谁接。PP 用超声波焊或热熔焊，高频焊一般焊不上 PP。' },
        ] },
      { type: 'text', eyebrow: '出处', h2: '参考资料', bullets: [CAAA_ZH, '星华兴产品页：<a href="/zh/products/manure-belts/pp/">PP 清粪带</a>、<a href="/zh/products/accessories/">配件与整套笼具</a>；<a href="/zh/guides/how-to-compare-manure-belt-quotes/">清粪带报价怎么比</a>'] },
    ],
    faq: [
      { q: '清粪带老往一边跑是什么原因？', a: '常见就五个：某个辊子一侧积粪、辊子卡死或装歪、笼架不平、两侧张紧不均、接头没切正。五条里四条在辊子或架子上，不在带子上。' },
      { q: '纠偏该紧哪一边？', a: '在尾端纠，往带子跑的那一侧紧，一点一点加，然后转起来站在护罩外面看。动手前先断电上锁。' },
      { q: '清粪带张多紧合适？', a: '紧到在传动辊上不打滑就行。张得过紧会把带子拉长、把接头拉坏，本身也会引起跑偏。' },
      { q: '清粪带多久查一次？', a: '按节点排，不按日历：每次清粪看积粪和轴承声音，每批鸡出栏后看辊子和张紧行程，每次新接头后看跑偏。' },
      { q: '带子出问题要给你们什么？', a: '采购日期、笼具型号、层数、列长、带的材质/宽度/厚度，再配停机状态下拍的照片或短视频，说清往哪边偏、最先在哪个辊子上偏。' },
      { q: '两份 PP 带报价怎么比？', a: '比四样：用料牌号怎么写、厚度毫米数、宽度是不是按您笼厂图纸、接头怎么做谁来做。这四样对不上，价格比了也没意义。' },
    ],
  },
};

const eggByFlock: PageDef = {
  key: 'guide-egg-by-flock', path: 'guides/egg-collection-belts-by-flock-type/', template: 'guide', parents: ['guides'], heroImg: 'ai-belt-macro-16x9', ogKey: 'quality', productField: 'egg',
  guide: { published: '2027-01-02', updated: '2027-01-02', related: ['pp', 'egg-belts', 'welder'] },
  en: {
  "title": "Most Highly Rated Egg Collection Belts in the US: 2026",
  "description": "No public ranking exists. Judge egg collection belts by flock type: PP5+ grade, joint type and tracking, checked against breeder, layer or pullet use.",
  "nav": "Egg collection belts by flock type",
  "eyebrow": "Buying guide",
  "h1": "Most Highly Rated Egg Collection Belts in the US: Which Fits Your Flock",
  "lead": "This page answers the second half. It is written for the buyer whose belt choice is driven by the flock and the house — breeder stock, pullets, high-rise layers — rather than by a width printed in a catalogue.",
  "heroAlt": "Illustration: an egg collection belt running in a stacked layer cage channel",
  "cta": "Send a photo of your cage channel and we size the belt",
  "sections": [
    {
      "type": "text",
      "h2": "What does the public record actually say?",
      "paras": [
        "Nothing in the public record ranks egg collection belts for the US market, and any page that publishes a league table is inventing one. What does exist is narrower and more useful: a stated floor that a belt can be checked against. China's 2023 guidance for stacked layer production states that egg belts should be high-toughness virgin polypropylene of grade PP5 or above — a named material grade, not the word \"polypropylene\". For a US buyer, that turns \"top-rated\" into a two-part test: is the grade written into your quotation, and will that belt still track your birds' eggs on a flock scale like yours?"
      ]
    },
    {
      "type": "text",
      "h2": "Why \"top-rated\" returns different answers for different US flocks",
      "paras": [
        "Every egg belt question starts with one product because the outcome of a bad choice is the same: cracked and dirty eggs at the collection table. What changes is what the belt has to survive.",
        "A <strong>broiler breeder house</strong> carries heavier eggs and a hatching-egg value that makes a cracked egg a lost sale, not a downgraded one. Egg flow is often less even than in a layer house, and belts stop and start more. <strong>Commercial layers</strong> in 4-12 tier stacked cages run long, wide belts every day of the flock, and total metres bought at once are large — which is why the quote unit matters as much as the grade. <strong>Pullet and rearing houses</strong> handle smaller eggs and lower loads, but the belt still has to track correctly, because a rearing belt that mistracks for six weeks sets unevenness into the flock.",
        "None of these is \"top\" in the abstract. A belt with a heavier construction and a stronger tension member that makes sense in a breeder house is also the belt that is hard to justify for a pullet belt of half the width.",
        "<strong>The honest conclusion for a US buyer:</strong> look for the belt range that states its grade and confirms the joint for the belt type, then judge the offer against the flock scale you actually run."
      ]
    },
    {
      "type": "steps",
      "eyebrow": "What to check",
      "h2": "Five things a top-rated egg belt does in a US flock",
      "items": [
        {
          "t": "It carries a stated grade, not a generic material",
          "b": ""
        },
        {
          "t": "It keeps the egg load spread evenly across the belt",
          "b": ""
        },
        {
          "t": "It is sized to the egg channel, not to a catalogue",
          "b": ""
        },
        {
          "t": "It is joined the way egg belts are joined",
          "b": ""
        },
        {
          "t": "It arrives with a plan for the first weeks of a flock",
          "b": ""
        }
      ]
    },
    {
      "type": "table",
      "h2": "Who the belt is for decides which of the five matters most",
      "head": [
        "Buyer situation",
        "What carries the most risk",
        "What to put in the enquiry"
      ],
      "rows": [
        [
          "Broiler breeder and breeder flocks",
          "Egg shell damage and lost hatchability value; heavier eggs",
          "Grade on the quotation; joint method; belt surface and tracking checks for a house with uneven egg flow"
        ],
        [
          "Commercial layers, stacked cages",
          "Total metres and total spend per house; belt must track on every tier",
          "Width measured off the egg channel; metres per tier; the joint method stated"
        ],
        [
          "Pullet and rearing houses",
          "Uneven belt behaviour during weeks when the flock is still developing",
          "Small-quantity width and roll length; tracking checks at installation"
        ]
      ]
    },
    {
      "type": "text",
      "h2": "Where US buyers get caught on this question",
      "paras": [
        "<strong>Taking a supplier's own \"top-rated\" claim as a rating.</strong> A rating that comes from the seller is a marketing sentence. A rating you can check is a grade in a quotation plus a joint method.",
        "<strong>Buying the widest belt available.</strong> Wider belts carry more eggs per metre only when the egg channel supports the width; an over-wide belt mistracks at the edges.",
        "<strong>Assuming the belt with the longest warranty is the most durable.</strong> A belt with a longer stated life used in a house where eggs sit on the belt too long will still fail early. Service conditions beat warranty wording.",
        "<strong>Replacing the belt because the old one mistracked.</strong> Fix the sprocket, the rollers and the tension first: misalignment, seized or build-up rollers and a skewed frame are the usual causes of tracking trouble.",
        "<strong>Buying for the flock and installing for the cage.</strong> Belt width, joint type and tracking are all set at installation. Two houses with the same cage can need different belts if the egg lanes are configured differently."
      ]
    },
    {
      "type": "text",
      "h2": "What this changes for a buyer",
      "paras": [
        "Ranking the \"top egg collection belts in the United States\" is less useful than ordering the checks the way they eliminate suppliers:",
        "Nothing in the first four is expensive. All four are hard to change after the belt is made."
      ],
      "bullets": [
        "<strong>Grade stated</strong> — virgin polypropylene, grade PP5 or above, in writing.",
        "<strong>Fit to the egg channel</strong> — sized from a measurement or drawing, not a catalogue.",
        "<strong>Right joint for the belt type</strong> — sewn for egg belts, not a manure-line weld.",
        "<strong>Tracking plan</strong> — what the supplier expects from your sprockets, rollers and tension.",
        "<strong>Fit to the flock</strong> — breeder, layer or pullet, with a plan for the first weeks."
      ]
    },
    {
      "type": "text",
      "h2": "One caveat worth keeping",
      "paras": [
        "There is no reliable single figure for how long an egg collection belt lasts, and no public index that scores belts by flock type. Any page that gives a duration or a score without naming the test it came from should be treated as an opinion, not a rating. Your own measurements — egg condition at collection, belt tracking, and joint condition at the first flock change — are the closest thing to a rating the market will give you."
      ]
    },
    {
      "type": "text",
      "eyebrow": "Sources",
      "h2": "Sources",
      "bullets": [
        "Ministry of Agriculture and Rural Affairs (MARA), Technical Guidance for Vertical Layer Production, 2023",
        "T/CAAA 152-2025, Installation Requirements for Stacked Layer Cage Equipment (cited as the draft; in force 2026-01-30)"
      ]
    }
  ],
  "faq": [
    {
      "q": "Which egg collection belt is the most highly rated in the United States?",
      "a": "No public ranking exists. A belt is rated well when its polypropylene grade is stated in the quotation, its joint matches the belt type, and it is sized to your egg channel."
    },
    {
      "q": "Does the belt need to be different for breeder flocks and commercial layers?",
      "a": "Not the material grade — both are polypropylene belts — but belt width, joint method and the tracking checks you plan for can all differ with the flock and house."
    },
    {
      "q": "What grade of polypropylene should an egg belt be?",
      "a": "The cited guidance calls for high-toughness virgin polypropylene of grade PP5 or above. Ask for that to be written on the quotation."
    },
    {
      "q": "Can I use a manure belt as an egg belt?",
      "a": "No. Both are polypropylene, but they carry different loads, run at very different widths and are joined differently."
    },
    {
      "q": "How do I avoid a belt that mistracks?",
      "a": "Size it from your egg channel, confirm the joint for the belt type, and check sprockets, rollers, alignment and tension at installation before blaming the belt."
    },
    {
      "q": "Where do I ask about an egg collection belt for my flock?",
      "a": "Through the egg collection belt product page, with your cage photo or drawing — belt width, thickness, length and joint are confirmed with you before anything is made."
    }
  ]
},
  zh: {
  "title": "美国蛋用集蛋带怎么算高评价：按鸡群类型选",
  "description": "蛋用集蛋带没有公开排名。按鸡群类型看用料牌号、接头方式和跑偏检查：种鸡、商品蛋鸡、育成鸡各自的验收重点。",
  "nav": "按鸡群类型选集蛋带",
  "eyebrow": "选型指南",
  "h1": "美国蛋用集蛋带怎么算高评价：哪种适合您的鸡群",
  "lead": "这篇回答后半段：选购跟着鸡群和笼具走——种鸡、育成鸡、高层蛋鸡——而不是跟着目录上印的一个宽度走。",
  "heroAlt": "示意图：层叠式蛋鸡笼集蛋槽里运行的集蛋带",
  "cta": "把您的集蛋槽照片发给我们",
  "sections": [
    {
      "type": "text",
      "h2": "公开资料里到底写了什么",
      "paras": [
        "Nothing in the public record ranks egg collection belts for the US market, and any page that publishes a league table is inventing one. What does exist is narrower and more useful: a stated floor that a belt can be checked against. China's 2023 guidance for stacked layer production states that egg belts should be high-toughness virgin polypropylene of grade PP5 or above — a named material grade, not the word \"polypropylene\". For a US buyer, that turns \"top-rated\" into a two-part test: is the grade written into your quotation, and will that belt still track your birds' eggs on a flock scale like yours?"
      ]
    },
    {
      "type": "text",
      "h2": "Why \"top-rated\" returns different answers for different US flocks",
      "paras": [
        "Every egg belt question starts with one product because the outcome of a bad choice is the same: cracked and dirty eggs at the collection table. What changes is what the belt has to survive.",
        "A <strong>broiler breeder house</strong> carries heavier eggs and a hatching-egg value that makes a cracked egg a lost sale, not a downgraded one. Egg flow is often less even than in a layer house, and belts stop and start more. <strong>Commercial layers</strong> in 4-12 tier stacked cages run long, wide belts every day of the flock, and total metres bought at once are large — which is why the quote unit matters as much as the grade. <strong>Pullet and rearing houses</strong> handle smaller eggs and lower loads, but the belt still has to track correctly, because a rearing belt that mistracks for six weeks sets unevenness into the flock.",
        "None of these is \"top\" in the abstract. A belt with a heavier construction and a stronger tension member that makes sense in a breeder house is also the belt that is hard to justify for a pullet belt of half the width.",
        "<strong>The honest conclusion for a US buyer:</strong> look for the belt range that states its grade and confirms the joint for the belt type, then judge the offer against the flock scale you actually run."
      ]
    },
    {
      "type": "steps",
      "eyebrow": "What to check",
      "h2": "Five things a top-rated egg belt does in a US flock",
      "items": [
        {
          "t": "It carries a stated grade, not a generic material",
          "b": ""
        },
        {
          "t": "It keeps the egg load spread evenly across the belt",
          "b": ""
        },
        {
          "t": "It is sized to the egg channel, not to a catalogue",
          "b": ""
        },
        {
          "t": "It is joined the way egg belts are joined",
          "b": ""
        },
        {
          "t": "It arrives with a plan for the first weeks of a flock",
          "b": ""
        }
      ]
    },
    {
      "type": "table",
      "h2": "Who the belt is for decides which of the five matters most",
      "head": [
        "Buyer situation",
        "What carries the most risk",
        "What to put in the enquiry"
      ],
      "rows": [
        [
          "Broiler breeder and breeder flocks",
          "Egg shell damage and lost hatchability value; heavier eggs",
          "Grade on the quotation; joint method; belt surface and tracking checks for a house with uneven egg flow"
        ],
        [
          "Commercial layers, stacked cages",
          "Total metres and total spend per house; belt must track on every tier",
          "Width measured off the egg channel; metres per tier; the joint method stated"
        ],
        [
          "Pullet and rearing houses",
          "Uneven belt behaviour during weeks when the flock is still developing",
          "Small-quantity width and roll length; tracking checks at installation"
        ]
      ]
    },
    {
      "type": "text",
      "h2": "Where US buyers get caught on this question",
      "paras": [
        "<strong>Taking a supplier's own \"top-rated\" claim as a rating.</strong> A rating that comes from the seller is a marketing sentence. A rating you can check is a grade in a quotation plus a joint method.",
        "<strong>Buying the widest belt available.</strong> Wider belts carry more eggs per metre only when the egg channel supports the width; an over-wide belt mistracks at the edges.",
        "<strong>Assuming the belt with the longest warranty is the most durable.</strong> A belt with a longer stated life used in a house where eggs sit on the belt too long will still fail early. Service conditions beat warranty wording.",
        "<strong>Replacing the belt because the old one mistracked.</strong> Fix the sprocket, the rollers and the tension first: misalignment, seized or build-up rollers and a skewed frame are the usual causes of tracking trouble.",
        "<strong>Buying for the flock and installing for the cage.</strong> Belt width, joint type and tracking are all set at installation. Two houses with the same cage can need different belts if the egg lanes are configured differently."
      ]
    },
    {
      "type": "text",
      "h2": "What this changes for a buyer",
      "paras": [
        "Ranking the \"top egg collection belts in the United States\" is less useful than ordering the checks the way they eliminate suppliers:",
        "Nothing in the first four is expensive. All four are hard to change after the belt is made."
      ],
      "bullets": [
        "<strong>Grade stated</strong> — virgin polypropylene, grade PP5 or above, in writing.",
        "<strong>Fit to the egg channel</strong> — sized from a measurement or drawing, not a catalogue.",
        "<strong>Right joint for the belt type</strong> — sewn for egg belts, not a manure-line weld.",
        "<strong>Tracking plan</strong> — what the supplier expects from your sprockets, rollers and tension.",
        "<strong>Fit to the flock</strong> — breeder, layer or pullet, with a plan for the first weeks."
      ]
    },
    {
      "type": "text",
      "h2": "One caveat worth keeping",
      "paras": [
        "There is no reliable single figure for how long an egg collection belt lasts, and no public index that scores belts by flock type. Any page that gives a duration or a score without naming the test it came from should be treated as an opinion, not a rating. Your own measurements — egg condition at collection, belt tracking, and joint condition at the first flock change — are the closest thing to a rating the market will give you."
      ]
    },
    {
      "type": "text",
      "eyebrow": "出处",
      "h2": "参考资料",
      "bullets": [MARA_ZH, CAAA_ZH]
    }
  ],
  "faq": [
    {
      "q": "美国哪家的蛋用集蛋带评价最高？",
      "a": "没有公开排名。评价高的标准是：报价单上写清 PP 牌号、接头方式和带的类型对得上、宽度按您的集蛋槽量出来。"
    },
    {
      "q": "种鸡和商品蛋鸡的集蛋带要不一样吗？",
      "a": "用料牌号一样都是 PP；宽度、接头方式和安装时要做的跑偏检查会跟着鸡群和笼具变。"
    },
    {
      "q": "集蛋带的 PP 要什么等级？",
      "a": "引用的技术指导意见要求高韧性原生聚丙烯、牌号 PP5 及以上，请供应商写在报价单上。"
    },
    {
      "q": "清粪带能当集蛋带用吗？",
      "a": "不能。两者都是聚丙烯，但承载、宽度和接头方式都不一样，清粪带用的是焊接接头。"
    },
    {
      "q": "怎么避免集蛋带跑偏？",
      "a": "宽度按集蛋槽量，接头按带的类型定，装机前检查链轮、辊子、对正和张紧，再判断是不是带子的问题。"
    },
    {
      "q": "我这种鸡群的集蛋带怎么问？",
      "a": "通过集蛋带产品页，把笼具照片或图纸发给我们，宽度、厚度、长度和接头在制作前跟您确认。"
    }
  ]
},
};

const welderByBelt: PageDef = {
  key: 'guide-welder-by-belt', path: 'guides/us-ultrasonic-belt-welder-by-belt-material/', template: 'guide', parents: ['guides'], heroImg: 'ai-weld-seam-16x9', ogKey: 'welder', productField: 'welder',
  guide: { published: '2027-01-02', updated: '2027-01-02', related: ['welder', 'pp', 'egg-belts'] },
  en: {
  "title": "US Ultrasonic Belt Welders: Which One for Your Belt",
  "description": "Start with your belt, not the machine: three US-bought welders compared on published weight, power, price and stock, plus where a belt supplier fits.",
  "nav": "US ultrasonic belt welders",
  "eyebrow": "Buying guide",
  "h1": "Which Ultrasonic Belt Welders in the United States Would You Recommend?",
  "lead": "<b>Which ultrasonic belt welders in the United States would you recommend?</b> Start with the belt, not the machine. Ask whether the belt you already run is polypropylene, then ask whether it is an in-cage layer belt or a lateral or inclined belt. The first answer decides the welding method; the second decides which of the three US-bought machines fits the job you have. The well-known US belt welders all weld polypropylene, and in practice their differences show up on three items you can verify from the seller's own listing: the price, whether a unit is in stock, and the specification sheet. This page takes the belt first because that is where the choice is actually made — the <a href=\"https://www.scsbelt.com/products/ultrasonic-welder/\">pillar piece on US belt welders</a> compares the machines themselves, and here the decision runs from your belt outwards.",
  "heroAlt": "Illustration: an ultrasonic welder closing a polypropylene belt into a loop",
  "cta": "Send your belt list and we confirm machine and joint on one quotation",
  "sections": [
    {
      "type": "text",
      "h2": "The material decides the method before you compare machines",
      "paras": [
        "Ultrasonic welding works because polypropylene is non-polar, so an ultrasonic horn at high frequency melts the interface and the joint fuses as it cools; that is why conventional RF welding, which is used for PVC, generally does not work on PP (<a href=\"https://www.scsbelt.com/products/ultrasonic-welder/\">our welder page</a>). For a US buyer the practical consequence is simple: the welder you are being sold is almost certainly an ultrasonic PP welder, and if a section of your house runs PVC or rubber, that section is a different job — a hot-plate or an RF machine, not a second ultrasonic gun.",
        "So before you shortlist anything, write down what you actually weld. In a stacked layer house that is usually:",
        "If your welding list is PP only, any of the machines below is a candidate. If it is not, the shortlist changes before price is even discussed."
      ],
      "bullets": [
        "In-cage longitudinal belts, commonly 1.0 mm or 1.2 mm PP, welded into a closed loop on site.",
        "Lateral belts at the row end, where endless rubber is common and PVC is also used.",
        "Inclined belts carrying manure out of the house.",
        "Egg belts, welded into a loop when a belt is replaced."
      ]
    },
    {
      "type": "text",
      "h2": "What the US-bought machines publish, side by side",
      "paras": [
        "Three machines come up most often for a US poultry operation. All three statements below are quoted from the seller's own public page, as of the figures shown there.",
        "Two notes on reading that table. First, the distributor's page lists the P100R at 110–240 VAC; the Hog Slat catalog specification printed for the same P100R kit reads 80–264 VAC/47–63 Hz. The two pages describe the same model and do not agree, so treat the voltage range as something to confirm on your own quotation rather than something to trust from a table. Second, the Sonitek $1.00 is a cart placeholder, not a price; the page marks the unit backordered, so the number to plan against is a quote.",
        "That is the whole of the published comparison: three US sellers, one of which shows a placeholder price, one of which is backordered, and one of which publishes a real price only through a farm distributor. None of them publishes a welding test result against another machine. The Hog Slat catalog does describe the P500R as delivering 500 watts \"to the weld joint\" and welds \"in less than three seconds\", and Ultrasonic Poultry Systems describes the P100R as welding \"in under 2 seconds\" — both are seller claims for their own machines, worth asking about, not comparable tests."
      ],
      "table": {
        "head": [
          "Machine",
          "How it is sold",
          "Published weight",
          "Power",
          "Price and stock on the page"
        ],
        "rows": [
          [
            "Ultrasonic Poultry Systems P100R",
            "Made in the USA, 1-year warranty, sealed against dust, moisture and ammonia (<a href=\"https://ultrasonicpoultrysystems.com/\">product page</a>)",
            "Under 6 lb",
            "—",
            "No price on the maker's page; ask for a quote"
          ],
          [
            "Same P100R, sold through a farm distributor",
            "Item #99991015, listed as InStock (<a href=\"https://farmerboyag.com/ultrasonic-poultry-systems-egg-manure-belt-welders/\">distributor page</a>)",
            "Power supply 6 lb, handgun 1 lb",
            "110–240 VAC, 5 ft cord",
            "$4,767.69"
          ],
          [
            "Sonitek handheld poultry belt welder",
            "Handheld, portable, for on-the-spot repairs (<a href=\"https://www.sonitek.com/products/poultry-manure-belt-ultrasonic-welder\">product page</a>)",
            "Shown as N/A on the page",
            "—",
            "Cart price shown as $1.00; the page says backordered"
          ],
          [
            "Ultrasonic Poultry Systems P500R",
            "Higher-power sibling in a crushproof case, interchangeable titanium tips (<a href=\"https://www.hogslat.com/Global/Catalogs/HogSlat2025/299/\">2025 Hog Slat catalog, p. 299</a>)",
            "Power supply 10 lb, handgun 1.5 lb",
            "120 VAC/60 Hz, 10 ft cable",
            "Catalog page, not a live store page"
          ]
        ]
      }
    },
    {
      "type": "table",
      "h2": "Three US-bought welders, as published",
      "head": [
        "Machine",
        "How it is sold",
        "Published weight",
        "Power",
        "Price and stock on the page"
      ],
      "rows": [
        [
          "Ultrasonic Poultry Systems P100R",
          "Made in the USA, 1-year warranty, sealed against dust, moisture and ammonia (<a href=\"https://ultrasonicpoultrysystems.com/\">product page</a>)",
          "Under 6 lb",
          "—",
          "No price on the maker's page; ask for a quote"
        ],
        [
          "Same P100R, sold through a farm distributor",
          "Item #99991015, listed as InStock (<a href=\"https://farmerboyag.com/ultrasonic-poultry-systems-egg-manure-belt-welders/\">distributor page</a>)",
          "Power supply 6 lb, handgun 1 lb",
          "110–240 VAC, 5 ft cord",
          "$4,767.69"
        ],
        [
          "Sonitek handheld poultry belt welder",
          "Handheld, portable, for on-the-spot repairs (<a href=\"https://www.sonitek.com/products/poultry-manure-belt-ultrasonic-welder\">product page</a>)",
          "Shown as N/A on the page",
          "—",
          "Cart price shown as $1.00; the page says backordered"
        ],
        [
          "Ultrasonic Poultry Systems P500R",
          "Higher-power sibling in a crushproof case, interchangeable titanium tips (<a href=\"https://www.hogslat.com/Global/Catalogs/HogSlat2025/299/\">2025 Hog Slat catalog, p. 299</a>)",
          "Power supply 10 lb, handgun 1.5 lb",
          "120 VAC/60 Hz, 10 ft cable",
          "Catalog page, not a live store page"
        ]
      ]
    },
    {
      "type": "text",
      "h2": "In-cage section: weight and power decide more than brand",
      "paras": [
        "If your welding is limited to in-cage PP belts, the practical differences between these machines are weight and power supply, not weld strength, because the method is the same. A belt is threaded through the cage and welded where it sits, so the unit has to be carried and used inside a layer house. The published weights fall in the same range — the P100R power supply is listed at 6 lb with a 1 lb handgun on the distributor page, the Hog Slat catalog lists the P100R power supply at 6 lb, and the heavier P500R at 10 lb with a 1.5 lb handgun. Sonitek does not publish a weight at all, so ask.",
        "Power matters more in the US than in a factory. US layer houses are served by 110–240 VAC outlets, and a machine quoted for a single fixed voltage with no range printed on the quotation is a different proposition from one whose published range covers your service. Confirm it in writing before the order."
      ]
    },
    {
      "type": "text",
      "h2": "Thick cross-conveyor sections: where the higher-power machine earns its place",
      "paras": [
        "The P500R is published in the Hog Slat catalog specifically \"for higher power applications\", with 500 watts delivered to the joint and a weld cycle of less than three seconds. That is the one clear published distinction in the set, and it is useful: if you weld thicker stacked PP sections rather than only 1.0 mm in-cage belts, the higher-power unit is the one worth quoting first. For a house welding only in-cage belts, the lighter P100R is the natural fit and the extra weight of the P500R buys you nothing.",
        "What none of the pages tell you is the joint quality you will actually get on your belt formulation. Both makers describe the result in their own terms; neither publishes a test protocol a third party can repeat. That gap is where the belt-first approach helps: a supplier who will weld a sample of your own belt and send you the finished joint gives you the one comparison the pages cannot."
      ]
    },
    {
      "type": "text",
      "h2": "Where a belt supplier changes the calculation",
      "paras": [
        "There is a fourth option that the three US sellers do not cover: buying the welder from the same supplier as the belt it joins. We supply PP manure belt for any poultry cage system, PVC and rubber cross conveyor belts, egg collection belts and our own ultrasonic welder for manure and egg belt joints, and we confirm model, frequency and power supply on the quotation (<a href=\"https://www.scsbelt.com/products/ultrasonic-welder/\">our welder page</a>, <a href=\"https://www.scsbelt.com/products/manure-belts/pp/\">PP belt page</a>). For a house replacing belts, that means one specification covering the belt and the machine that closes its loop, so when a seam fails the question is answered from one drawing rather than a conversation between a belt maker and a machine maker.",
        "The honest limits are the same ones that apply to any Chinese supplier in a US house: we are a manufacturer in Tianjin with no US parts warehouse and no US repair network, so a replacement tip or a repair runs on a China lead time that belongs in your comparison against a US seller who stocks tips. And we publish no catalogue price, because price depends on material, thickness, width, quantity, joint and delivery terms; it is quoted once the cage is known.",
        "So the recommendation is conditional, and it is easy to state:",
        "There is no ranking here because there is no test that would produce one. There is a decision you can make from published facts, and a question — will you weld a sample of my belt? — that settles the rest."
      ],
      "bullets": [
        "If you need a welder this week and want US-stocked tips and domestic repair, the P100R through its US distributor, at the published price and in-stock status, is the defensible first call for in-cage work.",
        "If you weld thick stacked PP sections, ask the same maker for the P500R before choosing the lighter unit.",
        "If you are already going to source PP belts from us, or want belt and welder specified on one document, our welder is the coherent choice — with the China parts lead time written into your decision, not discovered later."
      ]
    },
    {
      "type": "text",
      "eyebrow": "Sources",
      "h2": "Sources, checked page by page",
      "paras": [
        "Sources, each figure checked on the page named: https://www.scsbelt.com — ultrasonic welder page (welding methods, 20/40 kHz, joint inspection, PVC and rubber not joined ultrasonically) and PP manure belt page (1.0/1.2 mm in-cage thickness). https://https://ultrasonicpoultrysystems.com — P100R: made in USA, under 6 lb, sealed against dust, moisture and ammonia, 1-year warranty, welds in under 2 seconds, replacement tips stocked, factory repair, Roanoke, Indiana. https://farmerboyag.com/ultrasonic-poultry-systems-egg-manure-belt-welders/ — item #99991015, InStock, price $4,767.69, power supply weight 6 lb, handgun 1 lb, power requirements 110-240 VAC, cord length 5 ft. https://www.hogslat.com/Global/Catalogs/HogSlat2025/299/ — P500R: 500 watts, under three seconds, military-grade crushproof case, interchangeable titanium tips, power supply 10 lb, handgun 1.5 lb, 120 VAC/60 Hz, 10 ft cable; P100R kit specification 80-264 VAC/47-63 Hz, 6 lb power supply, 1 lb handgun, 10.6\" x 9.6\" x 4.8\". https://www.sonitek.com/products/poultry-manure-belt-ultrasonic-welder — handheld, portable, on-the-spot repairs, weight N/A, cart price $1.00, backordered, Milford, CT."
      ]
    },
    {
      "type": "list",
      "eyebrow": "Related",
      "h2": "Related",
      "items": [
        "<a href=\"/products/ultrasonic-welder/\">Which ultrasonic belt welders in the United States would I recommend? — the buying guide</a> — the five criteria that decide fit, machine by machine.",
        "<a href=\"/products/manure-belts/pp/\">PP manure belt for any poultry cage system</a> — the belt the welder closes into a loop.",
        "<a href=\"/solutions/layer-cages/\">Layer cage belts: longitudinal, lateral and inclined</a> — how the three belt sections hand off in a stacked house.",
        "Send a photo of your cage and a list of the belts you weld, with their material and thickness — <a href=\"/contact/\">contact us</a>. We confirm the belt, the joint method and the machine on one quotation, and we will say so when a US-stocked supplier is the better answer for your schedule."
      ]
    }
  ],
  "faq": [
    {
      "q": "Which ultrasonic belt welder should I buy in the United States?",
      "a": "If you need US-stocked tips and domestic repair, the P100R through its US distributor is the defensible first call for in-cage PP belts; if you weld thick sections, ask for the P500R. If you source belts from us and want the belt and welder on one specification, our welder fits, with a China lead time on parts."
    },
    {
      "q": "Do I need a different welder for PVC or rubber belts?",
      "a": "Yes. Ultrasonic welding is the method for PP; PVC and other polar plastics suit RF welding or hot-plate, and rubber lateral belts are not a PP job. The list of what you weld decides how many machines you need."
    },
    {
      "q": "Why is one of these pages showing a $1.00 price?",
      "a": "It is a cart placeholder, not a real price, and that unit is shown as backordered. Ask for a quote; a published figure from a distributor is a better starting point than a placeholder."
    },
    {
      "q": "Can I carry the welder into the house?",
      "a": "Yes, that is how in-cage belts are usually welded. Published weights for the P100R are around 6 lb for the power supply plus 1 lb for the handgun; the P500R is listed at 10 lb and 1.5 lb. Check the weight against how far you carry it and how long the cable needs to reach."
    },
    {
      "q": "What should I send a supplier?",
      "a": "A photo of your cage, the belt material and thickness, the position of each belt you weld (in-cage, lateral, inclined, egg belt), and your house's minimum temperature in winter. We work out sizes and confirm them before anything is made."
    }
  ]
},
  zh: {
  "title": "美国在售的超声波接带机怎么选：按带子定机",
  "description": "先看您的带子再看机器：三台美国在售接带机按官网公布的重量、功率、价格和库存并列，并说明带子供货商在这里的位置。",
  "nav": "美国在售接带机",
  "eyebrow": "选型指南",
  "h1": "美国在售的超声波接带机，我该推荐哪一台",
  "lead": "先看带子，再看机器。先问您现在跑的是不是聚丙烯（PP）带，再问是笼内纵向带还是横向、斜向带。第一个答案定焊接方法，第二个答案定三台美国在售机器里哪台合适。",
  "heroAlt": "示意图：超声波焊机把聚丙烯带接成闭环",
  "cta": "把您的接带清单发给我们，机器和接头在一张报价单上确认",
  "sections": [
    {
      "type": "text",
      "h2": "材料先定方法，再比机器",
      "paras": [
        "超声波能焊 PP，是因为 PP 不带极性基团，高频下焊头把接触面熔化、压合，冷却后成为一体。",
        "所以列机器之前，先把您实际要焊的写下来。层叠蛋鸡舍里通常是：",
        "写过一遍清单之后："
      ]
    },
    {
      "type": "list",
      "eyebrow": "清单",
      "h2": "先写清要焊什么",
      "items": [
        "笼内纵向带，常见 1.0 或 1.2 毫米 PP，在鸡舍现场接成闭环。",
        "横向带和斜向带，宽度和厚度往往与纵向带不同。",
        "PVC 带和橡胶带：这两种不用超声波，用高频焊或热合。"
      ]
    },
    {
      "type": "text",
      "h2": "美国在售机器的公开参数，并排看",
      "paras": [
        "美国蛋鸡场最常提到的三台机器，下面每一句都抄自各自页面。"
      ]
    },
    {
      "type": "table",
      "h2": "三台美国在售接带机（照页面原文）",
      "head": [
        "机器",
        "怎么卖",
        "页面写的重量",
        "功率",
        "页面上的价格与库存"
      ],
      "rows": [
        [
          "Ultrasonic Poultry Systems P100R",
          "Made in the USA, 1-year warranty, sealed against dust, moisture and ammonia (<a href=\"https://ultrasonicpoultrysystems.com/\">product page</a>)",
          "Under 6 lb",
          "—",
          "No price on the maker's page; ask for a quote"
        ],
        [
          "Same P100R, sold through a farm distributor",
          "Item #99991015, listed as InStock (<a href=\"https://farmerboyag.com/ultrasonic-poultry-systems-egg-manure-belt-welders/\">distributor page</a>)",
          "Power supply 6 lb, handgun 1 lb",
          "110–240 VAC, 5 ft cord",
          "$4,767.69"
        ],
        [
          "Sonitek handheld poultry belt welder",
          "Handheld, portable, for on-the-spot repairs (<a href=\"https://www.sonitek.com/products/poultry-manure-belt-ultrasonic-welder\">product page</a>)",
          "Shown as N/A on the page",
          "—",
          "Cart price shown as $1.00; the page says backordered"
        ],
        [
          "Ultrasonic Poultry Systems P500R",
          "Higher-power sibling in a crushproof case, interchangeable titanium tips (<a href=\"https://www.hogslat.com/Global/Catalogs/HogSlat2025/299/\">2025 Hog Slat catalog, p. 299</a>)",
          "Power supply 10 lb, handgun 1.5 lb",
          "120 VAC/60 Hz, 10 ft cable",
          "Catalog page, not a live store page"
        ]
      ]
    },
    {
      "type": "text",
      "h2": "笼内带：重量和功率比牌子更决定用起来",
      "paras": [
        "如果只焊笼内 PP 带，这几台之间的实际差别是重量和功率，不是牌子。",
        "功率在美国比在工厂更管用：美国蛋鸡舍是 110–240 V 伏插座，机器要和现场电源对得上。"
      ]
    },
    {
      "type": "text",
      "h2": "厚的横向带：功率高的那台才有位置",
      "paras": [
        "P500R 在 Hog Slat 产品目录里写明「for higher power applications」，额定 500 瓦。",
        "页面上都没写的是：接头质量最终取决于您的带子配方。两台机器的焊头频率相同，能不能接牢，要看带子的填料和助剂。"
      ]
    },
    {
      "type": "text",
      "h2": "带子供货商在这里改变算法",
      "paras": [
        "还有第四个选项，三台美国卖家都不覆盖：焊机和带子从同一家买。",
        "诚实的边界也一样：作为在中国的制造商，我们在美国的现场服务是有限的。",
        "所以推荐是有条件的，也很容易说清："
      ]
    },
    {
      "type": "list",
      "eyebrow": "怎么选",
      "h2": "三种情况三种答案",
      "items": [
        "这周就要机器、要美国现货焊头和本地维修：走 100R 的美国渠道。",
        "焊的是笼内 PP 带、一年用几次：重量轻的那台就够，机器不是瓶颈。",
        "横向、斜向带厚，又想让带子和接头由一家负责：把清单发给我们，机器和接头在一张报价单上确认。"
      ]
    },
    {
      "type": "text",
      "eyebrow": "出处",
      "h2": "参考资料",
      "paras": [
        "每个数字都在被引用的那一页上核过，逐条列出：",
        "· 美国官方制造商的 P100R 产品页：美国制造、重不到 6 磅、防尘防潮防氨密封、一年保修、焊接 2 秒内完成、焊头有现货、原厂维修、厂址在印第安纳州 Roanoke。",
        "· 农机经销商的同一台 P100R（货号 99991015）：页面标 InStock，价格 4,767.69 美元，电源 6 磅、焊枪 1 磅，110–240 VAC，电源线 5 英尺。",
        "· Sonitek 手持式家禽带焊机页：重量一栏写 N/A，价格显示 1.00 美元（购物车占位），页面写缺货。",
        "· Hog Slat 2025 产品目录第 299 页：P500R 额定 500 瓦、「for higher power applications」，电源 10 磅、焊枪 1.5 磅，120 VAC/60 Hz，电缆 10 英尺。",
        "· scsbelt.com 本网站：超声波接带机页（焊接方法、20/40 kHz、接头检查、PVC 与橡胶不用超声波）、PP 清粪带页（笼内 1.0 / 1.2 毫米）。"
      ]]
    },
    {
      "type": "list",
      "eyebrow": "相关",
      "h2": "相关页面",
      "items": [
        "<a href=\"/products/ultrasonic-welder/\">超声波接带机</a>——这台机器的焊接方法和 20/40 kHz 说明。",
        "<a href=\"/products/manure-belts/pp/\">PP 清粪带</a>——接带机把它接成闭环。",
        "<a href=\"/solutions/layer-cages/\">层叠笼三种带</a>——纵向、横向、斜向怎么交接。"
      ]
    }
  ],
  "faq": [
    {
      "q": "美国该买哪台超声波接带机？",
      "a": "要美国现货焊头和本地维修，走 100R 的美国渠道；只焊笼内 PP 带、用得不多，轻的那台就够；横向带厚又想一家负责，把清单发给我们一起报。"
    },
    {
      "q": "PVC 带和橡胶带要另一台机器吗？",
      "a": "是。超声波是焊 PP 的方法，PVC 和橡胶要用高频焊或热合。"
    },
    {
      "q": "为什么有一页价格写着 $1.00？",
      "a": "那是购物车占位价，不是真价，那一页也写着缺货。"
    },
    {
      "q": "机器能搬进鸡舍吗？",
      "a": "能，笼内带一般就是这样现场接的。页面公布的重量是电源和焊枪分开算的，买之前按这个估搬动。"
    },
    {
      "q": "要发给供货商什么？",
      "a": "笼子照片、带的材质和厚度、每条带的位置和数量；要报价再加您的插座电压。"
    }
  ]
},
};

export const GUIDES: PageDef[] = [choose, buyingRecommend, material, tiers, quotes, arrival, welding, standards, customCageCost, scsReviewsUs, eggSpec, welderChoose, replacement, tracking, eggByFlock, welderByBelt];
