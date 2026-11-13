'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Search, Download, X, Users, UserCheck, Layers, ChevronLeft, ChevronRight, Loader2, ShieldAlert } from 'lucide-react';

interface VoterRollPayload {
  parts: string[];
  partCounts: Record<string, number>;
  total: number;
  // [part, sno, epic, name, rel, hno, age, gender]
  rows: [string, string, string, string, string, string, string, string][];
}

interface VoterRollSectionProps {
  title: string;
  subtitle: string;
  dataUrl: string;
}

const memoryCache: Record<string, VoterRollPayload> = {};
const PAGE_SIZE = 100;

export default function VoterRollSection({ title, subtitle, dataUrl }: VoterRollSectionProps) {
  const [payload, setPayload] = useState<VoterRollPayload | null>(() => memoryCache[dataUrl] || null);
  const [loading, setLoading] = useState(!memoryCache[dataUrl]);
  const [error, setError] = useState<string | null>(null);

  const [selectedPart, setSelectedPart] = useState<string>('All');
  const [genderFilter, setGenderFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);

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
    setDebouncedSearch('');
    setPage(1);
  }, [dataUrl]);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search.trim().toLowerCase());
      setPage(1);
    }, 200);
    return () => clearTimeout(t);
  }, [search]);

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
    const q = debouncedSearch;
    return payload.rows.filter((r) => {
      if (selectedPart !== 'All' && r[0] !== selectedPart) return false;
      if (genderFilter !== 'All' && r[7] !== genderFilter) return false;
      if (!q) return true;
      return (
        r[3].toLowerCase().includes(q) || // Name
        r[2].toLowerCase().includes(q) || // EPIC No
        r[4].toLowerCase().includes(q) || // Relation Name
        r[5].toLowerCase().includes(q) || // House No
        r[1] === q                        // Serial No
      );
    });
  }, [payload, selectedPart, genderFilter, debouncedSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredRows.slice(start, start + PAGE_SIZE);
  }, [filteredRows, currentPage]);

  const exportCSV = () => {
    const headers = ['Part No', 'Serial No', 'EPIC No', 'Name', 'Relation Name', 'House Number', 'Age', 'Gender'];
    const esc = (v: string) => `"${String(v || '').replace(/"/g, '""')}"`;
    const csv = [
      headers.join(','),
      ...filteredRows.map((r) => r.map(esc).join(',')),
    ].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.replace(/\s+/g, '_')}_${selectedPart}_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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

  return (
    <div>
      <div className="dk-page-header dk-flex-between">
        <div>
          <h1>{title}</h1>
          <p>{subtitle} · {filteredRows.length.toLocaleString('en-IN')} of {payload.total.toLocaleString('en-IN')} voters shown</p>
        </div>
        <button className="dk-btn dk-btn-secondary" onClick={exportCSV}>
          <Download size={18} /> Export CSV
        </button>
      </div>

      {/* KPI Summary Cards */}
      <div className="dk-kpi-row" style={{ marginBottom: 24 }}>
        <div className="dk-liquid dk-kpi-card" onClick={() => { setSelectedPart('All'); setGenderFilter('All'); }}>
          <div className="dk-kpi-top">
            <span className="dk-eyebrow">Total Voters</span>
            <Users size={18} color="var(--dk-ink)" />
          </div>
          <div className="dk-kpi-value">{stats.total.toLocaleString('en-IN')}</div>
        </div>

        <div className="dk-liquid dk-kpi-card" onClick={() => setGenderFilter(genderFilter === 'Male' ? 'All' : 'Male')}>
          <div className="dk-kpi-top">
            <span className="dk-eyebrow">Male Voters</span>
            <UserCheck size={18} color="var(--dk-emerald)" />
          </div>
          <div className="dk-kpi-value">{stats.male.toLocaleString('en-IN')}</div>
        </div>

        <div className="dk-liquid dk-kpi-card" onClick={() => setGenderFilter(genderFilter === 'Female' ? 'All' : 'Female')}>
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
          <div className="dk-kpi-value">{stats.parts} <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--dk-ink-muted)' }}>(97–122)</span></div>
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
                onClick={() => { setGenderFilter(g); setPage(1); }}
              >
                {g}
              </button>
            ))}
          </div>

          <select
            className="dk-select"
            style={{ width: 190, height: 38, padding: '0 14px' }}
            value={selectedPart}
            onChange={(e) => { setSelectedPart(e.target.value); setPage(1); }}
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
              onClick={() => { setSelectedPart('All'); setGenderFilter('All'); setSearch(''); setPage(1); }}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Voters Table */}
      <div className="dk-table-container">
        <table className="dk-table">
          <thead>
            <tr>
              <th style={{ width: 85 }}>Part</th>
              <th style={{ width: 85 }}>S.No</th>
              <th style={{ width: 140 }}>EPIC No</th>
              <th>Voter Name</th>
              <th>Relation Name</th>
              <th>House No</th>
              <th style={{ width: 75 }}>Age</th>
              <th style={{ width: 100 }}>Gender</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: 'center', padding: 48, color: 'var(--dk-ink-muted)' }}>
                  No matching voters found.
                </td>
              </tr>
            ) : (
              pageRows.map((r, idx) => (
                <tr key={`${r[0]}-${r[1]}-${r[2]}-${idx}`} style={{ cursor: 'default' }}>
                  <td><span className="dk-badge dk-badge-warn">Part {r[0]}</span></td>
                  <td className="dk-mono">{r[1] || '—'}</td>
                  <td className="dk-mono" style={{ fontWeight: 600, color: 'var(--dk-primary)' }}>{r[2]}</td>
                  <td style={{ fontWeight: 600 }}>{r[3]}</td>
                  <td>{r[4]}</td>
                  <td className="dk-mono">{r[5]}</td>
                  <td className="dk-mono">{r[6] || '—'}</td>
                  <td>
                    <span
                      className={`dk-status ${
                        r[7] === 'Male' ? 'dk-status-ok' : r[7] === 'Female' ? 'dk-status-warn' : ''
                      }`}
                    >
                      {r[7]}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination Bar */}
        {filteredRows.length > PAGE_SIZE && (
          <div
            className="dk-load-more"
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px' }}
          >
            <span className="dk-muted-text">
              Showing {((currentPage - 1) * PAGE_SIZE + 1).toLocaleString('en-IN')}–
              {Math.min(currentPage * PAGE_SIZE, filteredRows.length).toLocaleString('en-IN')} of{' '}
              {filteredRows.length.toLocaleString('en-IN')}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button
                className="dk-btn dk-btn-secondary"
                disabled={currentPage <= 1}
                onClick={() => { setPage((p) => Math.max(1, p - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              >
                <ChevronLeft size={16} /> Prev
              </button>
              <span style={{ fontSize: 13, fontWeight: 600, padding: '0 8px' }}>
                Page {currentPage} of {totalPages}
              </span>
              <button
                className="dk-btn dk-btn-secondary"
                disabled={currentPage >= totalPages}
                onClick={() => { setPage((p) => Math.min(totalPages, p + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}