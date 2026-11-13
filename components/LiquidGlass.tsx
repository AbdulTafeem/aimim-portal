'use client';

import React, { useRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

// Tier 2: Real refraction for Chromium via SVG filter
export const LiquidGlassDefs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
    <defs>
      <filter id="lg-refract" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="1" result="noise" />
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0 0" in="noise" result="coloredNoise" />
        <feDisplacementMap in="SourceGraphic" in2="coloredNoise" scale="28" xChannelSelector="R" yChannelSelector="G" result="displaced" />
        <feGaussianBlur in="displaced" stdDeviation="4" result="blurred" />
        <feComponentTransfer in="blurred"><feFuncA type="linear" slope="1.5" /></feComponentTransfer>
        <feBlend mode="screen" in="SourceGraphic" in2="blurred" />
      </filter>
    </defs>
  </svg>
);

export type GlassVariant = 'bar' | 'pill' | 'sheet' | 'chip' | 'card' | 'none';
export type MotionElementType = keyof typeof motion;

export interface GlassSurfaceProps extends HTMLMotionProps<any> {
  variant?: GlassVariant;
  interactive?: boolean;
  tier2Refract?: boolean;
  as?: MotionElementType;
}

export const GlassSurface = React.forwardRef<HTMLElement, GlassSurfaceProps>(
  ({ 
    variant = 'card', 
    interactive = false, 
    tier2Refract = false, 
    as = 'div', 
    className = '', 
    children, 
    onPointerMove, 
    style, 
    ...props 
  }, ref) => {
    const localRef = useRef<HTMLElement>(null);
    
    // Dynamically resolve the motion component (e.g., motion.header, motion.nav) 
    // so Framer Motion props (layoutId, animate, drag) correctly apply to semantic HTML tags.
    const Component = (motion[as] || motion.div) as any;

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
    const refractClass = tier2Refract ? 'lg-refract' : '';

    return (
      <Component
        ref={(node: HTMLElement) => {
          // Cleanly merge local ref for specular highlight tracking and forwarded refs
          (localRef as React.MutableRefObject<HTMLElement | null>).current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = node;
        }}
        className={`lg-surface ${variantClass} ${interactClass} ${refractClass} ${className}`}
        onPointerMove={handlePointerMove}
        whileTap={interactive ? { scale: 0.96, transition: { type: 'spring', stiffness: 400, damping: 30 } } : undefined}
        style={style}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

GlassSurface.displayName = 'GlassSurface';