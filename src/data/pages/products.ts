import type { PageDef } from '../../lib/types';

export const productsHub: PageDef = {
  key: 'products', path: 'products/', template: 'standard', heroImg: 'ai-loop-belt-run',
  en: {
    title: 'Products: PP Manure Belt, Ultrasonic Welder, Belt Series | SCS',
    description: 'Main product: PP manure belt for any poultry cage system. Secondary: ultrasonic welder for manure belt and egg belt joints. Series: egg belt, PVC manure belt, PVC and rubber cross conveyor belts.',
    nav: 'Products', eyebrow: 'Product range',
    h1: 'Products',
    lead: 'Our main product is PP manure belt for any poultry cage system. Next comes the ultrasonic welder, then the belt series. Other equipment parts or a complete system — ask us.',
    heroAlt: 'Illustration: a white belt running over rollers into the distance in a clean hall',
    sections: [
      {
        type: 'table', eyebrow: 'Main product first', h2: 'Our products',
        thumbs: ['client-pp-in-cages', 'client-welder-unit', 'client-egg-belt-woven', 'client-pvc-roll', 'ai-lateral-belt-16x9', 'client-rubber-coil', 'ai-layer-aisle-4x5'],
        head: ['', 'Product', 'What it is'],
        rows: [
          ['Main product', '<a href="/products/manure-belts/pp/">PP manure belt</a>', 'White PP manure belt for any poultry cage system'],
          ['Secondary product', '<a href="/products/ultrasonic-welder/">Ultrasonic welder</a>', 'Joins any manure belt and egg belt'],
          ['Belt series', '<a href="/products/egg-belts/">Egg belt</a>', 'Polypropylene, matched to your egg channel'],
          ['Belt series', '<a href="/products/manure-belts/pvc/">PVC manure belt</a>', 'Green PVC, can be joined into a closed loop'],
          ['Belt series', '<a href="/products/manure-belts/lateral/">PVC cross conveyor belt</a>', 'The cross belt at the end of the rows'],
          ['Belt series', '<a href="/products/manure-belts/rubber/">Rubber cross conveyor belt</a>', 'Endless black rubber cross belt'],
          ['On request', '<a href="/products/accessories/">Parts & complete systems</a>', 'Other equipment parts, or a complete cage system'],
        ],
        note: 'Just send a photo of your cage, or leave your number — we work out the sizes and confirm them with you.',
      },
    ],
  },
  zh: {
    title: '产品中心：PP 清粪带、超声波焊机、带子系列｜星华兴（SCS）',
    description: '主打 PP 清粪带，适配各种禽类笼养系统；其次超声波焊机，焊清粪带、集蛋带接头；系列产品：集蛋带、PVC 清粪带、PVC 和橡胶横向输送带。',
    nav: '产品中心', eyebrow: '产品',
    h1: '产品中心',
    lead: '主打 PP 清粪带，各种禽类笼养系统都能配；其次是超声波焊机，再是带子系列。其他设备配件或整套系统，也欢迎咨询。',
    heroAlt: '示意图：干净的厂房里，白色带子沿托辊伸向远处',
    sections: [
      {
        type: 'table', eyebrow: '主打在前', h2: '我们的产品',
        thumbs: ['client-pp-in-cages', 'client-welder-unit', 'client-egg-belt-woven', 'client-pvc-roll', 'ai-lateral-belt-16x9', 'client-rubber-coil', 'ai-layer-aisle-4x5'],
        head: ['', '产品', '是什么'],
        rows: [
          ['主打产品', '<a href="/zh/products/manure-belts/pp/">PP 清粪带</a>', '白色 PP 清粪带，适配各种禽类笼养系统'],
          ['次主打', '<a href="/zh/products/ultrasonic-welder/">超声波焊机</a>', '焊各种清粪带、集蛋带接头'],
          ['带子系列', '<a href="/zh/products/egg-belts/">集蛋带</a>', '聚丙烯，宽度按蛋槽配'],
          ['带子系列', '<a href="/zh/products/manure-belts/pvc/">PVC 清粪带</a>', '绿色 PVC，可接成闭环'],
          ['带子系列', '<a href="/zh/products/manure-belts/lateral/">PVC 横向输送带</a>', '笼组尾端的横向带'],
          ['带子系列', '<a href="/zh/products/manure-belts/rubber/">橡胶横向输送带</a>', '黑色环形橡胶横向带'],
          ['欢迎咨询', '<a href="/zh/products/accessories/">配件与整套设备</a>', '其他设备配件，或整套笼养系统'],
        ],
        note: '发张笼子照片，或者留个电话就行。尺寸我们来算，再跟您确认。',
      },
    ],
  },
};

