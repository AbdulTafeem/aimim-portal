// components/MeadowFooter.tsx
'use client';

import React from 'react';

interface MeadowFooterProps {
  onNavigate?: (tabName: string) => void;
  onOpenInfo?: (type: 'terms' | 'privacy' | 'support') => void;
}

export default function MeadowFooter({ onNavigate, onOpenInfo }: MeadowFooterProps) {
  const handleNav = (tab: string) => {
    if (onNavigate) {
      onNavigate(tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      role="contentinfo"
      style={{
        backgroundColor: 'var(--bg-page)',
        borderTop: '1px solid var(--divider)',
        padding: '18px 32px calc(18px + var(--safe-bottom))',
        marginTop: 'auto',
      }}
    >
      <div
        style={{
          maxWidth: 1440,
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <img
            src="/images.jpg"
            alt="AIMIM"
            width={22}
            height={22}
            style={{
              width: 22,
              height: 22,
              borderRadius: 'var(--r-pill)',
              border: '1px solid var(--gold)',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          <span className="fine-print" style={{ color: 'var(--ink-secondary)' }}>
            AIMIM Bandlaguda Jagir · DEV 121
          </span>
          <span className="fine-print">
            · Under Shaik Rafeeq Sahab · Maintained by Tafeem · &copy; {new Date().getFullYear()}
          </span>
        </div>

        <nav
          aria-label="Footer links"
          style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}
        >
          {[
            { label: 'Overview', tab: 'Overview' },
            { label: 'Records', tab: 'Records' },
            { label: 'Pending DMs', tab: 'Pending DMs' },
            { label: 'Analytics', tab: 'Analytics' },
          ].map((item) => (
            <button
              key={item.tab}
              type="button"
              onClick={() => handleNav(item.tab)}
              className="fine-print"
              style={{ color: 'var(--ink-tertiary)', transition: 'color 150ms ease' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--ink-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--ink-tertiary)';
              }}
            >
              {item.label}
            </button>
          ))}

          <span style={{ color: 'var(--divider)' }} aria-hidden="true">
            |
          </span>

          {(['support', 'privacy', 'terms'] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => onOpenInfo?.(type)}
              className="fine-print"
              style={{
                color: 'var(--ink-tertiary)',
                textTransform: 'capitalize',
                transition: 'color 150ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--accent-periwinkle)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--ink-tertiary)';
              }}
            >
              {type}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
}