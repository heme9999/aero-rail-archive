import React from 'react';
import { FlaskConical, History } from 'lucide-react';
import type { Vehicle } from '../types';

const BASE =
  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-md whitespace-nowrap border';

export const StatusBadge: React.FC<{ vehicle: Vehicle }> = ({ vehicle }) => {
  if (vehicle.status === 'retired') {
    return (
      <span title={vehicle.statusLabel?.en} className={`${BASE} bg-rose-950/80 text-rose-300 border-rose-500/30`}>
        <History className="w-3 h-3 text-rose-400" aria-hidden="true" />
        {vehicle.statusLabel?.zh ?? `已退役 (${vehicle.retiredYear})`}
      </span>
    );
  }
  if (vehicle.status === 'prototype') {
    return (
      <span className={`${BASE} bg-sky-950/80 text-sky-300 border-sky-500/30`}>
        <FlaskConical className="w-3 h-3 text-sky-400" aria-hidden="true" />
        试验样车 / Prototype
      </span>
    );
  }
  return (
    <span className={`${BASE} bg-emerald-950/80 text-emerald-300 border-emerald-500/30`}>
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
      现役运营 / In Service
    </span>
  );
};