export const manureHub: PageDef = {
  key: 'manure-belts', path: 'products/manure-belts/', template: 'standard', parents: ['products'], heroImg: 'ai-loop-belt-roller', productField: 'pp',
  en: {
    title: 'Poultry Manure Belts: PP, PVC, Rubber, Lateral, Inclined | SCS',
    description: 'Manure belts for stacked cages: white PP in-cage belts, green PVC and black rubber closed-loop belts, lateral and inclined belts, sized to your cage.',
    nav: 'Manure belts', eyebrow: 'Manure belts',
    h1: 'Manure belts for poultry cages',
    lead: 'Three sections, one system. We supply the belt for each section and help you match material, width and joint to your house.',
    heroAlt: 'Illustration: a white belt wrapping a chrome drive roller in a bright workshop',
    cta: 'Send a photo of your cage',
    sections: [
      { type: 'cards', eyebrow: 'By material', h2: 'White, green or black — each has its place', keys: ['pp', 'pvc', 'rubber'] },
      { type: 'cards', eyebrow: 'By position', h2: 'The two sections outside the cage', keys: ['lateral', 'inclined'] },
      { type: 'diagram', eyebrow: 'One line', h2: 'One manure line, three belt sections', body: 'In a stacked layer house, every tier has its own longitudinal belt under the cage. At the end of the row, a lateral belt collects manure from all tiers and passes it to an inclined belt that carries it out of the house.', link: { href: '/solutions/layer-cages/', label: 'See the layer-cage solution' } },
      {
        type: 'table', eyebrow: 'Order checklist', h2: 'What every manure belt order specifies',
        head: ['Item', 'Why it matters'],
        rows: [
          ['Material', 'PP, PVC and rubber differ in weight, cold behaviour and joining method'],
          ['Thickness (mm)', 'Determines material per m² and stiffness'],
          ['Width (mm)', 'Must match the cage; there is no universal width'],
          ['Length / loop length', 'A closed loop is about twice the row length plus roller wrap and take-up'],
          ['Joint', 'Welded on site or at the factory; method must suit the material'],
          ['Pricing unit', 'Per m², per linear metre or per roll — compare like with like'],
        ],
      },
    ],
    faq: [
      { q: 'Are all stacked layer cages fitted with PP manure belts?', a: 'Not all. PP is the common choice inside the cage, and China’s 2023 MARA guidance recommends virgin polypropylene for manure conveyor belts. Some local standards also allow PVC. Follow your cage maker’s drawing.' },
      { q: 'Do in-cage and outside belts use the same material?', a: 'Not necessarily. A common arrangement is PP inside the cage and endless rubber belts on the lateral and inclined sections; your system drawing decides.' },
      { q: 'Is there a standard manure belt width?', a: 'No. Width follows the cage model. International equipment catalogues list widths from a few hundred millimetres up to 2,800 mm. Send us your drawing or measured cage floor.' },
    ],
  },
  zh: {
    title: '清粪带：PP、PVC、橡胶、横向、斜向｜星华兴（SCS）',
    description: '层叠鸡笼清粪带：白色 PP 笼内带，绿色 PVC、黑色橡胶闭环带，横向、斜向清粪带，按笼子尺寸做。',
    nav: '清粪带', eyebrow: '清粪带',
    h1: '禽类笼养清粪带',
    lead: '三段带子，一套系统。每一段的带子我们都做，材质、宽度、接头按您的鸡舍配。',
    heroAlt: '示意图：明亮车间里，白色带子绕过镀铬驱动辊',
    cta: '发张笼子照片',
    sections: [
      { type: 'cards', eyebrow: '按材质', h2: '白、绿、黑，各有各的位置', keys: ['pp', 'pvc', 'rubber'] },
      { type: 'cards', eyebrow: '按位置', h2: '笼外的两段', keys: ['lateral', 'inclined'] },
      { type: 'diagram', eyebrow: '一条线', h2: '一条清粪线，三段带子', body: '层叠蛋鸡舍里，每层笼底一条纵向带；笼组尾端的横向带接住各层落下的粪，交给斜向带送出鸡舍。', link: { href: '/zh/solutions/layer-cages/', label: '看层叠笼方案' } },
      {
        type: 'table', eyebrow: '下单清单', h2: '每张清粪带订单都要写明的',
        head: ['项目', '为什么要写明'],
        rows: [
          ['材质', 'PP、PVC、橡胶重量、低温表现、接头方法都不同'],
          ['厚度（毫米）', '决定每平方米用料和挺度'],
          ['宽度（毫米）', '要对上笼子，没有统一宽度'],
          ['长度 / 闭环周长', '闭环带约为 2 倍列长，加上绕辊和张紧余量'],
          ['接头', '现场焊还是厂里焊，方法要对材质'],
          ['计价单位', '按平方米、延长米还是按卷，比价先统一'],
        ],
      },
    ],
    faq: [
      { q: '层叠笼都用 PP 清粪带吗？', a: '不都是。笼内常用 PP，农业农村部 2023 年指导意见写的是清粪传送带宜用全新聚丙烯；也有地方标准写 PVC 或 PP。以笼厂图纸为准。' },
      { q: '笼内和笼外的带子是同一种材质吗？', a: '不一定。常见配法是笼内 PP，笼外横向、斜向用环形橡胶带，以方案图为准。' },
      { q: '清粪带有标准宽度吗？', a: '没有，跟着笼型走；国际设备厂目录里从几百毫米到 2800 毫米都有。请发图纸或量好的笼底尺寸。' },
    ],
  },
};

