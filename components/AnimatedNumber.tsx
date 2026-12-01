// components/AnimatedNumber.tsx
'use client';

import React, { useEffect, useRef } from 'react';
import { useMotionValue, animate, useReducedMotion } from 'framer-motion';

interface AnimatedNumberProps {
  value: number;
  format?: boolean;
}

export const AnimatedNumber = React.memo(({ value, format = false }: AnimatedNumberProps) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const prevValue = useRef<number>(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const target = Number.isFinite(value) ? value : 0;
    const formatNum = (n: number) => {
      const rounded = Math.round(n);
      return format ? rounded.toLocaleString('en-IN') : String(rounded);
    };

    if (prefersReducedMotion || prevValue.current === target) {
      motionVal.set(target);
      prevValue.current = target;
      if (spanRef.current) spanRef.current.textContent = formatNum(target);
      return;
    }

    const controls = animate(motionVal, target, {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (spanRef.current) {
          spanRef.current.textContent = formatNum(latest);
        }
      },
      onComplete: () => {
        prevValue.current = target;
        if (spanRef.current) {
          spanRef.current.textContent = formatNum(target);
        }
      },
    });

    return () => controls.stop();
  }, [value, format, motionVal, prefersReducedMotion]);

  return (
    <span ref={spanRef} className="tabular-nums">
      {format ? value.toLocaleString('en-IN') : value}
    </span>
  );
});

AnimatedNumber.displayName = 'AnimatedNumber';