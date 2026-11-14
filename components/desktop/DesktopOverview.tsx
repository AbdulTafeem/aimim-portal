// components/desktop/DesktopOverview.tsx
'use client';

import React from 'react';
import { Layers, Clock, ShieldCheck, UserX, ChevronRight } from 'lucide-react';
import { RecordItem, formatRef } from '../../lib/utils';
import { AnimatedNumber } from '../AnimatedNumber';
import { DkRing } from '../Rings';
import { todayLabel, greetingFor } from '../mobile/MobileShared';
import { DkStatusPill } from './DesktopShared';

export interface DesktopOverviewMetrics {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  approvalRate: number;
  pendingDmsCount: number;
  wardSummaries: { name: string; total: number; pending: number }[];
  maxWardTotal: number;
  recentRecords: RecordItem[];
}

interface DesktopOverviewProps {
  firstName: string;
  metrics: DesktopOverviewMetrics;
  pct: (n: number) => number;
  onGoRecords: (status: string, ward?: string) => void;
  onNavigateTab: (tab: string) => void;
  onSelectRecent: (record: RecordItem) => void;
}

function DesktopOverviewComponent({
  firstName,
  metrics,
  pct,
  onGoRecords,
  onNavigateTab,
  onSelectRecent,
}: DesktopOverviewProps) {
  const clampScale = (v: number) => Math.max(0, Math.min(1, v));

  return (
    <div className="dk-overview">
      <div className="dk-page-header">
        <h1>
          {greetingFor()}, <span className="dk-shiny-name">{firstName}</span>
        </h1>
        <p>{todayLabel()} · Voter ID Team Portal</p>
      </div>

      <div className="dk-grid">
        <div className="dk-col-12 dk-kpi-row">
          {[
            { label: 'Total Applications', value: metrics.total, color: 'var(--dk-ink)', icon: Layers },
            { label: 'Pending Review', value: metrics.pending, color: 'var(--dk-amber)', icon: Clock },
            { label: 'Approved', value: metrics.approved, color: 'var(--dk-emerald)', icon: ShieldCheck },
            { label: 'Rejected', value: metrics.rejected, color: 'var(--dk-red)', icon: UserX },
          ].map((k) => (
            <div
              key={k.label}
              className="dk-liquid dk-kpi-card"
              onClick={() => onGoRecords(k.label.split(' ')[0])}
            >
              <div className="dk-kpi-top">
                <span className="dk-eyebrow">{k.label}</span>
                <k.icon size={18} color={k.color} />
              </div>
              <div className="dk-kpi-value">
                <AnimatedNumber value={k.value} />
              </div>
            </div>
          ))}
        </div>

        <div className="dk-col-8 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Approval progress</h2>
          </div>
          <div className="dk-approval-split">
            <div className="dk-ring-wrap">
              <DkRing value={metrics.approvalRate} size={150} stroke={14} />
            </div>
            <div className="dk-legend-stack">
              <div className="dk-legend-item">
                <span>
                  <span className="dk-dot" style={{ background: 'var(--dk-emerald)' }} /> Approved
                </span>
                <b>
                  <AnimatedNumber value={metrics.approved} />
                </b>
              </div>
              <div className="dk-legend-item">
                <span>
                  <span className="dk-dot" style={{ background: 'var(--dk-amber)' }} /> Pending
                </span>
                <b>
                  <AnimatedNumber value={metrics.pending} />
                </b>
              </div>
              <div className="dk-legend-item">
                <span>
                  <span className="dk-dot" style={{ background: 'var(--dk-red)' }} /> Rejected
                </span>
                <b>
                  <AnimatedNumber value={metrics.rejected} />
                </b>
              </div>
              <div className="dk-stack-bar-wrap">
                <div className="dk-stack-bar">
                  <div
                    className="dk-stack-bar-seg"
                    style={{
                      width: `${pct(metrics.approved)}%`,
                      background: 'var(--dk-emerald)',
                    }}
                  />
                  <div
                    className="dk-stack-bar-seg"
                    style={{
                      width: `${pct(metrics.pending)}%`,
                      background: 'var(--dk-amber)',
                    }}
                  />
                  <div
                    className="dk-stack-bar-seg"
                    style={{
                      width: `${pct(metrics.rejected)}%`,
                      background: 'var(--dk-red)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`dk-col-4 dk-liquid dk-card ${
            metrics.pendingDmsCount > 0 ? 'dk-alert-card' : ''
          }`}
        >
          <div className="dk-card-header">
            <span className="dk-eyebrow" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {metrics.pendingDmsCount > 0 && (
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--dk-red)',
                  }}
                />
              )}
              Action desk
            </span>
          </div>
          <div className="dk-action-center">
            <div
              className="dk-action-num"
              style={{
                color: metrics.pendingDmsCount > 0 ? 'var(--dk-red)' : 'var(--dk-emerald)',
              }}
            >
              <AnimatedNumber value={metrics.pendingDmsCount} />
            </div>
            <p className="dk-action-sub">applicants pending status DM update</p>
            <button
              className="dk-btn dk-btn-primary dk-w-full"
              onClick={() => onNavigateTab('Pending DMs')}
            >
              Review queue <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="dk-col-6 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Ward overview</h2>
            <span className="dk-muted-text">Click to filter</span>
          </div>
          <div className="dk-list-bars">
            {metrics.wardSummaries.map((w) => {
              const ratio = clampScale(w.total / (metrics.maxWardTotal || 1));
              return (
                <div key={w.name} className="dk-bar-row" onClick={() => onGoRecords('All', w.name)}>
                  <div className="dk-bar-labels">
                    <span className="dk-bar-title">{w.name}</span>
                    <span className="dk-bar-val">
                      {w.total} <span className="dk-muted-text">({w.pending} pending)</span>
                    </span>
                  </div>
                  <div className="dk-progress">
                    <div
                      className="dk-progress-fill"
                      style={{ transform: `scaleX(${ratio})` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="dk-col-6 dk-liquid dk-card">
          <div className="dk-card-header">
            <h2>Recent activity</h2>
          </div>
          <div className="dk-recent-list">
            {metrics.recentRecords.length === 0 ? (
              <p className="dk-muted-text">No recent activity.</p>
            ) : (
              metrics.recentRecords.map((r) => (
                <div key={r.id} className="dk-recent-item" onClick={() => onSelectRecent(r)}>
                  <div className="dk-recent-info">
                    <b>{r.name}</b>
                    <span>
                      {r.refId === '—' ? 'No ref yet' : formatRef(r.refId)} · {r.locality}
                    </span>
                  </div>
                  <DkStatusPill status={r.status} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const DesktopOverview = React.memo(DesktopOverviewComponent);
export default DesktopOverview;