export const pp: PageDef = {
  key: 'pp', path: 'products/manure-belts/pp/', template: 'standard', parents: ['products', 'manure-belts'], heroImg: 'client-pp-roll-shaft', productField: 'pp', schemaProduct: { material: 'Polypropylene (PP)', madeBySCS: true },
  en: {
    title: 'White PP Manure Belt, Width to Your Cage | SCS',
    description: 'Our main product: white polypropylene manure belt for any poultry cage system. Width to your cage, ultrasonic or hot-plate joints. Send a photo of your cage.',
    nav: 'PP manure belt', eyebrow: 'Main product',
    h1: 'PP manure belt',
    lead: 'Our main product. White polypropylene manure belt for any poultry cage system, under every tier. Supplied in rolls, sized to your cage — send a photo and we confirm the size with you.',
    heroAlt: 'Roll of white PP manure belt on a steel shaft in the workshop', heroCaption: 'White PP manure belt, wound into a roll.',
    cta: 'Send a photo of your cage — we size the PP belt',
    sections: [
      { type: 'text', eyebrow: '01 / Position', h2: 'Where it goes', paras: ['One belt per tier, running the full length of the row beneath the cage floor. At the drive end, a scraper drops the manure onto the lateral belt. A closed loop: the upper run carries manure, the lower run returns.'], img: { img: 'client-pp-row-ends', alt: 'White PP manure belt at the ends of the cage rows', caption: 'White PP belt at the cage-row ends.', ratio: '4/3', pos: 'center 40%' } },
      { type: 'text', eyebrow: '02 / Material', h2: 'Why polypropylene', bullets: ['<strong>Light</strong> — PP density is about 0.90–0.91 g/cm³, lighter than water.', '<strong>Resistant</strong> to the non-oxidising acids and alkalis in manure.', '<strong>Recommended material:</strong> China’s 2023 MARA technical guidance for stacked layer housing states manure conveyor belts should preferably use virgin polypropylene with anti-static, anti-ageing and anti-deviation properties.'], img: { img: 'ai-belt-macro-16x9', alt: 'Illustration: close-up of a smooth white PP belt surface in raking light' }, flip: true },
      { type: 'callout', tone: 'note', title: 'Know the limits', body: 'PP becomes more brittle at low temperatures and slowly stretches under constant tension, more so in summer heat. Formulation, correct tension and a square installation matter more than the material name. If your house runs cold in winter, tell us the minimum temperature when you enquire.' },
      {
        type: 'table', spec: true, eyebrow: '03 / Specification', h2: 'What we confirm on your order',
        head: ['Parameter', 'SCS', 'Industry reference'],
        rows: [
          ['Material', 'White polypropylene', 'MARA 2023: virgin PP preferred'],
          ['Thickness', 'Specified per order', 'Stacked layer cages commonly use 1.0 or 1.2 mm; international catalogues list 0.8 / 1.0 / 1.2 / 1.5 mm'],
          ['Width', 'To your cage drawing', 'No universal width'],
          ['Supply form', 'Rolls', 'In-cage belts are commonly supplied in rolls and welded into a loop on site'],
          ['Joint', 'Ultrasonic or hot-plate weld', 'PP is generally unsuitable for RF welding'],
        ],
      },
      {
        type: 'table', id: 'compliance', eyebrow: '04 / Compliance and safety', h2: 'Compliance references',
        intro: 'Our recommendations cite the documents below so that a buyer or importer can check them independently. They are the same references listed on our quality page.',
        head: ['Reference', 'What it covers'],
        rows: [
          ['China MARA Technical Guidance for Vertical Layer Production (2023)', 'Belt material for stacked layer housing: virgin polypropylene with anti-static, anti-ageing and anti-deviation properties.'],
          ['T/CAAA 152—2025, Installation requirements for stacked layer cage equipment (draft; effective 30 Jan 2026)', 'Installation requirements, including a welding ambient temperature of not less than 10 °C and no welding below 0 °C.'],
          ['DB3201/T 1024—2020, Nanjing stacked-cage management code', 'Management practice for stacked cage systems in Nanjing.'],
        ],
        note: 'Reference numbers are quoted as published; check the current version with the issuing body before relying on a clause.',
      },
      { type: 'list', eyebrow: '04 / Compliance and safety', h2: 'How quality is controlled', intro: 'Four steps, the same ones described on our quality page.', items: ['<strong>Specify</strong> — from your cage drawing, or from the measured cage floor, tiers and row length.', '<strong>Confirm in writing</strong> — material, thickness, width, length, quantity and joint method are stated on the quotation.', '<strong>Prepare</strong> — belts are made to that specification and wound into rolls, or joined into closed loops where specified.', '<strong>Check on arrival</strong> — width and thickness are measured at several points with a tape and caliper against the quotation before the belt is installed. See our <a href="/quality/">quality page</a>.'] },
      { type: 'callout', tone: 'note', title: 'About certificates', body: 'We list only certificates and test reports we actually hold, each with its number and issuing body, so that you can check it. We do not display ISO, CE, FDA or SGS wording or logos in place of a document. Ask us which documents apply to your order and we will send a copy.' },
      { type: 'list', eyebrow: '05 / Installation', h2: 'Installation notes', items: ['Let new belt acclimatise in the house for 12 hours before installing.', 'Weld joints in a suitable ambient temperature: the T/CAAA 152—2025 draft calls for ≥10 °C and no welding below 0 °C.', 'Tension evenly on both sides — only until the belt stops slipping; over-tension stretches the belt and stops it tracking.', 'Run empty before birds go in.', 'Lock out power before adjusting tension, cleaning rollers or making a joint.'] },
      { type: 'gallery', eyebrow: 'From our workshop', h2: 'PP belt, from roll to cage', items: [
        { img: 'client-truck-rolls', alt: 'Flatbed truck loaded with palletised rolls of belt', caption: 'Rolls loaded for delivery.' },
        { img: 'client-site-install', alt: 'Looking up through a stacked cage with a white manure belt on every tier', caption: 'A belt on every tier of a stacked cage.' },
        { img: 'client-pp-in-cages', alt: 'PP manure belts installed in a multi-tier cage system', caption: 'Installed in a multi-tier cage.' },
      ] },
    ],
    faq: [
      { q: 'What thickness of PP manure belt is typical?', a: 'For stacked layer cages, 1.0 mm and 1.2 mm are the most common. Choose based on row length, manure moisture and installation accuracy; we confirm thickness on your quotation.' },
      { q: 'How long does a PP manure belt last?', a: 'There is no reliable single figure. Life depends on the material, tension, roller condition, manure build-up on rollers and whether the belt edge rubs the frame.' },
      { q: 'Can PP belts be joined by high-frequency welding?', a: 'Generally not — PP is non-polar. PP belts are joined by ultrasonic or hot-plate welding. PVC belts can be RF-welded.' },
      { q: 'Do PP belts crack in winter?', a: 'PP becomes more brittle in the cold; how cold depends on the formulation. Tell us your minimum house temperature and avoid welding below 0 °C.' },
      { q: 'What certificates can SCS provide for its PP manure belts?', a: 'We list only the certificates and test documents we actually hold, with the number and issuing body of each, so that they can be checked. Ask us for a copy of any document listed when you enquire.' },
      { q: 'How does SCS control belt quality before shipment?', a: 'Material, thickness, width, length, quantity and joint method are confirmed in writing on the quotation. Belts are made to that specification and wound into rolls, or joined into closed loops. Width and thickness are measured against the quotation on arrival, before installation.' },
    ],
  },
  zh: {
    title: '白色 PP 清粪带，宽度按您的笼子定｜星华兴（SCS）',
    description: '主打白色 PP 清粪带，适配各种禽类笼养系统。宽度按笼子定，超声波焊或热熔焊接头。发张笼子照片就行。',
    nav: 'PP 清粪带', eyebrow: '主打产品',
    h1: 'PP 清粪带',
    lead: '主打产品。白色聚丙烯清粪带，适配各种禽类笼养系统，装在每层笼底。成卷供货，尺寸按您的笼子：发张照片，我们算好再跟您确认。',
    heroAlt: '车间里钢轴上的一卷白色 PP 清粪带', heroCaption: '成卷的白色 PP 清粪带。',
    cta: '发张笼子照片，PP 带尺寸我们来算',
    sections: [
      { type: 'text', eyebrow: '01 / 位置', h2: '用在哪里', paras: ['每层一条，沿整列笼底铺设；在驱动端由刮粪条把粪刮落到横向带上。闭环运行：上段承粪，下段回程。'], img: { img: 'client-pp-row-ends', alt: '笼列端头的白色 PP 清粪带', caption: '笼列端头的白色 PP 带。', ratio: '4/3', pos: 'center 40%' } },
      { type: 'text', eyebrow: '02 / 材质', h2: '为什么用 PP', bullets: ['<strong>轻</strong>——聚丙烯密度约 0.90–0.91 克每立方厘米，比水轻。', '<strong>耐</strong>鸡粪里的非氧化性酸碱。', '<strong>推荐用料：</strong>农业农村部 2023 年《蛋鸡立体养殖技术指导意见》写明清粪传送带宜采用全新聚丙烯，具备防静电、抗老化、防跑偏功能。'], img: { img: 'ai-belt-macro-16x9', alt: '示意图：侧光下白色 PP 带面的近景' }, flip: true },
      { type: 'callout', tone: 'note', title: '要知道的', body: 'PP 低温下会变脆，长期绷着会慢慢拉长，夏天更明显。配方、张紧是否合适、安装正不正，比材质名字更关键。冬天鸡舍冷的，顺便告诉我们最低气温。' },
      {
        type: 'table', spec: true, eyebrow: '03 / 规格', h2: '下单时我们确认的',
        head: ['参数', '星华兴（SCS）', '行业参考'],
        rows: [
          ['材质', '白色聚丙烯', '农业农村部 2023：宜用全新聚丙烯'],
          ['厚度', '按订单确认', '层叠蛋鸡笼常见 1.0 或 1.2 毫米；国际目录分 0.8 / 1.0 / 1.2 / 1.5 毫米'],
          ['宽度', '按笼厂图纸', '没有统一宽度'],
          ['供货形式', '成卷', '笼内带通常成卷供货，现场穿笼焊成环'],
          ['接头', '超声波焊或热熔焊', 'PP 一般不适合高频焊'],
        ],
      },
      {
        type: 'table', id: 'compliance', eyebrow: '04 / 合规与安全', h2: '我们引用的合规依据',
        intro: '我们的建议都引用下面这几份文件，采购方和进口商可以自己去核。与质量页上列的同一批。',
        head: ['依据', '涉及什么'],
        rows: [
          ['农业农村部《蛋鸡立体养殖技术指导意见》(2023)', '立体养殖笼具的清粪带用料：宜采用全新聚丙烯，并具备防静电、抗老化、防跑偏功能。'],
          ['T/CAAA 152—2025《层叠式蛋鸡笼养设备安装要求》(征求意见稿，2026 年 1 月 30 日起实施)', '安装要求，包括焊接环境温度宜不低于 10 ℃、低于 0 ℃ 不应焊接。'],
          ['DB3201/T 1024—2020《南京层叠式笼养管理规范》', '南京地区层叠笼养的管理规范。'],
        ],
        note: '标准编号按发布时原文照录；引用具体条款前请向发布机构核对现行版本。',
      },
      { type: 'list', eyebrow: '04 / 合规与安全', h2: '质量是怎么管的', intro: '四步，与我们的质量页一致。', items: ['<strong>问清</strong>——按笼厂图纸，或按实测的笼底、层数、列长来定。', '<strong>书面确认</strong>——材质、厚度、宽度、长度、数量、接头方式，都写在报价单上。', '<strong>备货</strong>——按确认的规格生产，成卷，或按要求接成闭环。', '<strong>到货核</strong>——装带之前，用卷尺和卡尺在多处量宽度和厚度，跟报价单核对。详见<a href="/zh/quality/">质量页</a>。'] },
      { type: 'callout', tone: 'note', title: '关于证书', body: '我们只列实际持有、拿得出证书或检测报告的项目，每项写明编号和发证机构，方便您核查。不用 ISO、CE、FDA、SGS 的文字或标识代替文件。问我们哪一种文件适用于您的订单，我们会提供复印件。' },
      { type: 'list', eyebrow: '05 / 安装', h2: '安装要点', items: ['新带先在鸡舍里放 12 小时再装。', '焊接环境温度要合适：T/CAAA 152—2025 征求意见稿写的是宜不低于 10 ℃，低于 0 ℃ 不应焊接。', '两边均匀张紧，紧到不打滑即可；过紧会拉长带子，也纠不了偏。', '上鸡前空转试车。', '调张紧、清辊子、做接头前先断电上锁。'] },
      { type: 'gallery', eyebrow: '来自我们车间', h2: 'PP 带：从成卷到上笼', items: [
        { img: 'client-truck-rolls', alt: '平板车上码放整齐的带卷', caption: '装车待发的带卷。' },
        { img: 'client-site-install', alt: '从下往上看层叠笼，每层都有白色清粪带', caption: '层叠笼每层一条带。' },
        { img: 'client-pp-in-cages', alt: '装在多层笼组里的 PP 清粪带', caption: '装进多层笼组。' },
      ] },
    ],
    faq: [
      { q: 'PP 清粪带一般多厚？', a: '层叠蛋鸡笼常见 1.0 和 1.2 毫米。看列长、粪的干湿、安装精度来选，厚度在报价单上确认。' },
      { q: 'PP 清粪带能用多久？', a: '没有可靠的统一年数。寿命取决于用料、张紧、辊子状态、辊上粘粪和带边是否蹭笼架。' },
      { q: 'PP 带能用高频焊吗？', a: '一般不能，PP 是非极性材料，用超声波焊或热熔焊；PVC 带才适合高频焊。' },
      { q: 'PP 带冬天会脆裂吗？', a: 'PP 低温下会变脆，耐冻程度看配方。顺便告诉我们鸡舍最低气温；低于 0 ℃ 不要焊接。' },
      { q: '星华兴（SCS）的 PP 清粪带能提供哪些证书？', a: '我们只列实际持有、拿得出证书或检测报告的项目，每项写明编号和发证机构，方便您核查。咨询时可向我们索取所列入文件的复印件。' },
      { q: '发货前质量是怎么管的？', a: '材质、厚度、宽度、长度、数量、接头方式都写在报价单上，按这份规格生产，成卷或接成闭环。到货后装带前，多处量宽度和厚度跟报价单核对。' },
    ],
  },
};

