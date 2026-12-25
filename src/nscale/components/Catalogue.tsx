import React, { useDeferredValue, useMemo, useState } from 'react';
import { Camera, Search, SearchX } from 'lucide-react';
import { CATALOGUE, NO_FILTERS, REGIONS, TYPES, filterEntries, makerById, type NFilters } from '../catalogue';
import { ModelCard } from './ModelCard';

const PAGE = 48;

interface Props {
  filters: NFilters;
  onChange: (next: NFilters) => void;
}

const selectClass =
  'w-full bg-slate-900 text-slate-200 border border-white/[0.12] hover:border-white/[0.25] rounded-xl px-3 py-2 cursor-pointer transition-colors';

export const Catalogue: React.FC<Props> = ({ filters, onChange }) => {
  const deferred = useDeferredValue(filters);
  const results = useMemo(() => filterEntries(CATALOGUE, deferred), [deferred]);

  // 条件变化后回到第一页
  const [paging, setPaging] = useState({ for: deferred, shown: PAGE });
  const shown = paging.for === deferred ? paging.shown : PAGE;

  // 每个选项的数量只受其他条件影响，避免选到没有结果的组合
  const countBy = useMemo(() => {
    const tally = (key: 'region' | 'maker' | 'type') => {
      const map = new Map<string, number>();
      for (const e of filterEntries(CATALOGUE, { ...deferred, [key]: 'all' })) {
        const id = key === 'maker' ? e.model.maker : e[key];
        map.set(id, (map.get(id) ?? 0) + 1);
      }
      return map;
    };
    const photo = filterEntries(CATALOGUE, { ...deferred, photo: '1' }).length;
    return { region: tally('region'), maker: tally('maker'), type: tally('type'), photo };
  }, [deferred]);

  const set = (patch: Partial<NFilters>) => onChange({ ...filters, ...patch });
  const total = (m: Map<string, number>) => [...m.values()].reduce((a, b) => a + b, 0);
  const active = filters.region !== 'all' || filters.maker !== 'all' || filters.type !== 'all' || filters.photo !== 'all' || filters.q !== '';

  const photoOnly = filters.photo !== 'all';

  const regionOptions = [{ id: 'all', label: { zh: '全部', en: 'All' } }, ...REGIONS];

  return (
    <div className="space-y-5">
      <div role="search" aria-label="筛选模型 / Filter models" className="rounded-2xl craft-border bg-slate-900/60 p-4 space-y-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="原型所在地区与照片 / Prototype region and photos">
          {regionOptions.map((r) => {
            const on = filters.region === r.id;
            const n = r.id === 'all' ? total(countBy.region) : countBy.region.get(r.id) ?? 0;
            return (
              <button
                key={r.id}
                type="button"
                aria-pressed={on}
                onClick={() => set({ region: r.id })}
                className={`btn-press px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                  on
                    ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                    : 'bg-slate-900 text-slate-300 border-white/[0.12] hover:border-white/[0.25]'
                }`}
              >
                {r.label.zh} / {r.label.en} <span className="tabular-nums font-normal">{n}</span>
              </button>
            );
          })}
          <button
            type="button"
            aria-pressed={photoOnly}
            onClick={() => set({ photo: photoOnly ? 'all' : '1' })}
            className={`btn-press inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer sm:ml-auto ${
              photoOnly
                ? 'bg-amber-300 text-slate-950 border-amber-200'
                : 'bg-slate-900 text-slate-300 border-white/[0.12] hover:border-white/[0.25]'
            }`}
          >
            <Camera className="w-3.5 h-3.5" aria-hidden="true" />
            有照片 / With photo <span className="tabular-nums font-normal">{countBy.photo}</span>
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_2fr]">
          <label className="block text-xs text-slate-400">
            厂家 / Maker
            <select value={filters.maker} onChange={(e) => set({ maker: e.target.value })} className={`mt-1 ${selectClass}`}>
              <option value="all">全部厂家 / All makers</option>
              {REGIONS.map((r) => (
                <optgroup key={r.id} label={`${r.label.zh} / ${r.label.en}`}>
                  {[...makerById.values()]
                    .filter((m) => m.region === r.id && ((countBy.maker.get(m.id) ?? 0) > 0 || filters.maker === m.id))
                    .map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name.zh}（{countBy.maker.get(m.id) ?? 0}）
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label className="block text-xs text-slate-400">
            类型 / Type
            <select value={filters.type} onChange={(e) => set({ type: e.target.value })} className={`mt-1 ${selectClass}`}>
              <option value="all">全部类型 / All types</option>
              {TYPES.filter((t) => (countBy.type.get(t.id) ?? 0) > 0 || filters.type === t.id).map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label.zh} / {t.label.en}（{countBy.type.get(t.id) ?? 0}）
                </option>
              ))}
            </select>
          </label>
          <div className="sm:col-span-2 lg:col-span-1">
            <label htmlFor="n-search" className="block text-xs text-slate-400">搜索 / Search</label>
            <div className="relative mt-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
              <input
                id="n-search"
                type="search"
                value={filters.q}
                onChange={(e) => set({ q: e.target.value })}
                placeholder="货号、车型、铁路公司，如 10-1697S、东风4D、BNSF"
                className="w-full bg-slate-900 text-slate-200 pl-9 pr-10 py-2 rounded-xl border border-white/[0.12] placeholder-slate-400"
              />
              {filters.q && (
                <button
                  type="button"
                  onClick={() => {
                    set({ q: '' });
                    document.getElementById('n-search')?.focus();
                  }}
                  aria-label="清空搜索 / Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-xs text-slate-300 bg-slate-800 hover:bg-slate-700 cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 min-h-8 text-sm text-slate-300">
        <p role="status" className="tabular-nums">
          {results.length} 款模型 <span lang="en" className="text-slate-400">/ {results.length} models</span>
        </p>
        {active && (
          <button
            type="button"
            onClick={() => onChange(NO_FILTERS)}
            className="btn-press px-3 py-1.5 rounded-lg text-xs text-slate-200 bg-slate-800 hover:bg-slate-700 cursor-pointer"
          >
            清除筛选 / Reset
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="py-16 text-center text-slate-300">
          <SearchX className="w-8 h-8 mx-auto text-slate-400" aria-hidden="true" />
          <p className="mt-3 font-semibold">没有符合条件的模型</p>
          <p className="mt-1 text-sm text-slate-400">换个关键词，或清除部分筛选条件。/ Try another keyword or reset the filters.</p>
        </div>
      ) : (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.slice(0, shown).map((entry) => (
            <li key={entry.key} className="grid">
              <ModelCard entry={entry} />
            </li>
          ))}
        </ul>
      )}

      {shown < results.length && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setPaging({ for: deferred, shown: shown + PAGE })}
            className="btn-press px-6 py-3 rounded-xl text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
          >
            再显示 {Math.min(PAGE, results.length - shown)} 款 / Show more
          </button>
          <p className="mt-2 text-xs text-slate-400 tabular-nums">
            已显示 {shown} / {results.length}
          </p>
        </div>
      )}
    </div>
  );
};
