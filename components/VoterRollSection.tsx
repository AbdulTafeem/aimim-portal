// components/VoterRollSection.tsx
'use client';

import React, { useState, useEffect, useMemo, useRef, useDeferredValue, useCallback } from 'react';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { Search, Download, X, Users, UserCheck, Layers, Loader2, ShieldAlert } from 'lucide-react';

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

const VoterTableRow = React.memo(({ row }: { row: VoterRow }) => (
  <tr style={{ cursor: 'default' }}>
    <td>
      <span className="dk-badge dk-badge-warn">Part {row[0]}</span>
    </td>
    <td className="dk-mono">{row[1] || '—'}</td>
    <td className="dk-mono" style={{ fontWeight: 600, color: 'var(--dk-primary)' }}>
      {row[2]}
    </td>
    <td style={{ fontWeight: 600 }}>{row[3]}</td>
    <td>{row[4]}</td>
    <td className="dk-mono">{row[5]}</td>
    <td className="dk-mono">{row[6] || '—'}</td>
    <td>
      <span
        className={`dk-status ${
          row[7] === 'Male' ? 'dk-status-ok' : row[7] === 'Female' ? 'dk-status-warn' : ''
        }`}
      >
        {row[7]}
      </span>
    </td>
  </tr>
));
VoterTableRow.displayName = 'VoterTableRow';

export default function VoterRollSection({ title, subtitle, dataUrl }: VoterRollSectionProps) {
  const [payload, setPayload] = useState<VoterRollPayload | null>(() => memoryCache[dataUrl] || null);
  const [loading, setLoading] = useState(!memoryCache[dataUrl]);
  const [error, setError] = useState<string | null>(null);

  const [selectedPart, setSelectedPart] = useState<string>('All');
  const [genderFilter, setGenderFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);

  const tableContainerRef = useRef<HTMLDivElement>(null);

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
    fetch(dataUrl)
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
        setError('Data file load nahi ho payi. Check karein ki JSON file public/data/ folder mein hai.');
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
    estimateSize: () => 52,
    overscan: 14,
    scrollMargin: tableContainerRef.current?.offsetTop ?? 0,
  });

  const exportCSV = useCallback(() => {
    const headers = ['Part No', 'Serial No', 'EPIC No', 'Name', 'Relation Name', 'House Number', 'Age', 'Gender'];
    const esc = (v: string) => `"${String(v || '').replace(/"/g, '""')}"`;
    const csv = [headers.join(','), ...filteredRows.map((r) => r.map(esc).join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.replace(/\s+/g, '_')}_${selectedPart}_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [filteredRows, title, selectedPart]);

  if (loading) {
    return (
      <div className="dk-empty-state dk-liquid" style={{ minHeight: 360, justifyContent: 'center' }}>
        <Loader2 size={32} className="animate-spin" style={{ color: 'var(--dk-emerald)' }} />
        <h3>Loading {title}...</h3>
        <p>Preparing electoral roll directory</p>
      </div>
    );
  }

  if (error || !payload) {
    return (
      <div className="dk-empty-state dk-liquid" style={{ minHeight: 320, justifyContent: 'center' }}>
        <ShieldAlert size={36} style={{ color: 'var(--dk-red)' }} />
        <h3>Unable to load {title}</h3>
        <p>{error}</p>
      </div>
    );
  }

  const virtualItems = rowVirtualizer.getVirtualItems();
  const paddingTop = virtualItems.length > 0 ? Math.max(0, virtualItems[0].start - rowVirtualizer.options.scrollMargin) : 0;
  const paddingBottom =
    virtualItems.length > 0
      ? Math.max(
          0,
          rowVirtualizer.getTotalSize() -
            (virtualItems[virtualItems.length - 1].end - rowVirtualizer.options.scrollMargin)
        )
      : 0;

  return (
    <div>
      <div className="dk-page-header dk-flex-between">
        <div>
          <h1>{title}</h1>
          <p>
            {subtitle} · {filteredRows.length.toLocaleString('en-IN')} of {payload.total.toLocaleString('en-IN')} voters
            shown
          </p>
        </div>
        <button className="dk-btn dk-btn-secondary" onClick={exportCSV}>
          <Download size={18} /> Export CSV
        </button>
      </div>

      {/* KPI Summary Cards */}
      <div className="dk-kpi-row" style={{ marginBottom: 24 }}>
        <div
          className="dk-liquid dk-kpi-card"
          onClick={() => {
            setSelectedPart('All');
            setGenderFilter('All');
          }}
        >
          <div className="dk-kpi-top">
            <span className="dk-eyebrow">Total Voters</span>
            <Users size={18} color="var(--dk-ink)" />
          </div>
          <div className="dk-kpi-value">{stats.total.toLocaleString('en-IN')}</div>
        </div>

        <div
          className="dk-liquid dk-kpi-card"
          onClick={() => setGenderFilter(genderFilter === 'Male' ? 'All' : 'Male')}
        >
          <div className="dk-kpi-top">
            <span className="dk-eyebrow">Male Voters</span>
            <UserCheck size={18} color="var(--dk-emerald)" />
          </div>
          <div className="dk-kpi-value">{stats.male.toLocaleString('en-IN')}</div>
        </div>

        <div
          className="dk-liquid dk-kpi-card"
          onClick={() => setGenderFilter(genderFilter === 'Female' ? 'All' : 'Female')}
        >
          <div className="dk-kpi-top">
            <span className="dk-eyebrow">Female Voters</span>
            <UserCheck size={18} color="#2563eb" />
          </div>
          <div className="dk-kpi-value">{stats.female.toLocaleString('en-IN')}</div>
        </div>

        <div className="dk-liquid dk-kpi-card">
          <div className="dk-kpi-top">
            <span className="dk-eyebrow">Booths / Parts</span>
            <Layers size={18} color="var(--dk-amber)" />
          </div>
          <div className="dk-kpi-value">
            {stats.parts}{' '}
            <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--dk-ink-muted)' }}>(97–122)</span>
          </div>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="dk-liquid dk-toolbar">
        <div className="dk-search-box" style={{ maxWidth: 420 }}>
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by Name, EPIC No, Relation, or House No..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="dk-clear-btn" onClick={() => setSearch('')}>
              <X size={16} />
            </button>
          )}
        </div>

        <div className="dk-filters" style={{ flexWrap: 'wrap' }}>
          <div className="dk-seg">
            {['All', 'Male', 'Female'].map((g) => (
              <button
                key={g}
                className={genderFilter === g ? 'is-active' : ''}
                onClick={() => setGenderFilter(g)}
              >
                {g}
              </button>
            ))}
          </div>

          <select
            className="dk-select"
            style={{ width: 190, height: 38, padding: '0 14px' }}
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

          {(selectedPart !== 'All' || genderFilter !== 'All' || search) && (
            <button
              className="dk-btn dk-btn-ghost"
              onClick={() => {
                setSelectedPart('All');
                setGenderFilter('All');
                setSearch('');
              }}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Virtualized Voters Table */}
      <div className="dk-table-container" ref={tableContainerRef}>
        <table className="dk-table">
          <thead>
            <tr>
              <th style={{ width: 95 }}>Part</th>
              <th style={{ width: 85 }}>S.No</th>
              <th style={{ width: 145 }}>EPIC No</th>
              <th>Voter Name</th>
              <th>Relation Name</th>
              <th>House No</th>
              <th style={{ width: 75 }}>Age</th>
              <th style={{ width: 105 }}>Gender</th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: 48, color: 'var(--dk-ink-muted)' }}>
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