export const pvc: PageDef = {
  key: 'pvc', path: 'products/manure-belts/pvc/', template: 'standard', parents: ['products', 'manure-belts'], heroImg: 'client-pvc-roll', productField: 'pvc', schemaProduct: { material: 'PVC' },
  en: {
    title: 'Green PVC Manure Belt, Closed Loop | SCS',
    description: 'Green PVC manure belt supplied as a closed loop for poultry manure removal. RF-weldable material. Tell us the section, width, loop length and winter low.',
    nav: 'PVC manure belt', eyebrow: 'Belt series · PVC',
    h1: 'PVC manure belt',
    lead: 'A green PVC belt, which can be delivered joined into a closed loop.',
    heroAlt: 'Green PVC manure belt', heroCaption: 'Green PVC manure belt.',
    cta: 'Ask about PVC belt',
    sections: [
      {
        type: 'table', eyebrow: '01 / Compare', h2: 'PVC vs PP at a glance',
        head: ['', 'PVC', 'PP'],
        rows: [
          ['Density (raw material)', 'Rigid PVC ≈ 1.38–1.55 g/cm³', '≈ 0.90–0.91 g/cm³'],
          ['Joining', 'Suited to RF (high-frequency) welding', 'Ultrasonic or hot-plate; RF generally unsuitable'],
          ['Cold', 'Stiffens at low temperatures — rating depends on the grade', 'Becomes more brittle — depends on formulation'],
        ],
        note: 'Finished belt weight depends on construction (e.g. fabric core) — confirmed on your quotation.',
      },
      { type: 'list', eyebrow: '02 / We confirm', h2: 'What we confirm with you', items: ['Section of the system it serves', 'Belt width', 'Loop length (or equipment drawing)', 'Minimum winter temperature', 'Joint location'], img: { img: 'client-pvc-detail', alt: 'Close-up of the green PVC belt surface and roll edge', caption: 'Green PVC belt, close up.', ratio: '4/3' } },
    ],
    faq: [
      { q: 'Can PVC manure belts be RF-welded?', a: 'Yes, PVC is a polar material and suits RF welding. Follow the belt and welder manufacturer’s instructions for overlap and settings.' },
      { q: 'Does a guide strip stop tracking problems?', a: 'It helps, but dirty, misaligned rollers or an uneven frame still cause tracking. Guide strips also need larger roller diameters.' },
    ],
  },
  zh: {
    title: '绿色 PVC 清粪带（闭环）｜星华兴（SCS）',
    description: '绿色 PVC 清粪带，闭环交付，用于禽舍清粪。PVC 料适合高频焊。用在哪一段、尺寸，我们跟您确认。',
    nav: 'PVC 清粪带', eyebrow: '带子系列 · PVC',
    h1: 'PVC 清粪带',
    lead: '绿色 PVC 带，可接成闭环交付。',
    heroAlt: '绿色 PVC 清粪带', heroCaption: '绿色 PVC 清粪带。',
    cta: '咨询 PVC 带',
    sections: [
      {
        type: 'table', eyebrow: '01 / 对照', h2: 'PVC 与 PP 对照',
        head: ['', 'PVC', 'PP'],
        rows: [
          ['原料密度', '硬质 PVC 约 1.38–1.55 g/cm³', '约 0.90–0.91 g/cm³'],
          ['接头', '适合高频焊', '超声波焊或热熔焊，一般不适合高频'],
          ['低温', '低温下变硬，看具体型号', '低温下变脆，看配方'],
        ],
        note: '成品带重量看结构（如是否带织物芯），以报价单为准。',
      },
      { type: 'list', eyebrow: '02 / 跟您确认', h2: '我们跟您确认这几项', items: ['用在哪一段', '带宽', '闭环周长（或设备图纸）', '冬季最低气温', '接头在哪里做'], img: { img: 'client-pvc-detail', alt: '绿色 PVC 带面和卷边近景', caption: '绿色 PVC 带近景。', ratio: '4/3' } },
    ],
    faq: [
      { q: 'PVC 清粪带能用高频焊吗？', a: '能，PVC 含极性分子，适合高频焊；搭接和参数按带子和焊机说明书。' },
      { q: '加了导条就不会跑偏吗？', a: '有帮助，但辊子粘粪、装歪、机架不平照样会跑偏；带导条的带子对滚筒直径要求也更大。' },
    ],
  },
};

