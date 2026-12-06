import { useEffect, useState } from 'react';

export type ThemeMode = 'system' | 'light' | 'dark';
const KEY = 'crafty-control-theme';

const read = (): ThemeMode => {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'light' || v === 'dark' || v === 'system') {
      return v;
    }
  } catch (e) { /* storage blocked */ }
  return 'system';
};

const isDark = (mode: ThemeMode) =>
  mode === 'dark' || (mode === 'system' && !(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches));

const apply = (mode: ThemeMode) => {
  document.documentElement.setAttribute('data-theme', mode);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', isDark(mode) ? '#0c0c0e' : '#f6f5f3');
  }
};

// Apply before first paint (called from index.tsx).
export const initTheme = () => apply(read());

export const useTheme = (): [ThemeMode, (m: ThemeMode) => void] => {
  const [mode, setMode] = useState<ThemeMode>(read);

  useEffect(() => {
    apply(mode);
    try { localStorage.setItem(KEY, mode); } catch (e) { /* storage blocked */ }
    if (mode !== 'system' || !window.matchMedia) {
      return;
    }
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = () => apply('system');
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, [mode]);

  return [mode, setMode];
};

export const nextMode = (m: ThemeMode): ThemeMode => (m === 'system' ? 'light' : m === 'light' ? 'dark' : 'system');
