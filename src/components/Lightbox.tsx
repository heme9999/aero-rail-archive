import React, { useEffect } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useDialog } from '../lib/useDialog';
import { ArchiveImage } from './ArchiveImage';

interface LightboxProps {
  url: string;
  alt: string;
  label: string;
  heading: React.ReactNode;
  children: React.ReactNode;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

const ARROW =
  'absolute z-20 p-2.5 sm:p-3 rounded-full bg-slate-900/80 hover:bg-sky-500 hover:text-slate-950 text-white border border-slate-700 transition-colors backdrop-blur-md shadow-xl';

export const Lightbox: React.FC<LightboxProps> = ({
  url,
  alt,
  label,
  heading,
  children,
  onClose,
  onPrev,
  onNext,
}) => {
  const dialogRef = useDialog(onClose);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onPrev?.();
      else if (e.key === 'ArrowRight') onNext?.();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onPrev, onNext]);

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      className="outline-none fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex flex-col justify-between animate-backdrop-enter"
    >
      <div className="w-full bg-slate-900/90 border-b border-white/[0.08] px-4 sm:px-6 py-3 flex items-center justify-between gap-2 z-10 backdrop-blur-md shrink-0 shadow-lg">
        <button
          type="button"
          onClick={onClose}
          className="btn-press flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-slate-800 hover:bg-sky-500 hover:text-slate-950 text-slate-200 transition-colors text-xs sm:text-sm font-semibold group shadow-sm border border-white/[0.08] hover:border-sky-400"
        >
          <ArrowLeft className="w-4 h-4 text-sky-400 group-hover:text-slate-950" aria-hidden="true" />
          <span>
            返回车型详情<span className="hidden sm:inline"> / Back to Details</span>
          </span>
          <kbd className="hidden sm:inline-block ml-1.5 px-1.5 py-0.5 text-[10px] font-mono bg-slate-900 text-slate-300 rounded border border-white/[0.1]">
            ESC
          </kbd>
        </button>
        <div className="flex items-center gap-2 min-w-0">{heading}</div>
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭大图"
          className="btn-press p-2.5 rounded-xl bg-slate-800 hover:bg-rose-500 hover:text-white text-slate-300 transition-colors border border-white/[0.08]"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center p-3 sm:p-6 overflow-hidden min-h-0"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {onPrev && (
          <button type="button" onClick={onPrev} aria-label="上一张 / Previous photo" className={`${ARROW} left-3 sm:left-6`}>
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          </button>
        )}
        <ArchiveImage
          url={url}
          alt={alt}
          sizes="(min-width: 1024px) 1000px, 100vw"
          eager
          className="max-h-full max-w-full rounded-2xl object-contain border border-slate-800 shadow-2xl"
        />
        {onNext && (
          <button type="button" onClick={onNext} aria-label="下一张 / Next photo" className={`${ARROW} right-3 sm:right-6`}>
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="w-full max-h-[45vh] overflow-y-auto bg-slate-900/95 border-t border-slate-800 px-4 sm:px-6 py-3.5 z-10 shrink-0 shadow-2xl">
        {children}
      </div>
    </div>
  );
};