export const rubber: PageDef = {
  key: 'rubber', path: 'products/manure-belts/rubber/', template: 'standard', parents: ['products', 'manure-belts'], heroImg: 'client-rubber-coil', productField: 'rubber', schemaProduct: { material: 'Rubber' },
  en: {
    title: 'Rubber Cross Conveyor Belt for Poultry Houses | SCS',
    description: 'Black rubber cross conveyor belt, supplied as a closed loop, for the cross (lateral) section of poultry manure systems. Sized to your house and confirmed with you.',
    nav: 'Rubber cross conveyor belt', eyebrow: 'Belt series · Rubber',
    h1: 'Rubber cross conveyor belt',
    lead: 'Endless black rubber belt for the cross conveyor at the end of the rows, and other sections outside the cage.',
    heroAlt: 'Coiled black rubber manure belt', heroCaption: 'Black rubber manure belt.',
    cta: 'Ask about rubber cross conveyor belt',
    sections: [
      { type: 'text', eyebrow: '01 / Position', h2: 'Where rubber belts work', paras: ['Inside the cage, PP is the usual choice. Outside it — on the lateral section at the row end and the inclined section leaving the house — endless rubber belts are common. Rubber and PP divide the work by position; one does not replace the other.'], img: { img: 'client-rubber-detail', alt: 'Close-up of the coiled black rubber manure belt', caption: 'Black rubber belt, close up.', ratio: '4/3' } },
      { type: 'list', eyebrow: '02 / We confirm', h2: 'What we confirm with you', items: ['Lateral or inclined', 'Width and loop length', 'Cage model, tiers, row length (or drawing)', 'Where the manure goes', 'Minimum winter temperature'] },
    ],
    faq: [
      { q: 'Is a rubber manure belt just a different colour of PP belt?', a: 'No. The materials differ, and so do the typical positions, thickness, joint method and cold behaviour. Specify each separately.' },
      { q: 'Can rubber manure belts be used in very cold regions?', a: 'Check the cold rating of the specific belt in writing and tell us your site’s winter minimum.' },
    ],
  },
  zh: {
    title: '橡胶横向输送带（闭环）｜星华兴（SCS）',
    description: '黑色橡胶横向输送带，闭环交付，用在禽舍清粪系统笼组尾端的横向段，尺寸按鸡舍定、跟您确认。',
    nav: '橡胶横向输送带', eyebrow: '带子系列 · 橡胶',
    h1: '橡胶横向输送带',
    lead: '黑色环形橡胶带，用在笼组尾端的横向输送段，也用在笼外其他段。',
    heroAlt: '盘起的黑色橡胶清粪带', heroCaption: '黑色橡胶清粪带。',
    cta: '咨询橡胶横向输送带',
    sections: [
      { type: 'text', eyebrow: '01 / 位置', h2: '用在哪里', paras: ['笼内一般用 PP；笼外——尾端横向段和出舍斜向段——常用环形橡胶带。橡胶带和 PP 带按位置分工，不是谁替代谁。'], img: { img: 'client-rubber-detail', alt: '盘起的黑色橡胶清粪带近景', caption: '黑色橡胶清粪带近景。', ratio: '4/3' } },
      { type: 'list', eyebrow: '02 / 跟您确认', h2: '我们跟您确认这几项', items: ['横向还是斜向', '带宽和闭环周长', '笼型、层数、列长（或图纸）', '粪送到哪里', '冬季最低气温'] },
    ],
    faq: [
      { q: '橡胶清粪带和 PP 带只是颜色不同吗？', a: '不是，材料不同，常用位置、厚度、接头、低温表现都不同，要分别说清。' },
      { q: '东北这类很冷的地方能用吗？', a: '看具体型号的书面耐寒说明，并把当地冬季最低气温告诉我们。' },
    ],
  },
};

export const lateral: PageDef = {
  key: 'lateral', path: 'products/manure-belts/lateral/', template: 'standard', parents: ['products', 'manure-belts'], heroImg: 'ai-lateral-belt-16x9', productField: 'lateral',
  en: {
    title: 'PVC Cross Conveyor Belt for Poultry Houses | SCS',
    description: 'PVC cross conveyor belt for the row end: it collects manure from every tier and passes it to the inclined belt. Rubber also available. Sized to your house.',
    nav: 'PVC cross conveyor belt', eyebrow: 'Belt series · Cross conveyor',
    h1: 'PVC cross conveyor belt',
    lead: 'The cross belt at the end of the rows that collects from every tier. In PVC, or in rubber.',
    heroAlt: 'Illustration: a lateral belt running across the end of a cage row',
    cta: 'Ask about cross conveyor belt',
    sections: [
      {
        type: 'table', eyebrow: '01 / Before ordering', h2: 'Three checks before ordering',
        head: ['Check', 'Practice'],
        rows: [
          ['Drop point', 'Manure from the longitudinal belts should land on the near 1/3–1/2 of the lateral belt (T/CAAA 152—2025 draft)'],
          ['Pit', 'Where the lateral belt runs in a floor pit, waterproof the pit (Nanjing local standard DB3201/T 1024—2020)'],
          ['Outdoor section', 'Any part exposed outside the house needs UV protection — ask for it in writing'],
        ],
      },
      { type: 'text', eyebrow: '02 / Material', h2: 'Material', paras: ['Endless rubber belts are common on the lateral section; PVC lateral belts are also used. Choose by winter temperature and exposure.'], img: { img: 'ai-belt-conveyor-hall-16x9', alt: 'Illustration: a flat white belt conveyor in an empty hall', caption: 'A flat belt conveyor works on the same principle as a lateral belt.' }, link: { href: '/products/manure-belts/rubber/', label: 'Rubber manure belt' } },
    ],
    faq: [
      { q: 'Do I need one lateral belt per tier?', a: 'No. Each tier has its own longitudinal belt; all of them drop onto one lateral belt at the row end.' },
      { q: 'Is the lateral belt the same as the inclined belt?', a: 'No. The lateral belt collects at the row end; the inclined belt follows it and carries manure out of the house.' },
    ],
  },
  zh: {
    title: 'PVC 横向输送带：鸡舍尾端横向带｜星华兴（SCS）',
    description: 'PVC 横向输送带装在笼组尾端，接住各层落下的粪，交给斜向带出舍；也有橡胶的。尺寸按鸡舍定。',
    nav: 'PVC 横向输送带', eyebrow: '带子系列 · 横向输送',
    h1: 'PVC 横向输送带',
    lead: '笼组尾端接住各层粪的那一段，PVC 或橡胶都有。',
    heroAlt: '示意图：横向带横穿笼列尾端',
    cta: '咨询横向输送带',
    sections: [
      {
        type: 'table', eyebrow: '01 / 订货前', h2: '订货前核对三处',
        head: ['核对处', '做法'],
        rows: [
          ['落粪点', '纵向带的粪落在横向带近端 1/3–1/2 处（T/CAAA 152—2025 征求意见稿）'],
          ['地槽', '横向带设在地槽里的，地槽要防水（南京市地方标准 DB3201/T 1024—2020）'],
          ['露天段', '露在舍外的一段要有抗紫外处理，请书面写明'],
        ],
      },
      { type: 'text', eyebrow: '02 / 材质', h2: '材质', paras: ['横向段常用环形橡胶带，也有 PVC 带；按冬季气温和是否露天选。'], img: { img: 'ai-belt-conveyor-hall-16x9', alt: '示意图：空厂房里的一条平面白色输送带', caption: '平面带式输送机，和横向带是同一个原理。' }, link: { href: '/zh/products/manure-belts/rubber/', label: '橡胶清粪带' } },
    ],
    faq: [
      { q: '8 层笼要配 8 条横向带吗？', a: '不用。每层一条的是纵向带，各层的粪都落到尾端同一条横向带上。' },
      { q: '横向带就是斜向带吗？', a: '不是。横向带在尾端接粪，斜向带接在后面把粪送出鸡舍。' },
    ],
  },
};

