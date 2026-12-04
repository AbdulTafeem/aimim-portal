// components/mobile/MobileOverview.tsx
'use client';

import React from 'react';
import { MotionValue } from 'framer-motion';
import { Bell, BookOpen, FileCheck2, ArrowUpRight } from 'lucide-react';
import { AnimatedNumber } from '../AnimatedNumber';
import { GroupedList, ListRow, Badge } from '../UIComponents';

export interface MobileMetricsSummary {
  total: number;
  approved: number;
  rejected: number;
  pending: number;
  dmSent: number;
  today: number;
  approvalRate: number;
  pendingDmsCount: number;
}

interface MobileOverviewProps {
  firstName: string;
  metrics: MobileMetricsSummary;
  wardSummaries?: { name: string; total: number; pending: number }[];
  kismatpurTotal: number | null;
  draft2026Total: number | null;
  pct: (n: number) => number;
  titleY?: MotionValue<number>;
  titleOpacity?: MotionValue<number>;
  onGoRecords: (status: string, ward?: string) => void;
  onNavigateTab: (tab: string) => void;
  onOpenRoll: (rollKey: 'kismatpur' | 'draft2026') => void;
}

function MobileOverviewComponent({
  metrics,
  wardSummaries = [],
  kismatpurTotal,
  draft2026Total,
  pct,
  onGoRecords,
  onNavigateTab,
  onOpenRoll,
}: MobileOverviewProps) {
  const kpiCards = [
    {
      label: 'Approved',
      filterStatus: 'Approved',
      value: metrics.approved,
      dotColor: 'var(--status-ok)',
    },
    {
      label: 'Pending',
      filterStatus: 'Pending',
      value: metrics.pending,
      dotColor: 'var(--status-warn)',
    },
    {
      label: 'Rejected',
      filterStatus: 'Rejected',
      value: metrics.rejected,
      dotColor: 'var(--status-bad)',
    },
  ];

  return (
    <div className="ios-m-stack">
      {/* 1. Full-Width Hero Card (60px Total + Segmented Approval Bar) */}
      <section className="mn-m-hero" aria-label="Applications summary">
        <div className="mn-m-hero__inner">
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div>
              <div className="eyebrow" style={{ marginBottom: 6 }}>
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

            <div style={{ textAlign: 'right' }}>
              <div className="eyebrow" style={{ marginBottom: 4 }}>
                Approved
              </div>
              <div
                className="tabular-nums"
                style={{
                  fontSize: 24,
                  fontWeight: 380,
                  lineHeight: 1.1,
                  color: 'var(--accent-periwinkle)',
                }}
              >
                {metrics.approvalRate}%
              </div>
              {metrics.today > 0 && (
                <div
                  className="fine-print tabular-nums"
                  style={{ color: 'var(--status-ok)', marginTop: 4 }}
                >
                  +{metrics.today} today
                </div>
              )}
            </div>
          </div>

          {/* Segmented Approval Bar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div
              style={{
                display: 'flex',
                height: 6,
                borderRadius: 'var(--r-pill)',
                overflow: 'hidden',
                gap: 2,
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
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: 12,
                color: 'var(--ink-secondary)',
              }}
            >
              <span>WhatsApp DMs sent</span>
              <span className="tabular-nums" style={{ color: 'var(--ink-primary)', fontWeight: 480 }}>
                {metrics.dmSent} / {metrics.total}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Compact KPI Tiles (Approved, Pending, Rejected) */}
      <div className="mn-m-kpi-3">
        {kpiCards.map((item) => (
          <button
            key={item.label}
            type="button"
            className="mn-m-kpi"
            onClick={() => onGoRecords(item.filterStatus)}
          >
            <span className="mn-m-kpi__top">
              <span
                className="mn-m-kpi__dot"
                style={{ backgroundColor: item.dotColor }}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </span>
            <span className="mn-m-kpi__val">
              <AnimatedNumber value={item.value} format />
            </span>
          </button>
        ))}
      </div>

      {/* 3. Voter Roll Shortcut Cards (Dynamic Totals Only When Loaded) */}
      <section aria-label="Electoral rolls" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="ios-group-header">Electoral Rolls</div>
        <div className="mn-m-rolls-grid">
          <button
            type="button"
            className="mn-m-roll-card"
            onClick={() => onOpenRoll('kismatpur')}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 'var(--r-pill)',
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent-periwinkle)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <BookOpen size={16} />
              </span>
              <ArrowUpRight size={16} style={{ color: 'var(--ink-tertiary)' }} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 480, color: 'var(--ink-primary)' }}>
                Kismatpur
              </div>
              {kismatpurTotal !== null ? (
                <div className="fine-print tabular-nums" style={{ marginTop: 2 }}>
                  {kismatpurTotal.toLocaleString('en-IN')} voters
                </div>
              ) : (
                <div className="fine-print" style={{ marginTop: 2 }}>
                  Parts 97–122
                </div>
              )}
            </div>
          </button>

          <button
            type="button"
            className="mn-m-roll-card"
            onClick={() => onOpenRoll('draft2026')}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 'var(--r-pill)',
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent-periwinkle)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <FileCheck2 size={16} />
              </span>
              <ArrowUpRight size={16} style={{ color: 'var(--ink-tertiary)' }} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 480, color: 'var(--ink-primary)' }}>
                Draft List 2026
              </div>
              {draft2026Total !== null ? (
                <div className="fine-print tabular-nums" style={{ marginTop: 2 }}>
                  {draft2026Total.toLocaleString('en-IN')} voters
                </div>
              ) : (
                <div className="fine-print" style={{ marginTop: 2 }}>
                  Parts 97–122
                </div>
              )}
            </div>
          </button>
        </div>
      </section>

      {/* 4. Pending DMs Card */}
      <GroupedList header="Action Queue">
        <ListRow
          leading={
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 'var(--r-pill)',
                backgroundColor:
                  metrics.pendingDmsCount > 0 ? 'var(--accent-soft)' : 'var(--status-ok-bg)',
                color:
                  metrics.pendingDmsCount > 0 ? 'var(--accent-periwinkle)' : 'var(--status-ok)',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
              }}
            >
              <Bell size={18} />
            </div>
          }
          title="Pending WhatsApp DMs"
          subtitle={
            metrics.pendingDmsCount > 0
              ? `${metrics.pendingDmsCount} applicants waiting for update`
              : 'All applicants notified'
          }
          trailing={
            metrics.pendingDmsCount > 0 ? (
              <Badge tone="accent">{metrics.pendingDmsCount}</Badge>
            ) : (
              <Badge tone="approved">Done</Badge>
            )
          }
          chevron
          onClick={() => onNavigateTab('Pending DMs')}
        />
      </GroupedList>

      {/* 5. Horizontal Scroll-Snap Wards Row */}
      {wardSummaries.length > 0 && (
        <section aria-label="Wards" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="ios-group-header">Wards</div>
          <div className="mn-m-wards-snap">
            {wardSummaries.map((ward) => (
              <button
                key={ward.name}
                type="button"
                className="mn-m-ward-card"
                onClick={() => onGoRecords('All', ward.name)}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 480,
                    color: 'var(--ink-primary)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    width: '100%',
                  }}
                >
                  {ward.name}
                </div>
                <div
                  className="tabular-nums"
                  style={{
                    fontSize: 22,
                    fontWeight: 380,
                    lineHeight: 1.1,
                    color: 'var(--ink-primary)',
                  }}
                >
                  {ward.total}
                </div>
                <div>
                  {ward.pending > 0 ? (
                    <Badge tone="pending">{ward.pending} pending</Badge>
                  ) : (
                    <Badge tone="neutral">0 pending</Badge>
                  )}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

const MobileOverview = React.memo(MobileOverviewComponent);
export default MobileOverview;