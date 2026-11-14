// components/desktop/CommandPalette.tsx
'use client';

import React from 'react';
import { Search } from 'lucide-react';
import { RecordItem, formatRef } from '../../lib/utils';
import { Overlay } from './DesktopShared';
import { DESKTOP_TABS } from './DesktopShell';

interface CommandPaletteProps {
  query: string;
  setQuery: (q: string) => void;
  data: RecordItem[];
  onClose: () => void;
  onNavigateTab: (tab: string) => void;
  onSelectRecord: (record: RecordItem) => void;
}

export default function CommandPalette({
  query,
  setQuery,
  data,
  onClose,
  onNavigateTab,
  onSelectRecord,
}: CommandPaletteProps) {
  const q = query.trim().toLowerCase();

  return (
    <Overlay variant="center" z={9800} label="Command Palette" onClose={onClose}>
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            paddingBottom: 12,
            borderBottom: '1px solid var(--dk-border)',
          }}
        >
          <Search size={20} style={{ color: 'var(--dk-ink-muted)' }} />
          <input
            autoFocus
            type="text"
            placeholder="Type a command, page name, or search applicant..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: '100%',
              border: 'none',
              background: 'transparent',
              outline: 'none',
              fontSize: 16,
              fontWeight: 600,
              color: 'var(--dk-ink)',
            }}
          />
          <span className="dk-badge" style={{ background: '#f3f4f6', color: 'var(--dk-ink-muted)' }}>
            ESC
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 320, overflowY: 'auto' }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--dk-ink-muted)',
              letterSpacing: '0.05em',
            }}
          >
            Navigation
          </div>
          {DESKTOP_TABS.filter((tab) => tab.toLowerCase().includes(q)).map((tab) => (
            <button
              key={tab}
              className="dk-btn dk-btn-ghost"
              style={{
                justifyContent: 'flex-start',
                padding: '10px 14px',
                borderRadius: 10,
                textAlign: 'left',
              }}
              onClick={() => {
                onNavigateTab(tab);
                onClose();
              }}
            >
              Go to {tab}
            </button>
          ))}

          {q.length > 1 && (
            <>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  color: 'var(--dk-ink-muted)',
                  letterSpacing: '0.05em',
                  marginTop: 8,
                }}
              >
                Matching Records
              </div>
              {data
                .filter(
                  (d) =>
                    d.name.toLowerCase().includes(q) ||
                    d.refId.toLowerCase().includes(q) ||
                    d.phone.includes(query.trim())
                )
                .slice(0, 5)
                .map((record) => (
                  <button
                    key={record.id}
                    className="dk-btn dk-btn-ghost"
                    style={{
                      justifyContent: 'space-between',
                      padding: '10px 14px',
                      borderRadius: 10,
                      textAlign: 'left',
                    }}
                    onClick={() => {
                      onSelectRecord(record);
                      onNavigateTab('Records');
                      onClose();
                    }}
                  >
                    <span style={{ fontWeight: 600 }}>
                      {record.name}{' '}
                      <span style={{ fontSize: 12, color: 'var(--dk-ink-muted)', fontWeight: 400 }}>
                        ({record.locality})
                      </span>
                    </span>
                    <span className="dk-mono" style={{ fontSize: 12 }}>
                      {formatRef(record.refId)}
                    </span>
                  </button>
                ))}
            </>
          )}
        </div>
      </div>
    </Overlay>
  );
}