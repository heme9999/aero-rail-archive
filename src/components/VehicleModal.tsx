import React, { useState } from 'react';
import type { Vehicle } from '../types';
import { OPERATORS } from '../data/database';
import { isModelPhoto } from '../lib/images';
import { useDialog } from '../lib/useDialog';
import { ArchiveImage, ImageCredit, PhotoNote } from './ArchiveImage';
import { StatusBadge } from './StatusBadge';
import { Lightbox } from './Lightbox';
import {
  X,
  Plane,
  Train,
  Box,
  Building,
  Camera,
  Maximize2,
  FlaskConical,
} from 'lucide-react';

interface VehicleModalProps {
  vehicle: Vehicle;
  onClose: () => void;
}

export const VehicleModal: React.FC<VehicleModalProps> = ({ vehicle, onClose }) => {
  const [activeLiveryId, setActiveLiveryId] = useState<string>(
    vehicle.liveries[0]?.id || ''
  );
  const [activeDetailPhotoIndex, setActiveDetailPhotoIndex] = useState<number | null>(null);
  const [isPrototypePhotoOpen, setIsPrototypePhotoOpen] = useState<boolean>(false);
  const dialogRef = useDialog(onClose);

  const activeLivery =
    vehicle.liveries.find((l) => l.id === activeLiveryId) || vehicle.liveries[0];

  const isAviation = vehicle.category === 'aviation';

  const activeDetailPhoto =
    activeDetailPhotoIndex !== null ? vehicle.detailPhotos[activeDetailPhotoIndex] : null;

  const stepPhoto = (step: number) => {
    const count = vehicle.detailPhotos.length;
    setActiveDetailPhotoIndex((prev) => (prev === null ? 0 : (prev + step + count) % count));
  };
  const handlePrevPhoto = () => stepPhoto(-1);
  const handleNextPhoto = () => stepPhoto(1);
  const handleClosePhoto = () => setActiveDetailPhotoIndex(null);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-backdrop-enter"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="vehicle-dialog-title"
        tabIndex={-1}
        className="outline-none relative w-full max-w-5xl bg-slate-900 craft-border rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-modal-enter"
      >
        
        {/* Header Bar */}
        <div className="sticky top-0 z-20 bg-slate-950/95 border-b border-white/[0.08] px-5 py-4 flex items-center justify-between backdrop-blur-sm">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`shrink-0 hidden sm:block p-2 rounded-xl ${
                isAviation ? 'bg-sky-950 text-sky-400 border border-sky-500/30' : 'bg-amber-950 text-amber-400 border border-amber-500/30'
              }`}
            >
              {isAviation ? <Plane className="w-5 h-5" /> : <Train className="w-5 h-5" />}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h2 id="vehicle-dialog-title" className="text-lg sm:text-xl font-bold text-white">
                  {vehicle.modelName.zh}
                </h2>
                <span className="font-mono text-xs px-2 py-0.5 rounded-md bg-slate-800 text-sky-400 border border-white/[0.08]">
                  {vehicle.code}
                </span>
                <StatusBadge vehicle={vehicle} />
              </div>
              <p className="text-xs text-slate-400 font-mono">
                {vehicle.modelName.en}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="btn-press shrink-0 ml-3 p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-white/[0.08] active:scale-95 cursor-pointer"
            aria-label="关闭弹窗"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-5 sm:p-7 space-y-7 bg-grid-pattern">
          
          {/* Top Hero Banner & Specs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Main Picture */}
            <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 relative group">
              <ArchiveImage
                url={activeLivery?.photoUrl || vehicle.heroImage}
                alt={`${vehicle.modelName.zh} · ${activeLivery?.name.zh ?? ''}`}
                sizes="(min-width: 1024px) 560px, 92vw"
                eager
                className="w-full h-64 sm:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 right-4 text-xs text-slate-300">
                <div className="font-mono text-sky-400 text-[11px]">当前展示涂装 / Displayed Livery:</div>
                <div className="font-semibold text-white text-sm">{activeLivery?.name.zh}</div>
                <div className="font-mono text-slate-400 text-xs">{activeLivery?.name.en}</div>
                <PhotoNote url={activeLivery?.photoUrl || vehicle.heroImage} className="mt-1" />
              </div>
            </div>
            <ImageCredit url={activeLivery?.photoUrl || vehicle.heroImage} className="mt-2" />
            </div>

            {/* Quick Specs & Overview */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-slate-950/80 rounded-2xl p-4 border border-slate-800 space-y-3 font-mono text-xs">
                <div className="text-xs text-sky-400 font-bold uppercase tracking-wider border-b border-slate-800 pb-2">
                  技术性能参数 / Technical Specifications
                </div>
                
                <div className="flex items-center justify-between gap-4 py-1 border-b border-slate-900">
                  <span className="text-slate-400 shrink-0 max-w-[45%]">制造厂商 Manufacturer:</span>
                  <span className="text-white font-semibold text-right">{vehicle.manufacturer.zh}</span>
                </div>

                <div className="flex items-center justify-between gap-4 py-1 border-b border-slate-900">
                  <span className="text-slate-400 shrink-0 max-w-[45%]">最高极速 Max Speed:</span>
                  <span className="text-sky-300 font-bold text-right">{vehicle.specs.maxSpeed}</span>
                </div>

                <div className="flex items-center justify-between gap-4 py-1 border-b border-slate-900">
                  <span className="text-slate-400 shrink-0 max-w-[45%]">定员/载客 Capacity:</span>
                  <span className="text-white text-right">{vehicle.specs.capacity}</span>
                </div>

                <div className="flex items-center justify-between gap-4 py-1 border-b border-slate-900">
                  <span className="text-slate-400 shrink-0 max-w-[45%]">{isAviation ? '最大航程 Range' : '牵引功率 Output'}:</span>
                  <span className="text-white text-right">{vehicle.specs.rangeOrPower}</span>
                </div>

                <div className="flex items-center justify-between gap-4 py-1">
                  <span className="text-slate-400 shrink-0 max-w-[45%]">车体/机身尺寸 Dimensions:</span>
                  <span className="text-slate-300 text-right">{vehicle.specs.length}</span>
                </div>
              </div>

              {/* Operators list */}
              <div className="bg-slate-950/80 rounded-2xl p-4 border border-slate-800">
                <div className="text-xs text-amber-400 font-bold uppercase tracking-wider mb-2 font-mono">
                  运营单位与航司 / Fleet Operators
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {vehicle.operatorIds.map((opId) => {
                    const op = OPERATORS[opId];
                    return (
                      <div
                        key={opId}
                        className="px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-xs text-slate-200"
                      >
                        <span className="font-semibold">{op?.name.zh}</span>
                        <span className="text-slate-400 font-mono ml-1">({op?.code})</span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>

          {/* Overview text (bilingual in same context) */}
          <div className="bg-slate-950/70 rounded-2xl p-5 border border-slate-800">
            <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">
              载具历史档案 / Vehicle Overview & Legacy
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed mb-2">
              {vehicle.overview.zh}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-mono">
              {vehicle.overview.en}
            </p>
          </div>

          {/* If Retired: Museum / Preservation location */}
          {vehicle.museumLocation && (
            <div className="bg-rose-950/30 border border-rose-900/50 rounded-2xl p-4.5 flex items-start space-x-3">
              <Building className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-rose-300 font-mono">
                  🏛️ 经典退役保存地 / Museum Location & Static Preservation
                </div>
                <p className="text-sm text-slate-200 mt-1">
                  {vehicle.museumLocation.zh}
                </p>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  {vehicle.museumLocation.en}
                </p>
              </div>
            </div>
          )}

          {/* SECTION: Prototype Aircraft / Train Testbed Archive (原型机/试验样车专属技术档案) */}
          {vehicle.prototype && (
            <div className="bg-slate-950/95 rounded-2xl p-5 border border-sky-500/40 shadow-xl relative overflow-hidden">
              {/* Blueprint tech grid background pattern */}
              <div className="absolute inset-0 bg-[radial-gradient(#0284c7_1px,transparent_1px)] [background-size:16px_16px] opacity-15 pointer-events-none" />

              <div className="relative z-10 space-y-4">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sky-900/50 pb-3">
                  <div className="flex items-center space-x-2.5">
                    <span className="p-2 rounded-xl bg-sky-950 text-sky-400 border border-sky-800 shrink-0">
                      <FlaskConical className="w-5 h-5" />
                    </span>
                    <div>
                      <div className="flex items-center space-x-2 flex-wrap">
                        <h3 className="text-base sm:text-lg font-bold text-white">
                          {isAviation ? '首飞原型机技术档案' : '先行试验样车技术档案'} / Prototype & Testbed Archive
                        </h3>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-sky-900/80 text-sky-200 border border-sky-700">
                          PROTOTYPE #01
                        </span>
                      </div>
                      <p className="text-xs text-sky-400/80 font-mono mt-0.5">
                        型号先导验证机 / 工程技术极限验证与首航档案
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold px-3 py-1 rounded bg-sky-950/90 text-sky-300 border border-sky-700">
                      试验代号: {vehicle.prototype.codeNumber}
                    </span>
                  </div>
                </div>

                {/* Main Content Grid: Photo + Specs & Significance */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  {/* Prototype Image with zoom trigger */}
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <button
                      type="button"
                      onClick={() => setIsPrototypePhotoOpen(true)}
                      aria-label={`放大查看：${vehicle.prototype.name.zh}`}
                      className="group relative block w-full text-left rounded-xl overflow-hidden border border-sky-800/60 bg-slate-900 shadow-md cursor-pointer"
                    >
                      <div className="h-48 sm:h-56 overflow-hidden">
                        <ArchiveImage
                          url={vehicle.prototype.photoUrl}
                          alt={vehicle.prototype.photoCaption.zh}
                          sizes="(min-width: 1024px) 400px, 92vw"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-slate-950/80 text-[10px] font-mono font-semibold text-sky-300 border border-sky-800 backdrop-blur-sm">
                        参考实拍 / Reference
                      </div>
                      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
                        <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-950/90 text-sky-300 border border-sky-800 backdrop-blur-sm ">
                          {vehicle.prototype.photoCaption.zh}
                        </span>
                        <div className="p-1 rounded-lg bg-sky-500 text-slate-950 opacity-90 group-hover:scale-110 transition-transform">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </button>
                    <p className="mt-2 text-[11px] text-slate-400">
                      {vehicle.prototype.photoCaption.en}
                    </p>
                    <ImageCredit url={vehicle.prototype.photoUrl} className="mt-1" />
                  </div>

                  {/* Right: Technical milestones & specifications */}
                  <div className="lg:col-span-7 space-y-3">
                    <div className="bg-slate-900/90 rounded-xl p-3.5 border border-sky-900/40 space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div>
                          <span className="text-slate-400 block font-mono text-[11px]">
                            {isAviation ? '首飞时间 / 节点:' : '下线 / 首次试车:'}
                          </span>
                          <span className="font-semibold text-white">
                            {vehicle.prototype.firstDate.zh}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block font-mono text-[11px]">
                            {isAviation ? '试飞基地 / 机场:' : '试验线路 / 基地:'}
                          </span>
                          <span className="font-semibold text-sky-300">
                            {vehicle.prototype.testLocation.zh}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block font-mono text-[11px]">
                            原型机涂装 / 涂装特征:
                          </span>
                          <span className="text-slate-300">
                            {vehicle.prototype.liveryName.zh}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block font-mono text-[11px]">
                            当前保存状态:
                          </span>
                          <span className="text-emerald-400 font-medium">
                            {vehicle.prototype.currentStatus.zh}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Engineering Milestones Box */}
                    <div className="bg-sky-950/40 rounded-xl p-3.5 border border-sky-800/40">
                      <div className="flex items-center space-x-1.5 text-xs font-bold text-sky-300 mb-1.5">
                        <span>🔬</span>
                        <span>关键工程验证使命与历史意义 / Engineering Milestones</span>
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed mb-1">
                        {vehicle.prototype.significance.zh}
                      </p>
                      <p className="text-[11px] text-slate-400 font-mono leading-normal">
                        {vehicle.prototype.significance.en}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* NEW SECTION: Close-Up Photo Gallery (图片画廊) */}
          {vehicle.detailPhotos && vehicle.detailPhotos.length > 0 && (
            <div className="bg-slate-950/90 rounded-2xl p-5 border border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Camera className="w-4 h-4 text-sky-400" />
                  <h3 className="text-base font-bold text-white">
                    图片画廊 / Photo Gallery
                  </h3>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  收录 {vehicle.detailPhotos.length} 张图片
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {vehicle.detailPhotos.map((photo, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setActiveDetailPhotoIndex(idx)}
                    className="group relative text-left bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-sky-500/70 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div className="relative h-44 overflow-hidden bg-slate-950">
                      <ArchiveImage
                        url={photo.url}
                        alt={photo.title.zh}
                        sizes="(min-width: 1024px) 310px, (min-width: 640px) 45vw, 92vw"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-slate-950/80 text-[10px] font-mono font-semibold text-sky-300 border border-sky-850 backdrop-blur-sm">
                        {photo.tag.zh} / {photo.tag.en}
                      </div>
                      <div className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/80 text-slate-300 group-hover:text-white group-hover:bg-sky-500 group-hover:text-slate-950 transition-colors">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    <div className="p-3">
                      <div className="text-xs font-bold text-white group-hover:text-sky-300 transition-colors line-clamp-1">
                        {photo.title.zh}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono line-clamp-1 mb-1">
                        {photo.title.en}
                      </div>
                      <p className="text-[11px] text-slate-400 leading-tight line-clamp-2">
                        {photo.caption.zh}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Livery Selector & Details */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-base font-bold text-white">
                  涂装演变与彩绘专栏 / Liveries & Paint Schemes
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  收录 {vehicle.liveries.length} 款代表性历史与特别涂装
                </p>
              </div>
            </div>

            {/* Livery Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {vehicle.liveries.map((liv) => {
                const isSelected = liv.id === activeLiveryId;
                return (
                  <button
                    key={liv.id}
                    aria-pressed={isSelected}
                    onClick={() => setActiveLiveryId(liv.id)}
                    className={`btn-press px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors border select-none active:scale-95 cursor-pointer ${
                      isSelected
                        ? 'bg-sky-500 text-slate-950 border-sky-400 font-bold shadow-md shadow-sky-500/20'
                        : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border-white/[0.08] hover:border-white/[0.2]'
                    }`}
                  >
                    <span>{liv.name.zh}</span>
                    <span className="text-[11px] block opacity-80 font-mono font-normal tabular-nums">
                      {liv.yearsActive}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Livery Detail Card */}
            {activeLivery && (
              <div className="mt-4 bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-850 pb-3">
                  <div>
                    <h4 className="text-base font-bold text-white">
                      {activeLivery.name.zh}
                    </h4>
                    <p className="text-xs text-slate-400 font-mono">
                      {activeLivery.name.en}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-850 text-slate-300 border border-slate-700">
                      运营年限: {activeLivery.yearsActive}
                    </span>
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-sky-950 text-sky-400 border border-sky-800">
                      类型: {activeLivery.type.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <p className="mb-1">{activeLivery.description.zh}</p>
                  <p className="text-xs text-slate-400 font-mono">{activeLivery.description.en}</p>
                </div>

                {/* Nested SCALE MODELS section for this livery */}
                <div className="pt-3 border-t border-slate-800/80">
                  <div className="flex items-center space-x-2 mb-3">
                    <Box className="w-4 h-4 text-purple-400" />
                    <span className="text-sm font-bold text-white">
                      收录同款微缩模型 / Archived Scale Models ({activeLivery.scaleModels.length} 款)
                    </span>
                  </div>

                  {activeLivery.scaleModels.length === 0 ? (
                    <div className="text-xs text-slate-400 font-mono py-2">
                      暂无主流厂商对应开模记录 / No scale models archived yet.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {activeLivery.scaleModels.map((m) => (
                        <div
                          key={m.id}
                          className="bg-slate-900/90 rounded-xl overflow-hidden border border-purple-900/40 hover:border-purple-600/70 transition-colors flex flex-col justify-between"
                        >
                          <div>
                            {/* Model photo preview with collector badge */}
                            <div className="relative h-36 bg-slate-950 overflow-hidden border-b border-purple-900/40">
                              <ArchiveImage
                                url={m.imageUrl || activeLivery.photoUrl}
                                alt={
                                  isModelPhoto(m.imageUrl)
                                    ? `${vehicle.modelName.zh} 展出模型照片，不是 ${m.brand} ${m.itemCode} 商品`
                                    : `${vehicle.modelName.zh} 真实载具参考图`
                                }
                                sizes="(min-width: 640px) 440px, 92vw"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                              <div className="absolute top-2 left-2 right-2 flex items-center justify-between">
                                <div className="flex items-center space-x-1.5">
                                  <span className="text-[11px] font-bold text-purple-200 font-mono bg-purple-950/90 border border-purple-600 px-2 py-0.5 rounded backdrop-blur-sm">
                                    {m.brand}
                                  </span>
                                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-900/90 text-white border border-slate-700 backdrop-blur-sm">
                                    {m.scale}
                                  </span>
                                </div>
                                {(m.imageUrl || activeLivery.photoUrl) && (
                                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950/90 text-indigo-300 border border-indigo-700/80 backdrop-blur-sm">
                                    {isModelPhoto(m.imageUrl) ? '展出模型（非本商品）' : '真机/真车参考图'}
                                  </span>
                                )}
                              </div>
                              <PhotoNote url={m.imageUrl || activeLivery.photoUrl} className="absolute bottom-2 left-2 right-2" />
                            </div>

                            <div className="p-3">
                              {/* SKU / Code */}
                              <div className="flex items-center space-x-2 mb-2">
                                <span className="text-[11px] text-slate-400 font-mono">货号 SKU:</span>
                                <span className="text-xs font-mono font-bold text-white bg-slate-800 px-1.5 py-0.5 rounded">
                                  {m.itemCode}
                                </span>
                                <span className="text-[11px] text-slate-400 font-mono">发售: {m.releaseYear}</span>
                              </div>

                              {/* Material & Specs */}
                              <div className="text-xs text-slate-300 mb-1">
                                材质: <span className="text-slate-200 font-medium">{m.material.zh} / {m.material.en}</span>
                              </div>

                              {m.notes && (
                                <p className="text-[11px] text-slate-400 leading-tight">
                                  特点: {m.notes.zh}
                                  <span className="block text-[10px] text-slate-400 font-mono mt-0.5">{m.notes.en}</span>
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Status Badge */}
                          <div className="p-3 pt-0 border-t border-slate-800/80 flex items-center justify-between text-[11px] mt-2">
                            <span className="text-slate-400 font-mono">收藏状态:</span>
                            {m.status === 'limited' && (
                              <span className="text-amber-400 font-mono font-semibold">★ 限量典藏 Limited Edition</span>
                            )}
                            {m.status === 'discontinued' && (
                              <span className="text-rose-400 font-mono font-semibold">✕ 停产绝版 Discontinued</span>
                            )}
                            {m.status === 'available' && (
                              <span className="text-emerald-400 font-mono font-semibold">✓ 现货在售 Available</span>
                            )}
                          </div>

                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>

        </div>

      </div>

      {activeDetailPhoto && activeDetailPhotoIndex !== null && (
        <Lightbox
          url={activeDetailPhoto.url}
          alt={activeDetailPhoto.title.zh}
          label={`图片大图：${activeDetailPhoto.title.zh}`}
          heading={
            <>
              <span className="hidden md:inline-block text-xs font-semibold text-slate-300 max-w-[260px] truncate">
                {vehicle.modelName.zh}
              </span>
              <span className="text-xs font-mono font-bold text-sky-400 bg-sky-950/80 px-2.5 py-1 rounded-full border border-sky-500/30 tabular-nums whitespace-nowrap">
                图片 {activeDetailPhotoIndex + 1} / {vehicle.detailPhotos.length}
              </span>
            </>
          }
          onClose={handleClosePhoto}
          onPrev={vehicle.detailPhotos.length > 1 ? handlePrevPhoto : undefined}
          onNext={vehicle.detailPhotos.length > 1 ? handleNextPhoto : undefined}
        >
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center flex-wrap gap-x-2 gap-y-1">
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-sky-950 text-sky-400 border border-sky-800">
                  {activeDetailPhoto.tag.zh} / {activeDetailPhoto.tag.en}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white">{activeDetailPhoto.title.zh}</h3>
                <span className="text-xs text-slate-400 font-mono hidden lg:inline">
                  ({activeDetailPhoto.title.en})
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">{activeDetailPhoto.caption.zh}</p>
              <p className="text-[11px] text-slate-400 font-mono leading-tight max-w-3xl">
                {activeDetailPhoto.caption.en}
              </p>
              <ImageCredit url={activeDetailPhoto.url} />
            </div>

            {vehicle.detailPhotos.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto p-1 shrink-0">
                {vehicle.detailPhotos.map((p, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setActiveDetailPhotoIndex(idx)}
                    aria-label={`查看第 ${idx + 1} 张：${p.title.zh}`}
                    aria-current={idx === activeDetailPhotoIndex}
                    className={`relative w-12 h-10 sm:w-14 sm:h-11 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                      idx === activeDetailPhotoIndex
                        ? 'border-sky-400 ring-2 ring-sky-500/40'
                        : 'border-slate-700 opacity-60 hover:opacity-100 hover:border-slate-500'
                    }`}
                  >
                    <ArchiveImage url={p.url} alt="" sizes="56px" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </Lightbox>
      )}

      {isPrototypePhotoOpen && vehicle.prototype && (
        <Lightbox
          url={vehicle.prototype.photoUrl}
          alt={vehicle.prototype.photoCaption.zh}
          label={`原型档案大图：${vehicle.prototype.name.zh}`}
          heading={
            <span className="hidden sm:inline text-xs font-mono font-bold text-sky-400 bg-sky-950/80 px-2.5 py-1 rounded-full border border-sky-500/30">
              🔬 原型档案参考图 / Prototype Reference
            </span>
          }
          onClose={() => setIsPrototypePhotoOpen(false)}
        >
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center flex-wrap gap-x-2 gap-y-1">
                <h3 className="text-sm sm:text-base font-bold text-white">
                  {vehicle.prototype.name.zh} ({vehicle.prototype.codeNumber})
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-sky-950 text-sky-300 border border-sky-800">
                  {vehicle.prototype.photoCaption.zh}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 max-w-3xl line-clamp-4 md:line-clamp-none">
                {vehicle.prototype.significance.zh}
              </p>
              <ImageCredit url={vehicle.prototype.photoUrl} className="mt-1" />
            </div>
            <div className="md:text-right md:max-w-xs shrink-0 text-[11px] font-mono text-slate-400 space-y-0.5">
              <p className="text-emerald-400">状态: {vehicle.prototype.currentStatus.zh}</p>
              <p>节点: {vehicle.prototype.firstDate.zh}</p>
            </div>
          </div>
        </Lightbox>
      )}

    </div>
  );
};
