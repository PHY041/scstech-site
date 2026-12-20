import type { PageDef, QA } from '../../lib/types';

/** Structured trade-show facts (FACTS: expo booths 2025/2026, conference April 2026) for the typographic expo cards. */
export interface Expo { when: string; city?: string; name: string; hall?: string; booth?: string; role?: string }
export const EXPOS: { en: Expo[]; zh: Expo[] } = {
  en: [
    { when: '2025', city: 'Qingdao', name: 'China Animal Husbandry Expo', hall: 'International Hall N1', booth: '1N45' },
    { when: '2026', city: 'Chengdu', name: 'China Animal Husbandry Expo', hall: 'Hall 5 International', booth: '0555' },
    { when: 'April 2026', name: '7th Beijing–Tianjin–Hebei Layer Industry Chain Conference', role: 'Supporting sponsor' },
  ],
  zh: [
    { when: '2025', city: '青岛', name: '中国畜牧业博览会', hall: '国际展区 N1 馆', booth: '1N45' },
    { when: '2026', city: '成都', name: '中国畜牧业博览会', hall: '5 号馆国际展区', booth: '0555' },
    { when: '2026 年 4 月', name: '第七届京津冀蛋鸡产业链生态发展大会', role: '赞助支持单位' },
  ],
};

export const quality: PageDef = {
  key: 'quality', path: 'quality/', template: 'standard', heroImg: 'client-pp-roll-close',
  en: {
    title: 'Quality & Manufacturing | SCS Technology (Tianjin)',
    description: 'How SCS specifies, produces and checks manure belts and egg belts: fit to the cage drawing, material matched to position, joints matched to material.',
    nav: 'Quality', eyebrow: 'Quality & manufacturing',
    h1: 'Quality starts with the specification',
    lead: 'Most belt problems — tracking, slipping, cracked joints — begin with the wrong size, the wrong material for the position or the wrong joint. That is where we start.',
    heroAlt: 'Illustration: gloved hands measuring belt thickness with a vernier caliper',
    sections: [
      { type: 'steps', eyebrow: '01 / Process', h2: 'How an order is built', items: [
        { t: 'Specify', b: 'From your cage drawing or measured cage floor, tiers and row length.' },
        { t: 'Confirm in writing', b: 'Material, thickness, width, length, quantity and joint method on the quotation.' },
        { t: 'Prepare', b: 'Belts are prepared to the confirmed specification and wound into rolls, or joined into closed loops where specified.' },
        { t: 'Check on arrival', b: 'Measure width and thickness at several points against the quotation before installing.' },
      ] },
      { type: 'gallery', eyebrow: '02 / Workshop', h2: 'From our workshop and shipments', intro: 'Headquartered in Tianjin, with production in northern China.', items: [
        { img: 'client-rubber-coil', alt: 'Coiled black rubber manure belt', caption: 'Black rubber belt (supplied).' },
        { img: 'client-pvc-roll', alt: 'Green PVC manure belt roll', caption: 'Green PVC belt (supplied).' },
        { img: 'client-container-rolls', alt: 'Container loaded with wrapped belt rolls', caption: 'Rolls loaded into a container.' },
        { img: 'client-truck-rolls', alt: 'Flatbed truck loaded with palletised belt rolls', caption: 'Rolls loaded for delivery.' },
        { img: 'client-egg-belt-woven', alt: 'Roll of woven egg collection belt held in a hand', caption: 'Woven egg collection belt.' },
      ] },
      { type: 'list', eyebrow: '03 / References', h2: 'The references we cite', intro: 'Our guides cite these so you can check every recommendation.', items: ['China MARA Technical Guidance for Vertical Layer Production (2023)', 'T/CAAA 152—2025 Installation requirements for stacked layer cage equipment (draft; effective 30 Jan 2026)', 'Nanjing DB3201/T 1024—2020 stacked-cage management code'] },
      { type: 'expos', eyebrow: '04 / Trade shows', h2: 'Trade shows' },
    ],
    faq: [
      { q: 'How can I check a belt on delivery?', a: 'Measure thickness with a caliper at several points across the width, measure width with a tape, and compare both with the quotation. Ask that material be stated on the quotation.' },
      { q: 'Can I see a sample before ordering?', a: 'Ask us when you enquire. Check that the sample is the same material and thickness as the bulk order.' },
    ],
  },
  zh: {
    title: '质量与生产｜星华兴（SCS）',
    description: '星华兴（SCS）怎么配规格、生产和检查清粪带、集蛋带：尺寸对图纸，材质对位置，接头对材质。',
    nav: '质量与生产', eyebrow: '质量与生产',
    h1: '质量从规格开始',
    lead: '跑偏、打滑、接头开裂，多数问题出在尺寸不对、材质不对位置、接头不对材质。我们从这里抓起。',
    heroAlt: '示意图：戴手套的手用游标卡尺量带子厚度',
    sections: [
      { type: 'steps', eyebrow: '01 / 流程', h2: '一张订单怎么做出来', items: [
        { t: '定规格', b: '按笼厂图纸或量好的笼底、层数、列长。' },
        { t: '书面确认', b: '材质、厚度、宽度、长度、数量、接头方式写进报价单。' },
        { t: '备货', b: '按确认的规格备带，成卷，或按约定接成闭环。' },
        { t: '到货复核', b: '装之前多处量宽度、厚度，和报价单对一遍。' },
      ] },
      { type: 'gallery', eyebrow: '02 / 车间', h2: '车间与发货', intro: '总部位于天津，在华北设有生产。', items: [
        { img: 'client-rubber-coil', alt: '盘起的黑色橡胶清粪带', caption: '黑色橡胶清粪带（供应）。' },
        { img: 'client-pvc-roll', alt: '绿色 PVC 清粪带', caption: '绿色 PVC 清粪带（供应）。' },
        { img: 'client-container-rolls', alt: '装满缠膜带卷的集装箱', caption: '装柜的带卷。' },
        { img: 'client-truck-rolls', alt: '平板车上码放整齐的带卷', caption: '装车待发的带卷。' },
        { img: 'client-egg-belt-woven', alt: '手持一卷编织集蛋带', caption: '编织集蛋带。' },
      ] },
      { type: 'list', eyebrow: '03 / 依据', h2: '我们参照的依据', intro: '我们的选型说明都注明出处，方便核对。', items: ['农业农村部《蛋鸡立体养殖技术指导意见》（2023）', 'T/CAAA 152—2025《层叠式蛋鸡笼养设备安装技术要求》（征求意见稿；2026-01-30 实施）', '南京市 DB3201/T 1024—2020《产蛋鸡层叠式笼养管理技术规程》'] },
      { type: 'expos', eyebrow: '04 / 参展', h2: '参展' },
    ],
    faq: [
      { q: '到货怎么验带？', a: '用卡尺沿带宽多点量厚度，卷尺量宽度，和报价单对比；用料请写进报价单。' },
      { q: '下单前能看样品吗？', a: '询价时提出。样品要和大货同料、同厚度。' },
    ],
  },
};

