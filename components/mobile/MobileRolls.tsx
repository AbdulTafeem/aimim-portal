// components/mobile/MobileRolls.tsx
'use client';

import React, { useState, useEffect, useMemo, useRef, useDeferredValue } from 'react';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { Loader2, ShieldAlert, ChevronDown, SearchX } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  SearchField,
  SegmentedControl,
} from '../UIComponents';

export type VoterRow = [string, string, string, string, string, string, string, string];

export interface VoterRollPayload {
  parts: string[];
  partCounts: Record<string, number>;
  total: number;
  rows: VoterRow[];
}

export type RollDatasetKey = 'kismatpur' | 'draft2026';

export const ROLL_DATASETS: Record<
  RollDatasetKey,
  { label: string; title: string; subtitle: string; dataUrl: string }
> = {
  kismatpur: {
    label: 'Kismatpur',
    title: 'Kismatpur Votes',
    subtitle: 'Electoral Roll · Parts 97 to 122',
    dataUrl: '/data/kismatpur-votes.json',
  },
  draft2026: {
    label: 'Draft List 2026',
    title: 'Draft List 2026',
    subtitle: 'Draft Electoral Roll 2026 · Parts 97 to 122',
    dataUrl: '/data/draft-list-2026.json',
  },
};

const mobileRollCache: Record<string, VoterRollPayload> = {};

const ROW_HEIGHT = 104;

const MobileVoterCard = React.memo(
  ({ row }: { row: VoterRow }) => {
    const genderTone =
      row[7] === 'Male' ? 'accent' : row[7] === 'Female' ? 'pending' : 'neutral';

    return (
      <div
        style={{
          height: ROW_HEIGHT,
          paddingBottom: 8,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            height: '100%',
            backgroundColor: 'var(--bg-card)',
            borderRadius: 'var(--r-md)',
            padding: '12px 14px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 6,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
            }}
          >
            <div
              style={{
                fontSize: 15,
                fontWeight: 480,
                color: 'var(--ink-primary)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                minWidth: 0,
              }}
            >
              {row[3]}
            </div>
            <Badge tone={genderTone} dot={false}>
              {row[7] || '—'} · {row[6] || '—'}y
            </Badge>
          </div>

          <div
            style={{
              fontSize: 13,
              color: 'var(--ink-secondary)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {row[4] ? `Rel: ${row[4]}` : '—'}
            {row[5] ? ` · H.No ${row[5]}` : ''}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              fontSize: 12,
            }}
          >
            <span className="tabular-nums" style={{ color: 'var(--ink-tertiary)' }}>
              Part {row[0]} · S.No {row[1] || '—'}
            </span>
            <span
              className="tabular-nums"
              style={{ color: 'var(--accent-periwinkle)', fontWeight: 480 }}
            >
              {row[2]}
            </span>
          </div>
        </div>
      </div>
    );
  },
  (prev, next) => prev.row === next.row
);
MobileVoterCard.displayName = 'MobileVoterCard';

interface MobileRollsProps {
  selectedRoll: RollDatasetKey;
  onSelectRoll: (roll: RollDatasetKey) => void;
  onRollLoaded?: (roll: RollDatasetKey, total: number) => void;
}

