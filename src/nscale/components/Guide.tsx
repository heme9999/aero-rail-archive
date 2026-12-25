import React from 'react';
import { N_PHOTOS } from '../data/photos';
import type { Bilingual, NPhoto as Photo, NSource } from '../types';
import { NPhoto } from './NPhoto';
import { SourceLinks } from './SourceLinks';

const WIKI_N: NSource = { label: 'Wikipedia: N scale', url: 'https://en.wikipedia.org/wiki/N_scale' };
const TOMIX: NSource = { label: 'TOMIX 入门 / Beginner guide', url: 'https://www.tomytec.co.jp/tomix/nyumon/beginner.html' };

interface Topic {
  title: Bilingual;
  body: Bilingual[];
  sources: NSource[];
  photo?: Photo;
}

const SCALES: { where: Bilingual; scale: string; note: Bilingual }[] = [
  {
    where: { zh: '日本', en: 'Japan' }, scale: '1:150',
    note: { zh: '新干线用 1:160', en: 'Shinkansen use 1:160' },
  },
  {
    where: { zh: '欧洲大陆、北美', en: 'Continental Europe, North America' }, scale: '1:160',
    note: { zh: '标准轨距按比例缩小正好约 9 毫米', en: 'Standard gauge scales to about 9 mm' },
  },
  {
    where: { zh: '英国', en: 'Britain' }, scale: '1:148',
    note: { zh: '车体略大，仍跑 9 毫米轨道', en: 'Slightly larger bodies on the same 9 mm track' },
  },
  {
    where: { zh: '中国厂家', en: 'Chinese makers' }, scale: 'N',
    note: {
      zh: '百万城前进型标明 1:160；多数商品页只写 N，没有写具体比例',
      en: 'Bachmann’s QJ is listed as 1:160; most listings only say N',
    },
  },
];

const TOPICS: Topic[] = [
  {
    title: { zh: '车钩：先看能不能互相挂', en: 'Couplers' },
    body: [
      {
        zh: '最常见的是 Arnold 开发的 Rapido 车钩，外形是一个方钩。Arnold 允许其他厂家使用，所以不同牌子的车能连在一起。',
        en: 'The most common type is the box-shaped Rapido coupler from Arnold, which let other makers use the design so that different brands couple together.',
      },
      {
        zh: '北美模型多用外形更像真车的磁力关节式车钩，部分中国模型也用类似设计。它和 Rapido 是两种结构，买车前先看商品说明里写的车钩类型。',
        en: 'North American models mostly use magnetic knuckle couplers that look closer to the real thing, and some Chinese models use a similar design. It is a different system from Rapido, so check the coupler type before buying.',
      },
    ],
    sources: [
      WIKI_N,
      { label: 'Micro-Trains', url: 'https://www.micro-trains.com/index.php?route=information/information&information_id=4' },
    ],
    photo: N_PHOTOS.coupler,
  },
  {
    title: { zh: '轨道：入门选带道床的', en: 'Track' },
    body: [
      {
        zh: '带塑料道床的拼接轨道最省事，在桌面或地板上就能搭，例如 KATO Unitrack 和 TOMIX Fine Track。建议先选定一个系统再慢慢扩充。',
        en: 'Sectional track with moulded roadbed is the easiest start and works on a table or floor: Kato Unitrack and Tomix Fine Track are two examples. Pick one system and grow it.',
      },
      {
        zh: '轨高用 Code 表示，单位是千分之一英寸：Code 55 就是 0.055 英寸。轮缘较大的老模型在 Code 55 上可能跑不顺。',
        en: 'Rail height is given as a code in thousandths of an inch, so Code 55 is 0.055 in. Older models with deep flanges may not run well on it.',
      },
    ],
    sources: [
      { label: 'KATO Unitrack', url: 'https://unitrack.katomodels.com/' },
      { label: 'TOMIX Fine Track', url: 'https://www.tomytec.co.jp/tomix/nyumon/tomixrail.html' },
      WIKI_N,
    ],
    photo: N_PHOTOS.track,
  },
  {
    title: { zh: '控制方式：DC 与 DCC', en: 'DC and DCC' },
    body: [
      {
        zh: 'DC（直流）是传统方式：轨道电压决定快慢，正负极决定方向，最高 12 伏。同一段轨道上的车会一起动。入门套装大多是这种。',
        en: 'With DC, track voltage (up to 12 V) sets the speed and polarity sets the direction, so every train on the same section moves together.',
      },
      {
        zh: 'DCC（数码控制）把指令编进轨道电流，每台车只听自己的地址，因此同一段轨道上可以分别控制几台车，还能控制灯光和音效。标准由美国 NMRA 制定。机车要装解码器，有些车预留了插座（例如 NEXT18），可以以后再装。',
        en: 'DCC sends digital commands through the rails and each locomotive answers only to its own address, so several can run independently on one track, with lights and sound. The NMRA maintains the standard. Locomotives need a decoder; some come with a socket such as NEXT18.',
      },
    ],
    sources: [
      { label: 'Wikipedia: DCC', url: 'https://en.wikipedia.org/wiki/Digital_Command_Control' },
      { label: 'Wikipedia：Nゲージ（日文）', url: 'https://ja.wikipedia.org/wiki/Nゲージ' },
    ],
    photo: N_PHOTOS.dcc,
  },
];

