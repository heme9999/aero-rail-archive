import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { imageCredit, imageSources, photoNote } from '../lib/images';

interface ArchiveImageProps {
  url: string;
  alt: string;
  /** 图片在页面上的显示宽度，浏览器据此挑选合适尺寸 */
  sizes: string;
  className?: string;
  eager?: boolean;
}

export const ArchiveImage: React.FC<ArchiveImageProps> = ({ url, alt, sizes, className, eager }) => {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  if (!url) {
    return (
      <div
        role="img"
        aria-label={`${alt}：暂无照片 / No photo yet`}
        className={`${className ?? ''} flex flex-col items-center justify-center gap-1.5 bg-slate-900 text-slate-400 text-xs`}
      >
        <ImageOff className="w-6 h-6" aria-hidden="true" />
        <span aria-hidden="true">暂无照片 / No photo yet</span>
      </div>
    );
  }

  if (failedUrl === url) {
    return (
      <div className={`${className ?? ''} min-h-10 flex flex-col items-center justify-center gap-1.5 bg-slate-900 text-slate-400 text-xs`}>
        <ImageOff className="w-5 h-5" aria-hidden="true" />
        {alt && <span className="px-2 text-center">图片暂时无法加载 / Image unavailable</span>}
      </div>
    );
  }

  const note = photoNote(url);

  return (
    <img
      key={url}
      {...imageSources(url)}
      sizes={sizes}
      alt={alt && note ? `${alt}（${note.zh}）` : alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailedUrl(url)}
    />
  );
};

/** 照片与条目不符时，直接在照片上注明 */
export const PhotoNote: React.FC<{ url: string; className?: string }> = ({ url, className = '' }) => {
  const note = photoNote(url);
  if (!note) return null;
  return (
    <span
      title={note.en}
      className={`inline-block text-[11px] leading-snug px-2 py-0.5 rounded-md bg-amber-950/90 text-amber-200 border border-amber-500/40 ${className}`}
    >
      {note.zh}
    </span>
  );
};

export const ImageCredit: React.FC<{ url: string; className?: string }> = ({ url, className = '' }) => {
  const credit = imageCredit(url);
  if (!credit) return null;
  return (
    <p className={`text-[11px] leading-snug text-slate-400 break-words ${className}`}>
      图片 / Photo:{' '}
      <a href={credit.pageUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-sky-300">
        {credit.title}
      </a>
      {credit.author && <> · {credit.author}</>} ·{' '}
      {credit.licenseUrl ? (
        <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-sky-300">
          {credit.license}
        </a>
      ) : (
        credit.license
      )}
    </p>
  );
};
