// components/AnimatedNumber.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  format?: boolean;
  suffix?: string;
}

export const AnimatedNumber = React.memo(function AnimatedNumber({
  value,
  duration = 280,
  format = false,
  suffix = '',
}: AnimatedNumberProps) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);
  const isFirstMount = useRef(true);

  useEffect(() => {
    const start = prevRef.current;
    prevRef.current = value;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isFirstMount.current || prefersReduced || start === value) {
      isFirstMount.current = false;
      setDisplay(value);
      return;
    }

    const startTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (value - start) * eased);
      setDisplay(current);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, duration]);

  const formatted = format ? display.toLocaleString('en-IN') : String(display);

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
});