const STEPS: Bilingual[] = [
  {
    zh: '先决定喜欢哪个地区的车。同一地区的模型比例和车钩更容易统一。',
    en: 'Choose a region first. Models from one region are more likely to share a scale and coupler.',
  },
  {
    zh: '备齐四样东西：轨道、带动力的列车、控制器，以及连接控制器与轨道的馈电线。入门套装通常把它们配好；购买前核对盒内清单。',
    en: 'You need track, a powered train, a controller and a feeder cable. Starter sets usually bundle these; check the box contents.',
  },
  {
    zh: '先搭一个圆圈或椭圆，用上轨器把车放正再通电，从低速开始。',
    en: 'Build a simple loop, use a rerailer to seat the wheels, then start slowly.',
  },
  {
    zh: '看清最小转弯半径。不少日本车能过半径 280 毫米的弯道，长鸣机车的说明也是 280 毫米；长车厢和新干线最好留更大的弯。',
    en: 'Check the minimum radius. Many Japanese models, and Changming locomotives, are rated for 280 mm; long cars and Shinkansen look and run better on wider curves.',
  },
];

export const Guide: React.FC = () => (
  <div className="space-y-6">
    <div className="grid lg:grid-cols-[1fr_20rem] gap-6 items-start">
      <div className="space-y-4">
        <div className="text-sm sm:text-base leading-relaxed text-slate-300 space-y-2">
          <p>
            N 比例是<strong className="text-white">轨距 9 毫米</strong>的铁道模型，名字取自“九”（nine）的首字母。现代 N
            比例列车由德国 Arnold 公司在 1962 年推出，日本第一款量产品是 KATO 在 1965 年发售的。它体积小，桌面上就能跑起来，在日本是最普及的铁道模型规格。
          </p>
          <p lang="en" className="text-sm text-slate-400">
            N scale trains run on 9 mm gauge track; the N stands for nine. Arnold of Nuremberg launched the modern form in 1962 and Kato released
            Japan’s first mass-produced models in 1965. It fits on a table and is the most popular size in Japan.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl craft-border bg-slate-900/60">
          <table className="w-full text-sm text-left">
            <caption className="text-left px-4 pt-4 pb-2 font-bold text-white">
              轨距相同，比例不同 <span lang="en" className="font-normal text-slate-400">/ Same gauge, different scales</span>
            </caption>
            <thead className="text-xs text-slate-400">
              <tr>
                <th scope="col" className="px-4 py-2 font-medium">地区 / Region</th>
                <th scope="col" className="px-4 py-2 font-medium">比例 / Scale</th>
                <th scope="col" className="px-4 py-2 font-medium">说明 / Note</th>
              </tr>
            </thead>
            <tbody>
              {SCALES.map((s) => (
                <tr key={s.where.en} className="border-t border-white/[0.06] align-top">
                  <th scope="row" className="px-4 py-2.5 font-medium text-slate-200">
                    {s.where.zh}
                    <span lang="en" className="block text-xs font-normal text-slate-400">{s.where.en}</span>
                  </th>
                  <td className="px-4 py-2.5 font-mono font-bold text-emerald-300 whitespace-nowrap">{s.scale}</td>
                  <td className="px-4 py-2.5 text-slate-300">
                    {s.note.zh}
                    <span lang="en" className="block text-xs text-slate-400">{s.note.en}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <SourceLinks
          sources={[
            TOMIX,
            WIKI_N,
            { label: 'KATO', url: 'https://www.kato-start.com/history' },
            { label: 'NMRA', url: 'https://www.nmra.org/beginner/scales' },
            { label: 'Bachmann Europe（1:148）', url: 'https://www.bachmann.co.uk/category/model-railway/graham-farish' },
            { label: 'Wikipedia：Nゲージ（日文）', url: 'https://ja.wikipedia.org/wiki/Nゲージ' },
          ]}
        />
      </div>
      <NPhoto photo={N_PHOTOS.size} sizes="(min-width: 1024px) 320px, 100vw" />
    </div>

    <div className="grid md:grid-cols-3 gap-5">
      {TOPICS.map((t) => (
        <article key={t.title.en} className="flex flex-col gap-3">
          {t.photo && <NPhoto photo={t.photo} sizes="(min-width: 768px) 400px, 100vw" />}
          <h3 className="font-bold text-white">
            {t.title.zh}
            <span lang="en" className="block text-xs font-normal text-slate-400">{t.title.en}</span>
          </h3>
          {t.body.map((b) => (
            <div key={b.en} className="text-sm leading-relaxed">
              <p className="text-slate-300">{b.zh}</p>
              <p lang="en" className="mt-1 text-xs text-slate-400">{b.en}</p>
            </div>
          ))}
          <SourceLinks sources={t.sources} />
        </article>
      ))}
    </div>

    <div className="rounded-2xl craft-border bg-slate-900/60 p-5">
      <h3 className="font-bold text-white">
        怎么开始 <span lang="en" className="font-normal text-slate-400">/ How to start</span>
      </h3>
      <ol className="mt-3 grid sm:grid-cols-2 gap-x-8 gap-y-4">
        {STEPS.map((s, i) => (
          <li key={s.en} className="flex gap-3">
            <span aria-hidden="true" className="shrink-0 w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold font-mono flex items-center justify-center">
              {i + 1}
            </span>
            <span className="text-sm leading-relaxed text-slate-300">
              {s.zh}
              <span lang="en" className="block mt-1 text-xs text-slate-400">{s.en}</span>
            </span>
          </li>
        ))}
      </ol>
      <SourceLinks
        className="mt-4"
        sources={[
          TOMIX,
          { label: 'Wikipedia：Nゲージ（日文）', url: 'https://ja.wikipedia.org/wiki/Nゲージ' },
          { label: 'J-Scale：长鸣东风 4D', url: 'https://www.j-scale.com/product-page/changming-df4d-7013-diesel-locomotive-china-railway' },
        ]}
      />
    </div>
  </div>
);
