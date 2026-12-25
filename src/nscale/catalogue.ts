import { N_MODELS_CN } from './data/models-cn';
import { N_MODELS_EU } from './data/models-eu';
import { N_MODELS_JP } from './data/models-jp';
import { N_MODELS_NA } from './data/models-na';
import { N_MAKERS } from './data/makers';
import { N_OPERATORS } from './data/operators';
import { N_PROTOTYPES } from './data/prototypes';
import type { Bilingual, NMaker, NModel, NOperator, NPrototype, NRegion, NType } from './types';

export const REGIONS: { id: NRegion; label: Bilingual }[] = [
  { id: 'JP', label: { zh: '日本', en: 'Japan' } },
  { id: 'CN', label: { zh: '中国', en: 'China' } },
  { id: 'EU', label: { zh: '欧洲', en: 'Europe' } },
  { id: 'NA', label: { zh: '北美', en: 'North America' } },
];

export const TYPES: { id: NType; label: Bilingual }[] = [
  { id: 'steam', label: { zh: '蒸汽机车', en: 'Steam' } },
  { id: 'diesel', label: { zh: '柴油机车', en: 'Diesel' } },
  { id: 'electric', label: { zh: '电力机车', en: 'Electric' } },
  { id: 'hs', label: { zh: '高速列车', en: 'High speed' } },
  { id: 'emu', label: { zh: '电力动车组', en: 'EMU' } },
  { id: 'dmu', label: { zh: '柴油动车组', en: 'DMU' } },
  { id: 'tram', label: { zh: '有轨电车', en: 'Tram' } },
  { id: 'coach', label: { zh: '客车', en: 'Coaches' } },
  { id: 'freight', label: { zh: '货车', en: 'Freight' } },
  { id: 'starter', label: { zh: '入门套装', en: 'Starter set' } },
];

const COUNTRIES: Record<string, Bilingual> = {
  JP: { zh: '日本', en: 'Japan' },
  CN: { zh: '中国', en: 'China' },
  TW: { zh: '中国台湾', en: 'Taiwan, China' },
  DE: { zh: '德国', en: 'Germany' },
  FR: { zh: '法国', en: 'France' },
  GB: { zh: '英国', en: 'United Kingdom' },
  CH: { zh: '瑞士', en: 'Switzerland' },
  AT: { zh: '奥地利', en: 'Austria' },
  NL: { zh: '荷兰', en: 'Netherlands' },
  BE: { zh: '比利时', en: 'Belgium' },
  LU: { zh: '卢森堡', en: 'Luxembourg' },
  IT: { zh: '意大利', en: 'Italy' },
  ES: { zh: '西班牙', en: 'Spain' },
  DK: { zh: '丹麦', en: 'Denmark' },
  SE: { zh: '瑞典', en: 'Sweden' },
  CZ: { zh: '捷克', en: 'Czechia' },
  US: { zh: '美国', en: 'United States' },
  CA: { zh: '加拿大', en: 'Canada' },
  MX: { zh: '墨西哥', en: 'Mexico' },
};

export interface NEntry {
  key: string;
  model: NModel;
  region: NRegion;
  type: NType;
  maker: NMaker;
  proto: NPrototype;
  operator: NOperator;
  country: Bilingual;
  /** 产品原名的语言，供读屏软件与字体选择 */
  nameLang: 'ja' | 'en';
  text: string;
}

export const makerById = new Map(N_MAKERS.map((m) => [m.id, m]));

const typeLabel = new Map(TYPES.map((t) => [t.id, t.label]));
const both = (b: Bilingual) => `${b.zh} ${b.en}`;

/** 全角转半角、忽略大小写与连字符，E5系、CR400-BF、cr400bf 都能搜到 */
export function normalize(text: string): string {
  return text.normalize('NFKC').toLowerCase().replace(/[-‐–—_]/g, '');
}

function toEntries(region: NRegion, models: NModel[]): NEntry[] {
  return models.map((model) => {
    const maker = makerById.get(model.maker)!;
    const proto = N_PROTOTYPES[model.proto];
    const operator = N_OPERATORS[model.op];
    const country = COUNTRIES[operator.country];
    const type: NType = model.starter ? 'starter' : proto.type;
    return {
      key: `${model.maker}/${model.itemNo}`,
      model, region, type, maker, proto, operator, country,
      nameLang: /[぀-ヿ一-鿿]/.test(model.name) ? 'ja' : 'en',
      text: normalize(
        [
          both(maker.name), model.itemNo, model.name, both(proto), both(operator), both(country),
          both(typeLabel.get(type)!), model.scale ?? '',
        ].join('\n'),
      ),
    };
  });
}

export const CATALOGUE: NEntry[] = [
  ...toEntries('JP', N_MODELS_JP),
  ...toEntries('CN', N_MODELS_CN),
  ...toEntries('EU', N_MODELS_EU),
  ...toEntries('NA', N_MODELS_NA),
];

export interface NFilters {
  region: string;
  maker: string;
  type: string;
  q: string;
}

export const NO_FILTERS: NFilters = { region: 'all', maker: 'all', type: 'all', q: '' };

export function filterEntries(entries: NEntry[], { region, maker, type, q }: NFilters): NEntry[] {
  const terms = q.split(/\s+/).map(normalize).filter(Boolean);
  return entries.filter(
    (e) =>
      (region === 'all' || e.region === region) &&
      (maker === 'all' || e.model.maker === maker) &&
      (type === 'all' || e.type === type) &&
      terms.every((t) => e.text.includes(t)),
  );
}

export { typeLabel };
