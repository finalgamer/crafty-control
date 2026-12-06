import { useEffect, useRef, useState } from 'react';

// Shows the value the user picked right away, writes it to the device after a
// short pause (so fast taps send one write), and falls back to the device's
// value once it confirms (or after a few seconds).
export function usePending(actual: number, write: (v: number) => void): [number, (v: number) => void] {
  const [pending, setPending] = useState<number | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (pending !== null && Math.abs(actual - pending) < 0.05) {
      setPending(null);
    }
  }, [actual, pending]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const set = (v: number) => {
    setPending(v);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      write(v);
      timer.current = window.setTimeout(() => setPending(null), 4000);
    }, 350);
  };

  return [pending === null ? actual : pending, set];
}
