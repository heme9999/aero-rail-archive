import type { NMaker } from '../types';

const J_SCALE = 'J-Scale（零售商） / J-Scale (retailer)';

export const N_MAKERS: NMaker[] = [
  // ----- 日本 -----
  {
    id: 'kato', region: 'JP',
    name: { zh: 'KATO（关水金属）', en: 'Kato' },
    intro: {
      zh: '1957 年创业，1965 年推出日本第一款量产 N 比例产品。除了日本车型，也做北美、欧洲高铁和瑞士雷蒂亚铁路的模型，轨道系统叫 Unitrack。',
      en: 'Founded in 1957; released Japan’s first mass-produced N models in 1965. Also models North American, European high-speed and Rhaetian Railway trains. Track system: Unitrack.',
    },
    sources: [
      { label: 'KATO 品牌历史 / Brand history', url: 'https://www.kato-start.com/history' },
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Kato_Precision_Railroad_Models' },
    ],
  },
  {
    id: 'tomix', region: 'JP',
    name: { zh: 'TOMIX（TOMYTEC）', en: 'Tomix' },
    intro: {
      zh: 'TOMYTEC 旗下的铁道模型品牌，车辆、轨道、控制器和建筑都有，与 KATO 并列为日本的综合厂家。轨道系统叫 Fine Track。',
      en: 'Tomytec’s railway brand, covering trains, track, controllers and buildings. Track system: Fine Track.',
    },
    sources: [
      { label: 'TOMIX 轨道介绍 / Track guide', url: 'https://www.tomytec.co.jp/tomix/nyumon/tomixrail.html' },
      { label: 'Wikipedia（日文）', url: 'https://ja.wikipedia.org/wiki/Nゲージ' },
    ],
  },
  {
    id: 'greenmax', region: 'JP',
    name: { zh: 'GREENMAX', en: 'Greenmax' },
    intro: {
      zh: '公司设在东京板桥，1975 年成立。早年以未涂装的车辆和建筑套件出名，现在以涂装完成品为主，私铁电车尤其多。',
      en: 'Tokyo company established in 1975. Known early on for unpainted kits; today mostly finished models, with many private-railway EMUs.',
    },
    sources: [
      { label: '公司概要 / Company profile', url: 'https://www.greenmax.co.jp/company/' },
      { label: 'Wikipedia（日文）', url: 'https://ja.wikipedia.org/wiki/グリーンマックス' },
    ],
  },
  {
    id: 'micro-ace', region: 'JP',
    name: { zh: 'MICRO ACE', en: 'Micro Ace' },
    intro: {
      zh: '前身是有井制作所，1980 年开始正式做 N 比例，1996 年重新进入，之后以铁道模型为主业。常做别家少见的车型和特定编组。',
      en: 'Formerly Arii. Entered N scale in 1980, returned in 1996, and now focuses on model railways, often choosing less common trains and specific formations.',
    },
    sources: [
      { label: 'Wikipedia（日文）', url: 'https://ja.wikipedia.org/wiki/マイクロエース' },
      { label: '官方网站 / Official site', url: 'http://www.microace-arii.co.jp/' },
    ],
  },
  // ----- 中国 -----
  {
    id: 'changming', region: 'CN',
    name: { zh: '长鸣', en: 'Changming' },
    intro: {
      zh: '本目录中中国车型最多的厂家：韶山、和谐电力机车，东风柴油机车，复兴号动车组，25 型客车和各种货车。不少机车带 NEXT18 解码器插座。',
      en: 'The largest source of Chinese prototypes here: Shaoshan and Hexie electrics, Dongfeng diesels, Fuxing trains, type 25 coaches and wagons. Many locomotives have a NEXT18 decoder socket.',
    },
    sources: [
      { label: J_SCALE, url: 'https://www.j-scale.com/changming' },
      { label: '维基百科：N 比例', url: 'https://zh.wikipedia.org/wiki/N比例' },
    ],
  },
  {
    id: 'kunter', region: 'CN',
    name: { zh: 'Kunter', en: 'Kunter' },
    intro: {
      zh: '据模型爱好者 2020 年的评测，它做出了中国第一款 N 比例电力机车（SS9G）和第一款 N 比例动车组（CRH380AL）。',
      en: 'According to a 2020 hobbyist review, Kunter made China’s first N scale electric locomotive (SS9G) and first N scale EMU (CRH380AL).',
    },
    sources: [
      { label: '哔哩哔哩爱好者评测 / Hobbyist review', url: 'https://www.bilibili.com/opus/325382122438725947' },
      { label: J_SCALE, url: 'https://www.j-scale.com/product-page/kunter-17-301-cr380a-high-speed-train-16-car-set' },
    ],
  },
  {
    id: 'kfirst', region: 'CN',
    name: { zh: 'KFirst × Kunter', en: 'KFirst × Kunter' },
    intro: {
      zh: '两个品牌联名的产品，目前查到韶山 7 和韶山 7B 型电力机车。',
      en: 'Joint releases by the two brands; SS7 and SS7B electric locomotives found so far.',
    },
    sources: [{ label: J_SCALE, url: 'https://www.j-scale.com/product-page/kfirst-x-kunter-ss7b-0001-electric-locomotive-china-railway' }],
  },
  {
    id: 'minitown', region: 'CN',
    name: { zh: '迷拟堂', en: 'Minitown' },
    intro: {
      zh: '国内较早的 N 比例厂家之一，做东风 4B 机车和 C64T 敞车等。原厂网站无法访问，目前只核实到一套产品。',
      en: 'One of the earlier Chinese N makers, with DF4B locomotives and C64T gondolas. Its own site could not be reached, so only one set is verified here.',
    },
    sources: [
      { label: J_SCALE, url: 'https://www.j-scale.com/product-page/minitown-df4b-diesel-locomotive-c64t-gondola-china-railway-4-car-set' },
      { label: '哔哩哔哩爱好者评测 / Hobbyist review', url: 'https://www.bilibili.com/opus/325382122438725947' },
    ],
  },
  {
    id: 'microview', region: 'CN',
    name: { zh: 'MicroView', en: 'MicroView' },
    intro: {
      zh: '目前查到 CA23 型餐车和 XL22 型行李车，适合给绿皮客车编组配车。',
      en: 'CA23 restaurant cars and XL22 luggage cars found so far, useful for filling out classic passenger trains.',
    },
    sources: [{ label: J_SCALE, url: 'https://www.j-scale.com/product-page/microview-ca23-restaurant-car-china-railway-single-car' }],
  },
  {
    id: 'modufactor', region: 'CN',
    name: { zh: 'ModuFactor', en: 'ModuFactor' },
    intro: {
      zh: '目前查到 25B 型双层客车“椰树”旅游列车，分成两组，各 5 辆。',
      en: 'The type 25B double-deck “Coconut Palm” tourist train, sold as two five-car sets.',
    },
    sources: [{ label: J_SCALE, url: 'https://www.j-scale.com/product-page/modufactor-25b-tourist-train-coconut-palm-china-railway' }],
  },
  {
    id: 'bachmann-china', region: 'CN',
    name: { zh: '百万城中国', en: 'Bachmann China' },
    intro: {
      zh: '百万城（Bachmann）面向中国车型的产品线，N 比例有前进型（QJ）蒸汽机车，商品页面标明 1:160。',
      en: 'Bachmann’s line of Chinese prototypes. Its N scale QJ steam locomotives are listed as 1:160.',
    },
    sources: [{ label: J_SCALE, url: 'https://www.j-scale.com/product-page/bachmann-china-qj-7143-jitong-railway-steam-locomotive-china-railway' }],
  },
  // ----- 欧洲 -----
  {
    id: 'minitrix', region: 'EU',
    name: { zh: 'Minitrix', en: 'Minitrix' },
    intro: {
      zh: '德国 Trix 的 N 比例品牌，始于 1960 年代后期；Trix 在 1997 年并入 Märklin。以德国、瑞士、法国、奥地利车型为主，入门套装很齐。',
      en: 'The N scale brand of Trix, dating from the late 1960s; Trix joined Märklin in 1997. Strong in German, Swiss, French and Austrian trains and starter sets.',
    },
    sources: [
      { label: 'Wikipedia: Trix', url: 'https://en.wikipedia.org/wiki/Trix_(company)' },
      { label: 'Trix 官网 / Official site', url: 'https://www.trix.de/en/' },
    ],
  },
  {
    id: 'arnold', region: 'EU',
    name: { zh: 'Arnold', en: 'Arnold' },
    intro: {
      zh: '1906 年创立于纽伦堡，1962 年率先推出现代意义上的 N 比例列车，通用的 Rapido 车钩也出自这家公司。现在属于英国 Hornby。',
      en: 'Founded in Nuremberg in 1906. It launched modern commercial N scale in 1962 and developed the common Rapido coupler. Now part of Hornby.',
    },
    sources: [
      { label: 'Wikipedia: Arnold', url: 'https://en.wikipedia.org/wiki/Arnold_(models)' },
      { label: 'Wikipedia: N scale', url: 'https://en.wikipedia.org/wiki/N_scale' },
    ],
  },
  {
    id: 'fleischmann', region: 'EU',
    name: { zh: 'Fleischmann', en: 'Fleischmann' },
    intro: {
      zh: '1887 年创立于纽伦堡，1969 年推出 N 比例的 Piccolo 系列。2019 年起这个品牌只做 N 比例。',
      en: 'Founded in Nuremberg in 1887; its N scale Piccolo line followed in 1969. Since 2019 the brand has covered N scale only.',
    },
    sources: [{ label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Fleischmann_(model_railroads)' }],
  },
  {
    id: 'piko', region: 'EU',
    name: { zh: 'PIKO', en: 'Piko' },
    intro: {
      zh: '1949 年在东德成立的国营企业，1992 年转为私营。N 比例产品有机车、客货车和建筑，德国和荷兰车型较多。',
      en: 'Founded in East Germany in 1949 and privatised in 1992. Its N range covers locomotives, cars and buildings, with many German and Dutch prototypes.',
    },
    sources: [
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/PIKO' },
      { label: 'PIKO 商店 / PIKO shop', url: 'https://www.piko-shop.de/en/warengruppe/n-scale-50.html' },
    ],
  },
  {
    id: 'hobbytrain', region: 'EU',
    name: { zh: 'Hobbytrain', en: 'Hobbytrain' },
    intro: {
      zh: '以德国和瑞士电力机车、货车见长的 N 比例品牌。发行商网站拒绝自动访问，这里只收录了从零售商页面核实的几款。',
      en: 'N scale brand with German and Swiss electrics and wagons. Its distributor’s site blocks automated visits, so only a few retailer-verified items are listed.',
    },
    sources: [{ label: 'Modellbahnshop Lippe（零售商） / (retailer)', url: 'https://www.modellbahnshop-lippe.com/Electric+Locomotive/Electric+Locomotive/gb/liste.html?spur=N&hersteller=Hobbytrain&grup=Electric+Locomotive' }],
  },
  {
    id: 'graham-farish', region: 'EU',
    name: { zh: 'Graham Farish', en: 'Graham Farish' },
    intro: {
      zh: '英国 N 比例的老牌子，公司创立于 1928 年，2000 年归入 Bachmann。比例为 1:148，蒸汽机车到现代动车组都有。',
      en: 'The long-standing British N brand. The company dates from 1928 and was bought by Bachmann in 2000. Models are 1:148, from steam to modern multiple units.',
    },
    sources: [
      { label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Graham_Farish' },
      { label: 'Bachmann Europe', url: 'https://www.bachmann.co.uk/category/model-railway/graham-farish' },
    ],
  },
  {
    id: 'dapol', region: 'EU',
    name: { zh: 'Dapol', en: 'Dapol' },
    intro: {
      zh: '1983 年创立的英国厂家，以 14xx 型水柜蒸汽机车进入 N 比例市场，现有英国机车、Mk3 客车和货车。',
      en: 'British maker founded in 1983. It entered N gauge with a 14xx tank engine and now offers British locomotives, Mk3 coaches and wagons.',
    },
    sources: [{ label: 'Dapol 公司介绍 / About Dapol', url: 'https://www.dapol.co.uk/pages/about-us' }],
  },
  // ----- 北美 -----
  {
    id: 'atlas', region: 'NA',
    name: { zh: 'Atlas', en: 'Atlas' },
    intro: {
      zh: '1924 年创立，总部在新泽西，以轨道出名，1968 年开始做 N 比例机车。ALCO、EMD、GE 的柴油机车非常齐全。',
      en: 'Founded in 1924 and based in New Jersey. Famous for track; N scale locomotives began in 1968. Deep range of ALCO, EMD and GE diesels.',
    },
    sources: [{ label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Atlas_Model_Railroad' }],
  },
  {
    id: 'bachmann', region: 'NA',
    name: { zh: 'Bachmann（百万城）', en: 'Bachmann' },
    intro: {
      zh: '起家于费城，1968 年开始做 N 比例列车，现属 Kader 集团。蒸汽机车和入门产品较多。',
      en: 'Started in Philadelphia, entered N scale in 1968 and now belongs to the Kader group. Many steam locomotives and entry-level items.',
    },
    sources: [{ label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Bachmann_Industries' }],
  },
  {
    id: 'broadway-limited', region: 'NA',
    name: { zh: 'Broadway Limited', en: 'Broadway Limited Imports' },
    intro: {
      zh: '2001 年创立，总部在佛罗里达。产品小批量发行，多数带 DCC 和音效，大型蒸汽机车是强项。',
      en: 'Founded in 2001 and based in Florida. Limited runs, many with DCC and sound; big steam is a speciality.',
    },
    sources: [{ label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Broadway_Limited_Imports' }],
  },
  {
    id: 'athearn', region: 'NA',
    name: { zh: 'Athearn', en: 'Athearn' },
    intro: {
      zh: '创立于 1946 年的美国老厂，现属 Horizon Hobby。N 比例有 F45、FP45、F59PHI 等柴油机车和大量货车。',
      en: 'American maker founded in 1946, now owned by Horizon Hobby. Its N range includes F45, FP45 and F59PHI diesels and many freight cars.',
    },
    sources: [{ label: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Athearn' }],
  },
  {
    id: 'intermountain', region: 'NA',
    name: { zh: 'InterMountain', en: 'InterMountain' },
    intro: {
      zh: '位于科罗拉多州 Longmont。N 比例以 F 系列和 SD40-2 等柴油机车为主，同一车型会出很多铁路公司的涂装。',
      en: 'Based in Longmont, Colorado. N scale range centred on F-units, SD40-2s and other diesels in many railroad schemes.',
    },
    sources: [{ label: '官方网站 / Official site', url: 'https://intermountain-railway.com/' }],
  },
  {
    id: 'rapido-trains', region: 'NA',
    name: { zh: 'Rapido Trains', en: 'Rapido Trains' },
    intro: {
      zh: '以完整内装和车底细节见长，加拿大列车做得最多，例如“加拿大人号”整列客车。北美产品为 1:160。',
      en: 'Known for full interiors and underframe detail, with many Canadian trains such as complete sets of “The Canadian”. North American models are 1:160.',
    },
    sources: [{ label: '公司介绍 / About Rapido', url: 'https://rapidotrains.com/about-us' }],
  },
  {
    id: 'scaletrains', region: 'NA',
    name: { zh: 'ScaleTrains', en: 'ScaleTrains' },
    intro: {
      zh: 'N 比例产品分 Rivet Counter 和 Operator 两个系列，以现代柴油机车和货车为主。',
      en: 'Its N scale models come in two lines, Rivet Counter and Operator, mostly modern diesels and freight cars.',
    },
    sources: [{ label: 'ScaleTrains N scale', url: 'https://www.scaletrains.com/n-scale.html' }],
  },
  {
    id: 'micro-trains', region: 'NA',
    name: { zh: 'Micro-Trains', en: 'Micro-Trains' },
    intro: {
      zh: '1972 年推出首款 N 比例货车，它的 Magne-Matic 磁力车钩在北美 N 比例玩家中很常见。产品页面信息不够完整，暂未收入目录。',
      en: 'Released its first N scale freight car in 1972; its Magne-Matic couplers are widely used in North America. Not yet in the catalogue because its listings lack the details we need.',
    },
    sources: [{ label: '公司介绍 / About Micro-Trains', url: 'https://www.micro-trains.com/index.php?route=information/information&information_id=4' }],
  },
];