export const inclined: PageDef = {
  key: 'inclined', path: 'products/manure-belts/inclined/', template: 'standard', parents: ['products', 'manure-belts'], heroImg: 'stock-incline-conveyor', productField: 'inclined',
  en: {
    title: 'Inclined Manure Belt: Angle, Width, Sidewalls | SCS',
    description: 'Inclined manure belts carry manure out of the poultry house to a truck or manure line. Angle, width and sidewalls are set by your site — send height and run.',
    nav: 'Inclined belt', eyebrow: 'Manure belts · Inclined',
    h1: 'Inclined manure belt',
    lead: 'The last section of the line: from the lateral belt, out of the house.',
    heroAlt: 'Inclined belt conveyor carrying granular material in a factory (general industry photo)',
    cta: 'Ask about inclined belt',
    sections: [
      { type: 'points', eyebrow: '01 / Site', h2: 'Set by your site', items: [
        { t: 'Angle', b: 'Angle = arctan (height difference ÷ horizontal run). A longer run means a gentler angle; a steeper angle makes manure more likely to slide back.' },
        { t: 'Width', b: 'Must accept everything the lateral belt delivers.' },
        { t: 'Sidewalls / surface', b: 'Depend on whether manure falls off the sides and how wet it is.' },
        { t: 'Discharge', b: 'Truck, the farm’s manure line or another destination — tell us where the manure goes.' },
      ] },
      { type: 'table', eyebrow: '02 / Troubleshooting', h2: 'If manure isn’t moving, check this first', head: ['Symptom', 'Check'], rows: [
        ['Drive roller turns but belt stalls', 'Slipping: check tension, worn lagging, ice on rollers, excess manure'],
        ['Belt moves but manure slides back', 'Check angle, surface, sidewalls and manure moisture (fix drinker leaks)'],
      ], note: 'Always lock out before inspecting.' },
      { type: 'list', eyebrow: '03 / We confirm', h2: 'What we confirm with you', items: ['Lateral belt width', 'Height difference and horizontal run', 'Discharge point (truck, manure line, other)', 'Manure dry or wet', 'Winter minimum', 'Site photos'] },
    ],
    faq: [
      { q: 'What incline angle is right?', a: 'There is no universal angle. It is calculated from the height to lift and the horizontal run available.' },
      { q: 'Do I need sidewalls?', a: 'Only if manure falls off the sides. Sidewalls are not the same as guide strips, which are for tracking.' },
    ],
  },
  zh: {
    title: '斜向清粪带：角度、宽度、挡边｜星华兴（SCS）',
    description: '斜向清粪带把粪送出鸡舍，交给运粪车或场区清粪线。角度、宽度、挡边按现场定，请发高度差和水平长度。',
    nav: '斜向清粪带', eyebrow: '清粪带 · 斜向',
    h1: '斜向清粪带',
    lead: '清粪线的最后一段，从横向带把粪送出鸡舍。',
    heroAlt: '工厂里斜向输送带输送颗粒物料（通用工业照片）',
    cta: '咨询斜向清粪带',
    sections: [
      { type: 'points', eyebrow: '01 / 现场', h2: '按现场定', items: [
        { t: '角度', b: '角度 = arctan（高度差 ÷ 水平长度）。水平段越长角度越小；角度越大，粪越容易往回滑。' },
        { t: '宽度', b: '要接得住横向带送来的粪。' },
        { t: '挡边和带面', b: '看粪会不会从两侧掉、干还是稀。' },
        { t: '出粪去向', b: '运粪车、场区清粪线或其他，告诉我们粪送到哪里。' },
      ] },
      { type: 'table', eyebrow: '02 / 排查', h2: '送不上粪先查什么', head: ['现象', '查什么'], rows: [
        ['驱动辊转、带子不走', '打滑：查张紧、辊胶是否磨光、辊上结冰、粪是否积太多'],
        ['带子在走、粪往回滑', '查角度、带面、挡边和粪的干湿（先修水线漏水）'],
      ], note: '检查前先断电上锁。' },
      { type: 'list', eyebrow: '03 / 跟您确认', h2: '我们跟您确认这几项', items: ['横向带宽度', '高度差和水平长度', '出粪去向', '粪干还是稀', '冬季最低气温', '现场照片'] },
    ],
    faq: [
      { q: '斜向带倾斜角多少合适？', a: '没有通用值，由要抬的高度差和可用的水平长度算出。' },
      { q: '要不要挡边？', a: '看粪会不会从两侧掉。挡边和防跑偏用的导条不是一回事。' },
    ],
  },
};

