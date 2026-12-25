import { OPERATORS } from '../data/database';
import type { Livery, ScaleModelItem, Vehicle } from '../types';

// 爱好者习惯写 B747 / B787，而档案里写的是 “波音 747”、“B744”
function boeingAlias(vehicle: Vehicle): string {
  const match = /Boeing (7\d7)/.exec(vehicle.modelName.en);
  return match ? `B${match[1]}` : '';
}

const cache = new WeakMap<Vehicle, string>();

function searchText(vehicle: Vehicle): string {
  const cached = cache.get(vehicle);
  if (cached) return cached;

  const { modelName, manufacturer, country, prototype: p } = vehicle;
  const parts = [
    modelName.zh, modelName.en, vehicle.code,
    manufacturer.zh, manufacturer.en,
    country.zh, country.en,
    ...vehicle.operatorIds.flatMap((id) => {
      const op = OPERATORS[id];
      return op ? [op.name.zh, op.name.en, op.code ?? '', op.country.zh, op.country.en] : [];
    }),
    ...vehicle.liveries.flatMap((l) => [
      l.name.zh, l.name.en,
      ...l.scaleModels.flatMap((m) => [m.brand, m.itemCode, m.scale]),
    ]),
    ...(p
      ? [
          p.name.zh, p.name.en, p.codeNumber,
          p.significance.zh, p.significance.en,
          p.testLocation.zh, p.testLocation.en,
          p.liveryName.zh, p.liveryName.en,
        ]
      : []),
    boeingAlias(vehicle),
  ];
  const text = parts.join('\n').toLowerCase();
  cache.set(vehicle, text);
  return text;
}

/** 多个关键词以空格分隔，需全部命中 */
export function queryTerms(query: string): string[] {
  return query.toLowerCase().split(/\s+/).filter(Boolean);
}

export function matchesVehicle(vehicle: Vehicle, terms: string[]): boolean {
  const text = searchText(vehicle);
  return terms.every((term) => text.includes(term));
}

/** 模型库按单个模型匹配：搜 KATO 时不会带出同一车型的 TOMIX 产品 */
export function matchesModel(vehicle: Vehicle, livery: Livery, model: ScaleModelItem, terms: string[]): boolean {
  const operator = OPERATORS[livery.operatorId];
  const text = [
    vehicle.modelName.zh, vehicle.modelName.en, vehicle.code,
    livery.name.zh, livery.name.en,
    operator?.name.zh, operator?.name.en, operator?.code,
    model.brand, model.itemCode, model.scale,
    boeingAlias(vehicle),
  ]
    .join('\n')
    .toLowerCase();
  return terms.every((term) => text.includes(term));
}
