// components/LiquidGlass.tsx
'use client';

import React, { useRef } from 'react';
import { m, HTMLMotionProps, useReducedMotion } from 'framer-motion';

// Kept as a no-op export so existing imports never break; heavy SVG displacement filters removed.
export const LiquidGlassDefs = () => null;

export type GlassVariant = 'bar' | 'pill' | 'sheet' | 'chip' | 'card' | 'none';
export type MotionElementType = keyof typeof m;

export interface GlassSurfaceProps extends HTMLMotionProps<any> {
  variant?: GlassVariant;
  interactive?: boolean;
  tier2Refract?: boolean;
  as?: MotionElementType;
}

export const GlassSurface = React.forwardRef<HTMLElement, GlassSurfaceProps>(
  (
    {
      variant = 'card',
      interactive = false,
      as = 'div',
      className = '',
      children,
      onPointerMove,
      style,
      ...props
    },
    ref
  ) => {
    const localRef = useRef<HTMLElement>(null);
    const prefersReducedMotion = useReducedMotion();

    const Component = (m[as] || m.div) as any;

    const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
      if (interactive && localRef.current) {
        const rect = localRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        localRef.current.style.setProperty('--mx', `${x}px`);
        localRef.current.style.setProperty('--my', `${y}px`);
      }
      if (onPointerMove) onPointerMove(e);
    };

    const variantClass = variant !== 'none' ? `lg-${variant}` : '';
    const interactClass = interactive ? 'lg-interactive' : '';

    return (
      <Component
        ref={(node: HTMLElement) => {
          (localRef as React.MutableRefObject<HTMLElement | null>).current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = node;
        }}
        className={`lg-surface ${variantClass} ${interactClass} ${className}`}
        onPointerMove={interactive ? handlePointerMove : onPointerMove}
        whileTap={
          interactive && !prefersReducedMotion
            ? { scale: 0.96, transition: { type: 'spring', stiffness: 420, damping: 30 } }
            : undefined
        }
        style={style}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

GlassSurface.displayName = 'GlassSurface';