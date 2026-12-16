// components/desktop/DesktopOverview.tsx
'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RecordItem, formatRef } from '../../lib/utils';
import { AnimatedNumber } from '../AnimatedNumber';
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

function displayCleanRef(refId: string): string {
  const clean = (refId || '').trim();
  if (!clean || clean === '—' || /^-+$/.test(clean)) return 'No ref yet';
  return formatRef(clean);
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
      label: 'Approved',
      status: 'Approved',
      value: metrics.approved,
      dotColor: 'var(--status-ok)',
      action: () => onGoRecords('Approved'),
    },
    {
      label: 'Pending Review',
      status: 'Pending',
      value: metrics.pending,
      dotColor: 'var(--status-warn)',
      action: () => onGoRecords('Pending'),
    },
    {
      label: 'Rejected',
      status: 'Rejected',
      value: metrics.rejected,
      dotColor: 'var(--status-bad)',
      action: () => onGoRecords('Rejected'),
    },
    {
      label: 'Pending DMs',
      status: 'Pending DMs',
      value: metrics.pendingDmsCount,
      dotColor: 'var(--accent)',
      action: () => onNavigateTab('Pending DMs'),
    },
  ];

  return (
    <div>
      <div className="dk-page-header dk-flex-between">
        <div>
          <h1>
            {greetingFor()}, {firstName}
          </h1>
          <p>
            {todayLabel()} · DEV 121 Bandlaguda Jagir Voter ID Portal
          </p>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: 13,
            color: 'var(--ink-secondary)',
          }}
        >
          <span className="font-urdu" lang="ur" dir="rtl">
            آل انڈیا مجلس اتحاد المسلمین بندلہ گوڑہ جاگیر
          </span>
          <span aria-hidden="true" style={{ color: 'var(--gold)' }}>
            ·
          </span>
          <span className="font-hindi" lang="hi">
            एआईएमआईएम बंदलागुड़ा जागीर
          </span>
        </div>
      </div>

      <div className="dk-grid">
        {/* Hero Card (12 Columns, Editorial Brass Hairline) */}
        <div className="dk-col-12 dk-hero-card">
          <div className="dk-hero-inner">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 24,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div className="eyebrow" style={{ marginBottom: 8 }}>
                  Total Applications
                </div>
                <button
                  type="button"
                  onClick={() => onGoRecords('All')}
                  className="hero-number"
                  style={{ textAlign: 'left', display: 'block' }}
                >
                  <AnimatedNumber value={metrics.total} format />
                </button>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ textAlign: 'right', marginRight: 4 }}>
                  <div className="eyebrow">Approval Rate</div>
                  <div
                    className="tabular-nums"
                    style={{
                      fontSize: 28,
                      fontWeight: 650,
                      color: 'var(--accent)',
                      lineHeight: 1.15,
                    }}
                  >
                    {metrics.approvalRate}%
                  </div>
                </div>
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => onNavigateTab('Pending DMs')}
                >
                  Review DM queue <ArrowUpRight size={16} />
                </Button>
              </div>
            </div>

            {/* Segmented Approval Progress Bar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  display: 'flex',
                  height: 8,
                  borderRadius: 'var(--r-pill)',
                  overflow: 'hidden',
                  gap: 3,
                  backgroundColor: 'var(--bg-control)',
                }}
              >
                <div
                  style={{
                    width: `${pct(metrics.approved)}%`,
                    backgroundColor: 'var(--status-ok)',
                    height: '100%',
                    borderRadius: 'var(--r-pill)',
                  }}
                />
                <div
                  style={{
                    width: `${pct(metrics.pending)}%`,
                    backgroundColor: 'var(--status-warn)',
                    height: '100%',
                    borderRadius: 'var(--r-pill)',
                  }}
                />
                <div
                  style={{
                    width: `${pct(metrics.rejected)}%`,
                    backgroundColor: 'var(--status-bad)',
                    height: '100%',
                    borderRadius: 'var(--r-pill)',
                  }}
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 24,
                  flexWrap: 'wrap',
                  fontSize: 13,
                  color: 'var(--ink-secondary)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: 'var(--r-pill)',
                      backgroundColor: 'var(--status-ok)',
                    }}
                  />
                  Approved{' '}
                  <b className="tabular-nums" style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>
                    {metrics.approved}
                  </b>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: 'var(--r-pill)',
                      backgroundColor: 'var(--status-warn)',
                    }}
                  />
                  Pending{' '}
                  <b className="tabular-nums" style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>
                    {metrics.pending}
                  </b>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: 'var(--r-pill)',
                      backgroundColor: 'var(--status-bad)',
                    }}
                  />
                  Rejected{' '}
                  <b className="tabular-nums" style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>
                    {metrics.rejected}
                  </b>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Clickable KPI Tiles */}
        <div className="dk-col-12 dk-kpi-row">
          {kpis.map((k) => (
            <button
              key={k.label}
              type="button"
              className="dk-kpi-card"
              style={{ textAlign: 'left' }}
              onClick={k.action}
            >
              <div className="dk-kpi-top">
                <span
                  style={{
                    width: 7,
                    height: 7,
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

        {/* Ward Leaderboard (6 Columns) */}
        <div className="dk-col-6 dk-card">
          <div className="dk-card-header">
            <h2>Ward leaderboard</h2>
            <span className="eyebrow">Click to filter</span>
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
                    <span style={{ fontWeight: 500 }} dir="auto">{w.name}</span>
                    <span className="tabular-nums" style={{ fontWeight: 600 }}>
                      {w.total}{' '}
                      <span style={{ fontWeight: 400, color: 'var(--ink-tertiary)' }}>
                        · {w.pending} pending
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

        {/* Recent Applications (6 Columns) */}
        <div className="dk-col-6 dk-card">
          <div className="dk-card-header">
            <h2>Recent applications</h2>
            <button
              type="button"
              onClick={() => onGoRecords('All')}
              className="eyebrow"
              style={{ color: 'var(--accent)' }}
            >
              View all
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {metrics.recentRecords.length === 0 ? (
              <p className="caption">No recent applications.</p>
            ) : (
              metrics.recentRecords.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className="dk-recent-row"
                  onClick={() => onSelectRecent(r)}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      dir="auto"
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
                    <div className="fine-print mono-id" style={{ marginTop: 2 }}>
                      {displayCleanRef(r.refId)} · {r.locality}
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