export const egg: PageDef = {
  key: 'egg-belts', path: 'products/egg-belts/', template: 'standard', parents: ['products'], heroImg: 'ai-loop-egg-glide', productField: 'egg', schemaProduct: { material: 'Polypropylene (PP)' },
  en: {
    title: 'Egg Collection Belt for Layer Cages | SCS',
    description: 'Polypropylene egg collection belts for automatic egg collection in layer cages. Width matched to your cage’s egg channel. Send cage model and lengths.',
    nav: 'Egg belt', eyebrow: 'Belt series · Egg belt',
    h1: 'Egg collection belts',
    lead: 'The first metre of your egg line. Polypropylene belts matched to your cage’s egg channel.',
    heroAlt: 'Illustration: brown eggs gliding on a woven egg belt between steel rails, seen from above',
    cta: 'Ask about egg belt',
    sections: [
      { type: 'text', eyebrow: '01 / Position', h2: 'Where it sits', paras: ['Eggs roll from the cage floor onto the egg belt on each tier, which carries them to the cage head end. From there an elevator/collector and the central egg conveyor take them to the egg room. China’s 2023 MARA guidance describes this automatic system as egg belt, egg collector, central conveyor, egg room and grading/packing.'], img: { img: 'ai-egg-belt-16x9', alt: 'Illustration: brown eggs on a woven egg belt running along the cage front' } },
      { type: 'text', eyebrow: '02 / Material & width', h2: 'Material and width', paras: ['MARA 2023 specifies egg belts in high-toughness virgin polypropylene of grade PP5 or above. There is no standard width — it follows the egg channel. International catalogues list woven PP egg belts at 92, 115, 127, 150 and 205 mm, among others. Measure your egg channel or send the cage drawing.'], img: { img: 'client-egg-belt-mesh', alt: 'Green mesh-type egg belt laid flat', caption: 'Mesh-type egg belt.' }, flip: true },
      {
        type: 'table', spec: true, eyebrow: '03 / Specification', h2: 'What we confirm on your order',
        head: ['Parameter', 'SCS', 'Industry reference'],
        rows: [
          ['Material', 'Polypropylene', 'MARA 2023: high-toughness virgin PP, grade PP5+'],
          ['Construction', 'Confirmed per order', 'Woven and perforated types exist'],
          ['Width', 'To your egg channel', '92–205 mm in international catalogues'],
          ['Joint', 'Confirmed per order', 'Sewn joint with ≥10 cm overlap (T/CAAA 152—2025 draft)'],
        ],
      },
      { type: 'text', eyebrow: 'Guide', h2: 'Which belt fits your flock', paras: ['Belt choice follows the flock and the house — breeder, layer or pullet — not a catalogue width. The guide sets out the grade, joint type and tracking checks for each kind of flock.'] },
    ],
    faq: [
      { q: 'Can egg belts and manure belts be interchanged?', a: 'No. Both are polypropylene, but they carry different loads, are very different widths and use different joints (egg belts are usually sewn; manure belts welded).' },
      { q: 'What width of egg belt do I need?', a: 'The width of your cage’s egg channel. Measure it or send the cage drawing.' },
      { q: 'What shortens egg belt life?', a: 'Eggs left too long on the belt, cleaning agents or disinfectants on the belt, and rodents are commonly cited causes.' },
    ],
  },
  zh: {
    title: '集蛋带：蛋鸡笼聚丙烯集蛋带｜星华兴（SCS）',
    description: '聚丙烯集蛋带，用于蛋鸡笼自动集蛋，宽度按笼子蛋槽配。发张笼子照片，宽度我们跟您确认。',
    nav: '集蛋带', eyebrow: '带子系列 · 集蛋带',
    h1: '集蛋带',
    lead: '集蛋线的起点。聚丙烯带，宽度按您笼子的蛋槽配。',
    heroAlt: '示意图：俯视，褐壳鸡蛋在钢轨之间的编织集蛋带上移动',
    cta: '咨询集蛋带',
    sections: [
      { type: 'text', eyebrow: '01 / 位置', h2: '装在哪里', paras: ['蛋从笼底滚到每层的集蛋带上，送到鸡笼头架，再由集蛋机和中央输蛋线送到蛋库。农业农村部 2023 年指导意见把自动集蛋系统写为集蛋带、集蛋机、中央输蛋线、蛋库和分级包装机。'], img: { img: 'ai-egg-belt-16x9', alt: '示意图：褐壳鸡蛋在编织集蛋带上沿笼前移动' } },
      { type: 'text', eyebrow: '02 / 材质与宽度', h2: '材质与宽度', paras: ['农业农村部 2023 年指导意见要求蛋带用 PP5 以上级别的高韧性全新聚丙烯。宽度没有统一规定，跟着蛋槽走；国际设备厂目录里的编织 PP 集蛋带有 92、115、127、150、205 毫米等宽度。请量蛋槽宽度或发笼厂图纸。'], img: { img: 'client-egg-belt-mesh', alt: '平铺的绿色网眼集蛋带', caption: '网眼集蛋带。' }, flip: true },
      {
        type: 'table', spec: true, eyebrow: '03 / 规格', h2: '下单时我们确认的',
        head: ['参数', '星华兴（SCS）', '行业参考'],
        rows: [
          ['材质', '聚丙烯', '农业农村部 2023：PP5 以上高韧性全新聚丙烯'],
          ['结构', '按订单确认', '有编织款、打孔款'],
          ['宽度', '按蛋槽', '国际目录 92–205 毫米'],
          ['接头', '按订单确认', '缝合，重合不小于 10 厘米（T/CAAA 152—2025 征求意见稿）'],
        ],
      },
      { type: 'text', eyebrow: '选型', h2: '哪种集蛋带适合您的鸡群', paras: ['选购跟着鸡群和笼具走——种鸡、商品蛋鸡、育成鸡——而不是目录上的宽度。选型指南按鸡群类型写了用料牌号、接头方式和跑偏检查。'] },
    ],
    faq: [
      { q: '集蛋带和清粪带能通用吗？', a: '不能。都是聚丙烯，但运的东西、宽度、接头都不同（集蛋带一般缝合，清粪带一般焊接）。' },
      { q: '集蛋带要多宽？', a: '和您笼子的蛋槽一样宽，量一下或发笼厂图纸。' },
      { q: '什么会让集蛋带提前磨损？', a: '常见原因是蛋在带上积太久、用清洁剂或消毒剂洗带、老鼠咬。' },
    ],
  },
};

