export interface Bilingual {
  zh: string;
  en: string;
}

export type NRegion = 'JP' | 'CN' | 'EU' | 'NA';

export type NType =
  | 'steam' | 'diesel' | 'electric' | 'emu' | 'dmu' | 'hs' | 'tram' | 'coach' | 'freight' | 'starter';

export interface NOperator extends Bilingual {
  /** ISO 国家/地区代码 */
  country: string;
}

export interface NPrototype extends Bilingual {
  type: Exclude<NType, 'starter'>;
}

export interface NModel {
  maker: string;
  /** 厂家货号；零售商页面没有厂家货号时为其上架编号 */
  itemNo: string;
  /** 来源页面上的产品名称（原文） */
  name: string;
  proto: string;
  op: string;
  /** 入门套装 */
  starter?: true;
  /** 仅在厂家或商品页面写明时填写 */
  scale?: '1:148' | '1:150' | '1:160';
  /** 套装内车辆数 */
  cars?: number;
  part?: 'basic' | 'add';
  year?: number;
  /** released 厂家标注的发售/出货年份；announced 新品公布年份；planned 尚未出货 */
  yearKind?: 'released' | 'announced' | 'planned';
  source: string;
  /** 本站档案中同一原型的条目 */
  vehicle?: string;
}

export interface NSource {
  label: string;
  url: string;
}

export interface NMaker {
  id: string;
  name: Bilingual;
  /** 厂家所在地区（与产品原型所在地区无关） */
  region: NRegion;
  intro: Bilingual;
  sources: NSource[];
}

export interface NPhoto {
  /** Wikimedia Commons 文件名 */
  file: string;
  /** Commons 存储目录 */
  dir: string;
  width: number;
  /** 画面很宽，裁成 3:2 会切掉主体，改为完整显示 */
  wide?: true;
  author: string;
  license: string;
  licenseUrl?: string;
  caption: Bilingual;
}
