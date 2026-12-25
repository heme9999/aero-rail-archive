import type { NPhoto } from '../types';

const BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0';

/**
 * 目录条目的模型照片，key 为“厂家/货号”。只收两种：拍的就是该款产品，或同一厂家、同一原型、同一涂装的另一款产品，
 * 后者必须在说明里写明不是本货号。只用 Wikimedia Commons 上 CC BY、CC BY-SA、CC0 或公有领域的图片，不用厂家和商店的产品图。
 */
const PHOTOS: { keys: string[]; photo: NPhoto }[] = [
  {
    keys: ['kato/3061-8'],
    photo: {
      file: 'KATO_EF64-0%26EF65-500%26EF65-1000.jpg', dir: 'd/d6', width: 5184,
      author: '快速踊り子', license: 'CC BY-SA 4.0', licenseUrl: BY_SA_4,
      caption: {
        zh: '左侧是 KATO 的 EF65 1115，与本款同为后期形和国铁特急色，不是本货号；车主加喷了清漆。中间是 EF65 539，右侧是 EF64 27。',
        en: 'Left: Kato EF65 1115, the same late type and livery but a different item, clear-coated by its owner. Centre: EF65 539. Right: EF64 27.',
      },
    },
  },
  {
    keys: ['kato/12-014'],
    photo: {
      file: 'Kato_Series_500_%26_Series_700_Shinkansen.jpg', dir: 'f/f8', width: 3072,
      author: 'Adler Chaloryoo', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      caption: {
        zh: '后方灰蓝色尖头的是 KATO 500 系，拍摄于 2010 年，是同车型的早期产品，不是本货号。前方白色的是 700 系。',
        en: 'Behind: Kato’s 500 Series, an earlier product photographed in 2010, not this item. In front: a 700 Series.',
      },
    },
  },
  {
    keys: ['kato/10-1720'],
    photo: {
      file: 'Kato_N-Gauge_DF50_with_12_series.jpg', dir: 'f/f7', width: 3752,
      author: 'Lik19961221', license: 'CC BY-SA 4.0', licenseUrl: BY_SA_4,
      caption: {
        zh: '蓝色车厢是 KATO 的 12 系客车，车型和涂装与本款相同，但不是高崎车辆中心的这一套。车头是 DF50 柴油机车。',
        en: 'The blue coaches are Kato’s 12 Series in the same livery, but not this Takasaki depot set. The locomotive is a DF50.',
      },
    },
  },
  {
    keys: ['kato/2024-1'],
    photo: {
      file: 'JNR_C57_N_Scale_train_-_March_2025.jpg', dir: '9/96', width: 4032,
      author: 'LostplanetKD73', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
      caption: {
        zh: 'KATO 2007 年的 C57 蒸汽机车，与本款同型同色，不是本货号，照片上看不清车号。',
        en: 'A 2007 Kato C57 of the same class and colour. It is a different item, and its running number cannot be read here.',
      },
    },
  },
  {
    keys: ['greenmax/50869'],
    photo: {
      file: 'N_Gauge_Keikyu_Model.JPG', dir: '5/56', width: 2848,
      author: 'Herman15hk', license: 'Public domain',
      caption: {
        zh: '左侧第一列是 GREENMAX 的京急新 1000 形，车型和涂装与本款相同，但不是这套座席改造车。右侧是 MICRO ACE 的 2100 形。',
        en: 'Far left: Greenmax’s Keikyu New 1000 in the same livery, not this converted-seating set. To the right: 2100 Series by Micro Ace.',
      },
    },
  },
  {
    keys: ['kato/10-2083', 'kato/10-2084', 'kato/10-2134'],
    photo: {
      file: 'Kato_TGV.jpg', dir: '5/5a', width: 800, wide: true,
      author: 'Mike Chapman (Fourdee)', license: 'Public domain',
      caption: {
        zh: '左侧橙色列车是 KATO 早期的 TGV Sud-Est，车型和涂装与本款相同，不是 2026 年的新产品。右侧是圣塔菲 F7。',
        en: 'Left: Kato’s earlier TGV Sud-Est in the same orange livery, not the 2026 release. Right: a Santa Fe F7.',
      },
    },
  },
];

export const MODEL_PHOTOS = new Map(PHOTOS.flatMap(({ keys, photo }) => keys.map((key) => [key, photo] as const)));