export const welder: PageDef = {
  key: 'welder', path: 'products/ultrasonic-welder/', template: 'standard', parents: ['products'], heroImg: 'ai-i2v-weld-seam', productField: 'welder', schemaProduct: { madeBySCS: true },
  en: {
    title: 'Ultrasonic Welder for Manure Belt & Egg Belt Joints | SCS',
    description: 'SCS ultrasonic welder for joining any manure belt and egg belt. Why ultrasonic suits PP, what to check in a joint, and how to reach us.',
    nav: 'Ultrasonic welder', eyebrow: 'Secondary product',
    h1: 'Ultrasonic welder',
    lead: 'Our own ultrasonic welder for any manure belt and egg belt joint.',
    heroAlt: 'Illustration: an ultrasonic horn lowering onto an overlapped PP belt seam',
    cta: 'Ask about the welder',
    sections: [
      { type: 'text', eyebrow: '01 / Principle', h2: 'Why ultrasonic for PP', paras: ['PP is non-polar, so conventional RF welding generally does not work on it. An ultrasonic horn vibrates at high frequency (commonly 20 kHz or 40 kHz); friction at the interface melts the plastic, which fuses as it cools. Weld like with like — PP to PP.'], img: { img: 'ai-weld-seam-16x9', alt: 'Illustration: an ultrasonic horn sealing an overlapped white belt seam' } },
      {
        type: 'table', eyebrow: '02 / Methods', h2: 'Welding methods compared',
        head: ['Method', 'Suits'],
        rows: [['Ultrasonic', 'PP manure belts'], ['Hot-plate', 'PP manure belts'], ['RF / high-frequency', 'PVC and other polar plastics; generally not PP'], ['Hot-air', 'Patching small holes and edges, not main joints']],
      },
      { type: 'list', eyebrow: '03 / Joint check', h2: 'What a good joint looks like', intro: 'Weld at ≥10 °C ambient; never below 0 °C (T/CAAA 152—2025 draft). Let the joint cool before tensioning.', items: ['Flat weld face', 'Even weld points', 'Sealed edges all round', 'No gaps or burrs', 'Square to the belt — a skewed joint makes the belt track off'], img: { img: 'client-welder-bench', alt: 'Ultrasonic welder units being assembled on a workbench', caption: 'Welder units in assembly.' } },
      { type: 'callout', tone: 'safety', title: 'Safety', body: 'Lock out the manure system before making a joint. Keep hands clear of the horn. Follow the welder manual.' },
    ],
    faq: [
      { q: 'Can one welder join any belt?', a: 'No. The method must match the material: ultrasonic or hot-plate for PP, RF for PVC. PP and PE cannot be reliably welded together.' },
      { q: 'What does “20 k” or “40 k” mean?', a: 'The ultrasonic frequency in kHz — 20,000 or 40,000 vibrations per second. Test-weld your own belt to confirm.' },
      { q: 'Weld at the factory or on the farm?', a: 'In-cage belts are usually threaded through the cage and welded on site, so a welder that can be carried into the house is useful.' },
    ],
  },
  zh: {
    title: '超声波焊机：清粪带、集蛋带接头｜星华兴（SCS）',
    description: '星华兴（SCS）超声波焊机，焊各种清粪带、集蛋带接头。为什么 PP 用超声波焊、接头怎么验，以及联系方式。',
    nav: '超声波焊机', eyebrow: '次主打产品',
    h1: '超声波焊机',
    lead: '我们自己做的超声波焊机，各种清粪带、集蛋带接头都能焊。',
    heroAlt: '示意图：超声波焊头压向搭接的 PP 带接缝',
    cta: '咨询焊机',
    sections: [
      { type: 'text', eyebrow: '01 / 原理', h2: '为什么 PP 用超声波焊', paras: ['PP 是非极性材料，常规高频焊一般焊不上。超声波焊头高频振动（常见 20 kHz 或 40 kHz），接触面摩擦生热使塑料熔化，停振冷却成焊缝。同种材料相焊，PP 焊 PP。'], img: { img: 'ai-weld-seam-16x9', alt: '示意图：超声波焊头压在搭接的白色带子接缝上' } },
      {
        type: 'table', eyebrow: '02 / 焊法', h2: '四种焊法',
        head: ['焊法', '适合'],
        rows: [['超声波焊', 'PP 清粪带'], ['热熔（热板）焊', 'PP 清粪带'], ['高频焊', 'PVC 等极性塑料，一般不适合 PP'], ['热风焊', '补小洞、补边，不做整条大接头']],
      },
      { type: 'list', eyebrow: '03 / 验接头', h2: '好接头的样子', intro: '环境温度宜不低于 10 ℃，低于 0 ℃ 不焊（T/CAAA 152—2025 征求意见稿）。焊缝冷却后再张紧。', items: ['焊面平整', '焊点均匀', '四周封边', '无开缝、无毛刺', '接头要正——接头歪，带子跟着跑偏'], img: { img: 'client-welder-bench', alt: '工作台上正在组装的超声波焊机', caption: '组装中的焊机。' } },
      { type: 'callout', tone: 'safety', title: '安全', body: '做接头前先给清粪系统断电上锁；焊头压下时手不要放在下面；按焊机说明书操作。' },
    ],
    faq: [
      { q: '一台焊机什么带都能焊吗？', a: '不能，焊法要对材质：PP 用超声波或热熔，PVC 用高频；PP 和 PE 不能可靠地焊在一起。' },
      { q: '“20k”“40k”是什么意思？', a: '超声波频率，单位千赫，每秒振动 2 万或 4 万次。用自己的带子试焊来定。' },
      { q: '在厂里焊还是现场焊？', a: '笼内带一般穿进笼架后在现场焊成环，所以焊机能搬进鸡舍更方便。' },
    ],
  },
};

export const accessories: PageDef = {
  key: 'accessories', path: 'products/accessories/', template: 'standard', parents: ['products'], heroImg: 'conveyor-rollers', productField: 'accessories',
  en: {
    title: 'Parts & Complete Cage Systems: Rollers, Tensioners, Scrapers | SCS',
    description: 'Other equipment parts — drive and pinch rollers, idlers, tensioning screws, scrapers, tracking devices — and complete cage systems. Ask us.',
    nav: 'Parts & complete systems', eyebrow: 'Parts & systems',
    h1: 'Parts and complete systems',
    lead: 'The parts that keep a belt driving, tracking and scraping clean — and complete cage systems for export. Need something else? Ask us.',
    heroAlt: 'Steel roller conveyor in a factory (stock footage)',
    cta: 'Ask about parts or a complete system',
    sections: [
      {
        type: 'table', eyebrow: '01 / Parts', h2: 'Six parts and what they do',
        head: ['Part', 'Function', 'Check at depopulation'],
        rows: [
          ['Drive roller', 'Drives the belt at the discharge end', 'Lagging worn smooth → slipping'],
          ['Pinch roller', 'Presses belt onto drive roller', 'Even pressure both sides'],
          ['Idler (return) roller', 'Belt turns around it at the front; tensioner mounts here', 'Turning freely; no manure or feathers stuck'],
          ['Tensioning screws', 'Set tension and steer the belt', 'Enough travel left (draft standard: ≥400 mm range)'],
          ['Scraper', 'Wipes manure off the belt', 'Tight contact, no gaps'],
          ['Tracking device', 'Helps keep the belt centred', 'Type matched to cage and belt width'],
        ],
        note: 'Tell us your cage system, belt width and thickness, the part’s position and a photo of the old part — we’ll confirm what we can supply.',
      },
    ],
    faq: [
      { q: 'Are accessories interchangeable between cage brands?', a: 'Usually not directly — rollers and tensioners must match the belt width and cage frame. Never fit a smaller roller: tight bends crack joints.' },
      { q: 'What should I check after each flock?', a: 'Scraper contact, roller lagging, idler rotation and tensioner travel; lubricate motors, bearings and gears.' },
    ],
  },
  zh: {
    title: '配件与整套设备：辊子、张紧丝杠、刮粪条、跑偏器｜星华兴（SCS）',
    description: '其他设备配件：驱动辊、压带辊、从动辊、张紧丝杠、刮粪条、跑偏器；整套笼养设备也做。欢迎咨询。',
    nav: '配件与整套设备', eyebrow: '配件与整套设备',
    h1: '配件与整套设备',
    lead: '让带子转得动、走得正、刮得净的零件；整套笼养设备也做出口。需要别的，也欢迎咨询。',
    heroAlt: '工厂里的钢制辊道（素材视频）',
    cta: '咨询配件或整套设备',
    sections: [
      {
        type: 'table', eyebrow: '01 / 配件', h2: '6 类配件',
        head: ['配件', '作用', '空舍期检查'],
        rows: [
          ['驱动辊', '在落粪端带动带子', '胶面磨光会打滑'],
          ['压带辊', '把带子压在驱动辊上', '两边压力一致'],
          ['从动辊', '前端回转，张紧装在这里', '转动灵活，无粘粪缠毛'],
          ['张紧丝杠', '调松紧、日常纠偏', '留够行程（征求意见稿：调节范围 ≥400 毫米）'],
          ['刮粪条', '把粪刮落', '贴合紧密、无漏缝'],
          ['跑偏器', '帮带子居中', '型号对上笼型和带宽'],
        ],
        note: '告诉我们清粪系统、带宽厚度、件的位置并附旧件照片，我们确认能配哪些。',
      },
    ],
    faq: [
      { q: '不同笼型的配件能通用吗？', a: '一般不能直接通用，辊子、丝杠要对上带宽和笼架；辊子不能随便换细的，急弯会扯开接头。' },
      { q: '每批鸡出栏后查什么？', a: '刮粪条贴合、辊胶磨损、从动辊转动、丝杠行程；电机、轴承、齿轮加油。' },
    ],
  },
};
