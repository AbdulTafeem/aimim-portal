// components/Rings.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

export const Ring = React.memo(
  ({ value, size = 120, stroke = 11 }: { value: number; size?: number; stroke?: number }) => {
    const prefersReducedMotion = useReducedMotion();
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const [shown, setShown] = useState(prefersReducedMotion ? value : 0);

    useEffect(() => {
      if (prefersReducedMotion) {
        setShown(value);
        return;
      }
      const raf = requestAnimationFrame(() => setShown(value));
      return () => cancelAnimationFrame(raf);
    }, [value, prefersReducedMotion]);

    return (
      <div className="ring" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle className="ring-track" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} />
          <circle
            className="ring-fill"
            cx={size / 2}
            cy={size / 2}
            r={r}
            strokeWidth={stroke}
            strokeDasharray={c}
            strokeDashoffset={c * (1 - Math.max(0, Math.min(100, shown)) / 100)}
          />
        </svg>
        <span className="ring-label num" style={{ fontSize: size * 0.24 }}>
          {value}%
        </span>
      </div>
    );
  }
);
Ring.displayName = 'Ring';

export const DkRing = React.memo(
  ({ value, size = 140, stroke = 12 }: { value: number; size?: number; stroke?: number }) => {
    const prefersReducedMotion = useReducedMotion();
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const [shown, setShown] = useState(prefersReducedMotion ? value : 0);

    useEffect(() => {
      if (prefersReducedMotion) {
        setShown(value);
        return;
      }
      const raf = requestAnimationFrame(() => setShown(value));
      return () => cancelAnimationFrame(raf);
    }, [value, prefersReducedMotion]);

    return (
      <div className="dk-ring" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle className="dk-ring-track" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} />
          <circle
            className="dk-ring-fill"
            cx={size / 2}
            cy={size / 2}
            r={r}
            strokeWidth={stroke}
            strokeDasharray={c}
            strokeDashoffset={c * (1 - Math.max(0, Math.min(100, shown)) / 100)}
          />
        </svg>
        <span className="dk-ring-label">{value}%</span>
      </div>
    );
  }
);
DkRing.displayName = 'DkRing';