export interface FaqGroup { title: string; items: QA[] }
export const FAQ_GROUPS: { en: FaqGroup[]; zh: FaqGroup[] } = {
  en: [
    { title: 'Choosing a belt', items: [
      { q: 'Which material for which section?', a: 'Inside the cage, PP is common. Outside, on lateral and inclined sections, endless rubber belts are common, and PVC is also used. Your system drawing decides.' },
      { q: 'Is there a standard width?', a: 'No. Width follows the cage. Send the drawing or the measured clear width of the cage floor.' },
      { q: 'Can I order by measuring my old belt?', a: 'Not reliably. Belts stretch in use and narrow as they stretch; edges also wear. Use the original order, contract or cage drawing — or measure the cage floor.' },
      { q: 'Is “PP” a guarantee of quality?', a: 'No. “PP” names the main polymer only; fillers and additives vary. Ask for the material to be stated on the quotation. China’s 2023 MARA guidance recommends virgin polypropylene.' },
    ] },
    { title: 'Quoting & ordering', items: [
      { q: 'Do you publish prices?', a: 'We quote by specification. Price depends on material, thickness, width, quantity, joint and delivery terms, so we quote once we know your cage.' },
      { q: 'Per square metre, per metre or per roll — how do I compare quotes?', a: 'Convert to the same unit. Price per linear metre ÷ belt width (m) = price per m². Price per roll ÷ (roll length × width) = price per m². Then check thickness, material, joint and freight are the same.' },
      { q: 'What do I need to prepare?', a: 'Nothing. Send a photo of your cage — the drawing too, if you have one. We work out the sizes and confirm them with you before production.' },
      { q: 'What is the lead time and minimum order?', a: 'Confirmed on your quotation for the specification you need. Plan back from your bird-placement date: order confirmation, production, shipping, 12 hours of acclimatisation and installation.' },
      { q: 'Do you supply OEM / private label?', a: 'Ask us with your specification and quantity.' },
    ] },
    { title: 'Installation & welding', items: [
      { q: 'Are belts welded at the factory or on site?', a: 'In-cage belts are usually threaded through the cage and welded into a loop on site. Closed-loop PVC and rubber belts can be delivered as loops. Agree this before ordering.' },
      { q: 'Can I weld in winter?', a: 'Only in a suitable ambient temperature — the T/CAAA 152—2025 draft says ≥10 °C and no welding below 0 °C. Let new belt acclimatise for 12 hours first.' },
      { q: 'How tight should the belt be?', a: 'Only until it stops slipping on the drive roller. Over-tension stretches the belt, damages joints and stops it from tracking.' },
    ] },
    { title: 'Tracking & maintenance', items: [
      { q: 'Why does my belt run to one side?', a: 'Common causes: a roller with manure build-up on one side, a seized or misaligned roller, an uneven frame, uneven tension or a skewed joint. Lock out power, clean and check rollers, then adjust the tensioner at the idler end.' },
      { q: 'Which side do I tighten?', a: 'At the idler (tension) end, tighten the side the belt has run towards, a little at a time, then run and watch from outside the guard.' },
      { q: 'How long will a belt last?', a: 'No honest single figure exists — published claims vary widely and rarely state test conditions. Material, tension, roller condition and cleaning decide it.' },
    ] },
    { title: 'Egg belts', items: [
      { q: 'What are egg belts made of?', a: 'Polypropylene. MARA 2023 specifies high-toughness virgin PP of grade PP5 or above.' },
      { q: 'How are egg belts joined?', a: 'Usually sewn, with the ends overlapping at least 10 cm and all edges finished (T/CAAA 152—2025 draft).' },
    ] },
    { title: 'After-sales', items: [
      { q: 'What does the warranty cover?', a: 'Warranty term and scope are set out on your quotation or contract. Ask us to define what counts as a product defect versus installation or operating causes.' },
      { q: 'Do you provide installation guidance?', a: 'Ask us when you order and we’ll agree the form of support in writing.' },
      { q: 'My belt has a problem — what should I send?', a: 'Purchase date, cage model, tiers, row length, belt material and thickness, and photos or a short video of the problem (taken with the system stopped).' },
    ] },
  ],
  zh: [
    { title: '选型', items: [
      { q: '哪一段用哪种材质？', a: '笼内常用 PP；笼外横向、斜向常用环形橡胶带，也有用 PVC 的，以方案图为准。' },
      { q: '有标准宽度吗？', a: '没有，跟着笼子走。请发图纸或量好的笼底净宽。' },
      { q: '能照旧带子量的宽度订吗？', a: '不可靠。带子用久会拉长、变窄，带边也会磨损。按原订单、合同或图纸订，或重新量笼底。' },
      { q: '写着 PP 就一定好吗？', a: '不一定。PP 只说明主料，填料助剂各不相同。请把用料写进报价单；农业农村部 2023 年指导意见推荐全新聚丙烯。' },
    ] },
    { title: '报价与订货', items: [
      { q: '网站上有价格吗？', a: '按规格报价。价格取决于材质、厚度、宽度、用量、接头和交货条件，知道您的笼子后报价。' },
      { q: '按平方、按米、按卷，怎么比价？', a: '先换成同一单位：每延长米价 ÷ 带宽（米）＝ 每平方米价；每卷价 ÷（卷长 × 带宽）＝ 每平方米价。再对齐厚度、用料、接头和运费。' },
      { q: '要准备什么资料？', a: '不用准备。发张笼子照片，有图纸一起发；尺寸我们来算，生产前跟您确认。' },
      { q: '交期和起订量？', a: '按您的规格在报价单上确认。从进鸡日往前倒推：确认订单、生产、运输、到货放 12 小时、安装试车。' },
      { q: '接 OEM 贴牌吗？', a: '请带上规格和数量来问。' },
    ] },
    { title: '安装与焊接', items: [
      { q: '厂里焊还是现场焊？', a: '笼内带一般穿进笼架后现场焊成环；PVC、橡胶带可以闭环交付。下单前约定。' },
      { q: '冬天能焊吗？', a: '环境温度要合适，T/CAAA 152—2025 征求意见稿写宜不低于 10 ℃，低于 0 ℃ 不焊；新带先放 12 小时。' },
      { q: '张紧到什么程度？', a: '紧到驱动辊不打滑即可。过紧会拉长带子、伤接头，还纠不了偏。' },
    ] },
    { title: '跑偏与维护', items: [
      { q: '带子为什么往一边跑？', a: '常见原因：辊子一侧粘粪、辊子卡死或装歪、机架不平、两边张紧不一、接头不正。先断电上锁，清理检查辊子，再在从动端调丝杠。' },
      { q: '跑偏紧哪边？', a: '在从动（张紧）端，带子往哪边跑就紧哪边，一次少量，开机后站在护罩外观察。' },
      { q: '能用几年？', a: '没有可靠的统一年数，公开说法差别大，大多不写测试条件。用料、张紧、辊子状态和清理决定寿命。' },
    ] },
    { title: '集蛋带', items: [
      { q: '集蛋带是什么材质？', a: '聚丙烯。农业农村部 2023 年要求 PP5 以上高韧性全新聚丙烯。' },
      { q: '集蛋带怎么接头？', a: '一般缝合，两端重合不小于 10 厘米，四边收紧（T/CAAA 152—2025 征求意见稿）。' },
    ] },
    { title: '售后', items: [
      { q: '质保保什么？', a: '质保期限和范围写在报价单或合同里；请写明哪些算质量问题、哪些算安装或使用问题。' },
      { q: '提供安装指导吗？', a: '下单时提出，指导方式书面约定。' },
      { q: '带子出了问题要发什么？', a: '购买时间、笼型、层数、列长、带子材质和厚度，以及问题处的照片或短视频（停机后拍）。' },
    ] },
  ],
};