function MobileRollsComponent({
  selectedRoll,
  onSelectRoll,
  onRollLoaded,
}: MobileRollsProps) {
  const dataset = ROLL_DATASETS[selectedRoll];
  const [payload, setPayload] = useState<VoterRollPayload | null>(
    () => mobileRollCache[dataset.dataUrl] || null
  );
  const [loading, setLoading] = useState(!mobileRollCache[dataset.dataUrl]);
  const [error, setError] = useState<string | null>(null);

  const [selectedPart, setSelectedPart] = useState<string>('All');
  const [genderFilter, setGenderFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);

  const listContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const url = dataset.dataUrl;

    if (mobileRollCache[url]) {
      setPayload(mobileRollCache[url]);
      setLoading(false);
      setError(null);
      onRollLoaded?.(selectedRoll, mobileRollCache[url].total);
      return;
    }

    setLoading(true);
    setError(null);

    const fallbackUrl = url.startsWith('/data/')
      ? url.replace('/data/', '/Data/')
      : url;

    fetch(url)
      .then((res) => {
        if (!res.ok && fallbackUrl !== url) {
          return fetch(fallbackUrl);
        }
        return res;
      })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json: VoterRollPayload) => {
        if (!active) return;
        mobileRollCache[url] = json;
        setPayload(json);
        setLoading(false);
        onRollLoaded?.(selectedRoll, json.total);
      })
      .catch(() => {
        if (!active) return;
        setError('Unable to load electoral roll data.');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dataset.dataUrl, selectedRoll, onRollLoaded]);

  useEffect(() => {
    setSelectedPart('All');
    setGenderFilter('All');
    setSearch('');
  }, [selectedRoll]);

  const filteredRows = useMemo(() => {
    if (!payload) return [];
    const q = deferredSearch.trim().toLowerCase();
    return payload.rows.filter((r) => {
      if (selectedPart !== 'All' && r[0] !== selectedPart) return false;
      if (genderFilter !== 'All' && r[7] !== genderFilter) return false;
      if (!q) return true;
      return (
        r[3].toLowerCase().includes(q) ||
        r[2].toLowerCase().includes(q) ||
        r[4].toLowerCase().includes(q) ||
        r[5].toLowerCase().includes(q) ||
        r[1] === q
      );
    });
  }, [payload, selectedPart, genderFilter, deferredSearch]);

  const rowVirtualizer = useWindowVirtualizer({
    count: filteredRows.length,
    estimateSize: () => ROW_HEIGHT,
    overscan: 10,
    scrollMargin: listContainerRef.current?.offsetTop ?? 0,
  });

  const virtualItems = rowVirtualizer.getVirtualItems();

  return (
    <div className="ios-m-stack">
      {/* Dataset Segmented Switch */}
      <SegmentedControl
        options={[
          { label: 'Kismatpur', value: 'kismatpur' },
          { label: 'Draft List 2026', value: 'draft2026' },
        ]}
        value={selectedRoll}
        onChange={(v) => onSelectRoll(v as RollDatasetKey)}
        ariaLabel="Select electoral roll"
      />

      {loading ? (
        <Card
          style={{
            minHeight: 240,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            textAlign: 'center',
          }}
        >
          <Loader2
            size={26}
            className="animate-spin"
            style={{ color: 'var(--accent-periwinkle)' }}
          />
          <h3>Loading {dataset.label}</h3>
          <p className="caption">Preparing electoral roll records</p>
        </Card>
      ) : error || !payload ? (
        <Card
          style={{
            minHeight: 240,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            textAlign: 'center',
          }}
        >
          <ShieldAlert size={28} style={{ color: 'var(--status-bad)' }} />
          <h3>Unable to load {dataset.label}</h3>
          <p className="caption">{error}</p>
        </Card>
      ) : (
        <>
          {/* Sticky Search & Part / Gender Filters */}
          <div className="ios-m-records-sticky">
            <SearchField
              value={search}
              onChange={setSearch}
              placeholder="Name, EPIC No, relation, or house no"
              ariaLabel="Search voters"
            />

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="ios-select-wrap" style={{ flex: 1, minWidth: 0 }}>
                <select
                  aria-label="Filter by part"
                  className="ios-select"
                  style={{ fontSize: 14, height: 40, minHeight: 40 }}
                  value={selectedPart}
                  onChange={(e) => setSelectedPart(e.target.value)}
                >
                  <option value="All">All Parts ({payload.total.toLocaleString('en-IN')})</option>
                  {payload.parts.map((p) => (
                    <option key={p} value={p}>
                      Part {p} ({payload.partCounts[p] || 0})
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className="ios-select-chevron" />
              </div>

              <div style={{ flexShrink: 0 }}>
                <SegmentedControl
                  options={['All', 'Male', 'Female']}
                  value={genderFilter}
                  onChange={setGenderFilter}
                  ariaLabel="Gender filter"
                />
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 4px',
              }}
            >
              <span className="fine-print tabular-nums">
                Showing {filteredRows.length.toLocaleString('en-IN')} of{' '}
                {payload.total.toLocaleString('en-IN')}
              </span>
              {(selectedPart !== 'All' || genderFilter !== 'All' || search) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPart('All');
                    setGenderFilter('All');
                    setSearch('');
                  }}
                  style={{
                    fontSize: 12,
                    fontWeight: 480,
                    color: 'var(--accent-periwinkle)',
                    minHeight: 32,
                    padding: '0 6px',
                  }}
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Virtualized Fixed-Height Voter Cards */}
          <div ref={listContainerRef}>
            {filteredRows.length === 0 ? (
              <Card
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  padding: '32px 16px',
                  gap: 8,
                }}
              >
                <SearchX size={28} style={{ color: 'var(--ink-tertiary)' }} />
                <h3>No matching voters</h3>
                <p className="caption">Try clearing your search or part filter.</p>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setSelectedPart('All');
                    setGenderFilter('All');
                    setSearch('');
                  }}
                >
                  Reset filters
                </Button>
              </Card>
            ) : (
              <div
                style={{
                  height: `${rowVirtualizer.getTotalSize()}px`,
                  width: '100%',
                  position: 'relative',
                }}
              >
                {virtualItems.map((virtualRow) => {
                  const row = filteredRows[virtualRow.index];
                  return (
                    <div
                      key={`${row[0]}-${row[1]}-${row[2]}-${virtualRow.index}`}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: `${virtualRow.size}px`,
                        transform: `translateY(${
                          virtualRow.start - rowVirtualizer.options.scrollMargin
                        }px)`,
                      }}
                    >
                      <MobileVoterCard row={row} />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

const MobileRolls = React.memo(MobileRollsComponent);
export default MobileRolls;