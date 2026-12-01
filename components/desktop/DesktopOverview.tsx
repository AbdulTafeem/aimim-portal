// components/desktop/DesktopOverview.tsx
'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { RecordItem, formatRef } from '../../lib/utils';
import { AnimatedNumber } from '../AnimatedNumber';
import { DkRing } from '../Rings';
import { todayLabel, greetingFor } from '../mobile/MobileShared';
import { DkStatusPill } from './DesktopShared';
import { Button } from '../UIComponents';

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

  const kpis = [
    {
      label: 'Total Applications',
      status: 'All',
      value: metrics.total,
      dotColor: 'var(--ink-primary)',
    },
    {
      label: 'Pending Review',
      status: 'Pending',
      value: metrics.pending,
      dotColor: 'var(--status-warn)',
    },
    {
      label: 'Approved',
      status: 'Approved',
      value: metrics.approved,
      dotColor: 'var(--status-ok)',
    },
    {
      label: 'Rejected',
      status: 'Rejected',
      value: metrics.rejected,
      dotColor: 'var(--status-bad)',
    },
  ];

  return (
    <div>
      <div className="dk-page-header">
        <h1>
          {greetingFor()}, {firstName}
        </h1>
        <p>{todayLabel()} · Bandlaguda Jagir Voter ID Portal</p>
      </div>

      <div className="dk-grid">
        {/* 4 KPI Cards */}
        <div className="dk-col-12 dk-kpi-row">
          {kpis.map((k) => (
            <button
              key={k.label}
              type="button"
              className="dk-kpi-card"
              style={{ textAlign: 'left' }}
              onClick={() => onGoRecords(k.status)}
            >
              <div className="dk-kpi-top">
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 'var(--r-pill)',
                    backgroundColor: k.dotColor,
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                />
                <span>{k.label}</span>
              </div>
              <div className="dk-kpi-value">
                <AnimatedNumber value={k.value} format />
              </div>
            </button>
          ))}
        </div>

        {/* Approval Progress Card */}
        <div className="dk-col-8 dk-card">
          <div className="dk-card-header">
            <h2>Approval progress</h2>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              flex: 1,
            }}
          >
            <div style={{ flexShrink: 0 }}>
              <DkRing value={metrics.approvalRate} size={140} stroke={12} />
            </div>

            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Approved', val: metrics.approved, color: 'var(--status-ok)' },
                { label: 'Pending', val: metrics.pending, color: 'var(--status-warn)' },
                { label: 'Rejected', val: metrics.rejected, color: 'var(--status-bad)' },
              ].map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: 14,
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: 'var(--r-pill)',
                        backgroundColor: row.color,
                      }}
                    />
                    {row.label}
                  </span>
                  <b
                    className="tabular-nums"
                    style={{ fontSize: 17, fontWeight: 600, color: 'var(--ink-primary)' }}
                  >
                    <AnimatedNumber value={row.val} format />
                  </b>
                </div>
              ))}

              <div
                style={{
                  display: 'flex',
                  height: 8,
                  borderRadius: 'var(--r-pill)',
                  overflow: 'hidden',
                  gap: 2,
                  backgroundColor: 'var(--bg-control)',
                  marginTop: 4,
                }}
              >
                <div
                  style={{
                    width: `${pct(metrics.approved)}%`,
                    backgroundColor: 'var(--status-ok)',
                    height: '100%',
                  }}
                />
                <div
                  style={{
                    width: `${pct(metrics.pending)}%`,
                    backgroundColor: 'var(--status-warn)',
                    height: '100%',
                  }}
                />
                <div
                  style={{
                    width: `${pct(metrics.rejected)}%`,
                    backgroundColor: 'var(--status-bad)',
                    height: '100%',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Desk Summary Card */}
        <div className="dk-col-4 dk-card" style={{ justifyContent: 'space-between' }}>
          <div className="dk-card-header">
            <h2>Action desk</h2>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              flex: 1,
              gap: 12,
            }}
          >
            <div
              className="tabular-nums"
              style={{
                fontSize: 40,
                fontWeight: 600,
                lineHeight: 1.1,
                color:
                  metrics.pendingDmsCount > 0 ? 'var(--status-warn)' : 'var(--status-ok)',
              }}
            >
              <AnimatedNumber value={metrics.pendingDmsCount} format />
            </div>
            <p className="caption">applicants awaiting WhatsApp status update</p>
            <Button
              type="button"
              variant="primary"
              block
              onClick={() => onNavigateTab('Pending DMs')}
            >
              Review queue <ChevronRight size={18} />
            </Button>
          </div>
        </div>

        {/* Ward Overview Card */}
        <div className="dk-col-6 dk-card">
          <div className="dk-card-header">
            <h2>Ward overview</h2>
            <span className="caption">Select to filter</span>
          </div>

          <div className="dk-list-bars">
            {metrics.wardSummaries.map((w) => {
              const ratio = clampScale(w.total / (metrics.maxWardTotal || 1));
              return (
                <button
                  key={w.name}
                  type="button"
                  className="dk-bar-row"
                  style={{ textAlign: 'left', width: '100%' }}
                  onClick={() => onGoRecords('All', w.name)}
                >
                  <div className="dk-bar-labels">
                    <span style={{ fontWeight: 600 }}>{w.name}</span>
                    <span className="tabular-nums" style={{ fontWeight: 600 }}>
                      {w.total}{' '}
                      <span style={{ fontWeight: 400, color: 'var(--ink-secondary)' }}>
                        ({w.pending} pending)
                      </span>
                    </span>
                  </div>
                  <div className="dk-progress">
                    <div
                      className="dk-progress-fill"
                      style={{ transform: `scaleX(${ratio})` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Activity Card */}
        <div className="dk-col-6 dk-card">
          <div className="dk-card-header">
            <h2>Recent activity</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {metrics.recentRecords.length === 0 ? (
              <p className="caption">No recent activity.</p>
            ) : (
              metrics.recentRecords.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => onSelectRecent(r)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    padding: '10px 12px',
                    borderRadius: 'var(--r-md)',
                    textAlign: 'left',
                    width: '100%',
                    minHeight: 48,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--bg-control)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: 'var(--ink-primary)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {r.name}
                    </div>
                    <div className="caption tabular-nums">
                      {r.refId === '—' ? 'No ref yet' : formatRef(r.refId)} · {r.locality}
                    </div>
                  </div>
                  <DkStatusPill status={r.status} />
                </button>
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