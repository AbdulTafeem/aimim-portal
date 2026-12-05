// components/VoterRollSection.tsx
'use client';

import React, { useState, useEffect, useMemo, useRef, useDeferredValue, useCallback } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Download, Loader2, ShieldAlert, ChevronDown } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  SearchField,
  SegmentedControl,
} from './UIComponents';

type VoterRow = [string, string, string, string, string, string, string, string];

interface VoterRollPayload {
  parts: string[];
  partCounts: Record<string, number>;
  total: number;
  rows: VoterRow[];
}

interface VoterRollSectionProps {
  title: string;
  subtitle: string;
  dataUrl: string;
}

const memoryCache: Record<string, VoterRollPayload> = {};
const ROW_HEIGHT = 56;

const VoterTableRow = React.memo(
  ({ row }: { row: VoterRow }) => (
    <tr style={{ height: ROW_HEIGHT, cursor: 'default' }}>
      <td style={{ height: ROW_HEIGHT, width: 96 }}>
        <Badge tone="neutral" dot={false} className="tabular-nums">
          Part {row[0]}
        </Badge>
      </td>
      <td className="tabular-nums" style={{ height: ROW_HEIGHT, width: 84, color: 'var(--ink-tertiary)' }}>
        {row[1] || '—'}
      </td>
      <td
        className="tabular-nums"
        style={{ height: ROW_HEIGHT, width: 150, fontWeight: 480, color: 'var(--accent-periwinkle)' }}
      >
        {row[2]}
      </td>
      <td
        style={{
          height: ROW_HEIGHT,
          fontWeight: 480,
          color: 'var(--ink-primary)',
          maxWidth: 240,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {row[3]}
      </td>
      <td
        style={{
          height: ROW_HEIGHT,
          color: 'var(--ink-secondary)',
          maxWidth: 220,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {row[4]}
      </td>
      <td
        className="tabular-nums"
        style={{
          height: ROW_HEIGHT,
          color: 'var(--ink-secondary)',
          maxWidth: 140,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {row[5]}
      </td>
      <td className="tabular-nums" style={{ height: ROW_HEIGHT, width: 76, color: 'var(--ink-secondary)' }}>
        {row[6] || '—'}
      </td>
      <td style={{ height: ROW_HEIGHT, width: 108 }}>
        <Badge
          tone={
            row[7] === 'Male'
              ? 'accent'
              : row[7] === 'Female'
              ? 'pending'
              : 'neutral'
          }
          dot={false}
        >
          {row[7]}
        </Badge>
      </td>
    </tr>
  ),
  (prev, next) => prev.row === next.row
);
VoterTableRow.displayName = 'VoterTableRow';

export default function VoterRollSection({ title, subtitle, dataUrl }: VoterRollSectionProps) {
  const [payload, setPayload] = useState<VoterRollPayload | null>(
    () => memoryCache[dataUrl] || null
  );
  const [loading, setLoading] = useState(!memoryCache[dataUrl]);
  const [error, setError] = useState<string | null>(null);

  const [selectedPart, setSelectedPart] = useState<string>('All');
  const [genderFilter, setGenderFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);

  const scrollParentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    if (memoryCache[dataUrl]) {
      setPayload(memoryCache[dataUrl]);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    const fallbackUrl = dataUrl.startsWith('/data/')
      ? dataUrl.replace('/data/', '/Data/')
      : dataUrl;

    fetch(dataUrl)
      .then((res) => {
        if (!res.ok && fallbackUrl !== dataUrl) {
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
        memoryCache[dataUrl] = json;
        setPayload(json);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError('Unable to load electoral roll file from public/data/.');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dataUrl]);

  useEffect(() => {
    setSelectedPart('All');
    setGenderFilter('All');
    setSearch('');
  }, [dataUrl]);

  const stats = useMemo(() => {
    if (!payload) return { total: 0, male: 0, female: 0, parts: 0 };
    let male = 0;
    let female = 0;
    for (let i = 0; i < payload.rows.length; i++) {
      const g = payload.rows[i][7];
      if (g === 'Male') male++;
      else if (g === 'Female') female++;
    }
    return {
      total: payload.total,
      male,
      female,
      parts: payload.parts.length,
    };
  }, [payload]);

  const filteredRows = useMemo(() => {
    if (!payload) return [];
    const tokens = deferredSearch
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .filter(Boolean);

    return payload.rows.filter((r) => {
      if (selectedPart !== 'All' && String(r[0]).trim() !== selectedPart) return false;
      if (genderFilter !== 'All' && String(r[7]).trim() !== genderFilter) return false;
      if (tokens.length === 0) return true;

      const haystack = `${r[3] || ''} ${r[2] || ''} ${r[4] || ''} ${r[5] || ''} ${r[1] || ''}`
        .toLowerCase()
        .replace(/\s+/g, ' ');

      return tokens.every((tok) => haystack.includes(tok));
    });
  }, [payload, selectedPart, genderFilter, deferredSearch]);

  const rowVirtualizer = useVirtualizer({
    count: filteredRows.length,
    getScrollElement: () => scrollParentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 12,
  });

  useEffect(() => {
    if (scrollParentRef.current) {
      scrollParentRef.current.scrollTop = 0;
    }
  }, [deferredSearch, selectedPart, genderFilter, dataUrl]);

  const exportCSV = useCallback(() => {
    const headers = [
      'Part No',
      'Serial No',
      'EPIC No',
      'Name',
      'Relation Name',
      'House Number',
      'Age',
      'Gender',
    ];
    const esc = (v: string) => `"${String(v || '').replace(/"/g, '""')}"`;
    const csv = [headers.join(','), ...filteredRows.map((r) => r.map(esc).join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.replace(/\s+/g, '_')}_${selectedPart}_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [filteredRows, title, selectedPart]);

  if (loading) {
    return (
      <Card
        style={{
          minHeight: 320,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          textAlign: 'center',
        }}
      >
        <Loader2
          size={28}
          className="animate-spin"
          style={{ color: 'var(--accent-periwinkle)' }}
        />
        <h3>Loading {title}</h3>
        <p className="caption">Preparing electoral roll directory</p>
      </Card>
    );
  }

  if (error || !payload) {
    return (
      <Card
        style={{
          minHeight: 320,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          textAlign: 'center',
        }}
      >
        <ShieldAlert size={32} style={{ color: 'var(--status-bad)' }} />
        <h3>Unable to load {title}</h3>
        <p className="caption">{error}</p>
      </Card>
    );
  }

  const virtualItems = rowVirtualizer.getVirtualItems();
  const paddingTop = virtualItems.length > 0 ? virtualItems[0].start : 0;
  const paddingBottom =
    virtualItems.length > 0
      ? rowVirtualizer.getTotalSize() - virtualItems[virtualItems.length - 1].end
      : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header */}
      <div className="dk-page-header dk-flex-between" style={{ marginBottom: 4 }}>
        <div>
          <h1>{title}</h1>
          <p className="caption tabular-nums">
            {subtitle} · {filteredRows.length.toLocaleString('en-IN')} of{' '}
            {payload.total.toLocaleString('en-IN')} voters shown
          </p>
        </div>
        <Button type="button" variant="secondary" onClick={exportCSV}>
          <Download size={16} /> Export CSV
        </Button>
      </div>

      {/* KPI Summary Row */}
      <div className="dk-kpi-row">
        <Card
          tappable
          onClick={() => {
            setSelectedPart('All');
            setGenderFilter('All');
          }}
        >
          <div className="eyebrow">Total Voters</div>
          <div
            className="tabular-nums"
            style={{ fontSize: 28, fontWeight: 380, lineHeight: 1.1, marginTop: 6 }}
          >
            {stats.total.toLocaleString('en-IN')}
          </div>
        </Card>

        <Card
          tappable
          onClick={() => setGenderFilter(genderFilter === 'Male' ? 'All' : 'Male')}
        >
          <div className="eyebrow">Male Voters</div>
          <div
            className="tabular-nums"
            style={{ fontSize: 28, fontWeight: 380, lineHeight: 1.1, marginTop: 6 }}
          >
            {stats.male.toLocaleString('en-IN')}
          </div>
        </Card>

        <Card
          tappable
          onClick={() => setGenderFilter(genderFilter === 'Female' ? 'All' : 'Female')}
        >
          <div className="eyebrow">Female Voters</div>
          <div
            className="tabular-nums"
            style={{ fontSize: 28, fontWeight: 380, lineHeight: 1.1, marginTop: 6 }}
          >
            {stats.female.toLocaleString('en-IN')}
          </div>
        </Card>

        <Card>
          <div className="eyebrow">Booths / Parts</div>
          <div
            className="tabular-nums"
            style={{ fontSize: 28, fontWeight: 380, lineHeight: 1.1, marginTop: 6 }}
          >
            {stats.parts}{' '}
            <span style={{ fontSize: 13, fontWeight: 400, color: 'var(--ink-tertiary)' }}>
              (97–122)
            </span>
          </div>
        </Card>
      </div>

      {/* Single-Row Search & Filters Toolbar */}
      <Card
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
          padding: '12px 16px',
        }}
      >
        <div style={{ flex: '1 1 260px', maxWidth: 420 }}>
          <SearchField
            value={search}
            onChange={setSearch}
            placeholder="Name, EPIC No, relation, or house no"
            ariaLabel="Search electoral roll"
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <SegmentedControl
            options={['All', 'Male', 'Female']}
            value={genderFilter}
            onChange={setGenderFilter}
            ariaLabel="Gender filter"
          />

          <div style={{ position: 'relative', minWidth: 185 }}>
            <select
              aria-label="Filter by part number"
              value={selectedPart}
              onChange={(e) => setSelectedPart(e.target.value)}
              style={{
                width: '100%',
                height: 40,
                padding: '0 36px 0 14px',
                borderRadius: 'var(--r-pill)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--ink-primary)',
                fontSize: 13,
                fontWeight: 460,
                appearance: 'none',
                WebkitAppearance: 'none',
                cursor: 'pointer',
              }}
            >
              <option value="All">All Parts ({payload.total.toLocaleString('en-IN')})</option>
              {payload.parts.map((p) => (
                <option key={p} value={p}>
                  Part {p} ({payload.partCounts[p] || 0})
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              style={{
                position: 'absolute',
                right: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--ink-tertiary)',
                pointerEvents: 'none',
              }}
            />
          </div>

          {(selectedPart !== 'All' || genderFilter !== 'All' || search) && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setSelectedPart('All');
                setGenderFilter('All');
                setSearch('');
              }}
            >
              Reset
            </Button>
          )}
        </div>
      </Card>

      {/* Virtualized Voters Table Container (Zero Empty Band, Exact First Row Visibility) */}
      <div
        ref={scrollParentRef}
        className="dk-table-container"
        style={{
          maxHeight: 'calc(100dvh - 340px)',
          minHeight: 280,
          overflowY: 'auto',
          position: 'relative',
        }}
      >
        <table className="dk-table">
          <thead>
            <tr>
              <th style={{ top: 0, width: 96 }}>Part</th>
              <th style={{ top: 0, width: 84 }}>S.No</th>
              <th style={{ top: 0, width: 150 }}>EPIC No</th>
              <th style={{ top: 0 }}>Voter Name</th>
              <th style={{ top: 0 }}>Relation Name</th>
              <th style={{ top: 0 }}>House No</th>
              <th style={{ top: 0, width: 76 }}>Age</th>
              <th style={{ top: 0, width: 108 }}>Gender</th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  style={{
                    textAlign: 'center',
                    padding: 48,
                    color: 'var(--ink-secondary)',
                  }}
                >
                  No matching voters found.
                </td>
              </tr>
            ) : (
              <>
                {paddingTop > 0 && (
                  <tr aria-hidden="true">
                    <td colSpan={8} style={{ height: paddingTop, padding: 0, border: 0 }} />
                  </tr>
                )}
                {virtualItems.map((virtualRow) => {
                  const r = filteredRows[virtualRow.index];
                  return (
                    <VoterTableRow
                      key={`${r[0]}-${r[1]}-${r[2]}-${virtualRow.index}`}
                      row={r}
                    />
                  );
                })}
                {paddingBottom > 0 && (
                  <tr aria-hidden="true">
                    <td colSpan={8} style={{ height: paddingBottom, padding: 0, border: 0 }} />
                  </tr>
                )}
              </>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}