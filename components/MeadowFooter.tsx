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
        padding: '32px 32px calc(32px + var(--safe-bottom))',
        marginTop: 'auto',
      }}
    >
      <div
        style={{
          maxWidth: 1440,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 24,
          }}
        >
          {/* Brand Summary */}
          <div style={{ maxWidth: 380 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 10,
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 'var(--r-pill)',
                  padding: 2,
                  backgroundColor: 'var(--accent-soft)',
                  overflow: 'hidden',
                  flexShrink: 0,
                }}
              >
                <img
                  src="/images.jpg"
                  alt="AIMIM"
                  width={24}
                  height={24}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 'var(--r-pill)',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 480,
                  color: 'var(--ink-primary)',
                }}
              >
                AIMIM Bandlaguda Jagir
              </span>
            </div>
            <p className="fine-print" style={{ lineHeight: 1.55 }}>
              Voter ID Team Portal · DEV 121. Under Shaik Rafeeq Sahab. Led by Mohtashim Sahab.
            </p>
          </div>

          {/* Navigation & Legal Links */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40 }}>
            <nav aria-label="Footer Navigation">
              <div className="eyebrow" style={{ marginBottom: 10 }}>
                Directory
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {[
                  { label: 'Overview', tab: 'Overview' },
                  { label: 'Records', tab: 'Records' },
                  { label: 'Pending DMs', tab: 'Pending DMs' },
                  { label: 'Analytics', tab: 'Analytics' },
                  { label: 'Kismatpur Votes', tab: 'KISMATPUR VOTES' },
                  { label: 'Draft List 2026', tab: 'DRAFT LIST 2026' },
                ].map((item) => (
                  <button
                    key={item.tab}
                    type="button"
                    onClick={() => handleNav(item.tab)}
                    className="fine-print"
                    style={{
                      textAlign: 'left',
                      color: 'var(--ink-secondary)',
                      padding: '4px 0',
                      transition: 'color 150ms ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'var(--ink-primary)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--ink-secondary)';
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </nav>

            <nav aria-label="Support and Legal">
              <div className="eyebrow" style={{ marginBottom: 10 }}>
                Support &amp; Legal
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <button
                  type="button"
                  onClick={() => onOpenInfo?.('support')}
                  className="fine-print"
                  style={{
                    textAlign: 'left',
                    color: 'var(--ink-secondary)',
                    padding: '4px 0',
                    transition: 'color 150ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--ink-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--ink-secondary)';
                  }}
                >
                  Support
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInfo?.('privacy')}
                  className="fine-print"
                  style={{
                    textAlign: 'left',
                    color: 'var(--ink-secondary)',
                    padding: '4px 0',
                    transition: 'color 150ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--ink-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--ink-secondary)';
                  }}
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInfo?.('terms')}
                  className="fine-print"
                  style={{
                    textAlign: 'left',
                    color: 'var(--ink-secondary)',
                    padding: '4px 0',
                    transition: 'color 150ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--ink-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--ink-secondary)';
                  }}
                >
                  Terms of Use
                </button>
              </div>
            </nav>
          </div>
        </div>

        <div
          className="fine-print"
          style={{
            paddingTop: 16,
            borderTop: '1px solid var(--divider)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          <span>&copy; {new Date().getFullYear()} AIMIM Bandlaguda Jagir. All rights reserved.</span>
          <span>Maintained by Tafeem</span>
        </div>
      </div>
    </footer>
  );
}