import React from 'react';
import type { NSource } from '../types';

export const SourceLinks: React.FC<{ sources: NSource[]; className?: string }> = ({ sources, className = '' }) => (
  <p className={`text-[11px] leading-relaxed text-slate-400 ${className}`}>
    来源 / Sources:{' '}
    {sources.map((s, i) => (
      <React.Fragment key={s.url}>
        {i > 0 && ' · '}
        <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-sky-300">
          {s.label}
        </a>
      </React.Fragment>
    ))}
  </p>
);
