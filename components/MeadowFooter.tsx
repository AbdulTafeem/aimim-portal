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
        borderTop: '1px solid var(--hairline)',
        padding: '32px 24px calc(32px + var(--safe-bottom))',
        marginTop: 'auto',
      }}
    >
      <div
        style={{
          maxWidth: 1360,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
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
                gap: 8,
                marginBottom: 8,
              }}
            >
              <img
                src="/images.jpg"
                alt="AIMIM"
                width={24}
                height={24}
                style={{
                  borderRadius: 'var(--r-sm)',
                  border: '1px solid var(--hairline)',
                  objectFit: 'cover',
                }}
              />
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: 'var(--ink-primary)',
                }}
              >
                AIMIM Bandlaguda Jagir
              </span>
            </div>
            <p className="fine-print" style={{ lineHeight: 1.5 }}>
              Voter ID Team Portal · DEV 121. Under Shaik Rafeeq Sahab. Led by Mohtashim Sahab.
            </p>
          </div>

          {/* Navigation & Legal Links */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32 }}>
            <nav aria-label="Footer Navigation">
              <div
                className="fine-print"
                style={{ fontWeight: 600, color: 'var(--ink-primary)', marginBottom: 8 }}
              >
                Directory
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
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
                      padding: '2px 0',
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </nav>

            <nav aria-label="Support and Legal">
              <div
                className="fine-print"
                style={{ fontWeight: 600, color: 'var(--ink-primary)', marginBottom: 8 }}
              >
                Support &amp; Legal
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button
                  type="button"
                  onClick={() => onOpenInfo?.('support')}
                  className="fine-print"
                  style={{ textAlign: 'left', color: 'var(--ink-secondary)', padding: '2px 0' }}
                >
                  Support
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInfo?.('privacy')}
                  className="fine-print"
                  style={{ textAlign: 'left', color: 'var(--ink-secondary)', padding: '2px 0' }}
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInfo?.('terms')}
                  className="fine-print"
                  style={{ textAlign: 'left', color: 'var(--ink-secondary)', padding: '2px 0' }}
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