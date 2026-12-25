// 检查 N 比例模型目录：必填字段、来源网址、重复货号、引用是否有效。
// 用法: npm run nscale:check
import { readFileSync } from 'node:fs';

const load = (name) => import(new URL(`../src/nscale/data/${name}.ts`, import.meta.url));
const [jp, cn, eu, na, { N_MAKERS }, { N_OPERATORS }, { N_PROTOTYPES }, { N_PHOTOS }] = await Promise.all(
  ['models-jp', 'models-cn', 'models-eu', 'models-na', 'makers', 'operators', 'prototypes', 'photos'].map(load),
);
const regions = { JP: jp.N_MODELS_JP, CN: cn.N_MODELS_CN, EU: eu.N_MODELS_EU, NA: na.N_MODELS_NA };

const NON_EUROPE = { JP: 'JP', CN: 'CN', TW: 'CN', US: 'NA', CA: 'NA', MX: 'NA' };
const TYPES = new Set(['steam', 'diesel', 'electric', 'emu', 'dmu', 'hs', 'tram', 'coach', 'freight']);
const SCALES = new Set([undefined, '1:148', '1:150', '1:160']);
const YEAR_KINDS = new Set(['released', 'announced', 'planned']);
// 每个厂家只允许来自已核对过的网站
const HOSTS = {
  kato: ['www.katomodels.com'],
  tomix: ['www.tomytec.co.jp'],
  greenmax: ['www.greenmax.co.jp'],
  'micro-ace': ['www.microace-arii.co.jp'],
  minitrix: ['www.trix.de'],
  arnold: ['uk.arnoldmodel.com'],
  fleischmann: ['www.modellbahnshop-lippe.com'],
  hobbytrain: ['www.modellbahnshop-lippe.com'],
  piko: ['www.piko-shop.de'],
  'graham-farish': ['www.bachmann.co.uk'],
  dapol: ['www.dapol.co.uk'],
  atlas: ['shop.atlasrr.com'],
  bachmann: ['shop.bachmanntrains.com'],
  'broadway-limited': ['broadway-limited.com'],
  athearn: ['www.athearn.com'],
  intermountain: ['intermountain-railway.com'],
  'rapido-trains': ['rapidotrains.com'],
  scaletrains: ['www.scaletrains.com'],
};
const CHINESE_RETAILER = ['www.j-scale.com'];

const makers = new Map(N_MAKERS.map((m) => [m.id, m]));
const vehicles = new Set(
  [...readFileSync(new URL('../src/data/database.ts', import.meta.url), 'utf8').matchAll(/^ {4}id: '([^']+)'/gm)].map((m) => m[1]),
);

const errors = [];
const seen = new Map();
const usedProtos = new Set();
const usedOps = new Set();

function checkUrl(url, where) {
  try {
    const u = new URL(url);
    if (!/^https?:$/.test(u.protocol)) throw new Error();
    return u;
  } catch {
    errors.push(`${where}: 网址无效 ${url}`);
    return null;
  }
}

for (const [region, models] of Object.entries(regions)) {
  for (const m of models) {
    const where = `${region} ${m.maker} ${m.itemNo || '(无货号)'}`;
    const fail = (msg) => errors.push(`${where}: ${msg}`);
    for (const field of ['maker', 'itemNo', 'name', 'proto', 'op', 'source']) {
      if (typeof m[field] !== 'string' || !m[field].trim()) fail(`缺少 ${field}`);
    }
    const maker = makers.get(m.maker);
    if (!maker) fail('厂家未登记');
    const op = N_OPERATORS[m.op];
    if (!op) fail(`运营方不存在 ${m.op}`);
    else if ((NON_EUROPE[op.country] ?? 'EU') !== region) fail(`运营方所在地 ${op.country} 与地区不符`);
    if (!N_PROTOTYPES[m.proto]) fail(`原型不存在 ${m.proto}`);
    usedProtos.add(m.proto);
    usedOps.add(m.op);

    const url = checkUrl(m.source, where);
    const allowed = HOSTS[m.maker] ?? CHINESE_RETAILER;
    if (url && !allowed.includes(url.hostname)) fail(`来源网站不在名单内 ${url.hostname}`);

    if (!SCALES.has(m.scale)) fail(`比例无效 ${m.scale}`);
    if (/\bH0\b|\bHO\b(?! ?n)|OO Gauge/.test(m.name)) fail(`疑似其他比例: ${m.name}`);
    if (!m.year !== !m.yearKind) fail('year 与 yearKind 必须同时填写');
    if (m.year && (!Number.isInteger(m.year) || m.year < 1962 || m.year > 2030 || !YEAR_KINDS.has(m.yearKind))) fail(`年份无效 ${m.year}`);
    if (m.cars !== undefined && (!Number.isInteger(m.cars) || m.cars < 1 || m.cars > 20)) fail(`车辆数无效 ${m.cars}`);
    if (m.vehicle && !vehicles.has(m.vehicle)) fail(`关联的档案不存在 ${m.vehicle}`);

    const key = `${m.maker}|${m.itemNo.toLowerCase().replace(/\s/g, '')}`;
    if (seen.has(key)) fail(`与 ${seen.get(key)} 重复`);
    seen.set(key, where);
  }
}

for (const [id, p] of Object.entries(N_PROTOTYPES)) {
  if (!p.zh || !p.en || !TYPES.has(p.type)) errors.push(`原型 ${id}: 名称或类型缺失`);
  if (!usedProtos.has(id)) errors.push(`原型 ${id}: 没有模型使用`);
}
for (const [id, o] of Object.entries(N_OPERATORS)) {
  if (!o.zh || !o.en || !/^[A-Z]{2}$/.test(o.country)) errors.push(`运营方 ${id}: 名称或国家缺失`);
  if (!usedOps.has(id)) errors.push(`运营方 ${id}: 没有模型使用`);
}
for (const m of N_MAKERS) {
  if (!m.name.zh || !m.name.en || !m.intro.zh || !m.intro.en || !m.sources.length) errors.push(`厂家 ${m.id}: 资料不完整`);
  for (const s of m.sources) checkUrl(s.url, `厂家 ${m.id}`);
}
for (const [id, p] of Object.entries(N_PHOTOS)) {
  if (!p.author || !p.license || !p.caption.zh || !p.caption.en) errors.push(`图片 ${id}: 作者、许可或说明缺失`);
}

const total = Object.values(regions).reduce((n, list) => n + list.length, 0);
console.log(`N 比例模型 ${total} 款：${Object.entries(regions).map(([r, l]) => `${r} ${l.length}`).join('，')}`);
for (const e of errors) console.error(e);
if (errors.length) {
  console.error(`发现 ${errors.length} 个问题`);
  process.exitCode = 1;
} else console.log('检查通过');
