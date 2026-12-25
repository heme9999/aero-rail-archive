import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { typeLabel, type NEntry } from '../catalogue';
import type { Bilingual, NModel } from '../types';
import { PhotoButton, PhotoCredit } from './NPhoto';

const RETAILERS = /(^|\.)(j-scale\.com|modellbahnshop-lippe\.com)$/;
const isRetailer = (url: string) => RETAILERS.test(new URL(url).hostname);

function contents({ cars, part }: NModel): Bilingual | null {
  if (!cars) return null;
  if (cars === 1) return { zh: '单辆', en: 'single' };
  const suffix = { basic: { zh: '基本套装', en: 'basic set' }, add: { zh: '增结套装', en: 'add-on set' } };
  const s = part ? suffix[part] : { zh: '套装', en: 'set' };
  return { zh: `${cars} 辆${s.zh}`, en: `${cars}-car ${s.en}` };
}

function year({ year: y, yearKind }: NModel): Bilingual | null {
  if (!y) return null;
  if (yearKind === 'planned') return { zh: `计划 ${y} 年出货（2026 年 12 月查询）`, en: `due ${y}, as of Dec 2026` };
  if (yearKind === 'announced') return { zh: `${y} 年公布`, en: `announced ${y}` };
  return { zh: `${y} 年发售或再生产`, en: `released or re-run ${y}` };
}

const Row: React.FC<{ label: string; value: Bilingual }> = ({ label, value }) => (
  <div className="flex gap-2">
    <dt className="shrink-0 w-10 text-slate-400">{label}</dt>
    <dd className="min-w-0 text-slate-300">
      {value.zh}
      {value.en !== value.zh && <span lang="en" className="text-slate-400"> / {value.en}</span>}
    </dd>
  </div>
);

export const ModelCard: React.FC<{ entry: NEntry }> = ({ entry }) => {
  const { model, maker, proto, operator, country, type, nameLang, photo, sourcePhoto } = entry;
  const label = typeLabel.get(type)!;
  const set = contents(model);
  const released = year(model);
  const sourceLabel =
    sourcePhoto && !photo ? '去来源页看图 / See photo at source'
    : isRetailer(model.source) ? '零售商页面 / Retailer'
    : '厂家页面 / Maker';

  return (
    <article className="n-card flex flex-col rounded-2xl bg-slate-900/60 craft-border craft-border-hover p-4 transition-colors">
      {photo && (
        <figure className="-mx-4 -mt-4 mb-4">
          <PhotoButton photo={photo} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="rounded-t-2xl" />
          <figcaption className="px-4 pt-3 text-xs leading-relaxed text-slate-300">
            {photo.caption.zh}
            <span lang="en" className="block text-slate-400">{photo.caption.en}</span>
            <PhotoCredit photo={photo} />
          </figcaption>
        </figure>
      )}
      <div className="flex items-start justify-between gap-3 text-xs">
        <div className="min-w-0">
          <span className="font-bold text-emerald-300">{maker.name.zh}</span>
          <span className="block font-mono text-slate-300 break-all select-text">{model.itemNo}</span>
        </div>
        <span className="shrink-0 text-right text-slate-300">
          <span className="font-mono font-bold">{model.scale ?? 'N'}</span>
          <span className="block text-slate-400">{label.zh}</span>
        </span>
      </div>

      <h3 className="mt-3 font-bold leading-snug text-white">
        {proto.zh}
        <span lang="en" className="block mt-0.5 text-xs font-normal text-slate-300">{proto.en}</span>
      </h3>
      <p lang={nameLang} className="mt-2 text-xs leading-relaxed text-slate-400 break-words">{model.name}</p>

      <dl className="mt-3 pt-3 border-t border-white/[0.06] space-y-1 text-xs">
        <Row label="运营" value={operator} />
        <Row label="国家" value={country} />
        {set && <Row label="内容" value={set} />}
        {released && <Row label="年份" value={released} />}
      </dl>

      <div className="mt-auto pt-3 flex flex-wrap items-center gap-x-4 text-xs">
        <a
          href={model.source}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${sourceLabel}：${maker.name.zh} ${model.itemNo}`}
          className="inline-flex items-center gap-1 py-1 text-sky-300 hover:text-sky-200 underline underline-offset-4"
        >
          {sourceLabel}
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
        {model.vehicle && (
          <a
            href={`/?vehicle=${encodeURIComponent(model.vehicle)}`}
            className="inline-flex items-center gap-1 py-1 text-amber-300 hover:text-amber-200 underline underline-offset-4"
          >
            原型档案 / Prototype
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
};
