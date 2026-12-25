import React, { useState } from 'react';
import type { Vehicle, ScaleModelItem, Livery } from '../types';
import { ExternalLink, Sparkles, Filter, SearchX } from 'lucide-react';
import { isModelPhoto } from '../lib/images';
import { matchesModel, queryTerms } from '../lib/search';
import { ArchiveImage, PhotoNote } from './ArchiveImage';

interface ScaleModelViewProps {
  vehicles: Vehicle[];
  searchQuery: string;
  onClearSearch: () => void;
  onSelectVehicle: (v: Vehicle) => void;
}

interface FlattenedModel {
  model: ScaleModelItem;
  vehicle: Vehicle;
  livery: Livery;
}

export const ScaleModelView: React.FC<ScaleModelViewProps> = ({
  vehicles,
  searchQuery,
  onClearSearch,
  onSelectVehicle,
}) => {
  const [selectedBrandFilter, setSelectedBrandFilter] = useState<string>('all');
  const [selectedScaleFilter, setSelectedScaleFilter] = useState<string>('all');

  // Flatten all models across all liveries and vehicles
  const allModels: FlattenedModel[] = vehicles.flatMap((v) =>
    v.liveries.flatMap((liv) =>
      liv.scaleModels.map((m) => ({
        model: m,
        vehicle: v,
        livery: liv,
      }))
    )
  );

  const brands = [
    { name: '全部厂牌 / All', id: 'all' },
    { name: 'Aviation400 (飞度)', id: 'Aviation400' },
    { name: 'KATO (关水金属)', id: 'KATO' },
    { name: 'TOMIX (TOMYTEC)', id: 'TOMIX' },
    { name: '中车文创 (CRRC)', id: '中车文创' },
    { name: '长鸣火模 (Changming)', id: '长鸣' },
    { name: 'JC Wings', id: 'JC Wings' },
    { name: 'GeminiJets', id: 'GeminiJets' },
  ];

  const scales = [
    { label: '全部比例 / All Scales', id: 'all' },
    { label: '1:400 合金 / 1:400 Diecast', id: '1:400' },
    { label: '1:200 大比例 / 1:200 Large', id: '1:200' },
    { label: 'N 比例 (1:150/1:160) 9mm', id: 'N' },
    { label: 'HO 比例 (1:87) 16.5mm', id: 'HO' },
  ];

  const terms = queryTerms(searchQuery);

  const filteredModels = allModels.filter((item) => {
    if (!matchesModel(item.vehicle, item.livery, item.model, terms)) return false;
    if (
      selectedBrandFilter !== 'all' &&
      !item.model.brand.toLowerCase().includes(selectedBrandFilter.toLowerCase())
    ) {
      return false;
    }
    if (selectedScaleFilter !== 'all') {
      if (!item.model.scale.includes(selectedScaleFilter)) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950/70 via-slate-900 to-slate-950 p-6 rounded-2xl border border-purple-900/50">
        <div className="flex items-center space-x-2 text-purple-400 font-mono text-xs mb-2">
          <Sparkles className="w-4 h-4" />
          <span>COLLECTOR GRADE SCALE MODELS ARCHIVE</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          微缩模型典藏库 · 真机真车实体复刻图鉴
          <span className="block text-sm sm:text-base text-slate-400 font-mono font-normal mt-0.5">
            Scale Model Index: Aviation Diecast & Model Railroad Trainsets
          </span>
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
          收录 Aviation400、JC Wings、GeminiJets 飞机合金模型，以及日本 KATO、TOMIX，中国中车文创、长鸣火模等铁道模型品牌。
          从微缩模型的货号 SKU 直接溯源真实世界中的原型车号、涂装年代与服役历史。
        </p>
        <p className="mt-2 text-xs text-slate-400 max-w-3xl leading-relaxed">
          标注“真机/真车参考图”的照片为对应真机/真车，并非模型实物；货号与在售状态请以厂商官方信息为准。
        </p>

        {/* Brand Filter Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {brands.map((b) => (
            <button
              key={b.id}
              type="button"
              aria-pressed={selectedBrandFilter === b.id}
              onClick={() => setSelectedBrandFilter(b.id)}
              className={`btn-press px-3.5 py-1.5 text-xs rounded-xl font-mono transition-colors border select-none active:scale-95 cursor-pointer ${
                selectedBrandFilter === b.id
                  ? 'bg-purple-600 text-white border-purple-500 font-bold shadow-lg shadow-purple-900/40'
                  : 'bg-slate-900/80 text-slate-300 border-white/[0.08] hover:border-white/[0.2]'
              }`}
            >
              {b.name}
            </button>
          ))}
        </div>
      </div>

      {/* Filter and count bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-slate-900/50 p-3 rounded-xl border border-white/[0.08]">
        <div className="flex items-center space-x-2">
          <Filter className="w-3.5 h-3.5 text-purple-400" />
          <span className="text-slate-400 font-mono">比例筛选 Scale:</span>
          <select
            aria-label="模型比例 / Scale"
            value={selectedScaleFilter}
            onChange={(e) => setSelectedScaleFilter(e.target.value)}
            className="bg-slate-900/80 text-slate-200 border border-white/[0.08] hover:border-white/[0.2] rounded-xl px-3 py-1.5 focus:outline-none focus:border-purple-500 font-medium cursor-pointer transition-colors shadow-sm"
          >
            {scales.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div className="text-slate-400 font-mono flex items-center gap-1.5 select-none">
          <span>收录模型:</span>
          <strong className="text-purple-300 tabular-nums px-1.5 py-0.5 rounded bg-purple-500/10 border border-purple-500/20">{filteredModels.length}</strong>
          <span>款</span>
        </div>
      </div>

      {filteredModels.length === 0 && (
        <div className="bg-slate-900/60 craft-border rounded-2xl p-8 text-center max-w-md mx-auto space-y-4">
          <SearchX className="w-10 h-10 text-slate-400 mx-auto" aria-hidden="true" />
          <p className="text-sm text-slate-300">没有符合条件的模型 / No matching models</p>
          <button
            type="button"
            onClick={() => {
              setSelectedBrandFilter('all');
              setSelectedScaleFilter('all');
              onClearSearch();
            }}
            className="btn-press px-4 py-2 rounded-xl text-xs font-semibold bg-purple-600 text-white hover:bg-purple-500"
          >
            清除搜索与筛选 / Reset
          </button>
        </div>
      )}

      {/* Grid of Models */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredModels.map((item) => (
          <div
            key={item.model.id}
            className="bg-slate-900/90 rounded-2xl craft-border craft-border-hover overflow-hidden flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-200 ease-out group"
          >
            <div>
              {/* Model Photo Banner with Showroom Styling */}
              <div className="relative h-48 bg-slate-950 overflow-hidden border-b border-purple-900/40">
                <ArchiveImage
                  url={item.model.imageUrl || item.livery.photoUrl}
                  alt={
                    isModelPhoto(item.model.imageUrl)
                      ? `${item.vehicle.modelName.zh} 展出模型照片，不是 ${item.model.brand} ${item.model.itemCode} 商品`
                      : `${item.vehicle.modelName.zh} 真实载具参考图`
                  }
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 45vw, 92vw"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
                  <div className="flex items-center space-x-1.5">
                    <span className="text-xs font-bold text-purple-200 font-mono bg-purple-950/90 border border-purple-600 px-2.5 py-1 rounded-lg shadow-md backdrop-blur-sm">
                      {item.model.brand}
                    </span>
                    <span className="text-xs font-mono font-bold px-2 py-1 rounded-lg bg-slate-900/90 text-white border border-slate-700 shadow-md backdrop-blur-sm">
                      {item.model.scale}
                    </span>
                  </div>
                  {/* Collector Diecast Badge */}
                  {(item.model.imageUrl || item.livery.photoUrl) && (
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-indigo-950/90 text-indigo-300 border border-indigo-700/80 backdrop-blur-sm shadow-sm flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 text-indigo-400" />
                      <span>{isModelPhoto(item.model.imageUrl) ? '展出模型（非本商品）' : '真机/真车参考图'}</span>
                    </span>
                  )}
                </div>

                <PhotoNote
                  url={item.model.imageUrl || item.livery.photoUrl}
                  className="absolute bottom-10 left-3"
                />

                {/* Bottom Model Info Banner */}
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs font-mono">
                  <span className="text-purple-300 font-bold bg-slate-950/90 px-2 py-0.5 rounded border border-purple-900/60 backdrop-blur-sm">
                    SKU: {item.model.itemCode}
                  </span>
                  <span className="text-slate-300 bg-slate-950/90 px-2 py-0.5 rounded border border-slate-800 backdrop-blur-sm">
                    {item.model.releaseYear} 年发售
                  </span>
                </div>
              </div>

              <div className="p-4">
                {/* Real vehicle prototype mapped with clear visual cues */}
                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 mb-3 space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-sky-400 font-mono uppercase">
                    <span>复刻真实载具原型 Prototype</span>
                    <span className="text-slate-400 text-[10px]">1:1 实车映射</span>
                  </div>
                  <div className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                    {item.vehicle.modelName.zh}
                  </div>
                  <div className="text-xs text-slate-400 font-mono">
                    {item.vehicle.modelName.en}
                  </div>
                  <div className="text-xs text-slate-300 pt-1 border-t border-slate-850 mt-1 flex items-center justify-between">
                    <span>涂装版本: <strong className="font-semibold text-slate-200">{item.livery.name.zh}</strong></span>
                  </div>
                </div>

                {/* Material & Specs */}
                <div className="text-xs text-slate-300 mb-2 flex items-center justify-between">
                  <span className="text-slate-400">材质工艺:</span>
                  <span className="text-purple-300 font-medium font-mono">
                    {item.model.material.zh}
                  </span>
                </div>

                {item.model.notes && (
                  <div className="text-xs text-slate-400 bg-slate-950/40 p-2.5 rounded-lg border border-slate-850">
                    <span className="text-purple-300 font-semibold">细节特点:</span> {item.model.notes.zh}
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Status & Jump to Real Prototype */}
            <div className="mx-4 mb-4 pt-3 border-t border-slate-800 flex items-center justify-between">
              <div>
                {item.model.status === 'limited' && (
                  <span className="text-xs text-amber-400 font-mono font-semibold">★ 限量典藏 Limited</span>
                )}
                {item.model.status === 'discontinued' && (
                  <span className="text-xs text-rose-400 font-mono font-semibold">✕ 停产绝版 Discontinued</span>
                )}
                {item.model.status === 'available' && (
                  <span className="text-xs text-emerald-400 font-mono font-semibold">✓ 现货在售 Available</span>
                )}
              </div>

              <button
                onClick={() => onSelectVehicle(item.vehicle)}
                className="btn-press inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-sky-500/10 text-sky-300 border border-sky-500/20 hover:bg-sky-500/20 active:scale-95 transition-colors text-xs font-medium cursor-pointer"
              >
                <span>真机/真车全貌</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};
