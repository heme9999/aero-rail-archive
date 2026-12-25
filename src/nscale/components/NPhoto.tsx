import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ImageOff, Maximize2, X } from 'lucide-react';
import type { NPhoto as Photo } from '../types';

const THUMBS = [330, 500, 960];
const LARGE = [960, 1280, 1920];

function sources({ file, dir, width }: Photo, sizes: number[]) {
  const list = sizes
    .filter((w) => w < width)
    .map((w) => ({ w, url: `https://thumb.wikimedia.org/wikipedia/commons/thumb/${dir}/${file}/${w}px-${file}` }));
  // 原图比最小的一档还小，直接用原图
  if (!list.length) return { src: `https://upload.wikimedia.org/wikipedia/commons/${dir}/${file}` };
  return { src: list[list.length - 1].url, srcSet: list.map(({ w, url }) => `${url} ${w}w`).join(', ') };
}

const altText = ({ caption }: Photo) => `${caption.zh} / ${caption.en}`;

const Unavailable: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`aspect-[3/2] flex flex-col items-center justify-center gap-1.5 text-slate-400 text-xs ${className}`}>
    <ImageOff className="w-5 h-5" aria-hidden="true" />
    图片暂时无法加载 / Image unavailable
  </div>
);

export const PhotoCredit: React.FC<{ photo: Photo }> = ({ photo }) => (
  <span className="block mt-1 text-[11px] text-slate-400 break-words">
    图片 / Photo:{' '}
    <a
      href={`https://commons.wikimedia.org/wiki/File:${photo.file}`}
      target="_blank"
      rel="noopener noreferrer"
      className="underline hover:text-sky-300"
    >
      {photo.author}
    </a>{' '}
    ·{' '}
    {photo.licenseUrl ? (
      <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-sky-300">
        {photo.license}
      </a>
    ) : (
      photo.license
    )}
    {' '}· Wikimedia Commons
  </span>
);

const PhotoDialog: React.FC<{ photo: Photo; onClose: () => void }> = ({ photo, onClose }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    ref.current!.showModal();
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = overflow;
    };
  }, []);

  // 一律走原生 close()：焦点会回到打开它的按钮，随后触发 onClose 卸载
  const close = () => ref.current?.close();

  return createPortal(
    <dialog
      ref={ref}
      aria-label="查看大图 / Larger photo"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="m-auto p-0 w-[min(96vw,1400px)] max-w-none max-h-[96dvh] overflow-y-auto rounded-2xl bg-slate-950 text-slate-300 craft-border backdrop:bg-black/80"
    >
      <button
        type="button"
        onClick={close}
        aria-label="关闭大图 / Close"
        className="absolute right-3 top-3 z-10 w-11 h-11 rounded-full flex items-center justify-center bg-slate-950/80 text-white hover:bg-slate-800 border border-white/[0.2] cursor-pointer"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>
      {failed ? (
        <Unavailable />
      ) : (
        <img
          {...sources(photo, LARGE)}
          sizes="(min-width: 1460px) 1400px, 96vw"
          alt={altText(photo)}
          onError={() => setFailed(true)}
          style={{ maxWidth: photo.width }}
          className="block w-full mx-auto min-h-24 max-h-[76dvh] object-contain bg-black"
        />
      )}
      <div className="p-4 text-sm leading-relaxed">
        {photo.caption.zh}
        <span lang="en" className="block text-slate-400">{photo.caption.en}</span>
        <PhotoCredit photo={photo} />
      </div>
    </dialog>,
    document.body,
  );
};

/** 图片本身就是按钮，点开看大图 */
export const PhotoButton: React.FC<{ photo: Photo; sizes: string; className?: string }> = ({ photo, sizes, className = '' }) => {
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  if (failed) return <Unavailable className={className} />;
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={`group relative block w-full overflow-hidden bg-black cursor-zoom-in ${className}`}
      >
        <img
          {...sources(photo, THUMBS)}
          sizes={sizes}
          alt={altText(photo)}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={`w-full aspect-[3/2] ${photo.wide ? 'object-contain' : 'object-cover'}`}
        />
        <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] bg-slate-950/80 text-slate-100 group-hover:bg-slate-800">
          <Maximize2 className="w-3 h-3" aria-hidden="true" />
          放大 / Enlarge
        </span>
      </button>
      {open && <PhotoDialog photo={photo} onClose={() => setOpen(false)} />}
    </>
  );
};

export const NPhoto: React.FC<{ photo: Photo; sizes: string }> = ({ photo, sizes }) => (
  <figure className="rounded-2xl overflow-hidden bg-slate-900/60 craft-border">
    <PhotoButton photo={photo} sizes={sizes} />
    <figcaption className="p-3 text-xs leading-relaxed text-slate-300">
      {photo.caption.zh}
      <span lang="en" className="block text-slate-400">{photo.caption.en}</span>
      <PhotoCredit photo={photo} />
    </figcaption>
  </figure>
);