export const faq: PageDef = {
  key: 'faq', path: 'faq/', template: 'faq', heroImg: 'ai-belt-macro-16x9',
  en: {
    title: 'Manure Belt & Egg Belt FAQ | SCS',
    description: 'Answers on manure belt materials, thickness, width, welding, installation, tracking, egg belts, quoting, delivery and after-sales — from SCS Tianjin.',
    nav: 'FAQ', eyebrow: 'FAQ',
    h1: 'Frequently asked questions',
    lead: 'Straight answers for buyers and installers. If yours isn’t here, ask us.',
    heroAlt: 'Illustration: macro of a satin white belt surface',
    sections: [],
    faq: FAQ_GROUPS.en.flatMap((g) => g.items),
  },
  zh: {
    title: '清粪带、集蛋带常见问题｜星华兴（SCS）',
    description: '清粪带材质、厚度、宽度、焊接、安装、跑偏、集蛋带、报价、交期、售后的常见问题解答。',
    nav: '常见问题', eyebrow: '常见问题',
    h1: '常见问题',
    lead: '给采购和安装的直接答案。没找到就直接问我们。',
    heroAlt: '示意图：白色带面微距',
    sections: [],
    faq: FAQ_GROUPS.zh.flatMap((g) => g.items),
  },
};

export const about: PageDef = {
  key: 'about', path: 'about/', template: 'standard', heroImg: 'client-welder-bench',
  en: {
    title: 'About SCS Technology (Tianjin) Co., Ltd.',
    description: 'SCS Technology (Tianjin) Co., Ltd. supplies manure belts and egg belts and makes ultrasonic belt welders for poultry cages. Founded 2022, based in Tianjin.',
    nav: 'About', eyebrow: 'About SCS',
    h1: 'About SCS',
    lead: 'A Tianjin company focused on the belts that keep poultry houses clean and eggs moving.',
    heroAlt: 'Ultrasonic welder units being assembled on a workbench', heroCaption: 'Welder units in assembly.',
    sections: [
      { type: 'text', eyebrow: '01 / Company', h2: 'Who we are', paras: ['SCS Technology (Tianjin) Co., Ltd. was founded on 2 August 2022 and is headquartered in Tianjin, China, with production in northern China.', 'We are an industry-and-trade company. We supply manure belts — PP, PVC and rubber, for in-cage, lateral and inclined sections — egg collection belts and accessories, make our own ultrasonic belt welder, and export complete equipment for poultry cage systems.'], img: { img: 'client-container-rolls', alt: 'Container loaded with wrapped belt rolls', caption: 'Wrapped rolls loaded into a container.' } },
      { type: 'facts', eyebrow: '02 / Facts', h2: 'Company facts', rows: [
        ['Legal name', 'SCS TECHNOLOGY (TIANJIN) CO., LTD. / 星华兴科技（天津）有限公司'],
        ['Short name', 'SCS / 星华兴（SCS）'],
        ['Founded', '2 August 2022'],
        ['Headquarters', 'Tianjin, China'],
        ['Products', 'Manure belts, egg collection belts, ultrasonic belt welders, accessories'],
        ['Website', 'scsbelt.com · scstech.com.cn'],
        ['Name check', 'Companies with similar names are not related to us. Go by the full legal name above.'],
      ] },
      { type: 'expos', eyebrow: '03 / Industry', h2: 'Trade shows & industry' },
    ],
    faq: [
      { q: 'Where is SCS located?', a: 'Headquartered in Tianjin, China, with production in northern China.' },
      { q: 'Is SCS the same company as 星华兴?', a: 'Yes. 星华兴 is the Chinese name of SCS Technology (Tianjin) Co., Ltd. (星华兴科技（天津）有限公司). It is sometimes misspelled 新华兴; companies with similar names are not related, so check the full legal name.' },
    ],
  },
  zh: {
    title: '关于星华兴（SCS）｜星华兴科技（天津）有限公司',
    description: '星华兴科技（天津）有限公司（SCS），2022 年成立，总部天津，供应清粪带、集蛋带，自制超声波焊机，用于禽类笼养设备。',
    nav: '关于我们', eyebrow: '关于星华兴',
    h1: '关于星华兴（SCS）',
    lead: '一家天津企业，专做让禽舍清得干净、蛋走得顺的带子。',
    heroAlt: '工作台上正在组装的超声波焊机', heroCaption: '组装中的焊机。',
    sections: [
      { type: 'text', eyebrow: '01 / 公司', h2: '我们是谁', paras: ['星华兴科技（天津）有限公司（SCS）成立于 2022 年 8 月 2 日，总部位于天津，在华北设有生产。', '我们是工贸一体的企业：供应清粪带（PP、PVC、橡胶，笼内、横向、斜向）、集蛋带和配件，清粪带超声波焊机自己做，并做禽类笼养整套设备出口。', '星华兴（SCS）常被误写为“新华兴”，“清粪带”也常被打成“清粪袋”，说的都是这家公司、这种产品。核对请用全称查询，或以本站为准。'], img: { img: 'client-container-rolls', alt: '装满缠膜带卷的集装箱', caption: '装柜的带卷。' } },
      { type: 'facts', eyebrow: '02 / 信息', h2: '公司信息', rows: [
        ['全称', '星华兴科技（天津）有限公司 / SCS TECHNOLOGY (TIANJIN) CO., LTD.'],
        ['简称', '星华兴（SCS）'],
        ['成立', '2022 年 8 月 2 日'],
        ['总部', '天津'],
        ['产品', '清粪带、集蛋带、超声波焊机、配件'],
        ['官网', 'scsbelt.com · scstech.com.cn'],
        ['名称核对', '名称相近的公司与我们无关，请以上面的全称为准。'],
      ] },
      { type: 'expos', eyebrow: '03 / 行业', h2: '参展与行业活动' },
    ],
    faq: [
      { q: '星华兴在哪里？', a: '总部在天津，在华北设有生产。' },
      { q: '星华兴和“新华兴”是一家吗？', a: '“新华兴”是常见误写。星华兴的全称是星华兴科技（天津）有限公司，名字相近的其他企业不是同一家，核对请用全称。' },
    ],
  },
};

