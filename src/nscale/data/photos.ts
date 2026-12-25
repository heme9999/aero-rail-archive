import type { NPhoto } from '../types';

const BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0';

/** 均已逐张打开核对，拍摄的是 N 比例模型实物。许可信息来自 Wikimedia Commons */
export const N_PHOTOS = {
  size: {
    file: 'Nscaletrackforsize.jpg', dir: '7/7b', width: 1600,
    author: 'Freddie10538 at English Wikipedia', license: 'Public domain',
    caption: { zh: 'N 比例轨道和人偶与手指对比', en: 'N scale track and figures next to a finger' },
  },
  coupler: {
    file: 'Kato_13709-2_SBB_Re_460.jpg', dir: '3/37', width: 845,
    author: 'Mu2', license: 'Public domain',
    caption: { zh: 'KATO 瑞士 Re 460 电力机车，车头前方是 Rapido 车钩', en: 'Kato SBB Re 460 with a Rapido coupler at the front' },
  },
  track: {
    file: 'KATO-Unitrack.jpg', dir: '3/31', width: 1920,
    author: 'Stealth3327', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    caption: { zh: 'KATO Unitrack 带道床轨道：近处为现行产品，远处为 1998 年以前的产品', en: 'Kato Unitrack: current version in front, pre-1998 version behind' },
  },
  dcc: {
    file: 'DCC_decoder_installed_in_an_N_scale_LifeLike_Berkshire_Steam_Locomotive.jpg', dir: 'f/f6', width: 1600,
    author: 'Freddie10538 at English Wikipedia', license: 'Public domain',
    caption: { zh: '装了 DCC 解码器的 N 比例蒸汽机车（LifeLike 产品，已拆外壳）', en: 'DCC decoder fitted in a LifeLike N scale steam locomotive, shell removed' },
  },
  JP: {
    file: 'N_Gauge_Keikyu_Model.JPG', dir: '5/56', width: 2848,
    author: 'Herman15hk', license: 'Public domain',
    caption: { zh: '京急新 1000 形与 2100 形，GREENMAX 和 MICRO ACE 出品', en: 'Keikyu New 1000 and 2100 Series by Greenmax and Micro Ace' },
  },
  CN: {
    file: 'N_Scale_-_DF4D_-_President_Mao_-_IMG_0021.jpg', dir: 'e/e1', width: 2101,
    author: 'Poudou99', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    caption: { zh: '东风 4D“毛泽东号”模型，Del Prado 出品（并非下列厂家的产品）', en: 'DF4D “Chairman Mao” model by Del Prado (not by the makers listed below)' },
  },
  EU: {
    file: 'N_Scale_model_of_BR_Standard_Class_3_2-6-2T.jpg', dir: '1/1f', width: 2784,
    author: 'Greenwoodma', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    caption: { zh: '英国铁路标准 3 型蒸汽机车 82026 号，Graham Farish 出品（372-328）', en: 'BR Standard Class 3 No. 82026 by Graham Farish (372-328)' },
  },
  NA: {
    file: 'An_N-scale_model_of_EMD_E5A_%22Silver_Speed%22_diesel_locomotive.jpg', dir: '0/02', width: 3256,
    author: 'Kushagra Keshari', license: 'CC BY-SA 4.0', licenseUrl: BY_SA_4,
    caption: { zh: 'EMD E5A“Silver Speed”柴油机车，Kato USA 出品', en: 'EMD E5A “Silver Speed” diesel by Kato USA' },
  },
} satisfies Record<string, NPhoto>;
