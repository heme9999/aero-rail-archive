import React, { useEffect, useState } from 'react';
import { ArrowLeft, Plane, Train } from 'lucide-react';
import { Footer } from '../components/Footer';
import { CATALOGUE, NO_FILTERS, REGIONS, TYPES, makerById, type NFilters } from './catalogue';
import { Catalogue } from './components/Catalogue';
import { Guide } from './components/Guide';
import { Makers } from './components/Makers';

/** 筛选条件写进网址，方便分享；无效的值按“全部”处理 */
function readFilters(): NFilters {
  const p = new URLSearchParams(window.location.search);
  const pick = (key: string, ok: (v: string) => boolean) => {
    const v = p.get(key);
    return v && ok(v) ? v : 'all';
  };
  return {
    region: pick('region', (v) => REGIONS.some((r) => r.id === v)),
    maker: pick('maker', (v) => makerById.has(v)),
    type: pick('type', (v) => TYPES.some((t) => t.id === v)),
    photo: pick('photo', (v) => v === '1'),
    q: p.get('q') ?? '',
  };
}

function writeFilters(f: NFilters) {
  const p = new URLSearchParams(window.location.search);
  for (const key of ['region', 'maker', 'type', 'photo', 'q'] as const) {
    if (f[key] === NO_FILTERS[key]) p.delete(key);
    else p.set(key, f[key]);
  }
  const query = p.toString();
  window.history.replaceState(null, '', `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`);
}

const SECTIONS = [
  { id: 'catalogue', zh: '模型目录', en: 'Catalogue' },
  { id: 'guide', zh: '新手入门', en: 'Beginner’s guide' },
  { id: 'makers', zh: '主要厂家', en: 'Makers' },
];

const SectionTitle: React.FC<{ index: number; children?: React.ReactNode }> = ({ index, children }) => (
  <div className="mb-6 border-b border-slate-800 pb-3">
    <h2 className="text-xl font-bold text-white">
      {SECTIONS[index].zh} <span lang="en" className="font-normal text-slate-400">/ {SECTIONS[index].en}</span>
    </h2>
    {children}
  </div>
);

export const NScalePage: React.FC = () => {
  const [filters, setFilters] = useState(readFilters);

  // 输入停顿后再写网址，浏览器会限制过于频繁的 replaceState
  useEffect(() => {
    const timer = setTimeout(() => writeFilters(filters), 250);
    return () => clearTimeout(timer);
  }, [filters]);

  const showMaker = (maker: string) => {
    setFilters({ ...NO_FILTERS, maker });
    const target = document.getElementById('catalogue');
    target?.scrollIntoView();
    target?.focus({ preventScroll: true });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-400 selection:text-slate-950">
      <a
        href="#catalogue"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-emerald-400 focus:text-slate-950 focus:font-semibold"
      >
        跳到模型目录 / Skip to catalogue
      </a>

      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
          <a href="/" className="btn-press flex items-center gap-3 min-w-0" aria-label="翼轨档案首页 / AERO·RAIL ARCHIVE home">
            <span className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-sky-500 via-indigo-600 to-amber-500 flex items-center justify-center ring-1 ring-white/20">
              <span className="relative">
                <Plane className="w-4 h-4 text-white -rotate-45 absolute -top-1 -left-1" aria-hidden="true" />
                <Train className="w-4 h-4 text-amber-200 translate-x-1 translate-y-1" aria-hidden="true" />
              </span>
            </span>
            <span className="text-lg font-black tracking-tight font-mono whitespace-nowrap">
              AERO<span className="text-sky-400">·</span>RAIL
            </span>
          </a>
          <a
            href="/"
            className="btn-press inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            全部档案<span className="hidden sm:inline"> / Archive</span>
          </a>
        </div>
      </header>

      <main className="flex-1 w-full">
        <div className="border-b border-white/[0.08] bg-grid-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              N 比例火车模型
              <span lang="en" className="block mt-1.5 text-lg sm:text-2xl font-normal text-slate-400">N Scale Model Trains</span>
            </h1>
            <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-300">
              收录 {CATALOGUE.length} 款日本、中国、欧洲和北美车型的 N 比例模型。每一款都附来源页面，可以直接核对货号。
              <span lang="en" className="block mt-1 text-sm text-slate-400">
                {CATALOGUE.length} N scale models of Japanese, Chinese, European and North American trains, each linked to its source page.
              </span>
            </p>
            <nav aria-label="本页内容 / On this page" className="mt-5 flex flex-wrap gap-2">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="btn-press px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-slate-200 border border-white/[0.12] hover:border-white/[0.25]"
                >
                  {s.zh} / {s.en}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
          <section id="catalogue" tabIndex={-1} className="scroll-mt-20 outline-none">
            <SectionTitle index={0}>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300">
                照片只用授权允许转载的模型实拍图，所以多数条目暂时没有；有照片的排在最前。
                <span lang="en" className="block mt-1 text-xs text-slate-400">
                  Only freely licensed photos of the models themselves are shown, so most entries have none yet. Those with a photo come first.
                </span>
              </p>
              <details className="mt-2 text-xs text-slate-400 max-w-3xl">
                <summary className="cursor-pointer py-1 text-slate-300 hover:text-white">分类、货号与年份说明 / About regions, item numbers and years</summary>
                <div className="mt-1 space-y-1.5 leading-relaxed">
                  <p>
                    按原型车所在地区分类，例如 KATO 的美国机车归在北美。来源页面没有写明的比例、套装内容和年份一律留空，比例只写“N”。不列价格和库存。
                    <span lang="en"> Grouped by where the real train runs. Details the source does not state are left out. No prices or stock.</span>
                  </p>
                  <p>
                    中国厂家的条目大多来自欧洲零售商 J-Scale，编号是它的上架编号，长鸣产品多直接用车号，不一定等于厂家货号。
                    <span lang="en"> Chinese models are mostly listed under the retailer J-Scale’s own numbers.</span>
                  </p>
                  <p>
                    KATO 和 TOMIX 的年份是页面标注的发售或出货时间，可能是再生产批次；MICRO ACE 和 Minitrix 是新品公布年份。
                    <span lang="en"> Kato and Tomix years may refer to a re-run; Micro Ace and Minitrix years are announcement years.</span>
                  </p>
                  <p>
                    KATO 和 TOMIX 页面未单独标注时，按厂家通用规格填写：在来线 1:150，新干线 1:160。
                    <span lang="en"> Where a Kato or Tomix page gives no scale, the maker’s general rule is used: 1:150, or 1:160 for Shinkansen.</span>
                  </p>
                </div>
              </details>
            </SectionTitle>
            <Catalogue filters={filters} onChange={setFilters} />
          </section>

          <section id="guide" className="scroll-mt-20">
            <SectionTitle index={1} />
            <Guide />
          </section>

          <section id="makers" className="scroll-mt-20">
            <SectionTitle index={2}>
              <p className="mt-2 text-sm text-slate-300">
                按厂家所在地区排列，点数量可以只看这一家的模型。
                <span lang="en" className="text-xs text-slate-400"> By the maker’s home region. Select a count to see its models.</span>
              </p>
            </SectionTitle>
            <Makers onSelect={showMaker} />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};