export const contact: PageDef = {
  key: 'contact', path: 'contact/', template: 'contact', heroImg: 'client-truck-rolls',
  en: {
    title: 'Contact SCS | PP Manure Belt, Ultrasonic Welder',
    description: 'Send a photo of your cage on WhatsApp, WeChat or by email, or leave your number, and we confirm the sizes with you. WeChat and mobile +86 139 2007 5127, sales@scsbelt.com.',
    nav: 'Contact', eyebrow: 'Contact',
    h1: 'Contact us',
    lead: 'One tap on WeChat, phone or email. Send a photo of your cage and we take it from there.',
    heroAlt: 'Flatbed truck loaded with palletised belt rolls', heroCaption: 'Rolls loaded for delivery.',
    sections: [],
    faq: [
      { q: 'Are the mobile number and WeChat the same?', a: 'Yes — +86 139 2007 5127 for both.' },
      { q: 'What file formats can I send?', a: 'Email drawings, photos and spec sheets in any common format to sales@scsbelt.com, or send them on WeChat.' },
    ],
  },
  zh: {
    title: '联系星华兴（SCS）',
    description: '微信或邮件发张笼子照片，或留个电话，尺寸我们算好跟您确认。手机微信 139 2007 5127，电话 022-2931 9339。',
    nav: '联系我们', eyebrow: '联系',
    h1: '联系我们',
    lead: '微信、电话、邮件，点一下就能找到我们。发张笼子照片，剩下的我们来。',
    heroAlt: '平板车上码放整齐的带卷', heroCaption: '装车待发的带卷。',
    sections: [],
    faq: [
      { q: '手机和微信是一个号吗？', a: '是，都是 139 2007 5127。' },
      { q: '能发什么格式的文件？', a: '图纸、照片、尺寸表请发邮件到 sales@scsbelt.com，常见格式都可以；也可以微信发。' },
    ],
  },
};

