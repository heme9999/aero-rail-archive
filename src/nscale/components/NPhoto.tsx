import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { NPhoto as Photo } from '../types';

const THUMBS = [330, 500, 960];

function sources({ file, dir, width }: Photo) {
  const widths = THUMBS.filter((w) => w < width);
  const thumb = (w: number) => `https://thumb.wikimedia.org/wikipedia/commons/thumb/${dir}/${file}/${w}px-${file}`;
  return { src: thumb(widths[widths.length - 1]), srcSet: widths.map((w) => `${thumb(w)} ${w}w`).join(', ') };
}

export const NPhoto: React.FC<{ photo: Photo; sizes: string }> = ({ photo, sizes }) => {
  const [failed, setFailed] = useState(false);
  return (
    <figure className="rounded-2xl overflow-hidden bg-slate-900/60 craft-border">
      {failed ? (
        <div className="aspect-[3/2] flex flex-col items-center justify-center gap-1.5 text-slate-400 text-xs">
          <ImageOff className="w-5 h-5" aria-hidden="true" />
          图片暂时无法加载 / Image unavailable
        </div>
      ) : (
        <img
          {...sources(photo)}
          sizes={sizes}
          alt={`${photo.caption.zh} / ${photo.caption.en}`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="w-full aspect-[3/2] object-cover"
        />
      )}
      <figcaption className="p-3 text-xs leading-relaxed text-slate-300">
        {photo.caption.zh}
        <span lang="en" className="block text-slate-400">{photo.caption.en}</span>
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
        </span>
      </figcaption>
    </figure>
  );
};
