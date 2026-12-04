// components/desktop/CommandPalette.tsx
'use client';

import React from 'react';
import { m } from 'framer-motion';
import { Search, ArrowRight } from 'lucide-react';
import { RecordItem, formatRef } from '../../lib/utils';
import { backdropVariants, modalVariants } from '../../lib/motion';
import { Badge } from '../UIComponents';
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

  const matchingTabs = DESKTOP_TABS.filter((tab) => tab.toLowerCase().includes(q));
  const matchingRecords =
    q.length > 1
      ? data
          .filter(
            (d) =>
              d.name.toLowerCase().includes(q) ||
              d.refId.toLowerCase().includes(q) ||
              d.phone.includes(query.trim())
          )
          .slice(0, 6)
      : [];

  return (
    <div
      className="overlay overlay-center"
      style={{ zIndex: 9800, alignItems: 'flex-start', paddingTop: '12vh' }}
      role="dialog"
      aria-modal="true"
      aria-label="Spotlight Search"
    >
      <m.div
        className="overlay-back"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onPointerDown={onClose}
      />

      <m.div
        className="dk-spotlight-panel"
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            paddingBottom: 12,
            borderBottom: '1px solid var(--divider)',
          }}
        >
          <Search size={18} style={{ color: 'var(--ink-tertiary)', flexShrink: 0 }} />
          <input
            autoFocus
            type="text"
            placeholder="Search pages, applicant name, ref ID, or phone..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: '100%',
              border: 'none',
              background: 'transparent',
              outline: 'none',
              fontSize: 16,
              fontWeight: 400,
              color: 'var(--ink-primary)',
            }}
          />
          <Badge tone="neutral" dot={false}>
            ESC
          </Badge>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            maxHeight: 340,
            overflowY: 'auto',
            marginTop: 12,
          }}
        >
          {matchingTabs.length > 0 && (
            <div className="eyebrow" style={{ padding: '4px 8px' }}>
              Navigation
            </div>
          )}

          {matchingTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                onNavigateTab(tab);
                onClose();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 12px',
                borderRadius: 'var(--r-pill)',
                fontSize: 14,
                fontWeight: 460,
                color: 'var(--ink-primary)',
                textAlign: 'left',
                minHeight: 40,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-elevated)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <span>{tab}</span>
              <ArrowRight size={14} style={{ color: 'var(--ink-tertiary)' }} />
            </button>
          ))}

          {matchingRecords.length > 0 && (
            <>
              <div className="eyebrow" style={{ padding: '8px 8px 4px' }}>
                Applicants
              </div>
              {matchingRecords.map((record) => (
                <button
                  key={record.id}
                  type="button"
                  onClick={() => {
                    onSelectRecord(record);
                    onNavigateTab('Records');
                    onClose();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '10px 12px',
                    borderRadius: 'var(--r-pill)',
                    fontSize: 14,
                    color: 'var(--ink-primary)',
                    textAlign: 'left',
                    minHeight: 40,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--bg-elevated)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <span style={{ fontWeight: 460 }}>
                    {record.name}{' '}
                    <span style={{ fontWeight: 400, color: 'var(--ink-secondary)' }}>
                      · {record.locality}
                    </span>
                  </span>
                  <span className="tabular-nums" style={{ fontSize: 12, color: 'var(--ink-tertiary)' }}>
                    {formatRef(record.refId)}
                  </span>
                </button>
              ))}
            </>
          )}

          {matchingTabs.length === 0 && matchingRecords.length === 0 && (
            <div
              style={{
                padding: '24px 12px',
                textAlign: 'center',
                fontSize: 14,
                color: 'var(--ink-secondary)',
              }}
            >
              No matching pages or applicants.
            </div>
          )}
        </div>
      </m.div>
    </div>
  );
}