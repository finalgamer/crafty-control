import React from 'react';

type P = { size?: number };
const base = (size: number, children: React.ReactNode) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const Flame = ({ size = 20 }: P) => base(size, <path d="M12 3c3 4 6 6.5 6 10.5A6 6 0 0 1 6 13.5C6 10 8 8.5 9 6c1 2 2 3 3 3.5C12 7 12 5 12 3z" />);
export const Minus = ({ size = 22 }: P) => base(size, <path d="M5 12h14" />);
export const Plus = ({ size = 22 }: P) => base(size, <path d="M12 5v14M5 12h14" />);
export const Thermo = ({ size = 18 }: P) => base(size, <path d="M14 14.8V4a2 2 0 1 0-4 0v10.8a4 4 0 1 0 4 0z" />);
export const Sliders = ({ size = 18 }: P) => base(size, <>
  <path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" />
</>);
export const Info = ({ size = 18 }: P) => base(size, <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>);
export const Bluetooth = ({ size = 20 }: P) => base(size, <path d="M7 7l10 10-5 5V2l5 5L7 17" />);
export const Sun = ({ size = 18 }: P) => base(size, <>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
</>);
export const Moon = ({ size = 18 }: P) => base(size, <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />);
export const Auto = ({ size = 18 }: P) => base(size, <><circle cx="12" cy="12" r="9" /><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" /></>);
export const Plug = ({ size = 14 }: P) => base(size, <path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v5" />);

export const Battery = ({ percent }: { percent: number }) => {
  const w = Math.max(0, Math.min(1, percent / 100)) * 17;
  return (
    <svg width="24" height="14" viewBox="0 0 26 14" aria-hidden="true">
      <rect x="1" y="1" width="21" height="12" rx="3.5" fill="none" stroke="var(--faint)" strokeWidth={1.5} />
      <rect x="3" y="3" width={w} height="8" rx="2" fill={percent <= 15 ? 'var(--danger)' : 'var(--text)'} />
      <rect x="23.5" y="4.5" width="1.8" height="5" rx="0.9" fill="var(--faint)" />
    </svg>
  );
};
