import { TemperatureUnit } from '../state/ICraftyControlState';

export const limits = (u: TemperatureUnit) =>
  u === TemperatureUnit.C ? { min: 40, max: 210 } : { min: 104, max: 410 };

export const unitLabel = (u: TemperatureUnit) => (u === TemperatureUnit.C ? '°C' : '°F');

export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
