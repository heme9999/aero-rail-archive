import { useCallback, useEffect, useState } from 'react';
import { VEHICLES } from '../data/database';
import type { Vehicle } from '../types';

const PARAM = 'vehicle';

export const vehicleHref = (id: string) => `?${PARAM}=${encodeURIComponent(id)}`;

function fromLocation(): Vehicle | null {
  const id = new URLSearchParams(window.location.search).get(PARAM);
  return VEHICLES.find((v) => v.id === id) ?? null;
}

/** 当前打开的载具与地址栏同步：可以分享链接，手机返回键会先关闭详情 */
export function useSelectedVehicle() {
  const [vehicle, setVehicle] = useState<Vehicle | null>(fromLocation);

  useEffect(() => {
    const sync = () => setVehicle(fromLocation());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  useEffect(() => {
    const base = document.title;
    if (!vehicle) return;
    document.title = `${vehicle.modelName.zh} | 翼轨档案 AERO·RAIL ARCHIVE`;
    return () => {
      document.title = base;
    };
  }, [vehicle]);

  const open = useCallback((v: Vehicle) => {
    window.history.pushState({ openedInApp: true }, '', vehicleHref(v.id));
    setVehicle(v);
  }, []);

  const close = useCallback(() => {
    if (window.history.state?.openedInApp) {
      window.history.back();
    } else {
      window.history.replaceState(null, '', window.location.pathname);
      setVehicle(null);
    }
  }, []);

  return { vehicle, open, close };
}