export const privacy: PageDef = {
  key: 'privacy', path: 'privacy/', template: 'legal', heroImg: 'ai-belt-macro-16x9',
  en: {
    title: 'Privacy note | SCS', description: 'How SCS Technology (Tianjin) Co., Ltd. uses the details you send through this website.',
    nav: 'Privacy', h1: 'Privacy note', lead: 'What happens to the details you send us.', heroAlt: '',
    sections: [
      { type: 'text', h2: 'What we collect', paras: ['When you contact us by WhatsApp, WeChat, phone or email, we receive what you send: your name and contact details, photos, drawings and your message. If you use the short form on this site, your name, contact details, the product you chose, your message, the page you sent it from and your approximate location (country and city, from your IP address) are e-mailed to our sales team. We use them only to answer your enquiry.'] },
      { type: 'text', h2: 'How we use it', paras: ['We use these details only to answer you, work out the sizes and prepare a quotation, and follow up. We do not sell them.'] },
      { type: 'text', h2: 'Cookies', paras: ['This site does not use advertising or tracking cookies. Your browser may remember small preferences (such as whether you paused the animation) on your own device.'] },
      { type: 'text', h2: 'Contact', paras: ['To ask what we hold about you or to have it deleted, write to <a href="mailto:sales@scsbelt.com">sales@scsbelt.com</a>.'] },
    ],
  },
  zh: {
    title: '隐私说明｜星华兴（SCS）', description: '星华兴科技（天津）有限公司如何使用您通过本网站提交的信息。',
    nav: '隐私说明', h1: '隐私说明', lead: '您发给我们的信息会怎样处理。', heroAlt: '',
    sections: [
      { type: 'text', h2: '我们收到什么', paras: ['您通过 WhatsApp、微信、电话或邮件联系我们时，我们会收到您发来的内容：称呼和联系方式、照片、图纸和留言。如果您使用本站的留言表，您填写的称呼、联系方式、产品、留言，以及提交页面和按 IP 推断的大致位置（国家、城市）会通过邮件发给我们的销售人员，只用于回复您的咨询。'] },
      { type: 'text', h2: '怎么使用', paras: ['这些信息只用于回复您、计算尺寸、准备报价和跟进，不会出售。'] },
      { type: 'text', h2: 'Cookie', paras: ['本站不使用广告或跟踪类 Cookie。浏览器可能在您自己的设备上记住一些小设置（例如是否暂停了动画）。'] },
      { type: 'text', h2: '联系', paras: ['如需查询或删除我们保存的您的信息，请写信到 <a href="mailto:sales@scsbelt.com">sales@scsbelt.com</a>。'] },
    ],
  },
};

export const credits: PageDef = {
  key: 'credits', path: 'credits/', template: 'legal', heroImg: 'ai-roll-edge-16x9',
  en: {
    title: 'Image credits | SCS', description: 'Sources and licences of the photographs and illustrations used on this website.',
    nav: 'Image credits', h1: 'Image credits', lead: 'Product and workshop photos are SCS’s own. Images marked “Illustration” are AI-generated and show generic scenes, not our factory or a customer’s farm. General photos and stock footage come from Pexels, Pixabay, Mixkit and Wikimedia Commons under the licences below.', heroAlt: '',
    sections: [],
  },
  zh: {
    title: '图片来源｜星华兴（SCS）', description: '本网站所用照片和示意图的来源与许可。',
    nav: '图片来源', h1: '图片来源', lead: '产品和车间照片为星华兴（SCS）自有。标注“示意图”的为 AI 生成的通用场景，不代表我们的工厂或客户鸡场。通用照片和素材视频来自 Pexels、Pixabay、Mixkit 和 Wikimedia Commons，许可如下。', heroAlt: '',
    sections: [],
  },
};
