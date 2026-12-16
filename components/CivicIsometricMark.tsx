// components/CivicIsometricMark.tsx
'use client';

import React, { useState } from 'react';

interface CivicIsometricMarkProps {
  plateColor?: string;
}

export default function CivicIsometricMark({
  plateColor = 'var(--bg-page)',
}: CivicIsometricMarkProps) {
  const [activeLayer, setActiveLayer] = useState<'roll' | 'wards' | 'verify' | null>(null);

  return (
    <div
      style={{
        ['--hairline-plate' as string]: plateColor,
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        userSelect: 'none',
      }}
      aria-label="Interactive Constituency Architecture Diagram"
    >
      <svg
        width="168"
        height="124"
        viewBox="0 0 168 124"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        {/* Base Plate matched to --hairline-plate */}
        <polygon
          points="84,114 152,82 84,50 16,82"
          fill="var(--hairline-plate)"
          stroke="var(--hairline)"
          strokeWidth="1.25"
        />

        {/* Layer 1: Electoral Roll Foundation (Parts 97–122) */}
        <g
          onMouseEnter={() => setActiveLayer('roll')}
          onMouseLeave={() => setActiveLayer(null)}
          onClick={() => setActiveLayer(activeLayer === 'roll' ? null : 'roll')}
          style={{
            cursor: 'pointer',
            transform: activeLayer === 'roll' ? 'translateY(-3px)' : 'translateY(0px)',
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <polygon
            points="84,96 140,70 84,44 28,70"
            fill="var(--bg-card)"
            stroke="var(--gold)"
            strokeWidth="1.25"
          />
          <line x1="56" y1="70" x2="84" y2="83" stroke="var(--divider)" strokeWidth="1" />
          <line x1="112" y1="70" x2="84" y2="83" stroke="var(--divider)" strokeWidth="1" />
        </g>

        {/* Layer 2: Ward Verification Tier */}
        <g
          onMouseEnter={() => setActiveLayer('wards')}
          onMouseLeave={() => setActiveLayer(null)}
          onClick={() => setActiveLayer(activeLayer === 'wards' ? null : 'wards')}
          style={{
            cursor: 'pointer',
            transform: activeLayer === 'wards' ? 'translateY(-4px)' : 'translateY(0px)',
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <polygon
            points="84,74 128,53 84,32 40,53"
            fill="var(--bg-elevated)"
            stroke="var(--accent)"
            strokeWidth="1.35"
          />
          <circle cx="84" cy="53" r="3.5" fill="var(--accent)" />
        </g>

        {/* Layer 3: Constitutional Crest Cap */}
        <g
          onMouseEnter={() => setActiveLayer('verify')}
          onMouseLeave={() => setActiveLayer(null)}
          onClick={() => setActiveLayer(activeLayer === 'verify' ? null : 'verify')}
          style={{
            cursor: 'pointer',
            transform: activeLayer === 'verify' ? 'translateY(-5px)' : 'translateY(0px)',
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <polygon
            points="84,48 112,35 84,22 56,35"
            fill="var(--accent)"
            stroke="var(--gold)"
            strokeWidth="1.25"
          />
          <polygon
            points="84,31 92,35 84,39 76,35"
            fill="var(--ink-on-accent)"
          />
        </g>

        {/* Hairline Vertical Axis Guides */}
        <line
          x1="84"
          y1="14"
          x2="84"
          y2="114"
          stroke="var(--gold-hairline)"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
      </svg>

      <span className="fine-print mono-id" style={{ fontSize: 11 }}>
        {activeLayer === 'verify'
          ? 'DEV 121 · Verified Dispatch'
          : activeLayer === 'wards'
          ? 'Parts 97–122 · Ward Tracking'
          : activeLayer === 'roll'
          ? 'Kismatpur & Draft Roll 2026'
          : 'Bandlaguda Jagir · DEV 121'}
      </span>
    </div>
  );
}
