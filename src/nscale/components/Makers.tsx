import React from 'react';
import { CATALOGUE, REGIONS } from '../catalogue';
import { N_MAKERS } from '../data/makers';
import { N_PHOTOS } from '../data/photos';
import { NPhoto } from './NPhoto';
import { SourceLinks } from './SourceLinks';

const counts = new Map<string, number>();
for (const e of CATALOGUE) counts.set(e.model.maker, (counts.get(e.model.maker) ?? 0) + 1);

export const Makers: React.FC<{ onSelect: (maker: string) => void }> = ({ onSelect }) => (
  <div className="space-y-10">
    {REGIONS.map((region) => (
      <section key={region.id} aria-labelledby={`makers-${region.id}`}>
        <h3 id={`makers-${region.id}`} className="mb-4 font-bold text-white">
          {region.id === 'EU' ? '欧洲（含英国）' : region.label.zh}{' '}
          <span lang="en" className="font-normal text-slate-400">/ {region.id === 'EU' ? 'Europe incl. Britain' : region.label.en}</span>
        </h3>
        <div className="grid lg:grid-cols-[18rem_1fr] gap-5 items-start">
          <NPhoto photo={N_PHOTOS[region.id]} sizes="(min-width: 1024px) 288px, 100vw" />
          <ul className="grid sm:grid-cols-2 gap-x-6">
            {N_MAKERS.filter((m) => m.region === region.id).map((m) => {
              const count = counts.get(m.id) ?? 0;
              return (
                <li key={m.id} className="py-4 border-t border-white/[0.08]">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-bold text-slate-100">{m.name.zh}</h4>
                    {count > 0 && (
                      <button
                        type="button"
                        onClick={() => onSelect(m.id)}
                        aria-label={`查看 ${m.name.zh} 的 ${count} 款模型 / Show ${count} ${m.name.en} models`}
                        className="btn-press shrink-0 -my-1.5 py-1.5 text-xs text-emerald-300 hover:text-emerald-200 underline underline-offset-4 tabular-nums cursor-pointer"
                      >
                        {count} 款 / models
                      </button>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{m.intro.zh}</p>
                  <p lang="en" className="mt-1 text-xs leading-relaxed text-slate-400">{m.intro.en}</p>
                  <SourceLinks sources={m.sources} className="mt-1.5" />
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    ))}
  </div>
);
